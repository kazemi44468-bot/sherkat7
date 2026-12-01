#!/usr/bin/env python3
"""Ensure every deployed معاونت page uses the canonical root favicon.

This runs during the Pages build, so existing and newly added HTML pages
receive the same local favicon without maintaining per-page link tags.
"""
from pathlib import Path
import os
import re

root = Path(".")
icon_re = re.compile(r"<link\b[^>]*>", re.IGNORECASE)
rel_re = re.compile(r"\brel\s*=\s*(['\"])(.*?)\1", re.IGNORECASE)

for page in root.rglob("*.html"):
    if any(part.startswith(".") for part in page.relative_to(root).parts):
        continue
    html = page.read_text(encoding="utf-8")
    if not re.search(r"<head\b", html, re.IGNORECASE):
        continue

    def keep_non_favicon(match):
        tag = match.group(0)
        rel = rel_re.search(tag)
        if rel and rel.group(2).strip().lower() in {"icon", "shortcut icon"}:
            return ""
        return tag

    html = icon_re.sub(keep_non_favicon, html)
    href = os.path.relpath(root / "favicon.ico", page.parent).replace(os.sep, "/")
    links = (
        f'<link rel="icon" href="{href}" sizes="any">\n'
        f'<link rel="shortcut icon" href="{href}">'
    )
    html = re.sub(r"</head\s*>", lambda match: links + "\n" + match.group(0), html, count=1, flags=re.IGNORECASE)
    page.write_text(html, encoding="utf-8")
