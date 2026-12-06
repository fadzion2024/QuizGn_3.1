// =====================================
// config.js
// Rôle : toutes les règles chiffrées du jeu, au même endroit.
// Exporte : CONFIG
// Pour changer une règle (nombre de cauris, seuils des niveaux),
// on modifie ce fichier sans toucher à la logique du jeu.
// =====================================

export const CONFIG = Object.freeze({

    // Nombre de cauris (vies) au début de chaque partie.
    // Passera à 5 au sprint 3.4, comme prévu dans le cahier des charges.
    CAURIS_DEPART: 3,

    // Points gagnés par bonne réponse.
    // Sera remplacé par l'XP (+15) au sprint 3.4.
    POINTS_PAR_BONNE_REPONSE: 1,

    // Niveaux et score minimum pour les atteindre, du plus bas au plus haut.
    // Seuils actuels conservés à l'identique ; ils seront remplacés
    // par des seuils en XP cumulé au sprint 3.4.
    NIVEAUX: Object.freeze([
        Object.freeze({ nom: "Curieux", seuil: 0 }),
        Object.freeze({ nom: "Citoyen", seuil: 3 }),
        Object.freeze({ nom: "Guide touristique", seuil: 5 }),
        Object.freeze({ nom: "Historien", seuil: 8 }),
        Object.freeze({ nom: "Sage de la Cité", seuil: 10 })
    ])
});
