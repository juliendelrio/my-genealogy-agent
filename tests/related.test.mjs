// Tries relatedCouples() on an invented family: node --test tests/related.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { relatedCouples } from '../template/tools/data.mjs';

// Each line: person, father, mother, level of both links.
const family = (...lines) => ({
  persons: lines.map(([id, father, mother, level = 'proven']) => ({
    id, sex: /^[a-z]/.test(id) ? 'F' : 'M', given: id, surname: 'SMITH', events: [],
    ...(father && { father: { id: father, level, sources: [] } }), ...(mother && { mother: { id: mother, level, sources: [] } }),
  })),
});
const brief = (data) => relatedCouples(data).map(({ couple, links }) => [couple.join('+'), ...links.map((l) => `${l.ancestors.join('+')} ${l.left.levels.length}/${l.right.levels.length} ${l.level}`)]);

test('first cousins are found, with their grandparents as one link, and the couple above is not', () => {
  const data = family(['Child', 'A', 'b'], ['A', 'C'], ['b', 'D'], ['C', 'Old', 'old'], ['D', 'Old', 'old'], ['Old'], ['old']);
  assert.deepEqual(brief(data), [['A+b', 'Old+old 2/2 proven']]);
});

test('a link is worth its weakest step', () => {
  const data = family(['Child', 'A', 'b'], ['A', 'C'], ['b', 'D'], ['C', 'Old', null, 'hypothesis'], ['D', 'Old'], ['Old']);
  assert.deepEqual(brief(data), [['A+b', 'Old 2/2 hypothesis']]);
});

test('the same surname without a shared ancestor is not a link', () => {
  assert.deepEqual(brief(family(['Child', 'A', 'b'], ['A', 'C'], ['b', 'D'], ['C'], ['D'])), []);
});

test('two separate links are both given, ancestors above a shared one are not', () => {
  const data = family(['Child', 'A', 'b'], ['A', 'C', 'e'], ['b', 'D', 'f'], ['C', 'Old'], ['D', 'Old'], ['Old', 'Older'], ['Older'], ['e', 'G'], ['f', 'H'], ['G', 'Far'], ['H', 'Far'], ['Far']);
  assert.deepEqual(brief(data), [['A+b', 'Old 2/2 proven', 'Far 3/3 proven']]);
});

test('a marriage without a child counts, and a spouse missing from the tree is ignored', () => {
  const data = family(['A', 'Old'], ['b', 'Old'], ['Old']);
  data.persons[0].events.push({ type: 'marriage', spouse: 'b' }, { type: 'marriage', spouse: 'nobody' });
  data.persons[1].events.push({ type: 'marriage', spouse: 'A' });
  assert.deepEqual(brief(data), [['A+b', 'Old 1/1 proven']]);
});

test('a proven grandfather and a hypothetical grandmother keep their own level', () => {
  const data = family(['Child', 'A', 'b'], ['A', 'C'], ['b', 'D'], ['C', 'Old', 'old'], ['D', 'Old', 'old'], ['Old'], ['old']);
  data.persons[3].mother.level = 'hypothesis';
  assert.deepEqual(brief(data), [['A+b', 'Old 2/2 proven', 'old 2/2 hypothesis']]);
});

test('the generated document shows the link, its degree and the date known from one side only', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'genealogy-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const template = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'template');
  const file = path.join(root, 'donnees.js');
  fs.copyFileSync(path.join(template, 'donnees.exemple.js'), file);
  const run = (tool, ...args) => spawnSync(process.execPath, [path.join(template, 'tools', tool), ...args], { encoding: 'utf8', env: { ...process.env, GENEALOGY_ROOT: root } });
  const document = () => {
    const result = run('data.mjs', 'docs');
    assert.equal(result.status, 0, result.stderr);
    return fs.readFileSync(path.join(root, 'docs', 'ancetres.md'), 'utf8');
  };
  assert.doesNotMatch(document(), /Couples parents entre eux/);
  const edit = path.join(root, 'edit.mjs');
  fs.writeFileSync(edit, `export default ({ P, addPerson, event }) => {
    const add = (given, sex) => addPerson({ surname: 'FICTIF', given, sex, nameSources: ['S1'] });
    const link = (id, level = 'proven') => ({ id, level, sources: ['S1'] });
    const old = add('Xavier', 'M'), son = add('Yves', 'M'), a = add('Zéphyr', 'M'), b = add('Zélie', 'F');
    P(son).father = link(old);
    P(a).father = link(son, 'hypothesis');
    P(b).father = link(old);
    event(b, { type: 'marriage', date: '1750-02-03', spouse: a, level: 'proven', sources: ['S1'] });
  };\n`);
  const result = run('apply.mjs', edit);
  assert.equal(result.status, 0, result.stderr);
  const row = document().split('\n').find((l) => l.startsWith('| Zéphyr FICTIF'));
  assert.match(row, /et Zélie FICTIF .*\| 1750-02-03 \| Xavier FICTIF .*\| 1er au 2e \| hypothèse \| Yves FICTIF \([^)]+\) \[hypothèse\] → Xavier/);
});
