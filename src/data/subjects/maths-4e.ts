import type { Chapter } from '../../types';

export const maths4e: Chapter[] = [
  {
    id: 'ma-4e-ch1',
    subjectId: 'maths',
    grade: '4e',
    title: 'Le théorème de Pythagore',
    description: 'Comprendre et appliquer le théorème de Pythagore dans les triangles rectangles',
    order: 1,
    lessons: [
      {
        id: 'ma-4e-ch1-l1',
        title: 'Le théorème de Pythagore et sa réciproque',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Théorème de Pythagore',
            content: "Dans un triangle rectangle, le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés (les cathètes).\n\nSi ABC est un triangle rectangle en A, alors : BC² = AB² + AC²"
          },
          {
            type: 'keypoint',
            title: "Vocabulaire essentiel",
            content: "- L'hypoténuse est le côté opposé à l'angle droit. C'est TOUJOURS le plus long côté.\n- Les deux autres côtés s'appellent les cathètes.\n- L'angle droit est souvent repéré par un petit carré sur le schéma."
          },
          {
            type: 'example',
            title: 'Calcul de l\'hypoténuse',
            content: "Triangle rectangle en A avec AB = 3 cm et AC = 4 cm.\n\nOn cherche BC (hypoténuse) :\nBC² = AB² + AC²\nBC² = 3² + 4²\nBC² = 9 + 16\nBC² = 25\nBC = √25 = 5 cm"
          },
          {
            type: 'example',
            title: "Calcul d'une cathète",
            content: "Triangle rectangle en A avec BC = 10 cm et AB = 6 cm.\n\nOn cherche AC :\nBC² = AB² + AC²\n10² = 6² + AC²\n100 = 36 + AC²\nAC² = 100 - 36 = 64\nAC = √64 = 8 cm"
          },
          {
            type: 'keypoint',
            title: 'Réciproque du théorème de Pythagore',
            content: "Si dans un triangle on a : (grand côté)² = (côté 1)² + (côté 2)², alors ce triangle est rectangle.\n\nExemple : Triangle avec des côtés 5 cm, 12 cm, 13 cm.\n13² = 169 et 5² + 12² = 25 + 144 = 169.\nDonc 13² = 5² + 12², le triangle est rectangle."
          },
          {
            type: 'warning',
            title: 'Erreurs fréquentes',
            content: "- L'hypoténuse est TOUJOURS en face de l'angle droit, c'est le plus grand côté.\n- On ne peut pas appliquer le théorème sans vérifier d'abord qu'il y a un angle droit.\n- Ne pas oublier de prendre la racine carrée à la fin : BC² = 25, donc BC = 5 (et non 25)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-4e-ch1-q1',
        title: 'Quiz : Le théorème de Pythagore',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans un triangle rectangle en B avec AB = 6 cm et BC = 8 cm, quelle est la longueur de AC (hypoténuse) ?",
            options: ['14 cm', '10 cm', '100 cm', '√14 cm'],
            correctAnswer: 1,
            explanation: "AC² = AB² + BC² = 6² + 8² = 36 + 64 = 100. Donc AC = √100 = 10 cm."
          },
          {
            id: 'q2',
            question: "Dans un triangle rectangle en C, si AB = 13 cm et BC = 5 cm, quelle est la longueur de AC ?",
            options: ['12 cm', '8 cm', '18 cm', '√194 cm'],
            correctAnswer: 0,
            explanation: "AB est l'hypoténuse (côté opposé à l'angle droit en C). AB² = AC² + BC² → 13² = AC² + 5² → 169 = AC² + 25 → AC² = 144 → AC = 12 cm."
          },
          {
            id: 'q3',
            question: "Un triangle a des côtés mesurant 7 cm, 24 cm et 25 cm. Est-il rectangle ?",
            options: ['Oui, car 7 + 24 = 25 + 6', 'Non, car les côtés ne conviennent pas', 'Oui, car 25² = 7² + 24²', 'On ne peut pas savoir'],
            correctAnswer: 2,
            explanation: "25² = 625 et 7² + 24² = 49 + 576 = 625. Comme 25² = 7² + 24², par la réciproque du théorème de Pythagore, le triangle est rectangle."
          },
          {
            id: 'q4',
            question: "Dans un triangle rectangle, quel est toujours le côté le plus long ?",
            options: ['La cathète opposée', "L'hypoténuse", 'La médiane', "L'altitude"],
            correctAnswer: 1,
            explanation: "L'hypoténuse est le côté opposé à l'angle droit. Elle est toujours le côté le plus long dans un triangle rectangle."
          },
          {
            id: 'q5',
            question: "Si AC² = 9 + 16, quelle est la valeur de AC ?",
            options: ['25 cm', '5 cm', '√7 cm', '7 cm'],
            correctAnswer: 1,
            explanation: "AC² = 9 + 16 = 25. Donc AC = √25 = 5 cm. Il ne faut pas oublier de prendre la racine carrée."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-4e-ch1-e1',
        title: 'Vrai ou Faux : Le théorème de Pythagore',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Dans un triangle rectangle en A, on a toujours BC² = AB² + AC².",
            isTrue: true,
            explanation: "Oui, BC est l'hypoténuse (côté opposé à l'angle droit en A). Le théorème de Pythagore donne : BC² = AB² + AC²."
          },
          {
            type: 'true-false',
            statement: "L'hypoténuse est l'un des deux côtés qui forment l'angle droit.",
            isTrue: false,
            explanation: "L'hypoténuse est le côté OPPOSÉ à l'angle droit, pas un de ceux qui le forment. Les côtés formant l'angle droit s'appellent les cathètes."
          },
          {
            type: 'true-false',
            statement: "Un triangle dont les côtés mesurent 3 cm, 4 cm et 5 cm est rectangle.",
            isTrue: true,
            explanation: "5² = 25 et 3² + 4² = 9 + 16 = 25. Comme 5² = 3² + 4², par la réciproque de Pythagore, ce triangle est bien rectangle."
          },
          {
            type: 'true-false',
            statement: "On peut appliquer le théorème de Pythagore à n'importe quel triangle.",
            isTrue: false,
            explanation: "Le théorème de Pythagore ne s'applique qu'aux triangles rectangles. Il faut toujours vérifier la présence d'un angle droit avant de l'utiliser."
          }
        ]
      }
    ]
  }
];
