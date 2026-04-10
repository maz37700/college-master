import type { Chapter } from '../../types';

export const anglais3e: Chapter[] = [
  {
    id: 'en-3e-ch1',
    subjectId: 'anglais',
    grade: '3e',
    title: 'The Conditional',
    description: "Comprendre et utiliser les structures conditionnelles en anglais : type 0, type 1 et type 2",
    order: 1,
    lessons: [
      {
        id: 'en-3e-ch1-l1',
        title: "The Conditional: Type 0, Type 1 and Type 2",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "What is a conditional sentence?",
            content: "A conditional sentence expresses a condition and its result. It is made of two clauses:\n- The if-clause (condition): starts with 'if'\n- The main clause (result): what happens if the condition is met\n\nExample: If it rains, I take an umbrella.\n→ Condition: If it rains / Result: I take an umbrella"
          },
          {
            type: 'keypoint',
            title: "Type 0 — General truths and scientific facts",
            content: "Use: To express universal truths, scientific facts or habits that are always true.\n\nStructure: If + present simple, present simple\n\nExamples:\n• If you heat water to 100°C, it boils.\n• If you don't sleep enough, you feel tired.\n• If it rains, plants grow.\n\nKey point: The result always happens — it is a permanent truth, not a hypothesis. You can replace 'if' with 'when' without changing the meaning."
          },
          {
            type: 'keypoint',
            title: "Type 1 — Real and likely conditions (future)",
            content: "Use: To express a realistic condition in the future and its likely result.\n\nStructure: If + present simple, will + base form\n\nExamples:\n• If it rains tomorrow, we will cancel the match.\n• If you study hard, you will pass your exams.\n• If she calls me, I will tell her the news.\n\nKey point: The condition is possible and the result is probable. NEVER use 'will' in the if-clause.\n\nWRONG: If it will rain, we will cancel the match.\nRIGHT: If it rains, we will cancel the match."
          },
          {
            type: 'keypoint',
            title: "Type 2 — Hypothetical or unlikely conditions (present/future)",
            content: "Use: To express an imaginary, hypothetical or unlikely situation in the present or future.\n\nStructure: If + past simple, would + base form\n\nExamples:\n• If I had a million euros, I would travel around the world.\n• If she knew the answer, she would tell us.\n• If I were you, I would apologise.\n\nKey point: The situation is NOT real — it is imaginary. Use 'were' for all persons with the verb 'to be' (If I were..., If he were..., If she were...).\n\nWRONG: If I would have more time, I would help you.\nRIGHT: If I had more time, I would help you."
          },
          {
            type: 'example',
            title: "Comparaison des trois types",
            content: "Type 0 — Always true:\nIf you mix red and blue, you get purple. (scientific fact)\n\nType 1 — Likely future:\nIf I finish early, I will join you for dinner. (realistic possibility)\n\nType 2 — Hypothetical:\nIf I finished early, I would join you for dinner. (unlikely or imaginary)\n\nNote: Types 1 and 2 have very similar meanings, but Type 1 suggests a real possibility while Type 2 suggests the speaker considers it unlikely or purely hypothetical."
          },
          {
            type: 'keypoint',
            title: "Other modals in the main clause",
            content: "In Type 1 and Type 2, you can replace 'will/would' with other modals to change the meaning:\n\nType 1 alternatives:\n• If you feel ill, you can stay home. (permission)\n• If he arrives late, he might miss the train. (possibility)\n\nType 2 alternatives:\n• If I were rich, I could buy a yacht. (ability / possibility)\n• If she asked, I might help her. (uncertain willingness)"
          },
          {
            type: 'warning',
            title: "Common mistakes to avoid",
            content: "1. NEVER use 'will' in the if-clause of a Type 1 conditional.\n   ✗ If it will snow, we will stay inside.\n   ✓ If it snows, we will stay inside.\n\n2. NEVER use 'would' in the if-clause of a Type 2 conditional.\n   ✗ If I would be taller, I would play basketball.\n   ✓ If I were taller, I would play basketball.\n\n3. Use 'were' (not 'was') for all persons in Type 2 with 'to be'.\n   ✓ If I were a bird, I would fly south.\n   ✓ If he were here, he would know what to do."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-3e-ch1-q1',
        title: "Quiz: The Conditional",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "\"If you ___ (heat) ice, it melts.\" Which form is correct?",
            options: ['will heat', 'heated', 'heat', 'would heat'],
            correctAnswer: 2,
            explanation: "This is a Type 0 conditional expressing a scientific fact. The structure is: If + present simple, present simple. → If you heat ice, it melts."
          },
          {
            id: 'q2',
            question: "\"If it ___ (rain) tomorrow, we ___ (stay) inside.\" Choose the correct pair.",
            options: [
              'will rain / stay',
              'rains / will stay',
              'rained / would stay',
              'rains / would stay'
            ],
            correctAnswer: 1,
            explanation: "This is a Type 1 conditional (realistic future condition). Structure: If + present simple, will + base form. → If it rains tomorrow, we will stay inside."
          },
          {
            id: 'q3',
            question: "\"If I ___ (be) you, I would apologise.\" Which form is correct for the if-clause?",
            options: ['was', 'am', 'were', 'would be'],
            correctAnswer: 2,
            explanation: "In Type 2 conditionals, we use the past simple in the if-clause. With 'to be', we use 'were' for all persons: If I were you... This is a hypothetical situation."
          },
          {
            id: 'q4',
            question: "Which sentence is a Type 2 conditional?",
            options: [
              'If water reaches 100°C, it boils.',
              'If she studies, she will pass.',
              'If I had wings, I would fly to Paris.',
              'If you mix colours, you get new ones.'
            ],
            correctAnswer: 2,
            explanation: "\"If I had wings, I would fly to Paris\" is Type 2: it uses past simple (had) in the if-clause and would + base form in the main clause. It expresses an imaginary, impossible situation."
          },
          {
            id: 'q5',
            question: "What is the key difference between Type 1 and Type 2 conditionals?",
            options: [
              "Type 1 is about the past; Type 2 is about the future",
              "Type 1 expresses a likely possibility; Type 2 expresses a hypothetical or unlikely situation",
              "Type 1 uses 'would'; Type 2 uses 'will'",
              "There is no real difference between Type 1 and Type 2"
            ],
            correctAnswer: 1,
            explanation: "Type 1 (If + present simple, will + base) describes a realistic, likely future condition. Type 2 (If + past simple, would + base) describes an imaginary or unlikely scenario."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-3e-ch1-e1',
        title: "Fill in the blanks: The Conditional",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "If you {{blank}} (not study), you will fail the test. (Type 1)",
            answer: "don't study"
          },
          {
            type: 'fill-blank',
            sentence: "If I {{blank}} (be) taller, I would join the basketball team. (Type 2)",
            answer: "were"
          },
          {
            type: 'fill-blank',
            sentence: "If it snows tomorrow, the school {{blank}} (close). (Type 1)",
            answer: "will close"
          },
          {
            type: 'fill-blank',
            sentence: "If you {{blank}} (mix) yellow and blue, you get green. (Type 0)",
            answer: "mix"
          },
          {
            type: 'fill-blank',
            sentence: "If she {{blank}} (have) more free time, she would learn the guitar. (Type 2)",
            answer: "had"
          }
        ]
      }
    ]
  }
];
