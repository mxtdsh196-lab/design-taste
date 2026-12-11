<!-- markdownlint-disable MD033 MD041 -->

<div align="center">

# 📄 pdf-design-skill

### Stop designing PDFs from a blank page.

**A searchable catalog of 169 print-design patterns — grid, type, palette, and the
exact ReportLab recipe to build each one. One query, one design direction, zero dependencies.**

[![License: MIT](https://img.shields.io/badge/license-MIT-1a7f37.svg?style=flat&labelColor=24292f)](./LICENSE)
[![Python](https://img.shields.io/badge/python-3.x%20stdlib%20only-3776ab.svg?style=flat&labelColor=24292f)](https://www.python.org)
[![Catalog](https://img.shields.io/badge/catalog-169%20patterns-b8402e.svg?style=flat&labelColor=24292f)](./data/pdf-design.csv)
[![Skill](https://img.shields.io/badge/claude%20code-skill-d97706.svg?style=flat&labelColor=24292f)](./SKILL.md)

[Quickstart](openwiki/quickstart.md) · [The catalog](openwiki/catalog/overview.md) ·
[Search](openwiki/search/overview.md) · [Authoring workflow](openwiki/workflow/authoring.md) ·
[ReportLab recipes](openwiki/workflow/reportlab-notes.md) · [Install](openwiki/installation.md)

</div>

---

Every generated PDF tends to look the same: default fonts, an unstyled table, a wall
of text. The missing piece is never the code — it's the design decision underneath:
which grid, how much type contrast, which single accent color does the work. This
skill packages those decisions as data. Ask it for a document type and a mood; it
answers with a finished design direction you can build immediately.

```bash
git clone https://github.com/gaganmanit/pdf-design-skill
cd pdf-design-skill
python3 scripts/search.py "annual report editorial"
```

```markdown
### Result 1
- **Template Name:** Community Wellbeing Magazine Report
- **Category:** Report
- **Layout Spec:** Open-spread layout: chapter opener with a bold circled number over
  a full-bleed cityscape photo and orange color-block, paired with editorial profile
  spreads combining full-page portraits, horizontal bar-chart tables, and pull-quote
  sidebars.
- **Typography:** Large bold condensed numerals/headlines ~72pt, serif italic accent
  for names, 9-10pt sans body in narrow columns.
- **Color Palette:** #E8541E burnt orange, #17284A navy, #F5A623 mustard highlight,
  #FFFFFF page, #2A9D9C teal accent
- **Best For:** municipal/nonprofit annual reports and editorial-style social impact
  publications
- **ReportLab Notes:** Facing Frames on a landscape BaseDocTemplate to simulate a
  two-page spread; circled chapter number via canvas.circle plus centered text;
  HorizontalBarChart from reportlab.graphics.charts.barcharts styled in teal/mustard;
  HRFlowable rules under pull quotes.
```

That's real output. Notice what came back: not inspiration, a **spec** — the palette
carries hex values *with roles*, and the ReportLab notes name the exact primitives
(`BaseDocTemplate`, `canvas.circle`, `HorizontalBarChart`, `HRFlowable`) a build
needs. An agent or a developer goes from this row to a rendered document without
ever seeing the original template.

## How it works

```mermaid
flowchart LR
    A["query:<br/>document type + mood"] --> B["search.py<br/>BM25, stdlib only"]
    B --> C[("pdf-design.csv<br/>169 patterns")]
    C --> D["layout · type ·<br/>palette · recipe"]
    D --> E["ReportLab build"]
    E --> F["render + inspect"]
```

Search ranks four columns (`Template Name`, `Category`, `Keywords`, `Best For`) with
BM25 and returns every field. Querying needs the Python standard library and nothing
else; ReportLab and matplotlib enter only when you build the document.

## What's in the catalog

124 of the 169 rows are usable page-layout patterns across the documents business
work actually produces:

| Category | Rows | | Category | Rows |
| --- | --- | --- | --- | --- |
| Presentation | 35 | | Cover Design | 10 |
| Report | 19 | | Ebook/Workbook | 9 |
| One-Pager | 17 | | Catalog | 3 |
| Brochure | 13 | | Magazine | 3 |
| Proposal | 11 | | Whitepaper · Resume/CV | 2 · 2 |

The remaining 45 rows are labeled `Other` on purpose — font specimens, renders, and
photography that carry cover-treatment ideas but no page grid. Each one says so in
its own text. ([Why they're kept →](openwiki/catalog/categories.md))

## Use it three ways

**As a Claude Code skill** — an agent asked to design any print document loads it and
searches before writing generation code:

```bash
git clone https://github.com/gaganmanit/pdf-design-skill ~/.claude/skills/pdf-design
```

**Standalone** — clone and query; there is no `pip install`:

```bash
python3 scripts/search.py "invoice minimal"
python3 scripts/search.py "proposal retro display type" -n 5
python3 scripts/search.py "trifold brochure corporate"
```

**Folded into your own skill** — copy `data/pdf-design.csv` into your data directory,
or reuse `scripts/core.py` wholesale: it's a single self-contained BM25 engine; add
your CSVs to its `CSV_CONFIG` and they become searchable domains.
([Details →](openwiki/installation.md))

## The workflow the catalog assumes

1. Name the document type and the mood — those two words are your query.
2. Search from two or three angles; shortlist one or two rows.
3. Keep the palette's **roles** (ground / ink / accent), swap hex values for the brand.
4. Build with the row's ReportLab notes — register a Unicode TTF first (built-in
   Type1 Helvetica silently breaks glyphs like ₹).
5. Render pages to images and look at them. Overflow and jammed spacing never show
   up in code review.

The [authoring workflow](openwiki/workflow/authoring.md) and
[ReportLab recipes](openwiki/workflow/reportlab-notes.md) pages expand every step —
including which primitives the catalog leans on, with frequencies counted across all
169 rows (canvas drawing appears in 102 recipes, `Table`/`TableStyle` in 83,
`Frame`/`PageTemplate` architecture in 79).

## Documentation

The full wiki lives in [`openwiki/`](openwiki/index.md) — ten pages covering the
catalog, the search engine internals, and the build workflow, with every numeric
claim verified against the repository.

## License

MIT — see [LICENSE](./LICENSE).
