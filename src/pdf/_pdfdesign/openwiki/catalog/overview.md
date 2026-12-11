---
type: guide
title: The PDF Design Catalog
description: What the 169-row pdf-design.csv catalog contains, the 124 usable layouts versus 45 deliberate asset rows, and how a row is structured.
tags: [catalog, csv, pdf-design]
---

# The PDF Design Catalog

You can stop starting PDF design from a blank page by querying
`data/pdf-design.csv`, a catalog of 169 analyzed print/PDF template patterns. Each
row captures a real-world design as a structured set of fields you can act on: a
layout grid, a typography hierarchy, an estimated color palette with roles, and a
concrete ReportLab reproduction recipe.

The catalog is the product. It is a single UTF-8 CSV with a header row and 169 data
rows, indexed 1 through 169 in the `No` column with no gaps or duplicates. 124 of
those rows are usable page-layout patterns, and the remaining 45 are deliberately
labeled `Other` decorative assets — font specimens, 3D renders, and photographs that
can inform a cover treatment but are not page grids. For the full category breakdown
see [Categories](categories.md).

## What you get from a row

Every row has the same ten columns, described in detail on
[Row columns](columns.md):

- `No` — a 1-based row index.
- `Template Name` — a shorthand name for the pattern.
- `Category` — one of twelve design categories, or `Other`.
- `Keywords` — the searchable vocabulary that describes the pattern.
- `Layout Spec` — the grid: columns, margins, bands, image placement, whitespace.
- `Typography` — the hierarchy: display/heading/body treatment, serif vs sans, size contrast.
- `Color Palette` — estimated hex values with roles, not bare swatches.
- `Best For` — the document types the pattern suits.
- `ReportLab Notes` — a concrete build recipe, not prose.
- `Source Image` — a 32-hex provenance hash plus an image extension.

Two columns carry the most immediately actionable information. `Color Palette` pairs
each hex value with its role — primary, accent, background, text, cover background,
page background, foil accent, ground, fine print — so you can substitute brand colors
without guessing which color does what. `ReportLab Notes` names the exact ReportLab
primitives to use (Platypus `Frame`s, `PageTemplate`s, canvas bands, `TableStyle`,
`HRFlowable`, chart modules) rather than describing the design in prose.

## How search reaches the catalog

The [search CLI](../search/overview.md) loads this CSV and ranks rows with BM25 over
only four columns — `Template Name`, `Category`, `Keywords`, and `Best For` — while
returning every output column for the top matches. Querying requires only the Python
standard library; ReportLab and matplotlib are needed only when you build a document
from a matched row. See the [authoring workflow](../workflow/authoring.md) for the
end-to-end loop.

## Where the data lives

- `/data/pdf-design.csv` — the catalog (153 KB, 169 rows, UTF-8).
- `/scripts/core.py` — the loader and BM25 ranker that read it (`_load_csv`,
  `_search_csv`). See [Search engine](../search/engine.md).
- `/scripts/search.py` — the CLI wrapper. See [Search CLI and ranking](../search/overview.md).
