// Compares a downloaded list of names (CSV) with the tree, on this computer only:
//   node tools/namelist.mjs <list.csv> [--year=1801] [--name=Column] [--given=Column] [--place=Column] [--area=Column] [--from=Column] [--to=Column]
// --year: when the whole list is about one year. The columns are guessed from their titles: the options correct a wrong guess.
// Writes exports/croisements/<list>.md (not in Git). Nothing is sent anywhere, and donnees.js is never changed.
// A result is a lead, never a proof: the same name is often another person. The report counts the namesakes inside the list.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load, plain, presumedLiving, span } from './data.mjs';

const root = process.env.GENEALOGY_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const fail = (message) => { console.error(message); process.exit(1); };
const OPTIONS = ['year', 'name', 'given', 'place', 'area', 'from', 'to'];
const options = {};
const files = [];
for (const arg of process.argv.slice(2)) {
  const [, key, value] = arg.match(/^--([a-z]+)=(.+)$/) || [];
  if (key && OPTIONS.includes(key)) options[key] = value;
  else if (arg.startsWith('--')) fail(`Option inconnue : ${arg}`);
  else files.push(arg);
}
if (files.length !== 1) fail('Usage : node tools/namelist.mjs <liste.csv> [--year=1801] [--name=Colonne] [--given=…] [--place=…] [--area=…] [--from=…] [--to=…]');
if (!fs.existsSync(files[0])) fail(`Fichier introuvable : ${files[0]}`);
if (options.year && !/^\d{4}$/.test(options.year)) fail('--year attend une année, par exemple --year=1801');

// ---------- reading the list ----------
const bytes = fs.readFileSync(files[0]);
let text;
try { text = new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { text = new TextDecoder('windows-1252').decode(bytes); }

function* rows(source, separator) {
  let row = [];
  let at = 0;
  while (at < source.length) {
    let cell = '';
    if (source[at] === '"') {
      for (at++; ; ) {
        const end = source.indexOf('"', at);
        if (end < 0) fail('Fichier abîmé : un guillemet ouvert n’est jamais fermé.');
        cell += source.slice(at, end);
        at = end + 1;
        if (source[at] !== '"') break;
        cell += '"';
        at++;
      }
    }
    const start = at;
    while (at < source.length && source[at] !== separator && source[at] !== '\n') at++;
    row.push((cell + source.slice(start, at)).trim());
    if (source[at] === separator) {
      at++;
      if (at < source.length) continue;
      row.push('');
    }
    at++;
    if (row.some(Boolean)) yield row;
    row = [];
  }
}

const firstLine = text.slice(0, (text.indexOf('\n') + 1 || text.length + 1) - 1);
const separator = [';', ',', '\t', '|'].map((c) => [c, firstLine.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
const reader = rows(text, separator);
const header = reader.next().value || [];
const GUESS = {
  name: /^(noms?|noms? de famille|patronymes?|surname|last ?name)$/,
  given: /^(prenoms?|given ?names?|first ?names?)$/,
  place: /^(communes?|lieu|place)$/,
  area: /^(departements?|area)$/,
  from: /^(debut|annee de debut|annee$|date$|year$)/,
  to: /^(fin|annee de fin)/,
  link: /^(url|lien|link)/,
  ref: /^(cote|reference)/,
  file: /^numero/,
};
const column = {};
for (const [key, pattern] of Object.entries(GUESS)) {
  const wanted = options[key];
  column[key] = header.findIndex((h) => (wanted ? plain(h) === plain(wanted) : pattern.test(plain(h))));
  if (wanted && column[key] < 0) fail(`Colonne « ${wanted} » absente. Colonnes : ${header.join(' | ')}`);
}
if (column.name < 0) fail(`Aucune colonne de nom reconnue, la donner avec --name=. Colonnes : ${header.join(' | ')}`);

// ---------- preparing the tree ----------
const data = load();
const persons = new Map(data.persons.map((p) => [p.id, p]));
const places = new Map(data.places.map((p) => [p.id, p]));
const livingIds = new Set(presumedLiving(data).map((p) => p.id));
// Letters that plain() keeps, because they are not a letter and an accent.
const LETTERS = { œ: 'oe', æ: 'ae', ł: 'l', ø: 'o', ß: 'ss' };
const latin = (value) => plain(value).replace(/[œæłøß]/g, (c) => LETTERS[c]);
const compact = (value) => latin(value).replace(/[^a-z]/g, '');
const tokens = (value) => latin(value).split(/[^a-z]+/).filter((t) => t.length > 1);
const placeKey = (value) => compact(String(value || '').replace(/\(.*?\)|\[.*?\]/g, '').replace(/\bSte\b\.?/gi, 'Sainte').replace(/\bSt\b\.?/gi, 'Saint'));
// "[incertain : X]" is looked up as X. Unread names are left out.
const readable = (value) => String(value || '').replace(/\[incertain\s*:\s*([^\]]+)\]/g, '$1').replace(/\[[^\]]*\]|\([^)]*\)/g, ' ').trim();
// A variant mixes first names and surnames: the surname is the part in capitals, before or after ("DELTA Jean" is DELTA).
const capitals = (value) => (readable(value).match(/(?<!\p{L})\p{Lu}[\p{Lu}'’-]+(?!\p{Ll})(?:\s+\p{Lu}[\p{Lu}'’-]*(?![\p{L}'’-]))*/gu) || []);
const year = (date) => Number(String(date || '').match(/\d{4}/)?.[0]) || null;

// Years when a person may appear in a list as an adult. An unknown birth is bounded by the person's own events,
// then by the children, the parents and the spouse: most old ancestors have no date of their own.
const LIFE = 90;
// First and last year of each date: "<1790" and ">1790" are open on one side.
const pick = (p, types) => (p.events || []).filter((e) => e.date && (!types || types.includes(e.type)))
  .map((e) => span(e.date)).map(([start, end]) => [Math.floor(start), Math.ceil(end) - 1]);
const births = new Map();
const spouses = new Map();
for (const p of data.persons) {
  const dated = pick(p, ['birth', 'baptism']);
  const own = dated.filter((d) => d.every(Number.isFinite));
  const range = own.length ? [Math.min(...own.map((d) => d[0])) - 1, Math.max(...own.map((d) => d[1])) + 1] : [-Infinity, Infinity];
  if (!own.length) {
    const within = (low, high) => { range[0] = Math.max(range[0], low); range[1] = Math.min(range[1], high); };
    for (const [start, end] of dated) within(start, end);
    for (const [start, end] of pick(p, ['marriage'])) within(start - 60, end - 13);
    for (const [start, end] of pick(p)) within(start - LIFE - 5, end);
  }
  births.set(p.id, { range, own: own.length > 0 });
  // A couple may be known by a marriage, or only by a child.
  const couples = (p.events || []).filter((e) => e.type === 'marriage').map((e) => [p.id, e.spouse]);
  for (const [a, b] of [...couples, [p.father?.id, p.mother?.id]]) if (persons.has(a) && persons.has(b)) {
    spouses.set(a, (spouses.get(a) || new Set()).add(b));
    spouses.set(b, (spouses.get(b) || new Set()).add(a));
  }
}
// The limit stops a tree where someone is their own ancestor by mistake.
for (let changed = true, pass = 0; changed && pass < 1000; pass++) {
  changed = false;
  const narrow = (id, low, high) => {
    const b = births.get(id);
    if (!b || b.own) return;
    const next = [Math.max(b.range[0], low), Math.min(b.range[1], high)];
    // Impossible together (a wrong or doubtful link): keep the wider range.
    if (next[0] > next[1] || (next[0] === b.range[0] && next[1] === b.range[1])) return;
    b.range = next;
    changed = true;
  };
  for (const p of data.persons) {
    const [low, high] = births.get(p.id).range;
    for (const role of ['father', 'mother']) {
      const parent = births.get(p[role]?.id);
      if (!parent) continue;
      const oldest = role === 'mother' ? 52 : 75;
      const [from, to] = parent.range;
      narrow(p[role].id, low - oldest, high - 13);
      narrow(p.id, from + 13, to + oldest);
    }
    for (const id of spouses.get(p.id) || []) narrow(id, low - 40, high + 40);
  }
}
function window(p) {
  const { range: [low, high], own } = births.get(p.id);
  const death = Math.max(...pick(p, ['death', 'burial']).map((d) => d[1])); // infinite when unknown, or "after" a year
  if (low === -Infinity && high === Infinity) return null;
  const estimate = low === -Infinity ? `avant ${high}` : high === Infinity ? `après ${low}` : `${low}-${high}`;
  return { from: low + 14, to: Number.isFinite(death) ? death + 1 : high + LIFE, birth: own ? '' : `naissance estimée ${estimate}` };
}

const bySurname = new Map();
let compared = 0;
for (const p of data.persons) {
  if (livingIds.has(p.id)) continue;
  const entry = {
    p,
    given: new Set([p.given, ...(p.variants || []).map((v) => readable(v).replace(/\p{Lu}[\p{Lu}'’-]+/gu, ' '))].flatMap((v) => tokens(readable(v)))),
    when: window(p),
    places: new Set((p.events || []).map((e) => placeKey(places.get(e.place)?.name)).filter(Boolean)),
  };
  const keys = new Map();
  const use = (name, how) => { const key = compact(readable(name)); if (key.length > 1 && !keys.has(key)) keys.set(key, how); };
  use(p.surname, '');
  for (const v of p.variants || []) for (const name of capitals(v)) use(name, 'variante du nom');
  if (p.sex === 'F') for (const id of spouses.get(p.id) || []) use(persons.get(id).surname, 'nom du mari');
  if (keys.size) compared++;
  for (const [key, how] of keys) bySurname.set(key, [...(bySurname.get(key) || []), { ...entry, how }]);
}
// The family lived here under this name: a row with the same name and village may be a relative who is not in the tree.
const homes = new Map();
for (const [key, entries] of bySurname) for (const e of entries) if (e.how !== 'nom du mari') for (const ev of e.p.events || []) {
  const place = places.get(ev.place);
  if (!place) continue;
  const home = `${key}|${placeKey(place.name)}`;
  homes.set(home, (homes.get(home) || new Map()).set(e.p.id, compact(place.area)));
}

// ---------- comparing ----------
// Departments that were split since: the list may use the old name.
const PARIS = ['paris', 'hautsdeseine', 'seinesaintdenis', 'valdemarne'];
const OLD_AREAS = { seine: PARIS, seineetoise: ['yvelines', 'essonne', 'valdoise', ...PARIS.slice(1)] };
const sameArea = (a, b) => !a || !b || a === b || Boolean(OLD_AREAS[a]?.includes(b) || OLD_AREAS[b]?.includes(a));
const cell = (row, key) => (column[key] < 0 ? '' : row[column[key]] || '');
const found = { home: [], person: [] };
const count = { rows: 0, unnamed: 0, known: 0, wrongDates: 0 };
const COMMON = new Set(['marie', 'maria']);
const seenSurnames = new Map();
const listYears = [Infinity, -Infinity];
const namesakes = new Map();
for (const row of reader) {
  count.rows++;
  const key = compact(cell(row, 'name'));
  if (!key) { count.unnamed++; continue; }
  const entries = bySurname.get(key);
  if (!entries) continue;
  count.known++;
  seenSurnames.set(key, (seenSurnames.get(key) || 0) + 1);
  const given = tokens(cell(row, 'given'));
  if (given.length) namesakes.set(`${key}|${given[0]}`, (namesakes.get(`${key}|${given[0]}`) || 0) + 1);
  const from = Number(options.year) || year(cell(row, 'from')) || year(cell(row, 'to'));
  const to = Number(options.year) || year(cell(row, 'to')) || from;

  if (from) { listYears[0] = Math.min(listYears[0], from); listYears[1] = Math.max(listYears[1], to); }
  const area = compact(cell(row, 'area'));
  const home = homes.get(`${key}|${placeKey(cell(row, 'place'))}`);
  const atHome = home ? [...home].filter(([, a]) => sameArea(area, a)).map(([id]) => id) : [];
  // The first name of one side must be among the names of the other side. "Marie" alone says nothing: almost everyone may bear it.
  const same = entries.filter((e) => {
    const telling = given.filter((t) => !COMMON.has(t));
    if (!telling.length) return given.length > 0 && e.given.has(given[0]);
    const first = tokens(readable(e.p.given)).find((t) => !COMMON.has(t));
    return e.given.has(telling[0]) || telling.includes(first);
  });
  const possible = same.filter((e) => !from || !e.when || (e.when.from <= to && from <= e.when.to));
  if (same.length && !possible.length) count.wrongDates++;
  if (!atHome.length && !possible.length) continue;
  const people = possible.map((e) => ({ ...e, shared: given.filter((t) => e.given.has(t)).length, here: atHome.includes(e.p.id) }))
    .sort((a, b) => b.here - a.here || b.shared - a.shared);
  (atHome.length ? found.home : found.person).push({ row, key, given, from, to, atHome, people });
}

// An undated row still belongs to the years of the list.
if (listYears[1] > 0) found.person = found.person.filter((f) => {
  if (!f.from) f.people = f.people.filter((e) => !e.when || (e.when.from <= listYears[1] && listYears[0] <= e.when.to));
  if (!f.people.length) count.wrongDates++;
  return f.people.length;
});

// ---------- report ----------
const MARK = '<!-- tools/namelist.mjs -->';
const target = path.join(root, 'exports', 'croisements', `${path.basename(files[0]).replace(/\.[^.]+$/, '')}.md`);
if (fs.existsSync(target) && !fs.readFileSync(target, 'utf8').startsWith(MARK)) fail(`${target} existe déjà et ne vient pas de cet outil : le renommer.`);
// The list is found text: no HTML or table mark from it may act in the report.
const safe = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/[|[\]]/g, '\\$&').replace(/\s+/g, ' ').trim();
const life = (p) => {
  const get = (types) => (p.events || []).filter((e) => types.includes(e.type)).map((e) => e.date).find(Boolean) || '?';
  return `${get(['birth', 'baptism'])} – ${get(['death', 'burial'])}`;
};
const label = (p) => `${p.id} ${p.given || '?'} ${p.surname || '?'} (${life(p)})`;
const describe = (e) => label(e.p) + [e.how, e.shared > 1 && `${e.shared} prénoms communs`, e.here && 'même commune', e.when ? e.when.birth : 'aucune date'].filter(Boolean).map((t) => `, ${t}`).join('');
const dates = (f) => (f.from ? (f.to && f.to !== f.from ? `${f.from}-${f.to}` : f.from) : 'sans date');
const others = (f) => (f.given.length ? namesakes.get(`${f.key}|${f.given[0]}`) : 0);
const bearers = (f) => seenSurnames.get(f.key);
const LIMIT = 5;
const short = (list) => list.slice(0, LIMIT).join('<br>') + (list.length > LIMIT ? `<br>… et ${list.length - LIMIT} autres` : '');
const table = (list, withHome) => [
  `| Dans la liste | Date | Lieu | ${withHome ? 'Même nom, même commune dans l’arbre' : 'Personne possible'} | Homonymes | Référence |`,
  '|---|---|---|---|---|---|',
  ...list.map((f) => {
    const people = f.people.map((e) => safe(describe(e)));
    const relatives = withHome ? f.atHome.filter((id) => !f.people.some((e) => e.p.id === id)).map((id) => safe(label(persons.get(id)))) : [];
    const link = cell(f.row, 'link');
    const ref = [cell(f.row, 'ref'), cell(f.row, 'file')].filter(Boolean).map(safe).join(', ');
    return `| ${safe(`${cell(f.row, 'name')} ${cell(f.row, 'given')}`)} | ${dates(f)} | ${safe([cell(f.row, 'place'), cell(f.row, 'area')].filter(Boolean).join(', '))} | ${[
      people.length ? short(people.map((x) => `**${x}**`)) : '', relatives.length ? short(relatives) : ''].filter(Boolean).join('<br>')} | ${others(f) || '-'} / ${bearers(f)} | ${/^https?:\/\/[^\s|<>()]+$/.test(link) ? `[${ref || 'notice'}](${link})` : ref} |`;
  }),
];
// Fewest namesakes first, then the most first names in common.
found.person.sort((a, b) => others(a) - others(b) || bearers(a) - bearers(b) || b.people[0].shared - a.people[0].shared);
found.home.sort((a, b) => b.people.length - a.people.length || a.key.localeCompare(b.key));
const used = Object.entries(column).filter(([, i]) => i >= 0).map(([k, i]) => `${k} = « ${safe(header[i])} »`).join(', ');
const summary = [
  `${count.rows} lignes lues, dont ${count.unnamed} sans nom. Colonnes : ${used}${options.year ? `. Année : ${options.year}` : ''}.`,
  `${compared} personnes décédées comparées. Les ${livingIds.size} personnes vivantes sont laissées de côté.`,
  `${count.known} lignes portent un nom de l'arbre (${seenSurnames.size} noms différents sur ${bySurname.size}).`,
  `${found.home.length} lignes : même nom et même commune. ${found.person.length} lignes : même nom, même prénom, dates possibles.`,
  `${count.wrongDates} lignes écartées : même nom et même prénom, mais dates impossibles.`,
];
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, [
  MARK, `# Croisement : ${path.basename(files[0])}`, '',
  '**Des pistes, jamais des preuves.** Un même nom désigne souvent une autre personne. Ouvrir la notice, puis l\'acte ou le dossier.', '',
  ...summary.map((s) => `- ${s}`), '- « Homonymes » : nombre de lignes de la liste avec ce nom et ce premier prénom / avec ce nom. Plus il est grand, plus la piste est faible.', '',
  '## Même nom, même commune', '', ...(found.home.length ? table(found.home, true) : ['Aucune.']), '',
  '## Même nom, même prénom, dates possibles', '', ...(found.person.length ? table(found.person, false) : ['Aucune.']), '',
].join('\n'));
console.log([...summary, `Rapport : ${path.relative(process.cwd(), target) || target}`].join('\n'));
if (!count.known) console.log('ATTENTION : aucun nom commun. Vérifier la colonne du nom avant de conclure.');
