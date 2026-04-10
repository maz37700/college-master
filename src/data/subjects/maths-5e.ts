import type { Chapter } from '../../types';

export const maths5e: Chapter[] = [
  {
    id: 'ma-5e-ch1',
    subjectId: 'maths',
    grade: '5e',
    title: 'Les nombres relatifs',
    description: 'Comprendre et calculer avec les nombres positifs et négatifs',
    order: 1,
    lessons: [
      {
        id: 'ma-5e-ch1-l1',
        title: 'Découvrir les nombres relatifs',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Nombre relatif',
            content: "Un nombre relatif est un nombre positif ou négatif. Il est composé d'un signe (+ ou -) et d'une partie numérique appelée valeur absolue."
          },
          {
            type: 'keypoint',
            title: 'Vocabulaire',
            content: "- Un nombre positif est supérieur à 0 (ex: +3 ou 3)\n- Un nombre négatif est inférieur à 0 (ex: -5)\n- Zéro n'est ni positif ni négatif\n- La valeur absolue de -7 est 7"
          },
          {
            type: 'example',
            title: 'Dans la vie courante',
            content: "- Température : -5 degrés C signifie 5 degrés sous zéro\n- Altitude : -200 m = 200 m sous le niveau de la mer\n- Compte bancaire : -50 euros = un découvert de 50 euros"
          },
          {
            type: 'keypoint',
            title: 'Sur la droite graduée',
            content: "Les nombres relatifs se placent sur une droite graduée :\n... -4  -3  -2  -1  0  +1  +2  +3  +4 ...\nPlus on va vers la droite, plus le nombre est grand.\nPlus on va vers la gauche, plus le nombre est petit."
          }
        ]
      },
      {
        id: 'ma-5e-ch1-l2',
        title: 'Addition et soustraction de nombres relatifs',
        xpReward: 15,
        content: [
          {
            type: 'keypoint',
            title: "Règle pour l'addition",
            content: "- Même signe : on additionne les valeurs absolues et on garde le signe commun.\n  (+3) + (+5) = +8\n  (-3) + (-5) = -8\n\n- Signes différents : on soustrait les valeurs absolues et on garde le signe du plus grand.\n  (+7) + (-3) = +4\n  (-7) + (+3) = -4"
          },
          {
            type: 'keypoint',
            title: 'Règle pour la soustraction',
            content: "Soustraire un nombre, c'est ajouter son opposé.\n  (+5) - (+3) = (+5) + (-3) = +2\n  (+5) - (-3) = (+5) + (+3) = +8\n  (-2) - (+4) = (-2) + (-4) = -6"
          },
          {
            type: 'example',
            title: 'Exemples résolus',
            content: "(-8) + (+3) = -5  (on fait 8-3=5, signe du plus grand : -)\n(+12) + (-7) = +5 (on fait 12-7=5, signe du plus grand : +)\n(-4) - (-9) = (-4) + (+9) = +5"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-5e-ch1-q1',
        title: 'Quiz : Les nombres relatifs',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel est le résultat de (-5) + (+3) ?",
            options: ['-8', '-2', '+2', '+8'],
            correctAnswer: 1,
            explanation: "Signes différents : 5 - 3 = 2, et le signe du plus grand (5) est négatif, donc -2."
          },
          {
            id: 'q2',
            question: "Quel est le résultat de (-3) - (-7) ?",
            options: ['-10', '-4', '+4', '+10'],
            correctAnswer: 2,
            explanation: "Soustraire -7 revient à ajouter +7 : (-3) + (+7) = +4."
          },
          {
            id: 'q3',
            question: "Quel nombre est le plus petit ?",
            options: ['-1', '0', '-10', '+2'],
            correctAnswer: 2,
            explanation: "-10 est le plus petit car sur la droite graduée, il est le plus à gauche."
          },
          {
            id: 'q4',
            question: "Quelle est la valeur absolue de -15 ?",
            options: ['-15', '0', '15', '-1'],
            correctAnswer: 2,
            explanation: "La valeur absolue est la distance à zéro, donc toujours positive. |-15| = 15."
          },
          {
            id: 'q5',
            question: "Quel est le résultat de (+6) + (-6) ?",
            options: ['12', '-12', '0', '6'],
            correctAnswer: 2,
            explanation: "Un nombre et son opposé s'annulent toujours : (+6) + (-6) = 0."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-5e-ch1-e1',
        title: 'Vrai ou Faux : Nombres relatifs',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "-3 est supérieur à -7",
            isTrue: true,
            explanation: "Sur la droite graduée, -3 est plus à droite que -7, donc -3 > -7."
          },
          {
            type: 'true-false',
            statement: "La somme de deux nombres négatifs est toujours négative.",
            isTrue: true,
            explanation: "Quand on additionne deux négatifs, on additionne les valeurs absolues et on garde le signe -."
          },
          {
            type: 'true-false',
            statement: "Zéro est un nombre négatif.",
            isTrue: false,
            explanation: "Zéro n'est ni positif ni négatif. C'est le nombre neutre."
          },
          {
            type: 'true-false',
            statement: "(-4) + (+4) = 8",
            isTrue: false,
            explanation: "(-4) + (+4) = 0. Un nombre et son opposé s'annulent."
          }
        ]
      }
    ]
  },
  {
    id: 'ma-5e-ch2',
    subjectId: 'maths',
    grade: '5e',
    title: 'Les fractions',
    description: 'Opérations et comparaison de fractions',
    order: 2,
    lessons: [
      {
        id: 'ma-5e-ch2-l1',
        title: 'Comparer et simplifier des fractions',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Fraction',
            content: "Une fraction est le quotient de deux nombres entiers. Le nombre du haut est le numérateur, celui du bas le dénominateur. Exemple : 3/4 (trois quarts)."
          },
          {
            type: 'keypoint',
            title: 'Fractions égales',
            content: "On obtient une fraction égale en multipliant (ou divisant) le numérateur et le dénominateur par un même nombre non nul.\n2/3 = 4/6 = 6/9 = 8/12"
          },
          {
            type: 'keypoint',
            title: 'Simplifier une fraction',
            content: "Pour simplifier, on divise le numérateur et le dénominateur par leur PGCD.\n12/18 : PGCD(12,18) = 6\n12/18 = 2/3"
          },
          {
            type: 'keypoint',
            title: 'Comparer des fractions',
            content: "Pour comparer des fractions, on les met au même dénominateur.\n2/3 et 3/4 ?\n2/3 = 8/12 et 3/4 = 9/12\nDonc 2/3 < 3/4"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-5e-ch2-q1',
        title: 'Quiz : Les fractions',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle fraction est égale à 2/5 ?",
            options: ['4/10', '3/6', '2/10', '4/5'],
            correctAnswer: 0,
            explanation: "2/5 = 4/10 (on multiplie numérateur et dénominateur par 2)."
          },
          {
            id: 'q2',
            question: "Quelle est la forme simplifiée de 12/18 ?",
            options: ['6/9', '4/6', '2/3', '3/4'],
            correctAnswer: 2,
            explanation: "On divise 12 et 18 par leur PGCD (6) : 12/6 = 2, 18/6 = 3. Donc 2/3."
          },
          {
            id: 'q3',
            question: "1/3 + 1/6 = ?",
            options: ['2/9', '1/2', '2/6', '1/3'],
            correctAnswer: 1,
            explanation: "1/3 = 2/6, donc 2/6 + 1/6 = 3/6 = 1/2."
          },
          {
            id: 'q4',
            question: "Quelle fraction est la plus grande : 3/4 ou 5/8 ?",
            options: ['3/4', '5/8', 'Elles sont égales', 'On ne peut pas comparer'],
            correctAnswer: 0,
            explanation: "3/4 = 6/8. Et 6/8 > 5/8, donc 3/4 > 5/8."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-5e-ch2-e1',
        title: 'Texte à trous : Fractions',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "La forme simplifiée de 8/12 est {{blank}}.", answer: "2/3" },
          { type: 'fill-blank', sentence: "1/2 + 1/4 = {{blank}}.", answer: "3/4" },
          { type: 'fill-blank', sentence: "3 x 2/5 = {{blank}}.", answer: "6/5" }
        ]
      }
    ]
  },
  {
    id: 'ma-5e-ch3',
    subjectId: 'maths',
    grade: '5e',
    title: 'Les aires et les volumes',
    description: 'Calculer les aires et les volumes des figures et solides usuels',
    order: 3,
    lessons: [
      {
        id: 'ma-5e-ch3-l1',
        title: 'Aires et volumes des solides usuels',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Aire et volume',
            content: "L'aire est la mesure de la surface d'une figure plane (en cm², m²…). Le volume est la mesure de l'espace occupé par un solide (en cm³, m³, L…)."
          },
          {
            type: 'keypoint',
            title: 'Formules des aires usuelles',
            content: "• Carré de côté c : A = c²\n• Rectangle de longueur L et largeur l : A = L × l\n• Triangle de base b et hauteur h : A = (b × h) / 2\n• Disque de rayon r : A = π × r²\n• Parallélogramme de base b et hauteur h : A = b × h"
          },
          {
            type: 'keypoint',
            title: 'Formules des volumes usuels',
            content: "• Cube de côté c : V = c³\n• Pavé droit (L × l × h) : V = L × l × h\n• Prisme droit : V = Aire de la base × hauteur\n• Cylindre de rayon r et hauteur h : V = π × r² × h\n• Pyramide : V = (Aire de la base × hauteur) / 3\n• Cône : V = (π × r² × h) / 3"
          },
          {
            type: 'example',
            title: 'Exemples de calculs',
            content: "Pavé droit : L = 5 cm, l = 3 cm, h = 4 cm\nV = 5 × 3 × 4 = 60 cm³\n\nCylindre : r = 2 cm, h = 10 cm\nV = π × 2² × 10 = 40π ≈ 125,7 cm³\n\nTriangle : base = 6 cm, hauteur = 4 cm\nA = (6 × 4) / 2 = 12 cm²"
          },
          {
            type: 'warning',
            title: 'Unités de mesure',
            content: "Attention aux conversions d'unités :\n1 m² = 10 000 cm²\n1 m³ = 1 000 000 cm³ = 1 000 L\n1 L = 1 dm³ = 1 000 cm³\nVérifiez toujours que toutes les mesures sont dans la même unité avant de calculer."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-5e-ch3-q1',
        title: 'Quiz : Aires et volumes',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est l'aire d'un triangle de base 8 cm et de hauteur 5 cm ?",
            options: ['40 cm²', '20 cm²', '13 cm²', '80 cm²'],
            correctAnswer: 1,
            explanation: "Aire du triangle = (base × hauteur) / 2 = (8 × 5) / 2 = 40 / 2 = 20 cm²."
          },
          {
            id: 'q2',
            question: "Quel est le volume d'un cube de côté 3 cm ?",
            options: ['9 cm³', '27 cm³', '18 cm³', '6 cm³'],
            correctAnswer: 1,
            explanation: "Volume du cube = côté³ = 3³ = 3 × 3 × 3 = 27 cm³."
          },
          {
            id: 'q3',
            question: "Quelle unité correspond à 1 litre ?",
            options: ['1 cm³', '1 m³', '1 dm³', '100 cm³'],
            correctAnswer: 2,
            explanation: "1 litre = 1 dm³ = 1 000 cm³. C'est la conversion fondamentale entre les unités de volume et de capacité."
          },
          {
            id: 'q4',
            question: "L'aire d'un disque de rayon 5 cm est :",
            options: ['10π cm²', '25π cm²', '5π cm²', '50π cm²'],
            correctAnswer: 1,
            explanation: "Aire du disque = π × r² = π × 5² = 25π cm² ≈ 78,5 cm²."
          },
          {
            id: 'q5',
            question: "Un pavé droit a les dimensions 4 cm × 3 cm × 2 cm. Quel est son volume ?",
            options: ['9 cm³', '18 cm³', '24 cm³', '12 cm³'],
            correctAnswer: 2,
            explanation: "Volume du pavé = L × l × h = 4 × 3 × 2 = 24 cm³."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-5e-ch3-e1',
        title: 'Vrai ou Faux : Aires et volumes',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "L'aire d'un rectangle de longueur 6 m et largeur 4 m est 24 m².",
            isTrue: true,
            explanation: "A = L × l = 6 × 4 = 24 m². C'est correct."
          },
          {
            type: 'true-false',
            statement: "1 m² = 100 cm².",
            isTrue: false,
            explanation: "1 m² = 10 000 cm² (car 1 m = 100 cm, donc 1 m² = 100 × 100 cm²)."
          },
          {
            type: 'true-false',
            statement: "Le volume d'un prisme droit se calcule en multipliant l'aire de la base par la hauteur.",
            isTrue: true,
            explanation: "C'est la formule générale : V = Aire de la base × hauteur. Elle s'applique à tous les prismes droits."
          },
          {
            type: 'true-false',
            statement: "Le volume d'une pyramide est égal à l'aire de sa base multipliée par sa hauteur.",
            isTrue: false,
            explanation: "Le volume d'une pyramide = (Aire de la base × hauteur) / 3. Il faut diviser par 3."
          }
        ]
      }
    ]
  },
  {
    id: 'ma-5e-ch4',
    subjectId: 'maths',
    grade: '5e',
    title: 'La proportionnalité',
    description: 'Reconnaître et utiliser des situations de proportionnalité',
    order: 4,
    lessons: [
      {
        id: 'ma-5e-ch4-l1',
        title: 'Tableaux de proportionnalité et règle de trois',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Proportionnalité',
            content: "Deux grandeurs sont proportionnelles lorsque leurs valeurs sont toujours dans le même rapport (coefficient de proportionnalité). Si y = k × x, alors x et y sont proportionnelles avec k comme coefficient."
          },
          {
            type: 'keypoint',
            title: 'Reconnaître un tableau de proportionnalité',
            content: "Dans un tableau de proportionnalité, le quotient de chaque colonne (valeur de la 2e ligne ÷ valeur de la 1re ligne) est toujours le même.\n\nExemple :\nQuantité (kg) | 2 | 4 | 6 | 8\nPrix (€)      | 3 | 6 | 9 | 12\nCoefficient = 3/2 = 6/4 = 9/6 = 12/8 = 1,5"
          },
          {
            type: 'keypoint',
            title: 'La règle de trois (produit en croix)',
            content: "Si on connaît trois valeurs, on trouve la quatrième par produit en croix :\n\n2 kg coûtent 3 €. Combien coûtent 5 kg ?\n\n2 kg → 3 €\n5 kg → x €\n\nx = (5 × 3) / 2 = 15 / 2 = 7,5 €"
          },
          {
            type: 'keypoint',
            title: 'Les pourcentages',
            content: "Un pourcentage est un cas particulier de la proportionnalité.\n« p % de a » = (p / 100) × a\n\nExemple : 20 % de 150 = (20 / 100) × 150 = 0,20 × 150 = 30\n\nCalculer une réduction de 15 % sur 80 € :\nRéduction = 0,15 × 80 = 12 €\nPrix final = 80 - 12 = 68 €"
          },
          {
            type: 'example',
            title: 'Vitesse et distance',
            content: "La distance parcourue est proportionnelle au temps si la vitesse est constante.\n\nUne voiture roule à 90 km/h (constante). En 3 heures, elle parcourt :\n90 × 3 = 270 km\n\nEn combien de temps parcourt-elle 405 km ?\nt = 405 / 90 = 4,5 heures = 4 h 30 min"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-5e-ch4-q1',
        title: 'Quiz : La proportionnalité',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Si 4 stylos coûtent 6 €, combien coûtent 10 stylos ?",
            options: ['12 €', '15 €', '16 €', '20 €'],
            correctAnswer: 1,
            explanation: "Règle de trois : 4 stylos → 6 €, donc 10 stylos → (10 × 6) / 4 = 60 / 4 = 15 €."
          },
          {
            id: 'q2',
            question: "Dans un tableau de proportionnalité, le rapport entre les deux lignes est...",
            options: ['Différent pour chaque colonne', 'Toujours le même', 'Toujours égal à 1', 'Impossible à calculer'],
            correctAnswer: 1,
            explanation: "C'est la définition de la proportionnalité : le coefficient k = y/x est constant pour toutes les colonnes du tableau."
          },
          {
            id: 'q3',
            question: "Calculer 25 % de 200.",
            options: ['25', '50', '75', '100'],
            correctAnswer: 1,
            explanation: "25 % de 200 = (25 / 100) × 200 = 0,25 × 200 = 50."
          },
          {
            id: 'q4',
            question: "Une recette pour 4 personnes nécessite 300 g de farine. Quelle quantité faut-il pour 6 personnes ?",
            options: ['400 g', '450 g', '500 g', '600 g'],
            correctAnswer: 1,
            explanation: "Règle de trois : (6 × 300) / 4 = 1800 / 4 = 450 g."
          },
          {
            id: 'q5',
            question: "Un article coûte 80 € avec une réduction de 10 %. Quel est le prix final ?",
            options: ['70 €', '72 €', '75 €', '78 €'],
            correctAnswer: 1,
            explanation: "Réduction = 10 % de 80 = 8 €. Prix final = 80 - 8 = 72 €."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-5e-ch4-e1',
        title: 'Texte à trous : Proportionnalité',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "Le coefficient de proportionnalité dans le tableau (1→5, 2→10, 3→15) est {{blank}}.", answer: "5" },
          { type: 'fill-blank', sentence: "20 % de 300 = {{blank}}.", answer: "60" },
          { type: 'fill-blank', sentence: "Si 3 kg coûtent 12 €, alors 7 kg coûtent {{blank}} €.", answer: "28" },
          { type: 'fill-blank', sentence: "Une réduction de 25 % sur 120 € donne un prix de {{blank}} €.", answer: "90" }
        ]
      }
    ]
  },
  {
    id: 'ma-5e-ch5',
    subjectId: 'maths',
    grade: '5e',
    title: 'Les angles et les triangles',
    description: 'Connaître les propriétés des angles et des triangles',
    order: 5,
    lessons: [
      {
        id: 'ma-5e-ch5-l1',
        title: 'Angles, triangles et leurs propriétés',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Un angle',
            content: "Un angle est formé par deux demi-droites de même origine appelée sommet. L'angle se mesure en degrés (°). Un angle plat mesure 180°, un angle plein mesure 360°."
          },
          {
            type: 'keypoint',
            title: 'Types d\'angles',
            content: "• Angle aigu : entre 0° et 90° (strict)\n• Angle droit : égal à 90° (marqué par un petit carré)\n• Angle obtus : entre 90° et 180° (strict)\n• Angle plat : égal à 180°\n• Angles complémentaires : leur somme vaut 90°\n• Angles supplémentaires : leur somme vaut 180°"
          },
          {
            type: 'definition',
            title: 'Propriété fondamentale des triangles',
            content: "La somme des trois angles intérieurs d'un triangle est toujours égale à 180°.\nSi un triangle a des angles de 60°, 70° et x°, alors x = 180 - 60 - 70 = 50°."
          },
          {
            type: 'keypoint',
            title: 'Types de triangles',
            content: "Selon les côtés :\n• Équilatéral : 3 côtés égaux, 3 angles de 60°\n• Isocèle : 2 côtés égaux, 2 angles égaux à la base\n• Scalène : 3 côtés différents\n\nSelon les angles :\n• Rectangle : possède un angle droit (90°)\n• Obtusangle : possède un angle obtus\n• Acutangle : tous les angles sont aigus"
          },
          {
            type: 'keypoint',
            title: 'Inégalité triangulaire',
            content: "Pour que trois longueurs forment un triangle, chaque côté doit être strictement inférieur à la somme des deux autres.\n\nExemple : 3 cm, 4 cm, 5 cm → 3 < 4+5 ✓, 4 < 3+5 ✓, 5 < 3+4 ✓ → Triangle possible."
          },
          {
            type: 'example',
            title: 'Trouver un angle manquant',
            content: "Un triangle a deux angles de 45° et 75°. Quel est le troisième angle ?\n3e angle = 180° - 45° - 75° = 60°\n\nCe triangle est acutangle (tous les angles sont aigus : 45°, 75°, 60°)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-5e-ch5-q1',
        title: 'Quiz : Angles et triangles',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la somme des angles d'un triangle ?",
            options: ['90°', '180°', '270°', '360°'],
            correctAnswer: 1,
            explanation: "La somme des angles intérieurs d'un triangle est toujours égale à 180°. C'est une propriété fondamentale."
          },
          {
            id: 'q2',
            question: "Un triangle isocèle a un angle au sommet de 40°. Quels sont ses deux autres angles ?",
            options: ['40° et 100°', '70° et 70°', '60° et 80°', '50° et 90°'],
            correctAnswer: 1,
            explanation: "Les deux angles à la base sont égaux. Donc chacun = (180° - 40°) / 2 = 140° / 2 = 70°."
          },
          {
            id: 'q3',
            question: "Deux angles sont complémentaires. L'un mesure 35°. Quel est l'autre ?",
            options: ['45°', '55°', '145°', '65°'],
            correctAnswer: 1,
            explanation: "Des angles complémentaires ont une somme de 90°. L'autre angle = 90° - 35° = 55°."
          },
          {
            id: 'q4',
            question: "Un triangle équilatéral a des angles de...",
            options: ['45°, 45°, 90°', '30°, 60°, 90°', '60°, 60°, 60°', '50°, 60°, 70°'],
            correctAnswer: 2,
            explanation: "Un triangle équilatéral a ses trois côtés égaux, donc ses trois angles sont aussi égaux : chacun mesure 180° / 3 = 60°."
          },
          {
            id: 'q5',
            question: "Peut-on construire un triangle avec des côtés de 2 cm, 3 cm et 6 cm ?",
            options: ['Oui', 'Non', 'Seulement si les angles sont droits', 'Impossible à savoir'],
            correctAnswer: 1,
            explanation: "Non, car 2 + 3 = 5 < 6. L'inégalité triangulaire n'est pas respectée : chaque côté doit être inférieur à la somme des deux autres."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-5e-ch5-e1',
        title: 'Vrai ou Faux : Angles et triangles',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Un triangle peut avoir deux angles obtus.",
            isTrue: false,
            explanation: "Non, car la somme des trois angles est 180°. Si deux angles sont supérieurs à 90°, leur somme dépasserait déjà 180°."
          },
          {
            type: 'true-false',
            statement: "Un triangle rectangle a obligatoirement un angle de 90°.",
            isTrue: true,
            explanation: "C'est la définition du triangle rectangle : il possède un angle droit, c'est-à-dire un angle de 90°."
          },
          {
            type: 'true-false',
            statement: "Deux angles supplémentaires ont une somme de 90°.",
            isTrue: false,
            explanation: "Deux angles supplémentaires ont une somme de 180°. Deux angles complémentaires ont une somme de 90°."
          },
          {
            type: 'true-false',
            statement: "Dans un triangle isocèle, les deux angles à la base sont égaux.",
            isTrue: true,
            explanation: "Dans un triangle isocèle, les deux côtés égaux (les « jambes ») font face aux deux angles à la base, qui sont donc égaux."
          },
          {
            type: 'true-false',
            statement: "Un triangle équilatéral est aussi isocèle.",
            isTrue: true,
            explanation: "Un triangle équilatéral a ses 3 côtés égaux, donc en particulier 2 côtés égaux : il est donc aussi isocèle (cas particulier)."
          }
        ]
      }
    ]
  }
];
