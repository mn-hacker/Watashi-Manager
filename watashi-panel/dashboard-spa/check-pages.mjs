#!/usr/bin/env node
/**
 * The SPA asks the server for panel/<page>.html and panel/<page>-live.js.
 * A page whose files never made it into the deploy folder shows nothing at all,
 * which is how the API page once "closed" on the server (v12.3.41dev).
 *
 * This reads the page table straight out of src/App.tsx and checks every
 * fragment and script of every language in the built deploy folder.
 *
 *   node check-pages.mjs [deploy-folder]
 */
import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const deploy = resolve(process.argv[2] || join(here, 'dist'));
const app = readFileSync(join(here, 'src', 'App.tsx'), 'utf8');
const LANGS = ['fa', 'en', 'ru', 'zh'];

const pages = [...app.matchAll(/^ {2}(\w+): \{ fragment: '([^']+)', live: '([^']+)'/gm)].map((m) => ({
  key: m[1],
  fragment: m[2],
  live: m[3],
}));

if (!pages.length) {
  console.error('could not read the page table out of src/App.tsx');
  process.exit(1);
}

function langPath(path, lang) {
  if (lang === 'fa') return path;
  if (path.includes('-live.')) return path.replace('-live.', `-${lang}-live.`);
  return path.replace(/\.html$/, `-${lang}.html`);
}

let bad = 0;
for (const page of pages) {
  for (const lang of LANGS) {
    for (const kind of ['fragment', 'live']) {
      const rel = langPath(kind === 'fragment' ? page.fragment : page.live, lang);
      const file = join(deploy, rel);
      const ok = existsSync(file) && statSync(file).size > 0;
      if (!ok) {
        bad += 1;
        console.log(`MISSING ${rel}  (${page.key}, ${lang})`);
      }
    }
  }
}

const index = readFileSync(join(deploy, 'index.html'), 'utf8');
const asset = (index.match(/assets\/main-[\w-]+\.js/) || [])[0];
if (!asset || !existsSync(join(deploy, asset))) {
  bad += 1;
  console.log(`MISSING ${asset || 'the bundle named by index.html'}`);
}

const total = pages.length * LANGS.length * 2 + 1;
console.log(`checked ${total} files for ${pages.length} pages in ${deploy}`);
console.log(bad ? `${bad} missing` : 'all present');
process.exit(bad ? 1 : 0);
