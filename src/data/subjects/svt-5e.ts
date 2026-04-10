import type { Chapter } from '../../types';

export const svt5e: Chapter[] = [
  {
    id: 'sv-5e-ch1',
    subjectId: 'svt',
    grade: '5e',
    title: 'La nutrition des organismes',
    description: 'Comprendre comment les êtres vivants se nourrissent',
    order: 1,
    lessons: [
      {
        id: 'sv-5e-ch1-l1',
        title: 'La nutrition des animaux',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Nutrition',
            content: "La nutrition est l'ensemble des processus par lesquels un organisme prélève dans son milieu les substances nécessaires à son fonctionnement et rejette les déchets."
          },
          {
            type: 'keypoint',
            title: 'Les besoins des animaux',
            content: "Les animaux ont besoin de :\n- Nutriments (glucides, lipides, protéines)\n- Eau\n- Dioxygène (O2)\n\nIls rejettent :\n- Dioxyde de carbone (CO2)\n- Déchets azotés (urée)\n- Eau"
          },
          {
            type: 'keypoint',
            title: 'Les appareils impliqués',
            content: "- Appareil digestif : transforme les aliments en nutriments\n- Appareil respiratoire : permet les échanges de gaz\n- Appareil circulatoire : transporte les nutriments et les gaz\n- Appareil excréteur : élimine les déchets"
          },
          {
            type: 'example',
            title: 'La digestion',
            content: "Les aliments sont broyés par les dents, puis transformés chimiquement par les enzymes digestives. Les nutriments obtenus passent dans le sang au niveau de l'intestin grêle."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-5e-ch1-q1',
        title: 'Quiz : La nutrition',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel gaz les animaux rejettent-ils lors de la respiration ?",
            options: ['Dioxygène (O2)', 'Dioxyde de carbone (CO2)', 'Azote (N2)', 'Hydrogène (H2)'],
            correctAnswer: 1,
            explanation: "Les animaux inspirent du dioxygène (O2) et rejettent du dioxyde de carbone (CO2)."
          },
          {
            id: 'q2',
            question: "Où les nutriments passent-ils dans le sang ?",
            options: ['Dans l\'estomac', 'Dans l\'intestin grêle', 'Dans le gros intestin', 'Dans la bouche'],
            correctAnswer: 1,
            explanation: "L'absorption des nutriments se fait principalement au niveau de l'intestin grêle, grâce à ses villosités."
          },
          {
            id: 'q3',
            question: "Quel appareil transporte les nutriments dans le corps ?",
            options: ['Appareil digestif', 'Appareil respiratoire', 'Appareil circulatoire', 'Appareil excréteur'],
            correctAnswer: 2,
            explanation: "L'appareil circulatoire (cœur, sang, vaisseaux) transporte les nutriments et les gaz dans tout le corps."
          },
          {
            id: 'q4',
            question: "Les protéines, les glucides et les lipides sont des...",
            options: ['Vitamines', 'Nutriments', 'Enzymes', 'Hormones'],
            correctAnswer: 1,
            explanation: "Les protéines, glucides et lipides sont les trois grandes familles de nutriments."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-5e-ch1-e1',
        title: 'Vrai ou Faux : La nutrition',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Les animaux produisent du dioxygène lors de la respiration.",
            isTrue: false,
            explanation: "Les animaux consomment du dioxygène et produisent du dioxyde de carbone. Ce sont les plantes qui produisent du dioxygène lors de la photosynthèse."
          },
          {
            type: 'true-false',
            statement: "La digestion transforme les aliments en nutriments.",
            isTrue: true,
            explanation: "La digestion est le processus mécanique et chimique qui transforme les aliments en nutriments assimilables."
          },
          {
            type: 'true-false',
            statement: "Le sang transporte les nutriments dans tout le corps.",
            isTrue: true,
            explanation: "Le sang, pompé par le cœur, distribue les nutriments et le dioxygène à toutes les cellules du corps."
          }
        ]
      }
    ]
  }
];
