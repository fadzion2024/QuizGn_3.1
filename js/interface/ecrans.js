// =====================================
// interface/ecrans.js
// Rôle : afficher l'état du jeu dans la page. L'interface affiche ;
// elle ne modifie jamais l'état directement.
// Exporte : elements, montrerQuiz, afficherQuestion, afficherCauris,
//           afficherScore, afficherNiveau, afficherProgression,
//           afficherFeedback, cacherFeedback, afficherBoutonValider,
//           afficherFin
// =====================================

import { CONFIG } from "../config.js";
import { TEXTES } from "../langues/fr.js";
import { pourcentageAvancement } from "../moteur/progression.js";

const $ = (selecteur) => document.querySelector(selecteur);

export const elements = {
    accueil: $("#accueil"),
    quiz: $("#quiz"),
    btnCommencer: $("#btnCommencer"),
    zoneCauris: $("#zoneCauris"),
    scoreActuel: $("#scoreActuel"),
    niveauActuel: $("#niveauActuel"),
    barreProgression: $("#barreProgression"),
    pourcentageProgression: $("#pourcentageProgression"),
    numeroQuestion: $("#numeroQuestion"),
    texteQuestion: $("#texteQuestion"),
    listeChoix: $("#listeChoix"),
    feedback: $("#feedback"),
    btnValider: $("#btnValider"),
    ecranFin: $("#ecranFin")
};

/** Cache l'accueil et montre la zone de jeu. */
export function montrerQuiz() {
    elements.accueil.classList.add("cache");
    elements.quiz.classList.remove("cache");
    elements.ecranFin.classList.add("cache");
    elements.ecranFin.replaceChildren();
    elements.numeroQuestion.classList.remove("cache");
    elements.texteQuestion.classList.remove("cache");
    elements.listeChoix.classList.remove("cache");
}

/**
 * Affiche une question et ses réponses.
 * @param {object} etat
 * @param {Array<{texte:string,index:number}>} reponses  réponses déjà mélangées
 * @param {(index:number) => void} surChoix  appelé quand le joueur choisit
 */
export function afficherQuestion(etat, reponses, surChoix) {
    const question = etat.questions[etat.index];

    elements.numeroQuestion.textContent =
        TEXTES.numeroQuestion(etat.index + 1, etat.questions.length);
    elements.texteQuestion.textContent = question.question;
    elements.listeChoix.replaceChildren();

    reponses.forEach((reponse, position) => {
        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.classList.add("btn");
        bouton.textContent = `${position + 1}. ${reponse.texte}`;
        bouton.addEventListener("click", () => {
            elements.listeChoix
                .querySelectorAll(".btn")
                .forEach((b) => b.classList.remove("btn-selectionne"));
            bouton.classList.add("btn-selectionne");
            surChoix(reponse.index);
        });
        elements.listeChoix.appendChild(bouton);
    });

    cacherFeedback();
    afficherBoutonValider(TEXTES.BOUTON_VALIDER);
    afficherCauris(etat.cauris);
    afficherScore(etat.score);
    afficherNiveau(etat.niveau);
    afficherProgression(etat.index, etat.questions.length);
}

/** Bloque les réponses après la validation. */
export function bloquerReponses() {
    elements.listeChoix
        .querySelectorAll(".btn")
        .forEach((b) => { b.disabled = true; });
}

export function afficherCauris(cauris) {
    elements.zoneCauris.replaceChildren();
    for (let i = 0; i < CONFIG.CAURIS_DEPART; i++) {
        const img = document.createElement("img");
        img.src = "assets/icones/cauris1.png";
        img.alt = TEXTES.ALT_CAURI;
        img.classList.add("cauri");
        if (i >= cauris) img.classList.add("cauri-perdu");
        elements.zoneCauris.appendChild(img);
    }
}

export function afficherScore(score) {
    elements.scoreActuel.textContent = score;
}

export function afficherNiveau(niveau) {
    elements.niveauActuel.textContent = niveau;
}

export function afficherProgression(index, total) {
    const pourcentage = pourcentageAvancement(index, total);
    elements.barreProgression.style.width = `${pourcentage}%`;
    elements.pourcentageProgression.textContent = `${pourcentage} %`;
}

/**
 * Affiche le message de correction.
 * @param {string} titre      première ligne (bonne ou mauvaise réponse)
 * @param {string} texte      explication, peut être vide
 * @param {"bon"|"mauvais"} type
 * @param {string} [savaisTu] anecdote « Le savais-tu ? », facultative
 */
export function afficherFeedback(titre, texte, type, savaisTu = "") {
    const { feedback } = elements;
    feedback.replaceChildren();

    const ligneTitre = document.createElement("p");
    ligneTitre.classList.add("feedback-titre");
    ligneTitre.textContent = titre;
    feedback.appendChild(ligneTitre);

    if (texte) {
        const ligneTexte = document.createElement("p");
        ligneTexte.textContent = texte;
        feedback.appendChild(ligneTexte);
    }

    if (savaisTu) {
        const bloc = document.createElement("p");
        bloc.classList.add("feedback-savais");
        const libelle = document.createElement("strong");
        libelle.textContent = `${TEXTES.LE_SAVAIS_TU} `;
        bloc.append(libelle, savaisTu);
        feedback.appendChild(bloc);
    }

    feedback.className = `feedback ${type === "bon" ? "feedback-bon" : "feedback-mauvais"}`;
}

export function cacherFeedback() {
    elements.feedback.replaceChildren();
    elements.feedback.className = "feedback cache";
}

export function afficherBoutonValider(texte) {
    elements.btnValider.textContent = texte;
    elements.btnValider.classList.remove("cache");
}

/**
 * Affiche l'écran de victoire ou de défaite.
 * @param {object} etat
 * @param {() => void} surRejouer
 */
export function afficherFin(etat, surRejouer) {
    const victoire = etat.victoire === true;

    elements.numeroQuestion.classList.add("cache");
    elements.texteQuestion.classList.add("cache");
    elements.listeChoix.classList.add("cache");
    elements.listeChoix.replaceChildren();
    elements.btnValider.classList.add("cache");
    cacherFeedback();
    afficherCauris(etat.cauris);

    const bloc = document.createElement("div");
    bloc.className = `ecran-fin ${victoire ? "victoire" : "defaite"}`;

    const icone = document.createElement("div");
    icone.className = "icone-fin";
    icone.textContent = victoire ? "🎉" : "😔";

    const titre = document.createElement("h2");
    titre.textContent = victoire ? TEXTES.VICTOIRE_TITRE : TEXTES.DEFAITE_TITRE;

    const texte = document.createElement("p");
    texte.textContent = victoire ? TEXTES.VICTOIRE_TEXTE : TEXTES.DEFAITE_TEXTE;

    const resultat = document.createElement("div");
    resultat.className = "resultat-fin";
    resultat.append(
        ligneResultat(TEXTES.LIBELLE_SCORE, `${etat.score} / ${etat.questions.length}`),
        ligneResultat(TEXTES.LIBELLE_NIVEAU, etat.niveau)
    );

    const message = document.createElement("p");
    message.className = "message-fin";
    message.textContent = victoire ? TEXTES.VICTOIRE_MESSAGE : TEXTES.DEFAITE_MESSAGE;

    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "btn";
    bouton.textContent = victoire ? TEXTES.BOUTON_REJOUER : TEXTES.BOUTON_REESSAYER;
    bouton.addEventListener("click", surRejouer);

    bloc.append(icone, titre, texte, resultat, message, bouton);
    elements.ecranFin.replaceChildren(bloc);
    elements.ecranFin.classList.remove("cache");
}

function ligneResultat(libelle, valeur) {
    const p = document.createElement("p");
    const fort = document.createElement("strong");
    fort.textContent = valeur;
    p.append(`${libelle} : `, fort);
    return p;
}
