(async function initialiseEditorialRecord() {
  const container = document.getElementById("editorial-record");
  if (!container) return;

  const page = document.body.dataset.researchPage;
  if (!page) return;

  try {
    const response = await fetch("/data/research-editorial.json");
    if (!response.ok) throw new Error("Could not load editorial records.");

    const records = await response.json();
    const record = records[page];

    if (!record) throw new Error("Editorial record not found.");

    const fragment = document.createDocumentFragment();

    function element(tag, className, value) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (value !== undefined) node.textContent = value;
      return node;
    }

    const metadata = element("div", "editorial-metadata");

    const status = element("span", "editorial-status", record.status);
    const version = element("span", "editorial-version", `Version ${record.version}`);

    metadata.append(status, version);

    const details = element("dl", "editorial-details");

    const fields = [
      ["Created", record.created],
      ["Last updated", record.lastUpdated],
      ["Last reviewed", record.reviewed || "Not independently reviewed"],
      ["Review status", record.reviewType],
      ["Authorship", record.authorship]
    ];

    fields.forEach(([label, value]) => {
      const group = document.createElement("div");
      group.className = "editorial-detail";

      group.append(
        element("dt", "", label),
        element("dd", "", value)
      );

      details.appendChild(group);
    });

    fragment.append(metadata, details);

    const scope = document.createElement("p");
    scope.className = "editorial-scope";
    scope.textContent = record.scope;
    fragment.appendChild(scope);

    function addListSection(title, items, className) {
      const section = element("section", className);
      section.appendChild(element("h4", "", title));

      const list = document.createElement("ul");

      items.forEach(item => {
        list.appendChild(element("li", "", item));
      });

      section.appendChild(list);
      fragment.appendChild(section);
    }

    addListSection(
      "Editorial methodology",
      record.methodology,
      "editorial-subsection"
    );

    addListSection(
      "Scope and limitations",
      record.limitations,
      "editorial-subsection"
    );

    const historySection = element("section", "editorial-subsection");
    historySection.appendChild(element("h4", "", "Revision history"));

    const historyList = document.createElement("ol");

    record.history.forEach(entry => {
      const item = document.createElement("li");
      item.className = "editorial-history-entry";

      item.append(
        element("strong", "", `Version ${entry.version} — ${entry.type}`),
        element("span", "", entry.date),
        element("p", "", entry.description)
      );

      historyList.appendChild(item);
    });

    historySection.appendChild(historyList);
    fragment.appendChild(historySection);

    const correctionsSection = element("section", "editorial-subsection");
    correctionsSection.appendChild(element("h4", "", "Correction record"));

    if (record.corrections.length) {
      const correctionList = document.createElement("ul");

      record.corrections.forEach(correction => {
        const item = document.createElement("li");

        item.append(
          element("strong", "", correction.date),
          element("p", "", correction.description)
        );

        correctionList.appendChild(item);
      });

      correctionsSection.appendChild(correctionList);
    } else {
      correctionsSection.appendChild(
        element(
          "p",
          "editorial-no-corrections",
          "No corrections have been recorded."
        )
      );
    }

    fragment.appendChild(correctionsSection);

    container.replaceChildren(fragment);

  } catch (error) {
    console.error("Editorial record error:", error);
    container.textContent = "The editorial record could not be loaded.";
  }
})();
