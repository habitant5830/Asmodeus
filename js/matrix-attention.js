(function () {
  "use strict";

  const $ = id => document.getElementById(id);

  const make = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };

  function renderList(id, values) {
    const target = $(id);
    values.forEach(value => target.appendChild(make("li", "", value)));
  }

  function renderCards(id, items) {
    const target = $(id);

    items.forEach(item => {
      const card = make("article", "matrix-study-card");
      card.append(
        make("h3", "", item.title),
        make("p", "", item.text)
      );
      target.appendChild(card);
    });
  }

  async function initialise() {
    try {
      const response = await fetch("/data/matrix-attention.json");
      if (!response.ok) throw new Error("Investigation data unavailable.");

      const data = await response.json();

      $("attention-title").textContent = data.title;
      $("attention-subtitle").textContent = data.subtitle;
      $("attention-introduction").textContent = data.introduction;
      $("attention-status").textContent =
        `${data.status} · Updated ${data.lastUpdated}`;

      renderList("attention-scope", data.scope);
      renderList("attention-questions", data.openQuestions);
      renderList("attention-methodology", data.methodology);

      const sourceMap = new Map(
        data.sources.map(source => [source.id, source])
      );

      const findings = $("attention-findings");

      data.findings.forEach(item => {
        const card = make("article", "matrix-study-card");

        card.append(
          make("p", "matrix-study-classification", item.classification),
          make("h3", "", item.title),
          make("p", "", item.finding),
          make("p", "matrix-study-significance", `Why it matters: ${item.significance}`),
          make("p", "matrix-study-limitation", `Limitations: ${item.limitations}`)
        );

        const links = make("div", "matrix-study-source-links");
        links.appendChild(make("strong", "", "References: "));

        item.sourceIds.forEach(sourceId => {
          const source = sourceMap.get(sourceId);
          if (!source) return;

          const link = make("a", "", `${source.author} (${source.year})`);
          link.href = `#attention-source-${source.id}`;
          links.appendChild(link);
        });

        card.appendChild(links);
        findings.appendChild(card);
      });

      renderCards("attention-interpretations", data.interpretations);
      renderCards("attention-counterarguments", data.counterarguments);

      const sources = $("attention-sources");

      data.sources.forEach(source => {
        const card = make("article", "matrix-study-source");
        card.id = `attention-source-${source.id}`;

        const link = make("a", "matrix-study-source-title", source.title);
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(
          link,
          make("p", "matrix-study-source-meta",
            `${source.author} · ${source.year} · ${source.publication} · ${source.type}`),
          make("p", "", source.contribution),
          make("p", "matrix-study-limitation", `Source limitation: ${source.limitations}`)
        );

        sources.appendChild(card);
      });

      $("attention-review-status").textContent = data.reviewStatus;

    } catch (error) {
      console.error("Attention Economy:", error);
      $("attention-introduction").textContent =
        "The investigation could not be loaded. Check its research data file.";
    }
  }

  initialise();
})();
