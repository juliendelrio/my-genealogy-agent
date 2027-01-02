// Exports the fictional family to GEDCOM, in a temporary folder: node --test tests/gedcom.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const template = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'template');

// Exports the fictional family after a change made by edit(data).
function exported(t, edit = () => {}, before = () => {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'genealogy-gedcom-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const source = fs.readFileSync(path.join(template, 'donnees.exemple.js'), 'utf8');
  const marker = 'window.FAMILY = ';
  const data = JSON.parse(source.slice(source.indexOf(marker) + marker.length).trim().replace(/;$/, ''));
  edit(data);
  fs.writeFileSync(path.join(root, 'donnees.js'), `${marker}${JSON.stringify(data)};\n`);
  const file = path.join(root, 'exports', 'arbre.ged');
  before(file);
  const run = () => spawnSync(process.execPath, [path.join(template, 'tools', 'gedcom.mjs')], {
    encoding: 'utf8', env: { ...process.env, GENEALOGY_ROOT: root },
  });
  const result = run();
  return { file, run, result, text: fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null };
}

// Every line is well formed, levels never skip a step, and every link leads to a record.
function assertValid(text) {
  assert.ok(text.startsWith('\uFEFF0 HEAD\r\n'));
  assert.ok(text.endsWith('0 TRLR\r\n'));
  const lines = text.slice(1).trimEnd().split('\r\n');
  const records = new Set(), links = [];
  let previous = 0;
  for (const line of lines) {
    assert.ok(line.length <= 255, line);
    const [, level, id, , value] = line.match(/^(\d) (?:(@[^@ ]+@) )?([A-Z]+)(?: (.*))?$/) || assert.fail(line);
    assert.ok(+level <= previous + 1, line);
    previous = +level;
    if (id) { assert.ok(!records.has(id), line); records.add(id); }
    if (/^@[^@ ]+@$/.test(value || '')) links.push(value);
  }
  for (const link of links) assert.ok(records.has(link), link);
}

const count = (text, re) => (text.match(re) || []).length;

test('the fictional family is exported with valid links', (t) => {
  const { result, text } = exported(t);
  assert.equal(result.status, 0, result.stderr);
  assertValid(text);
  assert.equal(count(text, / INDI\r/g), 3);
  assert.equal(count(text, / FAM\r/g), 1);
  assert.equal(count(text, / MARR/g), 1); // recorded on both spouses, written once
  assert.match(text, /1 NAME Jean \/MODÈLE\//);
  assert.match(text, /2 DATE 12 MAR 1850/);
  assert.match(text, /2 DATE ABT 1848/);
  assert.match(text, /2 PLAC Villefictive, Département fictif/);
  assert.match(text, /2 CALN FICTIF 1, vue 12/);
  assert.match(text, /Filiation \(mère\) : hypothèse/);
  // Witnesses, who told a memory, transcriptions, notes and links stay out.
  assert.doesNotMatch(text, /TÉMOIN|Zoé|illisible|Homonymes|example\.org/);
});

test('a living direct ancestor is nameless but keeps the line linked', (t) => {
  const { result, text } = exported(t, (d) => { d.persons[0].living = true; });
  assert.equal(result.status, 0, result.stderr);
  assertValid(text);
  assert.match(text, /1 NAME Vivant \/\//);
  assert.doesNotMatch(text, /Jean|1850|FICTIF 1/);
  assert.match(text, /1 CHIL @V1@/);
  assert.match(text, /Paul \/MODÈLE\//);
});

test('another living person and their marriage are left out', (t) => {
  const { result, text } = exported(t, (d) => {
    d.persons.push({ id: 'I4', surname: 'FICTIF', given: 'Léa', sex: 'F', living: true, nameLevel: 'proven', nameSources: ['S1'], events: [] });
    d.persons[0].events.push({ type: 'marriage', date: '1871', level: 'proven', sources: ['S1'], spouse: 'I4' });
  });
  assert.equal(result.status, 0, result.stderr);
  assertValid(text);
  assert.doesNotMatch(text, /Léa|FICTIF\/|1871|@I4@/);
});

test('the export is cancelled when a living person is still named', (t) => {
  const { result, text } = exported(t, (d) => {
    d.persons[0].living = true;
    d.places[0].name = 'Ferme de Jean MODÈLE';
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Export annulé/);
  assert.equal(text, null);
});

test('a recent title with the first name of a living person is hidden', (t) => {
  for (const given of ['Léa', 'Jean-Paul']) {
    const { result, text } = exported(t, (d) => {
      d.persons.push({ id: 'I4', surname: 'FICTIF', given, sex: 'F', living: true, nameLevel: 'proven', nameSources: ['S2'], events: [] });
      d.sources.push({ id: 'S3', kind: 'record', title: `Faire-part reçu par ${given}`, date: '1995', repository: 'Archives fictives' });
      d.persons[1].events.push({ type: 'burial', date: '1900', level: 'proven', sources: ['S3'] });
    });
    assert.equal(result.status, 0, result.stderr);
    assertValid(text);
    assert.match(text, /0 @S3@ SOUR\r\n1 TITL Acte ou document/);
    assert.ok(!text.includes(given), given);
  }
});

test('a long text is split without losing a character', (t) => {
  const title = `Registre ${'très long @ et précis '.repeat(30)}fin`;
  const { result, text } = exported(t, (d) => { d.sources[0].title = title; });
  assert.equal(result.status, 0, result.stderr);
  assertValid(text);
  assert.ok(text.replace(/\r\n\d CONC /g, '').includes(`1 TITL ${title.replaceAll('@', '@@')}\r\n`));
});

test('a file made by another program is never replaced, its own file is', (t) => {
  const other = '0 HEAD\r\n1 SOUR AUTRE\r\n0 TRLR\r\n';
  const kept = exported(t, undefined, (file) => {
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, other);
  });
  assert.equal(kept.result.status, 1);
  assert.equal(kept.text, other);
  const own = exported(t);
  assert.equal(own.run().status, 0);
});
