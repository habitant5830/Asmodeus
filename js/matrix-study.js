(async function () {
  "use strict";

  const $ = id => document.getElementById(id);

  const make = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };

  function renderList(target, values) {
    const list = $("study-" + target);
    (values || []).forEach(value => list.appendChild(make("li", "", value)));
  }

  try {
    const response = await fetch("/data/matrix-research.json");
    if (!response.ok) throw new Error("Investigation could not be loaded.");

    const data = await response.json();
    const sourceMap = new Map(data.sources.map(source => [source.id, source]));

    $("study-title").textContent = data.title;
    $("study-subtitle").textContent = data.subtitle;
    $("study-introduction").textContent = data.introduction;
    $("study-status").textContent =
      `${data.status} · Updated ${data.lastUpdated}`;

    renderList("scope", data.scope);
    renderList("questions", data.openQuestions);
    renderList("methodology", data.methodology);

    const findings = $("study-findings");

    data.findings.forEach(item => {
      const card = make("article", "matrix-study-card");
      card.append(
        make("p", "matrix-study-classification", item.classification),
        make("h3", "", item.title),
        make("p", "", item.finding),
        make("p", "matrix-study-significance", `Why it matters: ${item.significance}`),
        make("p", "matrix-study-limitation", `Limitations: ${item.limitations}`)
      );

      const sourceLinks = make("div", "matrix-study-source-links");
      sourceLinks.appendChild(make("strong", "", "Sources: "));

      item.sourceIds.forEach(id => {
        const source = sourceMap.get(id);
        if (!source) return;

        const link = make("a", "", `${source.author} (${source.year})`);
        link.href = `#source-${source.id}`;
        sourceLinks.appendChild(link);
      });

      card.appendChild(sourceLinks);
      findings.appendChild(card);
    });

    function renderExplanations(target, items) {
      const section = $(target);

      items.forEach(item => {
        const card = make("article", "matrix-study-card");
        card.append(
          make("h3", "", item.title),
          make("p", "", item.text)
        );
        section.appendChild(card);
      });
    }

    renderExplanations("study-interpretations", data.interpretations);
    renderExplanations("study-counterarguments", data.counterarguments);

    const sources = $("study-sources");

    data.sources.forEach(source => {
      const card = make("article", "matrix-study-source");
      card.id = `source-${source.id}`;

      const link = make("a", "matrix-study-source-title", source.title);
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      card.append(
        link,
        make("p", "matrix-study-source-meta",
          `${source.author} · ${source.year} · ${source.type} · ${source.jurisdiction}`),
        make("p", "", source.contribution),
        make("p", "matrix-study-limitation", `Source limitation: ${source.limitations}`)
      );

      sources.appendChild(card);
    });

    $("study-review-status").textContent =
      data.reviewStatus || "Review status not specified.";

  } catch (error) {
    console.error("Matrix investigation:", error);
    $("study-introduction").textContent =
      "The investigation could not be loaded. Check the research data file.";
  }
})();
