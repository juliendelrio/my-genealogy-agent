# Outils

Les scripts sont dans `template/tools/`. Ils n'ont besoin que de Node.js et ont été testés sous Windows avec Node 24 et sous macOS avec Node 26.

| Commande | Rôle |
|---|---|
| `node tools/data.mjs check` | Refuse les données incohérentes et signale les invraisemblances |
| `node tools/data.mjs docs` | Génère `docs/ancetres.md` et `docs/sources.md`, et lance `actions.mjs` |
| `node tools/actions.mjs` | Rassemble les actions ouvertes pour la partie « Construction » de `Arbre.html` |
| `node tools/data.mjs registers <texte>` | Liste les registres déjà utilisés |
| `node tools/data.mjs impact <I… ou S…>` | Liste ce qui est à revoir si une personne ou une source est fausse |
| `node tools/proof.mjs [nombre]` | Classe les actes à chercher d'abord pour prouver le plus d'ancêtres |
| `node tools/data.mjs living` | Liste les personnes à traiter comme vivantes, et ce qui les nomme |
| `node tools/gedcom.mjs [fichier.ged]` | Exporte l'arbre en GEDCOM, sans les personnes vivantes |
| `node tools/namelist.mjs <liste.csv>` | Compare une liste de noms téléchargée avec l'arbre |
| `node tools/data.mjs backup` | Copie `donnees.js` dans `sauvegardes/` |
| `node tools/apply.mjs <modification.mjs>` | Sauvegarde, modifie, contrôle, et restaure si le contrôle échoue |
| `node tools/blind.mjs S1 S2` ou `<nombre>` | Prépare une relecture à l'aveugle |
| `node tools/booklet.mjs <livret.html>` | Contrôle un livret, puis produit son PDF ; avec `--check`, le contrôle seul |

## Voir l'arbre

Ouvrez `template/Arbre.html` d'un double-clic. Il n'y a rien à installer, et la page fonctionne hors ligne. Elle lit `donnees.js`, le même fichier que les outils, et ne le modifie jamais.

| Partie | Vues |
|---|---|
| Visualisation | Arbre en éventail, personnes et recherche, chiffres, chronologie, éphéméride, carte |
| Récits | Récit (`story`), destins (`highlights`) |
| Données brutes | Documents, avec image et transcription |
| Construction | Actions, questions à la famille, demandes d'actes, recherches, notes |

- **Sans `donnees.js`**, la page montre une famille fictive (`app/demo/`) et le signale en haut. Si `donnees.js` existe mais contient une erreur, elle affiche l'erreur.
- **La partie « Construction »** apparaît après `node tools/actions.mjs`, lancé aussi par `node tools/data.mjs docs`. Il rassemble les lignes ouvertes de `A-FAIRE.md` et de `docs/pistes.md` dans `app/actions.js`. Une ligne dont « Fait le » ou « Réponse de l'humain » est rempli n'y figure plus. Ce fichier contient de vrais noms : Git l'ignore.
- **Personnes vivantes** : la page les affiche, avec leurs dates. Ne la partagez pas telle quelle. L'export JPG « Sans les personnes vivantes » retire leurs prénoms, leurs dates et les couleurs qui diraient où et quand elles sont nées ; leur nom de famille peut rester dans la légende.
- **Carte** : un point prend la couleur de sa branche, comme dans l'éventail. Un lieu partagé est divisé en parts égales, une par branche. Cliquez sur un nom de la légende pour n'en garder qu'une.
- **Période, sur la carte** : « vers 1850 » compte pour 1850. « Avant 1850 » n'apparaît que si la période le contient à coup sûr. Les événements non montrés sont comptés sous la carte ; un clic en donne la liste.
- **Trajets, sur la carte** : ouvrez la fiche d'une personne. « Voir son trajet » relie les lieux de sa vie dans l'ordre des dates. « Voir sa lignée » relie les lieux de naissance, de cet ancêtre au centre de l'arbre. Un trait en pointillés est incertain : une hypothèse, ou une génération dont le lieu manque. Ce qui ne peut pas être placé est listé sous la carte.
- **Version** : le numéro est en bas du menu. Le [journal des versions](../template/app/VERSIONS.md) dit ce qui change et quels fichiers copier.

### Fonds de carte

`app/fond-de-carte.js` contient des contours simplifiés :

- pays : [Natural Earth](https://www.naturalearthdata.com/), 1:50m, domaine public ;
- départements : [france-geojson](https://github.com/gregoiredavid/france-geojson) de Grégoire David, d'après IGN Admin Express COG (édition 2018) et les noms de l'INSEE (2018), sous [Licence Ouverte](https://www.etalab.gouv.fr/licence-ouverte-open-licence/).

Ce sont les limites actuelles, pas celles de l'époque des actes.

## Ce que `check` refuse

Une affirmation sans niveau ou sans source, un fait « prouvé » sans acte, un témoignage appuyé sur une simple piste, une filiation incohérente avec la numérotation, un identifiant en double, une date mal formée, une image absente, une référence vers une personne, une source ou un lieu inconnus, un lieu sans coordonnées, une personne vivante dans `highlights`.

Il **signale sans bloquer** les invraisemblances, comme une mort avant la naissance ou un parent trop jeune, un mariage enregistré chez un seul des deux époux, et les doublons possibles (même nom, naissances compatibles, ou baptême dans les trois mois qui suivent la naissance) : un acte peut surprendre et être vrai. Sans date de décès, il se sert de l'inhumation.

Il vérifie qu'un acte est cité, pas que l'acte dit bien ce qu'on lui fait dire. Un mariage dont le conjoint n'est pas renseigné (`spouse`) n'est pas contrôlé chez l'autre époux. Les doublons ne sont cherchés qu'entre des fiches qui ont une naissance ou un baptême daté : sans date, l'absence d'avertissement ne prouve rien.

## Les personnes peut-être vivantes

Une personne compte comme vivante, sauf si son décès est établi ou si sa naissance, établie, remonte à plus de 110 ans. Une hypothèse ne suffit ni pour l'un ni pour l'autre. Sans date de naissance, l'outil l'estime d'après les autres événements de la personne, ses enfants (au moins 12 ans de plus qu'eux) et ses parents (au plus 100 ans d'écart).

- `check` signale, sans bloquer, celles qui ne portent pas `living: true`.
- `living` les liste toutes, puis les fiches, sources et récits qui les nomment.

Il ne voit ni les surnoms, ni les prénoms seuls, ni les images. Il cherche les variantes du nom de famille avec le prénom principal : une variante qui change aussi le prénom est manquée. Une personne sans nom complet n'est cherchée que par son identifiant. Il donne aussi quelques fausses alertes, par exemple quand un nom de famille est aussi un prénom. Une liste vide ne remplace pas une relecture.

## Exporter en GEDCOM

GEDCOM est le format d'échange des logiciels de généalogie. `node tools/gedcom.mjs` crée `exports/arbre.ged` (GEDCOM 5.5.1), ignoré par Git. Vous pouvez donner un autre nom ; l'outil ne remplace pas un fichier qu'il n'a pas créé.

- **Il écrit** les personnes, dates, lieux, familles et métiers, les sources avec leur cote et leur vue, et le numéro Sosa.
- **Il remplace** un ancêtre direct peut-être vivant par « Vivant », sans nom ni date, pour garder la lignée reliée. Il laisse de côté les autres personnes peut-être vivantes, et les mariages avec elles.
- **Il n'écrit jamais** les remarques, transcriptions, témoins, récits, liens et images. Un titre de source qui pourrait nommer un vivant devient « Acte ou document ».
- **Il s'annule** si le nom complet d'une personne vivante reste dans une ligne. Les noms des morts sont exclus de ce dernier contrôle, à cause des homonymes.

Ses limites :

- **Les hypothèses sont exportées.** Leur niveau est en note : un autre programme les montrera comme des liens sûrs.
- Les décès récents y sont.
- Un surnom, ou un prénom seul dans un texte ancien, peut échapper au contrôle. Relisez le fichier avant de le donner.
- Le fichier n'a pas encore été ouvert dans un autre programme. Essayez-le d'abord dans un arbre vide.

## Comparer une liste de noms

Des listes nominatives se téléchargent en CSV, par exemple sur [data.gouv.fr](sources.md#listes-nominatives-à-télécharger). `node tools/namelist.mjs liste.csv --year=1801` en compare une avec l'arbre, sur votre ordinateur. L'outil n'envoie rien et ne modifie pas `donnees.js`. Il écrit des pistes dans `exports/croisements/`, ignoré par Git.

- Il devine les colonnes d'après leur titre et les affiche. Pour corriger : `--name=`, `--given=`, `--place=`, `--area=`, `--from=`, `--to=`, suivis du titre de la colonne.
- `--year=` sert quand toute la liste porte sur une même année.
- Les personnes peut-être vivantes sont laissées de côté.
- Le rapport donne deux tableaux : même nom et même commune ; même nom, même prénom et dates possibles.

Comment lire le résultat :

- **Ce sont des pistes, jamais des preuves.** Ouvrir la notice, puis l'acte ou le dossier.
- **Regarder le nombre d'homonymes** dans la liste. Sans date ni lieu de naissance, un résultat seul ne vaut presque rien ; plusieurs membres d'un même foyer ensemble méritent un regard.
- **Même nom et même commune** : c'est peut-être un parent absent de l'arbre.
- « Marie » seul ne compte pas comme un prénom commun à deux personnes.
- Une naissance inconnue est estimée d'après les enfants, les parents et le conjoint. Sans cela, des ancêtres du XVIIe siècle sortaient pour 1801.

Ses limites : un prénom déformé n'est pas trouvé, donc lire aussi à la main les lignes d'un nom rare. Les dates de la liste doivent être celles où la personne est adulte : une liste de naissances ne convient pas.

## Et si je me suis trompé ?

`node tools/data.mjs impact S12` répond à la question : « si cette source est fausse, ou parle de quelqu'un d'autre, qu'est-ce qui tombe ? » Avec `I12`, la question porte sur une personne. La commande ne modifie rien. Elle liste :

- ce qui ne tient plus à son niveau de preuve, et ce qui tient encore par une autre source ;
- les ancêtres qui ne sont plus rattachés, et leurs autres enfants. Un ancêtre atteint par un autre chemin, comme chez des cousins mariés, est gardé ;
- les récits à relire.

Elle suit les identifiants, pas les noms écrits dans les remarques, les transcriptions et les textes. Un lien « prouvé » qui perd son acte compte comme perdu, même si un témoignage peut encore le soutenir à un niveau plus faible : c'est à vous d'en juger.

## Quel acte chercher d'abord ?

`node tools/proof.mjs` classe les filiations à prouver. Un ancêtre compte comme prouvé si **toutes** les filiations qui mènent à lui depuis le Sosa 1 sont `proven`. L'outil cherche donc l'acte qui rendrait prouvés le plus d'ancêtres. Quand un acte ne suffit pas sans le suivant, il propose la suite d'actes. Il donne 10 étapes, ou le nombre demandé, et ne modifie rien.

**Un arbre aux actes anciens bien lus peut être presque entièrement non prouvé**, parce que quelques filiations récentes tiennent à un témoignage. Commencez par les actes de naissance récents : les personnes vivantes peuvent demander le leur.

Ses limites :

- Il compte des places Sosa : un même ancêtre peut en occuper plusieurs.
- Le gain suppose que l'acte confirme les parents. S'il les dément, la lignée au-dessus est à revoir.
- Il ne sait pas si l'acte existe encore ni s'il est accessible.
- **Sa réponse nomme des personnes vivantes** : ne la partagez pas.

## Les sources qui contredisent

Quand vous gardez un fait malgré une source contraire, notez-la dans `contradictedBy`, sur l'événement ou la filiation (`nameContradictedBy` pour le nom) :

```json
"father": { "id": "I2", "level": "proven", "sources": ["S1"], "contradictedBy": ["S2"] }
```

`docs` affiche alors « contredit par S2 ». `check` refuse une source inconnue, une source à la fois pour et contre, ou une valeur qui n'est pas une liste. Le champ est facultatif ; l'explication reste dans les remarques. Il est nouveau et n'a pas encore servi dans un arbre réel.

## La lignée incertaine

Dans `docs/ancetres.md`, la dernière colonne ajoute « lignée incertaine depuis N » quand la filiation de l'ancêtre N, plus bas dans la lignée, est une hypothèse. Une phrase en tête donne le nombre de lignes concernées. Le niveau de chaque lien ne change pas, et un lien fondé sur un témoignage ne déclenche pas la marque.

**Ne pas confondre avec `proof.mjs`**, qui est plus strict :

| Filiation la plus faible de la lignée | `docs/ancetres.md` | `proof.mjs` |
|---|---|---|
| Prouvée | Pas de marque | Ancêtre prouvé |
| Témoignage | Pas de marque | Pas encore prouvé |
| Hypothèse | « Lignée incertaine » | Pas encore prouvé |

Le premier signale un doute ; le second cherche ce qui manque encore comme actes.

## Les couples parents entre eux

`docs/ancetres.md` liste les couples dont les deux membres ont un ancêtre commun **connu dans l'arbre** : les ancêtres communs les plus proches, le degré, le chemin de chaque côté et son maillon le plus faible. L'outil compare les ancêtres, pas les noms de famille. La partie n'apparaît que s'il y a au moins un couple.

Le degré se compte comme dans les dispenses de l'Église : 2e pour des cousins germains, « 3e au 4e » quand un côté a une génération de plus. Un couple absent de la liste peut être parent sans que l'arbre le sache encore. Pour s'en servir : [Les dispenses de parenté](methode.md#les-dispenses-de-parenté).

## Modifier les données

Écrivez un petit fichier dans `edits/` (ignoré par Git), relisez-le, puis passez-le à `apply.mjs`. Avec la famille fictive du modèle :

```js
export default ({ P, addPerson, event }) => {
  const id = addPerson({ sosa: [4], surname: 'MODÈLE', given: 'Zéphyr', sex: 'M', nameLevel: 'testimony', nameSources: ['S2'] });
  P('I2').father = { id, level: 'testimony', sources: ['S2'] };
  event(id, { type: 'occupation', text: 'Horloger.', level: 'testimony', sources: ['S2'] });
};
```

- Ce fichier est du code exécuté avec vos droits : ne lancez que ce que vous avez relu.
- `living` vaut `false` par défaut. Écrivez `living: true` pour une personne vivante.
- Le niveau vaut `proven` par défaut ; le contrôle le refuse si aucun acte n'est cité.

### Ajouter un premier acte

Une personne doit citer une source qui existe déjà : ajoutez donc la source d'abord, avec le numéro suivant.

```js
export default ({ F, P, addPerson, event }) => {
  F.sources.push({
    id: 'S3', kind: 'record', title: 'Acte de naissance de Paul MODÈLE', date: '1820-05-02',
    repository: 'Archives fictives', callNumber: 'FICTIF 2', view: 'vue 8', url: '',
    transcription: 'Paul, fils de Luc MODÈLE [suite illisible].', notes: '',
  });
  event('I2', { type: 'birth', date: '1820-05-02', place: 'P1', sources: ['S3'] });
  const id = addPerson({ sosa: [4], surname: 'MODÈLE', given: 'Luc', sex: 'M', nameSources: ['S3'] });
  P('I2').father = { id, level: 'proven', sources: ['S3'] };
};
```

Un nouveau lieu s'ajoute de la même façon : `F.places.push({ id: 'P2', name: '…', area: '…', lat: 46.5, lon: 2.5 })`.

## Format de `donnees.js`

Des commentaires sont possibles avant `window.FAMILY = `. Après, c'est du JSON strict, terminé par `;`. Voir [`donnees.exemple.js`](../template/donnees.exemple.js).

| Champ | Valeurs |
|---|---|
| `level` | `proven`, `testimony`, `hypothesis` |
| `kind` (source) | `record`, `testimony`, `lead` |
| `type` (événement) | `birth`, `baptism`, `marriage`, `death`, `burial`, `occupation`, `residence`, `military`, `other` |
| `date` | `1890-03-12`, `1890-03`, `1890`, `~1890`, `<1890`, `>1890` |

Identifiants : `I12` pour une personne, `S34` pour une source, `P5` pour un lieu.

| Objet | Champs |
|---|---|
| Racine | `format` (numéro du format, voir plus bas), `updated` (date des données), `persons`, `places`, `sources`, `story`, `highlights` |
| Personne | `id`, `sosa` (liste de numéros), `surname`, `given`, `sex` (`M` ou `F`), `living`, `variants` (autres orthographes), `nameLevel`, `nameSources`, `father`, `mother`, `events`, `notes` |
| `father`, `mother` | `id`, `level`, `sources` |
| Événement | `type`, `date`, `place`, `level`, `sources`, `text`, `people` (`role`, `name`, `note`, et `id` si la personne est dans l'arbre) ; pour un mariage, `spouse`, à noter chez les deux époux |
| Lieu | `id`, `name`, `area` (département, ou « Province, Pays »), `lat`, `lon` |
| Source | `id`, `kind`, `title`, `date`, `who`, `repository`, `callNumber`, `view`, `url`, `file` (chemin depuis `Arbre.html`), `transcription`, `notes` |
| `story` (récit) | `title`, `paragraphs` : `text` avec ses sources, comme `[S1]`, et `level` |
| `highlights` (destins) | `title`, `theme` (`war`, `name`, `origin`, `family`, `life`, `press`), `badge`, `date`, `persons`, `level`, `image` (une source dont le fichier est une image), `text` avec ses sources |

- `format` : `1` aujourd'hui. Il change seulement quand d'anciennes données s'afficheraient mal. S'il diffère de celui de la page, elle l'indique en haut, et `check` échoue. Sans numéro, les données sont lues au format 1, et `check` propose de l'ajouter.
- Deux sources se contredisent : gardez un événement par version.
- `contradictedBy`, sur un événement, un père ou une mère, et `nameContradictedBy` pour le nom : les sources qui contredisent une affirmation que vous gardez.
- `branch`, facultatif, pour un parent sans numéro Sosa ni parents connus : `4` à `7`, le grand-parent dont il prend la couleur. Sans ce champ, un proche prend la branche de ses parents ou de son conjoint.
- `story` et `highlights` peuvent rester vides.

La [famille de démonstration](../template/app/demo/donnees.demo.js) utilise presque tous ces champs.

## Relecture à l'aveugle

- `blind.mjs` s'appuie sur le nommage `AAAA-MM-JJ Type - NOM Prénom - Lieu.jpg`. Avec un autre format, le nom d'une personne peut apparaître dans la liste.
- Donnez au relecteur la liste et le dossier d'images, pas le chemin de la clé. Rien ne l'empêche techniquement de l'ouvrir : l'aveugle repose sur la consigne.
- Supprimez ensuite les copies, qui restent dans le dossier temporaire du système.

## Le livret

`booklet.mjs` lit un livret écrit en HTML, comme [`livret.exemple.html`](../template/livret.exemple.html). L'exemple donne un **carnet de notes généalogiques**, pas un livre qui raconte une histoire (voir [Raconter](raconter.md#un-carnet-de-notes-généalogiques)). Chaque phrase qui contient un fait porte ses sources et son niveau :

```html
<span class="f" data-s="S1" data-l="proven">Jean naît à Villefictive le 12 mars 1850.</span>
```

Un texte sans fait familial (titre, question, légende de mise en page) porte la classe `free`.

- **Il refuse** tout autre texte, titres compris, une source inconnue, un niveau inconnu, un fait « prouvé » sans acte, une image absente, un script, une image ou une feuille de style en ligne, un texte écrit dans le style (`content`), une page de hauteur fixe et `overflow: hidden`.
- **Il produit** `controle.md` : les hypothèses d'abord, puis les textes déclarés `free`, les descriptions d'images, puis toutes les phrases avec leur source.
- **Il imprime** le PDF avec Edge ou Chrome, sans ouvrir de fenêtre, et signale une page qui déborde ou un nombre de pages qui n'est pas un multiple de 4. Si `pdfimages` est installé, il signale aussi les images de moins de 300 points par pouce.

Ses limites :

- Il vérifie qu'une source est citée, pas qu'elle dit la même chose. C'est à vous de le relire dans `controle.md`.
- « Prouvé » seulement si la transcription dit le fait. Dans le premier livret, une phrase « prouvée » citait bien un acte, mais le fait était déduit d'un numéro de dossier : l'outil ne pouvait pas le voir. Une déduction est une hypothèse, sauf si une seconde source fiable explique comment lire l'information ; citer alors les deux.
- Un fait déclaré `free` par erreur passe : relisez aussi cette liste. Les années d'une chronologie, par exemple, sont des faits.
- Il ne signale ni les personnes vivantes, ni une lignée incertaine. Pour les premières, lancez `node tools/data.mjs living` et comparez avec le livret.
- Le PDF a été produit sous Windows seulement. Ailleurs, indiquez au besoin le chemin du navigateur dans `BOOKLET_BROWSER`.

## Tests

Depuis la racine de ce dépôt : `node --test "tests/*.test.mjs"`. Ils utilisent des familles fictives, dans un dossier temporaire. Les vues de `Arbre.html` s'essaient dans un navigateur.
