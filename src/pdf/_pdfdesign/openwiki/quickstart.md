---
type: guide
title: Quickstart
description: What the pdf-design skill does, the query-to-document flow, and where every wiki page lives.
tags: [entrypoint, quickstart]
---

# Quickstart

This repository is a searchable design catalog for PDF and print documents. You give
`scripts/search.py` a document type and a mood; it returns ranked rows from
`data/pdf-design.csv`, each carrying a layout grid, a typography hierarchy, a hex
palette with roles, and a ReportLab build recipe. Searching needs only the Python
standard library.

```bash
python3 scripts/search.py "annual report editorial cover"
python3 scripts/search.py "invoice minimal" -n 5
```

## The flow

```mermaid
flowchart LR
    A["Query:<br/>document type + mood"] --> B["scripts/search.py"]
    B --> C["core.search()<br/>BM25 over Template Name,<br/>Category, Keywords, Best For"]
    C --> D[("data/pdf-design.csv<br/>169 rows")]
    D --> E["Top rows:<br/>Layout Spec · Typography ·<br/>Color Palette · ReportLab Notes"]
    E --> F["Build with ReportLab"]
    F --> G["Render pages to images<br/>and inspect visually"]
```

## Where to go

| You want to | Read | Then check |
| --- | --- | --- |
| Understand what a catalog row gives you | [Catalog overview](catalog/overview.md) | `head -2 data/pdf-design.csv` |
| Know what each of the 10 columns means | [Row columns](catalog/columns.md) | — |
| See the category taxonomy and counts | [Categories](catalog/categories.md) | — |
| Query the catalog well | [Search CLI and ranking](search/overview.md) | `python3 scripts/search.py "brochure trifold"` |
| Understand or reuse the ranking engine | [Search engine internals](search/engine.md) | `scripts/core.py` |
| Go from query to finished document | [Authoring workflow](workflow/authoring.md) | — |
| Turn a row's recipe into code | [ReportLab recipes](workflow/reportlab-notes.md) | — |
| Install the skill | [Installation](installation.md) | `SKILL.md` |

## Repository map

| Path | Role |
| --- | --- |
| `data/pdf-design.csv` | The catalog — 169 rows, one per template pattern |
| `scripts/search.py` | CLI: query in, ranked Markdown results out |
| `scripts/core.py` | Single-file stdlib BM25 engine and CSV config |
| `SKILL.md` | Agent-facing skill definition (triggers, workflow, ground rules) |
| `openwiki/` | This wiki |

There are no automated tests; validation is running the CLI and reading the output.
Wiki updates run locally (`openwiki --update`, or hand-editing the pages) — there is
no CI refresh job.
