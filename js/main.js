// =====================================
// main.js
// Rôle : point d'entrée. Relie les boutons de la page au moteur du jeu,
// puis demande à l'interface d'afficher le résultat.
// Exporte : rien (chargé par index.html avec type="module")
// =====================================

import { creerEtat } from "./etat.js";
import { QUESTIONS } from "./services/questions.js";
import { TEXTES } from "./langues/fr.js";
import {
    demarrerPartie,
    choisirReponse,
    validerReponse,
    passerQuestionSuivante,
    questionCourante,
    reponsesMelangees
} from "./moteur/quiz.js";
import {
    elements,
    montrerQuiz,
    afficherQuestion,
    bloquerReponses,
    afficherCauris,
    afficherScore,
    afficherNiveau,
    afficherFeedback,
    afficherBoutonValider,
    afficherFin
} from "./interface/ecrans.js";
import { afficherChangementNiveau } from "./interface/feedback.js";

const etat = creerEtat();

function nouvellePartie() {
    demarrerPartie(etat, QUESTIONS);
    montrerQuiz();
    montrerQuestion();
}

function montrerQuestion() {
    const reponses = reponsesMelangees(questionCourante(etat));
    afficherQuestion(etat, reponses, (index) => choisirReponse(etat, index));
}

function surBoutonValider() {
    if (etat.phase === "question") {
        valider();
    } else if (etat.phase === "correction") {
        suivante();
    }
}

function valider() {
    const r = validerReponse(etat);

    if (r.resultat === "aucune") {
        afficherFeedback(TEXTES.CHOISIR_REPONSE, "", "mauvais");
        return;
    }
    if (r.resultat === "ignoree") return;

    bloquerReponses();
    const bonne = r.resultat === "bonne";
    afficherFeedback(
        bonne ? TEXTES.BONNE_REPONSE : TEXTES.MAUVAISE_REPONSE,
        r.question.commentaire,
        bonne ? "bon" : "mauvais",
        r.question.savaisTu
    );
    afficherScore(etat.score);
    afficherCauris(etat.cauris);
    afficherNiveau(etat.niveau);

    // Défaite : on arrête tout de suite, rien d'autre ne doit être mis à jour.
    if (r.finPartie === "defaite") {
        afficherFin(etat, nouvellePartie);
        return;
    }

    if (r.nouveauNiveau !== r.ancienNiveau) {
        afficherChangementNiveau(r.ancienNiveau, r.nouveauNiveau);
    }

    afficherBoutonValider(TEXTES.BOUTON_SUIVANT);
}

function suivante() {
    const resultat = passerQuestionSuivante(etat);
    if (resultat === "victoire") {
        afficherFin(etat, nouvellePartie);
        return;
    }
    if (resultat === "suivante") montrerQuestion();
}

elements.btnCommencer.addEventListener("click", nouvellePartie);
elements.btnValider.addEventListener("click", surBoutonValider);
