import type { Chapter } from '../../types';

export const physiqueChimie5e: Chapter[] = [
  {
    id: 'pc-5e-ch1',
    subjectId: 'physique-chimie',
    grade: '5e',
    title: 'L\'eau dans notre environnement',
    description: 'Les états de l\'eau et les changements d\'état',
    order: 1,
    lessons: [
      {
        id: 'pc-5e-ch1-l1',
        title: 'Les trois états de l\'eau',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Les états de la matière',
            content: "L'eau existe sous trois états physiques : solide (glace), liquide (eau) et gazeux (vapeur d'eau). L'état dépend de la température."
          },
          {
            type: 'keypoint',
            title: 'Propriétés de chaque état',
            content: "Solide : forme propre, volume propre, incompressible\nLiquide : pas de forme propre (prend la forme du récipient), volume propre, incompressible\nGazeux : pas de forme propre, pas de volume propre, compressible"
          },
          {
            type: 'keypoint',
            title: 'Changements d\'état',
            content: "- Fusion : solide → liquide (à 0 degré C pour l'eau)\n- Solidification : liquide → solide (à 0 degré C)\n- Vaporisation : liquide → gaz (à 100 degrés C à pression normale)\n- Liquéfaction : gaz → liquide\n- Sublimation : solide → gaz\n- Condensation : gaz → solide"
          },
          {
            type: 'warning',
            title: 'Attention',
            content: "Pendant un changement d'état, la température reste constante. C'est un palier de température. L'énergie apportée sert à changer l'état, pas à augmenter la température."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-5e-ch1-q1',
        title: 'Quiz : Les états de l\'eau',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "À quelle température l'eau pure gèle-t-elle ?",
            options: ['-10 degrés C', '0 degré C', '50 degrés C', '100 degrés C'],
            correctAnswer: 1,
            explanation: "L'eau pure gèle (solidification) à 0 degré C sous pression atmosphérique normale."
          },
          {
            id: 'q2',
            question: "Comment s'appelle le passage de l'état liquide à l'état gazeux ?",
            options: ['Fusion', 'Solidification', 'Vaporisation', 'Liquéfaction'],
            correctAnswer: 2,
            explanation: "La vaporisation est le passage de l'état liquide à l'état gazeux (ébullition ou évaporation)."
          },
          {
            id: 'q3',
            question: "Que se passe-t-il pendant un changement d'état ?",
            options: ['La température augmente', 'La température diminue', 'La température reste constante', 'La masse change'],
            correctAnswer: 2,
            explanation: "Pendant un changement d'état, la température reste constante : c'est le palier de température."
          },
          {
            id: 'q4',
            question: "Quel état de la matière est compressible ?",
            options: ['Solide', 'Liquide', 'Gazeux', 'Les trois'],
            correctAnswer: 2,
            explanation: "Seul l'état gazeux est compressible car les molécules sont très éloignées les unes des autres."
          },
          {
            id: 'q5',
            question: "La fusion est le passage de l'état...",
            options: ['liquide à gazeux', 'solide à liquide', 'gazeux à liquide', 'liquide à solide'],
            correctAnswer: 1,
            explanation: "La fusion est le passage de l'état solide à l'état liquide (ex : la glace qui fond)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-5e-ch1-e1',
        title: 'Vrai ou Faux : Les états de l\'eau',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La vapeur d'eau est invisible.",
            isTrue: true,
            explanation: "La vapeur d'eau est un gaz invisible. Ce que l'on voit au-dessus d'une casserole d'eau bouillante, ce sont de minuscules gouttelettes d'eau liquide en suspension."
          },
          {
            type: 'true-false',
            statement: "L'eau bout à 100 degrés C quelle que soit la pression.",
            isTrue: false,
            explanation: "La température d'ébullition dépend de la pression. À 100 degrés C, c'est sous pression atmosphérique normale (au niveau de la mer). En altitude, l'eau bout à une température plus basse."
          },
          {
            type: 'true-false',
            statement: "La masse de l'eau ne change pas lors d'un changement d'état.",
            isTrue: true,
            explanation: "Lors d'un changement d'état, la masse se conserve. Seul le volume peut changer (l'eau se dilate en gelant)."
          }
        ]
      }
    ]
  }
];
