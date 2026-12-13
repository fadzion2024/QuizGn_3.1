// =====================================
// main.js
// Rôle : point d'entrée. Charge les questions, relie les boutons de la page
// au moteur du jeu, puis demande à l'interface d'afficher le résultat.
// Exporte : rien (chargé par index.html avec type="module")
// =====================================

import { CONFIG } from "./config.js";
import { creerEtat } from "./etat.js";
import { chargerBanque } from "./services/questions.js";
import { jouerSon, activerAudio, sonActif, basculerSon } from "./services/son.js";
import { TEXTES } from "./langues/fr.js";
import { questionsJouables, selectionnerQuestions } from "./moteur/banque.js";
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
    montrerCorrection,
    afficherBoutonValider,
    afficherFin,
    afficherBandeauTest,
    afficherMessageAccueil,
    afficherEtatSon
} from "./interface/ecrans.js";
import { afficherChangementNiveau } from "./interface/feedback.js";

const etat = creerEtat();
let banque = [];

async function demarrerApplication() {
    afficherBandeauTest(CONFIG.MODE_TEST);
    afficherEtatSon(sonActif());
    elements.btnCommencer.disabled = true;
    afficherMessageAccueil(TEXTES.CHARGEMENT);

    try {
        banque = questionsJouables(await chargerBanque(), CONFIG.MODE_TEST);
        if (banque.length === 0) throw new Error("Aucune question jouable");
        afficherMessageAccueil("");
        elements.btnCommencer.disabled = false;
    } catch (erreur) {
        console.error(erreur);
        afficherMessageAccueil(TEXTES.ERREUR_CHARGEMENT, true);
    }
}

function nouvellePartie() {
    activerAudio();
    const questions = selectionnerQuestions(
        banque,
        CONFIG.ORDRE_NIVEAUX_QUESTIONS,
        CONFIG.QUESTIONS_PAR_PARTIE
    );
    // Les questions arrivent déjà rangées du plus facile au plus difficile :
    // on ne les remélange pas.
    demarrerPartie(etat, questions, null);
    montrerQuiz();
    montrerQuestion();
}

function montrerQuestion() {
    const reponses = reponsesMelangees(questionCourante(etat));
    afficherQuestion(etat, reponses, (index) => {
        choisirReponse(etat, index);
        jouerSon("choix");
    });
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
        montrerCorrection();
        return;
    }
    if (r.resultat === "ignoree") return;

    bloquerReponses(r.question.bonneReponse, etat.reponseChoisie);
    const bonne = r.resultat === "bonne";
    jouerSon(bonne ? "bonne" : "mauvaise");
    if (!bonne) jouerSon("cauriPerdu", 0.45);

    afficherFeedback(
        bonne ? TEXTES.BONNE_REPONSE : TEXTES.MAUVAISE_REPONSE,
        r.question.commentaire,
        bonne ? "bon" : "mauvais",
        r.question.savaisTu,
        r.question
    );
    afficherScore(etat.score);
    afficherCauris(etat.cauris);
    afficherNiveau(etat.niveau);

    // Défaite : on arrête tout de suite, rien d'autre ne doit être mis à jour.
    if (r.finPartie === "defaite") {
        jouerSon("defaite", 0.9);
        afficherFin(etat, nouvellePartie);
        return;
    }

    if (r.nouveauNiveau !== r.ancienNiveau) {
        jouerSon("niveau", 0.4);
        afficherChangementNiveau(r.ancienNiveau, r.nouveauNiveau);
    }

    afficherBoutonValider(TEXTES.BOUTON_SUIVANT);
    montrerCorrection();
}

function suivante() {
    const resultat = passerQuestionSuivante(etat);
    if (resultat === "victoire") {
        jouerSon("victoire");
        afficherFin(etat, nouvellePartie);
        return;
    }
    if (resultat === "suivante") montrerQuestion();
}

elements.btnCommencer.addEventListener("click", nouvellePartie);
elements.btnValider.addEventListener("click", surBoutonValider);
elements.btnSon.addEventListener("click", () => afficherEtatSon(basculerSon()));

demarrerApplication();
