from pathlib import Path
from collections import defaultdict
import hashlib
import subprocess

ROOT = Path(__file__).resolve().parent.parent

IGNORE_DIRS = {
    ".git", "venv", ".venv", "node_modules",
    "__pycache__", ".pytest_cache", "backups"
}

SOURCE_EXTENSIONS = {
    ".html", ".css", ".js", ".json", ".py",
    ".md", ".svg", ".xml", ".yml", ".yaml"
}

def files():
    for p in ROOT.rglob("*"):
        if not p.is_file():
            continue
        if any(part in IGNORE_DIRS for part in p.relative_to(ROOT).parts):
            continue
        yield p

all_files = list(files())
source_files = [p for p in all_files if p.suffix.lower() in SOURCE_EXTENSIONS]

# Read project text for reference detection.
texts = {}
for p in source_files:
    try:
        texts[p] = p.read_text(errors="ignore")
    except OSError:
        pass

print("\n=== POSSIBLY UNREFERENCED FILES ===")
for candidate in source_files:
    rel = candidate.relative_to(ROOT).as_posix()
    name = candidate.name
    stem = candidate.stem

    if candidate == Path(__file__):
        continue

    references = 0
    for other, content in texts.items():
        if other == candidate:
            continue
        if rel in content or name in content:
            references += 1

    if references == 0:
        print(f"REVIEW: {rel}")

print("\n=== IDENTICAL FILE CONTENTS ===")
hashes = defaultdict(list)
for p in all_files:
    try:
        digest = hashlib.sha256(p.read_bytes()).hexdigest()
        hashes[digest].append(p.relative_to(ROOT).as_posix())
    except OSError:
        pass

for group in hashes.values():
    if len(group) > 1:
        print("POSSIBLE DUPLICATES:")
        for item in group:
            print("  ", item)

print("\n=== EMPTY FILES ===")
for p in all_files:
    if p.stat().st_size == 0:
        print(p.relative_to(ROOT))

print("\n=== LARGE FILES (OVER 500 KB) ===")
for p in sorted(all_files, key=lambda x: x.stat().st_size, reverse=True):
    if p.stat().st_size > 500_000:
        print(f"{p.stat().st_size / 1024:.1f} KB  {p.relative_to(ROOT)}")

print("\n=== CACHE / BUILD ARTEFACTS ===")
for p in all_files:
    rel = p.relative_to(ROOT)
    if (
        "__pycache__" in rel.parts
        or p.suffix in {".pyc", ".pyo"}
        or p.name in {".DS_Store", "Thumbs.db"}
    ):
        print(rel)

print("\n=== GIT STATUS ===")
try:
    result = subprocess.run(
        ["git", "status", "--short", "--ignored"],
        cwd=ROOT, capture_output=True, text=True
    )
    print(result.stdout or "No Git status entries.")
except FileNotFoundError:
    print("Git is unavailable.")

print("\nAudit complete. No files were changed or deleted.")
