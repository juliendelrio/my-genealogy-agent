// Exports the tree to GEDCOM 5.5.1, without the living: node tools/gedcom.mjs [file.ged]   (default: exports/arbre.ged)
// Only chosen fields are written. Notes, transcriptions, witnesses, stories, links and pictures are left out: they may name living people.
// A living direct ancestor becomes a nameless "Vivant", so that the people above stay linked. Other living people are left out.
// Nothing is written when the full name of a living person is found in the result.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load, namePatterns, presumedLiving, words } from './data.mjs';

const root = process.env.GENEALOGY_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.resolve(process.argv[2] || path.join(root, 'exports', 'arbre.ged'));
if (!/\.ged$/i.test(target)) {
  console.error('Usage : node tools/gedcom.mjs [fichier.ged]');
  process.exit(1);
}

// Never replace a file made by another program.
const PROGRAM = 'my-genealogy-agent';
if (fs.existsSync(target) && !fs.readFileSync(target, 'utf8').includes(`1 SOUR ${PROGRAM}\r\n`)) {
  console.error(`${target} existe déjà et ne vient pas de cet outil : choisir un autre nom.`);
  process.exit(1);
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const TAGS = { birth: 'BIRT', baptism: 'BAPM', death: 'DEAT', burial: 'BURI', residence: 'RESI' };
const LEVELS = { proven: 'prouvé', testimony: 'témoignage', hypothesis: 'hypothèse' };
const ROLES = [['father', 'père'], ['mother', 'mère']];
const KINDS = { record: 'Acte ou document', testimony: 'Témoignage familial', lead: 'Piste, jamais une preuve' };

const data = load();
const persons = new Map(data.persons.map((p) => [p.id, p]));
const sources = new Map(data.sources.map((s) => [s.id, s]));
const places = new Map(data.places.map((p) => [p.id, p]));
const living = presumedLiving(data);
const livingIds = new Set(living.map((p) => p.id));
const dead = (id) => persons.has(id) && !livingIds.has(id);

// ---------- what may be written ----------
const patterns = [...namePatterns(living).values()].flat();
const fullName = (text) => patterns.some((re) => re.test(words(text)));
const firstNames = new Set(living.map((p) => words(String(p.given || '').split(/[\s,]+/).find(Boolean))).filter(Boolean));
// "Jean-Paul" is two words: compare whole names, not word by word.
const firstName = (text) => [...firstNames].some((n) => ` ${words(text)} `.includes(` ${n} `));
// A first name alone is enough to reject a text, unless it is too old to be about the living.
const old = (date) => Number(String(date || '').match(/\d{4}/)?.[0] || 9999) < 1900;
const safe = (text, date) => !fullName(text) && (old(date) || !firstName(text));
// A source used for a living person is theirs, whatever its title says.
const ofLiving = new Set(living.flatMap((p) => [p.nameSources, p.father?.sources, p.mother?.sources, ...(p.events || []).map((e) => e.sources)].flat()).filter(Boolean));
let hidden = 0;

// ---------- GEDCOM lines ----------
const lines = [];
const MAX = 200; // characters by line, well under the limit of 255
function add(level, tag, value = '') {
  let text = String(value).replace(/\s+/g, ' ').trim();
  if (!/^@[^@ ]+@$/.test(text)) text = text.replace(/@/g, '@@');
  const chunks = [];
  while (text.length > MAX) {
    // A cut next to a space would lose it, and a cut inside "@@" would break it.
    let at = MAX;
    while (at > 1 && /[\s@]/.test(text[at - 1] + text[at])) at--;
    chunks.push(text.slice(0, at));
    text = text.slice(at);
  }
  chunks.push(text);
  chunks.forEach((c, i) => lines.push(`${i ? level + 1 : level} ${i ? 'CONC' : tag}${c ? ` ${c}` : ''}`));
}
function gedDate(date) {
  const [, sign, y, m, d] = date.match(/^([~<>]?)(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/);
  return `${{ '~': 'ABT ', '<': 'BEF ', '>': 'AFT ' }[sign] || ''}${d ? `${+d} ` : ''}${m ? `${MONTHS[m - 1]} ` : ''}${y}`;
}
const used = new Set();
// The level goes in a note: GEDCOM has no field that means the same thing.
function proof(level, claim) {
  for (const id of claim.sources || []) {
    used.add(id);
    add(level, 'SOUR', `@${id}@`);
  }
  add(level, 'NOTE', `Niveau : ${LEVELS[claim.level]}${claim.contradictedBy?.length ? ` ; contredit par ${claim.contradictedBy.join(', ')}` : ''}`);
}
function when(level, e) {
  if (e.date) add(level, 'DATE', gedDate(e.date));
  const place = places.get(e.place);
  if (!place) return;
  add(level, 'PLAC', [place.name, place.area].filter(Boolean).join(', '));
  add(level + 1, 'MAP');
  add(level + 2, 'LATI', `${place.lat < 0 ? 'S' : 'N'}${Math.abs(place.lat)}`);
  add(level + 2, 'LONG', `${place.lon < 0 ? 'W' : 'E'}${Math.abs(place.lon)}`);
}

// ---------- who is written ----------
const isRoot = (p) => p.sosa?.includes(1);
// One living root is enough: a second one would only tell how many children there are.
const firstRoot = data.persons.find(isRoot);
const kept = data.persons.filter((p) => dead(p.id) || (p.sosa?.length && (!isRoot(p) || p === firstRoot)));
kept.sort((a, b) => isRoot(b) - isRoot(a)); // programs often take the first person as the root
const xref = new Map(kept.map((p, i) => [p.id, dead(p.id) ? `@${p.id}@` : `@V${i + 1}@`]));

// ---------- families ----------
const families = new Map();
function family(husband, wife) {
  const key = `${husband || ''}|${wife || ''}`;
  if (!families.has(key)) families.set(key, { id: `@F${families.size + 1}@`, husband, wife, children: [], marriages: [] });
  return families.get(key);
}
const childOf = new Map(), spouseIn = new Map(kept.map((p) => [p.id, new Set()]));
for (const p of kept) {
  const [father, mother] = ROLES.map(([role]) => (xref.has(p[role]?.id) ? p[role].id : null));
  if (!father && !mother) continue;
  const f = family(father, mother);
  f.children.push(p.id);
  childOf.set(p.id, f);
}
for (const p of kept) if (dead(p.id)) for (const e of (p.events || []).filter((x) => x.type === 'marriage')) {
  const spouse = e.spouse && persons.get(e.spouse);
  if (spouse && !dead(spouse.id)) { hidden++; continue; } // a marriage of a living person
  const wifeFirst = p.sex === 'F' || (p.sex !== 'M' && spouse?.sex === 'M');
  const f = wifeFirst ? family(spouse?.id, p.id) : family(p.id, spouse?.id);
  // The same marriage is recorded on both spouses. Contradictory versions are all kept.
  if (!f.marriages.some((m) => m.date === e.date && m.place === e.place)) f.marriages.push(e);
}
for (const f of families.values()) for (const id of [f.husband, f.wife]) if (id) spouseIn.get(id).add(f);

// ---------- records ----------
add(0, 'HEAD');
add(1, 'SOUR', PROGRAM);
add(1, 'SUBM', '@U1@');
add(1, 'GEDC');
add(2, 'VERS', '5.5.1');
add(2, 'FORM', 'LINEAGE-LINKED');
add(1, 'CHAR', 'UTF-8');
add(1, 'LANG', 'French');
add(0, '@U1@ SUBM');
add(1, 'NAME', 'Non indiqué');

const nameValue = (p, surname = p.surname) => `${String(p.given || '').replace(/[,/]+/g, ' ')} /${String(surname || '').replace(/\//g, '-')}/`;
const ownNames = new Set(); // names of the dead, who may share the name of someone living
for (const p of kept) {
  add(0, `${xref.get(p.id)} INDI`);
  if (!dead(p.id)) {
    add(1, 'NAME', 'Vivant //');
    add(1, 'RESN', 'confidential');
    if (p.sex) add(1, 'SEX', p.sex);
  } else {
    add(1, 'NAME', nameValue(p));
    ownNames.add(lines.length - 1);
    proof(2, { level: p.nameLevel, sources: p.nameSources, contradictedBy: p.nameContradictedBy });
    if (['M', 'F'].includes(p.sex)) add(1, 'SEX', p.sex);
    for (const n of p.sosa || []) {
      add(1, 'REFN', n);
      add(2, 'TYPE', 'Sosa');
    }
    let died = false;
    for (const e of p.events || []) {
      if (e.type === 'marriage') continue;
      if (e.type === 'death') died = true;
      if (e.type === 'occupation') {
        // Only the trade itself: what follows is often a comment.
        const trade = String(e.text || '').split(/[.(;]|, (?:d'après|selon|comme|dit)/)[0].trim().slice(0, 90);
        if (!trade || !safe(trade, e.date)) { hidden++; continue; }
        add(1, 'OCCU', trade);
      } else if (TAGS[e.type]) add(1, TAGS[e.type], e.date || e.place || !['DEAT', 'BIRT'].includes(TAGS[e.type]) ? '' : 'Y');
      else {
        add(1, 'EVEN');
        add(2, 'TYPE', e.type === 'military' ? 'Armée' : 'Autre');
      }
      when(2, e);
      proof(2, e);
    }
    // Without a death record, many programs would take an ancestor of 1700 for a living person.
    if (!died) add(1, 'DEAT', 'Y');
    const variants = (p.variants || []).filter((v) => safe(v, '1800'));
    if (variants.length) {
      add(1, 'NOTE', `Autres orthographes : ${variants.join(', ')}`);
      ownNames.add(lines.length - 1);
    }
    for (const [role, name] of ROLES) if (p[role] && xref.has(p[role].id)) {
      add(1, 'NOTE', `Filiation (${name}) : ${LEVELS[p[role].level]}${p[role].contradictedBy?.length ? ` ; contredit par ${p[role].contradictedBy.join(', ')}` : ''}`);
      for (const id of p[role].sources || []) {
        used.add(id);
        add(2, 'SOUR', `@${id}@`);
      }
    }
  }
  if (childOf.has(p.id)) add(1, 'FAMC', childOf.get(p.id).id);
  for (const f of spouseIn.get(p.id)) add(1, 'FAMS', f.id);
}

for (const f of families.values()) {
  add(0, `${f.id} FAM`);
  if (f.husband) add(1, 'HUSB', xref.get(f.husband));
  if (f.wife) add(1, 'WIFE', xref.get(f.wife));
  for (const id of f.children) add(1, 'CHIL', xref.get(id));
  for (const e of f.marriages) {
    add(1, 'MARR', e.date || e.place ? '' : 'Y');
    when(2, e);
    proof(2, e);
  }
}

const repositories = new Map();
for (const id of [...used].sort((a, b) => a.slice(1) - b.slice(1))) {
  const s = sources.get(id);
  add(0, `@${id}@ SOUR`);
  const open = s.kind === 'record' && !ofLiving.has(id) && safe(s.title, s.date);
  if (!open) hidden++;
  add(1, 'TITL', open ? s.title : KINDS[s.kind]);
  if (open) ownNames.add(lines.length - 1);
  if (!open || !s.repository || !safe(s.repository)) continue;
  if (!repositories.has(s.repository)) repositories.set(s.repository, `@R${repositories.size + 1}@`);
  add(1, 'REPO', repositories.get(s.repository));
  const reference = [s.callNumber, s.view].filter(Boolean).join(', ');
  if (reference && safe(reference)) add(2, 'CALN', reference);
}
for (const [name, id] of repositories) {
  add(0, `${id} REPO`);
  add(1, 'NAME', name);
}
add(0, 'TRLR');

// ---------- last lock ----------
// Names of the dead were filtered above, or are their own. Any other line must not name a living person.
const leaks = lines.filter((line, i) => !ownNames.has(i) && fullName(line));
if (leaks.length) {
  console.error(`Export annulé : ${leaks.length} ligne(s) nomment une personne vivante :\n- ${leaks.join('\n- ')}`);
  process.exit(1);
}
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, `\uFEFF${lines.join('\r\n')}\r\n`);
const hypotheses = kept.reduce((n, p) => n + (dead(p.id) ? ROLES.filter(([r]) => p[r]?.level === 'hypothesis' && xref.has(p[r].id)).length : 0), 0);
console.log(`${target}
${kept.length} personne(s), dont ${kept.filter((p) => !dead(p.id)).length} « Vivant » sans nom ; ${data.persons.length - kept.length} vivante(s) laissée(s) de côté
${families.size} famille(s), ${used.size} source(s), ${hidden} détail(s) caché(s)
${hypotheses} filiation(s) en hypothèse : le niveau est en note, mais un autre programme les montrera comme les autres
Avant de donner ce fichier : le relire. Les décès récents y sont, et un surnom peut échapper au contrôle.`);
