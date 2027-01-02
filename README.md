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

## Un exemple

Famille fictive. La question : **qui sont les parents de Jean MODÈLE ?**

| Ce que l'agent trouve | Ce qu'il note |
|---|---|
| Son acte de décès, à Villefictive : « fils de Paul MODÈLE et d'Anne EXEMPLE » | Parents **prouvés**, avec la cote, la vue et la transcription |
| La naissance d'un Jean MODÈLE au même endroit, sans rien qui la relie à cet acte | **Hypothèse** : un cousin du même nom est né deux ans plus tard |
| Le souvenir de sa petite-fille : « il était horloger » | **Témoignage**, avec son nom et la date |

L'agent ne choisit pas entre les deux naissances. Il écrit ce qui ne colle pas et l'acte à chercher pour trancher, par exemple le mariage de Jean, qui peut donner sa date de naissance.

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
| [Règles à l'essai](docs/essais.md) | Ce qui a déjà servi, combien de fois, et ce qui reste à essayer |
| [Outils](docs/outils.md) | Voir l'arbre, les scripts de contrôle, le format des données |
| [Sources](docs/sources.md) | Les services en ligne utiles et leurs limites |
| [Archives départementales](docs/archives-departementales.md) | Mode d'emploi de quatorze sites déjà essayés, et un non évalué |
| [Archives notariales](docs/notaires.md) | Chercher un contrat de mariage ou un partage quand l'état civil ne suffit pas |
| [Vie privée](docs/vie-privee.md) | Ce qu'il ne faut pas publier, et comment vérifier |
| [Pologne](docs/pologne.md) | Index, images et pièges de lecture pour des recherches en Pologne |
| [Inspirations](docs/inspirations.md) | Les projets et les textes dont viennent plusieurs idées |
| [Proposer une amélioration](CONTRIBUTING.md) | Ouvrir une issue ou une pull request, sans rien dévoiler de votre famille |
| [`template/`](template/) | Le projet à copier : consignes, skills, sous-agents, scripts, fiches de suivi |

## Limites

- La méthode vient d'un seul projet, surtout sur des sources françaises. Un second projet a complété les fiches de sites. Ce n'est pas une norme généalogique.
- Aucun paléographe n'a contrôlé les lectures faites avec elle.
- Il y a un [export GEDCOM](docs/outils.md#exporter-en-gedcom), pas encore ouvert dans un autre programme, mais pas d'import GEDCOM.
- L'[application qui affiche l'arbre](docs/outils.md#voir-larbre) n'a été essayée que dans Edge, sous Windows.
- Les noms et les actes donnés en exemple sont fictifs.

## English summary

**Genealogy research with an AI agent, without letting it make up ancestors.**

An agent reads fast, searches for hours and keeps good notes. It will also state a false but plausible family link with the same confidence. This repository shares a method, the mistakes that shaped it and a project template for agents such as Claude Code. It rests on four principles:

1. **Every claim carries its evidence**: each name, date or family link has its own level (proven, testimony, hypothesis) and its sources.
2. **A script checks the rules that matter**, because written instructions get forgotten.
3. **Empty searches are logged**, so they are not repeated.
4. **The human stays in charge** of logins, terms of use, letters, sensitive topics and anything published.

To start, copy [`template/`](template/) into a new **private** repository. Never work in a public fork: your data will include living people. The method was mostly tested on French records, and the documentation is in French.

Ideas and fixes are welcome, in English too: see [how to contribute](CONTRIBUTING.md#in-english).

## Auteur

[Julien Del Rio](https://github.com/juliendelrio), ingénieur IA à Toulouse. Site : [juliendelrio.fr](https://juliendelrio.fr)

## Licence

[Apache 2.0](LICENSE)
