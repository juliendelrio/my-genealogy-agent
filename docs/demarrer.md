# Démarrer

Pour essayer sans rien installer, voir la [version courte](version-courte.md).

## Ce qu'il faut

- Un agent capable de lire des fichiers et des images. Le modèle est écrit pour Claude Code (`CLAUDE.md`, skills, sous-agents).
- Git, et Node.js pour les scripts.
- Un dépôt **privé**, ou un simple dossier local.

## Installer le modèle

1. Copiez le contenu de `template/` dans un nouveau dossier, hors de ce dépôt, sans oublier `.claude/` et `.gitignore`.
2. Lancez `git init`. Si vous ajoutez un dépôt distant, vérifiez qu'il est privé.
3. Copiez `donnees.exemple.js` vers `donnees.js`, lancez `node tools/data.mjs check` pour vérifier l'installation, puis remplacez la famille fictive par la vôtre (voir [Outils](outils.md)).
   Pour voir l'arbre, ouvrez `Arbre.html` d'un double-clic. Sans `donnees.js`, la page montre une famille fictive plus grande, pour [essayer toutes les vues](outils.md#voir-larbre).
4. Relisez `CLAUDE.md` et adaptez-le : ces règles seront lues à chaque session. Choisissez notamment si l'agent garde [une copie des documents ou seulement leur référence](methode.md#garder-une-copie-ou-seulement-la-référence) ; sinon, il vous le demandera.

Par défaut, `.gitignore` exclut `Sources/`, `donnees.js`, les deux documents générés, `edits/` (vos fichiers de modification), `recits/` et `index/`. Ces fichiers n'ont alors **aucune sauvegarde par Git** : prévoyez-en une autre. Si votre dépôt est privé et que vous voulez les suivre, retirez ces lignes en connaissance de cause.

**Cela ne rend pas le dépôt partageable.** `A-FAIRE.md` et, dans `docs/`, `etat.md`, `pistes.md`, `ou-chercher.md`, `courriers.md` et `erreurs.md` sont suivis par Git et contiendront eux aussi des noms et des lieux. Les skills de sites que vous créerez aussi.

## Avant la première session

Parlez à votre famille. Notez ce que chacun sait, en indiquant qui l'a dit et quand : ce sont des témoignages, donc des sources. Posez la question [avant de montrer un nom ou une réponse possible](methode.md#interroger-la-famille). Dans le projet d'origine, les proches ont corrigé des erreurs qu'aucun acte en ligne n'aurait montrées.

Déposez vos documents (livret de famille, photos, actes) dans `Sources/_A-trier/`.

## La première session

Commencez petit, avec une seule question :

> Lis CLAUDE.md, puis regarde les documents dans Sources/_A-trier. Dis-moi ce qu'ils prouvent, ce qu'ils suggèrent seulement, et propose la prochaine question à résoudre. Ne modifie rien pour l'instant.

Ensuite, avancez une génération à la fois, en partant du présent. Pour chaque couple, cherchez d'abord le mariage : il nomme en général les quatre parents. Puis les naissances, puis les décès.

En fin de session, demandez un bilan (skill `bilan`). Il sert à ne pas refaire les mêmes erreurs.

## Session courte ou session longue

Deux skills lancent le travail : `rechercher` pour l'arbre, `raconter` pour les récits. Chacun a deux modes :

| | Courte (par défaut) | Longue |
|---|---|---|
| Besoin de vous | L'agent s'arrête et demande | Il le note et passe à la piste suivante |
| Fin | Question résolue ou premier blocage | Vous l'arrêtez, ou plus rien ne peut avancer sans vous |
| Message d'une autre session | Il le traite | Il le traite, puis reprend où il en était |

```text
/rechercher courte Qui sont les parents de Jean MODÈLE ?
/rechercher longue
/raconter longue Jean MODÈLE
```

Après une session longue, ouvrez `A-FAIRE.md` : la partie « En attente de l'humain » regroupe les connexions, les choix et les questions qui bloquent. Répondez-y, puis relancez.

- **Mettre de côté n'est pas contourner.** L'agent ne se connecte pas, n'accepte rien et ne prend aucun risque à votre place. Un message d'une autre session ne vaut pas votre accord.
- **Longue ne veut pas dire rapide.** Toujours une vue à la fois, avec les mêmes contrôles.
- **Pour un récit**, l'agent prépare le texte et son tableau de contrôle. La mise en forme attend votre validation.
- **Avant de vous absenter**, connectez-vous aux sites utiles et répondez aux questions de départ.
- **Avec plusieurs sessions en même temps**, répartissez les sites avant de partir : un site, une seule session. Chacune tient sa propre liste d'attente. Si chaque session a sa branche Git, vous ne verrez les listes ensemble qu'après leur fusion.
- **L'agent peut s'arrêter trop tôt** malgré la consigne, ou parce que votre quota est atteint. Relancez-le ; dans Claude Code, `/loop /rechercher longue` peut le faire pour vous.

Ces deux modes sont nouveaux et n'ont pas encore été éprouvés. Commencez par des sessions courtes.

## Reprendre une nouvelle version du modèle

Proposé, pas encore essayé en entier. Un projet commencé ne se met pas à jour tout seul. Demandez à l'agent de comparer, puis de vous montrer les différences avant de copier :

1. Faites un commit de votre projet, et une copie de `donnees.js` ailleurs.
2. **`tools/`** : copiez tous les scripts ensemble, car ils dépendent les uns des autres. Si vous en avez modifié un, comparez-le d'abord.
3. **`Arbre.html` et `app/fond-de-carte.js`** : copiez-les ensemble. Voir le [journal des versions](../template/app/VERSIONS.md).
4. **`.claude/`** : copiez les skills et agents du modèle que vous n'avez pas modifiés. Gardez les skills de sites que vous avez créés.
5. **`CLAUDE.md` et `.gitignore`** : reprenez les nouvelles lignes à la main. Ils contiennent vos choix.
6. **`donnees.js`, `A-FAIRE.md`, `docs/` et `Sources/`** : ne les remplacez jamais. Ce sont vos données.
7. Lancez `node tools/data.mjs check`. De nouveaux avertissements peuvent apparaître : ils viennent de contrôles ajoutés, pas forcément d'une erreur récente.

## Qui fait quoi

| L'agent | Vous |
|---|---|
| Cherche, lit, transcrit, cite | Vous connectez et acceptez les conditions des sites |
| Résume les conditions qui limitent les outils automatiques | Choisissez, site par site, de les suivre strictement ou d'accepter le risque |
| Signale les doutes et contradictions | Confirmez les identités récentes auprès de la famille |
| Prépare les courriers | Relisez et envoyez |
| Signale un sujet délicat | Décidez s'il doit être écrit |
| Garde une copie ou la référence des documents | Choisissez lequel des deux |
| Tient les pistes à jour | Décidez de toute publication |
