from pathlib import Path
from datetime import datetime
import re
import shutil
import sys

ROOT = Path.cwd()
CSS = ROOT / "styles" / "identity.css"
HTML_JS = ROOT / "js" / "html.js"

if not CSS.exists():
    sys.exit("Missing styles/identity.css")

backup = ROOT / "backups" / f"navigation-search-fix-{datetime.now():%Y%m%d-%H%M%S}"
backup.mkdir(parents=True, exist_ok=True)

shutil.copy2(CSS, backup / "identity.css")
if HTML_JS.exists():
    shutil.copy2(HTML_JS, backup / "html.js")

# Correct the shared footer label.
if HTML_JS.exists():
    content = HTML_JS.read_text(encoding="utf-8")
    content = re.sub(
        r'(>\\s*)Privacy(\\s*</a>)',
        r'\1Privacy Policy\2',
        content
    )
    HTML_JS.write_text(content, encoding="utf-8")

# Append final layout overrides.
CSS.write_text(
    CSS.read_text(encoding="utf-8") + r"""

/* ==========================================================
   Navigation, page intro spacing and search result excerpts
   ========================================================== */

/* Mobile navigation: allow a second row instead of clipping Explore. */
@media (max-width: 760px) {
  header,
  .site-header,
  .main-header,
  .header-inner,
  .site-header-inner,
  .header-content,
  .nav-container,
  .navbar {
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
  }

  header,
  .site-header,
  .main-header,
  .header-inner,
  .site-header-inner,
  .header-content,
  .nav-container,
  .navbar {
    flex-wrap: wrap !important;
  }

  header nav,
  .site-header nav,
  .main-header nav,
  .main-nav,
  .site-nav,
  .nav-links,
  .header-nav {
    display: flex !important;
    flex-wrap: wrap !important;
    justify-content: center;
    align-items: center;
    gap: 0.55rem 1rem !important;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
    overflow: visible !important;
  }

  header nav a,
  .site-header nav a,
  .main-nav a,
  .site-nav a,
  .nav-links a {
    white-space: nowrap;
    flex: 0 0 auto;
  }

  header *,
  .site-header *,
  .main-header * {
    min-width: 0;
  }
}

/* Bring page introductions closer to the navigation. */
.global-search-intro,
#global-search-intro,
.writing-hero,
.writings-hero,
.writing-page-hero {
  margin-top: clamp(1.25rem, 3vw, 2rem) !important;
  margin-bottom: clamp(1.75rem, 3vw, 2.5rem) !important;
  padding-top: clamp(1.1rem, 2.5vw, 1.8rem) !important;
  padding-bottom: clamp(1.1rem, 2.5vw, 1.8rem) !important;
  gap: 0.7rem !important;
}

/* Search result descriptions should be excerpts, not entire articles. */
.global-search-results p,
#global-search-results p,
.search-results p,
#search-results p,
.search-results-grid p,
.global-search-result p,
.search-result p,
.search-result-card p,
.result-card p,
.search-card p {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  overflow: hidden;
  overflow-wrap: anywhere;
}

/* Keep long editorial titles and descriptions from stretching cards. */
.global-search-results > *,
#global-search-results > *,
.search-results > *,
#search-results > *,
.search-results-grid > * {
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
}

@media (max-width: 480px) {
  .global-search-intro,
  #global-search-intro,
  .writing-hero,
  .writings-hero,
  .writing-page-hero {
    width: calc(100% - 1.5rem) !important;
    margin-top: 1rem !important;
    padding: 1rem 0.7rem !important;
  }
}
""",
    encoding="utf-8"
)

print("Navigation and spacing refinements applied.")
print("Mobile navigation can wrap instead of clipping Explore.")
print("Search and writing intros moved closer to the navigation.")
print("Search result descriptions visually limited to four lines.")
print("Footer label updated to Privacy Policy where found.")
print(f"Backup: {backup.relative_to(ROOT)}")
