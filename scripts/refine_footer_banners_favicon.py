from pathlib import Path
from datetime import datetime
import re
import shutil
import sys

ROOT = Path.cwd()
INDEX = ROOT / "index.html"
CSS = ROOT / "styles" / "identity.css"
FAVICON = ROOT / "favicon.svg"

if not INDEX.exists() or not CSS.exists():
    sys.exit("Required files index.html or styles/identity.css are missing.")

html_files = [
    p for p in ROOT.rglob("*.html")
    if not any(part in {".git", "backups", "venv", "__pycache__"} for part in p.parts)
]

index_html = INDEX.read_text(encoding="utf-8")
favicon_pattern = re.compile(
    r'<link\b(?=[^>]*\brel\s*=\s*["\'][^"\']*icon[^"\']*["\'])[^>]*>',
    re.IGNORECASE
)
favicon_tags = favicon_pattern.findall(index_html)

if not favicon_tags:
    sys.exit("Could not find the favicon declaration in index.html.")

# Back up affected files.
backup = ROOT / "backups" / f"footer-banner-favicon-{datetime.now():%Y%m%d-%H%M%S}"
backup.mkdir(parents=True, exist_ok=True)

for path in [CSS, FAVICON] + [p for p in html_files if p != INDEX]:
    if path.exists():
        destination = backup / path.relative_to(ROOT)
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, destination)

# Original Baphomet-inspired mark: symmetrical horns, face and beard.
FAVICON.write_text("""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="13" fill="#0c0c0c"/>
  <g fill="none" stroke="#b65a58" stroke-width="2.25"
     stroke-linecap="round" stroke-linejoin="round">
    <path d="M23 25 C16 20 12 12 8 7 C9 19 13 27 22 31"/>
    <path d="M41 25 C48 20 52 12 56 7 C55 19 51 27 42 31"/>
    <path d="M22 27 C19 33 19 41 23 48 L32 58 L41 48 C45 41 45 33 42 27"/>
    <path d="M22 29 L15 34 L21 37"/>
    <path d="M42 29 L49 34 L43 37"/>
    <path d="M25 34 L29 36 M39 34 L35 36"/>
    <path d="M28 43 L32 45 L36 43"/>
    <path d="M32 45 L32 52"/>
    <path d="M25 48 L32 54 L39 48"/>
  </g>
  <g fill="#b65a58">
    <circle cx="27" cy="39" r="1.5"/>
    <circle cx="37" cy="39" r="1.5"/>
  </g>
</svg>
""", encoding="utf-8")

# Synchronize every page's favicon declaration with index.html.
updated = 0
for path in html_files:
    if path == INDEX:
        continue

    content = path.read_text(encoding="utf-8")
    content = favicon_pattern.sub("", content)

    head_end = re.search(r"</head\\s*>", content, re.IGNORECASE)
    if not head_end:
        continue

    insertion = "\\n    " + "\\n    ".join(favicon_tags) + "\\n"
    content = content[:head_end.start()] + insertion + content[head_end.start():]
    path.write_text(content, encoding="utf-8")
    updated += 1

# Append final overrides so they take precedence over earlier layout rules.
css = CSS.read_text(encoding="utf-8")
css += """

/* Final footer alignment */
footer,
.site-footer,
#site-footer {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 0.7rem !important;
  width: 100%;
  text-align: center !important;
}

footer nav,
.site-footer nav,
#site-footer nav,
footer .footer-links,
.site-footer .footer-links {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 0.65rem !important;
  width: 100%;
  text-align: center !important;
}

footer a,
.site-footer a,
#site-footer a {
  display: block !important;
  width: fit-content;
  margin-inline: auto !important;
  text-align: center !important;
}

footer p,
.site-footer p,
#site-footer p {
  margin: 0.55rem 0 0 !important;
  text-align: center !important;
}

/* Global page banners: clear vertical hierarchy, less visual weight. */
:is(
  .banner,
  .page-banner,
  .global-banner,
  .page-hero,
  .hero-banner,
  .page-header,
  .research-banner,
  .matrix-banner,
  [class*="page-banner"],
  [class*="global-banner"],
  [class*="page-hero"]
) {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: clamp(1.15rem, 2.8vw, 2rem) 1rem !important;
  text-align: center;
}

:is(
  .banner,
  .page-banner,
  .global-banner,
  .page-hero,
  .hero-banner,
  .page-header,
  .research-banner,
  .matrix-banner,
  [class*="page-banner"],
  [class*="global-banner"],
  [class*="page-hero"]
) h1 {
  margin: 0 0 0.25rem !important;
  font-size: clamp(1.8rem, 3.6vw, 2.65rem) !important;
  line-height: 1.15;
}

:is(
  .banner,
  .page-banner,
  .global-banner,
  .page-hero,
  .hero-banner,
  .page-header,
  .research-banner,
  .matrix-banner,
  [class*="page-banner"],
  [class*="global-banner"],
  [class*="page-hero"]
) p {
  max-width: 58ch;
  margin: 0 auto !important;
  font-size: 0.94rem;
  line-height: 1.55;
}

@media (max-width: 640px) {
  :is(
    .banner,
    .page-banner,
    .global-banner,
    .page-hero,
    .hero-banner,
    .page-header,
    .research-banner,
    .matrix-banner,
    [class*="page-banner"],
    [class*="global-banner"],
    [class*="page-hero"]
  ) {
    gap: 0.4rem;
    padding: 1.1rem 0.85rem !important;
  }
}
"""
CSS.write_text(css, encoding="utf-8")

print("Footer centered.")
print("Global banners simplified with vertical text hierarchy.")
print("Baphomet-inspired SVG favicon created.")
print(f"Favicon declarations synchronized on {updated} pages.")
print(f"Backup saved to: {backup.relative_to(ROOT)}")
