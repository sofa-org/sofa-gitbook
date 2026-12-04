// Runs after `honkit build`. Adds to every language page what the HonKit theme cannot produce:
// the top bar (brand, dApp link, language switch, theme toggle), the theme start-up snippet,
// and assets/site.js (copy buttons, address links, previous/next cards).
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = '_book';
const DAPP_URL = 'https://www.sofa.org';
const GITHUB_URL = 'https://github.com/sofa-org';

// "* 🇺🇸 [English](en/)" -> { id: 'en', name: 'English' }
const languages = [...readFileSync('LANGS.md', 'utf8').matchAll(/\[([^\]]+)\]\(([^)/]+)\/?\)/g)].map((match) => ({
  id: match[2],
  name: match[1],
}));

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

// Set the theme before the first paint so a light-theme reader never sees a dark flash.
const THEME_SNIPPET =
  `<script>try{document.documentElement.dataset.theme=localStorage.getItem('sofa-theme')||'dark'}` +
  `catch(e){document.documentElement.dataset.theme='dark'}</script>`;

function topbar(current) {
  const options = languages
    .map(({ id, name }) => `<option value="${id}"${id === current ? ' selected' : ''}>${name}</option>`)
    .join('');
  return (
    `<header class="sofa-topbar">` +
    `<button class="sofa-menu-toggle" type="button" aria-label="Menu">☰</button>` +
    `<a class="sofa-brand" href="/${current}/"><img src="/static/brand/favicon.svg" alt="">SOFA.org <span>Docs</span></a>` +
    `<a class="sofa-topbar-link" href="${GITHUB_URL}" target="_blank" rel="noopener">GitHub</a>` +
    `<select class="sofa-language" aria-label="Language">${options}</select>` +
    `<button class="sofa-theme-toggle" type="button" aria-label="Toggle light or dark theme">◐</button>` +
    `<a class="sofa-cta" href="${DAPP_URL}" target="_blank" rel="noopener"><span>Launch&nbsp;</span>dApp</a>` +
    `</header>`
  );
}

let count = 0;
for (const { id } of languages) {
  const root = join(OUT, id);
  if (!existsSync(root)) throw new Error(`${root} not found: run "honkit build" first`);
  for (const file of htmlFiles(root)) {
    const html = readFileSync(file, 'utf8');
    for (const marker of ['</head>', '<body>', '</body>']) {
      if (!html.includes(marker)) throw new Error(`${file}: no ${marker} to attach to`);
    }
    writeFileSync(
      file,
      html
        .replace('</head>', `${THEME_SNIPPET}\n</head>`)
        .replace('<body>', `<body>\n${topbar(id)}`)
        .replace('</body>', `<script src="/assets/site.js"></script>\n</body>`),
    );
    count += 1;
  }
}
console.log(`ui: added the top bar to ${count} pages`);
