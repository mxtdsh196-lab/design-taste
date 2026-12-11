---
type: guide
title: Authoring workflow
description: The five-step loop from a blank brief to a finished, visually inspected PDF.
tags: [workflow, authoring, reportlab]
---

# Authoring workflow

The catalog earns its keep inside a five-step loop. Searching needs only the Python
standard library; ReportLab and matplotlib enter at step 4.

## 1. Name the document type and mood

Before querying, decide two things: what kind of document this is (report, proposal,
invoice, deck, ebook) and what it should feel like (corporate, editorial, playful,
institutional, warm, austere). Those two words are your query vocabulary.

## 2. Search from two or three angles, shortlist one or two rows

```bash
python3 scripts/search.py "proposal editorial retro"
python3 scripts/search.py "pricing catalog corporate"
```

Different angles surface different rows. Read `Layout Spec` to see the grid and
`Best For` to reject near-misses. Shortlist at most two.

## 3. Adopt the palette and layout; adapt hex to the brand

Take the row's layout spec as the skeleton and its palette as the starting point.
When the brand demands different colors, keep the **roles** — which surface is
ground, which is ink, which single color is the accent — and swap only the hex
values. Designs degrade when a palette's role structure is broken, not when its hues
change.

## 4. Build with the ReportLab notes

The row's `ReportLab Notes` name the primitives; [ReportLab
recipes](reportlab-notes.md) expands each one. Ground rules that pair with every
build:

- Register a Unicode TTF (Helvetica Neue TTC subfonts, DejaVu Sans). The built-in
  Type1 Helvetica silently breaks non-ASCII glyphs such as ₹.
- Style every `Paragraph` with an explicit `ParagraphStyle`; never rely on defaults.
- Give every `Table` explicit `colWidths`, and `repeatRows=1` when a header must
  repeat across pages.
- Keep business documents on light backgrounds; let color live in bands, chips, and
  accents.
- Build charts with matplotlib (embedded as images) or `reportlab.graphics`, in the
  same palette as the document.

## 5. Render pages to images and look at them

Rendering-time defects — overflowing headers, jammed letterspacing, orphaned lines,
a chart in the wrong palette — do not show up in code review or text extraction.
Render the PDF to images (PyMuPDF or `pdftoppm`) and inspect at minimum: the cover,
one dense table page, and every chart page. Fix, regenerate, look again. A document
is done when the pages have been seen, not when the script exits 0.
