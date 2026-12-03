(async function () {
  "use strict";

  const containers = {
    criteria: document.getElementById("quality-criteria"),
    scale: document.getElementById("quality-scale"),
    reviews: document.getElementById("quality-review-types"),
    records: document.getElementById("quality-records")
  };

  if (Object.values(containers).some(element => !element)) return;

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const appendList = (parent, items) => {
    const list = make("ul", "quality-checklist");
    items.forEach(item => list.appendChild(make("li", "", item)));
    parent.appendChild(list);
  };

  try {
    const response = await fetch("/data/research-quality.json");

    if (!response.ok) {
      throw new Error("Could not load research quality policy.");
    }

    const data = await response.json();

    // Assessment criteria
    containers.criteria.replaceChildren();

    (data.criteria || []).forEach((criterion, index) => {
      const article = make("article", "quality-criterion");
      const heading = make("h3", "", `${index + 1}. ${criterion.name}`);

      article.append(
        heading,
        make("p", "quality-question", criterion.question)
      );

      appendList(article, criterion.assessment || []);
      containers.criteria.appendChild(article);
    });

    // Rating scale
    containers.scale.replaceChildren();

    (data.ratingScale || []).forEach(item => {
      const article = make("article", "quality-scale-item");
      article.append(
        make("h3", "", item.label),
        make("p", "", item.description)
      );
      containers.scale.appendChild(article);
    });

    // Review types
    containers.reviews.replaceChildren();

    (data.reviewTypes || []).forEach(item => {
      const article = make("article", "quality-review-item");
      article.append(
        make("h3", "", item.name),
        make("p", "", item.description)
      );
      containers.reviews.appendChild(article);
    });

    // Published assessment records
    containers.records.replaceChildren();

    const records = data.records || [];

    if (!records.length) {
      containers.records.appendChild(
        make(
          "p",
          "quality-empty",
          "No completed assessments have been published yet. This register will display documented reviews as they are completed."
        )
      );
    } else {
      records.forEach(record => {
        const article = make("article", "quality-record");

        article.append(
          make("h3", "", record.title || record.articleId),
          make("p", "quality-record-status", `Status: ${record.status || "Unspecified"}`),
          make("p", "", `Review type: ${record.reviewType || "Unspecified"}`),
          make("p", "", `Reviewer: ${record.reviewer || "Not disclosed"}`),
          make("p", "", `Date: ${record.date || "Not specified"}`),
          make("p", "", record.scope || "No review scope documented.")
        );

        if (record.findings && record.findings.length) {
          const heading = make("h4", "", "Findings");
          article.appendChild(heading);
          appendList(article, record.findings);
        }

        if (record.limitations && record.limitations.length) {
          article.appendChild(make("h4", "", "Limitations"));
          appendList(article, record.limitations);
        }

        if (record.url) {
          const link = make("a", "quality-record-link", "Read research");
          link.href = record.url;
          article.appendChild(link);
        }

        containers.records.appendChild(article);
      });
    }

  } catch (error) {
    console.error("Research quality framework:", error);

    Object.values(containers).forEach(container => {
      container.textContent = "This section could not be loaded.";
    });
  }
})();
