// =====================================
// interface/ecrans.js
// Rôle : afficher l'état du jeu dans la page. L'interface affiche ;
// elle ne modifie jamais l'état directement.
// Exporte : elements, montrerQuiz, afficherQuestion, bloquerReponses,
//           afficherCauris, afficherScore, afficherNiveau, afficherProgression,
//           afficherFeedback, montrerCorrection, cacherFeedback,
//           afficherBoutonValider, afficherFin, afficherBandeauTest,
//           afficherMessageAccueil, afficherEtatSon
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
    ecranFin: $("#ecranFin"),
    bandeauTest: $("#bandeauTest"),
    messageAccueil: $("#messageAccueil"),
    btnSon: $("#btnSon")
};

const mouvementReduit = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fait défiler la page pour que l'élément soit visible (utile sur téléphone). */
function rendreVisible(element, position = "nearest") {
    element.scrollIntoView({ behavior: mouvementReduit() ? "auto" : "smooth", block: position });
}

/** Affiche ou cache le bandeau « Version de test ». */
export function afficherBandeauTest(visible) {
    elements.bandeauTest.textContent = TEXTES.BANDEAU_TEST;
    elements.bandeauTest.classList.toggle("cache", !visible);
}

/** Message sous le bouton d'accueil (chargement, erreur) ; vide = caché. */
export function afficherMessageAccueil(texte, erreur = false) {
    elements.messageAccueil.textContent = texte;
    elements.messageAccueil.classList.toggle("cache", !texte);
    elements.messageAccueil.classList.toggle("message-erreur", erreur);
}

/** Met à jour le libellé du bouton son. */
export function afficherEtatSon(actif) {
    elements.btnSon.textContent = actif ? TEXTES.SON_ACTIF : TEXTES.SON_COUPE;
    elements.btnSon.setAttribute("aria-pressed", String(!actif));
}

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
        bouton.dataset.index = String(reponse.index);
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
    if (etat.index > 0) rendreVisible(elements.numeroQuestion, "start");
}

/**
 * Bloque les réponses après la validation et montre la bonne réponse en vert
 * (et la réponse choisie en rouge si elle est fausse).
 */
export function bloquerReponses(indexBonne = null, indexChoisi = null) {
    elements.listeChoix.querySelectorAll(".btn").forEach((b) => {
        b.disabled = true;
        const index = Number(b.dataset.index);
        if (index === indexBonne) b.classList.add("btn-correcte");
        else if (index === indexChoisi) b.classList.add("btn-fausse");
    });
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
 * @param {object} [question] si fournie, ajoute le lien « Signaler une erreur »
 */
export function afficherFeedback(titre, texte, type, savaisTu = "", question = null) {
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

    if (question) {
        const lien = document.createElement("a");
        lien.className = "lien-signaler";
        lien.href = `https://wa.me/?text=${encodeURIComponent(TEXTES.messageSignalement(question))}`;
        lien.target = "_blank";
        lien.rel = "noopener";
        lien.textContent = TEXTES.SIGNALER;
        feedback.appendChild(lien);
    }

    feedback.className = `feedback ${type === "bon" ? "feedback-bon" : "feedback-mauvais"}`;
}

/** Fait défiler jusqu'à la correction et au bouton « Question suivante ». */
export function montrerCorrection() {
    rendreVisible(elements.btnValider, "end");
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
    rendreVisible(elements.quiz, "start");
}

function ligneResultat(libelle, valeur) {
    const p = document.createElement("p");
    const fort = document.createElement("strong");
    fort.textContent = valeur;
    p.append(`${libelle} : `, fort);
    return p;
}
