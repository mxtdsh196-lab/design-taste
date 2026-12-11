---
type: guide
title: Installation
description: Installing as a Claude Code skill, running standalone, or folding the catalog into an existing skill.
tags: [installation, setup]
---

# Installation

Three ways in, smallest first.

## Standalone

```bash
git clone https://github.com/gaganmanit/pdf-design-skill
cd pdf-design-skill
python3 scripts/search.py "invoice minimal"
```

Search runs on the Python standard library alone — no `pip install`. ReportLab and
matplotlib are needed only when you build a document from a matched row.

## As a Claude Code skill

```bash
git clone https://github.com/gaganmanit/pdf-design-skill ~/.claude/skills/pdf-design
```

`SKILL.md` carries the frontmatter (`name: pdf-design`) with a trigger description
covering pdf design, report design, proposal layout, invoice template, brochure,
ebook, whitepaper, one-pager, print layout, ReportLab, and document design. Once the
skill is in the skills directory, an agent asked to design any print document loads
it and runs the search CLI before writing generation code.

## Folded into an existing skill

If you already have a skill with a CSV-backed search layer, take the data and
optionally the engine:

1. Copy `data/pdf-design.csv` into that skill's data directory.
2. Register a domain with search columns `Template Name, Category, Keywords,
   Best For` and all columns as output.
3. Or reuse `scripts/core.py` wholesale — it is a single self-contained file; add
   your own CSVs to its `CSV_CONFIG` and they become searchable domains. See
   [Search engine internals](search/engine.md).

## Requirements

| Activity | Needs |
| --- | --- |
| Searching the catalog | Python 3, standard library only |
| Building PDFs from rows | ReportLab; matplotlib for charts; PIL for image preprocessing |
| Refreshing this wiki | Manual: `openwiki --update` locally, or hand-edit the pages |
