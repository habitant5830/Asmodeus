from pathlib import Path
from datetime import datetime
import re
import shutil
import sys

ROOT = Path.cwd()
STAMP = datetime.now().strftime("%Y%m%d-%H%M%S")
BACKUP = ROOT / "backups" / f"site-identity-refresh-{STAMP}"

ABOUT_BACKUPS = [
    ROOT / "backups/before-restoring-original-pages/about-current.html",
    ROOT / "backups/before-editorial-pages-20261203-183641/about.html",
]

# Recover the original personal introduction, not the editorial essay.
original_about = next((p for p in ABOUT_BACKUPS if p.is_file()), None)
if original_about is None:
    sys.exit("STOP: Original About backup not found. No files changed.")

original_html = original_about.read_text(encoding="utf-8")
personal_paragraphs = re.findall(
    r"<p\b[^>]*>.*?</p>", original_html, flags=re.I | re.S
)[:4]

if len(personal_paragraphs) < 4:
    sys.exit("STOP: Could not recover all four original About paragraphs. No files changed.")

# Verify the existing visual before making changes.
hero_image = ROOT / "images/articles/satanism/maklay62-symbol-8744522_1920.jpg"
if not hero_image.is_file():
    sys.exit(f"STOP: Expected opening image not found: {hero_image}. No files changed.")

html_files = [
    p for p in ROOT.rglob("*.html")
    if not any(part in {".git", "node_modules", "backups"} for part in p.parts)
]

targets = [
    ROOT / "about.html",
    ROOT / "privacy.html",
    ROOT / "js/html.js",
    ROOT / "styles/identity.css",
    ROOT / "js/identity.js",
    ROOT / "js/atmosphere.js",
    *html_files,
]

# Preserve the current state of all files that will be touched.
for path in dict.fromkeys(targets):
    if path.is_file():
        destination = BACKUP / path.relative_to(ROOT)
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, destination)

print(f"Backup created: {BACKUP.relative_to(ROOT)}")

# -------------------------------------------------------------------
# ABOUT
# -------------------------------------------------------------------

personal_content = "\n".join(personal_paragraphs)

about_page = f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="About the person behind Asmodeus and the purpose of the project." />
  <title>About — Asmodeus</title>
  <link rel="stylesheet" href="/styles/style.css" />
  <link rel="stylesheet" href="/styles/identity.css" />
  <link rel="icon" href="/favicon.svg" />
</head>
<body>
  <div id="header"></div>

  <main class="about-page">
    <figure class="about-hero-figure">
      <img
        src="/images/articles/satanism/maklay62-symbol-8744522_1920.jpg"
        alt="Symbolic artwork from the Asmodeus Satanism collection"
        fetchpriority="high"
      />
      <figcaption>A visual from the Asmodeus archive.</figcaption>
    </figure>

    <div class="about-page-content">
      <p class="about-eyebrow">The person behind the project</p>
      <h1>About</h1>

      <p class="about-username">evident9265</p>

      {personal_content}

      <div class="about-site-section">
        <p class="about-eyebrow">The project</p>
        <h2>About Asmodeus</h2>

        <p>
          Asmodeus is an independent project for exploring reality, science,
          consciousness, philosophy, technology, society, power, culture and
          human experience.
        </p>

        <p>
          It brings together research, writing and connected ideas. Its aim
          is not to tell readers what to believe, but to make information
          accessible, examine assumptions and encourage independent thought.
        </p>

        <p>
          Evidence, interpretation, contested explanations and speculation
          should be distinguished wherever possible. Sources and uncertainty
          matter, and the project itself should remain open to criticism.
        </p>
      </div>
    </div>
  </main>

  <div id="footer"></div>
  <script src="/js/html.js"></script>
  <script src="/js/identity.js" defer></script>
  <script src="/js/atmosphere.js" defer></script>
</body>
</html>
'''

(ROOT / "about.html").write_text(about_page, encoding="utf-8")

# -------------------------------------------------------------------
# PRIVACY POLICY
# -------------------------------------------------------------------

privacy_page = '''<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="How Asmodeus handles website data and privacy." />
  <title>Privacy — Asmodeus</title>
  <link rel="stylesheet" href="/styles/style.css" />
  <link rel="stylesheet" href="/styles/identity.css" />
  <link rel="icon" href="/favicon.svg" />
</head>
<body>
  <div id="header"></div>

  <main class="privacy-page">
    <p class="about-eyebrow">A straightforward explanation</p>
    <h1>Privacy</h1>

    <p>
      Asmodeus is a static website. It is built with HTML, CSS and JavaScript,
      with JSON files used to provide research and other site content.
    </p>

    <h2>What the website collects</h2>
    <p>
      The website does not provide user accounts, registration, comments or
      visitor-submission forms. Its current application code does not include
      advertising or analytics trackers.
    </p>
    <p>
      The website does not ask visitors to provide personal information.
      Its JavaScript retrieves public content files from the website itself.
    </p>

    <h2>What is stored in your browser</h2>
    <p>
      The crimson and electric-blue theme selector remembers your chosen
      appearance using browser local storage under the key
      <code>asmodeus-theme</code>. This preference stays in your browser and
      is not sent to Asmodeus by the theme selector.
    </p>
    <p>
      The website code does not need an account or a first-party cookie
      to remember this preference. You can remove it by clearing the
      website's stored browser data.
    </p>

    <h2>Hosting and technical information</h2>
    <p>
      Asmodeus is deployed using Cloudflare Pages. Cloudflare Pages projects
      can be served through a <code>pages.dev</code> address.
    </p>
    <p>
      When a visitor requests a website, the hosting provider may process
      technical information such as IP address, requested page, request time,
      browser details and security-related information. This processing is
      part of delivering and protecting the hosting service.
    </p>
    <p>
      Cloudflare determines its own processing practices and applicable
      retention periods. Asmodeus does not claim to control or independently
      know all hosting logs or their retention.
    </p>

    <h2>External websites</h2>
    <p>
      Links to external websites are governed by those websites' own privacy
      policies. Asmodeus does not control their data practices.
    </p>

    <h2>Hosting provider privacy information</h2>
    <p>
      <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">
        Cloudflare Privacy Policy
      </a>
    </p>
    <p>
      <a href="https://developers.cloudflare.com/pages/" target="_blank" rel="noopener noreferrer">
        Cloudflare Pages documentation
      </a>
    </p>

    <p class="privacy-updated">
      Last updated: December 3, 2026.
    </p>
  </main>

  <div id="footer"></div>
  <script src="/js/html.js"></script>
  <script src="/js/identity.js" defer></script>
  <script src="/js/atmosphere.js" defer></script>
</body>
</html>
'''

(ROOT / "privacy.html").write_text(privacy_page, encoding="utf-8")

# -------------------------------------------------------------------
# SHARED NAVIGATION AND VERTICAL FOOTER
# -------------------------------------------------------------------

html_js_path = ROOT / "js/html.js"
html_js = html_js_path.read_text(encoding="utf-8")

# About belongs in the footer, not duplicated in the main navigation.
html_js, removed = re.subn(
    r'^[ \t]*<a href="/about\.html">About</a>\s*\n',
    "",
    html_js,
    count=1,
    flags=re.M,
)

footer = '''const footer = `
  <footer class="asmodeus-footer">
    <nav class="asmodeus-footer-links" aria-label="Footer">
      <a href="/about.html">About</a>
      <a href="/privacy.html">Privacy</a>
    </nav>
    <p class="asmodeus-copyright">
      &copy; ${new Date().getFullYear()} Asmodeus. All rights reserved.
    </p>
  </footer>
`;'''

html_js, footer_count = re.subn(
    r"const footer = `.*?`;",
    footer,
    html_js,
    count=1,
    flags=re.S,
)

if footer_count != 1:
    sys.exit("STOP: Could not safely identify the existing footer in js/html.js.")

html_js_path.write_text(html_js, encoding="utf-8")

# -------------------------------------------------------------------
# SITE-WIDE VISUAL EFFECTS
# -------------------------------------------------------------------

identity_css_path = ROOT / "styles/identity.css"
identity_css = identity_css_path.read_text(encoding="utf-8")

# Avoid duplicating this block if the script is run again.
identity_css = re.sub(
    r"/\* ASMODEUS SITE-WIDE ATMOSPHERE START \*/.*?"
    r"/\* ASMODEUS SITE-WIDE ATMOSPHERE END \*/",
    "",
    identity_css,
    flags=re.S,
)

atmosphere_css = r'''

/* ASMODEUS SITE-WIDE ATMOSPHERE START */

:root {
  --identity-flash: rgba(166, 75, 75, .24);
}

html[data-theme="electric"] {
  --identity-flash: rgba(87, 155, 219, .27);
}

body {
  animation: asmodeus-page-arrive 560ms ease both;
}

body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
  opacity: 0;
  background:
    radial-gradient(
      ellipse at center,
      var(--identity-flash) 0%,
      transparent 70%
    );
}

body.asmodeus-light-flash::after {
  animation: asmodeus-light-bloom 680ms ease-out both;
}

@keyframes asmodeus-page-arrive {
  from {
    opacity: .72;
    filter: brightness(.88);
  }
  to {
    opacity: 1;
    filter: brightness(1);
  }
}

@keyframes asmodeus-light-bloom {
  0%   { opacity: 0; }
  24%  { opacity: .9; }
  100% { opacity: 0; }
}

:where(
  button, input, select, textarea, summary,
  [role="button"], .asmodeus-theme-toggle
) {
  transition:
    color 220ms ease,
    background-color 220ms ease,
    border-color 220ms ease,
    box-shadow 220ms ease,
    transform 220ms ease,
    filter 220ms ease;
}

button:hover,
summary:hover,
[role="button"]:hover,
.asm odeus-theme-toggle:hover {
  box-shadow: 0 0 18px var(--identity-glow);
}

button:active,
summary:active,
[role="button"]:active,
.asm odeus-theme-toggle:active {
  transform: scale(.975);
}

input:checked {
  accent-color: var(--identity-accent);
  filter: drop-shadow(0 0 4px var(--identity-glow));
}

details[open] > summary {
  color: var(--identity-accent-hover);
  text-shadow: 0 0 12px var(--identity-glow);
}

a:active {
  text-shadow: 0 0 12px var(--identity-glow);
}

body.asmodeus-page-exit main,
body.asmodeus-page-exit #header,
body.asmodeus-page-exit #footer {
  opacity: 0;
  transform: translateY(5px);
  transition: opacity 150ms ease, transform 150ms ease;
}

/* About page */

.about-page {
  padding-top: 1.5rem;
}

.about-hero-figure {
  width: 100%;
  max-width: 1000px;
  height: clamp(180px, 32vw, 330px);
  margin: 0 auto 3rem;
  overflow: hidden;
  border: 1px solid var(--identity-border);
  border-radius: 9px;
  background: var(--identity-surface);
  box-shadow: 0 12px 42px rgba(0, 0, 0, .3);
}

.about-hero-figure img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: brightness(.78) saturate(.85);
  transition: filter 500ms ease, transform 700ms ease;
}

.about-hero-figure:hover img {
  filter: brightness(.94) saturate(1);
  transform: scale(1.015);
}

.about-hero-figure figcaption {
  padding: .55rem .8rem;
  color: var(--identity-muted);
  font-size: .75rem;
}

.about-page-content,
.privacy-page {
  max-width: 760px;
  margin: 0 auto;
}

.about-eyebrow {
  color: var(--identity-accent-hover);
  font-size: .72rem;
  font-weight: 600;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.about-username {
  display: inline-block;
  margin: 0 0 1.8rem;
  padding: .35rem .7rem;
  border: 1px solid var(--identity-border);
  border-radius: 4px;
  color: var(--identity-accent-hover);
  font-family: monospace;
  font-size: .9rem;
  letter-spacing: .04em;
  background: var(--identity-glow);
}

.about-site-section {
  margin-top: 3.5rem;
  padding-top: 2rem;
  border-top: 1px solid var(--identity-border);
}

.privacy-page h2 {
  margin-top: 2.2rem;
}

.privacy-updated {
  margin-top: 3rem;
  color: var(--identity-muted);
  font-size: .8rem;
}

/* Clean, vertically stacked footer */

#footer {
  margin-top: 4rem;
}

.asmodeus-footer {
  width: min(100% - 2rem, 1100px);
  margin: 0 auto;
  padding: 1.8rem 0 1.4rem;
  border-top: 1px solid var(--identity-border);
}

.asmodeus-footer-links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: .65rem;
}

.asmodeus-footer-links a {
  color: var(--identity-muted);
  font-size: .9rem;
  text-decoration: none;
}

.asmodeus-footer-links a:hover {
  color: var(--identity-accent-hover);
}

.asmodeus-copyright {
  margin: 1.5rem 0 0;
  color: var(--identity-muted);
  font-size: .75rem;
  letter-spacing: .025em;
}

@media (max-width: 700px) {
  .about-hero-figure {
    height: 210px;
    margin-bottom: 2rem;
  }

  .asmodeus-footer {
    width: calc(100% - 2rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }

  body::after {
    display: none !important;
  }
}

/* ASMODEUS SITE-WIDE ATMOSPHERE END */
'''

# Correct class spelling in CSS selectors.
atmosphere_css = atmosphere_css.replace(".asm odeus-theme-toggle", ".asmodeus-theme-toggle")

identity_css_path.write_text(
    identity_css.rstrip() + "\n\n" + atmosphere_css,
    encoding="utf-8",
)

# -------------------------------------------------------------------
# INTERACTION AND PAGE-TRANSITION SCRIPT
# -------------------------------------------------------------------

atmosphere_js = r'''/* Asmodeus — site-wide interaction atmosphere */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) return;

  const body = document.body;
  if (!body) return;

  let flashTimer = null;
  let navigationPending = false;

  function flash() {
    body.classList.remove("asmodeus-light-flash");
    void body.offsetWidth;
    body.classList.add("asmodeus-light-flash");

    window.clearTimeout(flashTimer);
    flashTimer = window.setTimeout(() => {
      body.classList.remove("asmodeus-light-flash");
    }, 720);
  }

  document.addEventListener("click", event => {
    if (event.defaultPrevented) return;

    const target = event.target instanceof Element
      ? event.target.closest(
          "a, button, summary, label, input, select, textarea, [role='button']"
        )
      : null;

    if (!target) return;

    flash();

    const link = target.closest("a[href]");
    if (!link || navigationPending) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;

    let destination;
    try {
      destination = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (destination.origin !== window.location.origin) return;
    if (destination.pathname === window.location.pathname &&
        destination.search === window.location.search) return;

    navigationPending = true;
    event.preventDefault();
    body.classList.add("asmodeus-page-exit");

    window.setTimeout(() => {
      window.location.assign(destination.href);
    }, 155);
  });

  document.addEventListener("change", event => {
    const target = event.target;
    if (target instanceof Element &&
        target.matches("input, select, textarea")) {
      flash();
    }
  });
})();
'''

(ROOT / "js/atmosphere.js").write_text(atmosphere_js, encoding="utf-8")

# -------------------------------------------------------------------
# APPLY THE SHARED IDENTITY AND EFFECTS TO ALL SITE PAGES
# -------------------------------------------------------------------

for page in html_files:
    content = page.read_text(encoding="utf-8", errors="replace")

    # Remove any old custom footer injection so html.js owns the footer.
    content = re.sub(
        r'\s*<link[^>]+href=["\']/styles/site-footer\.css["\'][^>]*>',
        "",
        content,
        flags=re.I,
    )
    content = re.sub(
        r'\s*<script[^>]+src=["\']/js/site-footer\.js["\'][^>]*></script>',
        "",
        content,
        flags=re.I,
    )

    if not re.search(r'href=["\']/styles/identity\.css["\']', content, re.I):
        content = re.sub(
            r"</head>",
            '  <link rel="stylesheet" href="/styles/identity.css" />\n</head>',
            content,
            count=1,
            flags=re.I,
        )

    if not re.search(r'src=["\']/js/identity\.js["\']', content, re.I):
        content = re.sub(
            r"</body>",
            '  <script src="/js/identity.js" defer></script>\n</body>',
            content,
            count=1,
            flags=re.I,
        )

    if not re.search(r'src=["\']/js/atmosphere\.js["\']', content, re.I):
        content = re.sub(
            r"</body>",
            '  <script src="/js/atmosphere.js" defer></script>\n</body>',
            content,
            count=1,
            flags=re.I,
        )

    page.write_text(content, encoding="utf-8")

print("About page rebuilt using the original personal introduction.")
print("Opening visual added from the existing Satanism image collection.")
print("Privacy policy rewritten around the site's current implementation.")
print("About removed from the main navigation.")
print("About and Privacy placed vertically in the footer.")
print("Copyright added below the footer links.")
print("Theme-aware interaction effects and page transitions enabled.")
print(f"Shared identity and atmosphere applied to {len(html_files)} HTML pages.")
print("Reduced-motion preferences are respected.")
print(f"All previous versions are preserved in: {BACKUP.relative_to(ROOT)}")
