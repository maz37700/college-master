import type { Chapter } from '../../types';

export const maths3e: Chapter[] = [
  {
    id: 'ma-3e-ch1',
    subjectId: 'maths',
    grade: '3e',
    title: 'Les fonctions',
    description: "Comprendre la notion de fonction, calculer images et antécédents, étudier les fonctions linéaires et affines",
    order: 1,
    lessons: [
      {
        id: 'ma-3e-ch1-l1',
        title: "Les fonctions : image, antécédent, fonctions linéaire et affine",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Notion de fonction",
            content: "Une fonction f associe à chaque nombre x (appartenant à un ensemble de départ) un unique nombre y (appartenant à un ensemble d'arrivée).\n\nOn note : y = f(x), ce qui se lit « f de x ».\n\nExemple : f(x) = 2x + 3\n- f est le nom de la fonction.\n- x est la variable (l'entrée).\n- 2x + 3 est l'expression algébrique (la règle de calcul)."
          },
          {
            type: 'keypoint',
            title: "Image et antécédent",
            content: "Image : Le nombre f(x) est l'image de x par la fonction f.\n→ Pour calculer l'image d'un nombre, on remplace x par ce nombre dans l'expression.\n\nAntécédent : x est un antécédent de y si f(x) = y.\n→ Pour trouver un antécédent, on résout l'équation f(x) = y.\n\nExemple avec f(x) = 2x + 3 :\n• Image de 4 : f(4) = 2 × 4 + 3 = 8 + 3 = 11. L'image de 4 est 11.\n• Antécédent de 9 : 2x + 3 = 9 → 2x = 6 → x = 3. L'antécédent de 9 est 3."
          },
          {
            type: 'definition',
            title: "Fonction linéaire",
            content: "Une fonction linéaire est de la forme f(x) = ax, où a est un nombre réel appelé coefficient.\n\nPropriétés :\n- Sa représentation graphique est une droite passant par l'origine O(0 ; 0).\n- a est le coefficient directeur (ou pente) de la droite.\n\nExemples : f(x) = 3x, g(x) = −2x, h(x) = 0,5x"
          },
          {
            type: 'definition',
            title: "Fonction affine",
            content: "Une fonction affine est de la forme f(x) = ax + b, où a et b sont des réels.\n\n- a est le coefficient directeur (pente de la droite).\n- b est l'ordonnée à l'origine (valeur de f(0), point d'intersection avec l'axe des ordonnées).\n\nSa représentation graphique est une droite.\n\nExemple : f(x) = 2x − 1\n- Coefficient directeur : a = 2 (la droite monte de 2 unités quand x augmente de 1).\n- Ordonnée à l'origine : b = −1, donc la droite coupe l'axe des ordonnées en (0 ; −1)."
          },
          {
            type: 'keypoint',
            title: "Tracer la droite représentant une fonction affine",
            content: "Pour tracer la droite y = ax + b, il suffit de deux points :\n\nMéthode :\n1. Calculer f(0) = b → point A(0 ; b)\n2. Calculer f(1) = a + b → point B(1 ; a + b)\n3. Tracer la droite passant par A et B.\n\nExemple : f(x) = 2x − 1\n- f(0) = −1 → point A(0 ; −1)\n- f(1) = 2(1) − 1 = 1 → point B(1 ; 1)\n→ On trace la droite passant par A(0 ; −1) et B(1 ; 1)."
          },
          {
            type: 'keypoint',
            title: "Signe du coefficient directeur et variation",
            content: "Le signe de a détermine si la fonction est croissante ou décroissante :\n\n• a > 0 : la fonction est croissante (la droite monte de gauche à droite).\n• a < 0 : la fonction est décroissante (la droite descend de gauche à droite).\n• a = 0 : la fonction est constante (droite horizontale), f(x) = b.\n\nCas particulier : une fonction linéaire f(x) = ax est une fonction affine avec b = 0."
          },
          {
            type: 'example',
            title: "Déterminer l'expression d'une fonction affine à partir de deux points",
            content: "On sait que la droite passe par A(0 ; 2) et B(3 ; 8).\n\nEtape 1 — Trouver b :\nb = ordonnée à l'origine = 2 (point A est sur l'axe des ordonnées).\n\nEtape 2 — Trouver a :\na = (yB − yA) / (xB − xA) = (8 − 2) / (3 − 0) = 6 / 3 = 2\n\nDonc f(x) = 2x + 2."
          },
          {
            type: 'warning',
            title: "Points essentiels à retenir",
            content: "- Une fonction linéaire passe TOUJOURS par l'origine (0 ; 0).\n- Pour calculer une IMAGE, on remplace x par la valeur donnée.\n- Pour calculer un ANTÉCÉDENT, on résout l'équation f(x) = valeur donnée.\n- Ne pas confondre coefficient directeur (a) et ordonnée à l'origine (b).\n- Une fonction affine avec a > 0 est croissante ; avec a < 0, elle est décroissante."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-3e-ch1-q1',
        title: "Quiz : Les fonctions",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Soit f(x) = 3x − 2. Quelle est l'image de 5 par f ?",
            options: ['11', '13', '17', '7'],
            correctAnswer: 1,
            explanation: "f(5) = 3 × 5 − 2 = 15 − 2 = 13. L'image de 5 par f est 13."
          },
          {
            id: 'q2',
            question: "Soit g(x) = 4x + 1. Quel est l'antécédent de 17 par g ?",
            options: ['3', '4', '5', '69'],
            correctAnswer: 1,
            explanation: "On résout 4x + 1 = 17 → 4x = 16 → x = 4. L'antécédent de 17 par g est 4."
          },
          {
            id: 'q3',
            question: "Parmi ces fonctions, laquelle est une fonction linéaire ?",
            options: ['f(x) = 2x + 5', 'f(x) = 3x', 'f(x) = x² + 1', 'f(x) = 7'],
            correctAnswer: 1,
            explanation: "Une fonction linéaire est de la forme f(x) = ax. Seule f(x) = 3x correspond à cette définition. f(x) = 2x + 5 est affine (b ≠ 0), f(x) = x² + 1 est quadratique, et f(x) = 7 est une constante."
          },
          {
            id: 'q4',
            question: "La droite représentant f(x) = −2x + 4 est-elle croissante ou décroissante ?",
            options: [
              "Croissante, car le coefficient directeur est positif",
              "Décroissante, car le coefficient directeur est négatif",
              "Constante, car b = 4",
              "On ne peut pas savoir sans tracer la droite"
            ],
            correctAnswer: 1,
            explanation: "Le coefficient directeur est a = −2 < 0. Une fonction affine avec a < 0 est décroissante : la droite descend de gauche à droite."
          },
          {
            id: 'q5',
            question: "Quelle est l'ordonnée à l'origine de la fonction f(x) = 5x − 3 ?",
            options: ['5', '3', '−3', '−5'],
            correctAnswer: 2,
            explanation: "L'ordonnée à l'origine est la valeur de f(0) = 5 × 0 − 3 = −3. C'est aussi la valeur de b dans f(x) = ax + b, soit b = −3."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-3e-ch1-e1',
        title: "Vrai ou Faux : Les fonctions",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La représentation graphique d'une fonction linéaire passe toujours par l'origine O(0 ; 0).",
            isTrue: true,
            explanation: "Une fonction linéaire est de la forme f(x) = ax. Pour x = 0, f(0) = a × 0 = 0. La droite passe donc toujours par l'origine."
          },
          {
            type: 'true-false',
            statement: "Pour la fonction f(x) = 2x + 6, l'image de 0 est 2.",
            isTrue: false,
            explanation: "f(0) = 2 × 0 + 6 = 6. L'image de 0 est 6, pas 2. C'est l'ordonnée à l'origine (b = 6)."
          },
          {
            type: 'true-false',
            statement: "Une fonction affine f(x) = ax + b avec a > 0 est une fonction croissante.",
            isTrue: true,
            explanation: "Lorsque le coefficient directeur a est positif, la fonction affine est croissante : quand x augmente, f(x) augmente. La droite monte de gauche à droite."
          },
          {
            type: 'true-false',
            statement: "Toute fonction linéaire est aussi une fonction affine.",
            isTrue: true,
            explanation: "Une fonction linéaire f(x) = ax est un cas particulier de fonction affine f(x) = ax + b avec b = 0. Donc toute fonction linéaire est bien une fonction affine."
          }
        ]
      }
    ]
  }
];
