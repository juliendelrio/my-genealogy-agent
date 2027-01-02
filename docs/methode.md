# Méthode

Tous les exemples sont fictifs.

## Les niveaux de preuve

| Niveau | Il faut | Exemple |
|---|---|---|
| **Prouvé** | Un acte ou un document précis | L'acte de mariage nomme les parents |
| **Témoignage** | Une personne identifiée, une date | « Ma grand-mère m'a dit que… » |
| **Hypothèse** | Un indice, et ce qui manque pour conclure | Même nom, même village, aucun lien explicite |

Un fait est prouvé si la transcription **le dit**. Ce qu'on en déduit, par exemple d'un numéro de dossier, reste une hypothèse, sauf si une seconde source fiable, comme un guide du service d'archives, explique comment lire cette information. Citer alors les deux.

Le niveau s'attache à **chaque affirmation**, pas à la personne. On peut avoir un décès prouvé, une naissance probable et un métier connu par témoignage pour le même individu.

Un arbre en ligne est une piste, jamais une preuve : les arbres se recopient entre eux. Il faut remonter à l'acte.

Il peut tout de même aider à chercher une parenté avec une personne connue. Cherchez sur le web un nom de famille rare avec sa région. Si un arbre donne la chaîne, relisez chaque acte, puis cherchez dans vos propres actes un lien écrit, comme un témoin dit « oncle » ou « cousin ». Essayé une seule fois : le rattachement obtenu reste une hypothèse.

### Lecture ou identité

« L'acte dit Jean MODÈLE » et « c'est notre Jean MODÈLE » sont deux affirmations. La première peut être sûre et la seconde douteuse. Pour une hypothèse, écrivez dans les remarques `Doute : lecture` ou `Doute : identité`, puis pourquoi : on ne lève pas ces deux doutes de la même façon. Règle proposée, pas encore essayée.

### Une lignée vaut son lien le plus faible

Si la filiation d'un ancêtre est une hypothèse, tous ceux qui sont au-dessus de lui sont incertains **en tant qu'ancêtres**, même si chacun de leurs actes est sûr. Dans le projet d'origine, des centaines de liens « prouvés » se trouvaient au-dessus d'une hypothèse, sans aucun avertissement. Le document généré `docs/ancetres.md` l'indique maintenant : « lignée incertaine depuis N ».

### Exemple

L'acte de décès de Jean MODÈLE, à Villefictive, le dit fils de Paul MODÈLE et d'Anne EXEMPLE. La filiation est prouvée.

On trouve aussi la naissance d'un Jean MODÈLE à Villefictive, mais rien ne la relie à cet acte, et un cousin du même nom est né deux ans plus tard. Cette naissance reste une hypothèse. On note les deux candidats, ce qui ne colle pas et l'acte qui permettrait de trancher.

## Le déroulé d'une recherche

1. **Poser une question précise.** « Qui sont les parents de Jean MODÈLE ? », et non « cherche sur les MODÈLE ». Noter ce que la réponse débloque.
2. **Regarder ce qui est déjà connu**, y compris les recherches vides.
3. **Lire le skill du site** s'il existe.
4. **Passer par les tables** annuelles ou décennales pour trouver la date, puis ouvrir l'acte. Une table ou une mention marginale est un indice, pas l'acte.
5. **Lire l'acte entier** : corps, marge, signatures, vue suivante. Repérer d'abord sa place dans la page, pour ne pas transcrire son voisin.
6. **Transcrire depuis l'image**, au moment de la lecture, jamais depuis des notes.
7. **Écarter les homonymes** (voir plus bas).
8. **Citer** : dépôt, cote, vue, lien stable, et image locale s'il y en a une.
9. **Enregistrer tout de suite**, avec l'image si vous avez choisi d'en garder une copie, avant de passer à l'acte suivant. Puis lancer le contrôle.
10. **Mettre à jour les pistes**, même quand on n'a rien trouvé.
11. **Faire relire à l'aveugle** après une dizaine d'actes.
12. **Faire le bilan.**

Une piste bloquée se note, et on passe à la suivante. Le numérique d'abord, les courriers ensuite.

### Si l'acte est introuvable

Cherchez ceux des frères et sœurs : ils nomment en principe les mêmes parents, et peuvent donner un âge ou un village qui manque. Vérifiez qu'il s'agit bien de la même fratrie, et non d'homonymes ou de demi-frères et demi-sœurs.

Si cela ne suffit pas, cherchez un contrat de mariage ou un partage chez le notaire (voir [Archives notariales](notaires.md)).

#### Si l'époux était veuf, ou l'épouse veuve

Un remariage nomme souvent le conjoint décédé, mais pas les parents. Cherchez alors le **mariage précédent** : il peut les nommer.

1. Relever dans le remariage le nom du conjoint décédé, le métier et la paroisse.
2. Chercher ce premier mariage dans les tables. Elles sont souvent classées au nom du mari : pour une veuve, regarder au nom de son **premier mari**.
3. S'il y a eu plusieurs veuvages, remonter un mariage à la fois, jusqu'à celui qui nomme les parents.
4. Vérifier chaque maillon : le conjoint décédé doit porter le même nom dans les deux actes. Comparer aussi la paroisse, le métier et l'âge, et noter les écarts.

Exemple inventé : Paul MODÈLE épouse Louise EXEMPLE, « veuve d'Henri FICTIF ». Le mariage FICTIF x EXEMPLE, quelques années plus tôt, nomme les parents de Louise.

Attention : les parents trouvés sont ceux de la personne remariée, pas ceux du conjoint décédé, qui n'est pas forcément un ancêtre.

Essayé quatre fois, autour d'une même ville, au XVIIIe siècle : trois réussites et un premier mariage resté introuvable.

### Les dispenses de parenté

Un mariage ancien peut mentionner une dispense, parce que les époux étaient parents. Comparez-la aux [couples parents entre eux](outils.md#les-couples-parents-entre-eux) que l'outil trouve dans l'arbre :

- **Une dispense, mais aucun ancêtre commun connu** : il manque un lien dans l'arbre. Le degré dit à quelle hauteur le chercher : 2e, les grands-parents ; 3e, les arrière-grands-parents.
- **Un lien proche dans l'arbre, mais pas de dispense** : relisez la filiation la plus faible du chemin. Cela ne prouve pas une erreur, car le curé a pu l'omettre ou l'ignorer.

Vérifiez d'abord le mot employé : la **consanguinité** est une parenté de sang, l'**affinité** vient d'un mariage précédent. Une dispense d'affinité n'indique donc pas un ancêtre commun aux deux époux.

Essayé sur un seul arbre, sans résultat pour l'instant : une dizaine de dispenses sans lien connu, et aucune n'a encore mené à un ancêtre commun. Dans l'autre sens, un seul cas a pu être regardé, et il n'a rien tranché.

### Si la recherche est vide

« Rien trouvé » ne suffit pas. Notez ce qui s'est passé :

- lu en entier, l'acte n'y est pas ;
- lu en partie, par exemple la première page de résultats seulement ;
- pas en ligne ;
- accès restreint ;
- erreur du site : à refaire un autre jour.

Seul le premier cas permet d'écarter un registre, et encore, sous réserve d'une mauvaise lecture. Avant d'écrire « rien » pour un moteur de recherche, refaites une recherche dont vous connaissez le résultat : si elle échoue aussi, le problème vient de l'outil.

Une recherche vide dans un index n'est jamais définitive, car les index grandissent. Notez la **date** et le **nom exact de la collection**, puis refaites la recherche quand cette collection est mise à jour (voir [Repérer les nouveautés](sources.md#repérer-les-nouveautés-de-familysearch)). Cette règle est nouvelle, pas encore éprouvée.

## Interroger la famille

Posez la question **avant** de montrer un nom, une légende ou une réponse possible : « Qui est sur cette photo ? », et non « Est-ce que c'est Paul ? ». Un nom reconnu après avoir été montré est un souvenir suggéré. Notez-le comme tel : il vaut moins qu'un nom donné spontanément.

## Garder une copie ou seulement la référence

C'est à vous de choisir. L'agent pose la question une fois, avant d'enregistrer le premier document, et note la réponse dans `CLAUDE.md`.

| Choix | Ce qui est gardé | À savoir |
|---|---|---|
| **Copie locale** (conseillé) | Image, référence, transcription | Permet de relire sans rouvrir le site, et la relecture à l'aveugle. Prend de la place et demande une sauvegarde |
| **Référence seule** | Cote, vue, lien, transcription | Plus léger. Si le lien change, il faut rechercher l'acte. Pas de relecture à l'aveugle |
| **Au cas par cas** | Selon le site ou le document | Plus de questions, mais plus de contrôle |

L'agent redemande pour un document sensible ou récent, ou si les conditions du site ne sont pas claires. Si elles interdisent la copie, il garde la référence seule et vous le signale.

Le projet d'origine demandait de garder une copie de chaque acte lu, après avoir dû rouvrir des images non enregistrées. Le choix proposé ici est un ajout, pas encore éprouvé.

## Lire et transcrire

- Transcrire fidèlement. Marquer `[illisible]` ou `[incertain : Modèle / Modelle]` dès la première lecture.
- Si vous connaissez déjà le nom attendu, transcrire d'abord, comparer ensuite. Sinon, on lit ce qu'on espère lire.
- Dans un recensement, remplacer chaque guillemet de répétition (ou « idem ») par le mot qu'il répète, entre crochets, avec la ligne où ce mot est écrit en toutes lettres : « [tisserand, l. 12] ». Relire d'abord cette ligne : si elle est mal lue, toutes celles qui en dépendent sont fausses. C'est surtout utile pour le métier et l'employeur. Si on ne sait pas quel mot est répété, écrire `[incertain]`.
- Dans une liste ou un tableau en PDF, se servir du texte extrait pour trouver la page, puis lire la ligne **sur l'image de la page**. L'extraction peut décaler une colonne et donner la date de naissance du voisin. Ne retenir ni écarter personne sur le texte seul. Avec les outils Poppler : `pdftotext -table` pour chercher, `pdftoppm -r 300 -png` pour produire l'image.
- Contrôler chaque nom propre avec les signatures, la marge et, si possible, un second acte.
- Écrire la date telle qu'elle est en toutes lettres avant de la convertir en chiffres.
- Garder les variantes d'orthographe. Désigner les femmes par leur nom de naissance.
- Ne jamais modifier l'original : travailler sur une copie.

## Faire l'index d'un village

Relever tous les habitants d'un recensement permet de retrouver des voisins, des témoins ou des cousins sans rouvrir le registre. **C'est un index, pas une preuve** : rouvrir la vue avant d'enregistrer un fait.

1. **Choisir une liste assez ancienne** pour que tous les habitants soient nés il y a plus de 110 ans. Sinon, l'agent vous demande avant de commencer.
2. **Faire deux lectures séparées**, toutes les deux sur des bandes agrandies. La seconde part de la dernière ligne et remonte, sans connaître la première. Elle garde les numéros de ligne, laisse les « d° » et les guillemets tels quels, et n'accorde pas un nom avec ceux des lignes voisines.
3. **Comparer les deux lectures par un script**, ligne par ligne. Le modèle n'en fournit pas : l'agent l'écrit.
4. **Agrandir chaque écart**, puis trancher ou laisser `[incertain]`.
5. **Comparer le nombre de lignes** au total imprimé sur le recensement.
6. **Croiser avec les témoins** des actes déjà lus : leur âge sert de contrôle indépendant.

L'index reste dans le dossier `index/` du projet, ignoré par Git. Ne le publiez pas sans vérifier les conditions du service d'archives.

**Essayé une seule fois**, sur un village de quelques centaines d'habitants, à l'écriture lisible. Sur un millier de cases (nom, prénom, année), les deux lectures différaient 21 fois : 13 erreurs de la première lecture, faite sans agrandir, 1 de la seconde, faite sur des bandes agrandies trois fois, et 7 cas restés en doute. Environ trois lignes sur quatre n'avaient ni écart ni doute.

- Une erreur typique : un nom mal orthographié dans la liste, « corrigé » d'après les voisins sans le dire.
- Les lieux de naissance sont nettement moins sûrs que les noms.
- Les écarts ont été tranchés par une IA, pas par une personne. Une erreur commune aux deux lectures reste invisible.
- On ne sait pas ce qui a aidé, de l'agrandissement ou du sens de lecture : les deux n'ont pas été essayés séparément.

L'idée vient d'un [article de Steve Little](https://vibegenealogy.ai/p/build-searchable-census-index-with-ai) (en anglais, en partie payant ; seule la partie gratuite a été lue).

## Écarter les homonymes

Si l'acte ne nomme pas les parents ou ne donne pas l'âge exact, chercher dans la commune, puis dans les voisines, une autre personne du même nom née à moins de cinq ans d'écart. Regarder aussi les actes postérieurs : un enfant mort jeune ne peut pas être votre ancêtre.

Noter le contrôle. S'il reste un second candidat, ou si les tables n'ont pas été lues, on en reste à l'hypothèse.

## Quand deux sources se contredisent

Garder les deux versions, chacune avec sa source, et prévenir l'humain. Si une seule est retenue, noter la source contraire dans [`contradictedBy`](outils.md#les-sources-qui-contredisent). L'acte le plus proche de l'événement est en général le plus fiable, mais les actes se trompent aussi, notamment sur les âges et les liens de parenté. L'agent ne choisit jamais en silence.

### Compter les témoins, pas les documents

Trois documents qui disent la même chose ne font pas toujours trois preuves. Pour chaque détail, demandez-vous qui l'a donné, et s'il l'a vu. Un index, une copie, un arbre en ligne ou deux actes déclarés par la même personne font une seule voix. Règle nouvelle, pas encore éprouvée.

## Garder ou non une information

| Situation | Décision |
|---|---|
| Identité établie | Garder, avec source et transcription |
| Identité probable, homonyme possible | Hypothèse, en disant ce qui ne colle pas et quel acte permettrait de trancher |
| Contredit l'arbre | Garder les deux versions et prévenir |
| Contexte (village, métier, régiment) | Garder s'il éclaire une personne précise à une date précise |
| Recherche vide, homonyme écarté | Une ligne dans « Déjà cherché » |

## La relecture à l'aveugle

1. Si vos images sont suivies par Git (ce n'est pas le cas par défaut dans le modèle), faire un commit, pour que l'état Git ne montre pas leur nom.
2. Copier les images sous des noms neutres (`A01`, `A02`…) et garder la clé à part, avec [`blind.mjs`](outils.md).
3. Un sous-agent transcrit sans connaître ni les noms attendus ni la première lecture.
4. La session principale compare et rouvre l'image à chaque écart.
5. Si l'image ne permet pas de trancher, écrire `[incertain]`.

Ce n'est pas un contrôle indépendant complet : le relecteur est aussi une IA et peut partager les biais du premier lecteur. Deux IA d'accord ne prouvent donc pas une lecture : un mot douteux se règle avec une personne ou un autre acte.

Dans le modèle, l'agent `relecteur` peut seulement lire des fichiers. Celui du projet d'origine pouvait aussi recadrer et agrandir les images, ce qui aide sur une écriture difficile. La version restreinte protège mieux l'aveugle, mais n'a pas été éprouvée.

## Ce que l'humain ne vérifie pas

Dans le projet d'origine, l'humain **ne valide pas chaque acte un par un**. Le contrôle repose sur le script, les croisements et la relecture à l'aveugle. Le script vérifie qu'un acte est cité, pas que l'acte dit bien ce qu'on lui fait dire. Pour une filiation importante, ouvrez l'image vous-même.

## Travailler avec plusieurs agents

- Donner à chaque sous-agent une question précise et indépendante, avec les variantes du nom, ce qui est déjà cherché, le skill du site et les règles.
- Il rend un lien, une référence, une transcription, ses doutes et ses recherches vides. Il n'écrit rien dans le projet.
- La session principale rouvre chaque source avant de la garder.
- Un seul agent à la fois dans le navigateur, et un seul par site qui limite les requêtes.
- Une seule session écrit les données. Les autres travaillent dans leur worktree, avec des numéros provisoires.
