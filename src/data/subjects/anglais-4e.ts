import type { Chapter } from '../../types';

export const anglais4e: Chapter[] = [
  {
    id: 'en-4e-ch1',
    subjectId: 'anglais',
    grade: '4e',
    title: 'Past Simple vs Present Perfect',
    description: 'Comprendre et utiliser correctement le Past Simple et le Present Perfect en anglais',
    order: 1,
    lessons: [
      {
        id: 'en-4e-ch1-l1',
        title: 'Past Simple et Present Perfect : formation et emplois',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Past Simple',
            content: "Le Past Simple s'utilise pour parler d'une action terminée, à un moment précis du passé. La date ou le moment est souvent indiqué dans la phrase.\n\nFormation (verbes réguliers) : sujet + verbe + -ed\nEx : She visited Paris last summer."
          },
          {
            type: 'keypoint',
            title: 'Formation du Past Simple',
            content: "Verbes réguliers : base verbale + -ed\n  work → worked | play → played | visit → visited\n\nVerbes irréguliers : forme propre à apprendre\n  go → went | have → had | see → saw | buy → bought\n\nForme négative : sujet + didn't + base verbale\n  I didn't go to school yesterday.\n\nForme interrogative : Did + sujet + base verbale ?\n  Did you see the film?"
          },
          {
            type: 'keypoint',
            title: 'Marqueurs de temps du Past Simple',
            content: "yesterday, last week/month/year, in 2010, two days ago, when I was young, in the morning (ce matin-là)"
          },
          {
            type: 'definition',
            title: 'Present Perfect',
            content: "Le Present Perfect relie le passé au présent. Il s'utilise pour des actions passées dont le résultat ou l'effet est encore ressenti maintenant, ou pour une expérience de vie sans date précise.\n\nFormation : sujet + have/has + participe passé\nEx : I have visited Paris. (= J'ai visité Paris — expérience de vie)"
          },
          {
            type: 'keypoint',
            title: 'Formation du Present Perfect',
            content: "Sujet + have (I/you/we/they) / has (he/she/it) + participe passé\n\nVerbes réguliers : participe passé = verbe + -ed\n  She has worked hard this week.\n\nVerbes irréguliers : forme 3 du tableau\n  go → gone | have → had | see → seen | write → written\n\nForme négative : haven't / hasn't + participe passé\n  He hasn't finished yet.\n\nForme interrogative : Have/Has + sujet + participe passé ?\n  Have you ever eaten sushi?"
          },
          {
            type: 'keypoint',
            title: 'Marqueurs de temps du Present Perfect',
            content: "already (déjà), yet (encore / déjà dans une question), never (jamais), ever (déjà — dans une question), just (vient de), since (depuis un point précis), for (depuis une durée), recently (récemment)"
          },
          {
            type: 'example',
            title: 'Comparaison Past Simple / Present Perfect',
            content: "Past Simple — moment précis connu :\n  I saw that film yesterday. (hier = moment précis)\n  She moved to London in 2018.\n\nPresent Perfect — lien avec le présent ou expérience :\n  I have seen that film. (= Je l'ai vu — expérience, pas de date)\n  She has lived in London for five years. (= elle y vit encore)\n\nRègle clé : si une date précise est mentionnée → Past Simple.\nSi on parle d'une expérience ou d'un résultat actuel → Present Perfect."
          },
          {
            type: 'warning',
            title: 'Erreurs fréquentes',
            content: "FAUX : I have seen him yesterday.\nJUSTE : I saw him yesterday.\n(« Yesterday » est une date précise → Past Simple obligatoire)\n\nFAUX : Did you ever try sushi?\nJUSTE : Have you ever tried sushi?\n(\"Ever\" avec une expérience de vie → Present Perfect)"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-4e-ch1-q1',
        title: 'Quiz: Past Simple vs Present Perfect',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "\"She ___ (visit) Rome last year.\" Choose the correct form.",
            options: ['has visited', 'visited', 'visits', 'have visited'],
            correctAnswer: 1,
            explanation: "\"Last year\" is a specific time in the past, so we use the Past Simple: She visited Rome last year."
          },
          {
            id: 'q2',
            question: "\"I ___ never ___ (eat) sushi.\" Choose the correct form.",
            options: ['did / eat', 'have / eaten', 'did / ate', 'have / eat'],
            correctAnswer: 1,
            explanation: "\"Never\" with a life experience requires the Present Perfect: I have never eaten sushi."
          },
          {
            id: 'q3',
            question: "\"___ you ___ (finish) your homework yet?\"",
            options: ['Did / finish', 'Have / finished', 'Do / finish', 'Has / finished'],
            correctAnswer: 1,
            explanation: "\"Yet\" is a Present Perfect marker. With \"you\", we use \"Have\": Have you finished your homework yet?"
          },
          {
            id: 'q4',
            question: "Which sentence is correct?",
            options: [
              'I have seen him yesterday.',
              'I saw him yesterday.',
              'I have saw him yesterday.',
              'I did seen him yesterday.'
            ],
            correctAnswer: 1,
            explanation: "\"Yesterday\" is a specific past time, so we must use the Past Simple: I saw him yesterday. The Present Perfect cannot be used with a specific past time marker."
          },
          {
            id: 'q5',
            question: "\"She ___ (live) in Paris for ten years.\" — She still lives there now.",
            options: ['lived', 'has lived', 'was living', 'did live'],
            correctAnswer: 1,
            explanation: "The action started in the past and continues into the present. We use the Present Perfect with \"for\": She has lived in Paris for ten years."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-4e-ch1-e1',
        title: 'Fill in the blanks: Past Simple vs Present Perfect',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "I {{blank}} (see) that film twice — it's great!", answer: "have seen" },
          { type: 'fill-blank', sentence: "She {{blank}} (go) to London last summer.", answer: "went" },
          { type: 'fill-blank', sentence: "They {{blank}} (not/finish) their project yet.", answer: "haven't finished" },
          { type: 'fill-blank', sentence: "We {{blank}} (meet) our new teacher yesterday.", answer: "met" },
          { type: 'fill-blank', sentence: "He {{blank}} (already/eat) breakfast.", answer: "has already eaten" }
        ]
      }
    ]
  }
];
