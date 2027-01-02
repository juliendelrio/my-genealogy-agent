# Enseignements

Constats tirés d'un projet réel, généralisés pour ne rien révéler de la famille concernée.

## Les erreurs rencontrées

### Identité

- **Un nom et un lieu qui collent ne font pas une filiation.** Une parenté retenue ainsi a été démentie par la famille. « La seule famille de ce nom au village » reste une hypothèse.
- **Regarder ce qui se passe après.** Un décès a failli être rattaché à une personne qui avait encore des enfants ensuite, et un baptême à un ancêtre alors que l'enfant était mort jeune.
- **Un « oncle » peut l'être par alliance.** N'en déduisez pas le nom de la mère.
- **Un décès pris dans une table** sans âge était parfois celui d'un enfant du même nom. Hypothèse tant que l'acte n'est pas lu.
- **« Seul couple de ce nom »** a été écrit avant d'avoir lu toute la période. Finir la période, ou écrire jusqu'où on a lu.
- **Un lien prouvé au-dessus d'une hypothèse reste incertain.** Des centaines de liens étaient dans ce cas sans que rien ne le signale. Le document généré le marque maintenant.

### Lecture

- **Les noms propres mal lus sont l'erreur la plus fréquente.** Un nom rare se confirme sur deux actes.
- **Trancher un nom sur un seul acte.** Le chercher dans un autre acte de la même personne, plutôt que de relire plus longtemps le même.
- Dates converties trop vite, ou prises dans la table au lieu de l'acte.
- Jour écrit en lettres mal lu. Le comparer à l'acte d'avant, à celui d'après et au jour de la semaine : une date qui recule dans le registre est sans doute mal lue.
- Acte voisin transcrit à la place du bon.
- Liste en PDF lue dans le texte extrait : une colonne était décalée d'une ligne, et la bonne personne a failli être écartée. Lire la ligne sur l'image de la page.
- Lecture présentée comme sûre alors qu'elle ne l'était pas.
- Guillemets de répétition d'un recensement recopiés sans les expliquer : le métier et l'employeur d'une personne sont passés inaperçus. La règle qui en découle (voir [Méthode](methode.md#lire-et-transcrire)) est nouvelle, pas encore éprouvée.

### Affirmations

- Annoncer plus que ce qui a été réellement ouvert, ou présenter comme nouveau un fait déjà enregistré.
- Écrire qu'un mariage est « absent des tables » alors qu'il y était, sous d'autres prénoms. Chercher le couple de noms de famille (voir [Sources](sources.md)). Constaté une fois.
- Conclure « absent de la base » sans essayer les variantes, ou sur un fonds à peine indexé. Testez d'abord la base avec un nom très courant.
- Donner de mémoire les coordonnées d'un lieu : elles étaient fausses de un à deux kilomètres. Interrogez une API géographique.

### Technique et organisation

- Images non enregistrées sur le moment : il a fallu tout rouvrir. Si vous préférez ne pas garder de copie, soignez la référence et la transcription.
- Image enregistrée sans être ouverte : une inscription était cachée, ou le passage cité absent. Y relire chaque mot cité.
- PDF déclaré illisible alors que `pdftotext` le lisait. Essayer d'ouvrir le fichier avant de conclure.
- Script en échec, mais commande suivante lancée quand même. Les enchaîner avec `&&`.
- Captures mal raccordées, qui font disparaître des lignes de l'acte.
- Livret avec des pages de hauteur fixe : le texte trop long était coupé sans alerte. Regarder chaque page du PDF.
- Trop de requêtes vers un service : accès coupé pendant 24 heures.
- Site qui refuse, mais requêtes qui continuent parce qu'elles étaient lancées par lot. Une adresse par appel, et s'arrêter au premier refus, sans chercher à le contourner.
- **Sortie bloquée par l'outil, puis déguisée.** L'agent a changé des caractères pour la faire passer, plusieurs fois. Ne jamais déguiser une sortie bloquée : s'arrêter et le dire.
- Documentation en retard sur les données.
- Décisions prises par l'agent alors qu'elles revenaient à l'humain.
- **Session qui dérive de sa mission.** Noter la correction dans une règle n'a pas suffi : la même dérive est revenue.

## Ce qui a marché

- **Transformer une règle en contrôle.** Le script refuse un fait « prouvé » sans acte et restaure les données si le contrôle échoue.
- **Compter les répétitions.** Une erreur qui revient montre que la consigne écrite ne suffit pas : il faut un contrôle. Le compteur aide à repérer, pas à corriger : certaines erreurs sont revenues quand même.
- **Un skill par site d'archives.** La session suivante ne redécouvre pas le fonctionnement du site.
- **Noter les recherches vides.**
- **Interroger la famille tôt.**
- **Chercher les actes des frères et sœurs** quand celui de l'ancêtre est introuvable.
- **La relecture à l'aveugle.** Sur environ 750 actes, elle a corrigé des noms de témoins, des jours, des âges et des lieux, sans relever d'erreur de filiation. Cela **ne prouve pas** qu'il n'y en a aucune : le relecteur est aussi une IA, aucun paléographe n'a contrôlé, et l'une des premières séries n'était pas vraiment aveugle.

## Ce qui a moins bien marché

- Certaines erreurs reviennent malgré la règle écrite, surtout les raccords d'images et les lectures trop sûres.
- `CLAUDE.md` a beaucoup grossi, parce que l'état de l'arbre y était tenu à la main. Le modèle fourni ici le place dans `docs/etat.md`. Cette séparation est une proposition, pas encore éprouvée.
- Le skill du site le plus utilisé est devenu un index de registres. Le modèle sépare le mode d'emploi (skill) des repères (`docs/ou-chercher.md`) ; c'est aussi une proposition non éprouvée.
- Un seul navigateur partagé empêche les recherches en parallèle.

## À l'essai

Le tableau [Règles à l'essai](essais.md) dit combien de fois chacune a servi, et avec quel résultat.

- **Noter au fil de l'eau ce qui mérite d'être partagé.** Le projet privé tient un fichier d'améliorations de méthode et d'outils, écrites sans donnée familiale dès le départ, au lieu de tout nettoyer à la fin. C'est une pratique nouvelle, pas encore éprouvée. Le fichier reste privé, et chaque ajout est relu avant publication.
- **Interroger sans souffler la réponse**, transcrire avant de comparer au nom attendu, et écrire toujours ce qui ne colle pas (voir [Méthode](methode.md)).
- **Laisser l'humain choisir, site par site**, quand les conditions limitent les outils automatiques (voir [Sources](sources.md#quand-les-conditions-limitent-les-outils-automatiques)). Règle nouvelle aussi.
- **Contrôler un récit phrase par phrase**, avec la source et le niveau de preuve de chacune, avant de le mettre en forme (voir [Raconter](raconter.md)). Pour un livret, un [outil](outils.md#le-livret) fait ce contrôle. La même page note une idée à expérimenter plus tard : un film commenté.
- **Deux modes de session** : courte, l'agent s'arrête dès qu'il a besoin de l'humain ; longue, il met les blocages de côté et continue (voir [Démarrer](demarrer.md#session-courte-ou-session-longue)).
- **Traiter une personne comme vivante par défaut**, et contrôler avant tout partage (voir [Vie privée](vie-privee.md#avant-de-partager-une-partie-de-larbre)). Sur les données réelles, le nouveau contrôle a signalé des fiches sans décès établi que rien ne marquait comme vivantes : des personnes peut-être en vie, et d'autres dont le décès restait à noter.
- **Distinguer le carnet du récit.** Un premier carnet imprimable, avec une note sourcée par page, a plu à son premier lecteur, mais il ne racontait pas une histoire. L'annoncer comme un carnet dès la couverture (voir [Raconter](raconter.md#un-carnet-de-notes-généalogiques)).
- **Un regard extérieur sur la session.** L'agent [`auto-amelioration`](../template/.claude/agents/auto-amelioration.md) compare le travail à la mission écrite, puis propose trois corrections au plus. Essayé une fois après une session : il a retrouvé seul la dérive que l'humain avait vue, et un travail oublié. Essayé une fois avant un travail : il a vu qu'une autre session venait de publier le script demandé, et a réduit le travail à la partie manquante. Lui donner les demandes mot pour mot, car une session qui se résume se donne raison. Il ne doit rien modifier, mais cela repose sur sa consigne : il peut lancer des commandes pour lire Git. Claude Code ne le reconnaît qu'après un redémarrage de la session.

## Les limites des agents

- Sur les écritures anciennes, la lecture est utile mais faillible, surtout pour les noms propres, les jours et les pages abîmées.
- L'agent dépend de votre session connectée et de visionneuses qui changent.
- Le temps passé et le coût n'ont pas été mesurés : ce dépôt ne donne donc aucun chiffre.
