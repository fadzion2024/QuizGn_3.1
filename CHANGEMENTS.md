# QuizGN – Version 3.1.1 « Questionnaire de test »

Livrée le 6 décembre 2026, pour le groupe de testeurs.

- Les 7 anciennes questions sont remplacées par les 19 questions du fichier « Bank_de_test.xlsx » (niveau Curieux, banque V3).
- Après chaque réponse, l'anecdote « 💡 Le savais-tu ? » s'affiche sous le commentaire.
- Avec 19 questions, tous les niveaux sont maintenant atteignables dans une partie (Sage de la Cité à 10 bonnes réponses).
- Vérifications : `node --check` sans erreur, 15 tests sur 15, partie complète 19/19 et défaite jouées dans un navigateur, aucune erreur dans la console.

---

# QuizGN – Sprint 3.1 « Fondations »

Version 3.1.0 · livrée le 6 décembre 2026 · base : dépôt `fadzion2024/quizGn` (21 septembre 2026)

Le jeu se joue comme avant. Ce sprint réorganise le code pour que les sprints suivants (questions, maquette, XP, hors ligne) reposent sur une base saine.

## À savoir avant de tester

Le code utilise maintenant les **modules JavaScript**. Un double-clic sur `index.html` ne suffit plus : le navigateur bloque les modules ouverts comme fichiers locaux.

- **En ligne (GitHub Pages)** : rien à faire, cela fonctionne directement.
- **Sur l'ordinateur** : ouvrir le dossier dans VS Code et lancer l'extension « Live Server » (clic droit sur `index.html` › *Open with Live Server*).

## Ce qui change dans le code

| Avant | Maintenant |
| --- | --- |
| 7 fichiers JS chargés à la suite, qui partagent des variables globales (`score`, `cauris`, `niveau`…) | Modules ES : chaque fichier importe ce dont il a besoin ; aucune variable globale |
| L'état du jeu est dispersé dans plusieurs fichiers | Un seul état, créé dans `js/etat.js` |
| Les règles chiffrées sont écrites en dur (3 cauris à deux endroits, seuils dans `progression.js`) | Toutes les règles sont dans `js/config.js` |
| Les textes sont mêlés au code | Tous les textes sont dans `js/langues/fr.js` (prêt pour l'anglais) |
| Le calcul et l'affichage sont mélangés | `js/moteur/` calcule, `js/interface/` affiche |
| Mélange avec `sort(() => Math.random() - 0.5)`, biaisé | Mélange de Fisher-Yates, équitable |
| Aucun test | 15 tests automatiques du moteur (`node --test`) |

## Nouvelle organisation des fichiers

```text
index.html
package.json              commande de test
CHANGEMENTS.md            cette note
css/                      reset, variables, layout, component, style
js/
├── main.js               point d'entrée : relie les boutons au moteur
├── config.js             règles chiffrées (cauris, points, niveaux)
├── etat.js               état unique de la partie
├── langues/fr.js         textes de l'interface
├── moteur/               quiz.js, progression.js, melange.js (aucun accès à la page)
├── interface/            ecrans.js, feedback.js (affichage seulement)
└── services/questions.js les questions
tests/moteur.test.js      tests du moteur
assets/                   logo, carte, icônes de cauris
```

Fichiers supprimés : `js/app.js`, `js/cauris.js`, `js/score.js`, `js/progression.js`, `js/feedback.js`, `js/quiz.js`, `js/questions.js` (leur contenu est repris dans les nouveaux fichiers), et `script.js` (ancien prototype à base de `prompt()`, plus utilisé).

## Corrections

**Contenu**
- Question sur la monnaie : la bonne réponse était « Guinée Nouveau Franc », ce qui est faux. Elle est maintenant « Le franc guinéen » (code GNF). Le « ? ? » en double est retiré.
- Fautes corrigées : « composéec », « antartique », « tchad », « Sage de la cité ».
- Chaque question a maintenant un identifiant qui correspond à la banque V3 (`QGN-0001`…).

**Jeu**
- Après la perte du dernier cauri, le jeu s'arrête net et ne met plus à jour l'écran de question (garde `return` rétablie).
- Après validation, les réponses sont bloquées : on ne peut plus changer de choix.
- « Rejouer » et « Commencer » utilisent la même remise à zéro (le code était en double).
- Le message « choisis une réponse » est plus clair.

**Page**
- La page est déclarée en français (`lang="fr"`).
- Ordre des feuilles de style corrigé : `reset.css` en premier.
- La classe `.cache` masque maintenant à coup sûr, même les éléments stylés par identifiant.
- L'écran de fin a sa propre zone (`#ecranFin`) au lieu de remplacer le texte de la question.
- Les textes venant des questions sont insérés en texte simple, jamais comme du HTML.

**Poids**
- Retrait de `assets/icones/cauris.png` et de « ChatGPT Image 13 juil. 2026, 01_42_25.png » : 3 Mo d'images inutilisées. Le site passe d'environ 3,4 Mo à 0,3 Mo.

## Ce qui ne change pas encore (prévu plus tard)

- 3 cauris par partie et seuils de niveaux par partie : passage à 5 cauris et à l'XP cumulé au sprint 3.4.
- Le niveau Historien reste impossible à atteindre avec 7 questions : réglé au sprint 3.4.
- En cas de défaite, la dernière correction n'est pas visible avant l'écran de fin (comme avant) : à revoir avec les écrans de la maquette au sprint 3.3.
- 7 questions seulement : la banque V3 validée arrive au sprint 3.2.

## Vérifications faites

- `node --check` sur tous les fichiers JS : aucune erreur.
- `node --test` : 15 tests sur 15 réussis.
- Parties complètes jouées dans un navigateur (Chromium, écran de téléphone 400 px) : victoire 7/7 avec passages Curieux › Citoyen › Guide touristique, défaite après 3 erreurs, Rejouer et Réessayer. Aucune erreur dans la console.

## Mettre en ligne

1. Dans le dépôt GitHub, supprimer les anciens fichiers listés plus haut.
2. Envoyer tout le contenu de ce dossier (Add file › Upload files).
3. Attendre une minute, puis ouvrir https://fadzion2024.github.io/quizGn/ et jouer une partie.
