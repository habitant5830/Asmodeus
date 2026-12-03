(() => {
  "use strict";

  const search = document.getElementById("writings-search");
  const filters = document.getElementById("writings-filters");
  const results = document.getElementById("writings-results");
  const count = document.getElementById("writings-count");
  const empty = document.getElementById("writings-empty");

  if (!search || !filters || !results) return;

  let articles = [];
  let activeCategory = "all";

  function createCard(article) {
    const card = document.createElement("article");
    card.className = "writing-card";

    const category = document.createElement("span");
    category.className = "writing-card-category";
    category.textContent = article.categoryLabel;

    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = article.url;
    link.textContent = article.title;
    title.appendChild(link);

    const description = document.createElement("p");
    description.textContent = article.summary || "Explore this writing.";

    const tags = document.createElement("div");
    tags.className = "writing-card-tags";

    (article.tags || []).slice(0, 4).forEach(value => {
      const tag = document.createElement("span");
      tag.textContent = value;
      tags.appendChild(tag);
    });

    const read = document.createElement("a");
    read.className = "writing-card-read";
    read.href = article.url;
    read.textContent = "Read article →";

    card.append(category, title, description, tags, read);
    return card;
  }

  function render() {
    const query = search.value.trim().toLowerCase();

    const filtered = articles.filter(article => {
      const categoryMatch =
        activeCategory === "all" ||
        article.category === activeCategory;

      const searchable = [
        article.title,
        article.summary,
        article.categoryLabel,
        ...(article.tags || [])
      ].join(" ").toLowerCase();

      return categoryMatch && searchable.includes(query);
    });

    results.replaceChildren();
    filtered.forEach(article => results.appendChild(createCard(article)));

    count.textContent = `${filtered.length} of ${articles.length} writings`;
    empty.hidden = filtered.length !== 0;
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;

    filters.querySelectorAll("[data-category]").forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    render();
  });

  search.addEventListener("input", render);

  fetch("/data/writings.json")
    .then(response => {
      if (!response.ok) throw new Error("Could not load writings catalogue.");
      return response.json();
    })
    .then(data => {
      articles = Array.isArray(data.articles) ? data.articles : [];
      render();
    })
    .catch(error => {
      console.error(error);
      results.textContent =
        "The writings catalogue could not be loaded.";
      count.textContent = "";
    });
})();
