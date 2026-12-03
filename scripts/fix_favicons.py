from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
EXCLUDED = {
    ".git", "venv", ".venv", "node_modules",
    "__pycache__", "backups"
}

updated = 0

for path in ROOT.rglob("*.html"):
    if any(part in EXCLUDED for part in path.parts):
        continue

    try:
        html = path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError):
        continue

    original = html

    # Remove old favicon declarations, including broken PNG/ICO paths.
    html = re.sub(
        r'<link\b(?=[^>]*\brel\s*=\s*["\'][^"\']*icon[^"\']*["\'])[^>]*>',
        '',
        html,
        flags=re.I
    )

    # Insert one consistent, root-relative favicon reference.
    favicon = (
        '\n  <link rel="icon" type="image/svg+xml" '
        'href="/favicon.svg?v=2">\n'
    )

    if re.search(r"</head\s*>", html, re.I):
        html = re.sub(
            r"</head\s*>",
            favicon + "</head>",
            html,
            count=1,
            flags=re.I
        )

    if html != original:
        path.write_text(html, encoding="utf-8")
        updated += 1

print(f"Updated favicon references in {updated} HTML pages.")
print("Canonical icon: /favicon.svg")
