import type { Chapter } from '../../types';

export const anglais5e: Chapter[] = [
  {
    id: 'en-5e-ch1',
    subjectId: 'anglais',
    grade: '5e',
    title: 'Present Simple vs Present Continuous',
    description: 'Savoir utiliser les deux présents en anglais',
    order: 1,
    lessons: [
      {
        id: 'en-5e-ch1-l1',
        title: 'Le Present Simple',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Present Simple',
            content: "Le Present Simple s'utilise pour parler d'habitudes, de routines, de vérités générales et de faits permanents."
          },
          {
            type: 'keypoint',
            title: 'Formation',
            content: "Sujet + base verbale (+ s à la 3e personne du singulier)\n\nI play football every Saturday.\nShe plays football every Saturday.\nThey play football every Saturday."
          },
          {
            type: 'keypoint',
            title: 'Forme négative',
            content: "Sujet + don't / doesn't + base verbale\n\nI don't like coffee.\nHe doesn't like coffee."
          },
          {
            type: 'keypoint',
            title: 'Forme interrogative',
            content: "Do / Does + sujet + base verbale ?\n\nDo you speak English?\nDoes she speak English?"
          },
          {
            type: 'example',
            title: 'Marqueurs de temps',
            content: "every day, always, usually, often, sometimes, never, on Mondays, twice a week"
          }
        ]
      },
      {
        id: 'en-5e-ch1-l2',
        title: 'Le Present Continuous',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Present Continuous',
            content: "Le Present Continuous s'utilise pour parler d'une action en cours au moment où l'on parle."
          },
          {
            type: 'keypoint',
            title: 'Formation',
            content: "Sujet + am/is/are + verbe-ing\n\nI am reading a book.\nShe is reading a book.\nThey are reading a book."
          },
          {
            type: 'example',
            title: 'Marqueurs de temps',
            content: "now, right now, at the moment, currently, today, this week"
          },
          {
            type: 'warning',
            title: 'Attention',
            content: "Certains verbes ne s'utilisent pas au Present Continuous (stative verbs) : know, like, love, hate, want, need, believe, understand."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-5e-ch1-q1',
        title: 'Quiz: Present Simple vs Continuous',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "\"She ___ (play) tennis every Saturday.\" Choose the correct form.",
            options: ['plays', 'is playing', 'play', 'playing'],
            correctAnswer: 0,
            explanation: "\"Every Saturday\" indicates a routine, so we use the Present Simple: She plays."
          },
          {
            id: 'q2',
            question: "\"Look! The cat ___ (sleep) on the sofa.\" Choose the correct form.",
            options: ['sleeps', 'is sleeping', 'sleep', 'slept'],
            correctAnswer: 1,
            explanation: "\"Look!\" indicates an action happening right now, so we use the Present Continuous: is sleeping."
          },
          {
            id: 'q3',
            question: "Which sentence is correct?",
            options: ['I am knowing the answer.', 'I know the answer.', 'I knowing the answer.', 'I does know the answer.'],
            correctAnswer: 1,
            explanation: "\"Know\" is a stative verb and cannot be used in the continuous form."
          },
          {
            id: 'q4',
            question: "\"___ you usually walk to school?\"",
            options: ['Are', 'Do', 'Does', 'Is'],
            correctAnswer: 1,
            explanation: "With \"you\" and Present Simple, we use \"Do\": Do you usually walk to school?"
          },
          {
            id: 'q5',
            question: "\"He ___ (not/like) chocolate.\"",
            options: ["doesn't likes", "don't like", "doesn't like", "isn't liking"],
            correctAnswer: 2,
            explanation: "With \"he\" in Present Simple negative: He doesn't like (doesn't + base verbale)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-5e-ch1-e1',
        title: 'Fill in the blanks: Tenses',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "I {{blank}} (like) pizza very much.", answer: "like" },
          { type: 'fill-blank', sentence: "She {{blank}} (watch) TV right now.", answer: "is watching" },
          { type: 'fill-blank', sentence: "They {{blank}} (go) to school every day.", answer: "go" },
          { type: 'fill-blank', sentence: "He {{blank}} (read) a book at the moment.", answer: "is reading" }
        ]
      }
    ]
  }
];
