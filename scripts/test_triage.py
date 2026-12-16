import unittest
from datetime import datetime, timezone

import triage

NOW = datetime(2026, 12, 16, tzinfo=timezone.utc)


def repo(stars=500, created="2024-01-01T00:00:00Z", pushed="2026-12-01T00:00:00Z", archived=False):
    return {"full_name": "a/b", "stargazers_count": stars, "created_at": created, "pushed_at": pushed, "archived": archived}


class TriageTest(unittest.TestCase):
    def test_counts_only_added_list_items(self):
        patch = "@@ -1 +1,4 @@\n * old\n+* one\n+  * nested\n+prose\n-* gone"
        self.assertEqual(triage.added_entries(patch), ["* one", "  * nested"])

    def test_linked_repos_are_deduplicated(self):
        entries = ["* [x](https://github.com/A/b) and https://github.com/a/B.git", "* https://example.com"]
        self.assertEqual(triage.linked_repos(entries), ["A/b"])

    def test_affiliation(self):
        self.assertIn("No affiliation box", triage.affiliation("- [ ] I have no affiliation with this work."))
        self.assertIn("unaffiliated", triage.affiliation("- [x] I have no affiliation with this work."))
        self.assertIn("Declared as affiliated", triage.affiliation("- [X] I am affiliated with this work"))
        self.assertIn("Both", triage.affiliation("- [x] I have no affiliation\n- [x] I am affiliated"))

    def test_repo_within_the_rules(self):
        self.assertTrue(triage.describe_repo("a/b", repo(), NOW).startswith("\u2705"))

    def test_repo_outside_the_rules(self):
        line = triage.describe_repo("a/b", repo(0, "2026-12-15T00:00:00Z", archived=True), NOW)
        for expected in ("under 100 stars", "less than 6 months old", "archived"):
            self.assertIn(expected, line)
        self.assertIn("no pushes", triage.describe_repo("a/b", repo(pushed="2025-01-01T00:00:00Z"), NOW))

    def test_unreadable_repo(self):
        self.assertIn("could not read", triage.describe_repo("a/b", None, NOW))

    def test_report_flags_multiple_entries(self):
        self.assertIn("Adds 2 entries", triage.report(["* a", "* b"], "", {}, NOW))


if __name__ == "__main__":
    unittest.main()
