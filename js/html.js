//header
const header = `
  <header>
    <div class="index-logo">
      <a href="/index.html">ASMODEUS</a>
    </div>
    <nav>
      <a href="/index.html">Home</a>
      <a href="/explore.html">Explore</a>
      <a href="/search.html">Search</a>
      <a href="/knowledge.html">Knowledge</a>
      <a href="/articles.html">Writings</a>
    </nav>
  </header>
`;

const headerPlace = document.getElementById("header");

if (headerPlace) {
  headerPlace.innerHTML = header;
}

// footer
const footer = `
  <footer class="asmodeus-footer">
    <nav class="asmodeus-footer-links" aria-label="Footer">
      <a href="/about.html">About</a>
      <a href="/privacy.html">Privacy Policy</a>
    </nav>
    <p class="asmodeus-copyright">
      &copy; ${new Date().getFullYear()} Asmodeus. All rights reserved.
    </p>
  </footer>
`;

const footerPlace = document.getElementById("footer");

if (footerPlace) {
  footerPlace.innerHTML = footer;
}
