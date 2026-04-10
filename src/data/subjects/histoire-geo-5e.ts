import type { Chapter } from '../../types';

export const histoireGeo5e: Chapter[] = [
  {
    id: 'hg-5e-ch1',
    subjectId: 'histoire-geo',
    grade: '5e',
    title: 'Chrétientés et islam (VIe-XIIIe s.)',
    description: 'Les empires byzantin et carolingien, et le monde musulman',
    order: 1,
    lessons: [
      {
        id: 'hg-5e-ch1-l1',
        title: 'L\'empire byzantin et l\'empire carolingien',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Après la chute de l'Empire romain d'Occident en 476, deux grands empires chrétiens dominent l'Europe : l'Empire byzantin à l'est et l'Empire carolingien à l'ouest."
          },
          {
            type: 'keypoint',
            title: 'L\'Empire byzantin',
            content: "- Capitale : Constantinople\n- Religion : christianisme orthodoxe\n- Empereur célèbre : Justinien (527-565)\n- Dure jusqu'en 1453\n- Héritage romain et culture grecque"
          },
          {
            type: 'keypoint',
            title: 'L\'Empire carolingien',
            content: "- Fondé par Charlemagne, couronné empereur en 800\n- Capitale : Aix-la-Chapelle\n- Religion : christianisme catholique\n- Partage en 843 (traité de Verdun)\n- Renouveau culturel : la renaissance carolingienne"
          },
          {
            type: 'definition',
            title: 'Le traité de Verdun (843)',
            content: "Le traité de Verdun partage l'Empire carolingien entre les trois petits-fils de Charlemagne : Charles le Chauve (Francie occidentale), Lothaire (Lotharingie) et Louis le Germanique (Francie orientale)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-5e-ch1-q1',
        title: 'Quiz : Chrétientés médiévales',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "En quelle année Charlemagne est-il couronné empereur ?",
            options: ['476', '622', '800', '843'],
            correctAnswer: 2,
            explanation: "Charlemagne est couronné empereur par le pape Léon III à Rome le 25 décembre 800."
          },
          {
            id: 'q2',
            question: "Quelle est la capitale de l'Empire byzantin ?",
            options: ['Rome', 'Constantinople', 'Aix-la-Chapelle', 'Jérusalem'],
            correctAnswer: 1,
            explanation: "Constantinople (aujourd'hui Istanbul) était la capitale de l'Empire byzantin."
          },
          {
            id: 'q3',
            question: "Que se passe-t-il en 843 ?",
            options: ['Couronnement de Charlemagne', 'Chute de Rome', 'Traité de Verdun', 'Prise de Constantinople'],
            correctAnswer: 2,
            explanation: "Le traité de Verdun (843) partage l'Empire carolingien entre les trois petits-fils de Charlemagne."
          },
          {
            id: 'q4',
            question: "L'Empire byzantin pratique le christianisme...",
            options: ['catholique', 'orthodoxe', 'protestant', 'copte'],
            correctAnswer: 1,
            explanation: "L'Empire byzantin pratique le christianisme orthodoxe, dirigé par le patriarche de Constantinople."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-5e-ch1-e1',
        title: 'Vrai ou Faux : Le Moyen Âge',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "L'Empire romain d'Occident chute en 476.",
            isTrue: true,
            explanation: "En 476, le dernier empereur romain d'Occident, Romulus Augustule, est déposé."
          },
          {
            type: 'true-false',
            statement: "Charlemagne est le fondateur de l'Empire byzantin.",
            isTrue: false,
            explanation: "Charlemagne a fondé l'Empire carolingien. L'Empire byzantin est l'héritier de l'Empire romain d'Orient."
          },
          {
            type: 'true-false',
            statement: "Constantinople est aujourd'hui Istanbul.",
            isTrue: true,
            explanation: "Constantinople a été renommée Istanbul après la conquête ottomane de 1453."
          }
        ]
      }
    ]
  }
];
