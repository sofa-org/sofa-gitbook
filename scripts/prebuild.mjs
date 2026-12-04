// Runs before `honkit build` / `honkit serve`.
// In a multilingual book HonKit only loads styles/website.css from inside each language folder,
// so copy the shared stylesheet there (the copies are gitignored).
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const languages = [...readFileSync('LANGS.md', 'utf8').matchAll(/\]\(([^)/]+)\/?\)/g)].map((match) => match[1]);
if (languages.length === 0) throw new Error('LANGS.md lists no languages');

for (const lang of languages) {
  mkdirSync(join(lang, 'styles'), { recursive: true });
  copyFileSync('styles/website.css', join(lang, 'styles', 'website.css'));
}
