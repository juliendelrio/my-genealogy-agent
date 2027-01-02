// Runs the template tools on the fictional family, in a temporary folder: node --test tests/tools.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const template = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'template');

function project(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'genealogy-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const data = path.join(root, 'donnees.js');
  fs.copyFileSync(path.join(template, 'donnees.exemple.js'), data);
  const run = (tool, ...args) => spawnSync(process.execPath, [path.join(template, 'tools', tool), ...args], {
    encoding: 'utf8', env: { ...process.env, GENEALOGY_ROOT: root, TMPDIR: root, TEMP: root, TMP: root },
  });
  const edit = (body) => {
    const file = path.join(root, 'edit.mjs');
    fs.writeFileSync(file, `export default ({ F, P, S, addPerson, event }) => { ${body} };\n`);
    return run('apply.mjs', file);
  };
  return { root, data, run, edit };
}

test('the fictional family is valid and its documents are generated', (t) => {
  const { root, run } = project(t);
  assert.equal(run('data.mjs', 'check').status, 0);
  assert.equal(run('data.mjs', 'docs').status, 0);
  assert.match(fs.readFileSync(path.join(root, 'docs', 'ancetres.md'), 'utf8'), /MODÈLE/);
  assert.match(run('data.mjs', 'registers', 'fictif').stdout, /1 registre/);
});

test('data in another format is refused, data without a number is still read', (t) => {
  const { data, run } = project(t);
  const sample = fs.readFileSync(data, 'utf8');
  assert.doesNotMatch(run('data.mjs', 'check').stdout, /Numéro de format/);
  fs.writeFileSync(data, sample.replace('  "format": 1,\n', ''));
  const old = run('data.mjs', 'check');
  assert.equal(old.status, 0);
  assert.match(old.stdout, /Numéro de format absent/);
  fs.writeFileSync(data, sample.replace('"format": 1', '"format": 2'));
  const other = run('data.mjs', 'check');
  assert.equal(other.status, 1);
  assert.match(other.stderr, /Format des données 2/);
});

test('ancestors above a hypothetical filiation are marked as uncertain', (t) => {
  const { root, run, edit } = project(t);
  const result = edit(`const add = (sosa, given, sex) => addPerson({ sosa: [sosa], surname: 'FICTIF', given, sex, nameSources: ['S1'] });
    const link = (id) => ({ id, level: 'proven', sources: ['S1'] });
    P('I2').father = link(add(4, 'Zéphyr', 'M'));
    const father = add(6, 'Yves', 'M');
    P('I3').father = link(father);
    P(father).father = link(add(12, 'Xavier', 'M'));`);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(run('data.mjs', 'docs').status, 0);
  const text = fs.readFileSync(path.join(root, 'docs', 'ancetres.md'), 'utf8');
  const row = (name) => text.split('\n').find((line) => line.startsWith('|') && line.includes(name));
  for (const name of ['Yves', 'Xavier']) assert.match(row(name), /lignée incertaine depuis 3(?!\d)/);
  // The hypothetical link itself and the other branch are not marked.
  for (const name of ['Anne', 'Zéphyr', 'Paul']) assert.doesNotMatch(row(name), /lignée incertaine/);
  assert.match(text, /\(2 lignes\)/);
});

test('a valid edit is saved after a backup', (t) => {
  const { root, data, edit } = project(t);
  const result = edit("event('I1', { type: 'occupation', text: 'Horloger.', level: 'testimony', sources: ['S2'] });");
  assert.equal(result.status, 0, result.stderr);
  assert.match(fs.readFileSync(data, 'utf8'), /Horloger/);
  assert.equal(fs.readdirSync(path.join(root, 'sauvegardes')).length, 1);
});

test('a proven claim without a record is refused and the data restored', (t) => {
  const { data, edit } = project(t);
  const before = fs.readFileSync(data, 'utf8');
  const result = edit("event('I1', { type: 'occupation', text: 'Horloger.', sources: ['S2'] });");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /sans acte/);
  assert.equal(fs.readFileSync(data, 'utf8'), before);
});

test('an implausible date is a warning, not an error', (t) => {
  const { edit } = project(t);
  const result = edit("event('I1', { type: 'death', date: '1840', sources: ['S1'] });");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /mort avant sa naissance/);
});

test('a burial is used when there is no death date', (t) => {
  const { edit } = project(t);
  const result = edit("event('I1', { type: 'burial', date: '1840', sources: ['S1'] });");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /mort avant sa naissance/);
});

test('a marriage missing on one side is a warning', (t) => {
  const { run, edit } = project(t);
  assert.doesNotMatch(run('data.mjs', 'check').stdout, /réciproque/);
  const result = edit("P('I3').events = [];");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /I2 MODÈLE Paul, Mariage ~1848 : pas de mariage réciproque chez I3/);
});

test('an undated marriage missing on one side is a warning too', (t) => {
  const { edit } = project(t);
  const result = edit("P('I3').events = []; delete P('I2').events[0].date;");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /I2 MODÈLE Paul, Mariage sans date : pas de mariage réciproque chez I3/);
});

test('a birth and a baptism a few days apart may be the same person', (t) => {
  for (const [date, expected] of [['1850-03-13', true], ['1850-03-20', true], ['1850-03-01', false], ['1850-12-20', false]]) {
    const { edit } = project(t);
    const result = edit(`const id = addPerson({ surname: 'MODÈLE', given: 'Jean', sex: 'M', nameSources: ['S1'] });
      event(id, { type: 'baptism', date: '${date}', sources: ['S1'] });`);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(/doublon possible/.test(result.stdout), expected, date);
  }
});

test('the baptism delay applies whichever person comes first', (t) => {
  const { edit } = project(t);
  const result = edit(`P('I1').events[0].type = 'baptism';
    const id = addPerson({ surname: 'MODÈLE', given: 'Jean', sex: 'M', nameSources: ['S1'] });
    event(id, { type: 'birth', date: '1850-03-02', sources: ['S1'] });`);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /doublon possible/);
});

test('a possible duplicate is a warning, a namesake born later is not', (t) => {
  const { edit } = project(t);
  const add = (date) => edit(`const id = addPerson({ surname: 'Modele', given: 'Jean', sex: 'M', nameSources: ['S1'] });
    event(id, { type: 'baptism', date: '${date}', sources: ['S1'] });`);
  assert.doesNotMatch(add('1853-05-02').stdout, /doublon/);
  assert.match(add('~1851').stdout, /I1 et I5 Modele Jean : même nom et naissance compatible/);
});

test('nobody counts as living in the fictional family', (t) => {
  const { run } = project(t);
  const result = run('data.mjs', 'living');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /^0 personne/);
  assert.doesNotMatch(run('data.mjs', 'check').stdout, /encore en vie/);
});

test('a person counts as living unless the death or an old birth is established', (t) => {
  const year = new Date().getFullYear();
  const birth = (date, level = 'proven') => `event(id, { type: 'birth', date: '${date}', level: '${level}', sources: ['S1'] });`;
  const death = (level) => `event(id, { type: 'death', date: '${year - 5}', level: '${level}', sources: ['S1'] });`;
  for (const [name, body, expected] of [
    ['no date', '', true],
    ['recent birth', birth(year - 60), true],
    ['109 years', birth(year - 109), true],
    ['old birth', birth(year - 112), false],
    ['old birth, only a hypothesis', birth(year - 150, 'hypothesis'), true],
    ['two versions of the birth', birth(year - 150) + birth(year - 60, 'hypothesis'), true],
    ['established death', birth(year - 60) + death('proven'), false],
    ['hypothetical death', birth(year - 60) + death('hypothesis'), true],
    ['undated parent of someone born in 1850', "P('I1').father.id = id; P(id).sosa = [2]; P('I2').sosa = [];", false],
    ['undated child of someone born by 1848', "P(id).father = { id: 'I2', level: 'proven', sources: ['S1'] };", true],
    ['undated child of someone born in 1750', `P(id).father = { id: addPerson({ surname: 'ANCIEN', given: 'Luc', sex: 'M', nameSources: ['S1'] }), level: 'proven', sources: ['S1'] }; event(P(id).father.id, { type: 'birth', date: '1750', sources: ['S1'] });`, false],
  ]) {
    const { run, edit } = project(t);
    const result = edit(`const id = addPerson({ surname: 'FICTIF', given: 'Yves', sex: 'M', nameSources: ['S1'] }); ${body}`);
    assert.equal(result.status, 0, `${name}: ${result.stderr}`);
    assert.equal(/FICTIF Yves : peut-être encore en vie/.test(result.stdout), expected, name);
    assert.equal(/FICTIF Yves/.test(run('data.mjs', 'living').stdout), expected, name);
  }
});

test('records that name a living person are listed', (t) => {
  for (const [text, expected] of [
    ['Vu avec Zoé FICTIVE.', true], ['FICTIVE, Zoé', true], ['Zoe Anne Fictive', true],
    ['Déclaré par Zoé VARIANTE', true], ['Déclaré par Zoé AUTRENOM', true], ['Témoin :\nZoé FICTIVE\nvoisine', true], ['Témoin Zoé\nFICTIVE', true],
    ['Zoé et Paul FICTIVE', false], ['Zoé EXEMPLE. FICTIVE', false], ['Paul FICTIVE', false],
  ]) {
    const { run, edit } = project(t);
    const result = edit(`addPerson({ surname: 'FICTIVE (dite AUTRENOM)', given: 'Zoé Marie', sex: 'F', living: true, variants: ['VARIANTE'], nameSources: ['S1'] });
      S('S1').transcription = ${JSON.stringify(text)};`);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(/^- S1 : I\d+$/m.test(run('data.mjs', 'living').stdout), expected, text);
  }
});

test('a living person without a full name is reported as such', (t) => {
  const { run, edit } = project(t);
  assert.equal(edit("addPerson({ surname: 'FICTIVE', given: '', sex: 'F', living: true, nameSources: ['S1'] });").status, 0);
  assert.match(run('data.mjs', 'living').stdout, /Sans nom complet.*: I\d+/);
});

// Adds the parents of I2: I5 (Sosa 4) and I6 (Sosa 5), linked by the sources given.
const grandparents = (father, mother = ['S1']) => `
  const g = (sosa, given, sex) => addPerson({ sosa: [sosa], surname: 'FICTIF', given, sex, nameSources: ['S1'] });
  P('I2').father = { id: g(4, 'Yves', 'M'), level: 'proven', sources: ${JSON.stringify(father)} };
  P('I2').mother = { id: g(5, 'Zoé', 'F'), level: 'proven', sources: ${JSON.stringify(mother)} };
  F.sources.push({ ...S('S1'), id: 'S3', title: 'Autre acte fictif' });`;
// Returns the lines listed under a title of the impact report.
const section = (out, title) => (out.split(/\n\n/).find((b) => b.startsWith(title)) || '').split('\n').slice(1).join('\n');

test('impact of a source: what falls, what holds, and who is no longer linked', (t) => {
  const { data, run, edit } = project(t);
  const done = edit(`${grandparents(['S3'], ['S1', 'S3'])}
    F.story.push({ title: 'Conte', paragraphs: [{ text: 'Un fait [S3].', level: 'proven' }] });`);
  assert.equal(done.status, 0, done.stderr);
  const before = fs.readFileSync(data, 'utf8');
  const { status, stdout, stderr } = run('data.mjs', 'impact', 'S3');
  assert.equal(status, 0, stderr);
  assert.match(section(stdout, 'Ne tient plus'), /I2 .*père : I\d+ FICTIF Yves/);
  assert.match(section(stdout, 'Ne tient plus'), /Conte/);
  assert.match(section(stdout, 'Tient encore'), /mère : I\d+ FICTIF Zoé.* : S1/);
  const lost = section(stdout, 'Ancêtres qui ne sont plus rattachés');
  assert.match(lost, /Yves/);
  assert.doesNotMatch(lost, /Zoé|Paul/);
  assert.equal(fs.readFileSync(data, 'utf8'), before);
});

test('impact of a person: the ancestors above are listed, the other branch is not', (t) => {
  const { run, edit } = project(t);
  const done = edit(`${grandparents(['S1'])}
    addPerson({ surname: 'MODÈLE', given: 'Luc', sex: 'M', nameSources: ['S1'], father: { id: 'I2', level: 'proven', sources: ['S1'] } });
    addPerson({ surname: 'FICTIF', given: 'Oncle', sex: 'M', nameSources: ['S1'], father: { id: P('I2').father.id, level: 'proven', sources: ['S1'] } });`);
  assert.equal(done.status, 0, done.stderr);
  const { stdout } = run('data.mjs', 'impact', 'I2');
  assert.match(section(stdout, 'Enfants dont'), /Jean[^]*Luc/);
  assert.match(section(stdout, 'Autres fiches'), /^- I3 /);
  const lost = section(stdout, 'Cette personne et ses ancêtres');
  for (const name of ['Paul', 'Yves', 'Zoé']) assert.match(lost, new RegExp(name));
  assert.doesNotMatch(lost, /Anne|Jean/);
  assert.match(section(stdout, 'Autres enfants de ces ancêtres'), /^- I\d+ FICTIF Oncle$/);
});

test('impact keeps an ancestor who is still reached by another path', (t) => {
  const { run, edit } = project(t);
  const done = edit(`${grandparents(['S1'])}
    const shared = P('I2').father.id;
    P(shared).sosa = [4, 6];
    P('I3').father = { id: shared, level: 'proven', sources: ['S1'] };`);
  assert.equal(done.status, 0, done.stderr);
  const lost = section(run('data.mjs', 'impact', 'I2').stdout, 'Cette personne et ses ancêtres');
  assert.match(lost, /Paul[^]*Zoé/);
  assert.doesNotMatch(lost, /Yves/);
});

test('impact refuses an unknown id', (t) => {
  const { run } = project(t);
  for (const args of [['I99'], []]) {
    const result = run('data.mjs', 'impact', ...args);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /inconnu/);
  }
});

test('a contradicting source is shown in the documents', (t) => {
  const { root, run, edit } = project(t);
  const done = edit("P('I1').events[0].contradictedBy = ['S2']; P('I1').father.contradictedBy = ['S2']; P('I1').nameContradictedBy = ['S2'];");
  assert.equal(done.status, 0, done.stderr);
  assert.equal(run('data.mjs', 'docs').status, 0);
  const text = fs.readFileSync(path.join(root, 'docs', 'ancetres.md'), 'utf8');
  assert.equal(text.match(/contredit par S2/g)?.length, 3);
  assert.match(section(run('data.mjs', 'impact', 'S2').stdout, 'Contredit par elle'), /nom[^]*père[^]*1850-03-12|nom[^]*1850-03-12[^]*père/);
});

test('a wrong contradiction is refused', (t) => {
  for (const [value, message] of [["['S99']", /S99 inconnue/], ["['S1']", /à la fois pour et contre/], ["'S2'", /doit être une liste/]]) {
    for (const target of ["P('I1').events[0].contradictedBy", "P('I1').father.contradictedBy", "P('I1').nameContradictedBy"]) {
      const { edit } = project(t);
      const result = edit(`${target} = ${value};`);
      assert.equal(result.status, 1, target);
      assert.match(result.stderr, message);
    }
  }
});

test('the blind review list hides names', (t) => {
  const { root, run, edit } = project(t);
  const file = 'Sources/1850-03-12 Acte de naissance - MODÈLE Jean - Villefictive.jpg';
  fs.mkdirSync(path.join(root, 'Sources'));
  fs.writeFileSync(path.join(root, file), 'not a real image');
  assert.equal(edit(`S('S1').file = ${JSON.stringify(file)};`).status, 0);
  const result = run('blind.mjs', 'S1');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /A01 : Acte de naissance, 1850, Villefictive/);
  assert.doesNotMatch(result.stdout, /MODÈLE/);
});

test('the edit examples of the documentation work on the fictional family', (t) => {
  const doc = fs.readFileSync(path.join(template, '..', 'docs', 'outils.md'), 'utf8').replaceAll('\r\n', '\n');
  const examples = [...doc.matchAll(/```js\n(export default [^]*?)```/g)].map((m) => m[1]);
  assert.equal(examples.length, 2);
  for (const example of examples) {
    const { root, run } = project(t);
    const file = path.join(root, 'example.mjs');
    fs.writeFileSync(file, example);
    const result = run('apply.mjs', file);
    assert.equal(result.status, 0, result.stderr);
  }
});
