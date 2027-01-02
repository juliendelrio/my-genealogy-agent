// Compares small invented lists with an invented tree, in a temporary folder: node --test tests/namelist.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const tool = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'template', 'tools', 'namelist.mjs');
const event = (type, date, more = {}) => ({ type, date, level: 'testimony', sources: ['S1'], ...more });
const person = (id, surname, given, events, more = {}) => (
  { id, surname, given, sex: 'M', living: false, variants: [], nameLevel: 'testimony', nameSources: ['S1'], events, notes: '', ...more });
const link = (id) => ({ id, level: 'testimony', sources: ['S1'] });

function compare(t, persons, list, args = ['--year=1801'], before = () => {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'genealogy-list-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const places = [{ id: 'P1', name: 'Saint-Fictif', area: 'Département fictif', lat: 46.5, lon: 2.5 }];
  const data = path.join(root, 'donnees.js');
  fs.writeFileSync(data, `window.FAMILY = ${JSON.stringify({ persons, places, sources: [] })};\n`);
  const saved = fs.readFileSync(data, 'utf8');
  fs.writeFileSync(path.join(root, 'liste.csv'), list);
  const report = path.join(root, 'exports', 'croisements', 'liste.md');
  before(report);
  const result = spawnSync(process.execPath, [tool, path.join(root, 'liste.csv'), ...args], {
    encoding: 'utf8', env: { ...process.env, GENEALOGY_ROOT: root },
  });
  assert.equal(fs.readFileSync(data, 'utf8'), saved); // the tree is never changed
  return { result, text: fs.existsSync(report) ? fs.readFileSync(report, 'utf8') : '' };
}
const ids = (text) => [...new Set(text.match(/\bI\d+\b/g) || [])].sort();

test('same name and first name are found, other names are not', (t) => {
  const { result, text } = compare(t, [
    person('I1', 'MODÈLE', 'Jean', [event('birth', '1770')]),
    person('I2', 'EXEMPLE', 'Paul', [event('birth', '1770')]),
  ], 'Nom;Prénom\nModele;JEAN\nEXEMPLE;Luc\n');
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(ids(text), ['I1']);
});

test('living people are left out', (t) => {
  const { text } = compare(t, [person('I1', 'MODÈLE', 'Jean', [event('birth', '1770')], { living: true })], 'Nom;Prénom\nMODELE;Jean\n');
  assert.deepEqual(ids(text), []);
});

test('open dates are not read as exact dates', (t) => {
  const { text } = compare(t, [
    person('I1', 'ALPHA', 'Jean', [event('birth', '<1790')]),
    person('I2', 'BETA', 'Jean', [event('birth', '1760'), event('death', '>1790')]),
    person('I3', 'GAMMA', 'Jean', [event('birth', '>1795')]),
    person('I4', 'DELTA', 'Jean', [event('death', '<1790')]),
  ], 'Nom;Prénom\nALPHA;Jean\nBETA;Jean\nGAMMA;Jean\nDELTA;Jean\n');
  assert.deepEqual(ids(text), ['I1', 'I2']);
  assert.match(text, /naissance estimée avant 1790/);
});

test('an unknown birth is bounded by the children', (t) => {
  const { text } = compare(t, [
    person('I1', 'MODÈLE', 'Jean', []),
    person('I2', 'MODÈLE', 'Luc', [event('birth', '1690')], { father: link('I1') }),
  ], 'Nom;Prénom\nMODELE;Jean\n');
  assert.deepEqual(ids(text), []);
});

test('a loop in the tree does not hang the tool', (t) => {
  const { result } = compare(t, [
    person('I1', 'MODÈLE', 'Jean', [event('birth', '>1700')], { father: link('I2') }),
    person('I2', 'MODÈLE', 'Luc', [], { father: link('I1') }),
  ], 'Nom;Prénom\nMODELE;Jean\n');
  assert.equal(result.status, 0, result.stderr);
});

test('"Marie" alone is not a shared first name', (t) => {
  const { text } = compare(t, [person('I1', 'MODÈLE', 'Marie Anne', [event('birth', '1770')], { sex: 'F' })],
    'Nom;Prénom\nMODELE;Marie Louise\n');
  assert.deepEqual(ids(text), []);
});

test('variants, the name of the husband and foreign letters are found', (t) => {
  const { text } = compare(t, [
    person('I1', 'GAMMA', 'Jean', [event('birth', '1770')], { variants: ['DELTA Jean'] }),
    person('I2', 'GAMMA', 'Luc', [event('birth', '1770')], { variants: ['Luc DE LA FICTION'] }),
    person('I3', 'ŁAWNICZAK', 'Michał', [event('birth', '1770')]),
    person('I4', 'ÉPOUX', 'Yves', [event('birth', '1768')]),
    person('I5', 'FILLE', 'Anne', [event('birth', '1770'), event('marriage', '1795', { spouse: 'I4' })], { sex: 'F' }),
  ], 'Nom;Prénom\nDELTA;Jean\nDe la Fiction;Luc\nLawniczak;Michal\nEpoux;Anne\n');
  assert.deepEqual(ids(text), ['I1', 'I2', 'I3', 'I5']);
  assert.match(text, /nom du mari/);
});

test('same name in the same village is reported even with another first name', (t) => {
  const { text } = compare(t, [person('I1', 'MODÈLE', 'Jean', [event('birth', '1770', { place: 'P1' })])],
    'Nom,Prénom,Commune\n"MODELE",Luc,"St Fictif"\n');
  assert.match(text.split('## Même nom, même commune')[1].split('## ')[0], /I1/);
});

test('quotes, line breaks and the Windows encoding are read', (t) => {
  const list = 'Nom;Prénom;Commune\r\n"MODÈLE";"Jean ""dit"" Luc";"Une\r\nville"\r\n';
  const { result, text } = compare(t, [person('I1', 'MODÈLE', 'Jean', [event('birth', '1770')])], Buffer.from(list, 'latin1'));
  assert.equal(result.status, 0, result.stderr);
  assert.match(text, /1 lignes lues/);
  assert.match(text, /Une ville/);
});

test('text from the list cannot act in the report', (t) => {
  const { text } = compare(t, [person('I1', 'MODÈLE', 'Jean', [event('birth', '1770')])],
    'Nom;Prénom;Commune;Lien\nMODELE;Jean;<img src=x> ![a](https://example.org/a) | b;javascript:alert(1)\n');
  assert.deepEqual(ids(text), ['I1']);
  assert.doesNotMatch(text, /<img|!\[a\]|javascript| \| b/);
});

test('a wrong column or someone else\'s report stops the tool', (t) => {
  const people = [person('I1', 'MODÈLE', 'Jean', [event('birth', '1770')])];
  const unknown = compare(t, people, 'Nom;Prénom\nMODELE;Jean\n', ['--name=Patronyme']);
  assert.equal(unknown.result.status, 1);
  assert.match(unknown.result.stderr, /absente/);
  const other = compare(t, people, 'Nom;Prénom\nMODELE;Jean\n', [], (file) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, 'Mes notes');
  });
  assert.equal(other.result.status, 1);
  assert.equal(other.text, 'Mes notes');
});
