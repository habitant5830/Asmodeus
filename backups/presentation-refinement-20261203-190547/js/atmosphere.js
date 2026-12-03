/* Asmodeus — site-wide interaction atmosphere */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) return;

  const body = document.body;
  if (!body) return;

  let flashTimer = null;
  let navigationPending = false;

  function flash() {
    body.classList.remove("asmodeus-light-flash");
    void body.offsetWidth;
    body.classList.add("asmodeus-light-flash");

    window.clearTimeout(flashTimer);
    flashTimer = window.setTimeout(() => {
      body.classList.remove("asmodeus-light-flash");
    }, 720);
  }

  document.addEventListener("click", event => {
    if (event.defaultPrevented) return;

    const target = event.target instanceof Element
      ? event.target.closest(
          "a, button, summary, label, input, select, textarea, [role='button']"
        )
      : null;

    if (!target) return;

    flash();

    const link = target.closest("a[href]");
    if (!link || navigationPending) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;

    let destination;
    try {
      destination = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (destination.origin !== window.location.origin) return;
    if (destination.pathname === window.location.pathname &&
        destination.search === window.location.search) return;

    navigationPending = true;
    event.preventDefault();
    body.classList.add("asmodeus-page-exit");

    window.setTimeout(() => {
      window.location.assign(destination.href);
    }, 155);
  });

  document.addEventListener("change", event => {
    const target = event.target;
    if (target instanceof Element &&
        target.matches("input, select, textarea")) {
      flash();
    }
  });
})();
