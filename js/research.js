(async function initialiseResearchSystem() {
  const container = document.getElementById("research-sources");

  if (!container) return;

  const page = document.body.dataset.researchPage;

  if (!page) {
    container.textContent = "Research source information is unavailable.";
    return;
  }

  try {
    const response = await fetch("/data/research-sources.json");

    if (!response.ok) {
      throw new Error(`Source registry returned HTTP ${response.status}`);
    }

    const registry = await response.json();
    const sources = registry[page];

    if (!Array.isArray(sources) || sources.length === 0) {
      throw new Error("No source records were found for this research page.");
    }

    const list = document.createElement("ol");
    list.className = "research-sources";

    sources.forEach((source) => {
      const item = document.createElement("li");
      item.id = `source-${source.id}`;
      item.className = "research-source-entry";

      const number = document.createElement("span");
      number.className = "research-source-number";
      number.textContent = `[${source.number}]`;

      const title = document.createElement("h3");
      title.textContent = source.title;

      const authors = document.createElement("p");
      authors.className = "research-source-authors";
      authors.textContent = [
        source.authors,
        source.year
      ].filter(Boolean).join(" · ");

      const publication = document.createElement("p");
      publication.textContent = source.publication;

      const type = document.createElement("span");
      type.className = "research-source-type";
      type.textContent = source.type;

      const supportsHeading = document.createElement("strong");
      supportsHeading.textContent = "What this source contributes";

      const supports = document.createElement("p");
      supports.textContent = source.supports;

      const limitationsHeading = document.createElement("strong");
      limitationsHeading.textContent = "Limitations";

      const limitations = document.createElement("p");
      limitations.textContent = source.limitations;

      const link = document.createElement("a");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = source.url.includes("doi.org")
        ? "Open publication / DOI →"
        : "Open academic reference →";

      item.append(
        number,
        title,
        authors,
        publication,
        type,
        supportsHeading,
        supports,
        limitationsHeading,
        limitations,
        link
      );

      list.appendChild(item);
    });

    container.replaceChildren(list);

  } catch (error) {
    console.error("Research source registry error:", error);
    container.textContent =
      "The source registry could not be loaded. Please try again later.";
  }
})();
