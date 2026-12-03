#!/usr/bin/env python3

from pathlib import Path
from html.parser import HTMLParser
import json
import re

ROOT = Path(__file__).resolve().parent.parent
ARTICLE_DIR = ROOT / "articles"
OUTPUT = ROOT / "data" / "writings.json"

CATEGORY_LABELS = {
    "satanism": "Satanism",
    "philosophy": "Philosophy",
    "pleasure": "Pleasure",
    "guides": "Guides",
    "culture": "Culture & Criticism",
}

OVERRIDES = {
    "satanism.html": {
        "category": "satanism",
        "summary": "An introduction to Anton LaVey, LaVeyan Satanism, its principles, symbolism and ritual philosophy.",
        "tags": ["Anton LaVey", "LaVeyan Satanism", "Philosophy", "Ritual"]
    },
    "black-mass.html": {
        "category": "satanism",
        "summary": "Explore the history, legends, symbolism and modern interpretations of the Black Mass.",
        "tags": ["Black Mass", "History", "Ritual", "Anton LaVey"]
    },
    "pleasures.html": {
        "category": "pleasure",
        "summary": "An exploration of common sources of pleasure and human enjoyment.",
        "tags": ["Pleasure", "Human experience", "Enjoyment"]
    },
}

class ArticleParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = []
        self.description = ""
        self.first_paragraph = []
        self.in_title = False
        self.in_paragraph = False
        self.found_paragraph = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)

        if tag == "title":
            self.in_title = True

        if tag == "meta" and attrs.get("name", "").lower() == "description":
            self.description = attrs.get("content", "").strip()

        if tag == "p" and not self.found_paragraph:
            self.in_paragraph = True

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

        if tag == "p" and self.in_paragraph:
            self.in_paragraph = False
            self.found_paragraph = True

    def handle_data(self, data):
        value = " ".join(data.split())
        if not value:
            return

        if self.in_title:
            self.title.append(value)

        if self.in_paragraph:
            self.first_paragraph.append(value)


def clean_text(value):
    value = re.sub(r"\s+", " ", value or "")
    return value.strip()


def classify(path, title, body):
    name = f"{path.name} {title} {body}".lower()

    if any(word in name for word in (
        "satan", "lavey", "la vey", "black mass", "baphomet", "occult"
    )):
        return "satanism"

    if any(word in name for word in (
        "pleasure", "sensory", "enjoyment", "desire", "indulgence"
    )):
        return "pleasure"

    if any(word in name for word in (
        "nihilism", "philosophy", "existence", "meaning of life",
        "consciousness", "freedom", "death"
    )):
        return "philosophy"

    if any(word in name for word in (
        "guide", "firefox", "linux", "browser", "privacy",
        "extension", "terminal", "software", "tool"
    )):
        return "guides"

    return "culture"


def main():
    if not ARTICLE_DIR.exists():
        raise SystemExit("The articles directory does not exist.")

    articles = []

    for path in sorted(ARTICLE_DIR.rglob("*.html")):
        if path.name.startswith("_"):
            continue

        source = path.read_text(encoding="utf-8")
        parser = ArticleParser()
        parser.feed(source)

        title = clean_text(" ".join(parser.title))
        title = re.sub(r"\s*[—|]\s*Asmodeus$", "", title, flags=re.I)

        if not title:
            match = re.search(r"<h1[^>]*>(.*?)</h1>", source, re.I | re.S)
            if match:
                title = clean_text(re.sub(r"<[^>]+>", " ", match.group(1)))

        if not title:
            title = path.stem.replace("-", " ").replace("_", " ").title()

        description = clean_text(parser.description)
        if not description:
            description = clean_text(" ".join(parser.first_paragraph))

        description = re.sub(r"<[^>]+>", "", description)

        relative = "/" + path.relative_to(ROOT).as_posix()
        override = OVERRIDES.get(path.name, {})

        category = override.get(
            "category",
            classify(path, title, source)
        )

        summary = override.get("summary", description)
        tags = override.get("tags", [CATEGORY_LABELS[category]])

        articles.append({
            "title": title,
            "url": relative,
            "category": category,
            "categoryLabel": CATEGORY_LABELS[category],
            "summary": summary[:320],
            "tags": tags,
        })

    articles.sort(
        key=lambda item: (
            ["satanism", "philosophy", "pleasure", "guides", "culture"]
            .index(item["category"]),
            item["title"].lower()
        )
    )

    payload = {
        "title": "Asmodeus Writings",
        "categories": CATEGORY_LABELS,
        "articles": articles,
    }

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8"
    )

    print(f"Built Writings catalogue: {len(articles)} articles.")
    for category in CATEGORY_LABELS:
        count = sum(a["category"] == category for a in articles)
        print(f"  {CATEGORY_LABELS[category]}: {count}")


if __name__ == "__main__":
    main()
