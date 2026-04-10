import type { Chapter } from '../../types';

export const technologie5e: Chapter[] = [
  {
    id: 'tech-5e-ch1',
    subjectId: 'technologie',
    grade: '5e',
    title: "L'informatique et la programmation",
    description: "Comprendre les bases des algorithmes et créer des programmes simples avec Scratch",
    order: 1,
    lessons: [
      {
        id: 'tech-5e-ch1-l1',
        title: "Algorithmes et programmation avec Scratch",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce qu'un algorithme ?",
            content: "Un algorithme est une suite finie et ordonnée d'instructions permettant de résoudre un problème ou de réaliser une tâche. C'est une recette que l'ordinateur suit pas à pas pour obtenir un résultat."
          },
          {
            type: 'keypoint',
            title: "Les trois structures de base",
            content: "Tout algorithme repose sur trois structures fondamentales :\n\n1. La séquence : les instructions s'exécutent les unes après les autres dans l'ordre.\n   Exemple : avancer de 10 pas → tourner à droite → avancer de 10 pas\n\n2. La condition (si…alors…sinon) : l'ordinateur choisit une action selon une situation.\n   Exemple : SI la couleur est rouge ALORS s'arrêter SINON avancer\n\n3. La boucle (répétition) : une série d'instructions se répète un certain nombre de fois.\n   Exemple : RÉPÉTER 4 fois (avancer de 100 pas, tourner de 90°)"
          },
          {
            type: 'definition',
            title: "Scratch : un langage de programmation visuel",
            content: "Scratch est un environnement de programmation visuel créé par le MIT. Au lieu d'écrire du texte, on assemble des blocs colorés qui représentent des instructions. Chaque bloc correspond à une action : bouger, tourner, dire quelque chose, jouer un son, etc.\n\nL'interface de Scratch comprend :\n- La scène : où le programme s'exécute et où les personnages (lutins) s'animent\n- Les lutins : les personnages ou objets que l'on programme\n- La palette de blocs : les instructions disponibles\n- La zone de scripts : où l'on assemble les blocs pour créer un programme"
          },
          {
            type: 'keypoint',
            title: "Les catégories de blocs dans Scratch",
            content: "Les blocs sont regroupés par catégories, chacune d'une couleur différente :\n\n- Mouvement (bleu foncé) : faire avancer, tourner, aller à une position\n- Apparence (violet) : changer de costume, afficher un message, modifier la taille\n- Son (rose) : jouer un son, régler le volume\n- Événements (jaune) : Quand le drapeau vert est cliqué, Quand une touche est pressée\n- Contrôle (orange) : attendre, répéter, si...alors, si...alors...sinon\n- Capteurs (cyan) : touche-t-on une couleur ?, position de la souris\n- Opérateurs (vert) : calculs mathématiques, comparaisons\n- Variables (rouge orangé) : stocker et modifier des valeurs"
          },
          {
            type: 'example',
            title: "Exemple : dessiner un carré avec Scratch",
            content: "Pour dessiner un carré, on peut utiliser une boucle :\n\nQuand [drapeau vert] est cliqué\nStylo en position d'écriture\nRépéter (4) fois\n   Avancer de (100) pas\n   Tourner de (90) degrés\n\nExplication : le lutin avance de 100 pas et tourne de 90° quatre fois, ce qui trace un carré parfait. On utilise une boucle « Répéter 4 fois » plutôt que d'écrire les mêmes instructions quatre fois de suite."
          },
          {
            type: 'keypoint',
            title: "Variables et données",
            content: "Une variable est une boîte dans laquelle on stocke une information (un nombre, un mot). Elle peut changer de valeur pendant le programme.\n\nExemple : une variable « Score » commence à 0 et augmente de 1 chaque fois que le joueur attrape un objet.\n\nDans Scratch : Définir [Score] à (0)\nQuand le lutin touche l'objet → Ajouter (1) à [Score]"
          },
          {
            type: 'warning',
            title: "Attention aux erreurs courantes",
            content: "Quelques erreurs fréquentes à éviter en programmation :\n\n- Oublier de cliquer sur le drapeau vert pour démarrer le programme\n- Confondre « Répéter X fois » (nombre fixe) et « Répéter jusqu'à » (condition)\n- Ne pas réinitialiser les variables au début du programme (ex : remettre le score à 0)\n- Mal indenter ou imbriquer les blocs : un bloc à l'intérieur d'un autre change complètement le comportement du programme"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-5e-ch1-q1',
        title: "Quiz : Algorithmes et programmation",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qu'est-ce qu'un algorithme ?",
            options: [
              "Un type d'ordinateur très puissant",
              "Une suite ordonnée d'instructions pour résoudre un problème",
              "Un langage de programmation pour adultes",
              "Un logiciel de traitement de texte"
            ],
            correctAnswer: 1,
            explanation: "Un algorithme est une suite finie et ordonnée d'instructions qui permet de résoudre un problème étape par étape."
          },
          {
            id: 'q2',
            question: "Dans Scratch, quelle structure permet de répéter une série d'instructions un nombre fixe de fois ?",
            options: [
              "Si...alors",
              "Attendre X secondes",
              "Répéter X fois",
              "Quand le drapeau vert est cliqué"
            ],
            correctAnswer: 2,
            explanation: "Le bloc « Répéter X fois » est une boucle qui exécute les instructions qu'il contient un nombre précis de fois."
          },
          {
            id: 'q3',
            question: "Pour dessiner un carré avec Scratch en utilisant une boucle « Répéter 4 fois », de combien de degrés le lutin doit-il tourner à chaque étape ?",
            options: ["45°", "60°", "90°", "180°"],
            correctAnswer: 2,
            explanation: "Un carré a 4 angles droits de 90° chacun. En répétant 4 fois « avancer puis tourner de 90° », on obtient un carré parfait."
          },
          {
            id: 'q4',
            question: "Quelle est la couleur des blocs « Contrôle » dans Scratch (blocs si…alors, répéter, attendre) ?",
            options: ["Bleu foncé", "Violet", "Orange", "Vert"],
            correctAnswer: 2,
            explanation: "Dans Scratch, les blocs de la catégorie Contrôle (répéter, si...alors, attendre) sont de couleur orange."
          },
          {
            id: 'q5',
            question: "Qu'est-ce qu'une variable en programmation ?",
            options: [
              "Un bloc qui fait bouger le lutin",
              "Un espace mémoire qui stocke une information pouvant changer",
              "Une image de fond de la scène",
              "Un son que le lutin peut jouer"
            ],
            correctAnswer: 1,
            explanation: "Une variable est une boîte mémoire qui stocke une valeur (nombre, texte) pouvant évoluer au cours du programme, comme un score ou un compteur."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-5e-ch1-e1',
        title: "Vrai ou Faux : Concepts de programmation",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Scratch est un environnement de programmation visuel où l'on assemble des blocs pour créer des programmes.",
            isTrue: true,
            explanation: "Vrai. Scratch est un langage de programmation visuel créé par le MIT, où les instructions sont représentées par des blocs colorés que l'on assemble."
          },
          {
            type: 'true-false',
            statement: "Dans une boucle « Répéter 4 fois », les instructions à l'intérieur s'exécutent une seule fois.",
            isTrue: false,
            explanation: "Faux. Dans une boucle « Répéter 4 fois », les instructions s'exécutent 4 fois de suite, pas une seule fois."
          },
          {
            type: 'true-false',
            statement: "La structure « si…alors…sinon » permet au programme de choisir entre deux actions selon une condition.",
            isTrue: true,
            explanation: "Vrai. La structure conditionnelle si…alors…sinon permet d'exécuter une action si la condition est vraie, et une autre action si la condition est fausse."
          },
          {
            type: 'true-false',
            statement: "Un algorithme peut avoir un nombre infini d'instructions et ne jamais se terminer.",
            isTrue: false,
            explanation: "Faux. Par définition, un algorithme est une suite FINIE d'instructions : il doit toujours se terminer après un nombre limité d'étapes."
          },
          {
            type: 'true-false',
            statement: "Dans Scratch, les lutins sont les personnages ou objets que l'on peut programmer pour qu'ils se déplacent et interagissent sur la scène.",
            isTrue: true,
            explanation: "Vrai. Les lutins (sprites en anglais) sont les personnages ou objets programmables de Scratch ; ils évoluent sur la scène selon les scripts qu'on leur attribue."
          }
        ]
      }
    ]
  }
];
