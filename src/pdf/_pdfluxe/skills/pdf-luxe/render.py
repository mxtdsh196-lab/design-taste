#!/usr/bin/env python3
"""pdf-luxe : rend un fichier HTML en PDF A4, vérifie qu'aucune page ne déborde
et exporte un aperçu PNG de chaque page.

Usage : python3 render.py page.html sortie.pdf
Prérequis : pip install playwright && playwright install chromium
            npm i @fontsource/cormorant-garamond @fontsource/inter  (dans le dossier du HTML)
"""
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

CHECK = """() => [...document.querySelectorAll('.page')].map((p, i) => {
  const foot = p.querySelector('footer');
  const limit = foot ? foot.getBoundingClientRect().top : p.getBoundingClientRect().bottom;
  let bottom = 0;
  p.querySelectorAll('section').forEach(s => { bottom = Math.max(bottom, s.getBoundingClientRect().bottom); });
  return {page: i + 1, overflow: Math.round(bottom - limit)};
})"""


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit("Usage : python3 render.py page.html sortie.pdf")
    html, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto(html.as_uri())
        page.wait_for_timeout(600)  # laisse charger les polices
        problems = [r for r in page.evaluate(CHECK) if r["overflow"] > 0]
        page.pdf(path=str(out), prefer_css_page_size=True, print_background=True)
        browser.close()
    for r in problems:
        print(f"⚠ Page {r['page']} : déborde de {r['overflow']} px. Resserre puis relance.")
    subprocess.run(["pdftoppm", "-png", "-r", "80", str(out), str(out.with_suffix(""))], check=False)
    print(f"✓ {out.name} généré" + (" (à corriger)" if problems else " sans débordement"))


if __name__ == "__main__":
    main()
