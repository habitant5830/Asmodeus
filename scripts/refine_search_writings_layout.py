from pathlib import Path
from datetime import datetime
import shutil
import sys

ROOT = Path.cwd()
CSS = ROOT / "styles" / "identity.css"

if not CSS.exists():
    sys.exit("styles/identity.css not found.")

backup = ROOT / "backups" / f"search-writing-layout-{datetime.now():%Y%m%d-%H%M%S}"
backup.mkdir(parents=True, exist_ok=True)
shutil.copy2(CSS, backup / "identity.css")

css = r"""

/* ==========================================================
   Global search and writing page — spacing and responsiveness
   ========================================================== */

/* Intro and hero containers */
.global-search-intro,
#global-search-intro,
.writing-hero,
.writings-hero,
.writing-page-hero {
  box-sizing: border-box;
  width: min(100% - 2.5rem, 850px);
  max-width: 850px;
  min-width: 0;
  margin: clamp(2rem, 6vw, 4.5rem) auto clamp(2rem, 5vw, 3.5rem);
  padding: clamp(1.5rem, 4vw, 3rem) clamp(1rem, 3vw, 2rem) !important;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  text-align: center;
  overflow-wrap: anywhere;
}

.global-search-intro h1,
#global-search-intro h1,
.writing-hero h1,
.writings-hero h1,
.writing-page-hero h1 {
  max-width: 100%;
  margin: 0 !important;
  font-size: clamp(2rem, 5vw, 3.25rem);
  line-height: 1.12;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.global-search-intro p,
#global-search-intro p,
.writing-hero p,
.writings-hero p,
.writing-page-hero p {
  width: min(100%, 620px);
  max-width: 620px;
  margin: 0 auto !important;
  font-size: clamp(0.94rem, 1.5vw, 1.05rem);
  line-height: 1.75;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}

.global-search-intro > *,
#global-search-intro > *,
.writing-hero > *,
.writings-hero > *,
.writing-page-hero > * {
  min-width: 0;
  max-width: 100%;
}

/* Search controls should not force horizontal scrolling. */
.global-search-intro input,
.global-search-intro select,
.global-search-intro form,
#global-search-intro input,
#global-search-intro select,
#global-search-intro form {
  box-sizing: border-box;
  width: min(100%, 620px);
  max-width: 100%;
  min-width: 0;
}

/* Search results: responsive card grid. */
.global-search-results,
#global-search-results,
.search-results-grid,
#search-results,
.search-results {
  display: grid !important;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  align-items: stretch;
  gap: clamp(1rem, 2.5vw, 1.5rem);
  width: min(100% - 2.5rem, 1100px);
  max-width: 1100px;
  min-width: 0;
  margin: 2rem auto 4rem;
  padding: 0;
  box-sizing: border-box;
}

/* Prevent long titles, URLs and excerpts from breaking the grid. */
.global-search-results > *,
#global-search-results > *,
.search-results-grid > *,
#search-results > *,
.search-results > * {
  box-sizing: border-box;
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
}

/* Give result cards consistent internal spacing. */
.global-search-results > *,
#global-search-results > *,
.search-results-grid > *,
#search-results > *,
.search-results > * {
  padding: clamp(1rem, 2vw, 1.4rem);
  height: 100%;
}

/* Images and embedded media stay inside their cards. */
.global-search-results img,
#global-search-results img,
.search-results-grid img,
#search-results img,
.search-results img,
.global-search-results video,
#global-search-results video {
  display: block;
  max-width: 100%;
  height: auto;
}

/* Tablet and phone layouts. */
@media (max-width: 760px) {
  .global-search-intro,
  #global-search-intro,
  .writing-hero,
  .writings-hero,
  .writing-page-hero {
    width: min(100% - 2rem, 650px);
    margin: 1.75rem auto 2rem;
    padding: 1.5rem 0.75rem !important;
    gap: 0.85rem;
  }

  .global-search-results,
  #global-search-results,
  .search-results-grid,
  #search-results,
  .search-results {
    width: min(100% - 2rem, 650px);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .global-search-intro,
  #global-search-intro,
  .writing-hero,
  .writings-hero,
  .writing-page-hero {
    width: calc(100% - 1.5rem);
    margin: 1.25rem auto 1.75rem;
    padding: 1.25rem 0.25rem !important;
    gap: 0.7rem;
  }

  .global-search-intro h1,
  #global-search-intro h1,
  .writing-hero h1,
  .writings-hero h1,
  .writing-page-hero h1 {
    font-size: clamp(1.75rem, 9vw, 2.35rem);
  }

  .global-search-results,
  #global-search-results,
  .search-results-grid,
  #search-results,
  .search-results {
    width: calc(100% - 1.5rem);
    grid-template-columns: minmax(0, 1fr);
    gap: 0.85rem;
    margin-top: 1.5rem;
  }
}

/* Keep all these layouts inside the viewport. */
.global-search-intro,
#global-search-intro,
.writing-hero,
.writings-hero,
.writing-page-hero,
.global-search-results,
#global-search-results,
.search-results-grid,
#search-results,
.search-results {
  overflow-x: clip;
}
"""

with CSS.open("a", encoding="utf-8") as f:
    f.write(css)

print("Search and writing layouts refined.")
print("Search results now use a responsive grid.")
print("Intro and hero spacing improved.")
print("Overflow safeguards added for mobile layouts.")
print(f"Original CSS backed up at: {backup.relative_to(ROOT)}")
