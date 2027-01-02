# Versions de l'application

Le numéro s'affiche en bas du menu de `Arbre.html`. La plus récente est en haut.

- **1.1, 1.2…** : un ajout ou une correction. Vos données n'ont pas à changer.
- **2.0, 3.0…** : le format des données change. Le premier chiffre est toujours celui du champ `format` de `donnees.js`.

Pour reprendre une version, copiez seulement `Arbre.html` et `app/fond-de-carte.js`, pris au même tag (`app-v1.0` pour la version 1.0). Tout autre fichier à copier est indiqué dans la version.

## 1.3 (2027-01-02)

- Carte : choix d'une période. Les événements sans date, à date trop vague ou sans lieu sont comptés et listés à part.
- Carte : trajet d'une personne, d'un lieu à l'autre dans l'ordre des dates, depuis sa fiche.
- Carte : trajet d'une lignée, d'un lieu de naissance à l'autre, depuis la fiche d'un ancêtre.

## 1.2 (2027-01-02)

- Carte : chaque point prend la couleur de sa branche, comme dans l'éventail. Un lieu partagé par plusieurs branches est divisé en parts, et un clic sur la légende isole une branche.
- Carte et chronologie : un proche hors de la lignée directe, comme le frère d'un ancêtre, prend la branche de ses parents. Il était classé dans « Départ et parents ».
- Construction : le texte d'aide cite les fichiers d'où viennent vraiment les actions.

## 1.1 (2027-01-02)

- Chiffres : la catégorie « Métiers d'aujourd'hui » reconnaît plus de métiers.

## 1.0 (2027-01-02)

Première version publiée. Format des données : 1.

- Arbre en éventail, avec plusieurs choix de couleurs et un export en JPG, avec ou sans les personnes vivantes.
- Recherche et liste des personnes, fiches avec frères, sœurs et couples.
- Chiffres, chronologie, éphéméride et carte.
- Récit, destins, documents et partie « Construction ».
- Famille fictive, affichée quand `donnees.js` n'existe pas.
