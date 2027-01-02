# Sources

Ces remarques viennent de l'usage, à un moment donné. Les accès et les conditions changent : **lisez les conditions de chaque site avant d'y faire travailler un agent.** Si elles limitent les outils automatiques, c'est à vous de [choisir](#quand-les-conditions-limitent-les-outils-automatiques). Ce document n'est pas un avis juridique.

## Quand les conditions limitent les outils automatiques

L'agent s'arrête, résume ce que disent les conditions, avec le lien et leur date, puis vous demande de choisir :

- **les suivre strictement** : l'agent ne fait pas ce qu'elles interdisent, et vous le faites à la main si c'est permis ;
- **accepter le risque** : l'agent continue, et vous assumez les conséquences, par exemple la perte de l'accès au site. Accepter le risque ne rend pas l'usage permis.

Il note votre réponse dans le skill du site, avec la date, et ne repose pas la question, sauf si les conditions changent. Le choix vaut pour un seul site.

Il ne couvre jamais :

- la publication du contenu ;
- le contournement d'une protection ou d'un contrôle anti-robot ;
- l'aspiration d'un registre entier.

**Exemple : FamilySearch.** Ses [conditions](https://www.familysearch.org/en/legal/terms) (version du 1er septembre 2023, lue le 1er janvier 2027) autorisent à consulter, télécharger et imprimer pour un usage personnel et non commercial. Sans accord écrit, elles interdisent d'utiliser un logiciel pour télécharger en masse ou extraire le contenu, et de le republier. Le site peut suspendre ou retirer l'accès. L'IA n'y est pas mentionnée : ce silence ne vaut pas autorisation.

**Images FamilySearch avec un cadenas.** Le compte ne suffit pas toujours. Noter le numéro de film et le numéro de groupe d'images (DGS), puis essayer depuis un centre FamilySearch ou une bibliothèque affiliée. Se renseigner avant de se déplacer.

## Services nationaux français

| Service | Utile pour | À savoir |
|---|---|---|
| Fichier des décès INSEE, via matchID | Décès depuis 1970 | API publique, accès anonyme limité. Une piste, pas une preuve |
| FamilySearch | Registres numérisés et index | Compte gratuit. Conditions qui limitent les logiciels : voir l'exemple ci-dessus. Index parfois faux : ouvrir l'image. Certains boutons écrivent dans l'arbre public : ne pas y toucher |
| Mémoire des hommes | Morts pour la France, journaux d'unités | Un soldat revenu vivant n'a pas de fiche de mort pour la France |
| [Grand Mémorial](https://www.culture.gouv.fr/rechercher-une-publication-du-ministere-de-la-culture/bases-de-donnees/grand-memorial) | Matricules militaires de plusieurs départements à la fois, classes 1887 à 1921 | Sans connexion. Premier essai, sur très peu de cas : des soldats déjà connus ont été retrouvés, avec la bonne cote. Un soldat revenu vivant peut y figurer. Un mort pour la France peut avoir deux fiches, Armée et département. Certaines bases départementales sont très petites : une absence ne prouve rien |
| Socface, sur FranceArchives | Recensements de 1836 à 1936, par nom | Utile quand la commune est inconnue. Lecture automatique, avec des pièges : voir [Chercher dans Socface](#chercher-dans-socface) |
| RetroNews | Presse ancienne | Recherche simple gratuite, filtres payants. Requêtes courtes : deux mots en général, ou un nom complet entre guillemets, avec ses variantes. Certains quotidiens ont une rubrique d'état civil qui donne les décès du jour avec l'âge. Lire l'image, pas le texte automatique |
| Gallica | Livres, annuaires, presse | Peu pratiqué. **Refuse les requêtes automatiques hors navigateur** (constaté fin décembre 2026) |
| Archives nationales | Instruments de recherche, notaires de Paris | Certaines copies sont payantes. Les minutes de notaires cherchées n'avaient qu'une notice en ligne. Une notice peut se tromper : l'une donnait un mauvais prénom au père de la mariée. Lire l'acte |
| Légifrance / Journal officiel | Textes officiels | Contrôle anti-robot sur les PDF : l'humain les télécharge |
| Geneanet, Filae | Pistes | Remonter toujours à l'acte. Geneanet a aussi des registres en images : une minute de notaire parisien, absente en ligne aux Archives nationales, y était lisible |
| geo.api.gouv.fr | Coordonnées des communes | À préférer à la mémoire de l'agent |
| [FranceArchives](https://francearchives.gouv.fr/article/37865/) | Débuter, trouver le bon service | Voir aussi la [liste de l'état civil numérisé](https://francearchives.gouv.fr/38170/) |

## Archives départementales

Il n'y a pas de portail unique : voir les [fiches des sites déjà essayés](archives-departementales.md). D'un site à l'autre, vous pouvez rencontrer une licence à accepter, un refus des robots ou une page de vérification. Dans tous ces cas, l'agent s'arrête et vous laisse la main. Un refus des robots ou une page de vérification ne se contourne pas. Ouvrir le site dans votre navigateur ne rend pas permis un usage que ses conditions interdisent.

Chargez une vue à la fois et n'aspirez pas un registre entier. Attendez-vous à des lacunes : registres détruits ou non numérisés.

### Conseils valables sur la plupart des visionneuses

- À la première ouverture, ne rien faire d'autre que regarder : des conditions ou une vérification peuvent s'afficher. Fermer un bandeau peut valoir acceptation.
- Passer par la table annuelle, sinon la table décennale, puis l'acte.
- Dans une table de mariages, chercher **les deux noms de famille ensemble**, quels que soient les prénoms : le couple a pu se marier sous d'autres prénoms que ceux de tous les jours. Ce n'est qu'une piste, car deux frères ont pu épouser deux sœurs. Il faut un autre document pour relier les prénoms, par exemple un recensement où vivent ensemble des enfants nés sous les deux séries de prénoms.
- Le numéro de vue diffère souvent du numéro d'image. Vérifier le décalage sur un acte connu.
- Attendre le chargement complet avant de capturer, puis vérifier que l'acte est entier. Un acte peut commencer sur une page et finir sur la suivante.
- Si une recherche ne donne rien, essayer moins de filtres : commune seule, puis années. Vérifier aussi que les anciens filtres sont bien effacés et qu'il n'y a pas de page suivante.
- Noter la cote, la vue et le lien stable quand il existe. Sinon, noter de quoi retrouver l'acte à la main.
- Une vue vide ou une erreur du serveur : attendre et réessayer plus tard, sans insister.
- Le titre d'un registre peut être faux ou incomplet. Regarder le début, le milieu et la fin, et noter les années réellement présentes.
- Une lacune annoncée n'est pas toujours exacte, et une collection communale peut la combler.
- Mariage introuvable : lire les publications dans la commune de l'autre époux.

Notez ce que vous constatez dans un skill par site, à partir du [modèle fourni](../template/.claude/skills/site-modele/SKILL.md).

## Repérer les nouveautés de FamilySearch

FamilySearch ajoute et complète régulièrement ses collections : un nom absent un mois peut apparaître le suivant.

- La [liste complète des collections](https://familysearch.org/search/collection/list) se trouve sur le site.
- Le blog [The Ancestor Hunt](https://theancestorhunt.com/blog/familysearch-new-and-updated-collections-december-1-31-2026/) (en anglais) a publié la liste des collections ajoutées ou mises à jour en décembre 2026. Elle ne distingue pas les ajouts des mises à jour et ne donne pas le nombre d'actes.

Si une collection où vous n'aviez rien trouvé y figure, refaites la recherche. Les années du titre ne garantissent pas que tout est indexé, ni que les images sont accessibles.

## Chercher dans RetroNews

- **Partir de la plus petite commune connue.** Chercher le nom avec elle : les résultats sont moins nombreux et plus utiles qu'avec une ville, où les homonymes dominent.
- **Penser à la presse locale.** Un journal consulté donnait aussi, commune par commune, les tirages au sort, les conseils de révision, les prix agricoles et les annonces.
- **Regarder aussi l'après-guerre.** Un titre local de cette période y a été trouvé, avec des photos légendées. Une photo peut aider la famille à écarter un homonyme (piste pas encore éprouvée) ; sa réponse est un témoignage. Attention aux personnes encore vivantes.
- **Penser aux médailles du Journal officiel.** Au début du XXe siècle, les listes de médailles d'honneur des sapeurs-pompiers nomment de simples villageois, avec prénom, grade et commune, classés par département. Recherche qui a marché : « sapeur », la commune et « subdivision ». La raison de la médaille est dans l'arrêté en tête de liste, parfois des dizaines de pages avant. Sans âge ni métier, l'identité reste une hypothèse à confirmer par un acte ou un recensement.
- **Chercher les listes de noms.** État civil hebdomadaire des bourgs, comptes d'épargne oubliés, civils rapatriés pendant la Première Guerre mondiale, médailles du travail, élections contestées : de simples habitants y sont nommés. Comme pour les médailles, un nom seul reste une hypothèse.
- **Chercher le patron.** Quand un recensement donne l'employeur, chercher son nom avec la commune, décennie par décennie, puis avec « grève » ou « incendie ».
- **Un résultat vide ne prouve rien.** La couverture est inégale selon les départements, et plusieurs recherches avec une petite commune n'ont rien donné.

## Chercher dans Socface

Socface est un index des recensements de 1836 à 1936, lu par une machine et ouvert dans la [base de noms de FranceArchives](https://francearchives.gouv.fr/basedenoms). **Premier essai le 2 janvier 2027**, sur une quinzaine de foyers déjà lus sur l'image. C'est trop peu pour donner un taux d'erreur.

**Ce qui a été constaté**

- La plupart des foyers sortent avec la bonne orthographe du nom, souvent en partie seulement. Quelques-uns sont restés introuvables, même quand l'image est bien lisible.
- La page indiquée était juste dans tous les cas vérifiés. Le suffixe `-1` ou `-2` désigne la page de gauche ou de droite.
- Le ménage est complet dans la plupart des notices ouvertes, parfois avec un voisin en trop.

**Chercher**

- Le lieu accepte une commune, un département entier, ou rien.
- Saisir le début du nom suivi de `*` : dans un essai, tout le foyer est sorti, contre une partie seulement avec le nom exact. Le joker `?` au milieu n'a rien donné.
- Nom introuvable : essayer le prénom, la commune et l'année.
- Ouvrir un membre du foyer montre les autres, même si leur nom est mal lu.
- Regarder le nombre total de résultats : il y en a 100 par page.
- Le lien mène au site des archives, pas à l'image. Y refaire la recherche avec la commune, l'année, la cote et la page.

**Pièges**

- Le nom de famille peut changer d'une ligne à l'autre dans un même foyer. En haut de page, le nom de la commune peut remplacer celui d'une personne.
- La nationalité indiquée peut être fausse. Ne pas s'y fier.
- Les prénoms et les lieux de naissance sont souvent déformés. Les années de naissance comparées étaient justes.
- À Paris, l'« âge » d'une notice semblait être l'année de naissance à deux chiffres. Pas vérifié sur l'image.

**Ce qu'on peut en conclure**

- Une notice est une piste : ouvrir l'image du recensement avant d'enregistrer quoi que ce soit.
- Une absence ne prouve rien : le nom a pu être mal lu, ou le département manquer. D'après le site, il n'y avait rien pour la Corse, le Maine-et-Loire, la Manche et les Pyrénées-Atlantiques. L'Indre-et-Loire, le Jura, la Loire-Atlantique et le Nord étaient attendus début 2027, et Paris n'avait que 1926, 1931 et 1936.
- Un lien avec le chef de ménage n'est pas une filiation prouvée : un « fils » peut être celui d'un seul des deux époux.
- Les recensements les plus récents nomment des personnes peut-être vivantes : voir [Vie privée](vie-privee.md).

**Accès** : sans connexion. Les mentions légales et l'aide, lues le 2 janvier 2027, ne parlent pas de limite pour les outils automatiques : ce silence ne vaut pas autorisation. Le site est lent et renvoie parfois des erreurs : une requête à la fois, avec une pause.

## Éclairer la vie d'un ancêtre

Ces pistes ont servi dans le projet d'origine, certaines une seule fois. Elles éclairent surtout un lieu et une époque : **ce qui est vrai du village ne l'est pas forcément de l'ancêtre.**

- **Le village dans la littérature.** Chercher son nom entre guillemets dans [Wikisource](https://fr.wikisource.org/), aussi en ancienne orthographe. Lire ensuite l'image de la page, et vérifier qu'il ne s'agit pas d'un autre lieu du même nom.
- **Le cahier de doléances**, pour un ancêtre vivant en 1789 (essayé une fois). Il dit de quoi le village se plaignait. Chercher l'ancêtre parmi les signataires, et écrire quand il n'y est pas.
- **Une description ancienne du canton.** Elle peut signaler un incendie ou une épidémie, avec une date parfois fausse. La presse des jours suivants donne le récit et permet de corriger la date.
- **L'usine ou l'atelier.** Quand l'employeur est connu, chercher l'établissement dans l'inventaire du patrimoine, puis [dans la presse](#chercher-dans-retronews).

## Tombes et monuments

- **Décès introuvable après 1880 environ.** Commencer par les bases de photos de cimetières, avec le nom et la commune. Lire **la photo**, pas le relevé : des relevés faux ont été rencontrés. La tombe donne une piste de date ; chercher ensuite l'acte.
- **Recherche vide.** Noter « pas relevé », pas « pas enterré ici » : tous les cimetières ne sont pas photographiés, et des tombes disparaissent.
- **Soldat tué à la guerre** (essayé une fois). Après Mémoire des hommes, chercher les pages consacrées aux nécropoles et aux monuments aux morts, puis une photo de la croix.

Lire les conditions de chaque base avant d'y faire travailler l'agent : ces photos appartiennent souvent à des bénévoles. Une tombe peut aussi nommer des personnes encore vivantes : voir [Vie privée](vie-privee.md).

## Bases nominatives par commune

Certaines bases recensent des personnes décorées, victimes ou poursuivies, avec leur commune. Lisez la liste entière du village, puis croisez-la avec **les témoins de vos actes**, pas seulement avec vos ancêtres : dans notre essai, seul un témoin a été retrouvé. Un même nom dans le même village reste une hypothèse. Si le sujet est délicat, l'agent vous demande avant de l'écrire.

## Listes nominatives à télécharger

Certaines listes se téléchargent en entier. L'agent les compare à l'arbre sur votre ordinateur, avec [`namelist.mjs`](outils.md#comparer-une-liste-de-noms), sans rien envoyer. Deux ont été essayées, sous Licence Ouverte 2.0 :

- [Moulins et meuniers en 1801](https://www.data.gouv.fr/datasets/moulins-et-meuniers-en-1801) : environ 5 000 lignes, avec la commune, pour des départements autour de Paris.
- [Dossiers nominatifs du fichier central de la Sûreté nationale (1870-1940)](https://www.data.gouv.fr/datasets/dossiers-nominatifs-du-fichier-central-de-la-surete-nationale-1870-1940) : plus de 600 000 dossiers, sans naissance ni lieu, donc beaucoup d'homonymes. Un dossier de police est un sujet délicat : l'agent vous demande avant de l'écrire.

L'agent vous demande avant de télécharger, et garde les fichiers hors du dépôt.

## Pistes pas encore essayées

**Repérées en ligne le 2 janvier 2027, jamais utilisées dans un projet.** Ce qui suit vient de pages qui les présentent, pas de l'usage. Les conditions d'utilisation n'ont pas été lues : l'agent commence par là. Après un vrai essai, déplacer la source dans la section qui convient, avec ce qui a été constaté.

### À essayer en premier

| Source | Utile pour | À savoir |
|---|---|---|
| [Tables des successions et absences](https://www.filae.com/recherche-genealogique/tables-successions-absences-271.html), série Q des archives départementales | Un décès introuvable : date, lieu, âge, conjoint, domicile. Elles peuvent mener à la déclaration de succession, donc aux héritiers | Classées par bureau d'enregistrement, pas par commune. Mise en ligne variable selon le département. Voir aussi [Archives notariales](notaires.md#si-le-notaire-ou-la-date-sont-inconnus) |

### Selon la famille

| Source | Quand y penser | À savoir |
|---|---|---|
| [Dossiers de naturalisation](https://www.rfgenealogie.com/dossiers/naturalisation-la-recherche-du-dossier-de-a-a-z), Archives nationales | Ancêtre immigré | Trouver le décret, puis le numéro du dossier, puis la cote. Dossiers communicables en général 50 ans après leur clôture, d'après une [fiche des archives de l'Isère](https://archives.isere.fr/sites/isere-archives-fr/files/inline-files/fiche_naturalisation_2.pdf) |
| [Léonore](https://www.culture.gouv.fr/rechercher-une-publication-du-ministere-de-la-culture/bases-de-donnees/leonore-l-index-des-titulaires-de-l-ordre-de-la-legion-d-honneur) | Ancêtre décoré de la Légion d'honneur, mort avant 1977 | Des dossiers ont été perdus : une absence ne prouve rien |
| [Prisonniers de 1914-1918](https://grandeguerre.icrc.org), Croix-Rouge | Soldat capturé ou porté disparu | Une fiche d'index peut renvoyer à d'autres documents |
| [Arolsen Archives](https://arolsen-archives.org/en/search-explore) | Déporté ou travailleur forcé | Une partie seulement du fonds est en ligne ; une demande écrite va plus loin. Sujet délicat : l'agent demande avant d'écrire |
| [Archives nationales d'outre-mer](https://www.culture.gouv.fr/rechercher-une-publication-du-ministere-de-la-culture/repertoire-des-informations-publiques/Archives/archives-nationales-d-outre-mer-anom) | Algérie, autres colonies, bagne | Pour l'état civil « européen » d'Algérie, recherche par nom de 1830 à 1904 seulement, d'après [Geneawiki](https://fr.geneawiki.com/wiki/ANOM_-_Alg%C3%A9rie) |
| [GeneaBank](https://fr.geneawiki.com/wiki/GeneaBank) et cercles locaux | Registre difficile à lire ou sans index | Relevés de bénévoles, à vérifier sur l'acte. L'accès complet passe par une association, avec un système de points |
| [Open Archives](https://www.openarchieven.nl/?lang=en) | Ancêtres néerlandais ou belges | Index fourni par des services d'archives et des associations. **A refusé une requête automatique hors navigateur** |

Les arbres en ligne (WikiTree, Geni, WeRelate, Rodovid) sont des pistes, comme ceux de Geneanet : remonter toujours à l'acte.

## Hors de France

Pour la Pologne, voir la [fiche dédiée](pologne.md), tirée de l'usage.

Le projet [arbol-genealogico](https://github.com/zenekax/arbol-genealogico) propose des guides, en espagnol, pour l'[Italie](https://github.com/zenekax/arbol-genealogico/blob/main/arbol-genealogico/references/italia.md) et l'[Argentine](https://github.com/zenekax/arbol-genealogico/blob/main/arbol-genealogico/references/argentina.md). Nous ne les avons pas essayés.

## Ce qui est consultable

En France, l'accès direct aux actes de naissance et de mariage de moins de 75 ans est restreint ([CNIL](https://cnil.fr/fr/les-fichiers-detat-civil)). D'après les notes du projet, ce délai peut être ramené à 25 ans après le décès de la personne, et les actes de décès sont communicables sans délai. Ces deux derniers points n'ont pas été vérifiés dans le texte officiel : consultez la règle en vigueur sur Légifrance ou auprès du service d'archives.

« Communicable » ne veut pas dire « en ligne » : il faut parfois écrire ou se déplacer.
