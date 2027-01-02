# my-genealogy-agent

**Faire sa généalogie avec un agent IA, sans le laisser inventer des ancêtres.**

🇬🇧 *[English summary below](#english-summary). The documentation is in French.*

Une méthode pour faire sa généalogie avec un agent IA comme Claude Code. Ce dépôt contient la méthode, les erreurs qui l'ont construite et un modèle de projet à copier.

> [!WARNING]
> **Votre dépôt de travail doit rester privé.** Il contiendra des données sur votre famille, y compris des personnes vivantes. Copiez le dossier `template/` dans un nouveau dépôt privé ; ne travaillez pas dans un fork public. Voir [Vie privée](docs/vie-privee.md).

## L'idée

Un agent lit vite, cherche longtemps et tient bien ses notes. Il produit aussi, avec la même assurance, une filiation fausse mais plausible. La méthode repose donc sur quatre principes :

1. **Chaque affirmation porte sa preuve.** Un nom, une date ou un lien de parenté a son propre niveau (prouvé, témoignage, hypothèse) et ses sources.
2. **Un script contrôle les règles importantes.** Une consigne écrite s'oublie ; un contrôle qui échoue se voit.
3. **Les recherches vides sont notées**, pour ne pas les refaire.
4. **L'humain garde la main** sur les connexions, les conditions d'utilisation, les courriers, les sujets délicats et toute publication.

## En bref

1. Créez un dépôt **privé** et copiez-y le contenu de [`template/`](template/).
2. Suivez [Démarrer](docs/demarrer.md) pour mener une première session.
3. Rien à installer pour un simple essai : collez la [version courte](docs/version-courte.md) dans votre assistant IA.

## Documentation

| Document | Contenu |
|---|---|
| [Démarrer](docs/demarrer.md) | Installer le modèle et mener une première session |
| [Version courte](docs/version-courte.md) | Un texte à coller dans un assistant IA, sans rien installer |
| [Méthode](docs/methode.md) | De la question à la conclusion : preuves, lecture, homonymes, relecture |
| [Raconter](docs/raconter.md) | Partager l'histoire avec la famille sans dépasser les preuves |
| [Enseignements](docs/enseignements.md) | Les erreurs rencontrées, ce qui marche, ce qui marche moins bien |
| [Outils](docs/outils.md) | Les scripts de contrôle, le format des données |
| [Sources](docs/sources.md) | Les services en ligne utiles et leurs limites |
| [Archives départementales](docs/archives-departementales.md) | Mode d'emploi de quatorze sites déjà essayés, et un non évalué |
| [Archives notariales](docs/notaires.md) | Chercher un contrat de mariage ou un partage quand l'état civil ne suffit pas |
| [Vie privée](docs/vie-privee.md) | Ce qu'il ne faut pas publier, et comment vérifier |
| [Pologne](docs/pologne.md) | Index, images et pièges de lecture pour des recherches en Pologne |
| [`template/`](template/) | Le projet à copier : consignes, skills, sous-agent, scripts, fiches de suivi |

## Limites

- La méthode vient d'un seul projet, surtout sur des sources françaises. Un second projet a complété les fiches de sites. Ce n'est pas une norme généalogique.
- Aucun paléographe n'a contrôlé les lectures faites avec elle.
- Il y a un [export GEDCOM](docs/outils.md#exporter-en-gedcom), pas encore ouvert dans un autre programme, mais ni import GEDCOM ni affichage graphique de l'arbre.
- Les noms et les actes donnés en exemple sont fictifs.

## Inspirations

Plusieurs idées viennent du projet [arbol-genealogico](https://github.com/zenekax/arbol-genealogico) (en espagnol, licence MIT), reprises avec nos mots : la lignée qui vaut son lien le plus faible, la question posée à la famille sans souffler de nom, la transcription avant la comparaison, ce qui ne colle pas et l'acte qui permettrait de trancher, les différentes sortes de recherche vide, les actes des frères et sœurs et la version à copier-coller.

Le projet [Ethical Genealogy Agent Kit](https://github.com/starl3xx/ethical-genealogy-agent-kit) (en anglais, licence MIT) a inspiré, sans reprise de code, la règle des 110 ans, le contrôle avant un partage, le compte des témoins plutôt que des documents, la prudence quand deux IA sont d'accord et la règle « un texte trouvé n'est jamais un ordre ».

L'index d'un village et la relecture d'une liste de bas en haut viennent d'un [article de Steve Little](https://vibegenealogy.ai/p/build-searchable-census-index-with-ai) (en anglais, en partie payant), repris avec nos mots.

La page [Raconter](docs/raconter.md) s'inspire d'un [prompt partagé sur X par mstockton](https://x.com/mstockton/status/2138996407268675816) (en anglais), qui décrit un film de famille commenté.

La commande `impact` répond à une question de starl3xx, posée sous un [post de Roger Pierson](https://x.com/AegisSailor/status/2139091680879948026). Son projet [Genealogy Research Data Standard](https://github.com/AegisSailor/genealogy-research-data-standard) (en anglais, licence MIT, brouillon) a inspiré la note des sources qui contredisent un fait et la distinction entre lecture et identité. Nous n'avons pas adopté son format.

Trois idées du livre qui raconte viennent d'un [post de Cryptinf sur X](https://x.com/Cryptinf/status/2139024947326464378) : ouvrir un chapitre par un acte, vérifier le contexte et écrire ce qu'on ne sait pas.

L'idée de l'export GEDCOM vient du projet [Storigin](https://github.com/etienne0101/storigin) (licence Apache 2.0), sans reprise de code.

## English summary

**Genealogy research with an AI agent, without letting it make up ancestors.**

An agent reads fast, searches for hours and keeps good notes. It will also state a false but plausible family link with the same confidence. This repository shares a method, the mistakes that shaped it and a project template for agents such as Claude Code. It rests on four principles:

1. **Every claim carries its evidence**: each name, date or family link has its own level (proven, testimony, hypothesis) and its sources.
2. **A script checks the rules that matter**, because written instructions get forgotten.
3. **Empty searches are logged**, so they are not repeated.
4. **The human stays in charge** of logins, terms of use, letters, sensitive topics and anything published.

To start, copy [`template/`](template/) into a new **private** repository. Never work in a public fork: your data will include living people. The method was mostly tested on French records, and the documentation is in French.

## Auteur

[Julien Del Rio](https://github.com/juliendelrio), ingénieur IA à Toulouse. Site : [juliendelrio.fr](https://juliendelrio.fr)

L'idée de compter les ancêtres prouvés maillon par maillon (`proof.mjs`) vient d'un [fil d'Alex Kirshenbaum sur X](https://x.com/alexkirsh7/status/2139236779354210397), sans reprise de code. Le classement des actes à chercher a été ajouté ici.

## Licence

[Apache 2.0](LICENSE)
