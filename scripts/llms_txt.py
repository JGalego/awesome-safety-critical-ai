#!/usr/bin/env python3
"""Write llms.txt and llms-full.txt for the website, as https://llmstxt.org describes.

- `llms.txt` is a short index for language models and agents: what the list
  covers, one line per section with its scope and size, and where to find
  everything else.
- `llms-full.txt` is the whole list as one Markdown file, then the manifesto.
  Badges, images, HTML and the table of contents are dropped, tables lose
  their padding, and relative links become absolute.

    python3 scripts/llms_txt.py --index llms.txt --full llms-full.txt

The Pages workflow runs this before the Jekyll build. The output is not
committed.
"""

from __future__ import annotations

import argparse
import re
import sys
import unicodedata
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
REPO = "JGalego/awesome-safety-critical-ai"
SITE = "https://awesome.critical-ai.dev/"
BLOB = f"https://github.com/{REPO}/blob/main/"
RAW = f"https://raw.githubusercontent.com/{REPO}/main/"

TITLE = "Awesome Safety-Critical AI"
SUMMARY = (
    "A curated list of resources for practitioners, researchers, and engineers building AI systems that are "
    "as reliable as they are capable, for domains where a failure can cause injury, loss of life, "
    "environmental harm, or mission failure, such as aviation, automotive, healthcare, defence, and finance."
)
DETAILS = [
    "The list opens with an introduction to critical systems, the software failures that shaped how they "
    "are built, and why machine learning is hard to use in them. It then collects articles, blogs, books, "
    "certifications, conferences, courses, guidelines, initiatives, legislation, patents, reports, "
    "roadmaps, standards, tools, videos, whitepapers, and working groups. Editor's Choice is the "
    "recommended place to start.",
    "Articles, books, and videos are cited as (Author, year) or (Organization, year) and then the title. "
    "Guidelines, reports, and other documents start with the organization that published them, legislation "
    "is grouped by domain and starts with the jurisdiction, and tools are named by their GitHub repository.",
]
FULL_LIST = [
    ("Full list", SITE + "llms-full.txt", "every entry, table, and the manifesto in one Markdown file"),
    ("README", RAW + "README.md", "the list as written, the source of everything here"),
]
OPTIONAL = [
    ("Manifesto", RAW + "MANIFESTO.md", "the principles behind the list, also at the end of llms-full.txt"),
    ("Contribution guidelines", RAW + "CONTRIBUTING", "what belongs on the list and how to propose an entry"),
    ("Citation", RAW + "CITATION.cff", "how to cite the list"),
    ("License", RAW + "LICENSE", "MIT"),
]

TOC_HEADINGS = {"Contents", "Table of Contents"}
# Entries of the table of contents that llms.txt leaves out of its sections.
SKIP_SECTIONS = {"Contributions", "Citation"}

FENCE = re.compile(r"^\s*(```|~~~)")
HEADING = re.compile(r"^(#{1,6})\s+(.*?)\s*$")
TOC_ITEM = re.compile(r"^(\s*)[-*+]\s+\[(.+?)\]\((#[^)\s]+)\)\s*$")
LIST_ITEM = re.compile(r"^\s*(?:[-*+]|\d+\.)\s+(.*)$")
URL_LINK = re.compile(r"\]\(https?://")
CELL_SPLIT = re.compile(r"(?<!\\)\|")
EXPLICIT_ID = re.compile(r"<a\s+(?:id|name)=\"([^\"]+)\"\s*>\s*</a>")

NOTE_REF = re.compile(r"\s*<sup>\[(\d+)\]\(#[^)\s]*\)</sup>")
SMALL = re.compile(r"<small>.*?</small>", re.IGNORECASE)
COMMENT = re.compile(r"<!--.*?-->")
HTML_TAG = re.compile(r"</?(?:a|img|div|span|small|sup|sub|br|p|picture|source)\b[^>]*>", re.IGNORECASE)
LINKED_IMAGE = re.compile(r"\[!\[([^\]]*)\]\(([^)\s]+)\)\]\(([^)\s]+)\)")
IMAGE = re.compile(r"!\[[^\]]*\]\([^)\s]+\)")
BADGE = re.compile(r"shields\.io|badge|contrib\.rocks", re.IGNORECASE)
RELATIVE_LINK = re.compile(r"\]\((?!https?://|mailto:)([^)\s]+)\)")
SEPARATOR_CELL = re.compile(r":?-{3,}:?")


@dataclass
class Section:
    name: str
    anchor: str
    note: str = ""


def code_mask(lines: list[str]) -> list[bool]:
    """For each line, whether it is part of a fenced code block, fences included."""
    mask, inside = [], False
    for line in lines:
        fence = bool(FENCE.match(line))
        mask.append(inside or fence)
        if fence:
            inside = not inside
    return mask


def strip_html(text: str) -> str:
    return HTML_TAG.sub("", text)


def heading_text(raw: str) -> str:
    """A heading or link label without its HTML and the emoji around it, such as '🚀 Start Here'."""
    text = re.sub(r"^[^\w(]+", "", strip_html(raw))
    return re.sub(r"[^\w)?!.]+$", "", text).strip()


def anchor_key(anchor: str) -> str:
    """Compare anchors loosely, since emoji leave invisible characters behind in some of them."""
    return re.sub(r"[^\w-]", "", anchor.lstrip("#").lower())


def gfm_anchor(text: str) -> str:
    """The anchor GitHub and the site give a heading.

    Both keep Unicode marks and joiners, so '✏️ Cheat Sheets' starts with an
    invisible variation selector: `\ufe0f-cheat-sheets`, not `-cheat-sheets`.
    """
    def kept(char: str) -> bool:
        return char.isalnum() or char in "_- \u200d" or unicodedata.category(char)[0] in "MN"

    return "".join(c for c in strip_html(text).strip().lower() if kept(c)).replace(" ", "-")


def inline(markdown: str) -> str:
    """A blockquote or heading as one line of Markdown, without HTML or emphasis markers."""
    text = strip_html(markdown)
    text = re.sub(r"(\*\*|__)(.+?)\1", r"\2", text)
    text = re.sub(r"(?<![\w\\*])\*(?!\s)([^*]+?)(?<![\s\\])\*(?![\w*])", r"\1", text)
    return re.sub(r"\s+", " ", text).strip()


def split_row(line: str) -> list[str]:
    return [cell.strip() for cell in CELL_SPLIT.split(line.strip())[1:-1]]


def count_entries(lines: list[str]) -> int:
    """List items with a link, and table rows whose first cell is a link."""
    count = 0
    for line in lines:
        item = LIST_ITEM.match(line)
        if item:
            count += bool(URL_LINK.search(item.group(1)))
        elif line.lstrip().startswith("|"):
            cells = split_row(line)
            count += bool(cells and URL_LINK.search(cells[0]))
    return count


def tagline(lines: list[str]) -> str:
    """The blockquote that opens a section, if it has one."""
    quote: list[str] = []
    for line in lines:
        text = line.strip()
        if text.startswith(">"):
            quote.append(text.lstrip(">").strip())
        elif quote or (text and not SMALL.fullmatch(text)):
            break
    return inline(" ".join(quote)).rstrip(".")


def sections(readme: str) -> tuple[list[Section], list[str]]:
    """The sections the table of contents names, each with its tagline and size.

    Also returns the table of contents entries that match no heading.
    """
    lines = readme.splitlines()
    mask = code_mask(lines)
    heads = []  # (line number, level, anchor keys, anchor on the site)
    toc: list[tuple[int, str, str]] = []  # (depth, label, anchor)
    in_toc = None
    for number, line in enumerate(lines):
        if mask[number]:
            continue
        heading = HEADING.match(line)
        if heading:
            level, text = len(heading.group(1)), heading.group(2)
            explicit = EXPLICIT_ID.findall(text)
            anchor = explicit[0] if explicit else gfm_anchor(text)
            keys = {anchor_key(gfm_anchor(text))} | {anchor_key(a) for a in explicit}
            heads.append((number, level, keys, "#" + anchor))
            if in_toc is not None and level <= in_toc:
                in_toc = None
            if heading_text(text) in TOC_HEADINGS:
                in_toc = level
            continue
        item = TOC_ITEM.match(line) if in_toc is not None else None
        if item:
            toc.append((len(item.group(1).expandtabs(4)), item.group(2), item.group(3)))

    found, missing = [], []
    parent = ""
    for depth, label, anchor in toc:
        name = heading_text(label)
        if depth == 0:
            parent = name
        elif parent:
            name = f"{parent}: {name}"
        if heading_text(label) in SKIP_SECTIONS or (depth and parent in SKIP_SECTIONS):
            continue
        key = anchor_key(anchor)
        match = next((i for i, head in enumerate(heads) if key in head[2]), None)
        if match is None:
            missing.append(label)
            found.append(Section(name, anchor))
            continue
        start, level, _, site_anchor = heads[match]
        end = next((n for n, lvl, *_ in heads[match + 1:] if lvl <= level), len(lines))
        body = [line for n, line in enumerate(lines[start + 1:end], start + 1) if not mask[n]]
        count = count_entries(body)
        size = f"{count} {'entry' if count == 1 else 'entries'}" if count else ""
        quote = tagline(body)
        note = f"{quote} ({size})" if quote and size else quote or size
        found.append(Section(name, site_anchor, note))
    return found, missing


def absolute(match: re.Match) -> str:
    target = match.group(1)
    if target.startswith("#"):
        return f"]({SITE}{target})"
    return f"]({BLOB}{target.removeprefix('./')})"


def unlink_image(match: re.Match) -> str:
    alt, image, link = match.groups()
    return "" if BADGE.search(image) or BADGE.search(link) else f"[{alt}]({link})"


def clean_line(line: str) -> str | None:
    """A README line for llms-full.txt, or None when nothing is left of it."""
    if line.lstrip().startswith("|") and line.rstrip().endswith("|"):
        cells = split_row(line)
        if cells and all(SEPARATOR_CELL.fullmatch(cell) for cell in cells):
            cells = ["---"] * len(cells)
        line = "| " + " | ".join(cells) + " |"
    text = NOTE_REF.sub(r" (note \1)", line)
    text = SMALL.sub("", text)
    text = COMMENT.sub("", text)
    text = HTML_TAG.sub("", text)
    text = LINKED_IMAGE.sub(unlink_image, text)
    text = IMAGE.sub("", text)
    text = RELATIVE_LINK.sub(absolute, text).rstrip()
    if line.strip() and not text.strip():
        return None
    return text


def clean(readme: str) -> str:
    """The README without its table of contents, badges, images, and HTML."""
    lines = readme.splitlines()
    mask = code_mask(lines)
    out: list[str] = []
    skip_level = None
    for line, code in zip(lines, mask):
        heading = None if code else HEADING.match(line)
        if heading:
            level = len(heading.group(1))
            if skip_level is not None and level <= skip_level:
                skip_level = None
            if heading_text(heading.group(2)) in TOC_HEADINGS:
                skip_level = level
        if skip_level is not None:
            continue
        if code:
            out.append(line)
            continue
        cleaned = clean_line(line)
        if cleaned is not None:
            out.append(cleaned)
    return re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n"


def with_source(markdown: str, url: str) -> str:
    """A document with a line naming where it comes from under its title."""
    first, _, rest = markdown.strip().partition("\n")
    if not first.startswith("# "):
        return f"Source: {url}\n\n{markdown.strip()}"
    return f"{first}\n\nSource: {url}\n\n{rest.strip()}"


def link_line(name: str, url: str, note: str = "") -> str:
    return f"- [{name}]({url})" + (f": {note}" if note else "")


def index(found: list[Section]) -> str:
    """llms.txt: a title, a summary, a few paragraphs, and lists of links under H2 headings."""
    out = [f"# {TITLE}", "", f"> {SUMMARY}", ""]
    for paragraph in DETAILS:
        out += [paragraph, ""]
    out += ["## Full list", "", *(link_line(*item) for item in FULL_LIST), ""]
    # Percent-encoded, so an invisible character in an anchor survives copying.
    out += ["## Sections", "", *(link_line(s.name, SITE + quote(s.anchor, safe="#"), s.note) for s in found), ""]
    out += ["## Optional", "", *(link_line(*item) for item in OPTIONAL)]
    return "\n".join(out) + "\n"


def full(readme: str, manifesto: str = "") -> str:
    """llms-full.txt: the cleaned README, then the manifesto."""
    body = clean(readme)
    first, _, rest = body.partition("\n")
    if not first.startswith("# "):
        first, rest = f"# {TITLE}", body
    preface = (
        f"This is the whole of {TITLE} in one file for language models: the list from "
        f"https://github.com/{REPO}, then the manifesto. A shorter index is at {SITE}llms.txt."
    )
    out = [first, "", preface, "", rest.strip()]
    if manifesto.strip():
        out += ["", with_source(manifesto, BLOB + "MANIFESTO.md")]
    return "\n".join(out).strip() + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--readme", type=Path, default=ROOT / "README.md")
    parser.add_argument("--manifesto", type=Path, default=ROOT / "MANIFESTO.md")
    parser.add_argument("--index", type=Path, default=ROOT / "llms.txt", help="where to write llms.txt")
    parser.add_argument("--full", type=Path, default=ROOT / "llms-full.txt", help="where to write llms-full.txt")
    args = parser.parse_args()

    readme = args.readme.read_text(encoding="utf-8")
    found, missing = sections(readme)
    for label in missing:
        print(f"warning: no heading matches the table of contents entry {label!r}", file=sys.stderr)
    manifesto = args.manifesto.read_text(encoding="utf-8") if args.manifesto.exists() else ""
    args.index.write_text(index(found), encoding="utf-8")
    args.full.write_text(full(readme, manifesto), encoding="utf-8")
    print(f"Wrote {args.index} ({len(found)} sections) and {args.full}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
