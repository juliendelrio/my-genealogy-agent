# Raconter à la famille

Un récit, un livret, un exposé ou un film rend les recherches vivantes. Il rend aussi une erreur plus convaincante. Ces règles servent à raconter **sans dépasser les preuves**.

Plusieurs idées viennent d'un [prompt partagé sur X par mstockton](https://x.com/mstockton/status/2138996407268675816) (en anglais), reprises avec nos mots. Un premier carnet a été mis en page dans le projet d'origine ; **le reste n'a pas encore été éprouvé.**

Dans le modèle, le skill `raconter` suit ces étapes, en [session courte ou longue](demarrer.md#session-courte-ou-session-longue).

## Avant d'écrire

1. **Interroger la famille d'abord.** Un récit montré trop tôt suggère des souvenirs (voir [Interroger la famille](methode.md#interroger-la-famille)). Relire d'abord les questions restées sans réponse, et les poser avant que quiconque voie le récit : il peut souffler la réponse, même dans sa liste de questions ouvertes. Sans réponse possible, retirer ce qui la soufflerait.
2. **Demander** à qui le récit s'adresse, quelles personnes vivantes peuvent être nommées ou montrées, ce que la famille ne souhaite pas voir, et comment se prononcent les noms.
3. **Faire l'inventaire** : les personnes et leurs liens, le niveau de preuve de chaque fait, les images vraiment lisibles. L'agent propose ensuite un plan, que vous validez avant qu'il écrive.
4. **Choisir une seule histoire**, avec peu de personnages. Partir d'un acte qui pose une question, remonter dans le temps, puis revenir à cet acte à la fin.

### Trouver un sujet

- **Regarder les statistiques de l'arbre** : jour des mariages, prénoms qui reviennent. Un essai a donné un récit. Dire sur combien d'actes porte le calcul, et qu'il décrit l'arbre, pas toute l'époque. Avant la Révolution, un mariage un vendredi, en carême ou pendant l'avent est rare : revoir la date dans l'acte, sans corriger d'office. L'acte peut mentionner une dispense, et la date est alors juste. (Contrôle proposé : il n'a pas encore révélé d'erreur.)
- **Croiser les dates de l'arbre avec les événements connus** (essayé avec un script jetable, absent des outils du modèle). Un script liste les ancêtres présents au bon endroit au bon moment, et ceux qui n'ont pas encore de récit. Ne garder que les dates exactes. Être là ne prouve pas avoir participé.

Pour le contexte, voir [Éclairer la vie d'un ancêtre](sources.md#éclairer-la-vie-dun-ancêtre).

## Le tableau de contrôle

Avant toute mise en forme, l'agent remplit une ligne par phrase, et vous la vérifiez :

| Phrase | Source | Niveau |
|---|---|---|
| « Jean naît à Villefictive le 12 mars 1850. » | S1, acte de naissance | Prouvé |
| « Ses parents se seraient mariés vers 1848. » | S2, récit de Zoé | Témoignage |
| « Anne est probablement sa mère. » | S2, aucun acte trouvé | Hypothèse |

Une phrase sans source est retirée. Une phrase sur un ancêtre situé au-dessus d'une hypothèse doit garder ce doute : [une lignée vaut son lien le plus faible](methode.md#une-lignée-vaut-son-lien-le-plus-faible).

Reprendre dans le tableau les identifiants des sources (`S1`, `S2`). Quand une source ou un niveau de preuve change, l'agent cherche cet identifiant et signale les phrases à revoir.

À la fin, l'agent donne aussi la **liste des « probablement »** : chaque hypothèse du récit, et ce sur quoi elle repose. Ce sont les passages à relire en premier.

**Contrôle automatique** (essayé avec un script jetable, absent des outils du modèle) : un script vérifie que chaque nombre et chaque nom du récit se trouve dans les sources citées. Il peut repérer un oubli ou une faute de frappe, mais pas un nom juste attribué à la mauvaise personne. La relecture reste nécessaire.

## Pendant l'écriture

- Garder les mots du doute : « probablement », « d'après sa petite-fille ». Ne pas les enlever pour faire une plus belle phrase.
- N'inventer ni pensée, ni émotion, ni météo, ni dialogue. Poser deux faits côte à côte suffit souvent.
- Ne pas faire se rencontrer deux personnes sans preuve. Si les actes les placent seulement au même endroit au même moment, dire exactement cela.
- Décrire ce qui se voit sur l'acte : une correction, une signature hésitante, une note en marge.
- Montrer le doute aussi à l'image : trait plein pour un lien prouvé, pointillé pour une hypothèse, et une marque distincte pour un témoignage. Expliquer ce code au début.
- Ne pas générer, restaurer, coloriser ni animer un visage ou un document. S'il n'existe pas de photo, le dire.
- Légender honnêtement les images d'époque. Si une photo ne montre ni la famille ni sa maison, la légende le dit : une carte postale du village passe vite pour une photo de famille.
- Finir par les questions ouvertes, sans y glisser de réponse possible, et demander aux proches s'ils ont des photos ou des papiers.

## Avant de partager

Un récit contient des noms, des lieux et parfois des personnes vivantes : relire [Vie privée](vie-privee.md). Vérifier aussi les conditions de réutilisation de chaque image, et noter son origine.

## Un carnet de notes généalogiques

**À l'essai.** Une note par page, un document, des phrases courtes et sourcées. Un premier carnet A5 de 20 pages a été produit en PDF dans le projet d'origine, sous Windows. Il n'a pas encore été envoyé à un imprimeur.

Son premier lecteur l'a trouvé très réussi, mais y a vu un carnet de notes, pas un livre qui raconte une histoire. C'est l'avis d'une seule personne, mais il compte : **nommer le résultat pour ce qu'il est**, dès la couverture.

Un carnet d'une vingtaine de pages sur **une seule personne** de l'arbre, avec une note par page. Choisir quelqu'un qui a plusieurs actes et au moins un souvenir de famille, pas forcément l'ancêtre le plus ancien.

### Ce qu'on peut y mettre

- **Qui est-ce pour nous ?** Un petit arbre qui va de cette personne jusqu'au lecteur.
- **Sa vie en une page** : dates, lieux, âges.
- **Ses grandes étapes** : pour chacune, un acte, sa transcription et ce qu'il apprend.
- **Ses lieux et son entourage** : carte des déplacements, parents, frères et sœurs, témoins.
- **Un détail agrandi** : une signature, une rature, une note en marge.
- **Son métier et son époque**, en séparant ce qui est général de ce qui la concerne vraiment.
- **La parole des proches**, avec leur nom, s'ils sont d'accord, et la date.
- **L'enquête** : comment on l'a retrouvée, les fausses pistes, ce qu'on ne sait pas.
- **Les sources**, puis quelques pages blanches pour les souvenirs du lecteur.

### Un format facile à envoyer à un imprimeur

L'agent produit un PDF à partir du texte et d'un modèle de mise en page : une phrase corrigée, et le livre est régénéré. Ces valeurs courantes sont un point de départ, à confirmer avec la fiche technique de l'imprimeur :

| Élément | Point de départ |
|---|---|
| Taille | A5 vertical (14,8 × 21 cm) |
| Pages | 24 ou 32 ; toujours un multiple de 4 pour un livret agrafé |
| Images | 300 points par pouce à la taille imprimée |
| Bords | 3 mm de fond perdu, textes à 10 mm du bord au moins |
| Polices | Libres et intégrées au PDF |
| Fichiers | Intérieur et couverture, souvent séparés, et un PDF léger pour la famille |

Un acte entier est peu lisible en A5 : le montrer en petit, avec la ligne importante agrandie à côté.

### Fabriquer un carnet avec `booklet.mjs`

Le modèle contient un [carnet fictif](../template/livret.exemple.html) de quatre pages et un [outil de contrôle](outils.md#le-livret) :

1. Copier l'exemple dans `recits/<sujet>/livret.html`.
2. Écrire chaque phrase avec ses sources et son niveau.
3. Lancer `node tools/booklet.mjs recits/<sujet>/livret.html --check` : l'outil refuse une phrase sans source et produit le tableau de contrôle.
4. Une fois le texte validé, relancer sans `--check` pour obtenir le PDF.

**Regarder chaque page du PDF.** Dans le premier essai, une page de hauteur fixe coupait le texte trop long sans aucune alerte. Il faut une hauteur minimale, puis comparer le nombre de pages prévu et obtenu ; l'outil le fait.

Ce PDF convient pour relire ou imprimer chez soi. Il n'a **ni fond perdu ni couverture séparée** : à ajouter si l'imprimeur les demande.

### Les étapes

1. Valider le texte avec le [tableau de contrôle](#le-tableau-de-contrôle) : une erreur imprimée ne se corrige plus.
2. Choisir l'imprimeur **avant** la mise en page finale, et suivre sa fiche technique. Certains services n'acceptent pas de PDF.
3. Essayer une double page, puis faire le livre complet.
4. Contrôler le PDF : taille, nombre de pages, polices, netteté des images.
5. Imprimer **un seul exemplaire** et le relire sur papier avant d'en commander d'autres.

L'imprimeur ou le service en ligne reçoit tout le contenu. L'agent prépare les fichiers ; c'est l'humain qui vérifie la confidentialité, obtient l'accord des personnes vivantes citées, envoie et commande.

## Piste : un livre qui raconte

**Proposé, pas encore essayé.** Le carnet montre des documents, une note par page. Le livre se lit d'un trait : un texte suivi, des chapitres, et les documents au service de l'histoire. Les règles de preuve restent les mêmes.

1. **Choisir le fil.** Une lignée, pas tout l'arbre, en cinq à huit chapitres. Une question posée par les actes court d'un bout à l'autre : pourquoi ce départ, comment ce métier s'est perdu. L'enfant d'un chapitre devient le personnage du suivant. Garder les chapitres pour ceux qui ont au moins trois actes parlants. Sans question, faire plutôt un carnet.
2. **Valider un plan avant d'écrire**, une ligne par chapitre : la scène d'ouverture et sa source, ce qui change dans la vie de la personne, le contexte et sa source, ce qu'on ignore, le lien avec la suite.
3. **Ouvrir chaque chapitre sur une scène tirée d'un acte**, dont chaque détail se retrouve dans la transcription. N'ajouter du contexte que s'il touche cette personne, avec sa propre source. Dire ce qu'on ne sait pas **à l'endroit où le lecteur se le demande**, pas seulement à la fin.
4. **Essayer un seul chapitre.** Un proche le lit à voix haute, puis raconte ce qu'il a retenu. S'il cite des dates et non une histoire, revoir le plan.
5. **Ne jamais le mettre à jour automatiquement.** Après une découverte, l'agent propose les phrases à revoir et vous validez. La page de titre porte la date de l'édition.

Le détail est dans le fichier [`livre.md`](../template/.claude/skills/raconter/livre.md) du skill `raconter`.

## Piste : un film commenté

**Idée à expérimenter plus tard.** À partir des recherches, l'agent écrirait un documentaire d'une dizaine de minutes : les vrais actes à l'écran, la ligne utile éclairée, et une voix qui raconte.

Le même risque existe que pour le carnet : des actes montrés l'un après l'autre donnent des notes filmées, pas une histoire. Décider d'abord lequel des deux on veut ; pour une histoire, commencer aussi par un plan.

- **Premier essai envisagé** : une minute, un seul acte, un zoom lent et un soulignement.
- **Outil envisagé** : [Remotion](https://www.remotion.dev/docs), qui fabrique une vidéo à partir de code. La voix demande un outil à part ; sa qualité en français et sur les noms propres reste à tester.
- **À prévoir** : des images lisibles des actes, ce qui convient mal au choix « référence seule ».
- **Confidentialité** : faire le rendu et la voix sur son ordinateur, sans rien mettre en ligne. Ce que l'agent lit est tout de même transmis au fournisseur du modèle.
