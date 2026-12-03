//header
const header = `
  <header>
    <div class="index-logo">
      <a href="/index.html">ASMODEUS</a>
    </div>
    <nav>
      <a href="/index.html">Home</a>
      <a href="/knowledge.html">Knowledge</a>
      <a href="/search.html">Search</a>
      <a href="/articles.html">Writings</a>
      <a href="/about.html">About</a>
    </nav>
  </header>
`;

const headerPlace = document.getElementById("header");

if (headerPlace) {
  headerPlace.innerHTML = header;
}

// footer
const footer = `
    <footer>
      <a href="privacy.html">Privacy Policy</a>
    </footer>
`;

const footerPlace = document.getElementById("footer");

if (footerPlace) {
  footerPlace.innerHTML = footer;
}
