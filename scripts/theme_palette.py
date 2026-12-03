from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
STYLE_DIR = ROOT / "styles"

# Convert the established Asmodeus crimson palette into dynamic theme colours.
replacements = {
    "#a64b4b": "var(--identity-accent)",
    "#A64B4B": "var(--identity-accent)",
    "#cf7770": "var(--identity-accent-hover)",
    "#CF7770": "var(--identity-accent-hover)",
}

changed_files = 0
changed_values = 0

for path in STYLE_DIR.rglob("*.css"):
    if path.name == "identity.css":
        continue

    content = path.read_text(encoding="utf-8")
    original = content

    for old, new in replacements.items():
        count = content.count(old)
        if count:
            content = content.replace(old, new)
            changed_values += count

    # Handle equivalent RGB colour notation.
    content, rgb_count = re.subn(
        r"rgba?\(\s*166\s*,\s*75\s*,\s*75\s*(?:,\s*([01]?(?:\.\d+)?))?\s*\)",
        lambda m: (
            f"rgba(var(--identity-accent-rgb), {m.group(1)})"
            if m.group(1) is not None
            else "rgb(var(--identity-accent-rgb))"
        ),
        content,
        flags=re.IGNORECASE,
    )

    changed_values += rgb_count

    if content != original:
        path.write_text(content, encoding="utf-8")
        changed_files += 1

print(f"Updated {changed_files} stylesheet(s).")
print(f"Converted {changed_values} hardcoded crimson colour value(s).")
print("Existing CSS files and page content were preserved.")
