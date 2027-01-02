// Fictional family, for demonstration only. Copy this file to donnees.js, then replace its content.
// After the marker below, keep strict JSON: quoted keys, no comments, no trailing commas.
// Optional, on an event, a father or a mother: "contradictedBy": ["S2"], the sources that contradict a claim you keep.
// For the name of a person: "nameContradictedBy": ["S2"]. The same source cannot be for and against.
window.FAMILY = {
  "format": 1,
  "updated": "2000-01-01",
  "persons": [
    {
      "id": "I1", "sosa": [1], "surname": "MODÈLE", "given": "Jean", "sex": "M", "living": false, "variants": ["MODELLE"],
      "nameLevel": "proven", "nameSources": ["S1"],
      "father": { "id": "I2", "level": "proven", "sources": ["S1"] },
      "mother": { "id": "I3", "level": "hypothesis", "sources": ["S2"] },
      "events": [
        {
          "type": "birth", "date": "1850-03-12", "place": "P1", "level": "proven", "sources": ["S1"], "text": "À 6 h.",
          "people": [{ "role": "Témoin", "name": "Luc TÉMOIN", "note": "voisin" }]
        }
      ],
      "notes": ""
    },
    {
      "id": "I2", "sosa": [2], "surname": "MODÈLE", "given": "Paul", "sex": "M", "living": false, "variants": [],
      "nameLevel": "proven", "nameSources": ["S1"],
      "events": [{ "type": "marriage", "date": "~1848", "place": "P1", "level": "testimony", "sources": ["S2"], "spouse": "I3" }],
      "notes": ""
    },
    {
      "id": "I3", "sosa": [3], "surname": "EXEMPLE", "given": "Anne", "sex": "F", "living": false, "variants": [],
      "nameLevel": "testimony", "nameSources": ["S2"],
      "events": [{ "type": "marriage", "date": "~1848", "place": "P1", "level": "testimony", "sources": ["S2"], "spouse": "I2" }],
      "notes": ""
    }
  ],
  "places": [{ "id": "P1", "name": "Villefictive", "area": "Département fictif", "lat": 46.5, "lon": 2.5 }],
  "sources": [
    {
      "id": "S1", "kind": "record", "title": "Acte de naissance de Jean MODÈLE", "date": "1850-03-12",
      "repository": "Archives fictives", "callNumber": "FICTIF 1", "view": "vue 12", "url": "https://example.org/registre/1",
      "transcription": "Texte fictif [illisible].", "notes": "Homonymes : tables fictives lues, aucun."
    },
    { "id": "S2", "kind": "testimony", "title": "Récit de Zoé MODÈLE", "date": "2000-01-01", "who": "Zoé MODÈLE (fictive)" }
  ],
  "story": [],
  "highlights": []
};
