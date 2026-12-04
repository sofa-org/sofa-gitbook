// Runs after `honkit build`, before postbuild.mjs adds redirect stubs.
// Adds to every language page: canonical URL, hreflang links to the same page in the other languages,
// and Open Graph / Twitter card tags. Writes sitemap.xml and robots.txt.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const OUT = '_book';
const ORIGIN = 'https://docs.sofa.org';
const SITE_NAME = 'SOFA.org Documentation';
const SHARE_IMAGE = `${ORIGIN}/static/1.png`;
const DEFAULT_LANGUAGE = 'en';
// Folder names that are not valid hreflang values on their own.
const HREFLANG = { zh: 'zh-Hans', 'zh-tw': 'zh-Hant' };

const languages = [...readFileSync('LANGS.md', 'utf8').matchAll(/\]\(([^)/]+)\/?\)/g)].map((match) => match[1]);

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

function escapeAttribute(text) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

// "tokenomics/index.html" -> "https://docs.sofa.org/en/tokenomics/"
function pageUrl(lang, page) {
  const path = page.split('\\').join('/').replace(/(^|\/)index\.html$/, '$1');
  return `${ORIGIN}/${lang}/${encodeURI(path)}`;
}

function headTags(lang, page, html) {
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1].trim() ?? SITE_NAME;
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const url = pageUrl(lang, page);
  const alternates = languages
    .filter((other) => existsSync(join(OUT, other, page)))
    .map((other) => `<link rel="alternate" hreflang="${HREFLANG[other] ?? other}" href="${pageUrl(other, page)}">`);
  if (existsSync(join(OUT, DEFAULT_LANGUAGE, page))) {
    alternates.push(`<link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LANGUAGE, page)}">`);
  }
  return [
    `<link rel="canonical" href="${url}">`,
    ...alternates,
    `<meta property="og:type" content="article">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:title" content="${escapeAttribute(title)}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SHARE_IMAGE}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join('\n');
}

const urls = [];
for (const lang of languages) {
  const root = join(OUT, lang);
  if (!existsSync(root)) throw new Error(`${root} not found: run "honkit build" first`);
  for (const file of htmlFiles(root)) {
    const page = relative(root, file);
    const html = readFileSync(file, 'utf8');
    if (!html.includes('</head>')) throw new Error(`${file}: no </head> to add tags to`);
    writeFileSync(file, html.replace('</head>', `${headTags(lang, page, html)}\n</head>`));
    urls.push(pageUrl(lang, page));
  }
}

writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n') +
    `\n</urlset>\n`,
);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
console.log(`seo: tagged ${urls.length} pages in ${languages.length} languages`);
