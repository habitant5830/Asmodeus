(async function initialiseConceptGraph() {
  const container = document.getElementById("concept-graph");
  if (!container) return;

  let nodes = [];
  let connections = [];
  let selectedId = null;
  let activeDomain = "All";
  let searchTerm = "";

  try {
    const response = await fetch("/data/concept-graph.json");
    if (!response.ok) throw new Error("Could not load concept graph.");

    const data = await response.json();
    nodes = data.nodes;
    connections = data.connections;

    if (!Array.isArray(nodes) || !Array.isArray(connections)) {
      throw new Error("Invalid concept graph data.");
    }
  } catch (error) {
    console.error("Concept graph error:", error);
    container.textContent = "The concept graph could not be loaded.";
    return;
  }

  const domains = ["All", ...new Set(nodes.map(node => node.domain))];

  function readConceptFromHash() {
    const match = location.hash.match(/^#concept=(.+)$/);
    if (!match) return;

    const id = decodeURIComponent(match[1]);
    if (nodes.some(node => node.id === id)) {
      selectedId = id;
    }
  }

  readConceptFromHash();
  window.addEventListener("hashchange", () => {
    readConceptFromHash();
    render();
  });

  const controls = document.createElement("div");
  controls.className = "concept-controls";

  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "Search concepts...";
  search.setAttribute("aria-label", "Search concepts");

  const filter = document.createElement("select");
  filter.setAttribute("aria-label", "Filter concepts by domain");

  domains.forEach(domain => {
    const option = document.createElement("option");
    option.value = domain;
    option.textContent = domain === "All" ? "All domains" : domain;
    filter.appendChild(option);
  });

  controls.append(search, filter);

  const count = document.createElement("p");
  count.className = "concept-count";

  const layout = document.createElement("div");
  layout.className = "concept-layout";

  const list = document.createElement("div");
  list.className = "concept-node-list";
  list.setAttribute("aria-label", "Concepts");

  const detail = document.createElement("div");
  detail.className = "concept-detail";
  detail.setAttribute("aria-live", "polite");

  layout.append(list, detail);
  container.replaceChildren(controls, count, layout);

  function getConnections(id) {
    return connections.filter(
      connection => connection.from === id || connection.to === id
    );
  }

  function getOtherNode(connection, id) {
    const otherId = connection.from === id
      ? connection.to
      : connection.from;

    return nodes.find(node => node.id === otherId);
  }

  function renderDetail() {
    const node = nodes.find(item => item.id === selectedId);

    if (!node) {
      detail.replaceChildren();

      const heading = document.createElement("h3");
      heading.textContent = "Explore a concept";

      const message = document.createElement("p");
      message.textContent =
        "Select any concept to discover its relationships with other subjects.";

      detail.append(heading, message);
      return;
    }

    detail.replaceChildren();

    const domain = document.createElement("p");
    domain.className = "concept-domain";
    domain.textContent = node.domain;

    const heading = document.createElement("h3");
    heading.textContent = node.name;

    const description = document.createElement("p");
    description.textContent = node.description;

    const relatedHeading = document.createElement("h4");
    relatedHeading.textContent = "Connected concepts";

    const relatedList = document.createElement("div");
    relatedList.className = "concept-related-list";

    getConnections(node.id).forEach(connection => {
      const other = getOtherNode(connection, node.id);
      if (!other) return;

      const item = document.createElement("article");
      item.className = "concept-relationship";

      const link = document.createElement("button");
      link.type = "button";
      link.className = "concept-related-button";
      link.textContent = `${other.name} — ${other.domain}`;
      link.addEventListener("click", () => {
        selectedId = other.id;
        location.hash = `concept=${encodeURIComponent(other.id)}`;
        render();
      });

      const type = document.createElement("p");
      type.className = "concept-relationship-type";
      type.textContent = connection.type;

      const explanation = document.createElement("p");
      explanation.textContent = connection.description;

      item.append(link, type, explanation);
      relatedList.appendChild(item);
    });

    detail.append(
      domain,
      heading,
      description,
      relatedHeading,
      relatedList
    );
  }

  function render() {
    const visibleNodes = nodes.filter(node => {
      const matchesDomain =
        activeDomain === "All" || node.domain === activeDomain;

      const matchesSearch =
        !searchTerm ||
        `${node.name} ${node.domain} ${node.description}`
          .toLowerCase()
          .includes(searchTerm);

      return matchesDomain && matchesSearch;
    });

    if (!visibleNodes.some(node => node.id === selectedId)) {
      selectedId = visibleNodes[0]?.id ?? null;
    }

    count.textContent =
      `${visibleNodes.length} of ${nodes.length} concepts`;

    list.replaceChildren();

    visibleNodes.forEach(node => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "concept-node";
      button.textContent = node.name;
      button.setAttribute("aria-pressed", String(node.id === selectedId));

      const domain = document.createElement("span");
      domain.textContent = node.domain;
      button.appendChild(domain);

      button.addEventListener("click", () => {
        selectedId = node.id;
        location.hash = `concept=${encodeURIComponent(node.id)}`;
        render();
      });

      list.appendChild(button);
    });

    if (!visibleNodes.length) {
      const empty = document.createElement("p");
      empty.textContent = "No concepts match this search.";
      list.appendChild(empty);
    }

    renderDetail();
  }

  search.addEventListener("input", () => {
    searchTerm = search.value.trim().toLowerCase();
    render();
  });

  filter.addEventListener("change", () => {
    activeDomain = filter.value;
    render();
  });

  render();
})();
