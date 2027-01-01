# Un livre qui raconte

**Proposé, pas encore essayé** : le dire à l'humain avant de commencer. Le carnet montre des documents, une note par page. Le livre se lit d'un trait : un texte suivi, des chapitres, les documents au service de l'histoire. Mêmes règles de preuve que le carnet (`SKILL.md`).

## 1. Choisir le fil

- **Une lignée, pas tout l'arbre** : cinq à huit chapitres, deux à quatre pages chacun. Les autres ancêtres vont dans un arbre à la fin.
- **Une question qui court d'un bout à l'autre**, posée par les actes : d'où vient ce nom, pourquoi ce départ, comment ce métier s'est perdu. Sans question, faire un carnet.
- **Un passage de relais** : l'enfant d'un chapitre est le personnage du suivant. Aller de l'ancien vers le lecteur, qui doit se reconnaître à la fin.
- Garder pour un chapitre quelqu'un qui a au moins trois actes parlants (situations différentes, témoins, signature, marge). Sinon, quelques lignes dans le chapitre d'un proche.
- S'arrêter avant une filiation en hypothèse, ou l'annoncer au début du chapitre : tout ce qui suit en dépend.

## 2. Faire le plan avec l'humain

Une ligne par chapitre, avant d'écrire : personne | scène d'ouverture et sa source | ce qui change dans sa vie | contexte utile et sa source | ce qu'on ignore | lien avec le chapitre suivant. Une case « scène » ou « ce qui change » vide : ce n'est pas un chapitre.

## 3. Écrire un chapitre

1. **Ouvrir sur une scène tirée d'un acte** : un mariage, un baptême, une mort loin de chez soi. Seulement ce que l'acte dit : lieu, jour, heure, qui est là, quel âge, quel métier, qui signe et qui ne sait pas. Contrôle : chaque détail de la scène se retrouve dans la transcription.
   - Une présence écrite dans l'acte est un fait. Un geste, un regard, une parole, le temps qu'il fait : non.
   - L'acte de décès place les déclarants à la mairie, pas au chevet du mort.
2. **Revenir en arrière**, puis avancer jusqu'à ce qui a changé. Dire ce qu'on comprend en rapprochant deux actes, avec son niveau de preuve.
3. **Contexte : seulement s'il touche cette personne**, à cette date et à cet endroit, avec sa propre source. Un paragraphe au plus par scène. Séparer les sujets : « à cette époque, les tisserands… » n'est pas « il travaillait ainsi ».
4. **Dire ce qu'on ne sait pas à l'endroit où le lecteur se le demande**, pas seulement à la fin. « On ne sait pas pourquoi il part » vaut mieux qu'une raison vraisemblable.
5. **Finir sur un fait** qui mène au chapitre suivant, jamais sur une morale.

Style : phrases simples, au présent ou au passé mais un seul temps par livre. Pas de liste de dates : deux ou trois par page, les autres dans une frise à la fin. Une image par scène au plus, avec la ligne utile agrandie.

## 4. Essayer un seul chapitre

Avant d'écrire le reste : le faire lire à voix haute par quelqu'un de la famille, puis lui demander de raconter ce qu'il a retenu, sans l'aider. S'il cite des dates et non une histoire, revoir le plan. Poser avant la lecture les questions encore ouvertes à cette personne.

## 5. Tenir le livre à jour

Il ne se réécrit **jamais tout seul**. Un fait nouveau ou un niveau changé : chercher son numéro de source dans le texte, proposer à l'humain les phrases à revoir, puis relancer `booklet.mjs`. Mettre la date de l'édition sur la page de titre : un exemplaire imprimé ne se corrige plus.

## Mise en page

Même HTML et même contrôle que le carnet, dans `recits/<sujet>/`. L'outil compte une `<section>` par page : un chapitre de trois pages demande trois sections, sinon il affiche « une page déborde » (simple avertissement). Aucune image créée par IA pour « illustrer » une scène.
