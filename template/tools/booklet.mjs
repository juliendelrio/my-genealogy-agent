// Checks a family booklet written in HTML, then prints it to PDF.
// Usage: node tools/booklet.mjs recits/<subject>/livret.html [--check]
// Every factual sentence is written <span class="f" data-s="S25,S17" data-l="proven|testimony|hypothesis">...</span>.
// Text that states no fact about the family carries class "free": it is listed in controle.md for a human to confirm.
// Writes next to the HTML: controle.md and, without --check, livret.pdf.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = process.env.GENEALOGY_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const checkOnly = process.argv.includes('--check');
const input = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!input) {
  console.error('Usage : node tools/booklet.mjs recits/<sujet>/livret.html [--check]');
  process.exit(1);
}
const file = path.resolve(input);
const folder = path.dirname(file);
const html = fs.readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'donnees.js'), 'utf8'), context);
const sources = new Map(context.window.FAMILY.sources.map((s) => [s.id, s]));

const LEVELS = { proven: 'Prouvé', testimony: 'Témoignage', hypothesis: 'Hypothèse' };
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const ENTITIES = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const clean = (s) => s.replace(/&(nbsp|amp|lt|gt|quot|apos);/g, (_, e) => ENTITIES[e]).replace(/\s+/g, ' ').trim();
const attribute = (tag, name) => {
  const m = tag.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`));
  return m ? m[1] ?? m[2] : '';
};
const errors = [];
const facts = [];
const free = [];
const unsourced = [];

// Walks the page tag by tag, so that text is checked wherever it is: headings, blocks, tables, captions.
const body = html.replace(/<!doctype[^>]*>/i, '').replace(/<head\b[\s\S]*?<\/head>/gi, '').replace(/<(style|title)\b[\s\S]*?<\/\1>/gi, '');
const stack = [];
const addText = (raw) => {
  if (!raw.trim()) return;
  const owner = stack.findLast((e) => e.bucket);
  if (owner) owner.bucket.text += raw;
  else if (/[\p{L}\p{N}]/u.test(clean(raw))) unsourced.push({ tag: stack.at(-1)?.tag ?? 'body', text: clean(raw) });
};
let last = 0;
for (const m of body.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g)) {
  addText(body.slice(last, m.index));
  last = m.index + m[0].length;
  const tag = m[2].toLowerCase();
  if (m[1]) {
    const at = stack.findLastIndex((e) => e.tag === tag);
    if (at >= 0) stack.length = at;
    continue;
  }
  const outer = stack.findLast((e) => e.bucket);
  if (outer) outer.bucket.text += ' ';
  if (VOID.has(tag) || m[3].trim().endsWith('/')) continue;
  const classes = attribute(m[3], 'class').split(/\s+/);
  let bucket = null;
  if (classes.includes('f')) {
    bucket = { text: '', level: attribute(m[3], 'data-l'), ids: attribute(m[3], 'data-s').split(',').map((s) => s.trim()).filter(Boolean) };
    facts.push(bucket);
  } else if (classes.includes('free') && !outer) {
    bucket = { text: '' };
    free.push(bucket);
  }
  stack.push({ tag, bucket });
}
addText(body.slice(last));

for (const { tag, text } of unsourced) errors.push(`<${tag}> texte sans source : « ${text.slice(0, 70)} »`);
for (const row of facts) {
  row.text = clean(row.text);
  const label = `« ${row.text.slice(0, 60)} »`;
  if (!LEVELS[row.level]) errors.push(`${label} : niveau inconnu "${row.level}"`);
  if (!row.ids.length) errors.push(`${label} : aucune source`);
  for (const id of row.ids) if (!sources.has(id)) errors.push(`${label} : ${id} n'existe pas dans donnees.js`);
  const kinds = row.ids.map((id) => sources.get(id)?.kind);
  if (row.level === 'proven' && !kinds.includes('record')) errors.push(`${label} : "proven" sans acte`);
  if (row.level === 'testimony' && kinds.length && kinds.every((k) => k === 'lead')) errors.push(`${label} : témoignage appuyé sur de simples pistes`);
}
if (!facts.length) errors.push('aucune phrase contrôlée : le fichier utilise-t-il <span class="f"> ?');

for (const [, tag] of html.matchAll(/<img\b((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)) {
  const src = attribute(tag, 'src');
  if (!/^(https?:)?\/\//i.test(src) && !fs.existsSync(path.join(folder, decodeURI(src)))) errors.push(`image absente : ${src}`);
}
// The booklet must stay on this computer, and a script could write text that nothing checks.
if (/<script\b/i.test(html)) errors.push('<script> interdit dans un livret');
if (/<(?:img|link|iframe|source)\b[^>]*(?:src|href)\s*=\s*["']?(?:https?:)?\/\//i.test(html) || /(?:url\(|@import)\s*["']?(?:https?:)?\/\//i.test(html)) errors.push('ressource en ligne : copier le fichier à côté du livret');
// A fixed height would cut or overlap long pages silently.
for (const [, rule] of html.matchAll(/(?:^|[\s,}>])section[^{},]*\{([^}]*)\}/g)) {
  if (/overflow\s*:\s*hidden/.test(rule) || /(?:^|[;\s])(?:max-)?height\s*:/.test(rule)) errors.push('section à hauteur fixe ou « overflow: hidden » : le texte trop long serait coupé, utiliser min-height');
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const cell = (s) => String(s).replace(/\|/g, '\\|');
const line = (r) => `| ${cell(r.text)} | ${r.ids.map((id) => `${id}, ${cell(sources.get(id).title)}`).join(' ; ')} | ${LEVELS[r.level]} |  |`;
const head = '| Phrase | Source | Niveau | Vérifié |\n|---|---|---|---|';
const doubtful = facts.filter((r) => r.level === 'hypothesis');
const declared = free.map((r) => clean(r.text)).filter(Boolean);
fs.writeFileSync(path.join(folder, 'controle.md'), [
  '# Tableau de contrôle', '',
  'Produit par `tools/booklet.mjs`, ne pas modifier à la main. Une ligne par phrase du livret.', '',
  '## À relire en premier : les hypothèses', '',
  doubtful.length ? [head, ...doubtful.map(line)].join('\n') : 'Aucune.', '',
  '## Textes déclarés sans fait familial', '',
  'Vérifier qu\'aucun ne contient un fait : ils n\'ont pas de source.', '',
  ...(declared.length ? declared.map((t) => `- ${t}`) : ['Aucun.']), '',
  '## Toutes les phrases', '', head, ...facts.map(line), '',
].join('\n'));
console.log(`${facts.length} phrases contrôlées, ${doubtful.length} hypothèse(s), ${declared.length} texte(s) sans source déclaré(s)`);
if (checkOnly) process.exit(0);

const browser = [
  process.env.BOOKLET_BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
].filter(Boolean).find((b) => fs.existsSync(b));
if (!browser) {
  console.error('Edge ou Chrome introuvable : indiquer son chemin dans BOOKLET_BROWSER');
  process.exit(1);
}
const pdf = path.join(folder, 'livret.pdf');
fs.rmSync(pdf, { force: true });
// Separate profile: never touches the browser the user has open.
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'booklet-'));
execFileSync(browser, ['--headless', '--disable-gpu', `--user-data-dir=${profile}`, '--no-pdf-header-footer',
  `--print-to-pdf=${pdf}`, pathToFileURL(file).href], { stdio: 'ignore', timeout: 90000 });
try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* still locked on Windows: left in the temp folder */ }
if (!fs.existsSync(pdf)) {
  console.error("Le navigateur n'a pas écrit le PDF");
  process.exit(1);
}

// One section is one page: text that is too long spills onto an extra page and is seen here.
const expected = (body.match(/<section\b/g) || []).length;
const pages = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
console.log(pages ? `${pages} pages` : 'nombre de pages non contrôlé');
if (pages && pages !== expected) console.warn(`ATTENTION : ${expected} sections mais ${pages} pages, une page déborde`);
if (pages % 4) console.warn('ATTENTION : un livret agrafé demande un multiple de 4 pages');
try {
  const list = execFileSync('pdfimages', ['-list', pdf], { encoding: 'utf8' }).split('\n').slice(2).filter(Boolean).map((l) => l.trim().split(/\s+/));
  for (const c of list.filter((c) => c[2] === 'image' && Number(c[12]) < 300)) console.warn(`ATTENTION : page ${c[0]}, image à ${c[12]} points par pouce (300 conseillés)`);
} catch (e) {
  if (e.code !== 'ENOENT') throw e;
  console.log('pdfimages absent : netteté des images non contrôlée');
}
console.log(`${pdf}\nRegarder chaque page avant de l'envoyer.`);
