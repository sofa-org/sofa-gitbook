// Runs after `honkit build`: keeps old URLs working and writes the custom domain file.
import { copyFileSync, existsSync, rmSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const OUT = '_book';
const DOMAIN = 'docs.sofa.org';
const REMOVED_LANGUAGES = ['la'];

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

function writeRedirect(from, to) {
  const file = join(OUT, from);
  if (existsSync(file)) return;
  const target = `/${to.replace(/index\.html$/, '')}`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    `<!DOCTYPE html><meta charset="utf-8"><title>Redirecting</title>` +
      `<link rel="canonical" href="https://${DOMAIN}${target}">` +
      `<meta http-equiv="refresh" content="0; url=${target}">` +
      `<a href="${target}">${target}</a>\n`,
  );
}

if (!existsSync(join(OUT, 'en', 'index.html'))) {
  throw new Error(`${OUT}/en/index.html not found: run "honkit build" first`);
}

// English pages used to live at the site root, and removed languages fall back to English.
for (const page of htmlFiles(join(OUT, 'en'))) {
  const rel = relative(join(OUT, 'en'), page);
  writeRedirect(rel, join('en', rel));
  for (const lang of REMOVED_LANGUAGES) writeRedirect(join(lang, rel), join('en', rel));
}

for (const line of readFileSync('scripts/legacy-redirects.txt', 'utf8').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue;
  const [from, to] = line.trim().split(/\s+/);
  if (!to) throw new Error(`legacy-redirects.txt: missing target for "${from}"`);
  const targetFile = to.endsWith('/') ? join(to, 'index.html') : to;
  if (!existsSync(join(OUT, targetFile))) throw new Error(`legacy-redirects.txt: target "${to}" is not in the build`);
  writeRedirect(from, to);
}

// HonKit copies these into the output. The deploy step commits the output with git, and the copied
// .gitignore would make it skip the per-language stylesheets, so drop both.
for (const name of ['.gitignore', '.bookignore']) rmSync(join(OUT, name), { force: true });

// The theme links these two icon paths from every page; replace its defaults with the SOFA icon.
copyFileSync('static/brand/favicon.ico', join(OUT, 'gitbook', 'images', 'favicon.ico'));
copyFileSync('static/brand/favicon.png', join(OUT, 'gitbook', 'images', 'apple-touch-icon-precomposed-152.png'));

writeFileSync(join(OUT, 'CNAME'), `${DOMAIN}\n`);
