#!/usr/bin/env python3
"""Comment on a contributor's pull request with the facts a reviewer needs.

Advisory only: it never labels or closes anything. It runs on
pull_request_target, so it reads the pull request through the GitHub API and
never checks out or executes the contributor's code.

    GITHUB_TOKEN=... GITHUB_REPOSITORY=owner/repo python3 scripts/triage.py 123 [--dry-run]
"""

from __future__ import annotations

import argparse
import json
import os
import re
import urllib.request
from datetime import datetime, timezone

from draft import MAX_IDLE_DAYS, MIN_AGE_DAYS, MIN_STARS
from scout import github_get

MARKER = "<!-- triage -->"
REPO_URL = re.compile(r"https?://github\.com/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+)")
MAX_REPOS = 10


def added_entries(patch: str) -> list[str]:
    return [ln[1:] for ln in patch.splitlines() if re.match(r"^\+\s*[*-] ", ln)]


def linked_repos(entries: list[str]) -> list[str]:
    found: dict[str, str] = {}
    for owner, name in REPO_URL.findall("\n".join(entries)):
        slug = f"{owner}/{name.rstrip('.').removesuffix('.git')}"
        found.setdefault(slug.lower(), slug)
    return list(found.values())[:MAX_REPOS]


def affiliation(body: str) -> str:
    ticked = [ln.lower() for ln in body.splitlines() if re.match(r"^\s*[-*] \[[xX]\]", ln)]
    none = any("i have no affiliation" in ln for ln in ticked)
    some = any("i am affiliated" in ln for ln in ticked)
    if none and some:
        return "\u26a0\ufe0f Both affiliation boxes are ticked."
    if some:
        return "\u2139\ufe0f Declared as affiliated. Check for independent evidence that the work is notable."
    if none:
        return "\u2705 Declared as unaffiliated."
    return "\u26a0\ufe0f No affiliation box is ticked. Check the description for a disclosure."


def days_since(stamp: str, now: datetime) -> int:
    return (now - datetime.fromisoformat(stamp.replace("Z", "+00:00"))).days


def describe_repo(slug: str, repo: object, now: datetime) -> str:
    if not isinstance(repo, dict) or "full_name" not in repo:
        return f"\u26a0\ufe0f `{slug}`: could not read this repository."
    stars = int(repo.get("stargazers_count") or 0)
    age = days_since(repo["created_at"], now)
    problems = []
    if stars < MIN_STARS:
        problems.append(f"under {MIN_STARS} stars")
    if age < MIN_AGE_DAYS:
        problems.append("less than 6 months old")
    if repo.get("archived"):
        problems.append("archived")
    if repo.get("pushed_at") and days_since(repo["pushed_at"], now) > MAX_IDLE_DAYS:
        problems.append("no pushes in the last 6 months")
    facts = f"`{slug}`: {stars} stars, created {age} days ago"
    return f"\u26a0\ufe0f {facts} ({', '.join(problems)})" if problems else f"\u2705 {facts}"


def report(entries: list[str], body: str, repos: dict[str, object], now: datetime) -> str:
    n = len(entries)
    lines = [MARKER, "**Automated triage** (advisory, a maintainer makes the decision)", ""]
    lines.append(f"- \u2705 Adds 1 entry." if n == 1 else f"- \u26a0\ufe0f Adds {n} entries. CONTRIBUTING asks for one per pull request.")
    lines.append(f"- {affiliation(body)}")
    lines += [f"- {describe_repo(slug, repo, now)}" for slug, repo in repos.items()]
    return "\n".join(lines)


def send(method: str, path: str, token: str, body: str) -> None:
    request = urllib.request.Request(
        f"https://api.github.com{path}", data=json.dumps({"body": body}).encode(), method=method,
        headers={"Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json"},
    )
    with urllib.request.urlopen(request, timeout=30):
        pass


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("number", type=int)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    token, slug = os.environ["GITHUB_TOKEN"], os.environ["GITHUB_REPOSITORY"]

    pr = github_get(f"/repos/{slug}/pulls/{args.number}", token)
    files = github_get(f"/repos/{slug}/pulls/{args.number}/files?per_page=100", token)
    if not isinstance(pr, dict) or not isinstance(files, list):
        print("Could not read the pull request.")
        return 1
    patch = next((f.get("patch") or "" for f in files if f.get("filename") == "README.md"), "")
    entries = added_entries(patch)
    if not entries:
        print("No list entries added; nothing to say.")
        return 0

    repos = {r: github_get(f"/repos/{r}", token) for r in linked_repos(entries)}
    text = report(entries, pr.get("body") or "", repos, datetime.now(timezone.utc))
    if args.dry_run:
        print(text)
        return 0

    comments = github_get(f"/repos/{slug}/issues/{args.number}/comments?per_page=100", token) or []
    mine = next((c for c in comments if c["user"]["login"] == "github-actions[bot]" and c["body"].startswith(MARKER)), None)
    if mine:
        send("PATCH", f"/repos/{slug}/issues/comments/{mine['id']}", token, text)
    else:
        send("POST", f"/repos/{slug}/issues/{args.number}/comments", token, text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
