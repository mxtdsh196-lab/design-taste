---
type: reference
title: Categories
description: The twelve-category taxonomy, exact row counts, and why the 45 Other rows are deliberate.
tags: [catalog, categories, taxonomy]
---

# Categories

The 169 rows split into eleven document-type categories plus `Other`. Counts below
are verified against `data/pdf-design.csv`; they sum to 169, of which 124 are usable
page-layout patterns.

| Category | Rows | What a match gives you |
| --- | --- | --- |
| Presentation | 35 | 16:9 slide systems: title slides, section dividers, content grids |
| Report | 19 | A4 flow documents: covers, TOCs, stat pages, chart spreads |
| One-Pager | 17 | Single-page flyers, fact sheets, checklists, case studies |
| Brochure | 13 | Trifold and bifold panel systems with fold-aware layouts |
| Proposal | 11 | Pitch documents: pricing tables, team grids, process timelines |
| Cover Design | 10 | Cover-page systems, often with swappable shape variants |
| Ebook/Workbook | 9 | Multi-page template families: chapter dividers, worksheets |
| Catalog | 3 | Product lookbooks with image-heavy spreads |
| Magazine | 3 | Editorial grids with modular columns and pull quotes |
| Whitepaper | 2 | Data-heavy B2B documents with chart and stat pages |
| Resume/CV | 2 | Personal one-to-two-page layouts |
| Other | 45 | Decorative and reference assets — see below |

## What a category implies for the build

Presentation rows assume a landscape slide page (roughly 13.3 × 7.5 in) built as one
Platypus page per slide. Report, Proposal, Whitepaper, and Ebook rows assume portrait
A4 flow with `BaseDocTemplate` page templates. Brochure rows describe fold panels —
build them as one landscape page split into equal-width `Frame`s or as separate
portrait pages per panel. Cover Design rows describe a single page you graft onto any
document; several are explicit variant systems ("the same cover with a wave, a
circle-cut, or an arrow shape").

## The `Other` rows are deliberate

45 rows describe images that are not page layouts: font specimens, 3D renders,
product photography, software screenshots. They are kept, labeled, and searchable
because several still carry reusable design signal — a font specimen can inform a
cover title treatment even though it has no grid.

You can recognize them instantly: 19 have `Template Name` starting `N/A`, 12 have a
`Layout Spec` that begins "Not", and 27 say in `Best For` that they are asset or
reference material only. When one surfaces in search results, its own text tells you
it is not a page grid. This is honest labeling, not a defect — dropping the rows
silently would have made the catalog look cleaner while hiding what the source set
actually contained.
