from pathlib import Path
from datetime import datetime
import re
import shutil

ROOT = Path(__file__).resolve().parent.parent
STAMP = datetime.now().strftime("%Y%m%d-%H%M%S")
BACKUP_DIR = ROOT / "backups" / f"before-editorial-pages-{STAMP}"
BACKUP_DIR.mkdir(parents=True, exist_ok=True)

ABOUT_SECTION = r"""
<section class="about-editorial-update" id="purpose-and-method">
  <h2>Purpose and intellectual independence</h2>
  <p>
    Asmodeus is an independent project for investigating ideas, evidence
    and the structures through which people understand the world. Its
    subjects include science, consciousness, philosophy, technology,
    society, power, culture and human experience.
  </p>
  <p>
    The purpose is not to provide a single doctrine or a final explanation
    of reality. It is to make difficult subjects more accessible, connect
    fields of knowledge and encourage careful examination of familiar
    assumptions.
  </p>

  <h2>How research is approached</h2>
  <p>
    Research should make its reasoning inspectable. Where possible,
    articles identify their sources, distinguish factual claims from
    interpretation and explain the limitations of the available evidence.
    Important claims should be open to scrutiny rather than protected
    by confident language.
  </p>
  <ul>
    <li><strong>Established evidence:</strong> findings supported by relevant
      and credible research or documentation.</li>
    <li><strong>Interpretation:</strong> an explanation or synthesis drawn
      from evidence, which may admit alternatives.</li>
    <li><strong>Contested:</strong> claims or explanations for which credible
      disagreement or unresolved evidence exists.</li>
    <li><strong>Speculation:</strong> possibilities that have not been
      established and should not be mistaken for demonstrated facts.</li>
  </ul>

  <h2>Sources, uncertainty and correction</h2>
  <p>
    Sources are not interchangeable. A peer-reviewed study, a government
    report, a historical document, a philosophical argument and a personal
    account each have different strengths and limitations. Their relevance
    should be assessed in context.
  </p>
  <p>
    A citation does not automatically make a claim correct. Research can
    contain methodological weaknesses, conflicting findings and gaps.
    Asmodeus aims to make uncertainty visible and to revise material when
    credible corrections or better evidence become available.
  </p>

  <h2>Question the project, too</h2>
  <p>
    Intellectual independence does not mean immunity from criticism.
    Asmodeus has its own assumptions, editorial choices and limitations.
    Readers should question its arguments, inspect its sources and consider
    explanations that challenge its conclusions.
  </p>
  <p>
    Agreement is not the objective. Better questions, more accurate
    understanding and greater intellectual honesty are.
  </p>

  <h2>What this project is not</h2>
  <p>
    Asmodeus is not a university, scientific journal, government agency or
    professional advisory service. Publication on this website does not
    imply institutional endorsement or formal peer review. The presence of
    an idea in an article does not mean that the project considers it proven.
  </p>
</section>
"""

PRIVACY_SECTION = r"""
<section class="privacy-implementation-update" id="website-privacy-details">
  <h2>Website-specific privacy information</h2>
  <p>
    The following notes describe features implemented by this website.
    They do not replace information that may be supplied by the hosting
    provider or by third-party services.
  </p>

  <h3>Theme preference</h3>
  <p>
    The crimson/electric theme selector stores the selected appearance in
    your browser's local storage using the key
    <code>asmodeus-theme</code>. This allows the site to remember your
    appearance preference on later visits using the same browser.
  </p>
  <p>
    This theme preference is stored locally by the browser. The theme
    functionality itself does not transmit that preference to Asmodeus.
    Local storage is browser storage, not a conventional HTTP cookie.
    Clearing your browser's site data may remove this preference.
  </p>

  <h3>Hosting and server logs</h3>
  <p>
    When you visit a website, its hosting infrastructure may process
    technical information such as IP address, requested URL, date and time,
    browser details and error information. Whether these records are
    collected, how long they are retained and who can access them depend
    on the hosting provider and its configuration.
  </p>
  <p>
    Asmodeus does not make unsupported claims about the hosting provider's
    logging practices or retention periods. Visitors should consult the
    relevant hosting provider's privacy documentation for those details.
  </p>

  <h3>Analytics, advertising and third-party services</h3>
  <p>
    The theme and footer features introduced in this redesign do not add
    analytics or advertising trackers. This statement is limited to those
    features; other scripts, integrations, hosting configurations or
    third-party services used by the website must be assessed separately.
  </p>
  <p>
    Links to external websites take you to services governed by their own
    privacy policies and practices. Asmodeus does not control how those
    external services process information.
  </p>

  <h3>Your browser controls</h3>
  <p>
    You can clear the website's locally stored theme preference through
    your browser's site-data controls. Browser settings can also restrict
    local storage, although some site preferences may then not persist.
  </p>

  <h3>Data requests and contact</h3>
  <p>
    The project should publish a private contact method for privacy
    questions and requests before making specific commitments about
    response procedures or legal request handling. No email address or
    private contact channel is asserted here because one has not been
    verified for this policy.
  </p>
  <p>
    The project's public source repository is
    <a href="https://github.com/habitant5830/Asmodeus">available on GitHub</a>.
    Public issue trackers are not suitable for submitting personal,
    confidential or sensitive information.
  </p>

  <h3>Policy accuracy and future changes</h3>
  <p>
    This information should be reviewed whenever the site's hosting,
    analytics, advertising, embedded content, forms or other data-processing
    features change. The website's actual implementation and the hosting
    provider's documentation should be checked before making more specific
    privacy or legal claims.
  </p>
</section>
"""

def find_page(candidates):
    for name in candidates:
        path = ROOT / name
        if path.exists():
            return path
    return None

def backup(path):
    relative = path.relative_to(ROOT)
    destination = BACKUP_DIR / relative
    destination.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, destination)

def add_section(path, marker, section):
    content = path.read_text(encoding="utf-8")

    if marker in content:
        print(f"Already updated: {path.relative_to(ROOT)}")
        return

    if not re.search(r"</main\s*>", content, re.I):
        print(f"Skipped (no main element): {path.relative_to(ROOT)}")
        return

    backup(path)
    content = re.sub(
        r"</main\s*>",
        section + "\n</main>",
        content,
        count=1,
        flags=re.I,
    )
    path.write_text(content, encoding="utf-8")
    print(f"Updated: {path.relative_to(ROOT)}")

about = find_page(["about.html", "about/index.html"])
privacy = find_page(["privacy.html", "privacy-policy.html", "privacy/index.html"])

if about:
    add_section(about, 'id="purpose-and-method"', ABOUT_SECTION)
else:
    print("No existing About page found; creating about.html.")
    about = ROOT / "about.html"
    backup(about) if about.exists() else None
    about.write_text("""<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="About Asmodeus, its purpose and research principles.">
  <title>About Asmodeus</title>
  <link rel="stylesheet" href="/styles/style.css">
  <link rel="stylesheet" href="/styles/identity.css">
  <link rel="stylesheet" href="/styles/site-footer.css">
  <script src="/js/identity.js" defer></script>
  <script src="/js/site-footer.js" defer></script>
</head>
<body>
  <main class="reading-content">
    <h1>About Asmodeus</h1>
    """ + ABOUT_SECTION + """
  </main>
</body>
</html>
""", encoding="utf-8")

if privacy:
    add_section(privacy, 'id="website-privacy-details"', PRIVACY_SECTION)
else:
    print("No existing Privacy Policy found; creating privacy.html.")
    privacy = ROOT / "privacy.html"
    privacy.write_text("""<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Privacy information for the Asmodeus website.">
  <title>Privacy Policy</title>
  <link rel="stylesheet" href="/styles/style.css">
  <link rel="stylesheet" href="/styles/identity.css">
  <link rel="stylesheet" href="/styles/site-footer.css">
  <script src="/js/identity.js" defer></script>
  <script src="/js/site-footer.js" defer></script>
</head>
<body>
  <main class="reading-content">
    <h1>Privacy Policy</h1>
    <p>
      This page describes privacy-related details of the Asmodeus website.
      The hosting provider's practices and any separately configured
      third-party services must also be considered.
    </p>
    """ + PRIVACY_SECTION + """
  </main>
</body>
</html>
""", encoding="utf-8")

# Integrate the shared footer stylesheet and script into every HTML page.
excluded = {".git", "venv", ".venv", "node_modules", "__pycache__", "backups"}
integrated = 0

for path in ROOT.rglob("*.html"):
    if any(part in excluded for part in path.parts):
        continue

    content = path.read_text(encoding="utf-8")
    original = content

    if not re.search(r'href=["\']/styles/site-footer\.css["\']', content, re.I):
        if re.search(r"</head\s*>", content, re.I):
            content = re.sub(
                r"</head\s*>",
                '\n  <link rel="stylesheet" href="/styles/site-footer.css">\n</head>',
                content,
                count=1,
                flags=re.I,
            )

    if not re.search(r'src=["\']/js/site-footer\.js["\']', content, re.I):
        if re.search(r"</body\s*>", content, re.I):
            content = re.sub(
                r"</body\s*>",
                '\n  <script src="/js/site-footer.js" defer></script>\n</body>',
                content,
                count=1,
                flags=re.I,
            )

    if content != original:
        backup(path)
        path.write_text(content, encoding="utf-8")
        integrated += 1

print(f"\nShared footer integrated into {integrated} HTML page(s).")
print(f"Backups saved under: {BACKUP_DIR.relative_to(ROOT)}")
