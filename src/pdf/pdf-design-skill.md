---
name: pdf-design
description: "PDF/print design intelligence — a searchable catalog of 169 real-world PDF template patterns (reports, proposals, invoices, brochures, ebooks, resumes, magazines, catalogs, whitepapers, one-pagers, cover systems). Each entry carries a template name, category, layout spec, typography hierarchy, estimated hex palette, and ReportLab reproduction notes (Platypus frames, canvas bands, TableStyle). Use BEFORE designing any PDF, report, proposal, invoice, brochure, ebook, resume, letterhead, or print document. Triggers: pdf design, report design, proposal layout, invoice template, brochure, ebook, whitepaper, one-pager, print layout, A4, ReportLab, document design, editorial layout."
---

# PDF Design — Print/PDF Template Intelligence

> ## 本包内可直接用（已核实）
>
> 169 条模板**已内嵌进包内**，直接调工具，不需要任何外部脚本：
> - 工具：`search_pdf_templates(query, limit, category)`
> - 实测：`search_pdf_templates("invoice minimal")` → 命中 3 条，返回完整 Layout Spec / Typography / Color Palette / ReportLab Notes
> - 数据源：`src/pdf/_pdfdesign/data/pdf-design.csv`（153,722 字节，10 列，169 行）→ 构建时转成 `pdftemplates.json` 内嵌
> - 实际 12 类，**没有 Invoice 类**：Other 45 / Presentation 35 / Report 19 / One-Pager 17 / Brochure 13 / Proposal 11 / Cover Design 10 / Ebook-Workbook 9 / Catalog 3 / Magazine 3 / Resume-CV 2 / Whitepaper 2
>
> 上游的 Python 检索脚本也留着（`src/pdf/_pdfdesign/scripts/search.py`，纯标准库），在开发目录里可以跑：
> ```bash
> cd src/pdf/_pdfdesign/scripts && python3 search.py "invoice minimal" -n 3
> ```
>
> 补充文档在 `src/pdf/_pdfdesign/openwiki/`（7 篇：目录结构、字段说明、检索原理、撰写流程、ReportLab 要点等），构建时平铺成 `src/pdf/pdf-wiki-*.md` 参与检索。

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

