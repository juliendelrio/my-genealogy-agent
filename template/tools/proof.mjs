// Ranks the filiations to prove first: which record would make the most ancestors proven, link by link?
//   node tools/proof.mjs [number of steps, 10 by default]
// An ancestor counts as proven only when every filiation down to Sosa 1 is "proven". One testimony low in the tree
// leaves everything above it unproven, even with good records: a recent birth record is often worth more than an old one.
// Read only: nothing is written and nothing is sent. The answer names living people, so keep it private.
import { load, presumedLiving } from './data.mjs';

const wanted = process.argv[2] ?? '10';
if (!/^[1-9]\d*$/.test(wanted) || process.argv.length > 3) {
  console.error('Usage : node tools/proof.mjs [nombre d\'étapes, 10 par défaut]');
  process.exit(1);
}

const data = load();
const places = new Map(data.places.map((p) => [p.id, p.name]));
const holders = new Map(); // Sosa number -> persons: brothers and sisters can share number 1
for (const p of data.persons) for (const n of p.sosa || []) holders.set(n, [...(holders.get(n) || []), p]);
const numbers = [...holders.keys()].filter((n) => n > 1).sort((a, b) => a - b);
if (!numbers.length) {
  console.log('Aucun ancêtre numéroté au-dessus de Sosa 1.');
  process.exit(0);
}

const up = (n) => Math.floor(n / 2); // not ">> 1": Sosa numbers pass 2^31 at the 32nd generation
const linkOf = (child, n) => child[n % 2 ? 'mother' : 'father'];
// The same person can hold several numbers, so a child is known by its id: one record settles all its places.
const openLinks = new Map(); // Sosa number -> ids of the children whose filiation is still to prove, lowest first
for (const n of numbers) {
  const open = new Set(openLinks.get(up(n)));
  const children = holders.get(up(n)) || [];
  if (!children.length) open.add(`?${up(n)}`); // nobody recorded at this place: the line is cut
  for (const c of children) if (linkOf(c, n)?.level !== 'proven') open.add(c.id);
  openLinks.set(n, open);
}

const settled = new Set();
const waiting = (n) => [...openLinks.get(n)].filter((key) => !settled.has(key));
const provenNow = () => numbers.filter((n) => !waiting(n).length).length;
const start = provenNow();

// A record may open nothing until the next one up the line is found too. So each step is a chain of records,
// lowest first, and the chain that proves the most ancestors per record wins.
const steps = [];
while (steps.length < +wanted) {
  const groups = new Map();
  for (const n of numbers) {
    const keys = waiting(n);
    if (!keys.length || keys.some((key) => key.startsWith('?'))) continue;
    const id = [...keys].sort().join(' ');
    if (!groups.has(id)) groups.set(id, { keys, size: 0 });
    groups.get(id).size++;
  }
  let best = null;
  for (const { keys } of groups.values()) {
    let gain = 0;
    for (const other of groups.values()) if (other.keys.length <= keys.length && other.keys.every((key) => keys.includes(key))) gain += other.size;
    const better = !best || gain / keys.length > best.gain / best.keys.length
      || (gain / keys.length === best.gain / best.keys.length && keys.length < best.keys.length);
    if (better) best = { keys, gain };
  }
  if (!best) break;
  for (const key of best.keys) settled.add(key);
  steps.push({ ...best, total: provenNow() });
}

const LEVELS = { testimony: 'témoignage', hypothesis: 'hypothèse' };
const persons = new Map(data.persons.map((p) => [p.id, p]));
const livingIds = new Set(presumedLiving(data).map((p) => p.id));
const nameOf = (p) => `${p.given || '[prénom inconnu]'} ${p.surname || '[nom inconnu]'}`;
const describe = (id) => {
  const p = persons.get(id);
  const missing = ['father', 'mother'].filter((side) => p[side] && p[side].level !== 'proven')
    .map((side) => `${side === 'father' ? 'père' : 'mère'} : ${persons.has(p[side].id) ? nameOf(persons.get(p[side].id)) : p[side].id} (${LEVELS[p[side].level] || 'niveau absent'})`);
  const birth = (p.events || []).find((e) => ['birth', 'baptism'].includes(e.type) && (e.date || e.place));
  const where = [birth?.date, places.get(birth?.place)].filter(Boolean).join(', ') || 'date et lieu inconnus';
  const sosa = Math.min(...p.sosa);
  return `${nameOf(p)} (${p.id}, Sosa ${sosa}), naissance : ${where}${livingIds.has(p.id) ? ', personne à traiter comme vivante' : ''}\n     À prouver : ${missing.join(' ; ') || 'filiation non enregistrée'}`;
};

const share = (n) => `${n} sur ${numbers.length}`;
console.log(`Ancêtres prouvés maillon par maillon : ${share(start)} (places Sosa ; un même ancêtre peut en occuper plusieurs).`);
const cut = numbers.filter((n) => waiting(n).some((key) => key.startsWith('?'))).length;
if (cut) console.log(`${cut} place(s) sans lien avec Sosa 1 : un numéro manque plus bas dans la lignée.`);
if (!steps.length) console.log('Aucune autre filiation à prouver parmi les ancêtres connus.');
else {
  console.log('\nActes à chercher d\'abord, dans cet ordre : naissance ou mariage de chaque personne, s\'il nomme ses deux parents.\n');
  steps.forEach((s, i) => {
    const together = s.keys.length > 1 ? ` avec ces ${s.keys.length} actes, du plus récent au plus ancien` : '';
    const people = s.keys.map(describe);
    console.log(`${String(i + 1).padStart(3)}. +${s.gain}${together}, soit ${share(s.total)}\n${people.map((line) => `   - ${line}`).join('\n')}`);
  });
  console.log('\nLe gain suppose que l\'acte confirme les parents. S\'il les dément, toute la lignée au-dessus est à revoir : raison de plus de commencer par là.');
}
