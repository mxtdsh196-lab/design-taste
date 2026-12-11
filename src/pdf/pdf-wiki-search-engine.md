---
type: reference
title: Search engine internals
description: How scripts/core.py loads, ranks, and returns catalog rows — and which parts are vestigial.
tags: [search, engine, core.py, bm25]
---

# Search engine internals

`scripts/core.py` is a single stdlib-only file: CSV config, a BM25 implementation,
and the `search()` entry point that `scripts/search.py` wraps. Imports are `csv`,
`re`, `pathlib`, `math`, and `collections` — nothing to install.

## Configuration

| Constant | Value | Meaning |
| --- | --- | --- |
| `DATA_DIR` | `../data` relative to `core.py` | Where the CSV lives |
| `MAX_RESULTS` | `3` | Default result count |
| `CSV_CONFIG["pdf"].search_cols` | `Template Name, Category, Keywords, Best For` | Ranked text |
| `CSV_CONFIG["pdf"].output_cols` | all columns except `No` | Returned fields |

## Ranking

The `BM25` class uses standard parameters `k1=1.5`, `b=0.75`. `tokenize()`
lowercases, strips non-alphanumerics, and keeps only tokens longer than two
characters (see the [practical consequences](overview.md#tokenization-consequences)).
For each row, the four search columns are concatenated into one document; `fit()`
computes document frequencies and lengths; `score()` applies the usual idf × tf
saturation formula. `_search_csv()` ranks all 169 documents, filters to score > 0,
and returns the top N rows' output columns.

`search(query, domain, max_results)` resolves the domain config, checks the file
exists (returning an `error` key if not), and returns
`{query, domain, file, count, results}`.

## Vestigial parts, stated plainly

The engine was extracted from a larger multi-domain design skill, and three remnants
remain that the pdf domain never touches:

- `STACK_CONFIG` is an empty dict, and `_STACK_COLS`, `search_stack()`, and
  `AVAILABLE_STACKS` are unused.
- `detect_domain()` is hardcoded to return `"pdf"`.
- The module docstring still names the parent project it came from.

None of this affects behavior; it is dead weight kept for compatibility with the
parent skill's interface. If you reuse `core.py` for your own CSV catalog, register
your file in `CSV_CONFIG` with `search_cols`/`output_cols` and the rest works
unchanged — that reusability is why the file is structured this way.
