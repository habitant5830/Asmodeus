from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
EXCLUDED = {".git", "venv", ".venv", "node_modules", "__pycache__"}

changed = 0
skipped = 0

for path in ROOT.rglob("*.html"):
    if any(part in EXCLUDED for part in path.parts):
        continue

    try:
        source = path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, OSError):
        skipped += 1
        continue

    original = source

    if not re.search(r'<link[^>]+href=["\']/styles/identity\.css["\']', source, re.I):
        link = '\n  <link rel="stylesheet" href="/styles/identity.css">\n'
        if re.search(r"</head\s*>", source, re.I):
            source = re.sub(r"</head\s*>", link + "</head>", source, count=1, flags=re.I)

    if not re.search(r'<script[^>]+src=["\']/js/identity\.js["\']', source, re.I):
        script = '\n  <script src="/js/identity.js" defer></script>\n'
        if re.search(r"</body\s*>", source, re.I):
            source = re.sub(r"</body\s*>", script + "</body>", source, count=1, flags=re.I)

    if source != original:
        path.write_text(source, encoding="utf-8")
        changed += 1

print(f"Identity system integrated into {changed} HTML page(s).")
if skipped:
    print(f"Skipped {skipped} unreadable HTML file(s).")
