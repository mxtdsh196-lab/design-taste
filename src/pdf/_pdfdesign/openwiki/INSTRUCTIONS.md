# OpenWiki brief — pdf-design-skill

## What this repository is

A portable skill that turns "design a PDF" from a blank-page problem into a catalog
lookup. `data/pdf-design.csv` holds 169 analyzed print/PDF template patterns; a
stdlib-only BM25 CLI (`scripts/search.py` over `scripts/core.py`) ranks them for a
query and returns a usable design direction.

## Audience

Two readers, in this order:

1. **An agent** about to generate a PDF, deciding which layout to build and how.
2. **A developer** evaluating whether to install the skill.

Write for someone who wants to *use* it within a minute of landing on the page.

## Scope and priorities

Document, in this order of importance:

1. **The catalog** — what a row contains and why each column exists. The nine columns
   are `No, Template Name, Category, Keywords, Layout Spec, Typography, Color Palette,
   Best For, ReportLab Notes, Source Image`. Emphasize that `Color Palette` gives hex
   values *with roles* and `ReportLab Notes` is a concrete build recipe, not prose.
2. **Search** — how to query it (document type + mood), and that ranking is BM25 over
   `Template Name, Category, Keywords, Best For` with every column returned.
3. **The authoring workflow** — search, shortlist, adapt the palette to the brand,
   build with the ReportLab notes, then render pages to images and inspect visually.
4. **Installation** — as a Claude Code skill, standalone, or folded into an existing
   skill's search layer.

## Facts to state accurately (verify against the repo, do not round)

- 169 total rows; 124 are usable page-layout patterns.
- Category counts: Presentation 35, Report 19, One-Pager 17, Brochure 13, Proposal 11,
  Cover Design 10, Ebook/Workbook 9, Catalog 3, Magazine 3, Whitepaper 2, Resume/CV 2,
  Other 45.
- The 45 `Other` rows are deliberate and labeled: decorative assets such as font
  specimens and 3D renders, kept because they can inform a cover treatment even though
  they are not page grids. Do not present them as a defect or silently omit them.
- Searching requires only the Python standard library. ReportLab and matplotlib are
  needed only to build a document, not to query the catalog.

## Craft rules for the prose

- Lead with what the reader can do, not with what the project "aims to" do.
- Full sentences. Bullets only for genuinely enumerable things.
- No filler openers, no "comprehensive/robust/leverage/delve", no emoji headings.
- Every number must be traceable to the repository. If something is unknown, say so
  rather than estimating.
- Include a Mermaid diagram of the query-to-document flow on the index page.

## Out of scope

- Do not document how the catalog was originally assembled or where the source
  templates came from; the rows are the product.
- Do not include example PDFs or client data.
