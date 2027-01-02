// Ranks the records to look for in invented trees, in a temporary folder: node --test tests/proof.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const template = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'template');
const person = (id, sosa, more = {}) => ({ id, sosa, surname: 'MODÈLE', given: `Prénom${id}`, sex: 'M', events: [{ type: 'birth', date: '1800' }], ...more });
const proven = (id) => ({ id, level: 'proven' });
const told = (id) => ({ id, level: 'testimony' });

function rank(t, persons, ...args) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'genealogy-proof-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const file = path.join(root, 'donnees.js');
  if (persons) fs.writeFileSync(file, `window.FAMILY = ${JSON.stringify({ persons, places: [], sources: [] })};\n`);
  else fs.copyFileSync(path.join(template, 'donnees.exemple.js'), file);
  const before = fs.readFileSync(file, 'utf8');
  const result = spawnSync(process.execPath, [path.join(template, 'tools', 'proof.mjs'), ...args], {
    encoding: 'utf8', env: { ...process.env, GENEALOGY_ROOT: root },
  });
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  assert.deepEqual(fs.readdirSync(root), ['donnees.js']); // read only
  return result;
}

test('the fictional family has one filiation left to prove', (t) => {
  const { status, stdout, stderr } = rank(t);
  assert.equal(status, 0, stderr);
  assert.match(stdout, /: 1 sur 2 /);
  assert.match(stdout, /1\. \+1, soit 2 sur 2/);
  assert.match(stdout, /mère : Anne EXEMPLE \(hypothèse\)/);
  assert.doesNotMatch(stdout, /père :|vivante/);
});

test('a low testimony comes before an old one', (t) => {
  const { stdout } = rank(t, [
    person('I1', [1], { father: told('I2'), mother: proven('I3') }),
    person('I2', [2], { father: proven('I4') }), person('I3', [3], { father: told('I6') }),
    person('I4', [4]), person('I6', [6]),
  ]);
  assert.match(stdout, /: 1 sur 4 /);
  assert.match(stdout, /1\. \+2, soit 3 sur 4\n {3}- PrénomI1/);
  assert.match(stdout, /2\. \+1, soit 4 sur 4\n {3}- PrénomI3/);
});

test('a chain of records up the line is proposed lowest first', (t) => {
  const guessed = (id) => ({ id, level: 'hypothesis' });
  // Listed from the top, so that the order of the answer does not come from the data.
  const { stdout } = rank(t, [
    person('I9', [9]), person('I8', [8]), person('I5', [5]),
    person('I4', [4], { father: proven('I8'), mother: proven('I9') }),
    person('I2', [2], { father: guessed('I4'), mother: guessed('I5') }),
    person('I1', [1], { father: told('I2') }),
  ]);
  assert.match(stdout, /1\. \+5 avec ces 2 actes.*soit 5 sur 5\n {3}- PrénomI1 [^]*\n {3}- PrénomI2 /);
});

test('records that only work together are proposed as one step', (t) => {
  // The two sisters are number 1: the filiation of both is needed.
  const { stdout } = rank(t, [
    person('I1', [1], { father: told('I2') }), person('I9', [1], { father: told('I2') }), person('I2', [2]),
  ]);
  assert.match(stdout, /1\. \+1 avec ces 2 actes.*soit 1 sur 1/);
});

test('one record settles every place of the same ancestor', (t) => {
  const { stdout } = rank(t, [
    person('I1', [1], { father: proven('I2'), mother: proven('I3') }),
    person('I2', [2], { father: proven('I4') }), person('I3', [3], { father: proven('I4') }),
    person('I4', [4, 6], { father: told('I8') }), person('I8', [8, 12]),
  ]);
  assert.match(stdout, /1\. \+2, soit 6 sur 6/);
});

test('a missing number and a missing link are reported', (t) => {
  const { stdout } = rank(t, [person('I1', [1]), person('I2', [2]), person('I12', [12])]);
  assert.match(stdout, /1 place\(s\) sans lien avec Sosa 1/);
  assert.match(stdout, /À prouver : filiation non enregistrée/);
});

test('someone presumed living is marked even without the living field', (t) => {
  const { stdout } = rank(t, [person('I1', [1], { events: [], father: told('I2') }), person('I2', [2], { events: [] })]);
  assert.match(stdout, /à traiter comme vivante/);
});

test('nothing to do, no ancestor and a wrong number are handled', (t) => {
  assert.match(rank(t, [person('I1', [1], { father: proven('I2') }), person('I2', [2])]).stdout, /Aucune autre filiation/);
  assert.match(rank(t, [person('I1', [1])]).stdout, /Aucun ancêtre numéroté/);
  for (const args of [['0'], ['abc'], ['3', '4']]) assert.equal(rank(t, null, ...args).status, 1);
});

test('the number of steps is respected', (t) => {
  const { stdout } = rank(t, [
    person('I1', [1], { father: proven('I2'), mother: proven('I3') }),
    person('I2', [2], { father: told('I4') }), person('I3', [3], { father: told('I6') }), person('I4', [4]), person('I6', [6]),
  ], '1');
  assert.match(stdout, /1\. \+1/);
  assert.doesNotMatch(stdout, /2\. \+1/);
});
