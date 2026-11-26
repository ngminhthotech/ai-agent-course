#!/bin/bash
# Two-pass build: render, find heading pages, rebuild with TOC page numbers
set -e
cd "$(dirname "$0")"
SOFF=/root/.claude/skills/synced/e1769532-40aa-4ad7-90df-e50ece120ae7_f5fd2d13-0666-4070-a61e-61b1f274ce65/docx/scripts/office/soffice.py
render() {
  node build.js
  (cd out && zip -d GiaoTrinh_AIAgent.docx '*/' >/dev/null 2>&1 || true; python3 $SOFF --headless --convert-to pdf GiaoTrinh_AIAgent.docx >/dev/null 2>&1)
}
rm -f out/toc-pages.json
render
python3 tocpages.py
render
python3 tocpages.py --check
pdfinfo out/GiaoTrinh_AIAgent.pdf | grep Pages
