---
name: pdf-design
description: "PDF/print design intelligence — a searchable catalog of 169 real-world PDF template patterns (reports, proposals, invoices, brochures, ebooks, resumes, magazines, catalogs, whitepapers, one-pagers, cover systems). Each entry carries a template name, category, layout spec, typography hierarchy, estimated hex palette, and ReportLab reproduction notes (Platypus frames, canvas bands, TableStyle). Use BEFORE designing any PDF, report, proposal, invoice, brochure, ebook, resume, letterhead, or print document. Triggers: pdf design, report design, proposal layout, invoice template, brochure, ebook, whitepaper, one-pager, print layout, A4, ReportLab, document design, editorial layout."
---

# PDF Design — Print/PDF Template Intelligence

A pattern catalog of 169 real-world PDF/print design templates, visually analyzed
into structured, reusable rows. Instead of
staring at a blank A4 page, search the catalog for a direction, then reproduce it
with the ReportLab notes in the matching row.

## How to use

Search before designing any PDF:

```bash
python3 scripts/search.py "<keywords>" [-n <max_results>]
```

Examples:

```bash
python3 scripts/search.py "annual report editorial cover"
python3 scripts/search.py "invoice minimal"
python3 scripts/search.py "proposal retro display type"
python3 scripts/search.py "ebook workbook chapter divider"
python3 scripts/search.py "trifold brochure corporate"
```

Each result row gives you:

| Field | What it's for |
|-------|---------------|
| Template Name | shorthand for the pattern |
| Category | Report, Proposal, Invoice, Brochure, Ebook/Workbook, Resume/CV, Magazine, Catalog, Whitepaper, One-Pager, Presentation, Cover Design, Other |
| Layout Spec | the grid: columns, margins, bands, image placement, whitespace strategy |
| Typography | hierarchy: display/heading/body treatment, serif vs sans, size contrast |
| Color Palette | estimated hex values with roles |
| Best For | the document types the pattern suits |
| ReportLab Notes | concrete reproduction recipe: Platypus Frames, PageTemplates, canvas bands, TableStyle, HRFlowable, chart modules |

## Workflow

1. Identify the document type (report? proposal? rate card?) and the mood
   (corporate, editorial, playful, institutional).
2. Search 2–3 times with different keyword angles; shortlist 1–2 rows.
3. Adopt the row's palette and layout spec; adapt hex values to the brand.
4. Build with the ReportLab notes — they name the exact primitives
   (BaseDocTemplate + PageTemplates, onPage callbacks for bands/footers,
   Table with explicit colWidths, reportlab.graphics charts).
5. Render pages to images and visually inspect before shipping.

## Ground rules that pair well with this catalog

- Register a Unicode TTF (e.g. Helvetica Neue TTC subfonts, DejaVu Sans) —
  built-in Type1 Helvetica breaks non-ASCII glyphs like ₹.
- Style every Paragraph explicitly; never rely on default styles.
- Explicit column widths on every Table; `repeatRows=1` for running headers.
- Light backgrounds for business documents; color lives in bands and accents.
- Charts as matplotlib PNGs or reportlab.graphics, palette-matched to the design.

