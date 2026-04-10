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
,
  {
    id: 'ma-3e-ch2',
    subjectId: 'maths',
    grade: '3e',
    title: 'Le théorème de Thalès (approfondissement)',
    description: "Maîtriser le théorème de Thalès et sa réciproque pour calculer des longueurs et démontrer des parallélismes dans des configurations géométriques",
    order: 2,
    lessons: [
      {
        id: 'ma-3e-ch2-l1',
        title: 'Le théorème de Thalès et sa réciproque : méthode et applications',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Énoncé du théorème de Thalès',
            content: "Si dans un triangle OAB, les droites (MN) et (AB) sont parallèles, avec M sur [OA] et N sur [OB], alors :\n\nOM/OA = ON/OB = MN/AB\n\nCes trois rapports sont égaux (on dit que les droites parallèles « coupent proportionnellement » les côtés du triangle).\n\nDe plus, on a aussi :\nOM/MA = ON/NB = MN/(AB − MN)\n\nLe théorème de Thalès permet de calculer une longueur inconnue dans une figure comportant des droites parallèles."
          },
          {
            type: 'keypoint',
            title: 'Configuration classique et méthode de calcul',
            content: "Méthode en 4 étapes pour appliquer le théorème de Thalès :\n\nÉtape 1 — Identifier la configuration : repérer le sommet commun (O), les deux droites sécantes et les deux droites parallèles.\n\nÉtape 2 — Vérifier que les conditions sont remplies : M appartient à [OA], N appartient à [OB] et (MN) ∥ (AB).\n\nÉtape 3 — Écrire l'égalité des rapports :\nOM/OA = ON/OB = MN/AB\n\nÉtape 4 — Résoudre l'équation pour trouver la longueur inconnue.\n\nExemple numérique :\n- OA = 12 cm, OM = 8 cm, OB = 15 cm, (MN) ∥ (AB).\n- D'après Thalès : ON/OB = OM/OA → ON/15 = 8/12 → ON = 15 × 8/12 = 10 cm."
          },
          {
            type: 'keypoint',
            title: 'La réciproque du théorème de Thalès',
            content: "La réciproque permet de démontrer que deux droites sont parallèles à partir de rapports de longueurs.\n\nÉnoncé de la réciproque :\nSi M est sur [OA], N est sur [OB], et si OM/OA = ON/OB, alors les droites (MN) et (AB) sont parallèles.\n\nMéthode pour utiliser la réciproque :\n1. Calculer les deux rapports OM/OA et ON/OB.\n2. Vérifier s'ils sont égaux.\n3. Si oui, conclure que (MN) ∥ (AB) par la réciproque du théorème de Thalès.\n\nExemple :\n- OM = 6, OA = 9, ON = 8, OB = 12.\n- OM/OA = 6/9 = 2/3 et ON/OB = 8/12 = 2/3.\n- Les rapports sont égaux, donc (MN) ∥ (AB) par la réciproque du théorème de Thalès."
          },
          {
            type: 'definition',
            title: 'Configuration de la droite des milieux',
            content: "Un cas particulier important : si M et N sont les milieux respectifs de [OA] et [OB], alors (MN) ∥ (AB) et MN = AB/2.\n\nRéciproquement, si (MN) ∥ (AB) et OM = MA, alors ON = NB et MN = AB/2.\n\nC'est le théorème des milieux, qui est un cas particulier du théorème de Thalès avec rapport 1/2."
          },
          {
            type: 'example',
            title: 'Problème complet avec rédaction',
            content: "Problème : Dans un triangle OAB, on sait que OA = 10 cm, OB = 15 cm, OM = 6 cm et ON = 9 cm, avec M sur [OA] et N sur [OB]. Montrer que (MN) ∥ (AB).\n\nRédaction attendue :\n\nCalculons les rapports OM/OA et ON/OB :\n- OM/OA = 6/10 = 3/5\n- ON/OB = 9/15 = 3/5\n\nLes deux rapports sont égaux (ils valent tous les deux 3/5).\n\nDe plus, M est sur le segment [OA] et N est sur le segment [OB].\n\nDonc, d'après la réciproque du théorème de Thalès, les droites (MN) et (AB) sont parallèles.\n\nConclusion : (MN) ∥ (AB). ∎"
          },
          {
            type: 'warning',
            title: 'Erreurs fréquentes et pièges à éviter',
            content: "- Ne pas inverser les rapports : OM/OA = ON/OB (et non OM/MA = ON/OB).\n- Vérifier que M est bien sur [OA] (entre O et A) et N sur [OB] avant d'appliquer le théorème.\n- Dans la rédaction de la réciproque, ne pas oublier de préciser les positions de M et N sur les segments.\n- Ne pas confondre le théorème direct (calculer une longueur) et la réciproque (démontrer un parallélisme).\n- Toujours réduire les fractions pour vérifier l'égalité des rapports."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-3e-ch2-q1',
        title: 'Quiz : Le théorème de Thalès',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans un triangle OAB, (MN) ∥ (AB) avec M sur [OA] et N sur [OB]. Si OA = 10, OM = 6 et OB = 20, quelle est la valeur de ON ?",
            options: ['8', '10', '12', '15'],
            correctAnswer: 2,
            explanation: "D'après le théorème de Thalès : OM/OA = ON/OB → 6/10 = ON/20 → ON = 20 × 6/10 = 12. La valeur de ON est donc 12."
          },
          {
            id: 'q2',
            question: "À quoi sert la réciproque du théorème de Thalès ?",
            options: [
              "À calculer une longueur inconnue dans un triangle",
              "À démontrer que deux droites sont parallèles",
              "À calculer l'aire d'un triangle",
              "À trouver les angles d'un triangle"
            ],
            correctAnswer: 1,
            explanation: "La réciproque du théorème de Thalès permet de démontrer que deux droites sont parallèles, à partir de l'égalité de deux rapports de longueurs. C'est l'outil de démonstration de parallélisme en 3e."
          },
          {
            id: 'q3',
            question: "M et N sont les milieux de [OA] et [OB]. Si AB = 14 cm, quelle est la longueur de MN ?",
            options: ['14 cm', '7 cm', '28 cm', 'On ne peut pas savoir'],
            correctAnswer: 1,
            explanation: "D'après le théorème des milieux (cas particulier de Thalès avec rapport 1/2) : si M et N sont les milieux de [OA] et [OB], alors (MN) ∥ (AB) et MN = AB/2 = 14/2 = 7 cm."
          },
          {
            id: 'q4',
            question: "Pour vérifier que (MN) ∥ (AB) par la réciproque de Thalès, on calcule OM/OA = 4/6 et ON/OB = 6/9. Ces droites sont-elles parallèles ?",
            options: [
              "Non, car les fractions ne sont pas écrites de la même façon",
              "Oui, car 4/6 = 2/3 et 6/9 = 2/3, les rapports sont égaux",
              "Non, car 4 ≠ 6",
              "On ne peut pas conclure sans connaître les angles"
            ],
            correctAnswer: 1,
            explanation: "4/6 = 2/3 et 6/9 = 2/3. Les deux rapports sont égaux. Donc, par la réciproque du théorème de Thalès, (MN) ∥ (AB). Il faut toujours simplifier les fractions pour comparer les rapports."
          },
          {
            id: 'q5',
            question: "Dans un triangle OAB, (MN) ∥ (AB), OM = 5, MA = 3. Si AB = 16 cm, quelle est la longueur de MN ?",
            options: ['8 cm', '10 cm', '6 cm', '12 cm'],
            correctAnswer: 1,
            explanation: "OA = OM + MA = 5 + 3 = 8. Le rapport est OM/OA = 5/8. Par Thalès : MN/AB = OM/OA → MN/16 = 5/8 → MN = 16 × 5/8 = 10 cm."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-3e-ch2-e1',
        title: 'Vrai ou Faux : Le théorème de Thalès',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le théorème de Thalès s'applique uniquement si les droites parallèles coupent deux droites sécantes issues d'un même point.",
            isTrue: true,
            explanation: "Oui, le théorème de Thalès nécessite une configuration avec un sommet commun (O) et deux droites sécantes issues de ce point, coupées par deux droites parallèles. Sans ce sommet commun, on ne peut pas appliquer le théorème directement."
          },
          {
            type: 'true-false',
            statement: "Si OM/OA = ON/OB = 2/3, alors MN = (2/3) × AB.",
            isTrue: true,
            explanation: "D'après le théorème de Thalès : OM/OA = ON/OB = MN/AB. Si ce rapport vaut 2/3, alors MN/AB = 2/3, donc MN = (2/3) × AB. Les trois rapports sont toujours égaux."
          },
          {
            type: 'true-false',
            statement: "La réciproque du théorème de Thalès permet de calculer une longueur inconnue.",
            isTrue: false,
            explanation: "Non, la réciproque sert à démontrer que deux droites sont parallèles à partir de l'égalité de rapports de longueurs. C'est le théorème direct qui permet de calculer une longueur inconnue à partir du parallélisme de deux droites."
          },
          {
            type: 'true-false',
            statement: "Si M est le milieu de [OA] et N le milieu de [OB], alors MN = AB.",
            isTrue: false,
            explanation: "D'après le théorème des milieux, si M et N sont les milieux de [OA] et [OB], alors MN = AB/2 (et non MN = AB). La droite des milieux est deux fois plus courte que la base du triangle."
          }
        ]
      }
    ]
  },
  {
    id: 'ma-3e-ch3',
    subjectId: 'maths',
    grade: '3e',
    title: 'La trigonométrie dans le triangle rectangle',
    description: "Utiliser les rapports trigonométriques (sinus, cosinus, tangente) pour calculer des longueurs et des angles dans un triangle rectangle",
    order: 3,
    lessons: [
      {
        id: 'ma-3e-ch3-l1',
        title: 'Sinus, cosinus et tangente : définitions, formules et applications',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Les rapports trigonométriques dans un triangle rectangle',
            content: "Dans un triangle rectangle en A, pour un angle aigu B donné :\n\n• Le côté opposé à l'angle B : le côté qui ne touche pas l'angle B et n'est pas l'hypoténuse.\n• Le côté adjacent à l'angle B : le côté qui touche l'angle B et n'est pas l'hypoténuse.\n• L'hypoténuse : le côté opposé à l'angle droit (le plus long côté).\n\nLes trois rapports trigonométriques sont :\n\nsin(B) = côté opposé / hypoténuse\ncos(B) = côté adjacent / hypoténuse\ntan(B) = côté opposé / côté adjacent\n\nMoyen mnémotechnique : SOH-CAH-TOA\n- S = O/H (Sinus = Opposé / Hypoténuse)\n- C = A/H (Cosinus = Adjacent / Hypoténuse)\n- T = O/A (Tangente = Opposé / Adjacent)"
          },
          {
            type: 'keypoint',
            title: 'Calculer une longueur inconnue',
            content: "Pour calculer une longueur inconnue dans un triangle rectangle :\n\n1. Identifier l'angle aigu de référence.\n2. Nommer les côtés (opposé, adjacent, hypoténuse) par rapport à cet angle.\n3. Choisir le bon rapport trigonométrique selon les données.\n4. Mettre en place l'équation et résoudre.\n\nExemple :\nTriangle rectangle en A, angle B = 35°, hypoténuse BC = 10 cm. Calculer AC (côté opposé à B).\n\nsin(B) = AC/BC\nsin(35°) = AC/10\nAC = 10 × sin(35°)\nAC ≈ 10 × 0,574\nAC ≈ 5,74 cm"
          },
          {
            type: 'keypoint',
            title: 'Calculer un angle inconnu',
            content: "Pour trouver un angle inconnu, on utilise les fonctions trigonométriques inverses (arc-sinus, arc-cosinus, arc-tangente), notées sin⁻¹, cos⁻¹ ou tan⁻¹ sur la calculatrice (touche « sin⁻¹ » ou « arcsin »).\n\nMéthode :\n1. Identifier les longueurs connues et le rapport correspondant.\n2. Calculer la valeur numérique du rapport.\n3. Appliquer la fonction inverse sur la calculatrice.\n\nExemple :\nTriangle rectangle en A, AB = 8 cm (adjacent à B), BC = 12 cm (hypoténuse). Calculer l'angle B.\n\ncos(B) = AB/BC = 8/12 = 0,667\nB = cos⁻¹(0,667)\nB ≈ 48,2°\n\nVérification : la somme des angles d'un triangle vaut 180°. Angle A = 90°, angle B ≈ 48,2°, donc angle C ≈ 180° − 90° − 48,2° = 41,8°."
          },
          {
            type: 'keypoint',
            title: 'Valeurs trigonométriques à connaître par cœur',
            content: "Certaines valeurs exactes sont à connaître pour le Brevet :\n\n          | 0°  | 30°     | 45°        | 60°      | 90° |\n sin      | 0   | 1/2     | √2/2       | √3/2     | 1   |\n cos      | 1   | √3/2    | √2/2       | 1/2      | 0   |\n tan      | 0   | √3/3    | 1          | √3       | —   |\n\nApproximations décimales utiles :\n- sin(30°) = 0,5 ; cos(30°) ≈ 0,866\n- sin(45°) ≈ 0,707 ; cos(45°) ≈ 0,707\n- sin(60°) ≈ 0,866 ; cos(60°) = 0,5\n\nRelation fondamentale : sin²(α) + cos²(α) = 1 pour tout angle α."
          },
          {
            type: 'example',
            title: 'Problème complet : escalier et pente',
            content: "Problème : Un escalier forme un angle de 40° avec le sol. La montée (hauteur verticale) mesure 3,5 m. Quelle est la longueur de la rampe (hypoténuse) ? Quelle est la distance horizontale parcourue ?\n\nSolution :\nLe triangle est rectangle en A (angle sol/hauteur).\nL'angle de référence est B = 40°.\n- Opposé (côté vertical) = 3,5 m\n- Hypoténuse = rampe = ?\n- Adjacent (distance horizontale) = ?\n\nCalcul de la rampe (hypoténuse) :\nsin(40°) = opposé / hypoténuse = 3,5 / rampe\nrampe = 3,5 / sin(40°) ≈ 3,5 / 0,643 ≈ 5,44 m\n\nCalcul de la distance horizontale :\ntan(40°) = opposé / adjacent = 3,5 / distance\ndistance = 3,5 / tan(40°) ≈ 3,5 / 0,839 ≈ 4,17 m\n\nConclusion : la rampe mesure environ 5,44 m et la distance horizontale est d'environ 4,17 m."
          },
          {
            type: 'warning',
            title: 'Points de vigilance pour le Brevet',
            content: "- Vérifier que la calculatrice est bien en mode DEGRÉS (et non radians) avant tout calcul trigonométrique.\n- Bien identifier l'angle de référence avant de nommer les côtés (opposé, adjacent, hypoténuse).\n- L'hypoténuse est TOUJOURS le côté opposé à l'angle droit (le plus long côté du triangle rectangle).\n- Ne pas confondre sin et cos : si on connaît l'hypoténuse et le côté adjacent → cosinus ; si on connaît l'hypoténuse et le côté opposé → sinus.\n- Toujours vérifier le résultat : les deux angles aigus d'un triangle rectangle sont complémentaires (leur somme vaut 90°)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-3e-ch3-q1',
        title: 'Quiz : La trigonométrie dans le triangle rectangle',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans un triangle rectangle en A, avec l'angle B = 30° et l'hypoténuse BC = 10 cm, quelle est la longueur du côté AC (opposé à B) ?",
            options: ['5 cm', '8,66 cm', '10 cm', '7,07 cm'],
            correctAnswer: 0,
            explanation: "sin(B) = AC/BC → AC = BC × sin(30°) = 10 × 0,5 = 5 cm. La valeur de sin(30°) = 1/2 = 0,5 est une valeur à connaître par cœur."
          },
          {
            id: 'q2',
            question: "Quel rapport trigonométrique relie le côté adjacent à l'hypoténuse dans un triangle rectangle ?",
            options: ['Le sinus', 'La tangente', 'Le cosinus', 'La cotangente'],
            correctAnswer: 2,
            explanation: "Le cosinus d'un angle est égal au rapport : côté adjacent / hypoténuse. Le moyen mnémotechnique est CAH : Cosinus = Adjacent / Hypoténuse (SOH-CAH-TOA)."
          },
          {
            id: 'q3',
            question: "Dans un triangle rectangle en A, AB = 6 cm (côté adjacent à B) et AC = 6 cm (côté opposé à B). Quelle est la valeur de l'angle B ?",
            options: ['30°', '45°', '60°', '90°'],
            correctAnswer: 1,
            explanation: "tan(B) = AC/AB = 6/6 = 1. Or tan(45°) = 1. Donc B = 45°. Ce triangle rectangle avec les deux cathètes égales est un triangle isocèle rectangle, ses deux angles aigus valent tous les deux 45°."
          },
          {
            id: 'q4',
            question: "Un mât vertical de 8 m de haut est fixé au sol. Un câble part du sommet du mât et fait un angle de 60° avec le sol. Quelle est la longueur du câble (hypoténuse) ?",
            options: ['4 m', '9,24 m', '6,93 m', '16 m'],
            correctAnswer: 1,
            explanation: "sin(60°) = hauteur / câble = 8 / câble → câble = 8 / sin(60°) = 8 / 0,866 ≈ 9,24 m."
          },
          {
            id: 'q5',
            question: "Quelle relation fondamentale lie sin(α) et cos(α) pour tout angle α ?",
            options: ['sin(α) + cos(α) = 1', 'sin(α) × cos(α) = 1', 'sin²(α) + cos²(α) = 1', 'sin(α) / cos(α) = 1'],
            correctAnswer: 2,
            explanation: "La relation fondamentale de la trigonométrie est : sin²(α) + cos²(α) = 1. Elle découle directement du théorème de Pythagore appliqué au triangle rectangle de référence."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-3e-ch3-e1',
        title: 'Vrai ou Faux : La trigonométrie',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "L'hypoténuse d'un triangle rectangle est le côté adjacent à l'angle droit.",
            isTrue: false,
            explanation: "L'hypoténuse est le côté OPPOSÉ à l'angle droit, et non adjacent. C'est le plus long côté du triangle rectangle. Il est toujours en face de l'angle de 90°."
          },
          {
            type: 'true-false',
            statement: "Dans un triangle rectangle, sin(30°) = 0,5.",
            isTrue: true,
            explanation: "sin(30°) = 1/2 = 0,5 est une valeur exacte à connaître par cœur. De même, cos(60°) = 0,5 et tan(45°) = 1 sont des valeurs remarquables importantes."
          },
          {
            type: 'true-false',
            statement: "La tangente d'un angle est égale au rapport : côté adjacent / côté opposé.",
            isTrue: false,
            explanation: "La tangente est égale au rapport côté OPPOSÉ / côté ADJACENT (et non l'inverse). tan(α) = opposé/adjacent. Le moyen mnémotechnique TOA (Tangente = Opposé / Adjacent) aide à mémoriser cette formule."
          },
          {
            type: 'true-false',
            statement: "Pour calculer un angle inconnu à partir de son cosinus, on utilise la touche cos⁻¹ (ou arccos) de la calculatrice.",
            isTrue: true,
            explanation: "Oui, si cos(B) = 0,5, alors B = cos⁻¹(0,5) = 60°. Les fonctions inverses (sin⁻¹, cos⁻¹, tan⁻¹) permettent de retrouver un angle à partir de la valeur de son rapport trigonométrique. Il faut s'assurer que la calculatrice est en mode degrés."
          }
        ]
      }
    ]
  },
  {
    id: 'ma-3e-ch4',
    subjectId: 'maths',
    grade: '3e',
    title: 'Les probabilités',
    description: "Comprendre et calculer des probabilités simples et conditionnelles, utiliser les tableaux et arbres des possibilités pour les expériences composées",
    order: 4,
    lessons: [
      {
        id: 'ma-3e-ch4-l1',
        title: 'Probabilités : définitions, calculs et représentations',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Vocabulaire fondamental des probabilités',
            content: "• Expérience aléatoire : une expérience dont on ne peut pas prévoir le résultat à l'avance (lancer un dé, tirer une carte, etc.).\n\n• Univers (ou espace des possibles) Ω : l'ensemble de tous les résultats possibles de l'expérience.\nExemple : pour un dé à 6 faces, Ω = {1 ; 2 ; 3 ; 4 ; 5 ; 6}.\n\n• Événement : un sous-ensemble de l'univers Ω. On le note par une lettre majuscule (A, B, C...).\nExemple : A = « obtenir un nombre pair » = {2 ; 4 ; 6}.\n\n• Événement élémentaire : un événement qui ne contient qu'un seul résultat possible.\nExemple : {3} est un événement élémentaire.\n\n• Événement certain : il contient tous les résultats possibles (probabilité = 1).\n• Événement impossible : il ne contient aucun résultat (probabilité = 0)."
          },
          {
            type: 'keypoint',
            title: 'Calcul d\'une probabilité (équiprobabilité)',
            content: "Lorsque tous les résultats sont équiprobables (même chance d'apparaître), la probabilité d'un événement A est :\n\nP(A) = nombre de cas favorables / nombre de cas possibles\n\nLa probabilité est toujours un nombre entre 0 et 1 (ou entre 0 % et 100 %).\n\nExemple 1 — Dé équilibré :\nA = « obtenir un nombre strictement supérieur à 4 » = {5 ; 6}\nP(A) = 2/6 = 1/3 ≈ 0,33 ≈ 33 %\n\nExemple 2 — Tirage d'une carte dans un jeu de 52 cartes :\nB = « tirer un cœur »\nP(B) = 13/52 = 1/4 = 0,25 = 25 %"
          },
          {
            type: 'keypoint',
            title: 'L\'événement contraire',
            content: "L'événement contraire de A (noté Ā ou A̅) est l'événement « A ne se réalise pas ».\n\nPropriété fondamentale : P(Ā) = 1 − P(A)\n\nCette propriété est très utile car il est parfois plus simple de calculer la probabilité du contraire.\n\nExemple :\nOn lance un dé. A = « obtenir un 6 ».\nP(A) = 1/6\nP(Ā) = P(« ne pas obtenir de 6 ») = 1 − 1/6 = 5/6\n\nAutre exemple :\nUne urne contient 3 boules rouges, 5 boules bleues et 2 boules vertes (10 boules au total).\nB = « tirer une boule rouge ».\nP(B) = 3/10\nP(B̄) = 1 − 3/10 = 7/10 (probabilité de ne pas tirer de rouge)"
          },
          {
            type: 'definition',
            title: 'Les arbres de probabilités (expériences composées)',
            content: "Un arbre de probabilités représente une expérience aléatoire en plusieurs étapes.\n\nRègle 1 : Sur chaque branche, on indique la probabilité de passer à l'étape suivante.\nRègle 2 : La somme des probabilités issues d'un même nœud est toujours égale à 1.\nRègle 3 : La probabilité d'un chemin est égale au PRODUIT des probabilités le long du chemin.\nRègle 4 : La probabilité d'un événement est égale à la SOMME des probabilités de tous les chemins qui y aboutissent.\n\nExemple : On tire deux billes avec remise dans une urne contenant 2 rouges (R) et 3 bleues (B) sur 5.\nP(R) = 2/5 et P(B) = 3/5 à chaque tirage.\n\nLes 4 chemins possibles :\n- R puis R : P = 2/5 × 2/5 = 4/25\n- R puis B : P = 2/5 × 3/5 = 6/25\n- B puis R : P = 3/5 × 2/5 = 6/25\n- B puis B : P = 3/5 × 3/5 = 9/25\n\nVérification : 4/25 + 6/25 + 6/25 + 9/25 = 25/25 = 1 ✓\n\nP(une rouge et une bleue, dans n'importe quel ordre) = P(R puis B) + P(B puis R) = 6/25 + 6/25 = 12/25"
          },
          {
            type: 'example',
            title: 'Tableau des fréquences et probabilités',
            content: "Les tableaux à double entrée permettent d'analyser des expériences comportant deux caractères.\n\nExemple : Dans une classe de 30 élèves :\n          | Fille | Garçon | Total\n Lunettes |   6   |   4    |  10\n Sans      |  12   |   8    |  20\n Total     |  18   |  12    |  30\n\nOn choisit un élève au hasard :\n• P(fille) = 18/30 = 3/5\n• P(lunettes) = 10/30 = 1/3\n• P(fille ET lunettes) = 6/30 = 1/5\n• P(garçon OU lunettes) = (12 + 10 − 4)/30 = 18/30 = 3/5\n  (on retranche les garçons avec lunettes comptés deux fois)"
          },
          {
            type: 'warning',
            title: 'Erreurs fréquentes en probabilités',
            content: "- Oublier que P(A) + P(Ā) = 1 : cette propriété simplifie beaucoup de calculs.\n- Confondre « avec remise » et « sans remise » : sans remise, les probabilités changent à chaque tirage.\n- Dans un arbre, multiplier (et non additionner) les probabilités le long d'un même chemin.\n- Pour plusieurs chemins menant au même événement, additionner leurs probabilités.\n- Une probabilité ne peut pas être supérieure à 1 ni inférieure à 0 : vérifier le résultat.\n- Ne pas oublier de vérifier que la somme de toutes les probabilités vaut bien 1."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-3e-ch4-q1',
        title: 'Quiz : Les probabilités',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "On lance un dé équilibré à 6 faces. Quelle est la probabilité d'obtenir un nombre pair ?",
            options: ['1/6', '1/3', '1/2', '2/3'],
            correctAnswer: 2,
            explanation: "Les nombres pairs sur un dé sont {2 ; 4 ; 6}, soit 3 résultats favorables sur 6 possibles. P(pair) = 3/6 = 1/2."
          },
          {
            id: 'q2',
            question: "La probabilité qu'il pleuve demain est de 0,3. Quelle est la probabilité qu'il ne pleuve pas ?",
            options: ['0,3', '0,6', '0,7', '1,3'],
            correctAnswer: 2,
            explanation: "P(ne pas pleuvoir) = 1 − P(pleuvoir) = 1 − 0,3 = 0,7. La propriété de l'événement contraire donne P(Ā) = 1 − P(A)."
          },
          {
            id: 'q3',
            question: "Une urne contient 4 boules rouges et 6 boules bleues. On tire une boule. Quelle est la probabilité de tirer une boule rouge ?",
            options: ['4/6', '4/10', '6/10', '1/4'],
            correctAnswer: 1,
            explanation: "Il y a 4 boules rouges sur 10 boules au total (4 + 6 = 10). P(rouge) = 4/10 = 2/5. On divise le nombre de cas favorables par le nombre de cas possibles."
          },
          {
            id: 'q4',
            question: "Dans un arbre de probabilités à deux étapes, comment calcule-t-on la probabilité d'un chemin ?",
            options: [
              "On additionne les probabilités des deux branches",
              "On multiplie les probabilités des deux branches",
              "On soustrait la deuxième probabilité de la première",
              "On divise la première probabilité par la deuxième"
            ],
            correctAnswer: 1,
            explanation: "Dans un arbre de probabilités, la probabilité d'un chemin est égale au PRODUIT des probabilités le long du chemin. Pour trouver la probabilité d'un événement formé de plusieurs chemins, on ADDITIONNE ensuite les probabilités de ces chemins."
          },
          {
            id: 'q5',
            question: "On tire deux cartes avec remise dans un jeu de 32 cartes (8 cœurs). Quelle est la probabilité de tirer deux cœurs consécutifs ?",
            options: ['1/4', '1/16', '1/8', '2/32'],
            correctAnswer: 1,
            explanation: "P(cœur) = 8/32 = 1/4 à chaque tirage (avec remise, la probabilité ne change pas). P(deux cœurs) = P(cœur) × P(cœur) = 1/4 × 1/4 = 1/16."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-3e-ch4-e1',
        title: 'Vrai ou Faux : Les probabilités',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La probabilité d'un événement est toujours comprise entre 0 et 1 inclus.",
            isTrue: true,
            explanation: "Oui, toute probabilité est un nombre compris entre 0 (événement impossible) et 1 (événement certain), inclus. Une probabilité ne peut pas être négative ni supérieure à 1."
          },
          {
            type: 'true-false',
            statement: "Dans un arbre de probabilités, la somme des probabilités issues d'un même nœud peut être différente de 1.",
            isTrue: false,
            explanation: "Non, la somme des probabilités issues d'un même nœud est TOUJOURS égale à 1. C'est une propriété fondamentale des arbres de probabilités. Si cette somme n'est pas égale à 1, il y a une erreur dans les données ou les calculs."
          },
          {
            type: 'true-false',
            statement: "Si P(A) = 0,6, alors P(événement contraire de A) = 0,4.",
            isTrue: true,
            explanation: "P(Ā) = 1 − P(A) = 1 − 0,6 = 0,4. La propriété de l'événement contraire est P(A) + P(Ā) = 1, ce qui est l'une des formules de base des probabilités."
          },
          {
            type: 'true-false',
            statement: "Lors d'un tirage sans remise, les probabilités restent identiques à chaque étape.",
            isTrue: false,
            explanation: "Lors d'un tirage SANS remise, les probabilités changent à chaque étape car l'objet tiré n'est pas remis dans l'ensemble. Le nombre de cas possibles diminue à chaque tirage. Seul le tirage AVEC remise conserve des probabilités identiques à chaque étape."
          }
        ]
      }
    ]
  }
];
