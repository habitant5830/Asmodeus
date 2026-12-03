(async function () {
  "use strict";

  const container = document.getElementById("matrix-investigation-list");
  const search = document.getElementById("matrix-search");
  const category = document.getElementById("matrix-category");

  if (!container || !search || !category) return;

  const make = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };

  try {
    const response = await fetch("/data/matrix-investigations.json");
    if (!response.ok) throw new Error("Investigation data unavailable.");

    const data = await response.json();
    const investigations = data.investigations || [];

    const categories = [...new Set(
      investigations.flatMap(item => item.categories || [])
    )].sort();

    categories.forEach(name => {
      const option = make("option", "", name);
      option.value = name;
      category.appendChild(option);
    });

    function render() {
      const query = search.value.trim().toLowerCase();
      const selected = category.value;

      const matched = investigations.filter(item => {
        const text = [
          item.title,
          item.question,
          item.description,
          ...(item.categories || [])
        ].join(" ").toLowerCase();

        return (!query || text.includes(query)) &&
          (selected === "all" || item.categories.includes(selected));
      });

      container.replaceChildren();

      if (!matched.length) {
        container.textContent = "No matching investigations.";
        return;
      }

      const fragment = document.createDocumentFragment();

      matched.forEach(item => {
        const article = make("article", "matrix-investigation");
        const heading = make("h3", "", item.title);
        const status = make("p", "matrix-investigation-status", item.status);
        const question = make("p", "matrix-question", item.question);
        const description = make("p", "matrix-muted", item.description);

        const details = make("details", "matrix-investigation-details");
        const summary = make("summary", "", "Examine this investigation");
        details.appendChild(summary);

        const interpretations = make("div", "matrix-detail-section");
        interpretations.appendChild(make("h4", "", "Interpretations to investigate"));
        const interpretationList = make("ul");

        (item.interpretations || []).forEach(text => {
          interpretationList.appendChild(make("li", "", text));
        });

        interpretations.appendChild(interpretationList);

        const counterarguments = make("div", "matrix-detail-section");
        counterarguments.appendChild(make("h4", "", "Counterarguments and alternative explanations"));
        const counterList = make("ul");

        (item.counterarguments || []).forEach(text => {
          counterList.appendChild(make("li", "", text));
        });

        counterarguments.appendChild(counterList);

        const gaps = make("div", "matrix-detail-section");
        gaps.appendChild(make("h4", "", "Evidence gaps"));

        const gapList = make("ul");
        (item.evidenceGaps || []).forEach(text => {
          gapList.appendChild(make("li", "", text));
        });

        gaps.appendChild(gapList);

        const evidenceStatus = make(
          "p",
          "matrix-muted",
          `Evidence records: ${(item.evidence || []).length} · References: ${(item.sources || []).length}`
        );

        details.append(
          interpretations,
          counterarguments,
          gaps,
          evidenceStatus
        );

        article.append(
          heading,
          status,
          question,
          description,
          details
        );

        if (item.articleUrl) {
          const link = make("a", "matrix-investigation-link", "Read the investigation");
          link.href = item.articleUrl;
          article.appendChild(link);
        }

        fragment.appendChild(article);
      });

      container.appendChild(fragment);
    }

    search.addEventListener("input", render);
    category.addEventListener("change", render);
    render();

  } catch (error) {
    console.error("Matrix Room:", error);
    container.textContent = "Investigations could not be loaded.";
  }
})();
