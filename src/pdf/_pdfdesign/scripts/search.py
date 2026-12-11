#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Search the PDF design template catalog.

Usage: python3 search.py "<query>" [--max-results 3]
"""
import argparse, sys
from core import search, MAX_RESULTS


def format_results(result):
    out = [
        "## PDF Design Search Results",
        f"**Query:** {result['query']} | **Source:** {result['file']} | **Found:** {len(result['results'])} results",
        "",
    ]
    for i, row in enumerate(result["results"], 1):
        out.append(f"### Result {i}")
        for col, val in row.items():
            out.append(f"- **{col}:** {val}")
        out.append("")
    return "\n".join(out)


def main():
    parser = argparse.ArgumentParser(description="Search PDF design template catalog")
    parser.add_argument("query", help="Search keywords")
    parser.add_argument("--max-results", "-n", type=int, default=MAX_RESULTS)
    args = parser.parse_args()

    result = search(args.query, "pdf", args.max_results)
    if "error" in result:
        print(f"Error: {result['error']}", file=sys.stderr)
        sys.exit(1)
    if not result["results"]:
        print(f"No results for: {args.query}")
        sys.exit(0)
    print(format_results(result))


if __name__ == "__main__":
    main()
