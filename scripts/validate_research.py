#!/usr/bin/env python3
import json
import re
import sys
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
CATALOGUE = ROOT / "data" / "research-catalog.json"

def main():
    if not CATALOGUE.is_file():
        print("ERROR: Research catalogue is missing.")
        return 1

    try:
        data = json.loads(CATALOGUE.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError) as error:
        print(f"ERROR: Cannot read catalogue: {error}")
        return 1

    articles = data.get("articles")
    if not isinstance(articles, list) or not articles:
        print("ERROR: Catalogue must contain an articles list.")
        return 1

    required = (
        "id", "title", "description", "url", "status", "category",
        "domains", "topics", "created", "updated", "review"
    )
    seen = set()
    errors = []

    for number, article in enumerate(articles, 1):
        if not isinstance(article, dict):
            errors.append(f"Article {number} is not an object.")
            continue

        missing = [key for key in required if key not in article]
        if missing:
            errors.append(f"Article {number} missing fields: {', '.join(missing)}")
            continue

        identifier = article["id"]
        if not isinstance(identifier, str) or not re.fullmatch(
            r"[a-z0-9]+(?:-[a-z0-9]+)*", identifier
        ):
            errors.append(f"Article {number} has an invalid ID.")
        elif identifier in seen:
            errors.append(f"Duplicate ID: {identifier}")
        seen.add(identifier)

        for field in ("title", "description", "status", "category"):
            if not isinstance(article[field], str) or not article[field].strip():
                errors.append(f"{identifier}: invalid {field}.")

        for field in ("domains", "topics"):
            value = article[field]
            if not isinstance(value, list) or not value or not all(
                isinstance(item, str) and item.strip() for item in value
            ):
                errors.append(f"{identifier}: invalid {field}.")

        dates = []
        for field in ("created", "updated"):
            try:
                dates.append(date.fromisoformat(article[field]))
            except (ValueError, TypeError):
                errors.append(f"{identifier}: invalid {field} date.")
                dates.append(None)

        if all(dates) and dates[1] < dates[0]:
            errors.append(f"{identifier}: updated date precedes created date.")

        url = article["url"]
        parsed = urlparse(url) if isinstance(url, str) else None
        if not parsed or parsed.scheme or parsed.netloc or not parsed.path.startswith("/"):
            errors.append(f"{identifier}: URL must be site-relative.")
        elif not (ROOT / parsed.path.lstrip("/")).is_file():
            errors.append(f"{identifier}: missing page {parsed.path}.")

        review = article["review"]
        if not isinstance(review, dict) or not all(
            isinstance(review.get(key), str) and review[key].strip()
            for key in ("status", "type")
        ):
            errors.append(f"{identifier}: invalid review record.")

    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        return 1

    print(f"Research catalogue valid: {len(articles)} article(s).")
    return 0

if __name__ == "__main__":
    sys.exit(main())
