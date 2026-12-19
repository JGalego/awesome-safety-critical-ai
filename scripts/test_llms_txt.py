"""Offline tests for llms_txt.py. Run with: python3 -m unittest discover -s scripts"""

import re
import unittest

from llms_txt import BLOB, ROOT, SITE, clean, full, gfm_anchor, index, sections

README = """\
# Awesome Example

[![Awesome](https://awesome.re/badge-flat.svg)](https://awesome.re) ![license](https://img.shields.io/badge/license-MIT-lightgrey.svg)

**👋 Welcome** - a curated space.

![AI for Safety Critical](assets/images/ai4sc.png)

## <a id="toc"></a>Table of Contents

* [🐇 Introduction](#introduction)
  - [What is a Critical System?](#what-is-a-critical-system)
  - [AI in Critical Systems](#ai-in-critical-systems)
* [📝 Articles](#articles)
* [✍️ Blogs / News](#blogs)
* [⚖️ Legislation](#legislation)
* [Contributions](#contributions)
* [Citation](#citation)

## <a id="introduction"></a>🐇 Introduction

### <a id="what-is-a-critical-system"></a>What is a critical system?

<img src="assets/images/therac25.png" height="80px" alt="Therac-25"/> <img src="assets/images/ariane.jpg" height="80px" alt="Ariane"/>

| **Incident**  | **Year** | **References**                         |
|---------------|----------|----------------------------------------|
| **Therac-25** | `1985`   | [Wikipedia](https://en.wikipedia.org/) |

### AI in Critical Systems

It might [misclassify a stop sign](https://spectrum.example) with a sticker.

## <a id="articles"></a>📝 Articles

<small>[🔼 Back to top](#toc)</small>

* (Amrani *et al.*, 2018) [ML + FV = <3? A Survey](https://arxiv.example)
* (Arpteg *et al.*, 2018) [Software Engineering Challenges of Deep Learning](https://arxiv.example/2)

## <a id="blogs"></a>✍️ Blogs / News

<small>[🔼 Back to top](#toc)</small>

* The gospel of Trustworthy AI according to
  * [IBM](https://ibm.example)
  * [NIST](https://nist.example)

[![Podcast](assets/images/podcast.png)](https://podcast.example)

## <a id="legislation"></a>⚖️ Legislation

<small>[🔼 Back to top](#toc)</small>

> Covers safety-critical systems. Entries tagged `Proposal` are not law yet.

### General

* (Japan, 2025) [AI Act](https://japan.example): framework law <sup>[1](#legislation-note-1)</sup>

#### Notes

1. <a id="legislation-note-1"></a>Promotional or framework law.

## Contributions

<small>[🔼 Back to top](#toc)</small>

[![contributors](https://contrib.rocks/image?repo=x/y)](https://github.com/x/y/graphs/contributors)

## Citation

```bibtex
@misc{Example,
  title = {Awesome Example},
}
```

<!-- Footer -->

<div id="particles-js"></div>
"""

MANIFESTO = "# Safety-Critical AI Manifesto 🚀\n\n> Disclaimer.\n\n## Preamble\n\nIn the last decades...\n"

# A link line in llms.txt, as https://llmstxt.org describes it.
LINK_LINE = re.compile(r"^- \[[^\]]+\]\(https?://[^)\s]+\)(?:: .+)?$")


class SectionTests(unittest.TestCase):
    def setUp(self):
        self.found, self.missing = sections(README)
        self.by_name = {section.name: section for section in self.found}

    def test_names_come_from_the_table_of_contents_without_emoji_or_project_sections(self):
        self.assertEqual(
            [section.name for section in self.found],
            ["Introduction", "Introduction: What is a Critical System?", "Introduction: AI in Critical Systems",
             "Articles", "Blogs / News", "Legislation"],
        )
        self.assertEqual(self.missing, [])

    def test_anchors_are_the_explicit_ones_or_the_heading_s(self):
        self.assertEqual(self.by_name["Articles"].anchor, "#articles")
        self.assertEqual(self.by_name["Introduction: AI in Critical Systems"].anchor, "#ai-in-critical-systems")
        self.assertEqual(gfm_anchor("✏️ Cheat Sheets"), "\ufe0f-cheat-sheets")

    def test_entries_are_linked_list_items_and_table_rows_led_by_a_link(self):
        self.assertEqual(self.by_name["Articles"].note, "2 entries")
        self.assertEqual(self.by_name["Blogs / News"].note, "2 entries")
        # A table of incidents whose links are only references, and prose with a link, are not entries.
        self.assertEqual(self.by_name["Introduction"].note, "")

    def test_a_section_s_opening_blockquote_is_its_tagline(self):
        self.assertEqual(self.by_name["Legislation"].note,
                         "Covers safety-critical systems. Entries tagged `Proposal` are not law yet (1 entry)")


class CleanTests(unittest.TestCase):
    def setUp(self):
        self.text = clean(README)

    def test_badges_images_html_and_comments_are_dropped(self):
        self.assertTrue(self.text.startswith("# Awesome Example\n\n**👋 Welcome** - a curated space.\n\n## 🐇 Introduction"))
        for gone in ("shields.io", "awesome.re", "ai4sc.png", "therac25", "contrib.rocks", "<a ", "<small",
                     "Back to top", "<!--", "particles"):
            self.assertNotIn(gone, self.text)

    def test_the_table_of_contents_is_dropped(self):
        self.assertNotIn("Table of Contents", self.text)

    def test_text_that_looks_like_html_but_is_not_is_kept(self):
        self.assertIn("[ML + FV = <3? A Survey](https://arxiv.example)", self.text)

    def test_tables_lose_their_padding(self):
        self.assertIn("| **Incident** | **Year** | **References** |\n| --- | --- | --- |\n"
                      "| **Therac-25** | `1985` | [Wikipedia](https://en.wikipedia.org/) |", self.text)

    def test_note_references_become_text(self):
        self.assertIn("framework law (note 1)\n", self.text)
        self.assertIn("1. Promotional or framework law.", self.text)

    def test_a_linked_picture_keeps_its_link_unless_it_is_a_badge(self):
        self.assertIn("\n[Podcast](https://podcast.example)\n", self.text)

    def test_relative_links_become_absolute(self):
        self.assertEqual(clean("See [the guide](CONTRIBUTING) and [the top](#toc).\n"),
                         f"See [the guide]({BLOB}CONTRIBUTING) and [the top]({SITE}#toc).\n")

    def test_code_blocks_are_left_alone(self):
        self.assertIn("```bibtex\n@misc{Example,\n  title = {Awesome Example},\n}\n```", self.text)


class OutputTests(unittest.TestCase):
    def test_index_follows_the_llms_txt_format(self):
        text = index(sections(README)[0])
        lines = text.splitlines()
        self.assertEqual(lines[0], "# Awesome Safety-Critical AI")
        self.assertTrue(lines[2].startswith("> "))
        headings = [line for line in lines if line.startswith("#")]
        self.assertEqual(headings[1:], ["## Full list", "## Sections", "## Optional"])
        # Below the first H2, every non-empty line is a heading or a link.
        for line in lines[lines.index("## Full list"):]:
            if line and not line.startswith("## "):
                self.assertRegex(line, LINK_LINE)
        self.assertIn("- [Articles](https://awesome.critical-ai.dev/#articles): 2 entries\n", text)

    def test_full_text_ends_with_the_manifesto(self):
        text = full(README, MANIFESTO)
        self.assertTrue(text.startswith("# Awesome Example\n\nThis is the whole of Awesome Safety-Critical AI"))
        self.assertTrue(text.endswith(f"# Safety-Critical AI Manifesto 🚀\n\nSource: {BLOB}MANIFESTO.md\n\n"
                                      "> Disclaimer.\n\n## Preamble\n\nIn the last decades...\n"))

    def test_full_text_without_a_manifesto(self):
        self.assertNotIn("Manifesto", full(README))


class ReadmeTests(unittest.TestCase):
    """The real README, so a change that breaks the index fails here rather than on the site."""

    def test_every_table_of_contents_entry_has_a_heading(self):
        found, missing = sections((ROOT / "README.md").read_text(encoding="utf-8"))
        self.assertEqual(missing, [])
        self.assertGreater(len(found), 10)


if __name__ == "__main__":
    unittest.main()
