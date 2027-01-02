// Gathers every open action of the hand-written files into app/actions.js, read by the "Construction" part of Arbre.html.
// Usage: node tools/actions.mjs   (also run by "node tools/data.mjs docs"; "check" says when the file is out of date)
// The Markdown files stay the only place to edit: this script never changes them.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT = path.join('app', 'actions.js');
const RANK = /^(Priorité|Ordre|Date)$/; // first columns that rank a row instead of naming it
const DONE = /^(Fait le|Réponse de l'humain)$/; // once one of these columns is filled, the row is no longer open

function sections(root, file) {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) return [];
  const list = [];
  for (const line of fs.readFileSync(full, 'utf8').split(/\r?\n/)) {
    const title = line.match(/^##? (.+)/)?.[1]; // the main table of A-FAIRE.md comes right under the title of the file
    if (title) list.push({ title: title.trim(), lines: [] });
    else list.at(-1)?.lines.push(line);
  }
  return list;
}

// Top-level list items with their indented lines. "open" and "done" come from a checkbox, null when there is none.
function bullets(lines) {
  const items = [];
  let current = null;
  for (const line of lines) {
    const found = line.match(/^- (?:\[([ xX])\] )?(.*)/);
    if (found) items.push(current = { box: found[1] === undefined ? null : found[1] === ' ' ? 'open' : 'done', text: found[2] });
    else if (current && /^\s+\S/.test(line)) current.text += `\n${line}`;
    else current = null;
  }
  return items;
}

const cells = (line) => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.replace(/\\\|/g, '|').trim());
function tableRows(lines) {
  const rows = [];
  let header = null;
  for (const line of lines) {
    if (!line.startsWith('|')) { header = null; continue; }
    const row = cells(line);
    if (!header) header = row;
    else if (!row.every((c) => /^:?-+:?$/.test(c))) {
      const named = header.map((label, i) => [label, row[i] || '']);
      if (named.some(([label, value]) => DONE.test(label) && value && value !== '-')) continue;
      const title = named.findIndex(([label]) => !RANK.test(label));
      rows.push({
        badge: named.slice(0, title).map(([label, value]) => (value ? `${label} ${value}` : '')).filter(Boolean).join(', '),
        text: named[title][1],
        details: named.slice(title + 1).filter(([, value]) => value && value !== '-'),
      });
    }
  }
  return rows.filter((r) => r.text);
}

// People an action is addressed to: "À Anne et à Paul : ...", "Demander à Anne...", "Courriel envoyé à Anne...".
function addressees(text) {
  const name = '\\p{Lu}\\p{Ll}[\\p{L}-]*';
  const found = text.replace(/\*\*/g, '').match(new RegExp(`^(?:À|(?:Demander|Envoyer|Courriel envoyé|Message envoyé) à) (${name}(?:,? et (?:à )?${name})*)`, 'u'));
  return found ? found[1].split(/,? et (?:à )?/) : [];
}

export function build(root = here) {
  const letters = Object.fromEntries(sections(root, 'docs/courriers.md')
    .map((s) => [s.title.match(/^(\d+)\. (.+)/), s]).filter(([m]) => m)
    .map(([m, s]) => [m[1], { title: m[2], text: s.lines.join('\n').trim() }]));
  const lettersIn = (text) => [...new Set([...text.matchAll(/\b(?:parties?|lettres?|courriers?) (\d+)(?: et (\d+))?/gi)]
    .flatMap((m) => [m[1], m[2]]).filter((n) => letters[n]))];

  const items = [], notes = [];
  let requestNote = '';
  const add = (type, file, group, { text, badge = '', details = [] }) => {
    const who = type === 'request' || type === 'search' ? [] : addressees(text);
    items.push({
      type: who.length ? 'family' : type, file, group, badge, who, text,
      // A cell that only points to a letter is replaced by the button that opens it.
      details: details.filter(([, value]) => !/^parties? \d+( et \d+)?$/i.test(value)),
      letters: lettersIn([text, ...details.map((d) => d[1])].join('\n')),
    });
  };

  for (const s of sections(root, 'A-FAIRE.md')) {
    const request = /^Demandes/.test(s.title), type = request ? 'request' : /famille/i.test(s.title) ? 'family' : 'mine';
    for (const b of bullets(s.lines)) if (b.box !== 'done') add(type, 'A-FAIRE.md', s.title, b);
    for (const r of tableRows(s.lines)) add(type, 'A-FAIRE.md', s.title, r);
    if (request) requestNote = s.lines.filter((l) => l.trim() && !/^(\||- )/.test(l)).join('\n');
  }
  for (const s of sections(root, 'docs/pistes.md')) {
    if (/^Déjà cherché/.test(s.title)) continue;
    for (const r of tableRows(s.lines)) add('search', 'docs/pistes.md', s.title, r);
    // The rest mixes what is done and what remains: shown whole, rather than guessing.
    const text = s.lines.filter((l) => !l.startsWith('|')).join('\n').trim();
    if (text) notes.push({ title: s.title, file: 'docs/pistes.md', text });
  }
  return { requestNote, items, notes, letters };
}

function render({ requestNote, items, notes, letters }) {
  const list = (rows) => `[\n${rows.map((r) => `    ${JSON.stringify(r)}`).join(',\n')}\n  ]`;
  return `// Written by tools/actions.mjs from A-FAIRE.md and docs/. Do not edit by hand.\nwindow.ACTIONS = {
  "requestNote": ${JSON.stringify(requestNote)},
  "items": ${list(items)},
  "notes": ${list(notes)},
  "letters": {\n${Object.entries(letters).map(([n, l]) => `    "${n}": ${JSON.stringify(l)}`).join(',\n')}\n  }
};\n`;
}

export function write(root = here) {
  const data = build(root), target = path.join(root, OUTPUT);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, render(data));
  console.log(`app/actions.js mis à jour : ${data.items.length} action(s) ouverte(s)`);
}

export function upToDate(root = here) {
  const target = path.join(root, OUTPUT);
  return fs.existsSync(target) && fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') === render(build(root));
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) write(process.env.GENEALOGY_ROOT || here);
