(async function () {
  "use strict";

  const container = document.getElementById("review-records");
  if (!container) return;

  const make = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };

  try {
    const [reviewsResponse, catalogueResponse] = await Promise.all([
      fetch("/data/research-reviews.json"),
      fetch("/data/research-catalog.json")
    ]);

    if (!reviewsResponse.ok) {
      throw new Error("Review records could not be loaded.");
    }

    const reviews = await reviewsResponse.json();

    let catalogue = { articles: [] };

    if (catalogueResponse.ok) {
      catalogue = await catalogueResponse.json();
    }

    const records = Object.entries(reviews).map(([id, record]) => ({
      id,
      ...record
    }));

    container.replaceChildren();

    if (!records.length) {
      container.textContent = "No review records have been published.";
      return;
    }

    for (const record of records) {
      const article = (catalogue.catalog?.articles || catalogue.articles || [])
        .find(item => item.id === record.articleId);

      const card = make("article", "review-record");
      const heading = make(
        "h3",
        "",
        article?.title || record.articleId
      );

      const status = make(
        "p",
        "review-status-line",
        `Status: ${record.reviewStatus || "Unspecified"}`
      );

      const type = make(
        "p",
        "review-muted",
        `Review type: ${record.reviewType || "Unspecified"}`
      );

      const peerReview = make(
        "p",
        "review-muted",
        `External peer review: ${record.externalPeerReview ? "Confirmed in record" : "Not recorded"}`
      );

      const scope = make("p", "review-scope", record.scope || "");

      const assessments = make("div", "review-assessments");
      assessments.appendChild(make("h4", "", "Assessment results"));

      for (const item of record.assessments || []) {
        const assessment = make("article", "review-assessment");
        assessment.append(
          make("h5", "", item.criterion),
          make("p", "review-assessment-status", item.status),
          make("p", "", item.assessment),
          make("p", "review-assessment-limitation", `Limitation: ${item.limitations}`)
        );
        assessments.appendChild(assessment);
      }

      const history = make("div", "review-history");
      history.appendChild(make("h4", "", "Review history"));

      for (const entry of record.reviewHistory || []) {
        const event = make("article", "review-history-entry");
        event.append(
          make("p", "review-history-date", entry.date || "Date unspecified"),
          make("p", "", entry.type || "Review event"),
          make("p", "review-muted", entry.outcome || "")
        );
        history.appendChild(event);
      }

      const limitations = make("div", "review-limitations");
      limitations.appendChild(make("h4", "", "Important limitations"));

      const list = make("ul");
      for (const item of record.limitations || []) {
        list.appendChild(make("li", "", item));
      }
      limitations.appendChild(list);

      card.append(
        heading,
        status,
        type,
        peerReview,
        scope,
        assessments,
        history,
        limitations
      );

      if (article?.url) {
        const link = make("a", "review-article-link", "Read research article");
        link.href = article.url;
        card.appendChild(link);
      }

      container.appendChild(card);
    }
  } catch (error) {
    console.error("Research review records:", error);
    container.textContent = "Review records could not be loaded.";
  }
})();
