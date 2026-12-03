(async function initialiseGlobalSearch() {
  const input = document.getElementById("global-search-input");
  const filter = document.getElementById("global-search-filter");
  const resultsContainer = document.getElementById("global-search-results");
  const count = document.getElementById("global-search-count");

  if (!input || !filter || !resultsContainer || !count) return;

  const researchPage = "consciousness";

  const resources = [
    {
      url: "/data/concept-graph.json",
      type: "concepts"
    },
    {
      url: "/data/research-claims.json",
      type: "claims"
    },
    {
      url: "/data/research-sources.json",
      type: "sources"
    },
    {
      url: "/data/research-perspectives.json",
      type: "perspectives"
    },
    {
      url: "/data/reading-paths.json",
      type: "paths"
    },
    {
      url: "/data/research-editorial.json",
      type: "editorial"
    }
  ];

  const index = [];

  function addResult(type, title, description, url, searchable = "") {
    index.push({
      type,
      title: String(title || ""),
      description: String(description || ""),
      url,
      searchable: `${title || ""} ${description || ""} ${searchable}`.toLowerCase()
    });
  }

  function addConcepts(data) {
    (data.nodes || []).forEach(node => {
      addResult(
        "concept",
        node.name,
        node.description,
        `/knowledge.html#concept-graph`,
        node.domain
      );
    });
  }

  function addClaims(data) {
    const claims = data[researchPage] || [];

    claims.forEach(claim => {
      addResult(
        "claim",
        claim.claim,
        `${claim.status}. ${claim.assessment}. ${claim.explanation} Limitations: ${claim.limitation}`,
        `/research/consciousness.html#claim-${claim.id}`,
        claim.sources.join(" ")
      );
    });
  }

  function addSources(data) {
    const sources = data[researchPage] || [];

    sources.forEach(source => {
      addResult(
        "source",
        source.title,
        `${source.authors || ""} ${source.year || ""} ${source.publication || ""}. ${source.type || ""}. ${source.contribution || ""} ${source.limitation || ""}`,
        `/research/consciousness.html#source-${source.id}`,
        source.id
      );
    });
  }

  function addPerspectives(data) {
    const perspectives = data[researchPage] || [];

    perspectives.forEach(perspective => {
      const details = [
        perspective.summary,
        perspective.centralQuestion,
        perspective.evidence,
        ...perspective.assumptions,
        ...perspective.arguments.map(item => `${item.title} ${item.detail}`),
        ...perspective.objections.map(item => `${item.title} ${item.detail}`),
        ...perspective.openQuestions
      ].join(" ");

      addResult(
        "perspective",
        perspective.name,
        perspective.summary,
        `/research/consciousness.html#perspective-${perspective.id}`,
        details
      );
    });
  }

  function addPaths(data) {
    (data.paths || []).forEach(path => {
      const details = path.steps.map(step =>
        `${step.title} ${step.domain} ${step.purpose}`
      ).join(" ");

      addResult(
        "path",
        path.title,
        path.description,
        `/knowledge.html#path-${path.id}`,
        `${path.level} ${path.domains.join(" ")} ${details}`
      );
    });
  }

  function addArticles() {
    addResult(
      "article",
      "Consciousness",
      "An interdisciplinary introduction to subjective experience, neuroscience, scientific theories, philosophical arguments and unresolved questions.",
      "/research/consciousness.html",
      "mind awareness subjective experience brain philosophy physicalism dualism panpsychism idealism"
    );
  }

  function addEditorial(data) {
  const record = data[researchPage];
  if (!record) return;

  const searchableDetails = [
    record.status,
    record.scope,
    ...record.methodology,
    ...record.limitations
  ].join(" ");

  addResult(
    "article",
    `${record.title} — Editorial Record`,
    "Editorial scope, methodology, limitations and review history.",
    "/research/consciousness.html#editorial-record",
    `editorial methodology review revision history corrections ${searchableDetails}`
  );
})();
