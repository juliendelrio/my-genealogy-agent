# Raconter à la famille

Un récit, un livret, un exposé ou un film rend les recherches vivantes. Il rend aussi une erreur plus convaincante. Ces règles servent à raconter **sans dépasser les preuves**.

Plusieurs idées viennent d'un [prompt partagé sur X par mstockton](https://x.com/mstockton/status/2138996407268675816) (en anglais), reprises avec nos mots. **Rien ici n'a encore été éprouvé.**

Dans le modèle, le skill `raconter` suit ces étapes, en [session courte ou longue](demarrer.md#session-courte-ou-session-longue).

## Avant d'écrire

1. **Interroger la famille d'abord.** Un récit montré trop tôt suggère des souvenirs (voir [Interroger la famille](methode.md#interroger-la-famille)).
2. **Demander** à qui le récit s'adresse, quelles personnes vivantes peuvent être nommées ou montrées, ce que la famille ne souhaite pas voir, et comment se prononcent les noms.
3. **Faire l'inventaire** : les personnes et leurs liens, le niveau de preuve de chaque fait, les images vraiment lisibles. L'agent propose ensuite un plan, que vous validez avant qu'il écrive.
4. **Choisir une seule histoire**, avec peu de personnages. Partir d'un acte qui pose une question, remonter dans le temps, puis revenir à cet acte à la fin.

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

## Pendant l'écriture

- Garder les mots du doute : « probablement », « d'après sa petite-fille ». Ne pas les enlever pour faire une plus belle phrase.
- N'inventer ni pensée, ni émotion, ni météo, ni dialogue. Poser deux faits côte à côte suffit souvent.
- Ne pas faire se rencontrer deux personnes sans preuve. Si les actes les placent seulement au même endroit au même moment, dire exactement cela.
- Décrire ce qui se voit sur l'acte : une correction, une signature hésitante, une note en marge.
- Montrer le doute aussi à l'image : trait plein pour un lien prouvé, pointillé pour une hypothèse, et une marque distincte pour un témoignage. Expliquer ce code au début.
- Ne pas générer, restaurer, coloriser ni animer un visage ou un document. S'il n'existe pas de photo, le dire.
- Légender honnêtement les images d'époque. Si une photo ne montre ni la famille ni sa maison, la légende le dit : une carte postale du village passe vite pour une photo de famille.
- Finir par les questions ouvertes, et demander aux proches s'ils ont des photos ou des papiers.

## Avant de partager

Un récit contient des noms, des lieux et parfois des personnes vivantes : relire [Vie privée](vie-privee.md). Vérifier aussi les conditions de réutilisation de chaque image, et noter son origine.

## Piste : un petit livre imprimé

**Idée à expérimenter plus tard.** Un livret d'une vingtaine de pages sur **une seule personne** de l'arbre, avec une idée par double page. Choisir quelqu'un qui a plusieurs actes et au moins un souvenir de famille, pas forcément l'ancêtre le plus ancien.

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

### Les étapes

1. Valider le texte avec le [tableau de contrôle](#le-tableau-de-contrôle) : une erreur imprimée ne se corrige plus.
2. Choisir l'imprimeur **avant** la mise en page finale, et suivre sa fiche technique. Certains services n'acceptent pas de PDF.
3. Essayer une double page, puis faire le livre complet.
4. Contrôler le PDF : taille, nombre de pages, polices, netteté des images.
5. Imprimer **un seul exemplaire** et le relire sur papier avant d'en commander d'autres.

L'imprimeur ou le service en ligne reçoit tout le contenu. L'agent prépare les fichiers ; c'est l'humain qui vérifie la confidentialité, obtient l'accord des personnes vivantes citées, envoie et commande.

## Piste : un film commenté

**Idée à expérimenter plus tard.** À partir des recherches, l'agent écrirait un documentaire d'une dizaine de minutes : les vrais actes à l'écran, la ligne utile éclairée, et une voix qui raconte.

- **Premier essai envisagé** : une minute, un seul acte, un zoom lent et un soulignement.
- **Outil envisagé** : [Remotion](https://www.remotion.dev/docs), qui fabrique une vidéo à partir de code. La voix demande un outil à part ; sa qualité en français et sur les noms propres reste à tester.
- **À prévoir** : des images lisibles des actes, ce qui convient mal au choix « référence seule ».
- **Confidentialité** : faire le rendu et la voix sur son ordinateur, sans rien mettre en ligne. Ce que l'agent lit est tout de même transmis au fournisseur du modèle.
