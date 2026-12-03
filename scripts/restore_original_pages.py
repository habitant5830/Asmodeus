from pathlib import Path
import re
import shutil
import sys

ROOT = Path(__file__).resolve().parent.parent
BACKUPS = ROOT / "backups"

if not BACKUPS.exists():
    sys.exit("Recovery stopped: no backups directory found. No files changed.")

def newest_backup(filename):
    matches = list(BACKUPS.glob(f"**/{filename}"))
    matches = [p for p in matches if p.is_file()]
    return max(matches, key=lambda p: p.stat().st_mtime) if matches else None

# Locate the original pages before changing anything.
about_backup = newest_backup("about.html")
privacy_backup = (
    newest_backup("privacy.html")
    or newest_backup("privacy-policy.html")
)

if not about_backup or not privacy_backup:
    sys.exit(
        "Recovery stopped: could not locate both original page backups.\n"
        f"About backup: {about_backup}\n"
        f"Privacy backup: {privacy_backup}\n"
        "No files changed. Keep the backups directory intact."
    )

# Preserve the current state before recovery.
recovery_dir = BACKUPS / "before-restoring-original-pages"
recovery_dir.mkdir(parents=True, exist_ok=True)

for source, destination_name in [
    (ROOT / "about.html", "about-current.html"),
    (ROOT / "privacy.html", "privacy-current.html"),
    (ROOT / "privacy-policy.html", "privacy-policy-current.html"),
]:
    if source.exists():
        shutil.copy2(source, recovery_dir / destination_name)

# Restore the original pages from the actual backups.
shutil.copy2(about_backup, ROOT / "about.html")

privacy_destination = (
    ROOT / "privacy.html"
    if (ROOT / "privacy.html").exists()
    else ROOT / "privacy-policy.html"
)
shutil.copy2(privacy_backup, privacy_destination)

# Remove only the footer integration added by the redesign.
excluded = {
    ".git", "venv", ".venv", "node_modules",
    "__pycache__", "backups"
}

removed = 0

for page in ROOT.rglob("*.html"):
    if any(part in excluded for part in page.parts):
        continue

    try:
        html = page.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError):
        continue

    original = html

    html = re.sub(
        r'<link\b[^>]*href=["\']/styles/site-footer\.css["\'][^>]*>\s*',
        '',
        html,
        flags=re.I
    )

    html = re.sub(
        r'<script\b[^>]*src=["\']/js/site-footer\.js["\'][^>]*>\s*</script>\s*',
        '',
        html,
        flags=re.I
    )

    if html != original:
        page.write_text(html, encoding="utf-8")
        removed += 1

print("Original About page restored:", about_backup)
print("Original Privacy page restored:", privacy_backup)
print("Removed custom footer integration from", removed, "HTML pages.")
print("Recovery copies saved in:", recovery_dir)
print("No research articles or theme files were changed.")
