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

// Runs functions of the page on invented data, without a browser.
function fromPage(names, context) {
  const code = names.map((n) => page.match(new RegExp(`^(?:function ${n}\\(.*\\) \\{[^]*?\\n\\}|const ${n} = .*;)$`, 'm'))[0]).join('\n');
  return vm.runInNewContext(`${code}; ({ ${names.join(', ')} })`, context);
}
const plain = (value) => JSON.parse(JSON.stringify(value));

test('a date is never guessed to be in a period', () => {
  const { inPeriod } = fromPage(['yearOf', 'inPeriod'], {});
  const cases = [
    ['1850-03-12', 1850, 1850, 'yes'], ['1850', 1851, null, 'no'], ['1850', null, 1849, 'no'], ['~1850', 1840, 1850, 'yes'],
    ['<1850', null, 1850, 'yes'], ['<1850', null, 1849, 'vague'], ['<1850', 1840, 1860, 'vague'], ['<1850', 1851, null, 'no'],
    ['>1850', 1850, null, 'yes'], ['>1850', 1851, null, 'vague'], ['>1850', 1840, 1860, 'vague'], ['>1850', null, 1849, 'no'],
    [undefined, 1800, 1900, 'undated'], [undefined, null, null, 'yes'], ['<1850', null, null, 'yes'],
  ];
  for (const [date, from, to, expected] of cases) assert.equal(inPeriod(date, from, to), expected, `${date} ${from} ${to}`);
});

test('the journey of a person follows the dates, and lists what cannot be placed', () => {
  const a = { id: 'A' }, b = { id: 'B' }, event = (type, date, place, level = 'proven', more = {}) => ({ type, date, place, level, person: a, ...more });
  const allEvents = [
    event('death', '1890', 'P3', 'hypothesis'), event('residence', '1890', 'P2'), event('occupation', '1880-05', 'P2'),
    event('birth', '1850', 'P3', 'testimony'), event('birth', '1851-02-01', 'P1'), // two versions: the proven one is kept
    event('marriage', '1875', 'P1', 'proven', { person: b, spouse: 'A' }), event('marriage', '1870', 'P3', 'proven', { person: b, spouse: 'C' }),
    event('residence', undefined, 'P2'), event('military', '<1871', 'P3'), event('other', '1860', undefined), event('other', '1861', 'P9'),
  ];
  const places = new Map(['P1', 'P2', 'P3'].map((id) => [id, { id, lat: 1, lon: 1 }])).set('P9', { id: 'P9' });
  const { personSteps } = fromPage(['yearOf', 'RANK', 'placed', 'toSteps', 'isGuess', 'personSteps'], { allEvents, places });
  const { steps, missing, legs } = plain(personSteps('A'));
  assert.deepEqual(steps.map((s) => [s.place, s.items.map((x) => x.e.type)]), [['P1', ['birth', 'marriage']], ['P2', ['occupation', 'residence']], ['P3', ['death']]]);
  assert.deepEqual(legs, [false, true]);
  assert.deepEqual(missing.map((x) => x.why).sort(), ['autre version', 'date trop vague', 'sans date', 'sans lieu', 'sans lieu']);
  assert.equal(steps.flatMap((s) => s.items).length + missing.length, allEvents.length - 1); // all but the marriage of someone else
});

test('the journey of a line goes from birth to birth, and a missing generation makes the way uncertain', () => {
  const person = (id, place, level = 'proven') => ({ id, events: place ? [{ type: 'birth', place, level }] : [] });
  const line = { 1: person('I1', 'P1'), 2: person('I2', 'P2'), 4: person('I4'), 8: person('I8', 'P3'), 16: person('I16', 'P4'), 32: person('I32', 'P4') };
  const levels = { 2: 'proven', 4: 'proven', 8: 'proven', 16: 'hypothesis', 32: 'proven' };
  const context = { center: 1, bySosa: new Map(Object.entries(line).map(([n, p]) => [+n, p])), linkOf: (n) => (n > 1 ? { level: levels[n] } : null), places: new Map(['P1', 'P2', 'P3', 'P4'].map((id) => [id, { lat: 1, lon: 1 }])) };
  const { lineSteps } = fromPage(['RANK', 'birthOf', 'placed', 'toSteps', 'isGuess', 'lineSteps'], context);
  const { steps, missing, legs } = plain(lineSteps(32));
  assert.deepEqual(steps.map((s) => s.items.map((x) => x.e.person.id)), [['I32', 'I16'], ['I8'], ['I2'], ['I1']]);
  assert.deepEqual(missing.map((x) => x.person.id), ['I4']);
  assert.deepEqual(legs, [true, true, false]); // a hypothetical filiation, a missing generation, then a proven way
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
