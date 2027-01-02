// Checks what the viewer ships with. The views themselves are tried in a browser: node --test tests/app.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repo = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const template = path.join(repo, 'template'), demo = path.join(template, 'app', 'demo');
const page = fs.readFileSync(path.join(template, 'Arbre.html'), 'utf8');

test('the fictional family is valid, and nothing in it is unlikely', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'genealogy-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.cpSync(demo, path.join(root, 'app', 'demo'), { recursive: true });
  fs.copyFileSync(path.join(demo, 'donnees.demo.js'), path.join(root, 'donnees.js'));
  const run = spawnSync(process.execPath, [path.join(template, 'tools', 'data.mjs'), 'check'], { encoding: 'utf8', env: { ...process.env, GENEALOGY_ROOT: root } });
  assert.equal(run.status, 0, run.stderr);
  assert.doesNotMatch(run.stdout, /vraisemblance/);
});

test('the fictional family gives something to every view', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(demo, 'donnees.demo.js'), 'utf8'), context);
  const { persons, sources, story, highlights } = context.window.FAMILY;
  const levels = new Set(persons.flatMap((p) => [p.nameLevel, p.father?.level, ...p.events.map((e) => e.level)]).filter(Boolean));
  assert.deepEqual([...levels].sort(), ['hypothesis', 'proven', 'testimony']);
  assert.ok(persons.some((p) => p.living), 'a living person, for the export');
  assert.ok(sources.some((s) => s.file), 'a picture');
  assert.ok(story.length);
  assert.equal(new Set(highlights.map((h) => h.theme)).size, 6);
});

test('the page, the tools and both fictional families share one data format', () => {
  const number = (file, pattern) => Number(fs.readFileSync(path.join(template, file), 'utf8').match(pattern)?.[1]);
  const format = number('Arbre.html', /const FORMAT = (\d+)/);
  assert.ok(format >= 1);
  assert.equal(number('tools/data.mjs', /const FORMAT = (\d+)/), format);
  for (const file of ['donnees.exemple.js', 'app/demo/donnees.demo.js']) assert.equal(number(file, /"format": (\d+)/), format, file);
});

test('the version of the page is the latest in the journal, and follows the data format', () => {
  const version = page.match(/const VERSION = '(\d+\.\d+)'/)?.[1];
  const journal = fs.readFileSync(path.join(template, 'app', 'VERSIONS.md'), 'utf8');
  assert.ok(version);
  assert.equal(journal.match(/^## (\S+) \(\d{4}-\d{2}-\d{2}\)$/m)?.[1], version);
  assert.equal(version.split('.')[0], page.match(/const FORMAT = (\d+)/)[1]);
});

test('a relative without a branch takes the one of a parent, a husband or a wife', () => {
  const person = (id, more) => ({ id, events: [], ...more });
  const F = { persons: [
    person('nephew', { father: { id: 'brother' } }), person('brother', { father: { id: 'ancestor' } }), // listed before the parent on purpose
    person('wife', { events: [{ type: 'marriage', spouse: 'brother' }] }), person('chosen', { branch: 6, father: { id: 'ancestor' } }),
    person('unknown'), person('child', { mother: { id: 'start' } }), person('ancestor', { sosa: [8] }), person('start', { sosa: [1] }),
  ] };
  const context = { F, center: 1, sosaHere: (p) => p.sosa?.[0], placeOf: (n) => n, branchOf: (n) => (n === 8 ? 4 : 0) };
  const found = vm.runInNewContext(`${page.match(/^function findScope\(\) \{[^]*?\n\}/m)[0]}; [...findScope()]`, context);
  assert.deepEqual(Object.fromEntries(found), { nephew: 4, brother: 4, wife: 4, chosen: 6, unknown: 0, child: 0, ancestor: 4, start: 0 });
});

test('the page loads nothing from the network', () => {
  assert.doesNotMatch(page, /(?:src|href)\s*=\s*["'`]?(?:https?:)?\/\/|@import|url\(\s*["']?http|\bfetch\(|XMLHttpRequest/i);
  for (const file of ['app/fond-de-carte.js', 'app/demo/donnees.demo.js', 'app/demo/actions.demo.js']) assert.ok(page.includes(file) && fs.existsSync(path.join(template, file)), file);
});

test('the gathered actions of a real family are ignored by Git', () => {
  for (const file of ['template/app/actions.js', 'template/donnees.js']) {
    assert.equal(spawnSync('git', ['check-ignore', '-q', '--no-index', file], { cwd: repo }).status, 0, file);
  }
  assert.match(fs.readFileSync(path.join(template, '.gitignore'), 'utf8'), /^\/app\/actions\.js$/m);
});
