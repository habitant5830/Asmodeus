from pathlib import Path
from datetime import datetime
import re
import shutil
import sys

ROOT = Path.cwd()
HTML_FILES = sorted(ROOT.rglob("*.html"))
HTML_FILES = [
    p for p in HTML_FILES
    if not any(part in {"backups", ".git", "venv", "__pycache__"} for part in p.parts)
]

index = ROOT / "index.html"
identity_css = ROOT / "styles" / "identity.css"
atmosphere_js = ROOT / "js" / "atmosphere.js"

if not index.exists():
    sys.exit("Cannot continue: index.html was not found.")
if not identity_css.exists():
    sys.exit("Cannot continue: styles/identity.css was not found.")

index_html = index.read_text(encoding="utf-8")

# Use index.html as the single source of truth for favicon declarations.
favicon_pattern = re.compile(
    r'<link\b(?=[^>]*\brel\s*=\s*["\'][^"\']*icon[^"\']*["\'])[^>]*>',
    re.IGNORECASE
)
favicon_tags = favicon_pattern.findall(index_html)

if not favicon_tags:
    sys.exit("No favicon link was found in index.html. Nothing was changed.")

# Back up only the files this script will modify.
targets = [identity_css]
if atmosphere_js.exists():
    targets.append(atmosphere_js)
targets.extend(p for p in HTML_FILES if p != index)

backup = ROOT / "backups" / f"presentation-refinement-{datetime.now():%Y%m%d-%H%M%S}"
backup.mkdir(parents=True, exist_ok=True)

for path in targets:
    destination = backup / path.relative_to(ROOT)
    destination.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, destination)

# Remove page-navigation transitions from the atmosphere script.
# Preserve a restrained click response without intercepting navigation.
if atmosphere_js.exists():
    atmosphere_js.write_text(
        """/* Subtle interaction feedback; page navigation remains immediate. */
document.addEventListener("click", (event) => {
  const target = event.target.closest(
    "a, button, summary, input[type='checkbox'], input[type='radio'], select"
  );

  if (!target) return;

  target.classList.remove("asm-click-feedback");
  void target.offsetWidth;
  target.classList.add("asm-click-feedback");

  window.setTimeout(() => {
    target.classList.remove("asm-click-feedback");
  }, 180);
});
""",
        encoding="utf-8"
    )

# Keep the site's other visual effects, but eliminate page entrance/exit effects.
css = identity_css.read_text(encoding="utf-8")
css += """

/* Presentation refinement: content should appear immediately. */
body,
body.page-enter,
body.page-exit,
body.is-leaving,
body.page-transition,
.page-enter,
.page-exit,
.page-transition,
.page-transition-overlay {
  animation: none !important;
  opacity: 1 !important;
  transform: none !important;
  filter: none !important;
}

body,
html {
  transition: background-color 180ms ease, color 180ms ease !important;
}

/* Keep interaction feedback brief and unobtrusive. */
.asm-click-feedback {
  animation: asmodeus-click-feedback 180ms ease-out !important;
}

@keyframes asmodeus-click-feedback {
  0% { filter: brightness(1.12); }
  100% { filter: brightness(1); }
}

/* Footer: simple vertical links with copyright beneath. */
footer,
.site-footer,
#site-footer {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  justify-content: flex-start !important;
  gap: 0.65rem !important;
  width: 100%;
  box-sizing: border-box;
  text-align: left !important;
}

footer nav,
.site-footer nav,
#site-footer nav,
footer .footer-links,
.site-footer .footer-links {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  gap: 0.65rem !important;
  width: 100%;
}

footer a,
.site-footer a,
#site-footer a {
  display: block !important;
  width: fit-content;
  margin: 0 !important;
}

footer p,
.site-footer p,
#site-footer p {
  margin: 0.5rem 0 0 !important;
}

@media (prefers-reduced-motion: reduce) {
  .asm-click-feedback {
    animation: none !important;
  }

  html {
    scroll-behavior: auto !important;
  }
}
"""
identity_css.write_text(css, encoding="utf-8")

# Replace favicon declarations on every other HTML page with index.html's exact tags.
updated = 0
for path in HTML_FILES:
    if path == index:
        continue

    content = path.read_text(encoding="utf-8")
    content = favicon_pattern.sub("", content)

    head_end = re.search(r"</head\s*>", content, re.IGNORECASE)
    if not head_end:
        print(f"Skipped favicon update (no head element): {path.relative_to(ROOT)}")
        continue

    insertion = "\n    " + "\n    ".join(favicon_tags) + "\n"
    content = content[:head_end.start()] + insertion + content[head_end.start():]
    path.write_text(content, encoding="utf-8")
    updated += 1

print("Presentation refinement applied.")
print("Page transitions: removed.")
print("Other theme and interaction effects: retained.")
print("Footer layout: simplified to vertical alignment.")
print(f"Favicons synchronized with index.html: {updated} pages.")
print(f"Backup: {backup.relative_to(ROOT)}")
