---
type: guide
title: ReportLab recipes
description: How to read a row's ReportLab Notes and the primitives the catalog actually uses, with frequencies.
tags: [workflow, reportlab, recipes]
---

# ReportLab recipes

The `ReportLab Notes` column is a build recipe: it names the primitives a competent
implementation would use, in the order they matter. This page is the decoder.

A representative note (row: *Swiss Minimal Red-Accent Proposal*):

> canvas.line for header/footer hairlines; Paragraph with red '+' glyph prefix for
> callouts; Table with red header row + gray/white price cells for budget breakdown;
> two-Frame layout for facing spreads.

Read it as a parts list: each clause maps to one construct below.

## The primitives the catalog uses

Frequencies are counted across all 169 rows' notes, so you can see what carries the
catalog's weight:

| Primitive | Rows | What it does in practice |
| --- | --- | --- |
| Canvas drawing (`rect`, `line`, `roundRect`, `wedge`, bezier `Path`, `drawImage`, `drawString`, clipping) | 102 | Color bands, hairlines, badges, organic shapes, full-bleed art |
| `Table` + `TableStyle` | 83 | Data tables, but also card grids, stat strips, and layout scaffolding |
| `Image` flowable | 81 | Photos, chart PNGs, logos placed in the flow |
| `Frame` / `PageTemplate` / `BaseDocTemplate` | 79 | Page architecture: column splits, alternating templates, full-bleed frames |
| `Paragraph` + `ParagraphStyle` | 62 | Every piece of styled text |
| `reportlab.graphics` charts (`Pie`, bar charts, `LinePlot`) | 34 | Native vector charts; donut stats via `Pie` with an inner radius |
| `HRFlowable` | 29 | Hairline rules under headers and between rows |
| `onPage` callbacks | 22 | Repeating furniture: backgrounds, bands, footers, page numbers |
| PIL preprocessing | 12 | Duotone photos, gradient PNGs, rounded-corner masks before embedding |
| `canvas.rotate` | 12 | Vertical spine labels and rotated year/side tabs |

## Recurring recipe patterns

**Page furniture in `onPage`, content in frames.** Backgrounds, header bands, and
footers are drawn once per page in a `PageTemplate.onPage` callback; flowables never
have to know about them.

**Tables as layout, not just data.** A 4-cell price strip, a 3-across team grid, and
a two-column spread are all `Table`s with explicit `colWidths`, zero or hairline
borders, and background fills per cell.

**Gradients are simulated.** ReportLab has no native linear-gradient fill for
arbitrary shapes; the notes say "stepped rect fills" or "PIL-generated gradient PNG"
— stacked thin rectangles for bands, a pre-rendered image where the gradient must be
smooth or clipped to a shape.

**Fonts are the ₹ trap.** Notes that mention currency assume a registered Unicode
TTF (Helvetica Neue TTC subfonts, DejaVu Sans, Noto Sans). The built-in Type1
Helvetica renders ₹ as a black box; if no Unicode font is available, write `Rs.`
instead. Complex scripts go further: Arabic-script text needs shaping ReportLab does
not do, so those rows say to embed the rendered text as a vector or PNG.

**Charts match the document.** Chart clauses assume the chart is built in the same
palette as the page — either `reportlab.graphics` primitives colored directly, or a
matplotlib figure exported on the document's background color and placed as an
`Image`.
