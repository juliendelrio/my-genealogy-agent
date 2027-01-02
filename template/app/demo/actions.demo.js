// Written by tools/actions.mjs from A-FAIRE.md and docs/. Do not edit by hand.
window.ACTIONS = {
  "requestNote": "À relire avant tout envoi.",
  "items": [
    {"type":"family","file":"A-FAIRE.md","group":"À faire par l'humain","badge":"Priorité 1","who":["Nora"],"text":"Demander à Nora ce que Tommaso EXEMPLE racontait de son arrivée","details":[["Ce que ça débloque","La date et le bateau"]],"letters":[]},
    {"type":"mine","file":"A-FAIRE.md","group":"À faire par l'humain","badge":"Priorité 2","who":[],"text":"Photographier le livret de famille d'Henri MODÈLE","details":[["Ce que ça débloque","Les dates de mariage (Sosa 4)"]],"letters":[]},
    {"type":"request","file":"A-FAIRE.md","group":"Demandes d'actes et de dossiers","badge":"Priorité 1","who":[],"text":"Acte de mariage de Léon CANEVAS, courrier 1","details":[["Destinataire","Mairie de Plaine-Inventée"],["Ce que ça débloque","Le nom de la mère de Berthe (Sosa 19)"]],"letters":["1"]},
    {"type":"mine","file":"A-FAIRE.md","group":"En attente de l'humain","badge":"Date 2027-01-02","who":[],"text":"Accepter ou non les conditions du site fictif","details":[["Piste bloquée","Parents de Claire ÉBAUCHE"],["Déjà essayé","Tables lues"]],"letters":[]},
    {"type":"search","file":"docs/pistes.md","group":"À chercher","badge":"Priorité 1","who":[],"text":"Lequel des deux Paul MODÈLE est le père de Jean (Sosa 32) ?","details":[["Ce que ça débloque","La lignée au-dessus du Sosa 64"],["Ce qui manque","L'acte de mariage complet de 1857"]],"letters":[]},
    {"type":"search","file":"docs/pistes.md","group":"À chercher","badge":"Priorité 2","who":[],"text":"Qui sont les parents de Rose ESSAI ?","details":[["Ce que ça débloque","Les Sosa 30 et 31"],["Ce qui manque","Son acte de naissance, lu sans la marge"]],"letters":[]}
  ],
  "notes": [
    {"title":"Notes sur les CANEVAS","file":"docs/pistes.md","text":"- Le recensement de 1872 nomme **Simon** et un fils Léon.\n- L'arbre en ligne S3 ne cite aucune source."}
  ],
  "letters": {
    "1": {"title":"Acte de mariage de Léon CANEVAS","text":"- **Statut** : à relire\n- **Destinataire** : Mairie de Plaine-Inventée\n\n> Madame, Monsieur,\n>\n> Dans le cadre de recherches généalogiques familiales, je souhaiterais obtenir une copie de l'acte de mariage de Léon CANEVAS, entre 1892 et 1899.\n>\n> Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées."}
  }
};
