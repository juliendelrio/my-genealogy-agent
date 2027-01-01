# Archives départementales : les sites déjà essayés

**Dernière vérification : entre fin décembre 2026 et le 1er janvier 2027**, dans Chrome. Ce sont des notes d'usage : les sites changent, et cette liste n'est ni complète ni un classement.

Les conditions d'utilisation n'ont pas été analysées. **Lisez celles de chaque site avant d'y faire travailler un agent.** « Aucune condition affichée » veut seulement dire que rien n'est apparu à l'ouverture. Si un site refuse les requêtes automatiques, n'essayez pas de contourner ce refus ; en cas de doute, demandez au service d'archives.

Les conseils communs à toutes les visionneuses sont dans [Sources](sources.md#archives-départementales).

| Département | Site | À l'ouverture, pour l'humain |
|---|---|---|
| [Aude](#aude) | mdr.aude.fr | Rien d'affiché. **Refuse les requêtes automatiques hors navigateur** |
| [Calvados](#calvados) | archives.calvados.fr | Conditions à accepter. **Refuse les requêtes automatiques hors navigateur** |
| [Cher](#cher) | archives18.fr | Contrôle anti-robot, cookies |
| [Creuse](#creuse) | archives.creuse.fr | Intervention humaine nécessaire. **Refuse les requêtes automatiques hors navigateur** |
| [Hauts-de-Seine](#hauts-de-seine) | archives.hauts-de-seine.fr | Non noté. **Refuse les requêtes automatiques hors navigateur** |
| [Lot-et-Garonne](#lot-et-garonne) | lotetgaronne.archives.prismia.fr | Avis de protection des données |
| [Nièvre](#nièvre) | archives.nievre.fr | Conditions de réutilisation. **Refuse les requêtes automatiques hors navigateur** |
| [Oise](#oise) | ressources.archives.oise.fr | Conditions, qui reviennent parfois |
| [Paris](#paris) | archives.paris.fr | Rien d'affiché |
| [Pas-de-Calais](#pas-de-calais) | archivesenligne.pasdecalais.fr | Non évalué |
| [Seine-et-Marne](#seine-et-marne) | archives-en-ligne.seine-et-marne.fr | Rien d'affiché |
| [Seine-Maritime](#seine-maritime) | archivesdepartementales76.net | Rien d'affiché |
| [Val-de-Marne](#val-de-marne) | archives.valdemarne.fr | Licence, page anti-robot possible |
| [Val-d'Oise](#val-doise) | archives.valdoise.fr | Licence à accepter |
| [Yvelines](#yvelines) | archives.yvelines.fr | Page anti-robot |

## Aude

- **Contenu** : état civil jusqu'en 1922, recensements de 1836 à 1936, matricules militaires.
- **Accès** : les requêtes automatiques hors navigateur sont refusées.
- **Chercher** : 20 résultats par page, et la page 2 s'ouvre mal. Resserrer les années, mais pas à une seule : un registre pourrait être masqué.
- **Ouvrir** : le titre d'un résultat mène à une notice, l'icône ouvre l'image. Vérifier la cote affichée en haut.
- **Piège** : si « Le serveur n'a pas pu fournir la partie d'image » s'affiche, valider avec Entrée, puis réessayer.

## Calvados

- **Accès** : les conditions s'affichent avant l'ouverture d'un registre. C'est à l'humain de les accepter.
- **Citer** : lien stable `ark` et numéro de « média », l'équivalent de la vue.

## Cher

- **Accès** : le contrôle anti-robot revient à l'humain. Les cookies de statistiques peuvent être refusés.
- **Chercher** : pas de lien direct vers un registre. Partir de la liste, avec les filtres Commune et Année.
- **Piège** : les années s'ajoutent. Retirer l'ancienne avant d'en saisir une autre.
- **Lire** : attendre une dizaine de secondes après un changement de vue.

## Creuse

- **Chercher** : il existe un index des noms, collaboratif et incomplet. Une absence n'y prouve rien.
- **Piège** : chaque orthographe y est séparée, particule comprise (« DUMODÈLE » et « DU MODÈLE »). Les essayer une par une : le joker `*` n'a rien donné lors de notre essai.
- **Lacunes** : les dates annoncées pour un registre peuvent cacher des trous de plusieurs années. Certains registres ne suivent pas l'ordre des années : quelques vues au hasard ne suffisent pas pour conclure.
- **Notaires** : certains répertoires sont en ligne. Celui que nous avons lu donne une ligne par acte, sans parents ni village. Il sert à trouver la date, puis à demander la minute. Voir [Archives notariales](notaires.md).

## Hauts-de-Seine

- **Chercher** : pour la commune essayée, il y a une cote par année et par type d'acte. Elle augmente de 1 par an, ce qui aide à trouver l'année voulue. À vérifier pour les autres communes.

## Lot-et-Garonne

- **Contenu** : état civil et tables, de 1793 à 1918 environ.
- **Lire** : effacer le numéro de page avant d'en saisir un autre, sinon les chiffres s'ajoutent.
- **Limite** : l'accès direct aux images demande une autorisation. Rester dans la visionneuse.

## Nièvre

- **Accès** : les requêtes automatiques hors navigateur sont refusées.
- **Citer** : les liens stables `ark` ouvrent directement la bonne vue. Les garder dans la source.
- **Lire** : microfilms à fond noir, parfois deux pages par vue.

## Oise

- **Contenu** : registres clos avant 1926, tables décennales de 1803 à 1942, recensements, matricules militaires.
- **Lacunes** : importantes dans certains arrondissements, à cause notamment de registres brûlés en 1940. Les collections communales comblent parfois une lacune, et des tables décennales existent parfois sans les actes.
- **Accès** : fermer le bandeau des conditions vaut acceptation. C'est à l'humain de le faire.
- **Chercher** : par commune seule. Commune et année ensemble ne donnent rien.
- **Collections** : une commune peut avoir des registres dans plusieurs séries (`3E`, `5MI`, `1MI`, `EDT`). Les regarder toutes avant de conclure à une lacune.
- **Citer** : le lien `registre.html?id=…` ouvre le registre, pas la vue. Noter la cote et la vue à côté.
- **Lire** : attendre 6 à 8 secondes à l'ouverture. La liste déroulante donne les repères d'années, et la vue 1 la cote et les lacunes.
- **Piège** : trop de vues à la fois sature le serveur. Si une vue est vide, réessayer plus tard.
- **Recensements** : celui de 1936 donne le nom de naissance des épouses, ce que ceux de 1921 à 1931 ne font pas toujours. En ville, les rues sont parfois par ordre alphabétique, avec les hôpitaux et prisons à la fin.

## Paris

- **Contenu** : naissances de 1860 à 1924, mariages de 1860 à 1950, décès de 1860 à 1986, tables des décès jusqu'en 1984.
- **Chercher** : le filtre par date rend les 20 arrondissements dans l'ordre. Penser à la page suivante.
- **Citer** : pas de lien direct vers un acte. Noter l'arrondissement, la date et la cote.
- **Piège** : une mention marginale peut se tromper de date. Ouvrir l'acte cité.

## Pas-de-Calais

Le site était en maintenance à chaque essai, y compris ceux d'un second projet le 31 décembre 2026. Il n'a pas été évalué. Des liens stables `ark` existent.

## Seine-et-Marne

- **Chercher et lire** : même logiciel et mêmes gestes que pour l'[Aude](#aude).
- **Lacunes** : certaines périodes manquent selon la commune.
- **Notaires** : dictionnaires et une partie des répertoires en ligne, voir [Archives notariales](notaires.md#seine-et-marne).

## Seine-Maritime

- **Chercher** : saisir la commune, puis utiliser le bouton « Rechercher » du bas.
- **Lacunes** : une période annoncée comme non numérisée peut contenir des registres. Vérifier par commune.
- **Lire** : un acte peut commencer sur la page de gauche et finir à droite.

## Val-de-Marne

- **Accès** : la licence et la page anti-robot reviennent à l'humain, avant toute action de l'agent.
- **Chercher** : filtres Commune et Types de documents.

## Val-d'Oise

- **Accès** : la licence revient à l'humain, avant l'ouverture d'un registre.
- **Lire** : dans les registres révolutionnaires, naissances, mariages, divorces et décès peuvent se suivre par sections. Chercher les pages de titre avant de lire acte par acte.
- **Lire** : sur une écriture serrée, zoomer par demi-page. La page entière ne suffit pas pour repérer un nom.

## Yvelines

- **Accès** : la page anti-robot revient à l'humain.
