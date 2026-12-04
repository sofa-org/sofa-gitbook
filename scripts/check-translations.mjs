// Checks that every translated page still mirrors its English source. Run by `npm run check`.
// Compared per page: heading levels in order, code blocks (byte for byte), display formulas,
// number of table rows, number of images, and the set of contract addresses.
// Prose is not compared: this catches a translation that fell behind, not a poor one.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE = 'en';
const languages = [...readFileSync('LANGS.md', 'utf8').matchAll(/\]\(([^)/]+)\/?\)/g)].map((match) => match[1]);

function markdownFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return name.endsWith('.md') ? [path] : [];
  });
}

function shape(path) {
  const text = readFileSync(path, 'utf8');
  const headings = [];
  const code = [];
  let tableRows = 0;
  let images = 0;
  let inFence = false;
  for (const line of text.split('\n')) {
    if (line.trimStart().startsWith('```')) {
      inFence = !inFence;
      code.push(line.trim());
    } else if (inFence) {
      code.push(line);
    } else {
      const heading = line.match(/^(#{1,6}) /);
      if (heading) headings.push(heading[1].length);
      if (line.trimStart().startsWith('|')) tableRows += 1;
      images += [...line.matchAll(/!\[[^\]]*\]\(/g)].length;
    }
  }
  return {
    'heading levels': headings.join(' '),
    'code blocks': code.join('\n'),
    formulas: (text.match(/\$\$[\s\S]*?\$\$/g) ?? []).join('\n'),
    'table rows': String(tableRows),
    images: String(images),
    'contract addresses': [...new Set(text.match(/0x[0-9a-fA-F]{40}/g) ?? [])].sort().join(' '),
  };
}

const errors = [];
for (const sourcePath of markdownFiles(SOURCE)) {
  const page = sourcePath.slice(SOURCE.length + 1);
  const expected = shape(sourcePath);
  for (const lang of languages) {
    if (lang === SOURCE) continue;
    const path = join(lang, page);
    if (!existsSync(path)) continue; // reported by check-content.mjs
    const actual = shape(path);
    const differing = Object.keys(expected).filter((key) => expected[key] !== actual[key]);
    if (differing.length > 0) errors.push(`${path}: differs from ${sourcePath} in ${differing.join(', ')}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} page(s) out of step with ${SOURCE}/`);
  process.exit(1);
}
console.log(`translations ok: ${languages.length - 1} languages mirror ${SOURCE}/`);
