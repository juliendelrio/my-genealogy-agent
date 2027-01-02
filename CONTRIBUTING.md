# Proposer une amélioration

Vous utilisez cette méthode et vous avez trouvé une erreur, une étape qui manque ou une meilleure façon de faire ? Vous pouvez la proposer sans être membre du dépôt. Il faut un compte GitHub.

> [!WARNING]
> **Tout ce que vous envoyez ici est public, tout de suite.** Une issue corrigée garde son ancien texte dans l'historique, et le code d'une pull request reste visible même après sa fermeture. N'envoyez rien qui vienne de votre arbre : voir [Avant d'envoyer](#avant-denvoyer).

## Issue ou pull request ?

| Vous voulez | Choisissez |
|---|---|
| Signaler une erreur, raconter un essai, proposer une idée | Une [issue](https://github.com/juliendelrio/my-genealogy-agent/issues/new/choose) : un texte, sans toucher aux fichiers |
| Corriger une phrase, une fiche de site, un petit bug | Une pull request, directement |
| Ajouter un outil, un skill, une règle ou une page | Une issue d'abord, pour en parler avant d'y passer du temps |

Dans le doute, ouvrez une issue. Un essai qui **n'a pas marché** est utile aussi : les [règles à l'essai](docs/essais.md) n'ont encore servi que dans une seule famille.

## Ce qui aide

- **Ce que vous avez constaté**, et combien de fois. Dites-le si c'est une idée pas encore essayée.
- **Le contexte** : pays et type de source, système, agent utilisé, version de Node.js pour un outil.
- **Un exemple inventé**, avec les noms déjà utilisés ici : MODÈLE, EXEMPLE, Villefictive.
- Pour un site d'archives : la date de votre essai, et ce que disent ses conditions d'utilisation.

Une seule amélioration par issue ou par pull request.

## Avec votre agent

Votre agent peut préparer la proposition. **C'est vous qui relisez et qui envoyez.** Depuis votre projet privé :

> Cette leçon servirait-elle à d'autres familles ? Si oui, prépare une issue pour my-genealogy-agent : ce qui a été constaté, combien de fois, et la correction proposée. Aucun nom, lieu, date d'acte, cote ni lien de notre arbre ; exemples inventés. Montre-moi le texte, n'envoie rien.

## Proposer une pull request

Travaillez dans un **fork**, votre copie publique de ce dépôt, rangé **hors de votre projet de généalogie**. Ne poussez jamais votre projet privé vers ce fork : son historique contient votre famille.

1. Copiez le dépôt, avec le bouton « Fork » puis `git clone`, ou avec [GitHub CLI](https://cli.github.com/) :

   ```text
   gh repo fork juliendelrio/my-genealogy-agent --clone
   cd my-genealogy-agent
   git switch -c ma-correction
   ```

2. Votre adresse mail figure dans chaque commit. Pour la cacher, utilisez l'[adresse « noreply » de GitHub](https://docs.github.com/fr/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address).
3. Faites la modification la plus petite possible. Réécrivez le texte à la main plutôt que de copier un fichier de votre projet.
4. Si vous touchez à un script, ajoutez ou adaptez un test, puis lancez-les tous (Node.js 22 ou plus récent) :

   ```text
   node --test "tests/*.test.mjs"
   ```

5. Relisez `git diff main` ligne par ligne et faites un commit, dont le message est public lui aussi. Poussez la branche vers votre fork, puis ouvrez la pull request vers `main` :

   ```text
   git push -u origin ma-correction
   gh pr create --repo juliendelrio/my-genealogy-agent
   ```

La documentation est en français, le code et ses commentaires en anglais. Une issue en anglais est bienvenue.

## Avant d'envoyer

- [ ] Aucun nom, prénom rare, commune, date d'acte, cote ou numéro de vue de votre arbre.
- [ ] Aucune image d'acte, photo, capture d'écran ou transcription.
- [ ] Rien sur une personne vivante.
- [ ] Ni chemin de votre ordinateur, ni adresse de serveur, ni clé.
- [ ] Aucune anecdote reconnaissable, même sans nom.

Cherchez aussi vos noms et vos lieux dans le texte avec votre agent : [Vie privée](docs/vie-privee.md#avant-de-partager-votre-propre-méthode) explique comment. Cette recherche ne remplace pas votre relecture.

**Une donnée est partie par erreur ?** Corriger le texte ne suffit pas, car l'ancienne version reste lisible. Effacez-la aussi de l'[historique des modifications](https://docs.github.com/fr/communities/moderating-comments-and-conversations/tracking-changes-in-a-comment), ce que l'auteur d'un texte peut faire lui-même. Pour faire supprimer toute l'issue, demandez-le dans un commentaire, sans répéter la donnée : seul l'auteur du dépôt peut le faire. Des abonnés ont pu recevoir le texte par mail : ces gestes limitent la fuite sans l'annuler. Pour une pull request, il faut aussi passer par l'[assistance de GitHub](https://support.github.com/).

## Ensuite

L'auteur lit, pose des questions, accepte ou refuse. Il s'agit d'un projet personnel : aucun délai n'est promis. Une règle nouvelle est publiée « à l'essai » tant qu'elle n'a pas servi plusieurs fois. En proposant une modification, vous acceptez qu'elle soit publiée sous la [licence Apache 2.0](LICENSE) du dépôt.

## In English

Anyone can propose an improvement: open an [issue](https://github.com/juliendelrio/my-genealogy-agent/issues/new/choose) for an idea or a bug, or a pull request from a fork for a small fix. Everything you send is public: never include names, places, records or images from your own tree, and use invented examples. English is welcome.
