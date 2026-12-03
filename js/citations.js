(function () {
  "use strict";

  const ARTICLE_IDS = ["consciousness", "matrix-room"];

  function make(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  async function loadJson(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Could not load ${path}`);
    return response.json();
  }

  function extractRecords(data) {
    if (Array.isArray(data)) return data;

    if (Array.isArray(data.sources)) return data.sources;
    if (Array.isArray(data.references)) return data.references;

    if (data.consciousness && Array.isArray(data.consciousness)) {
      return data.consciousness;
    }

    return Object.values(data).filter(
      item => item && typeof item === "object" &&
        !Array.isArray(item) && (item.id || item.title)
    );
  }

  function recordsFor(data, articleId) {
    if (!data) return [];

    if (Array.isArray(data)) return data;

    if (Array.isArray(data[articleId])) return data[articleId];

    for (const key of ["claims", "perspectives", "articles"]) {
      if (Array.isArray(data[key])) return data[key];
    }

    return [];
  }

  function getSourceIds(record) {
    return record.sources || record.sourceIds || [];
  }

  function safeExternalUrl(source) {
    const value = source.doi || source.url || source.link || "";
    if (!value) return "";

    if (value.startsWith("10.")) {
      return `https://doi.org/${value}`;
    }

    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function authorYear(source) {
    const authors = source.authors || "Unknown author";
    const year = source.year || "n.d.";
    return `${authors} (${year})`;
  }

  function displayNumber(source, index) {
    const number = Number(source.number);
    return Number.isFinite(number) && number > 0 ? number : index + 1;
  }

  function createCitationLink(source, number, style) {
    const link = make("a", "inline-citation");

    link.href = `/references.html#ref-${encodeURIComponent(source.id)}`;
    link.textContent = style === "author-date"
      ? `(${authorYear(source)})`
      : `[${number}]`;

    link.setAttribute("aria-label", `Reference: ${source.title}`);
    return link;
  }

  function createCitationApi(sources) {
    const byId = new Map(sources.map((source, index) => [
      String(source.id),
      { source, number: displayNumber(source, index) }
    ]));

    return {
      sources,

      format(ids, style = "numeric") {
        const list = Array.isArray(ids) ? ids : String(ids).split(",");
        return list.map(id => {
          const entry = byId.get(String(id).trim());
          if (!entry) return null;

          return style === "author-date"
            ? `(${authorYear(entry.source)})`
            : `[${entry.number}]`;
        }).filter(Boolean).join(", ");
      },

      get(id) {
        return byId.get(String(id))?.source || null;
      }
    };
  }

  function renderInlineCitations(api) {
    document.querySelectorAll("[data-cite]").forEach(container => {
      const ids = container.dataset.cite
        .split(",")
        .map(id => id.trim())
        .filter(Boolean);

      const style = container.dataset.citeStyle || "numeric";
      container.replaceChildren();

      ids.forEach((id, index) => {
        const source = api.get(id);
        if (!source) return;

        if (index > 0) {
          container.appendChild(document.createTextNode(", "));
        }

        container.appendChild(
          createCitationLink(
            source,
            api.sources.findIndex(item => item.id === id) + 1,
            style
          )
        );
      });
    });
  }

  function addUsage(source, claims, perspectives) {
    const usages = [];

    claims.forEach(claim => {
      if (getSourceIds(claim).some(id =>
        String(id) === String(source.id) ||
        String(id) === String(source.number)
      )) {
        usages.push({
          type: "Claim",
          title: claim.claim || claim.title || claim.id,
          url: `/research/consciousness.html#claim-${claim.id}`
        });
      }
    });

    perspectives.forEach(perspective => {
      if (getSourceIds(perspective).some(id =>
        String(id) === String(source.id) ||
        String(id) === String(source.number)
      )) {
        usages.push({
          type: "Perspective",
          title: perspective.name || perspective.title || perspective.id,
          url: `/research/consciousness.html#perspective-${perspective.id}`
        });
      }
    });

    return usages;
  }

  function createReferenceCard(source, index, claims, perspectives) {
    const card = make("article", "reference-card");
    card.id = `ref-${source.id}`;

    const number = displayNumber(source, index);
    const heading = make("h2");
    heading.appendChild(make("span", "reference-number", `[${number}] `));
    heading.appendChild(document.createTextNode(source.title || "Untitled source"));

    const citation = make("p", "reference-formatted");
    citation.appendChild(document.createTextNode(
      `${authorYear(source)}. ${source.title || "Untitled source"}.`
    ));

    if (source.publication) {
      citation.appendChild(document.createTextNode(` ${source.publication}.`));
    }

    const metadata = make("div", "reference-metadata");

    [
      source.type,
      source.publication,
      source.year ? String(source.year) : ""
    ].filter(Boolean).forEach(value => {
      metadata.appendChild(make("span", "reference-tag", value));
    });

    card.append(heading, citation, metadata);

    if (source.contribution) {
      card.appendChild(make("p", "reference-detail",
        `Contribution: ${source.contribution}`));
    }

    if (source.limitation) {
      card.appendChild(make("p", "reference-detail",
        `Limitation: ${source.limitation}`));
    }

    const externalUrl = safeExternalUrl(source);

    if (externalUrl) {
      const link = make("a", "reference-external", "Open publication");
      link.href = externalUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.appendChild(link);
    }

    const usages = addUsage(source, claims, perspectives);

    if (usages.length) {
      const usageSection = make("div", "reference-usage");
      usageSection.appendChild(make("h3", "", "Referenced in"));

      usages.forEach(usage => {
        const link = make("a", "", `${usage.type}: ${usage.title}`);
        link.href = usage.url;
        usageSection.appendChild(link);
      });

      card.appendChild(usageSection);
    }

    return card;
  }

  async function initialise() {
    const list = document.getElementById("references-list");
    const search = document.getElementById("references-search");
    const typeFilter = document.getElementById("references-type");
    const count = document.getElementById("references-count");

    let sources = [];
    let claims = [];
    let perspectives = [];

    try {
      const [sourceData, claimData, perspectiveData] = await Promise.all([
        loadJson("/data/research-sources.json"),
        loadJson("/data/research-claims.json"),
        loadJson("/data/research-perspectives.json")
      ]);

      sources = extractRecords(sourceData);
      claims = recordsFor(claimData, "consciousness");
      perspectives = recordsFor(perspectiveData, "consciousness");

      if (!sources.length) {
        throw new Error("No reference records were found.");
      }
    } catch (error) {
      console.error("Citation system:", error);
      count.textContent = "Reference records could not be loaded.";
      list.textContent = "The bibliography is currently unavailable.";
      return;
    }

    const api = createCitationApi(sources);
    window.AsmodeusCitations = api;
    renderInlineCitations(api);

    const types = [...new Set(
      sources.map(source => source.type).filter(Boolean)
    )].sort();

    types.forEach(type => {
      const option = make("option", "", type);
      option.value = type;
      typeFilter.appendChild(option);
    });

    function render() {
      const query = search.value.trim().toLowerCase();
      const type = typeFilter.value;

      const filtered = sources.filter(source => {
        const searchable = [
          source.id,
          source.title,
          source.authors,
          source.publication,
          source.year,
          source.type,
          source.contribution,
          source.limitation
        ].join(" ").toLowerCase();

        return (!query || searchable.includes(query)) &&
          (type === "all" || source.type === type);
      });

      count.textContent = `${filtered.length} of ${sources.length} references`;
      list.replaceChildren();

      if (!filtered.length) {
        list.appendChild(make("p", "references-empty", "No matching references."));
        return;
      }

      const fragment = document.createDocumentFragment();

      filtered.forEach(source => {
        const index = sources.indexOf(source);
        fragment.appendChild(
          createReferenceCard(source, index, claims, perspectives)
        );
      });

      list.appendChild(fragment);
    }

    search.addEventListener("input", render);
    typeFilter.addEventListener("change", render);
    render();

    if (location.hash.startsWith("#ref-")) {
      requestAnimationFrame(() => {
        document.querySelector(location.hash)?.scrollIntoView();
      });
    }
  }

  initialise();
})();
