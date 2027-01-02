// Gathers the open actions of a fictional project, in a temporary folder: node --test tests/actions.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { build, upToDate, write } from '../template/tools/actions.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const template = path.join(here, '..', 'template');

function project(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'genealogy-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.cpSync(path.join(here, 'demo'), root, { recursive: true });
  return root;
}
const quiet = (t) => t.mock.method(console, 'log', () => {});

test('open rows are kept, including those right under the title, and finished rows are left out', (t) => {
  const texts = build(project(t)).items.map((a) => a.text).join('\n');
  assert.match(texts, /livret de famille d'Henri/);
  assert.match(texts, /conditions du site fictif/);
  assert.match(texts, /deux Paul MODÈLE/);
  assert.doesNotMatch(texts, /Scanner la photo/, 'done on a date');
  assert.doesNotMatch(texts, /titre du récit/, 'answered');
  assert.doesNotMatch(texts, /Mariage CANEVAS/, 'already searched');
});

test('each kind of action goes to its own list', (t) => {
  const { items, notes, letters } = build(project(t));
  const only = (type) => items.filter((a) => a.type === type);
  assert.deepEqual(only('family').map((a) => a.who), [['Nora']]);
  assert.deepEqual(only('request').map((a) => a.letters), [['1']]);
  assert.match(letters[1].text, /Madame, Monsieur/);
  assert.equal(only('search').length, 2);
  assert.deepEqual(notes.map((n) => n.title), ['Notes sur les CANEVAS']);
});

test('the empty files of the template give no action', () => {
  const { items, letters } = build(template);
  assert.deepEqual([items, letters], [[], {}]);
});

test('a change in the files makes the gathered list out of date', (t) => {
  const root = project(t);
  quiet(t);
  assert.equal(upToDate(root), false);
  write(root);
  assert.equal(upToDate(root), true);
  fs.appendFileSync(path.join(root, 'A-FAIRE.md'), '| 2027-01-03 | Nouvelle question | - | - | |\n');
  assert.equal(upToDate(root), false);
});

test('the actions of the demonstration match their fictional files', (t) => {
  const root = project(t);
  quiet(t);
  write(root);
  const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  assert.equal(read(path.join(root, 'app', 'actions.js')), read(path.join(template, 'app', 'demo', 'actions.demo.js')));
});
