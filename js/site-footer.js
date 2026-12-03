/* Asmodeus — shared editorial footer */

(() => {
  "use strict";

  function renderFooter() {
    let footer = document.querySelector("footer");

    if (!footer) {
      footer = document.createElement("footer");
      document.body.appendChild(footer);
    }

    footer.className = "asmodeus-footer";
    footer.innerHTML = `
      <div class="asmodeus-footer-grid">
        <section class="asmodeus-footer-brand">
          <h2>Asmodeus</h2>
          <p>
            An independent exploration of reality, knowledge, consciousness,
            humanity and the systems that shape our world.
          </p>
          <p>Question assumptions. Examine evidence. Remain open to revision.</p>
        </section>

        <nav class="asmodeus-footer-column" aria-label="Explore">
          <h3>Explore</h3>
          <ul>
            <li><a href="/knowledge.html">Knowledge Library</a></li>
            <li><a href="/research.html">Scientific Research</a></li>
            <li><a href="/articles.html">Writings</a></li>
            <li><a href="/matrix-room.html">The Matrix Room</a></li>
            <li><a href="/search.html">Search</a></li>
          </ul>
        </nav>

        <nav class="asmodeus-footer-column" aria-label="Information">
          <h3>Information</h3>
          <ul>
            <li><a href="/about.html">About Asmodeus</a></li>
            <li><a href="/references.html">References &amp; Sources</a></li>
            <li><a href="/evidence.html">Evidence Register</a></li>
            <li><a href="/review.html">Research Review</a></li>
            <li><a href="/privacy.html">Privacy Policy</a></li>
          </ul>
        </nav>
      </div>

      <div class="asmodeus-footer-bottom">
        <p>© <span class="asmodeus-year"></span> Asmodeus</p>
        <p class="asmodeus-footer-disclaimer">
          Independent research and commentary. Not an academic institution,
          government body or substitute for professional advice.
          Readers are encouraged to examine sources and challenge conclusions.
        </p>
      </div>
    `;

    footer.querySelector(".asmodeus-year").textContent =
      String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderFooter, { once: true });
  } else {
    renderFooter();
  }
})();
