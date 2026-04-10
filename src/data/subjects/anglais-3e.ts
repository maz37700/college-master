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
  },
  {
    id: 'en-3e-ch2',
    subjectId: 'anglais',
    grade: '3e',
    title: 'The Passive Voice',
    description: "Comprendre et utiliser la voix passive en anglais : formation, emplois et transformation de phrases actives en passives",
    order: 2,
    lessons: [
      {
        id: 'en-3e-ch2-l1',
        title: "The Passive Voice: Formation and Use",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "What is the passive voice?",
            content: "In an active sentence, the subject performs the action:\n→ The chef (subject) cooks (verb) the meal (object).\n\nIn a passive sentence, the subject receives the action:\n→ The meal (subject) is cooked (passive verb) by the chef (agent).\n\nThe passive voice is used when:\n- The action is more important than who performs it.\n- The agent (the doer) is unknown, unimportant or obvious.\n- We want to avoid mentioning the agent.\n\nExamples:\n• The Eiffel Tower was built in 1889. (agent unknown/unimportant)\n• Millions of emails are sent every day. (agent obvious)\n• The suspect was arrested. (agent obvious — the police)"
          },
          {
            type: 'keypoint',
            title: "Formation of the passive",
            content: "Structure: subject + to be (conjugated) + past participle (+ by + agent)\n\nThe tense of the passive is carried by the auxiliary 'to be'. The main verb is ALWAYS the past participle.\n\nPresent simple passive:\n→ Active: They make cars here. | Passive: Cars are made here.\n\nPast simple passive:\n→ Active: Someone stole my bike. | Passive: My bike was stolen.\n\nPresent perfect passive:\n→ Active: They have finished the project. | Passive: The project has been finished.\n\nFuture passive:\n→ Active: They will announce the results. | Passive: The results will be announced.\n\nModal passive:\n→ Active: Someone must clean the room. | Passive: The room must be cleaned."
          },
          {
            type: 'example',
            title: "Passive tense table",
            content: "Present simple:      am/is/are + PP        → English is spoken here.\nPast simple:         was/were + PP         → The letter was written in 1850.\nPresent continuous:  am/is/are being + PP  → The road is being repaired.\nPast continuous:     was/were being + PP   → The suspect was being followed.\nPresent perfect:     has/have been + PP    → The report has been submitted.\nFuture simple:       will be + PP          → The winner will be announced.\nModal verbs:         modal + be + PP       → The rules must be respected."
          },
          {
            type: 'keypoint',
            title: "How to transform an active sentence into a passive one",
            content: "Step-by-step method:\n1. Identify the object of the active sentence → it becomes the subject of the passive.\n2. Conjugate 'to be' in the same tense as the active verb.\n3. Change the main verb into its past participle.\n4. (Optional) Add 'by + agent' at the end.\n\nExample:\nActive:  Shakespeare wrote Hamlet in 1600.\n         subject  verb    object    time\nPassive: Hamlet was written by Shakespeare in 1600.\n         subject  be+PP    agent          time\n\nNote: If the active sentence has no clear agent or the agent is obvious, 'by + agent' is usually omitted:\n→ Hamlet was written in 1600. (more natural)"
          },
          {
            type: 'warning',
            title: "Common mistakes to avoid",
            content: "1. Do NOT forget to conjugate 'to be' in the correct tense.\n   ✗ The book written by Zola.\n   ✓ The book was written by Zola.\n\n2. Do NOT use the past tense of the main verb — use the PAST PARTICIPLE.\n   ✗ The car was drove by my father.\n   ✓ The car was driven by my father.\n\n3. Irregular past participles must be memorised:\n   write → written | break → broken | make → made | take → taken\n   give → given | eat → eaten | see → seen | steal → stolen\n\n4. Do NOT confuse 'by' (agent) with 'with' (instrument):\n   ✓ The window was broken by a child. (agent)\n   ✓ The window was broken with a stone. (instrument)"
          },
          {
            type: 'keypoint',
            title: "When to use the passive — stylistic choices",
            content: "The passive is especially common in:\n- Scientific and academic writing: 'The experiment was conducted...' — focuses on the process.\n- News reports: 'Three people were injured in the accident.' — impersonal, objective tone.\n- Official documents: 'Smoking is prohibited on the premises.'\n- Everyday English when the doer is unknown: 'My phone was stolen.'\n\nIn informal spoken English, the active voice is usually preferred for clarity and directness. Use the passive with purpose, not by habit."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-3e-ch2-q1',
        title: "Quiz: The Passive Voice",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Which sentence is in the passive voice?",
            options: [
              "The students finished the exam early.",
              "The exam was finished by the students.",
              "The students will finish the exam.",
              "The students are finishing the exam."
            ],
            correctAnswer: 1,
            explanation: "\"The exam was finished by the students\" is passive: the subject (the exam) receives the action. The verb is formed with 'to be' (was) + past participle (finished). The other sentences are active."
          },
          {
            id: 'q2',
            question: "Transform into the passive: \"They built this bridge in 1920.\"",
            options: [
              "This bridge built in 1920.",
              "This bridge is built in 1920.",
              "This bridge was built in 1920.",
              "This bridge has been built in 1920."
            ],
            correctAnswer: 2,
            explanation: "The active verb is 'built' (past simple). The passive uses 'was/were + past participle'. 'Bridge' is singular → 'was built'. The agent (they) is omitted as it is unknown/unimportant."
          },
          {
            id: 'q3',
            question: "\"The results ___ (announce) tomorrow.\" Choose the correct passive form.",
            options: [
              "are announced",
              "were announced",
              "will be announced",
              "have been announced"
            ],
            correctAnswer: 2,
            explanation: "The time marker 'tomorrow' shows a future action. The future passive structure is: will be + past participle. → The results will be announced tomorrow."
          },
          {
            id: 'q4',
            question: "Which sentence contains an error?",
            options: [
              "The letter was written in 1850.",
              "English is spoken all over the world.",
              "The cake was ate by the children.",
              "The film will be released next week."
            ],
            correctAnswer: 2,
            explanation: "\"The cake was ate\" is incorrect. 'Ate' is the past tense of 'eat', but in the passive voice we need the PAST PARTICIPLE: 'eaten'. The correct sentence is: The cake was eaten by the children."
          },
          {
            id: 'q5',
            question: "In which context is the passive voice most commonly used?",
            options: [
              "In informal conversations between friends.",
              "In scientific texts and news reports to focus on the action rather than the agent.",
              "Only when describing past events.",
              "Only in negative sentences."
            ],
            correctAnswer: 1,
            explanation: "The passive is most common in formal contexts such as scientific writing, news reports and official documents. It allows the writer to focus on the action or its result rather than on the person performing it."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-3e-ch2-e1',
        title: "Fill in the blanks: The Passive Voice",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "The Eiffel Tower {{blank}} (build) in 1889. (past simple passive)",
            answer: "was built"
          },
          {
            type: 'fill-blank',
            sentence: "French {{blank}} (speak) in many countries around the world. (present simple passive)",
            answer: "is spoken"
          },
          {
            type: 'fill-blank',
            sentence: "The new hospital {{blank}} (open) next year. (future passive)",
            answer: "will be opened"
          },
          {
            type: 'fill-blank',
            sentence: "All mobile phones {{blank}} (switch off) during the exam. (modal passive — must)",
            answer: "must be switched off"
          },
          {
            type: 'fill-blank',
            sentence: "The report {{blank}} (submit) already. (present perfect passive)",
            answer: "has been submitted"
          }
        ]
      }
    ]
  },
  {
    id: 'en-3e-ch3',
    subjectId: 'anglais',
    grade: '3e',
    title: 'Reported Speech',
    description: "Comprendre et utiliser le discours rapporté en anglais : transformation des temps, pronoms, expressions de temps et de lieu",
    order: 3,
    lessons: [
      {
        id: 'en-3e-ch3-l1',
        title: "Reported Speech: Saying What Someone Said",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "What is reported speech?",
            content: "Reported speech (also called indirect speech) is used to report what someone said without quoting their exact words.\n\nDirect speech quotes the speaker's exact words:\n→ She said: \"I am tired.\"\n\nReported speech reports the meaning without the exact words:\n→ She said (that) she was tired.\n\nKey changes when transforming from direct to reported speech:\n1. Verb tenses shift back (backshift).\n2. Pronouns change to fit the new speaker's perspective.\n3. Time and place expressions change.\n4. Inverted commas disappear; 'that' is optional."
          },
          {
            type: 'keypoint',
            title: "Tense backshift rules",
            content: "When the reporting verb is in the past (said, told, asked...), tenses shift back:\n\nDirect → Reported\npresent simple      → past simple\n  \"I play football.\"   → He said he played football.\n\npresent continuous  → past continuous\n  \"I am reading.\"      → She said she was reading.\n\npast simple         → past perfect\n  \"I saw the film.\"    → He said he had seen the film.\n\npresent perfect     → past perfect\n  \"I have finished.\"   → She said she had finished.\n\nwill                → would\n  \"I will come.\"       → He said he would come.\n\ncan                 → could\n  \"I can help.\"        → She said she could help.\n\nmust                → had to\n  \"You must hurry.\"    → He said I had to hurry."
          },
          {
            type: 'keypoint',
            title: "Pronoun and expression changes",
            content: "Pronouns must be adapted to the new context:\n• I → he/she\n• we → they\n• my → his/her\n• you → I/he/she/they (depending on context)\n\nTime and place expressions also change:\n• now → then\n• today → that day\n• yesterday → the day before / the previous day\n• tomorrow → the next day / the following day\n• here → there\n• this → that\n• ago → before\n\nExamples:\nDirect:   \"I will visit you tomorrow.\"\nReported: He said he would visit me the next day.\n\nDirect:   \"I saw this film yesterday.\"\nReported: She said she had seen that film the day before."
          },
          {
            type: 'example',
            title: "Reported questions",
            content: "Reporting a YES/NO question → use 'if' or 'whether':\nDirect:   \"Are you coming to the party?\"\nReported: She asked if/whether I was coming to the party.\n\nReporting a WH- question → use the question word:\nDirect:   \"Where do you live?\"\nReported: He asked where I lived.\n\nIMPORTANT: In reported questions, the word order is STATEMENT order (subject + verb), NOT question order. Do NOT use an auxiliary verb.\n✗ She asked where did I live.\n✓ She asked where I lived."
          },
          {
            type: 'keypoint',
            title: "Reported commands and requests",
            content: "To report commands and requests, use: asked/told + object + (not) to + infinitive\n\nDirect command:\n\"Open your books!\" → The teacher told us to open our books.\n\"Don't talk!\" → The teacher told us not to talk.\n\nDirect request:\n\"Please help me.\" → She asked me to help her.\n\"Could you close the door?\" → He asked me to close the door.\n\nKey verbs for reporting:\n• said (+ that): general statements\n• told (+ object + that): statements to a specific person\n• asked (+ object + to): requests and commands\n• warned (+ object + not to): warnings\n• promised (+ to): promises"
          },
          {
            type: 'warning',
            title: "Common mistakes to avoid",
            content: "1. Do NOT keep question word order in reported questions.\n   ✗ She asked where was I from.\n   ✓ She asked where I was from.\n\n2. Do NOT forget to backshift tenses (when the reporting verb is past).\n   ✗ He said he is tired.\n   ✓ He said he was tired.\n\n3. Do NOT confuse 'said' and 'told'.\n   ✗ She told (that) she was happy. (no object after 'told')\n   ✓ She said (that) she was happy.\n   ✓ She told me (that) she was happy.\n\n4. Remember to change pronouns and time expressions:\n   ✗ He said \"I will come tomorrow.\"\n   ✓ He said he would come the next day."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-3e-ch3-q1',
        title: "Quiz: Reported Speech",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Report this sentence: \"I am very hungry,\" she said.",
            options: [
              "She said she is very hungry.",
              "She said she was very hungry.",
              "She said she has been very hungry.",
              "She said she would be very hungry."
            ],
            correctAnswer: 1,
            explanation: "The reporting verb 'said' is in the past, so the present simple 'am' shifts back to past simple 'was'. Pronoun change: I → she. → She said she was very hungry."
          },
          {
            id: 'q2',
            question: "Report this question: \"Where do you live?\" he asked.",
            options: [
              "He asked where did I live.",
              "He asked where I live.",
              "He asked where I lived.",
              "He asked where was I living."
            ],
            correctAnswer: 2,
            explanation: "In reported WH- questions, use the question word + statement order (subject + verb). Present simple 'do live' backshifts to past simple 'lived'. → He asked where I lived."
          },
          {
            id: 'q3',
            question: "Report this command: \"Don't touch my things!\" she said to me.",
            options: [
              "She said me not to touch her things.",
              "She told me not to touch her things.",
              "She asked me don't touch her things.",
              "She said not to touch my things."
            ],
            correctAnswer: 1,
            explanation: "To report a negative command, use: told + object + not to + infinitive. 'My' changes to 'her' (pronoun change). → She told me not to touch her things."
          },
          {
            id: 'q4',
            question: "Which time expression correctly replaces 'yesterday' in reported speech?",
            options: ["the next day", "before", "the day before", "the previous week"],
            correctAnswer: 2,
            explanation: "'Yesterday' in direct speech becomes 'the day before' (or 'the previous day') in reported speech. 'The next day' is used for 'tomorrow'. 'Before' is used for 'ago' (e.g. two days ago → two days before)."
          },
          {
            id: 'q5',
            question: "Which sentence uses 'told' correctly?",
            options: [
              "She told that she was leaving.",
              "She told to me she was leaving.",
              "She told me she was leaving.",
              "She told she was leaving."
            ],
            correctAnswer: 2,
            explanation: "'Told' must be followed by an object (the person told): told + object (me, him, her, us...) + (that) + clause. Without an object, use 'said'. → She told me she was leaving. / She said (that) she was leaving."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-3e-ch3-e1',
        title: "Fill in the blanks: Reported Speech",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "\"I will call you tomorrow.\" → He said he {{blank}} call me the next day.",
            answer: "would"
          },
          {
            type: 'fill-blank',
            sentence: "\"We have finished the project.\" → They said they {{blank}} the project.",
            answer: "had finished"
          },
          {
            type: 'fill-blank',
            sentence: "\"Are you happy here?\" she asked. → She asked {{blank}} I was happy there.",
            answer: "if"
          },
          {
            type: 'fill-blank',
            sentence: "\"Please close the window.\" → She asked me {{blank}} the window.",
            answer: "to close"
          },
          {
            type: 'fill-blank',
            sentence: "\"I saw this film yesterday.\" → He said he {{blank}} that film the day before.",
            answer: "had seen"
          }
        ]
      }
    ]
  },
  {
    id: 'en-3e-ch4',
    subjectId: 'anglais',
    grade: '3e',
    title: 'Phrasal Verbs and Idiomatic Expressions',
    description: "Comprendre et utiliser les verbes à particule (phrasal verbs) et les expressions idiomatiques courantes en anglais",
    order: 4,
    lessons: [
      {
        id: 'en-3e-ch4-l1',
        title: "Phrasal Verbs and Idiomatic Expressions: Meaning and Use",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "What is a phrasal verb?",
            content: "A phrasal verb is a verb combined with one or two particles (a preposition or adverb) that creates a new meaning, often very different from the original verb.\n\nExamples:\n• give up = to stop trying / to quit (≠ give)\n• look after = to take care of (≠ look)\n• run out of = to have no more of something (≠ run)\n• put off = to postpone / to delay (≠ put)\n• turn down = to refuse (≠ turn)\n\nPhrasal verbs are extremely common in everyday English — both spoken and written. They are an essential part of achieving fluency."
          },
          {
            type: 'keypoint',
            title: "Separable and inseparable phrasal verbs",
            content: "Separable phrasal verbs: the object can go between the verb and the particle, or after.\n→ Turn off the light. = Turn the light off. ✓\n→ If the object is a pronoun, it MUST go in between:\n   Turn it off. ✓ (NOT: Turn off it. ✗)\n\nInseparable phrasal verbs: the object always comes AFTER the particle.\n→ Look after the children. ✓ (NOT: Look the children after. ✗)\n→ Look after them. ✓\n\nCommon separable phrasal verbs:\n• turn on/off (a device) | pick up (someone) | put on (clothes) | take off (clothes) | call back\n\nCommon inseparable phrasal verbs:\n• look after (= care for) | run into (= meet by chance) | get over (= recover from) | look forward to"
          },
          {
            type: 'example',
            title: "Essential phrasal verbs for 3e — grouped by topic",
            content: "Daily life:\n• get up — wake up and rise from bed\n• go on — continue\n• carry on — continue\n• find out — discover / learn information\n• fill in — complete a form\n\nRelationships:\n• get along (with) — have a good relationship with\n• fall out (with) — argue and stop being friends\n• make up — reconcile after an argument\n• look up to — admire someone\n\nProblems / challenges:\n• give up — stop trying\n• deal with — handle a situation\n• get over — recover from (illness, sadness)\n• run out of — have no more of\n• put up with — tolerate\n\nCommunication:\n• bring up — mention a topic\n• point out — draw attention to\n• call off — cancel\n• put off — postpone"
          },
          {
            type: 'keypoint',
            title: "Idiomatic expressions — what are they?",
            content: "An idiom is a fixed expression whose meaning cannot be understood from the individual words.\n\nKey English idioms for level B1–B2:\n• It's raining cats and dogs. = It's raining very heavily.\n• Break a leg! = Good luck! (theatre expression)\n• Under the weather = feeling ill / not well\n• Once in a blue moon = very rarely\n• Hit the nail on the head = say exactly the right thing\n• Cost an arm and a leg = be very expensive\n• Bite off more than you can chew = take on more than you can manage\n• The tip of the iceberg = a small visible part of a much bigger problem\n• Kill two birds with one stone = achieve two things with one action\n• Speak your mind = say exactly what you think"
          },
          {
            type: 'keypoint',
            title: "Strategies for learning phrasal verbs and idioms",
            content: "1. Learn them in context, not as isolated lists:\n   Read a sentence, understand the situation, then remember the phrase in that context.\n\n2. Group them by topic or particle:\n   All 'get' phrasal verbs: get up, get on, get over, get along, get out of, get rid of...\n\n3. Use them actively:\n   Write example sentences with new phrasal verbs in your own words.\n\n4. Don't translate word for word:\n   'Give up' does not mean 'donner en haut' — it means 'abandonner'.\n   Think in English; associate the phrase with its meaning directly.\n\n5. Watch films and series in English:\n   Phrasal verbs and idioms appear constantly in authentic spoken English."
          },
          {
            type: 'warning',
            title: "Common mistakes to avoid",
            content: "1. Do NOT separate inseparable phrasal verbs:\n   ✗ She looked her little brother after.\n   ✓ She looked after her little brother.\n\n2. Do NOT put a pronoun after the particle in separable verbs:\n   ✗ Turn off it.\n   ✓ Turn it off.\n\n3. Do NOT try to guess the meaning of an idiom from the words:\n   'Under the weather' has nothing to do with actual weather — it means 'feeling ill'.\n\n4. Be aware of false friends:\n   'Look up' can mean 'search for information' (look up a word in a dictionary)\n   OR 'look up to someone' (admire someone) — context matters."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-3e-ch4-q1',
        title: "Quiz: Phrasal Verbs and Idiomatic Expressions",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "What does the phrasal verb 'give up' mean?",
            options: [
              "To offer something to someone.",
              "To stop trying or to quit.",
              "To rise in the morning.",
              "To hand something over."
            ],
            correctAnswer: 1,
            explanation: "'Give up' is a phrasal verb meaning to stop trying or to abandon something. Example: After hours of trying, he gave up trying to fix the computer. Do not confuse it with 'give' (donner) — the particle 'up' changes the meaning entirely."
          },
          {
            id: 'q2',
            question: "Choose the correct sentence with the pronoun in the right position.",
            options: [
              "Turn off it, please.",
              "Please it turn off.",
              "Turn it off, please.",
              "It turn off, please."
            ],
            correctAnswer: 2,
            explanation: "'Turn off' is a separable phrasal verb. When the object is a pronoun (it, them, him, her), it MUST be placed between the verb and the particle. → Turn it off. (NOT: Turn off it.)"
          },
          {
            id: 'q3',
            question: "What does the idiom 'It's raining cats and dogs' mean?",
            options: [
              "Animals are falling from the sky.",
              "The weather is unpredictable.",
              "It is raining very heavily.",
              "It is very cold outside."
            ],
            correctAnswer: 2,
            explanation: "'It's raining cats and dogs' is an English idiom meaning it is raining very heavily. Idioms cannot be understood by translating each word literally — their meaning is fixed and figurative."
          },
          {
            id: 'q4',
            question: "Which phrasal verb means 'to take care of someone'?",
            options: ["look up to", "look after", "look into", "look out"],
            correctAnswer: 1,
            explanation: "'Look after' means to take care of someone or something. It is inseparable: the object always comes after the particle. Example: She looks after her younger brother every evening. 'Look up to' means to admire."
          },
          {
            id: 'q5',
            question: "What does 'cost an arm and a leg' mean?",
            options: [
              "To injure yourself while shopping.",
              "To pay with a credit card.",
              "To be extremely expensive.",
              "To bargain for a lower price."
            ],
            correctAnswer: 2,
            explanation: "'Cost an arm and a leg' is an idiom meaning something is very expensive. Example: That designer bag cost an arm and a leg! Idioms are fixed expressions — their meaning has nothing to do with the individual words."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-3e-ch4-e1',
        title: "Fill in the blanks: Phrasal Verbs and Idioms",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "I can't {{blank}} with his rude behaviour any longer. (tolerate)",
            answer: "put up"
          },
          {
            type: 'fill-blank',
            sentence: "She {{blank}} the meeting because she was ill. (postponed)",
            answer: "put off"
          },
          {
            type: 'fill-blank',
            sentence: "We've {{blank}} milk — could you buy some? (have no more of)",
            answer: "run out of"
          },
          {
            type: 'fill-blank',
            sentence: "Don't {{blank}} now — you're almost there! (quit / stop trying)",
            answer: "give up"
          },
          {
            type: 'fill-blank',
            sentence: "He {{blank}} his older sister because she is so brave. (admires)",
            answer: "looks up to"
          }
        ]
      }
    ]
  }
];
