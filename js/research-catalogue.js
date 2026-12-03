(async function () {
  const results = document.getElementById("research-catalogue-results");
  const search = document.getElementById("catalogue-search");
  const filter = document.getElementById("catalogue-domain");
  const count = document.getElementById("catalogue-count");

  if (!results || !search || !filter || !count) return;

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  try {
    const response = await fetch("/data/research-catalog.json");
    if (!response.ok) throw new Error("Catalogue request failed.");

    const data = await response.json();
    const articles = data.articles || [];

    [...new Set(articles.flatMap(a => a.domains || []))]
      .sort()
      .forEach(domain => {
        const option = make("option", "", domain);
        option.value = domain;
        filter.appendChild(option);
      });

    function render() {
      const query = search.value.trim().toLowerCase();
      const domain = filter.value;

      const matches = articles.filter(article => {
        const text = [
          article.title, article.subtitle, article.description,
          ...(article.domains || []), ...(article.topics || [])
        ].join(" ").toLowerCase();

        return (!query || text.includes(query)) &&
          (domain === "all" || (article.domains || []).includes(domain));
      });

      count.textContent = `${matches.length} of ${articles.length} research articles`;
      results.replaceChildren();

      if (!matches.length) {
        results.appendChild(make("p", "research-catalogue-empty", "No matching research articles."));
        return;
      }

      matches.forEach(article => {
        const card = make("article", "research-catalogue-card");
        const status = make("span", "research-catalogue-status", article.status);
        const heading = make("h2");
        const link = make("a", "", article.title);
        link.href = article.url;
        heading.appendChild(link);

        card.append(
          status,
          heading,
          make("p", "research-catalogue-subtitle", article.subtitle),
          make("p", "research-catalogue-description", article.description),
          make("p", "research-catalogue-domains", (article.domains || []).join(" · ")),
          make("p", "research-catalogue-footer", article.review?.status || "Review status unspecified")
        );
        results.appendChild(card);
      });
    }

    search.addEventListener("input", render);
    filter.addEventListener("change", render);
    render();
  } catch (error) {
    console.error(error);
    count.textContent = "Catalogue unavailable.";
    results.textContent = "Research articles could not be loaded.";
  }
})();
