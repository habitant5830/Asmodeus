// head
const head = `
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Asmodeus</title>
    <link rel="stylesheet" href="/styles/style.css" />
    <link rel="icon" href="/images/favicon.png" />
  </head>
`;

const headPlace = document.getElementById("head");

if (headPlace) {
  headPlace.innerHTML = head;
}

//header
const header = `
  <header>
    <div class="index-logo">
      <a href="/index.html">ASMODEUS</a>
    </div>
    <nav>
      <a href="/index.html">Home</a>
      <a href="/articles.html">Learn</a>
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
