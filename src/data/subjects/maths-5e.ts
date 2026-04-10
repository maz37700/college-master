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
  }
];
