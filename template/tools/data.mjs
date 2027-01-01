// Family data helper: node tools/data.mjs backup | check | docs | living | registers [text]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = process.env.GENEALOGY_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(root, 'donnees.js');
const LEVELS = { proven: 'prouvé', testimony: 'témoignage', hypothesis: 'hypothèse' };
const KINDS = { record: 'Acte ou document', testimony: 'Témoignage', lead: 'Piste (jamais une preuve)' };
const TYPES = {
  birth: 'Naissance', baptism: 'Baptême', marriage: 'Mariage', death: 'Décès', burial: 'Inhumation',
  occupation: 'Métier', residence: 'Domicile', military: 'Armée', other: 'Autre',
};
const DATE = /^[~<>]?\d{4}(-\d{2}(-\d{2})?)?$/;

// Lower case without accents, to compare texts.
const plain = (value) => String(value || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function load() {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(dataFile, 'utf8'), context);
  return context.window.FAMILY;
}

function backup() {
  const now = new Date();
  const local = new Date(now - now.getTimezoneOffset() * 60000).toISOString();
  const stamp = local.slice(0, 23).replace('T', '_').replace(/[:.]/g, '-');
  const target = path.join(root, 'sauvegardes', `${stamp} donnees.js`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(dataFile, target, fs.constants.COPYFILE_EXCL);
  console.log(`Sauvegarde : ${target}`);
}

function check(data) {
  const errors = [];
  const persons = new Map(), sources = new Map(), places = new Map(), bySosa = new Map();
  const index = (list, map, label) => list.forEach((x) => {
    if (map.has(x.id)) errors.push(`${label} ${x.id} : identifiant en double`);
    map.set(x.id, x);
  });
  index(data.persons, persons, 'Personne');
  index(data.sources, sources, 'Source');
  index(data.places, places, 'Lieu');

  // Every claim needs a level and sources strong enough for that level.
  const claim = (where, level, ids) => {
    if (!LEVELS[level]) errors.push(`${where} : niveau de fiabilité absent ou inconnu`);
    if (!ids?.length) errors.push(`${where} : aucune source`);
    const found = (ids || []).map((id) => sources.get(id) || (errors.push(`${where} : source ${id} inconnue`), null)).filter(Boolean);
    if (level === 'proven' && !found.some((s) => s.kind === 'record')) errors.push(`${where} : « prouvé » sans acte`);
    if (level === 'testimony' && !found.some((s) => s.kind !== 'lead')) errors.push(`${where} : « témoignage » appuyé sur une simple piste`);
  };

  for (const p of data.persons) {
    const who = `${p.id} ${p.surname} ${p.given}`;
    claim(`${who}, nom`, p.nameLevel, p.nameSources);
    for (const n of p.sosa || []) {
      // Siblings may share Sosa 1, as long as they have the same parents.
      if (n === 1 && bySosa.has(1)) {
        const first = bySosa.get(1);
        if (first.father?.id !== p.father?.id || first.mother?.id !== p.mother?.id) errors.push(`Sosa 1 : ${first.id} et ${p.id} n'ont pas les mêmes parents`);
        continue;
      }
      if (bySosa.has(n)) errors.push(`Sosa ${n} attribué à ${bySosa.get(n).id} et ${p.id}`);
      bySosa.set(n, p);
    }
    for (const e of p.events || []) {
      const where = `${who}, ${TYPES[e.type] || e.type}`;
      if (!TYPES[e.type]) errors.push(`${where} : type inconnu`);
      if (e.date && !DATE.test(e.date)) errors.push(`${where} : date « ${e.date} » mal formée`);
      if (e.place && !places.has(e.place)) errors.push(`${where} : lieu ${e.place} inconnu`);
      if (e.spouse && !persons.has(e.spouse)) errors.push(`${where} : conjoint ${e.spouse} inconnu`);
      for (const x of e.people || []) if (x.id && !persons.has(x.id)) errors.push(`${where} : personne ${x.id} inconnue`);
      claim(where, e.level, e.sources);
    }
    for (const role of ['father', 'mother']) {
      const link = p[role];
      if (!link) continue;
      claim(`${who}, filiation (${role === 'father' ? 'père' : 'mère'})`, link.level, link.sources);
      if (!persons.has(link.id)) errors.push(`${who} : parent ${link.id} inconnu`);
    }
  }
  for (const [n, p] of bySosa) {
    if (n === 1) continue;
    const child = bySosa.get(Math.floor(n / 2));
    const link = child?.[n % 2 ? 'mother' : 'father'];
    if (link?.id !== p.id) errors.push(`Sosa ${n} (${p.id}) : filiation absente ou différente chez le Sosa ${Math.floor(n / 2)}`);
  }
  for (const [n, p] of bySosa) for (const [role, m] of [['father', 2 * n], ['mother', 2 * n + 1]]) {
    if (p[role] && bySosa.get(m)?.id !== p[role].id) errors.push(`${p[role].id} devrait porter le Sosa ${m}`);
  }
  for (const s of data.sources) {
    if (!KINDS[s.kind]) errors.push(`${s.id} : nature inconnue`);
    if (s.kind === 'record' && !s.repository) errors.push(`${s.id} : lieu de conservation manquant`);
    if (s.kind === 'record' && !(s.callNumber || s.view || s.url || s.file)) errors.push(`${s.id} : ni cote, ni vue, ni lien, ni fichier`);
    if (s.kind === 'testimony' && !(s.who && s.date)) errors.push(`${s.id} : témoignage sans auteur ou sans date`);
    if (s.file && !fs.existsSync(path.join(root, s.file))) errors.push(`${s.id} : fichier introuvable (${s.file})`);
  }
  for (const pl of data.places) {
    if (!Number.isFinite(pl.lat) || !Number.isFinite(pl.lon)) errors.push(`Lieu ${pl.id} : coordonnées manquantes`);
  }
  (data.story || []).forEach((c) => c.paragraphs.forEach((p, i) => {
    const where = `Récit « ${c.title} », paragraphe ${i + 1}`;
    claim(where, p.level, [...p.text.matchAll(/\[(S\d+)\]/g)].map((m) => m[1]));
  }));
  const THEMES = ['war', 'name', 'origin', 'family', 'life', 'press'];
  (data.highlights || []).forEach((h) => {
    const where = `Destin « ${h.title} »`;
    if (!THEMES.includes(h.theme)) errors.push(`${where} : thème inconnu`);
    if (h.date && !DATE.test(h.date)) errors.push(`${where} : date « ${h.date} » mal formée`);
    if (!h.persons?.length) errors.push(`${where} : aucune personne`);
    for (const id of h.persons || []) {
      if (!persons.has(id)) errors.push(`${where} : personne ${id} inconnue`);
      else if (persons.get(id).living) errors.push(`${where} : ${id} est une personne vivante`);
    }
    if (h.image && !/\.(jpe?g|png|gif|webp)$/i.test(sources.get(h.image)?.file || '')) errors.push(`${where} : la source ${h.image} n'a pas d'image`);
    claim(where, h.level, [...h.text.matchAll(/\[(S\d+)\]/g)].map((x) => x[1]));
  });
  return errors;
}

// Turns a date into the span of years it may cover: "~" allows 3 years either way, "<" and ">" are open-ended.
function span(date) {
  const [, sign, y, m, d] = date.match(/^([~<>]?)(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/);
  const start = +y + (m ? (m - 1) / 12 : 0) + (d ? (d - 1) / 365 : 0);
  const end = start + (d ? 1 / 365 : m ? 1 / 12 : 1);
  if (sign === '<') return [-Infinity, end];
  if (sign === '>') return [start, Infinity];
  return sign === '~' ? [start - 3, end + 3] : [start, end];
}

// Finds what is impossible or very unlikely. Contradictory versions are merged into one span,
// so only what is wrong in every version is reported. Warnings only: a record can be surprising and true.
function plausibility(data) {
  const warnings = [];
  const persons = new Map(data.persons.map((p) => [p.id, p]));
  const merged = (p, types) => {
    const spans = (p.events || []).filter((e) => types.includes(e.type) && e.date).map((e) => span(e.date));
    return spans.length ? [Math.min(...spans.map((s) => s[0])), Math.max(...spans.map((s) => s[1]))] : [-Infinity, Infinity];
  };
  const life = (p) => {
    const birth = merged(p, ['birth']);
    const dated = (type) => (p.events || []).some((e) => e.type === type && e.date);
    // Parish registers often give the baptism and the burial only.
    return { birth: birth[1] === Infinity ? merged(p, ['baptism']) : birth, death: merged(p, [dated('death') ? 'death' : 'burial']) };
  };
  // Shortest and longest possible time from a to b.
  const gap = (a, b) => [b[0] - a[1], b[1] - a[0]];

  for (const p of data.persons) {
    const who = `${p.id} ${p.surname} ${p.given}`;
    const { birth, death } = life(p);
    const [shortest, longest] = gap(birth, death);
    if (longest < 0) warnings.push(`${who} : mort avant sa naissance`);
    if (shortest > 105) warnings.push(`${who} : plus de 105 ans à son décès`);
    for (const e of p.events || []) {
      const spouse = e.type === 'marriage' && persons.get(e.spouse);
      if (spouse && !(spouse.events || []).some((x) => x.type === 'marriage' && x.spouse === p.id)) {
        warnings.push(`${who}, ${TYPES.marriage} ${e.date || 'sans date'} : pas de mariage réciproque chez ${spouse.id} ${spouse.surname} ${spouse.given}`);
      }
      if (!e.date || ['birth', 'baptism', 'death', 'burial'].includes(e.type)) continue;
      const when = span(e.date), age = gap(birth, when), label = `${who}, ${TYPES[e.type]} ${e.date}`;
      if (age[1] < 0) warnings.push(`${label} : avant sa naissance`);
      else if (e.type === 'marriage' && age[1] < 15) warnings.push(`${label} : marié avant 15 ans`);
      if (e.type === 'marriage' && age[0] > 75) warnings.push(`${label} : marié après 75 ans`);
      if (gap(death, when)[0] > 0) warnings.push(`${label} : après son décès`);
    }
    for (const [role, name, young, old, late] of [['father', 'père', 15, 75, 0.85], ['mother', 'mère', 14, 50, 0]]) {
      const parent = persons.get(p[role]?.id);
      if (!parent) continue;
      const other = life(parent), age = gap(other.birth, birth), label = `${who} : ${name} ${parent.id} ${parent.surname} ${parent.given}`;
      if (age[1] < young) warnings.push(`${label} trop jeune (moins de ${young} ans)`);
      if (age[0] > old) warnings.push(`${label} trop âgé(e) (plus de ${old} ans)`);
      if (gap(other.death, birth)[0] > late) warnings.push(`${label} mort(e) avant la naissance`);
    }
  }

  for (const p of presumedLiving(data)) if (p.living !== true) {
    warnings.push(`${p.id} ${p.surname} ${p.given} : peut-être encore en vie (ni décès établi, ni naissance il y a plus de ${LIVING_SPAN} ans). Mettre living: true, ou noter le décès`);
  }

  // Same name and compatible birth dates: maybe one person entered twice. Undated births are skipped, to avoid noise.
  // A baptism may follow the birth by up to 3 months: longer would start to catch the next child of the same name.
  const BAPTISM_DELAY = 0.25;
  const namesakes = new Map();
  for (const p of data.persons) {
    const { birth } = life(p);
    if (!p.surname || !p.given || !birth.every(Number.isFinite)) continue;
    const key = plain(`${p.surname}|${p.given}`);
    const others = namesakes.get(key) || [];
    const baptism = merged(p, ['birth'])[1] === Infinity;
    for (const o of others) {
      const end = (x, y) => x.birth[1] + (!x.baptism && y.baptism ? BAPTISM_DELAY : 0);
      const me = { birth, baptism };
      if (birth[0] < end(o, me) && o.birth[0] < end(me, o)) warnings.push(`${o.id} et ${p.id} ${p.surname} ${p.given} : même nom et naissance compatible, doublon possible`);
    }
    namesakes.set(key, [...others, { id: p.id, birth, baptism }]);
  }
  return warnings;
}

// A person counts as living unless a death is established, or the birth is more than 110 years old in every version.
// A hypothetical date cannot make someone dead: it only counts when it is later than an established birth.
// An unknown birth is bounded by the person's own events, the children (12 years older) and the parents (100 years at most).
const LIVING_SPAN = 110;
function presumedLiving(data, year = new Date().getFullYear()) {
  const isBirth = (e) => ['birth', 'baptism'].includes(e.type);
  const established = (e) => e.date && e.level !== 'hypothesis';
  const latest = new Map(data.persons.map((p) => {
    const events = p.events || [];
    const births = events.some((e) => isBirth(e) && established(e)) ? events.filter((e) => isBirth(e) && e.date).map((e) => span(e.date)[1]) : [];
    const others = events.filter((e) => !isBirth(e) && established(e)).map((e) => span(e.date)[1]);
    return [p.id, Math.min(births.length ? Math.max(...births) : Infinity, ...others)];
  }));
  // ">1740" says nothing about the latest year, so only closed dates count as a known birth.
  const ownBirth = new Set(data.persons.filter((p) => (p.events || []).some((e) => isBirth(e) && established(e) && !e.date.startsWith('>'))).map((p) => p.id));
  for (let changed = true; changed;) {
    changed = false;
    const lower = (id, value) => {
      if (ownBirth.has(id) || !latest.has(id) || !(value < latest.get(id))) return;
      latest.set(id, value);
      changed = true;
    };
    for (const p of data.persons) for (const role of ['father', 'mother']) {
      const id = p[role]?.id;
      if (!latest.has(id)) continue;
      lower(id, latest.get(p.id) - 12);
      lower(p.id, latest.get(id) + 100);
    }
  }
  const dead = (p) => (p.events || []).some((e) => ['death', 'burial'].includes(e.type) && e.level !== 'hypothesis');
  return data.persons.filter((p) => p.living === true || (!dead(p) && !(year - latest.get(p.id) > LIVING_SPAN)));
}

// Lists what to look at before sharing anything: who counts as living, and which other records name them.
// It finds the first given name next to the surname or a variant, and links by id. Nicknames, pictures and names alone are not seen.
function living(data) {
  const people = presumedLiving(data);
  const ids = new Set(people.map((p) => p.id));
  const label = (p) => `${p.id} ${p.surname} ${p.given}`;
  const unmarked = people.filter((p) => p.living !== true);
  console.log(`${people.length} personne(s) à traiter comme vivante(s), dont ${unmarked.length} non marquée(s)`);
  for (const p of unmarked) console.log(`- ${label(p)}`);
  // "|" stops a name at the end of a sentence or field, and at "et": "Jean et Paul" is not Jean PAUL.
  const words = (value) => plain(value).replace(/[".;:()[\]]|\bet\b/g, ' | ').replace(/[^\p{L}\p{N}|]+/gu, ' ').trim();
  // "MODÈLE (dit EXEMPLE)" gives two names to look for.
  const parts = (value) => words(value).split(/\||\b(?:dite?|alias)\b/).map((s) => s.trim()).filter(Boolean);
  const patterns = new Map(people.map((p) => {
    const [given] = parts(String(p.given || '').split(/[\s,]+/).find(Boolean));
    const names = given ? [p.surname, ...(p.variants || [])].flatMap(parts) : [];
    return [p.id, names.map((n) => new RegExp(`(^| )(${given} ([^| ]+ ){0,3}${n}|${n} ([^| ]+ ){0,3}${given})( |$)`))];
  }));
  const named = (item) => {
    const raw = JSON.stringify(item), text = words(raw.replace(/\\[nrt]/g, ' '));
    return people.filter((p) => raw.includes(`"${p.id}"`) || patterns.get(p.id).some((re) => re.test(text))).map((p) => p.id);
  };
  const report = (title, list, name) => {
    const hits = list.map((x) => [name(x), named(x)]).filter(([, found]) => found.length);
    console.log(`\n${title} : ${hits.length}`);
    for (const [what, found] of hits) console.log(`- ${what} : ${found.join(', ')}`);
  };
  report('Fiches de personnes décédées qui en nomment une', data.persons.filter((p) => !ids.has(p.id)), label);
  report('Sources qui en nomment une', data.sources, (s) => s.id);
  report('Récits et destins qui en nomment une', [...(data.story || []), ...(data.highlights || [])], (x) => x.title);
  const incomplete = people.filter((p) => !patterns.get(p.id).length);
  if (incomplete.length) console.log(`\nSans nom complet, cherchée(s) par identifiant seulement : ${incomplete.map((p) => p.id).join(', ')}`);
  console.log('\nNon vus : surnoms, prénoms seuls, images. Une liste vide ne remplace pas une relecture.');
}

const cell = (s) => String(s || '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');
const HEADER = '<!-- Fichier produit par « node tools/data.mjs docs » à partir de donnees.js. Ne pas modifier à la main. -->\n\n';

function docs(data) {
  fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
  const places = new Map(data.places.map((p) => [p.id, p]));
  const facts = (p, types) => (p.events || []).filter((e) => types.includes(e.type))
    .map((e) => `${[e.type === 'occupation' && e.text?.replace(/\.$/, ''), e.date, places.get(e.place)?.name].filter(Boolean).join(', ') || e.text || '?'} (${LEVELS[e.level]}, ${e.sources.join(', ')})`)
    .join(' / ');
  const rows = data.persons.flatMap((p) => (p.sosa || []).map((n) => [n, p])).sort((a, b) => a[0] - b[0]);
  const childLink = (n) => data.persons.find((c) => c.sosa?.includes(Math.floor(n / 2)))?.[n % 2 ? 'mother' : 'father'];
  // A line is worth its weakest link: first hypothetical filiation met going up to n, n excluded.
  const weakLink = (n) => {
    for (let g = Math.floor(Math.log2(n)) - 1; g > 0; g--) if (childLink(n >> g)?.level === 'hypothesis') return n >> g;
    return 0;
  };
  const weak = new Map(rows.map(([n]) => [n, weakLink(n)]));
  const uncertain = [...weak.values()].filter(Boolean).length;

  const roots = data.persons.filter((p) => p.sosa?.includes(1)).map((p) => p.given.split(/[\s,]+/)[0]).join(' et ') || 'point de départ';
  let out = `${HEADER}# Ancêtres\n\nNumérotation Sosa : ${roots} = 1, le père de N = 2N, la mère de N = 2N+1.\nLe nombre entre crochets est la génération.\n`;
  if (uncertain) out += `« Lignée incertaine depuis N » : la filiation de N est une hypothèse, donc tout ce qui est au-dessus l'est aussi, même avec des actes sûrs (${uncertain} lignes).\n`;
  out += '\n';
  out += '| Sosa | Nom | Naissance / baptême | Mariage | Décès / inhumation | Métiers | Lien avec l\'enfant |\n|---|---|---|---|---|---|---|\n';
  for (const [n, p] of rows) {
    const link = n > 1 && childLink(n);
    const name = `**${p.surname || '[nom de naissance inconnu]'}** ${p.given}${p.variants?.length ? ` (var. ${p.variants.join(', ')})` : ''} (${LEVELS[p.nameLevel]}, ${p.nameSources.join(', ')})`;
    out += `| ${n} [${Math.floor(Math.log2(n)) + 1}] | ${[
      name, facts(p, ['birth', 'baptism']), facts(p, ['marriage']), facts(p, ['death', 'burial']), facts(p, ['occupation']),
      link ? `${LEVELS[link.level]}, ${link.sources.join(', ')}${weak.get(n) ? ` ; lignée incertaine depuis ${weak.get(n)}` : ''}` : '',
    ].map(cell).join(' | ')} |\n`;
  }
  const others = data.persons.filter((p) => !p.sosa?.length);
  if (others.length) {
    out += '\n## Autres parents (sans numéro Sosa)\n\n';
    for (const p of others) out += `- ${p.id} : **${p.surname || '[nom de naissance inconnu]'}** ${p.given}${p.notes ? `, ${cell(p.notes)}` : ''}\n`;
  }
  fs.writeFileSync(path.join(root, 'docs', 'ancetres.md'), out);

  out = `${HEADER}# Sources\n\n`;
  for (const s of data.sources) {
    out += `## ${s.id}. ${s.title}\n\n- Nature : ${KINDS[s.kind]}\n`;
    for (const [label, value] of [['Date', s.date], ['Qui', s.who], ['Conservation', s.repository], ['Cote', s.callNumber],
      ['Vue', s.view], ['Lien', s.url], ['Fichier', s.file], ['Remarques', s.notes]]) if (value) out += `- ${label} : ${value}\n`;
    if (s.transcription) out += `\nTranscription :\n\n${s.transcription.split('\n').map((l) => `> ${l}`).join('\n')}\n`;
    out += '\n';
  }
  fs.writeFileSync(path.join(root, 'docs', 'sources.md'), out);
  console.log('docs/ancetres.md et docs/sources.md mis à jour');
}

// Lists the registers already used, with their link, so that a known one is never searched again.
function registers(data, text = '') {
  const rows = new Map();
  for (const s of data.sources) {
    if (s.kind !== 'record' || !s.url || !s.callNumber) continue;
    if (!plain([s.repository, s.callNumber, s.title, s.url].join(' ')).includes(plain(text))) continue;
    const key = `${s.callNumber}\n  ${s.url}`;
    rows.set(key, [...(rows.get(key) || []), `${s.id}${s.view ? ` (${s.view})` : ''}`]);
  }
  for (const key of [...rows.keys()].sort()) console.log(`${key}\n  ${rows.get(key).join(', ')}`);
  console.log(`${rows.size} registre(s)`);
}

const command = process.argv[2];
if (command === 'backup') backup();
else if (command === 'registers') registers(load(), process.argv.slice(3).join(' '));
else if (command === 'living') living(load());
else if (command === 'check' || command === 'docs') {
  const data = load();
  const errors = check(data);
  if (errors.length) {
    console.error(`${errors.length} problème(s) :\n- ${errors.join('\n- ')}`);
    process.exit(1);
  }
  if (command === 'docs') docs(data);
  else {
    console.log(`Données cohérentes : ${data.persons.length} personne(s), ${data.sources.length} source(s)`);
    const warnings = plausibility(data);
    if (warnings.length) console.log(`${warnings.length} point(s) à vérifier (vraisemblance) :\n- ${warnings.join('\n- ')}`);
  }
} else {
  console.error('Usage : node tools/data.mjs backup | check | docs | living | registers [texte]');
  process.exit(1);
}
