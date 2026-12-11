---
type: reference
title: Row columns
description: All ten columns of pdf-design.csv, what each contains, and how to read the two that matter most.
tags: [catalog, csv, columns]
---

# Row columns

Every row of `data/pdf-design.csv` has the same ten columns. Four of them
(`Template Name`, `Category`, `Keywords`, `Best For`) are what search ranks against;
all of them come back in results.

## `No`

A 1-based integer index, 1 through 169, unique and gapless. Useful for citing a row.

## `Template Name`

A coined shorthand for the pattern, such as `Swiss Minimal Red-Accent Proposal` or
`Navy Circle-Motif School Annual Report`. Nineteen rows have names beginning `N/A` —
these are `Other` rows whose image is not a page layout (see
[Categories](categories.md)); the name says so up front rather than pretending.

## `Category`

One of eleven document-type categories, or `Other`. Exact counts are on the
[Categories](categories.md) page.

## `Keywords`

Comma-separated search vocabulary: style adjectives, motifs, and use cases
(`minimalist proposal, swiss grid, red accent, budget breakdown`). This column does
most of the work when you query by mood.

## `Layout Spec`

The grid, in one dense sentence-cluster: page split, columns, margins, color bands,
image placement, whitespace strategy. This is the column you read first when
deciding whether a pattern fits.

## `Typography`

The type hierarchy: display versus body treatment, serif versus sans, indicative
sizes, casing and tracking. Written to be reproducible with any capable font family,
not tied to a specific typeface.

## `Color Palette`

Estimated hex values **with roles**, not bare swatches:

> White #FFFFFF, Black #111111, Red #E31E24, Light Gray #EDEDED

The role labels (ground, ink, accent, page background, fine print, and similar) are
the point: they let you substitute brand colors without guessing which color does
which job.

## `Best For`

The document types the pattern actually suits — the fastest way to reject a
tempting-but-wrong match.

## `ReportLab Notes`

A concrete build recipe naming exact primitives, not prose about the design:

> canvas.line for header/footer hairlines; Paragraph with red '+' glyph prefix for
> callouts; Table with red header row + gray/white price cells for budget breakdown;
> two-Frame layout for facing spreads.

Averaging around 230 characters per row, these notes are what turn a search result
into working code. [ReportLab recipes](../workflow/reportlab-notes.md) explains how
to read them.

## `Source Image`

A provenance identifier: a 32-hex-character hash plus an image extension, always 36
characters total. 167 values end `.jpg` and 2 end `.png`; two hashes
(`ae39204fa9c63eaa4c56de3c8f4f3840`, `b9e34a44f660cead8ad71ee710fd46a7`) each occur
twice, once per extension. No images ship in this repository — the column exists so
rows remain traceable, not as a usable asset.
