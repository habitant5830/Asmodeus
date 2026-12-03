(async function initialiseReadingPaths() {
  const container = document.getElementById("reading-paths");
  if (!container) return;

  let paths = [];

  try {
    const response = await fetch("/data/reading-paths.json");
    if (!response.ok) throw new Error("Could not load reading paths.");

    const data = await response.json();
    paths = data.paths;

    if (!Array.isArray(paths)) {
      throw new Error("Invalid reading path data.");
    }
  } catch (error) {
    console.error("Reading paths error:", error);
    container.textContent = "Reading paths could not be loaded.";
    return;
  }

  const controls = document.createElement("div");
  controls.className = "reading-path-controls";

  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "Find a reading path...";
  search.setAttribute("aria-label", "Search reading paths");

  const filter = document.createElement("select");
  filter.setAttribute("aria-label", "Filter reading paths by domain");

  const allOption = document.createElement("option");
  allOption.value = "All";
  allOption.textContent = "All domains";
  filter.appendChild(allOption);

  const domains = [...new Set(paths.flatMap(path => path.domains))].sort();

  domains.forEach(domain => {
    const option = document.createElement("option");
    option.value = domain;
    option.textContent = domain;
    filter.appendChild(option);
  });

  controls.append(search, filter);

  const count = document.createElement("p");
  count.className = "reading-path-count";

  const results = document.createElement("div");
  results.className = "reading-path-list";

  container.replaceChildren(controls, count, results);

  let query = "";
  let selectedDomain = "All";

  function createElement(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
  }

  function render() {
    const visiblePaths = paths.filter(path => {
      const text = [
        path.title,
        path.description,
        path.level,
        ...path.domains,
        ...path.steps.map(step =>
          `${step.title} ${step.purpose} ${step.domain}`
        )
      ].join(" ").toLowerCase();

      return text.includes(query) &&
        (selectedDomain === "All" ||
         path.domains.includes(selectedDomain));
    });

    count.textContent =
      `${visiblePaths.length} of ${paths.length} reading paths`;

    results.replaceChildren();

    visiblePaths.forEach(path => {
      const article = createElement("article", "reading-path-card");
      article.id = `path-${path.id}`;

      const metadata = createElement(
        "p",
        "reading-path-meta",
        `${path.level} · ${path.duration}`
      );

      const heading = createElement("h3", "", path.title);
      const description = createElement("p", "reading-path-description", path.description);

      const domainList = createElement("div", "reading-path-domains");

      path.domains.forEach(domain => {
        domainList.appendChild(
          createElement("span", "reading-path-domain", domain)
        );
      });

      const stepsHeading = createElement(
        "h4",
        "",
        `Journey · ${path.steps.length} steps`
      );

      const steps = createElement("ol", "reading-path-steps");

      path.steps.forEach((step, index) => {
        const item = document.createElement("li");
        item.className = "reading-path-step";

        const number = createElement(
          "span",
          "reading-path-step-number",
          String(index + 1).padStart(2, "0")
        );

        const content = createElement("div", "reading-path-step-content");

        const link = document.createElement("a");
        link.href = step.href;
        link.textContent = step.title;

        const domain = createElement(
          "span",
          "reading-path-step-domain",
          step.domain
        );

        const purpose = createElement(
          "p",
          "",
          step.purpose
        );

        content.append(link, domain, purpose);
        item.append(number, content);
        steps.appendChild(item);
      });

      article.append(
        metadata,
        heading,
        description,
        domainList,
        stepsHeading,
        steps
      );

      results.appendChild(article);
    });

    if (!visiblePaths.length) {
      results.appendChild(
        createElement(
          "p",
          "reading-path-empty",
          "No reading paths match your search."
        )
      );
    }
  }

  search.addEventListener("input", () => {
    query = search.value.trim().toLowerCase();
    render();
  });

  filter.addEventListener("change", () => {
    selectedDomain = filter.value;
    render();
  });

  render();
})();
