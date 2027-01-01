---
name: bilan
description: Tirer les leçons d'une session de recherche et les ranger au bon endroit. À utiliser après un nouveau site, après une erreur ou en fin de session.
---

# Bilan

Ranger chaque leçon à **un seul** endroit :

| Leçon | Endroit |
|---|---|
| Fonctionnement d'un site | Le skill de ce site |
| Erreur de méthode | `docs/erreurs.md` (augmenter le compteur si elle existe déjà) |
| Geste fait deux fois | Un script dans `tools/` |
| Règle générale | Une ligne dans `CLAUDE.md` |
| Repère de registre | `docs/ou-chercher.md` |

Puis :

1. Mettre à jour `docs/etat.md`, `docs/pistes.md` et `A-FAIRE.md`.
2. Vérifier que les recherches vides sont notées, avec leur sorte (lu en entier, lu en partie, pas en ligne, accès restreint, erreur du site).
3. Dire à l'humain ce qui est prouvé, ce qui reste une hypothèse et ce qu'il doit décider.

## Relecture à l'aveugle

Après une dizaine d'actes enregistrés avec leur image :

1. Si les images sont suivies par Git, faire un commit avant : l'état Git montrerait leurs noms.
2. Lancer `node tools/blind.mjs S1 S2` (ou un nombre, pour un tirage au hasard).
3. Transmettre à l'agent `relecteur` la liste et le dossier d'images. Ne pas recopier la sortie entière : elle affiche le chemin de la clé. Ne donner ni nom attendu ni lecture précédente.
4. Comparer. À chaque écart, rouvrir l'image et trancher soi-même.
5. Avant de corriger une source ou une personne, lancer `node tools/data.mjs impact <S… ou I…>` et relire tout ce qui en dépend. Corriger, ou marquer `[incertain]` si l'image ne permet pas de conclure.
6. Noter les erreurs confirmées dans `docs/erreurs.md`.
7. Supprimer le dossier temporaire créé par le script.

## Règle

N'écrire que du constaté. S'il n'y a rien à apprendre, ne rien écrire.
