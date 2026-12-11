---
type: guide
title: Search CLI and ranking
description: How to query the catalog well, what BM25 ranks against, and the CLI's exact behavior.
tags: [search, cli, bm25]
---

# Search CLI and ranking

```bash
python3 scripts/search.py "<query>" [-n N]
```

Results print as Markdown: a header block, then each row's full fields. Default is 3
results (`MAX_RESULTS` in `scripts/core.py`); `-n/--max-results` raises or lowers it.

## Query by document type plus mood

Ranking is BM25 over four columns only — `Template Name`, `Category`, `Keywords`,
`Best For` — so queries work best when they speak that vocabulary: a document type
word (report, proposal, invoice, brochure, ebook, deck) plus one or two mood or motif
words (minimal, editorial, retro, corporate, forest, gradient).

```bash
python3 scripts/search.py "proposal retro display type"
python3 scripts/search.py "government institutional report cover"
python3 scripts/search.py "ebook workbook chapter divider"
```

Run two or three queries from different angles and shortlist one or two rows; the
`Layout Spec` and `Best For` fields are how you reject near-misses.

## Tokenization consequences

`core.py` lowercases, strips punctuation, and **drops tokens of two characters or
fewer**. Practical effects:

- `A4` on its own tokenizes to nothing — `python3 scripts/search.py "A4"` prints
  "No results". Add a real word: `"a4 report"` works because `report` survives.
- Hyphenated terms split: `one-pager` becomes `one` + `pager`; only `pager` and
  `one` (3 letters) rank.
- Only rows with a positive BM25 score return, so an off-vocabulary query yields
  "No results" rather than noise.

## Exact CLI behavior

| Case | Output | Exit code |
| --- | --- | --- |
| Matches found | Markdown results | 0 |
| No matches | `No results for: <query>` | 0 |
| Catalog file missing | `Error: File not found: …` on stderr | 1 |

`Other` rows can surface when their keywords match (a font-specimen row matches
"retro typography"). You will recognize them: their `Template Name` starts `N/A` or
their own fields say they are not a page layout. See
[Categories](../catalog/categories.md).
