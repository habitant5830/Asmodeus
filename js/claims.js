(async function initialiseClaimRegistry() {
  const container = document.getElementById("claim-registry");
  if (!container) return;

  const page = document.body.dataset.researchPage;
  if (!page) return;

  try {
    const [claimsResponse, sourcesResponse] = await Promise.all([
      fetch("/data/research-claims.json"),
      fetch("/data/research-sources.json")
    ]);

    if (!claimsResponse.ok || !sourcesResponse.ok) {
      throw new Error("Could not load the research registries.");
    }

    const [claimsData, sourcesData] = await Promise.all([
      claimsResponse.json(),
      sourcesResponse.json()
    ]);

    const claims = claimsData[page];
    const sources = sourcesData[page];

    if (!Array.isArray(claims) || !Array.isArray(sources)) {
      throw new Error("Research records are missing for this page.");
    }

    const sourceMap = new Map(
      sources.map(source => [source.id, source])
    );

    const fragment = document.createDocumentFragment();

    claims.forEach(claim => {
      const article = document.createElement("article");
      article.className = "claim-entry";
      article.id = `claim-${claim.id}`;

      const status = document.createElement("p");
      status.className = "claim-status";
      status.textContent = claim.status;

      const statement = document.createElement("h3");
      statement.textContent = claim.claim;

      const assessment = document.createElement("p");
      assessment.className = "claim-assessment";
      assessment.textContent = claim.assessment;

      const explanationHeading = document.createElement("strong");
      explanationHeading.textContent = "Evidence and explanation";

      const explanation = document.createElement("p");
      explanation.textContent = claim.explanation;

      const limitationHeading = document.createElement("strong");
      limitationHeading.textContent = "Limitations and qualifications";

      const limitation = document.createElement("p");
      limitation.textContent = claim.limitation;

      const sourceHeading = document.createElement("strong");
      sourceHeading.textContent = "Supporting references";

      const sourceList = document.createElement("div");
      sourceList.className = "claim-sources";

      claim.sources.forEach(sourceId => {
        const source = sourceMap.get(sourceId);
        if (!source) return;

        const link = document.createElement("a");
        link.href = `#source-${source.id}`;
        link.textContent = `[${source.number}] ${source.authors}`;
        sourceList.appendChild(link);
      });

      article.append(
        status,
        statement,
        assessment,
        explanationHeading,
        explanation,
        limitationHeading,
        limitation,
        sourceHeading,
        sourceList
      );

      fragment.appendChild(article);
    });

    container.replaceChildren(fragment);

  } catch (error) {
    console.error("Claim registry error:", error);
    container.textContent =
      "The claim and evidence records could not be loaded.";
  }
})();
