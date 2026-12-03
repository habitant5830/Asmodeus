/* Asmodeus — shared navigation, theme and homepage identity */

(() => {
  "use strict";

  const root = document.documentElement;
  const storageKey = "asmodeus-theme";

  function getTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved === "electric" ? "electric" : "crimson";
    } catch {
      return "crimson";
    }
  }

  function applyTheme(theme) {
    const selected = theme === "electric" ? "electric" : "crimson";
    root.dataset.theme = selected;

    try {
      localStorage.setItem(storageKey, selected);
    } catch {
      // Theme still works for the current page when storage is unavailable.
    }

    const button = document.querySelector(".asmodeus-theme-toggle");
    if (button) {
      const next = selected === "crimson" ? "Electric blue" : "Crimson";
      button.setAttribute("aria-label", `Switch to ${next} theme`);
      button.setAttribute("title", `Switch to ${next} theme`);
      const label = button.querySelector(".asmodeus-theme-label");
      if (label)
        label.textContent = selected === "crimson" ? "Crimson" : "Electric";
    }
  }

  function addThemeControl(nav) {
    if (document.querySelector(".asmodeus-theme-toggle")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "asmodeus-theme-toggle";
    button.innerHTML =
      '<span class="asmodeus-theme-dot" aria-hidden="true"></span><span class="asmodeus-theme-label">Crimson</span>';
    button.addEventListener("click", () => {
      applyTheme(root.dataset.theme === "electric" ? "crimson" : "electric");
    });

    nav.appendChild(button);
    applyTheme(root.dataset.theme);
  }

  function labelWritings() {
    document
      .querySelectorAll("header a, .site-header a, nav a")
      .forEach((link) => {
        const href = (link.getAttribute("href") || "").toLowerCase();
        const label = (link.textContent || "").trim().toLowerCase();

        if (/articles\.html(?:$|[?#])/.test(href) || label === "learn") {
          link.textContent = "Writings";
        }
      });
  }

  function setupHomepage() {
    const path = location.pathname.replace(/\/+$/, "");
    const isHome = path === "" || path === "/" || path.endsWith("/index.html");
    if (!isHome) return;

    const main = document.querySelector("main");
    if (!main || main.querySelector(".asmodeus-home-intro")) return;

    const heading = main.querySelector("h1");
    if (!heading) return;

    const wrapper = heading.parentElement;
    if (!wrapper) return;

    wrapper.classList.add("asmodeus-home-intro");

    const eyebrow = document.createElement("span");
    eyebrow.className = "asmodeus-home-eyebrow";
    eyebrow.textContent = "Independent inquiry · Open knowledge";
    heading.before(eyebrow);
  }

  function init() {
    applyTheme(getTheme());

    const nav = document.querySelector(
      "header nav, .site-header nav, .site-nav, nav",
    );
    if (nav) {
      labelWritings();
      addThemeControl(nav);
    }

    setupHomepage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
