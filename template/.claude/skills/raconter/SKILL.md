---
name: raconter
description: Préparer un récit, un livret ou un film à partir des recherches, en mode court ou long. À utiliser quand l'humain veut raconter une personne ou une branche à la famille.
argument-hint: "[courte|longue] [personne ou branche]"
---

# Raconter

Demande : $ARGUMENTS

Mode : `courte` ou `longue`, selon « Modes de session » dans `CLAUDE.md`. Sans précision, `courte`. Ne jamais passer en `longue` sans que l'humain l'ait demandé.

Suivre « Récits » et « Vie privée » dans `CLAUDE.md`. Ne faire aucune nouvelle recherche : un trou dans l'histoire se dit dans le récit, et devient une piste dans `docs/pistes.md`. Ne pas modifier `donnees.js`.

Écrire dans `recits/<sujet>/`, ignoré par Git.

## Ce que ce skill sait produire

Un **carnet de notes généalogiques** : une note par page, un document, des phrases courtes et sourcées. Le nommer ainsi dès la couverture ; ne pas le présenter comme le récit d'une vie.

Si l'humain veut un **livre qui raconte une histoire** : lui dire que ce n'est pas encore éprouvé, puis suivre [`livre.md`](livre.md), en commençant par le plan et un seul chapitre. Pour un film : pas éprouvé non plus, travailler d'abord un plan avec lui. En mode long, noter la demande dans « En attente de l'humain ».

## Étapes

1. **Inventaire** : personnes et liens, niveau de preuve de chaque fait, images vraiment lisibles.
2. **Questions à l'humain** : à qui le récit s'adresse, qui peut être nommé ou montré, ce qu'il faut éviter, comment se prononcent les noms, si la famille a déjà été interrogée. Relire dans `A-FAIRE.md` et `docs/pistes.md` les questions à la famille restées sans réponse, et signaler celles que le récit pourrait souffler.
3. **Plan** : une seule personne ou une seule histoire, peu de personnages, les actes sur lesquels elle repose.
4. **Texte**, avec le tableau de contrôle : chaque phrase, l'identifiant de sa source, son niveau. Pour un livret : copier `livret.exemple.html` dans `recits/<sujet>/livret.html`, puis `node tools/booklet.mjs <fichier> --check`. Ne déclarer `free` que ce qui ne contient aucun fait.
5. **Liste des hypothèses** du récit et ce sur quoi elles reposent.
6. **Mise en forme**, seulement après validation du texte et du tableau par l'humain. Pour un livret : la même commande sans `--check`, puis regarder chaque page du PDF.

## Selon le mode

- **Court** : s'arrêter après les questions, après le plan, puis après le texte, pour faire valider chaque étape.
- **Long** : noter les questions dans « En attente de l'humain » et continuer jusqu'à la fin de l'étape 5, en marquant le plan et le texte `À VALIDER`. Sans réponse, ne nommer ni montrer aucune personne vivante et laisser de côté les sujets délicats. Passer ensuite au récit suivant **déjà demandé** par l'humain ; ne pas en inventer d'autres. L'étape 6 attend toujours sa validation.
