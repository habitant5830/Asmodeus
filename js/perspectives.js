(async function initialisePerspectives() {
  const container = document.getElementById("perspectives-registry");
  if (!container) return;

  const page = document.body.dataset.researchPage;
  if (!page) return;

  try {
    const [perspectivesResponse, sourcesResponse] = await Promise.all([
      fetch("/data/research-perspectives.json"),
      fetch("/data/research-sources.json")
    ]);

    if (!perspectivesResponse.ok || !sourcesResponse.ok) {
      throw new Error("Could not load perspective records.");
    }

    const [perspectivesData, sourcesData] = await Promise.all([
      perspectivesResponse.json(),
      sourcesResponse.json()
    ]);

    const perspectives = perspectivesData[page];
    const sources = sourcesData[page];

    if (!Array.isArray(perspectives) || !Array.isArray(sources)) {
      throw new Error("Perspective or source records are missing.");
    }

    const sourceMap = new Map(
      sources.map(source => [source.id, source])
    );

    const fragment = document.createDocumentFragment();

    perspectives.forEach(perspective => {
      const article = document.createElement("article");
      article.className = "perspective-entry";
      article.id = `perspective-${perspective.id}`;

      const category = document.createElement("p");
      category.className = "perspective-category";
      category.textContent = perspective.category;

      const heading = document.createElement("h3");
      heading.textContent = perspective.name;

      const summary = document.createElement("p");
      summary.className = "perspective-summary";
      summary.textContent = perspective.summary;

      const question = document.createElement("div");
      question.className = "perspective-central-question";

      const questionLabel = document.createElement("strong");
      questionLabel.textContent = "Central question";

      const questionText = document.createElement("p");
      questionText.textContent = perspective.centralQuestion;

      question.append(questionLabel, questionText);

      article.append(category, heading, summary, question);

      function addSection(title, entries) {
        const section = document.createElement("section");
        section.className = "perspective-subsection";

        const sectionHeading = document.createElement("h4");
        sectionHeading.textContent = title;
        section.appendChild(sectionHeading);

        const list = document.createElement("div");
        list.className = "perspective-point-list";

        entries.forEach(entry => {
          const item = document.createElement("div");
          item.className = "perspective-point";

          const itemHeading = document.createElement("strong");
          itemHeading.textContent = entry.title;

          const detail = document.createElement("p");
          detail.textContent = entry.detail;

          item.append(itemHeading, detail);
          list.appendChild(item);
        });

        section.appendChild(list);
        article.appendChild(section);
      }

      addSection("Core assumptions", perspective.assumptions.map(
        detail => ({ title: "Assumption", detail })
      ));

      addSection("Strongest arguments", perspective.arguments);
      addSection("Major objections", perspective.objections);

      const questionsSection = document.createElement("section");
      questionsSection.className = "perspective-subsection";

      const questionsHeading = document.createElement("h4");
      questionsHeading.textContent = "Unanswered questions";

      const questionsList = document.createElement("ul");

      perspective.openQuestions.forEach(text => {
        const item = document.createElement("li");
        item.textContent = text;
        questionsList.appendChild(item);
      });

      questionsSection.append(questionsHeading, questionsList);
      article.appendChild(questionsSection);

      const evidence = document.createElement("div");
      evidence.className = "perspective-evidence";

      const evidenceHeading = document.createElement("strong");
      evidenceHeading.textContent = "Evidence and scientific status";

      const evidenceText = document.createElement("p");
      evidenceText.textContent = perspective.evidence;

      evidence.append(evidenceHeading, evidenceText);
      article.appendChild(evidence);

      const references = document.createElement("div");
      references.className = "perspective-references";

      const referencesHeading = document.createElement("strong");
      referencesHeading.textContent = "Further reading";

      const referenceLinks = document.createElement("div");
      referenceLinks.className = "perspective-source-links";

      perspective.sources.forEach(sourceId => {
        const source = sourceMap.get(sourceId);
        if (!source) return;

        const link = document.createElement("a");
        link.href = `#source-${source.id}`;
        link.textContent = `[${source.number}] ${source.authors}`;
        referenceLinks.appendChild(link);
      });

      references.append(referencesHeading, referenceLinks);
      article.appendChild(references);

      fragment.appendChild(article);
    });

    container.replaceChildren(fragment);

  } catch (error) {
    console.error("Perspective registry error:", error);
    container.textContent =
      "The perspectives and arguments could not be loaded.";
  }
})();
