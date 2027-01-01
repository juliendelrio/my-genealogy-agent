// Checks the booklet tool on the fictional booklet, without a browser: node --test tests/booklet.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const template = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'template');
const example = fs.readFileSync(path.join(template, 'livret.exemple.html'), 'utf8');

function check(t, change = (html) => html) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'booklet-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.copyFileSync(path.join(template, 'donnees.exemple.js'), path.join(root, 'donnees.js'));
  const html = change(example);
  const file = path.join(root, 'livret.html');
  fs.writeFileSync(file, html);
  const result = spawnSync(process.execPath, [path.join(template, 'tools', 'booklet.mjs'), file, '--check'], {
    encoding: 'utf8', env: { ...process.env, GENEALOGY_ROOT: root },
  });
  const table = path.join(root, 'controle.md');
  return { ...result, changed: html !== example, table: fs.existsSync(table) ? fs.readFileSync(table, 'utf8') : '' };
}
const append = (extra) => (html) => html.replace('</section>', `${extra}</section>`);

test('the fictional booklet passes and its table is written', (t) => {
  const { status, stderr, table } = check(t);
  assert.equal(status, 0, stderr);
  assert.match(table, /premier : les hypothèses[\s\S]*Anne EXEMPLE est probablement sa mère\. \| S2, Récit de Zoé MODÈLE \| Hypothèse/);
  assert.match(table, /sans fait familial[\s\S]*- Sa naissance/);
});

test('formatting inside a sentence is accepted', (t) => {
  const { status, stderr, table } = check(t, append('<p><span class="f" data-l="proven" data-s="S1">Né <em>le <span>12 mars</span></em> 1850.</span></p>'));
  assert.equal(status, 0, stderr);
  assert.match(table, /Né le 12 mars 1850\./);
});

test('accents, page numbers and image descriptions are handled', (t) => {
  const { status, stderr, table } = check(t, (html) => append('<p class="free">D&eacute;j&#224; l&#x2019;heure</p><img src="donnees.js" alt="Une signature">')(html)
    .replace('</style>', 'section::after { content: "– " counter(page) " –"; } img { height: 20mm; }</style>'));
  assert.equal(status, 0, stderr);
  assert.match(table, /- Déjà l’heure/);
  assert.match(table, /`alt`[\s\S]*- Une signature/);
});

const style = (rule) => (html) => html.replace('</style>', `${rule}</style>`);
const refused = {
  'a fixed height in a style attribute': [(h) => h.replace('<section>', '<section style="height: 60mm">'), /hauteur fixe/],
  'a fixed height through a class': [(h) => style('.page { height: 60mm; }')(h.replace('<section>', '<section class="page">')), /hauteur fixe/],
  'hidden overflow on any block': [style('.page { overflow: hidden; }'), /overflow: hidden/],
  'hidden overflow in a style attribute': [append('<div style="overflow:hidden"></div>'), /overflow: hidden/],
  'text written by the style sheet': [style('p::after { content: "Il aimait la mer."; }'), /texte écrit dans le style/],
  'an attribute printed by the style sheet': [style('p::after { content: attr(title); }'), /texte écrit dans le style/],
  'a missing style sheet': [(h) => h.replace('</head>', '<link rel="stylesheet" href="absent.css"></head>'), /feuille de style absente/],
  'an image name that cannot be decoded': [append('<img src="50%.jpg">'), /image absente : 50%\.jpg/],
  'a paragraph without a source': [append('<p>Il aimait la mer.</p>'), /<p> texte sans source/],
  'a heading without a source': [append('<h2>Né en 1850</h2>'), /<h2> texte sans source/],
  'a block without a source': [append('<div>Il aimait la mer.</div>'), /<div> texte sans source/],
  'a bare year': [append('<p>1850</p>'), /texte sans source/],
  'text next to a checked sentence': [append('<p><span class="f" data-s="S1" data-l="proven">Né en 1850.</span> Il aimait la mer.</p>'), /« Il aimait la mer\. »/],
  'an unknown source': [(h) => h.replace('data-s="S1"', 'data-s="S99"'), /S99 n'existe pas/],
  'a missing source': [(h) => h.replace('data-s="S1"', 'data-s=""'), /aucune source/],
  'an unknown level': [(h) => h.replace('data-l="proven"', 'data-l="sure"'), /niveau inconnu/],
  'a proven sentence without a record': [(h) => h.replace('data-l="testimony">D', 'data-l="proven">D'), /sans acte/],
  'a missing image': [append('<img src="acte.jpg">'), /image absente : acte\.jpg/],
  'an online image': [append('<img src="https://example.org/a.jpg">'), /ressource en ligne/],
  'a script': [append('<script>1</script>'), /<script> interdit/],
  'a fixed page height': [(h) => h.replace('min-height: 209mm', 'height: 209mm'), /hauteur fixe/],
  'hidden overflow': [(h) => h.replace('min-height: 209mm', 'min-height: 209mm; overflow: hidden'), /overflow: hidden/],
};
for (const [name, [change, message]] of Object.entries(refused)) {
  test(`refused: ${name}`, (t) => {
    const result = check(t, change);
    assert.ok(result.changed, 'the example no longer contains the text to change');
    assert.equal(result.status, 1);
    assert.match(result.stderr, message);
    assert.equal(result.table, '');
  });
}
