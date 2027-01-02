---
name: partager
description: Contrôler ce qui sort du projet avant de donner une copie de l'arbre, un livret, un export ou une branche à un proche ou à un site. À utiliser dès que l'humain parle d'envoyer, de partager ou de mettre en ligne une partie de l'arbre.
---

# Partager une partie de l'arbre

L'agent prépare et contrôle. L'humain envoie ou publie.

1. **Demander à qui c'est destiné.** Une copie pour un proche va à une personne. Un site va à tout le monde, et une copie enregistrée ailleurs ne se reprend pas.
2. **`node tools/data.mjs living`** : personnes à traiter comme vivantes, puis fiches, sources et récits qui les nomment. Une personne sans date ni décès établi compte comme vivante.
3. **Relire ce que l'outil ne voit pas** : surnoms, prénoms seuls, photos, images d'actes, noms de fichiers. Regarder aussi l'historique Git si c'est une branche ou un dépôt. Un avis de décès nomme souvent des enfants encore en vie.
   Pour un export GEDCOM : `node tools/gedcom.mjs`, qui retire les personnes vivantes, puis relire le fichier `.ged`. Il contient les décès récents, et les hypothèses avec leur niveau en note seulement : le dire à l'humain.
4. **Suivre les liens** : une date cachée dans la copie peut se lire dans l'acte relié.
5. **Demander l'accord** des personnes vivantes nommées ou montrées, et des proches qui ont fourni des recherches, des papiers ou des photos. Un accord vaut pour un usage : montrer à la famille n'est pas publier.
6. **Dire le niveau de preuve** : ne pas donner une hypothèse, ni ce qui est au-dessus d'elle, comme un fait.
7. **Site en ligne** : lire d'abord qui voit l'arbre, à partir de quand, ce que le site peut en faire, et si on peut le retirer.
8. Donner à l'humain la liste de ce qui reste à trancher. Ne jamais envoyer la copie soi-même.

Idée et règle des 110 ans : [Ethical Genealogy Agent Kit](https://github.com/starl3xx/ethical-genealogy-agent-kit) (licence MIT).
