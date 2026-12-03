(async function () {
  "use strict";

  const results = document.getElementById("evidence-results");
  const search = document.getElementById("evidence-search");
  const filter = document.getElementById("evidence-relationship");
  const count = document.getElementById("evidence-count");

  if (!results || !search || !filter || !count) return;

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const relationshipNames = {
    "empirical-context": "Empirical context",
    "theoretical-context": "Theoretical context",
    "comparative-context": "Comparative context",
    "philosophical-context": "Philosophical context",
    "conceptual-context": "Conceptual context",
    "indirect-context": "Indirect context"
  };

  try {
    const [evidenceResponse, claimsResponse, sourcesResponse] =
      await Promise.all([
        fetch("/data/research-evidence.json"),
        fetch("/data/research-claims.json"),
        fetch("/data/research-sources.json")
      ]);

    if (!evidenceResponse.ok || !claimsResponse.ok || !sourcesResponse.ok) {
      throw new Error("One or more evidence records could not be loaded.");
    }

    const [evidenceData, claimsData, sourcesData] = await Promise.all([
      evidenceResponse.json(),
      claimsResponse.json(),
      sourcesResponse.json()
    ]);

    const evidence = evidenceData.consciousness || [];
    const claims = claimsData.consciousness || [];
    const sources = sourcesData.consciousness || [];

    const claimMap = new Map(claims.map(claim => [
      String(claim.id), claim
    ]));

    const sourceMap = new Map(sources.map(source => [
      String(source.id), source
    ]));

    const records = evidence.map(record => ({
      ...record,
      claim: claimMap.get(String(record.claimId)),
      source: sourceMap.get(String(record.sourceId))
    }));

    const incomplete = records.filter(record => !record.claim || !record.source);

    if (incomplete.length) {
      console.warn("Evidence records with unresolved references:", incomplete);
    }

    const validRecords = records.filter(record => record.claim && record.source);

    function renderCard(record) {
      const card = make("article", "evidence-card");

      const claimHeading = make(
        "h2",
        "evidence-claim",
        record.claim.claim || record.claim.title || record.claim.id
      );

      const status = make(
        "p",
        "evidence-claim-status",
        `Claim assessment: ${record.claim.status || "Not specified"}`
      );

      const relationship = make(
        "span",
        `evidence-label ${record.relationship.split("-")[0]}`,
        relationshipNames[record.relationship] || record.relationship
      );

      const role = make("p", "evidence-role", record.role);

      const explanation = make("p", "evidence-explanation", record.explanation);

      const limitation = make(
        "p",
        "evidence-limitation",
        `Limitation: ${record.limitation}`
      );

      const sourceHeading = make("h3", "", record.source.title);

      const authors = [
        record.source.authors,
        record.source.year,
        record.source.publication
      ].filter(Boolean).join(" · ");

      const sourceMetadata = make("p", "evidence-source-metadata", authors);

      const sourceLink = make("a", "evidence-source-link", "View full reference");
      sourceLink.href =
        `/references.html#ref-${encodeURIComponent(record.source.id)}`;

      card.append(
        claimHeading,
        status,
        relationship,
        role,
        explanation,
        limitation,
        make("div", "evidence-source-divider"),
        sourceHeading,
        sourceMetadata,
        sourceLink
      );

      return card;
    }

    function render() {
      const query = search.value.trim().toLowerCase();
      const selected = filter.value;

      const matched = validRecords.filter(record => {
        const searchable = [
          record.claim.claim,
          record.claim.status,
          record.claim.explanation,
          record.source.title,
          record.source.authors,
          record.source.publication,
          record.role,
          record.explanation,
          record.limitation
        ].join(" ").toLowerCase();

        return (!query || searchable.includes(query)) &&
          (selected === "all" || record.relationship === selected);
      });

      count.textContent =
        `${matched.length} evidence relationships across ${new Set(
          matched.map(record => record.claimId)
        ).size} claims`;

      results.replaceChildren();

      if (!matched.length) {
        results.appendChild(
          make("p", "evidence-empty", "No matching evidence relationships.")
        );
        return;
      }

      const fragment = document.createDocumentFragment();

      matched.forEach(record => fragment.appendChild(renderCard(record)));
      results.appendChild(fragment);
    }

    search.addEventListener("input", render);
    filter.addEventListener("change", render);
    render();

  } catch (error) {
    console.error("Evidence register:", error);
    count.textContent = "Evidence register unavailable.";
    results.textContent = "Research evidence could not be loaded.";
  }
})();
