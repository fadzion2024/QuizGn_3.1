// =====================================
// services/questions.js
// Rôle : fournir la liste des questions.
// Exporte : QUESTIONS
// Format d'une question :
//   id            identifiant unique
//   question      texte de la question
//   choix         les 4 réponses possibles
//   bonneReponse  position de la bonne réponse dans « choix » (0 à 3)
//   commentaire   explication affichée après la réponse
// Au sprint 3.2, ces questions seront chargées depuis les fichiers
// JSON tirés de la banque validée (QuizGN_Banque_Questions_V3).
// =====================================

export const QUESTIONS = Object.freeze([
    {
        id: "QGN-0001",
        question: "Quelle est la capitale de la Guinée ?",
        choix: ["Conakry", "Kankan", "Kindia", "Labé"],
        bonneReponse: 0,
        commentaire: "Conakry est la capitale de la République de Guinée."
    },
    {
        id: "QGN-0014",
        question: "Quel est le plus haut sommet de Guinée ?",
        choix: ["Mont Gangan", "Mont Nimba", "Mont Kakoulima", "Mont Loura"],
        bonneReponse: 1,
        commentaire: "Le mont Nimba culmine à plus de 1 750 mètres."
    },
    {
        id: "QGN-0002",
        question: "En quelle année la Guinée a-t-elle obtenu son indépendance ?",
        choix: ["1956", "1958", "1960", "1962"],
        bonneReponse: 1,
        commentaire: "La Guinée est devenue indépendante le 2 octobre 1958."
    },
    {
        id: "QGN-0004",
        question: "Quelle est la monnaie officielle de la Guinée ?",
        choix: ["Le franc CFA", "Le franc guinéen", "Le dollar", "L'euro"],
        bonneReponse: 1,
        commentaire: "La monnaie officielle est le franc guinéen, dont le code international est GNF."
    },
    {
        id: "QGN-0005",
        question: "Quel océan borde la Guinée ?",
        choix: ["Océan Antarctique", "Océan Indien", "Océan Atlantique", "Océan Pacifique"],
        bonneReponse: 2,
        commentaire: "La Guinée possède une façade maritime sur l'océan Atlantique."
    },
    {
        id: "QGN-0006",
        question: "Combien de régions naturelles compte la Guinée ?",
        choix: ["3", "4", "5", "2"],
        bonneReponse: 1,
        commentaire: "La Guinée est composée de quatre régions naturelles : Basse-Guinée, Moyenne-Guinée, Haute-Guinée et Guinée forestière."
    },
    {
        id: "QGN-0008",
        question: "Quel pays est voisin de la Guinée ?",
        choix: ["Sénégal", "Maroc", "Tchad", "Cameroun"],
        bonneReponse: 0,
        commentaire: "Le Sénégal est voisin de la Guinée, au nord."
    }
]);
