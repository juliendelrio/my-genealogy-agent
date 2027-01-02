---
name: enregistrer-acte
description: Lire, transcrire, citer et enregistrer un acte d'état civil ou paroissial. À utiliser dès qu'un acte est ouvert, avant de passer au suivant.
---

# Enregistrer un acte

1. **Repérer** l'acte dans la page : début, fin, marge, suite éventuelle sur la vue suivante.
2. **Transcrire** depuis l'image, en marquant les doutes, avant de comparer avec le nom attendu. Écrire la date en lettres avant de la convertir. Dans une liste, remplacer un « d° » ou un guillemet par le mot répété et la ligne où il est écrit en toutes lettres : `[tisserand, l. 12]` ; relire cette ligne d'abord.
3. **Contrôler** les noms avec les signatures, la marge et un autre acte de la même personne, plutôt que par une lecture plus longue du même. Comparer la date avec l'acte d'avant, l'acte d'après et le jour de la semaine s'il est écrit : une date qui recule dans le registre est à relire.
4. **Vérifier l'identité.** Si l'acte ne nomme pas les parents ou ne donne pas l'âge exact, chercher un homonyme né à moins de cinq ans d'écart, dans la commune puis les voisines. Regarder aussi les actes postérieurs et les sépultures d'enfants. Dans une liste en PDF, lire la ligne sur l'image de la page, pas dans le texte extrait. Second candidat possible ou tables non lues : hypothèse. Noter dans les remarques de la source ce contrôle, ce qui ne colle pas et, pour une hypothèse, l'acte qui permettrait de trancher, puis `Doute : lecture` (ce que l'acte dit) ou `Doute : identité` (est-ce bien notre personne), et pourquoi.
5. **Copier ou non l'image**, selon « Copie des documents » dans `CLAUDE.md`. Choix non défini, document sensible ou récent, conditions du site peu claires : demander à l'humain. Copie interdite : référence seule, et le signaler.
   - Sans image : ne pas remplir `file`, soigner la cote, la vue et le lien, et écrire « Image non conservée » et la raison dans les remarques de la source.
   - Avec image : ouvrir le fichier enregistré et y retrouver chaque mot cité. Si elle est assemblée à partir de plusieurs captures, la regarder en entier : aucune ligne ne doit manquer.
6. **Saisir** avec `node tools/apply.mjs` la source (dépôt, cote, vue, lien stable, fichier, transcription), puis chaque affirmation avec son niveau et sa source. `check` ne rattrape pas ces oublis :
   - chercher d'abord si la personne existe déjà ;
   - un mariage s'enregistre chez les **deux** époux, avec `spouse` (un oubli est signalé seulement si `spouse` est rempli d'un côté) ;
   - versions contradictoires : un événement par version ;
   - source qui contredit un fait gardé : `contradictedBy: ['S12']` sur l'événement ou la filiation, `nameContradictedBy` pour le nom, jamais dans `sources` en même temps ;
   - personne vivante : écrire `living: true`.
7. **Contrôler** : `node tools/data.mjs check`. Corriger les erreurs ; examiner les invraisemblances sans les effacer, car un acte peut surprendre et être vrai.
8. **Régénérer** les documents : `node tools/data.mjs docs`.
9. **Mettre à jour** `docs/pistes.md`.

Si l'acte contredit l'arbre : garder les deux versions et prévenir l'humain.
Si l'acte révèle un sujet délicat : prévenir l'humain avant de saisir.
