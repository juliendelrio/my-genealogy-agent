---
name: rechercher
description: Mener une session de recherche généalogique, en mode court ou long. À utiliser quand l'humain demande d'avancer sur l'arbre ou sur une piste.
argument-hint: "[courte|longue] [question ou branche]"
---

# Rechercher

Demande : $ARGUMENTS

Mode : `courte` ou `longue`, selon « Modes de session » dans `CLAUDE.md`. Sans précision, `courte`. Ne jamais passer en `longue` sans que l'humain l'ait demandé.

## Préparer

1. Lire les fichiers de début de session.
2. Choisir la piste : celle que l'humain a donnée, sinon la plus prioritaire de `docs/pistes.md` qui peut avancer sans lui. Pour choisir entre plusieurs filiations à prouver : `node tools/proof.mjs`, qui classe les actes selon le nombre d'ancêtres qu'ils rendraient prouvés.
3. En mode long, poser **en une seule fois**, avant de partir, les questions déjà prévisibles : connexions, choix de copie, conditions des sites. Sans réponse, commencer par ce qui n'en dépend pas.
4. Si d'autres sessions travaillent sur l'arbre, convenir de qui prend quel site avant de commencer.

## Avancer

Pour chaque piste :

1. Formuler une question précise et vérifier « Déjà cherché ».
2. Chercher, lire, puis enregistrer chaque acte avec le skill `enregistrer-acte` avant d'ouvrir le suivant.
3. Mettre à jour `docs/pistes.md`, même si la recherche est vide, et y ajouter les nouvelles pistes.
4. Après une dizaine d'actes : relecture à l'aveugle (skill `bilan`).
5. Mode court : s'arrêter quand la question est résolue ou au premier besoin de l'humain. Mode long : passer à la piste suivante.

Ne pas remonter au-dessus d'une filiation hypothétique : chercher d'abord l'acte qui permettrait de trancher.

## Terminer

En mode long, avant de conclure qu'il n'y a plus de piste, relire une fois `docs/pistes.md` et `A-FAIRE.md` : une découverte a pu débloquer une piste mise de côté. Ne pas refaire une recherche déjà faite pour s'occuper.

Puis lancer le skill `bilan` et présenter la liste « En attente de l'humain », la plus utile en premier.
