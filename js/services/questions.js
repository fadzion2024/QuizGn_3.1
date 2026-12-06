// =====================================
// services/questions.js
// Rôle : fournir la liste des questions.
// Exporte : QUESTIONS
// Contenu : questionnaire provisoire pour le groupe de testeurs
// (fichier « Bank_de_test.xlsx », 19 questions du niveau Curieux).
// Format d'une question :
//   id, niveau, domaine, theme   classement (banque V3)
//   question                     texte de la question
//   choix                        les 4 réponses possibles
//   bonneReponse                 position de la bonne réponse dans « choix » (0 à 3)
//   indice                       aide du joker Indice (utilisée au sprint 3.4)
//   commentaire                  explication affichée après la réponse
//   savaisTu                     anecdote « Le savais-tu ? »
//   source                       référence à vérifier
// Au sprint 3.2, ces questions seront chargées depuis des fichiers JSON
// produits automatiquement à partir du classeur Excel.
// =====================================

export const QUESTIONS = Object.freeze([
    {
        "id": "QGN-0001",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Économie et institutions",
        "question": "Quelle est la capitale de la République de Guinée ?",
        "choix": [
            "Kindia",
            "Conakry",
            "Labé",
            "Kankan"
        ],
        "bonneReponse": 1,
        "indice": "C’est une ville portuaire au bord de l’océan.",
        "commentaire": "Conakry est la capitale politique, économique et administrative.",
        "savaisTu": "Son centre historique est situé sur la presqu’île de Kaloum.",
        "source": "Wikipédia « Conakry »"
    },
    {
        "id": "QGN-0002",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Histoire",
        "question": "En quelle année la Guinée a-t-elle obtenu son indépendance ?",
        "choix": [
            "1958",
            "1956",
            "1960",
            "1962"
        ],
        "bonneReponse": 0,
        "indice": "C’est l’année du référendum proposé par le général de Gaulle.",
        "commentaire": "Indépendance proclamée le 2 octobre 1958.",
        "savaisTu": "La Guinée fut le seul territoire d’Afrique francophone à voter « non » au référendum du 28 septembre 1958.",
        "source": "Wikipédia « Référendum de 1958 en Guinée »"
    },
    {
        "id": "QGN-0003",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Économie et institutions",
        "question": "Quelle est la langue officielle de la Guinée ?",
        "choix": [
            "Le soussou",
            "Le pular",
            "Le maninka",
            "Le français"
        ],
        "bonneReponse": 3,
        "indice": "C’est une langue héritée de la période coloniale.",
        "commentaire": "Le français est la langue officielle.",
        "savaisTu": "La Guinée compte aussi plusieurs langues nationales, dont le soussou, le pular et le maninka.",
        "source": "Constitution guinéenne"
    },
    {
        "id": "QGN-0004",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Économie et institutions",
        "question": "Quelle est la monnaie officielle de la Guinée ?",
        "choix": [
            "Le franc CFA",
            "Le dollar",
            "Le franc guinéen",
            "L’euro"
        ],
        "bonneReponse": 2,
        "indice": "La Guinée n’utilise pas la monnaie de ses voisins de l’UEMOA.",
        "commentaire": "La monnaie nationale est le franc guinéen.",
        "savaisTu": "Son code international est GNF.",
        "source": "Banque centrale de la République de Guinée"
    },
    {
        "id": "QGN-0005",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Quel océan borde la Guinée ?",
        "choix": [
            "L’océan Indien",
            "L’océan Arctique",
            "L’océan Atlantique",
            "L’océan Pacifique"
        ],
        "bonneReponse": 2,
        "indice": "C’est l’océan qui sépare l’Afrique de l’Amérique.",
        "commentaire": "La Guinée possède une façade maritime sur l’Atlantique.",
        "savaisTu": "Le littoral guinéen mesure un peu plus de 300 km.",
        "source": "Wikipédia « Géographie de la Guinée »"
    },
    {
        "id": "QGN-0006",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Combien de régions naturelles compte la Guinée ?",
        "choix": [
            "4",
            "2",
            "3",
            "8"
        ],
        "bonneReponse": 0,
        "indice": "Basse, Moyenne, Haute… et une quatrième couverte de forêts.",
        "commentaire": "La Guinée compte quatre régions naturelles.",
        "savaisTu": "Basse-Guinée, Moyenne-Guinée, Haute-Guinée et Guinée forestière.",
        "source": "Wikipédia « Géographie de la Guinée »"
    },
    {
        "id": "QGN-0007",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Histoire",
        "question": "Qui est devenu le premier président de la Guinée indépendante ?",
        "choix": [
            "Lansana Conté",
            "Ahmed Sékou Touré",
            "Alpha Condé",
            "Mamadi Doumbouya"
        ],
        "bonneReponse": 1,
        "indice": "Il dirigeait le Parti démocratique de Guinée.",
        "commentaire": "Ahmed Sékou Touré est le premier président de la Guinée.",
        "savaisTu": "Il a dirigé le pays de 1958 à sa mort en 1984.",
        "source": "Wikipédia « Ahmed Sékou Touré »"
    },
    {
        "id": "QGN-0008",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Quel pays est voisin de la Guinée ?",
        "choix": [
            "Le Sénégal",
            "Le Maroc",
            "L’Égypte",
            "L’Afrique du Sud"
        ],
        "bonneReponse": 0,
        "indice": "Sa capitale est Dakar.",
        "commentaire": "Le Sénégal est un pays voisin de la Guinée, au nord.",
        "savaisTu": "La Guinée partage ses frontières avec six pays.",
        "source": "Wikipédia « Guinée »"
    },
    {
        "id": "QGN-0009",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Économie et institutions",
        "question": "Quelle est la devise de la République de Guinée ?",
        "choix": [
            "Liberté, Égalité, Fraternité",
            "Travail, Justice, Solidarité",
            "Unité, Travail, Progrès",
            "Un peuple, un but, une foi"
        ],
        "bonneReponse": 1,
        "indice": "Chacun des trois mots correspond à une couleur du drapeau.",
        "commentaire": "La devise nationale est « Travail, Justice, Solidarité ».",
        "savaisTu": "« Un peuple, un but, une foi » est la devise du Sénégal et du Mali.",
        "source": "Constitution guinéenne"
    },
    {
        "id": "QGN-0010",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Économie et institutions",
        "question": "Dans quel ordre apparaissent les couleurs du drapeau guinéen, de gauche à droite ?",
        "choix": [
            "Rouge, jaune, vert",
            "Vert, jaune, rouge",
            "Rouge, blanc, vert",
            "Jaune, rouge, vert"
        ],
        "bonneReponse": 0,
        "indice": "Il commence par la couleur du sang.",
        "commentaire": "Le drapeau guinéen est rouge, jaune et vert, en bandes verticales.",
        "savaisTu": "Le drapeau du Mali utilise les mêmes couleurs dans l’ordre inverse.",
        "source": "Constitution guinéenne"
    },
    {
        "id": "QGN-0011",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Culture et patrimoine",
        "question": "Comment s’appelle l’hymne national de la Guinée ?",
        "choix": [
            "L’Abidjanaise",
            "Pincez tous vos koras, frappez les balafons",
            "Le Mali",
            "Liberté"
        ],
        "bonneReponse": 3,
        "indice": "C’est un seul mot, une grande valeur de l’indépendance.",
        "commentaire": "L’hymne national de la Guinée s’intitule « Liberté ».",
        "savaisTu": "Sa mélodie s’inspire d’un chant traditionnel dédié à Alfa Yaya.",
        "source": "Wikipédia « Liberté (hymne) »"
    },
    {
        "id": "QGN-0012",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Quel massif montagneux occupe la Moyenne-Guinée ?",
        "choix": [
            "L’Atlas",
            "Le Fouta Djallon",
            "Le Hoggar",
            "Le Kilimandjaro"
        ],
        "bonneReponse": 1,
        "indice": "Son nom évoque le peuple peul (Fouta).",
        "commentaire": "Le Fouta Djallon est le grand plateau de Moyenne-Guinée.",
        "savaisTu": "On le surnomme le « château d’eau de l’Afrique de l’Ouest ».",
        "source": "Wikipédia « Fouta-Djalon »"
    },
    {
        "id": "QGN-0013",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Quel grand fleuve d’Afrique de l’Ouest prend sa source en Guinée ?",
        "choix": [
            "Le Nil",
            "Le Congo",
            "Le Zambèze",
            "Le Niger"
        ],
        "bonneReponse": 3,
        "indice": "Il a donné son nom à deux pays africains.",
        "commentaire": "Le fleuve Niger prend sa source en Guinée, près de la frontière avec la Sierra Leone.",
        "savaisTu": "Le Niger traverse ensuite le Mali, le Niger et le Nigeria.",
        "source": "Wikipédia « Niger (fleuve) »"
    },
    {
        "id": "QGN-0014",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Quel est le point culminant de la Guinée ?",
        "choix": [
            "Le mont Kakoulima",
            "Le mont Loura",
            "Le mont Nimba",
            "Le mont Gangan"
        ],
        "bonneReponse": 2,
        "indice": "Il se trouve en Guinée forestière, à la frontière ivoirienne.",
        "commentaire": "Le mont Nimba culmine à environ 1 750 m.",
        "savaisTu": "Il est classé au patrimoine mondial de l’UNESCO.",
        "source": "Wikipédia « Mont Nimba »"
    },
    {
        "id": "QGN-0015",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Dans quelle région naturelle se trouve la ville de Labé ?",
        "choix": [
            "La Basse-Guinée",
            "La Haute-Guinée",
            "La Moyenne-Guinée",
            "La Guinée forestière"
        ],
        "bonneReponse": 2,
        "indice": "C’est la région du Fouta Djallon.",
        "commentaire": "Labé est la principale ville de Moyenne-Guinée.",
        "savaisTu": "Labé fut l’une des grandes provinces de l’ancien État du Fouta-Djallon.",
        "source": "Wikipédia « Labé »"
    },
    {
        "id": "QGN-0016",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Dans quelle région naturelle se trouve la ville de Kankan ?",
        "choix": [
            "La Basse-Guinée",
            "La Haute-Guinée",
            "La Moyenne-Guinée",
            "La Guinée forestière"
        ],
        "bonneReponse": 1,
        "indice": "C’est la région des savanes, à l’est.",
        "commentaire": "Kankan est la principale ville de Haute-Guinée.",
        "savaisTu": "Kankan est traversée par le Milo, un affluent du Niger.",
        "source": "Wikipédia « Kankan »"
    },
    {
        "id": "QGN-0017",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Dans quelle région naturelle se trouve la ville de N’Zérékoré ?",
        "choix": [
            "La Basse-Guinée",
            "La Guinée forestière",
            "La Moyenne-Guinée",
            "La Haute-Guinée"
        ],
        "bonneReponse": 1,
        "indice": "C’est la région la plus boisée du pays.",
        "commentaire": "N’Zérékoré est la principale ville de Guinée forestière.",
        "savaisTu": "Elle se trouve près des frontières du Liberia et de la Côte d’Ivoire.",
        "source": "Wikipédia « Nzérékoré »"
    },
    {
        "id": "QGN-0018",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Géographie",
        "question": "Dans quelle région naturelle se trouve la ville de Kindia ?",
        "choix": [
            "La Moyenne-Guinée",
            "La Haute-Guinée",
            "La Basse-Guinée",
            "La Guinée forestière"
        ],
        "bonneReponse": 2,
        "indice": "C’est la région côtière, autour de Conakry.",
        "commentaire": "Kindia se trouve en Basse-Guinée, à l’est de Conakry.",
        "savaisTu": "Kindia est réputée pour ses fruits, notamment les mangues et les agrumes.",
        "source": "Wikipédia « Kindia »"
    },
    {
        "id": "QGN-0019",
        "niveau": "Curieux",
        "domaine": "Guinée",
        "theme": "Économie et institutions",
        "question": "Quel minerai est surtout exploité dans la région de Boké ?",
        "choix": [
            "L’or",
            "Le pétrole",
            "La bauxite",
            "Le diamant"
        ],
        "bonneReponse": 2,
        "indice": "C’est une roche rougeâtre.",
        "commentaire": "La région de Boké est le grand centre d’extraction de bauxite.",
        "savaisTu": "La Guinée possède les plus grandes réserves de bauxite au monde.",
        "source": "USGS, Mineral Commodity Summaries (bauxite)"
    }
]);
