// Content checks for the Markdown pages. Run by `npm run check`.
// In every language: the same pages exist as in en/; code fences are balanced; every SUMMARY.md link
// points at an existing file; headings carry no bold markers; images have alt text; local images exist.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

const SOURCE = 'en';
const languages = [...readFileSync('LANGS.md', 'utf8').matchAll(/\]\(([^)/]+)\/?\)/g)].map((match) => match[1]);
const errors = [];

function markdownFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return name.endsWith('.md') ? [path] : [];
  });
}

function checkPage(path) {
  const lines = readFileSync(path, 'utf8').split('\n');
  let inFence = false;
  lines.forEach((line, index) => {
    const where = `${path}:${index + 1}`;
    if (line.trimStart().startsWith('```')) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    if (/^#{1,6} .*\*\*/.test(line)) errors.push(`${where}: heading contains bold markers`);
    for (const [, alt, target] of line.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)) {
      if (alt.trim() === '') errors.push(`${where}: image has no alt text`);
      if (!/^https?:/.test(target) && !existsSync(normalize(join(dirname(path), target)))) {
        errors.push(`${where}: image not found: ${target}`);
      }
    }
  });
  if (inFence) errors.push(`${path}: unbalanced code fence`);
}

function checkSummary(lang) {
  const path = join(lang, 'SUMMARY.md');
  for (const [, target] of readFileSync(path, 'utf8').matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)) {
    if (!/^https?:/.test(target) && !existsSync(join(lang, target))) {
      errors.push(`${path}: linked page not found: ${target}`);
    }
  }
}

const sourcePages = markdownFiles(SOURCE).map((path) => path.slice(SOURCE.length + 1));

for (const lang of languages) {
  checkSummary(lang);
  const pages = markdownFiles(lang);
  for (const path of pages) checkPage(path);
  const relative = new Set(pages.map((path) => path.slice(lang.length + 1)));
  for (const page of sourcePages) if (!relative.has(page)) errors.push(`${lang}: missing page ${page}`);
  for (const page of relative) if (!sourcePages.includes(page)) errors.push(`${lang}: page not in ${SOURCE}/: ${page}`);
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} content problem(s)`);
  process.exit(1);
}
console.log(`content ok: ${languages.length} languages`);
