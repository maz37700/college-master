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
  },
  {
    id: 'en-4e-ch2',
    subjectId: 'anglais',
    grade: '4e',
    title: 'The Future: will, going to, Present Continuous',
    description: 'Maîtriser les trois façons d\'exprimer le futur en anglais : will, be going to et le Present Continuous',
    order: 2,
    lessons: [
      {
        id: 'en-4e-ch2-l1',
        title: 'Expressing the Future in English',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "In English, the future is expressed in several different ways depending on the context. The three main structures are: \"will\", \"be going to\" and the Present Continuous. Each one has a specific use and choosing the right one is key to communicating clearly about future events."
          },
          {
            type: 'definition',
            title: 'Will — spontaneous decisions and predictions',
            content: "\"Will\" is used for:\n1. Spontaneous decisions made at the moment of speaking (on décide au moment où on parle).\n   Ex: \"It's cold in here.\" → \"I'll close the window.\"\n2. Predictions based on what we think or believe (opinions, guesses).\n   Ex: I think it will rain tomorrow.\n3. Promises, offers, requests.\n   Ex: I'll help you with your homework. / Will you open the door, please?\n\nFormation:\n(+) Subject + will + base form → She will come.\n(-) Subject + won't + base form → He won't be late.\n(?) Will + subject + base form → Will they win?"
          },
          {
            type: 'definition',
            title: 'Be Going To — plans and evidence-based predictions',
            content: "\"Be going to\" is used for:\n1. Plans and intentions decided before the moment of speaking (décision prise à l'avance).\n   Ex: I'm going to visit my grandmother next weekend. (I've already decided.)\n2. Predictions based on visible evidence (on voit une preuve concrète).\n   Ex: Look at those clouds — it's going to rain!\n\nFormation:\n(+) Subject + am/is/are + going to + base form → They are going to travel to Spain.\n(-) Subject + am/is/are + not going to + base form → She isn't going to study medicine.\n(?) Am/Is/Are + subject + going to + base form → Are you going to watch the match?"
          },
          {
            type: 'definition',
            title: 'Present Continuous for the Future — fixed arrangements',
            content: "The Present Continuous can be used to talk about fixed future arrangements, especially when a time and place have been confirmed (rendez-vous, événements planifiés).\n\nEx: We're meeting Tom at 6 o'clock tonight. (The meeting is arranged.)\nEx: She's flying to New York on Friday. (The ticket is booked.)\n\nFormation:\nSubject + am/is/are + verb-ing + time expression\n→ I'm having dinner with my parents tomorrow evening."
          },
          {
            type: 'keypoint',
            title: 'Key differences: will vs going to vs Present Continuous',
            content: "WILL:\n- Spontaneous decision: \"I'll have the pasta, please.\"\n- Opinion/prediction: \"I think the film will be great.\"\n- Promise: \"I'll always be your friend.\"\n\nGOING TO:\n- Prior plan: \"I'm going to study harder this term.\"\n- Prediction with evidence: \"She's going to fall — look out!\"\n\nPRESENT CONTINUOUS:\n- Fixed arrangement: \"I'm seeing the doctor at 3 pm tomorrow.\"\n- Confirmed plans with specific time/place."
          },
          {
            type: 'example',
            title: 'Practical examples in context',
            content: "Situation 1 — Someone knocks at the door while you are sitting:\n→ \"I'll get it!\" (spontaneous decision → will)\n\nSituation 2 — You have booked a holiday:\n→ \"We're going to Italy in July.\" (prior plan → going to)\n→ \"We're flying to Rome on July 14th.\" (confirmed arrangement → Present Continuous)\n\nSituation 3 — You look at someone struggling with heavy bags:\n→ \"I'll carry that for you!\" (offer, spontaneous → will)\n\nSituation 4 — Dark clouds are gathering in the sky:\n→ \"It's going to storm.\" (visible evidence → going to)"
          },
          {
            type: 'warning',
            title: 'Common mistakes to avoid',
            content: "WRONG: I will meet him at 8 pm tonight. (if the meeting is already arranged)\nRIGHT: I'm meeting him at 8 pm tonight. (Present Continuous for arrangements)\n\nWRONG: Look! He's going to fall! → He will fall.\nRIGHT: Look! He's going to fall! (visible evidence → going to)\n\nWRONG: I going to study tomorrow.\nRIGHT: I'm going to study tomorrow. (don't forget the verb \"be\")"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-4e-ch2-q1',
        title: 'Quiz: The Future in English',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "\"The phone is ringing.\" → \"Don't worry, ___ answer it!\"",
            options: ["I'm going to", "I'm answering", "I'll", "I going to"],
            correctAnswer: 2,
            explanation: "This is a spontaneous decision made at the moment of speaking, so we use \"will\": I'll answer it! \"Going to\" would imply a prior plan, which doesn't apply here."
          },
          {
            id: 'q2',
            question: "\"Look at those black clouds! It ___ rain.\"",
            options: ["will", "is going to", "is raining", "rains"],
            correctAnswer: 1,
            explanation: "We use \"be going to\" for predictions based on visible evidence. The black clouds are a concrete sign that rain is coming: It's going to rain."
          },
          {
            id: 'q3',
            question: "\"We ___ (have) a party on Saturday evening — the invitations are sent!\"",
            options: ["will have", "have", "are having", "going to have"],
            correctAnswer: 2,
            explanation: "When a future event is a fixed, confirmed arrangement (the invitations are already sent), we use the Present Continuous: We are having a party on Saturday evening."
          },
          {
            id: 'q4',
            question: "\"I've decided: I ___ learn to play the guitar this year.\"",
            options: ["will", "am going to", "am", "would"],
            correctAnswer: 1,
            explanation: "\"I've decided\" tells us this is a prior plan or intention. We use \"be going to\" for plans made before the moment of speaking: I'm going to learn to play the guitar this year."
          },
          {
            id: 'q5',
            question: "Which sentence uses the future correctly?",
            options: [
              "I going to visit my uncle next week.",
              "She will to call you tonight.",
              "They are going to travel to Japan next summer.",
              "He go to be late."
            ],
            correctAnswer: 2,
            explanation: "\"They are going to travel to Japan next summer\" is correct: subject + am/is/are + going to + base form. The other sentences have grammatical errors (missing \"am\", incorrect \"will to\", or missing auxiliary verb)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-4e-ch2-e1',
        title: 'Fill in the blanks: will, going to or Present Continuous',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "\"I'm thirsty.\" → \"I {{blank}} (get) you a glass of water!\"", answer: "'ll get" },
          { type: 'fill-blank', sentence: "She {{blank}} (study) medicine — she applied to university last month.", answer: "is going to study" },
          { type: 'fill-blank', sentence: "We {{blank}} (fly) to Barcelona on Monday — our tickets are booked.", answer: "are flying" },
          { type: 'fill-blank', sentence: "Look at that car! It {{blank}} (crash)!", answer: "is going to crash" },
          { type: 'fill-blank', sentence: "I think the new Marvel film {{blank}} (be) amazing.", answer: "will be" }
        ]
      }
    ]
  },
  {
    id: 'en-4e-ch3',
    subjectId: 'anglais',
    grade: '4e',
    title: 'Relative Clauses: who, which, that',
    description: 'Comprendre et utiliser les propositions relatives avec who, which et that pour enrichir ses phrases en anglais',
    order: 3,
    lessons: [
      {
        id: 'en-4e-ch3-l1',
        title: 'Relative Clauses: Defining and Non-Defining',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Relative clauses (propositions relatives) allow us to add information about a noun without starting a new sentence. They make writing and speaking more sophisticated and fluid. In English, the main relative pronouns are: who, which, that, whose and where."
          },
          {
            type: 'definition',
            title: 'Who — for people',
            content: "\"Who\" is used to introduce a relative clause about a person or people.\n\nExamples:\n- The teacher who teaches us English is from London.\n  (= La professeure qui nous enseigne l'anglais est de Londres.)\n- The boy who won the competition is in my class.\n- I know the woman who wrote this novel.\n\nIn the relative clause, \"who\" replaces the subject (he/she/they):\nShe is a scientist. She discovered a new planet.\n→ She is a scientist who discovered a new planet."
          },
          {
            type: 'definition',
            title: 'Which — for things and animals',
            content: "\"Which\" is used to introduce a relative clause about a thing or an animal.\n\nExamples:\n- The book which I recommended is a bestseller.\n  (= Le livre que j'ai recommandé est un best-seller.)\n- The cat which lives next door is very friendly.\n- I love the film which won the Oscar last year.\n\n\"Which\" can replace the subject or the object in the relative clause:\nThe film was brilliant. I watched it last night.\n→ The film which I watched last night was brilliant."
          },
          {
            type: 'definition',
            title: 'That — for people or things (informal)',
            content: "\"That\" can replace both \"who\" and \"which\" in defining relative clauses (informal or neutral register).\n\nExamples:\n- The woman that called earlier left a message. (= who)\n- The car that I bought is electric. (= which)\n\nImportant: \"that\" CANNOT be used in non-defining relative clauses (see below).\n\nOmitting the relative pronoun:\nWhen the relative pronoun is the object of the clause, it can be omitted:\n- The film (that) I watched last night was brilliant. ✓\n- The girl (who/that) I met yesterday is very kind. ✓\nBut NOT when it is the subject:\n- The man who called is my uncle. ✗ → cannot omit \"who\" here."
          },
          {
            type: 'keypoint',
            title: 'Defining vs Non-Defining Relative Clauses',
            content: "DEFINING relative clauses (sans virgules) :\nThey identify which person or thing we are talking about. Without the clause, the sentence would be incomplete or unclear.\nEx: The student who passed the exam was very happy.\n(= We need to know which student → the one who passed.)\n\nNON-DEFINING relative clauses (avec virgules) :\nThey add extra information about a noun already clearly identified. They are separated by commas. The pronoun \"that\" cannot be used.\nEx: My sister, who lives in Paris, is a doctor.\n(= We already know which sister — I only have one. The clause adds extra info.)\n\nTest: if you remove the clause and the sentence still makes sense and refers to the right person/thing → non-defining (use commas)."
          },
          {
            type: 'keypoint',
            title: 'Other relative pronouns: whose and where',
            content: "WHOSE — exprime la possession (dont, de qui, duquel):\n- The author whose novel I read won a prize. (= whose = her novel)\n- I met a girl whose mother is a famous singer.\n\nWHERE — pour les lieux (où):\n- This is the town where I was born.\n- I remember the café where we met for the first time.\n\nSummary table:\n- who → person (subject or object)\n- which → thing/animal (subject or object)\n- that → person or thing (defining clauses only)\n- whose → possession\n- where → place"
          },
          {
            type: 'example',
            title: 'Combining sentences with relative clauses',
            content: "Practice — combine these pairs using a relative clause:\n\n1. The man is my neighbour. He fixed my bike.\n   → The man who fixed my bike is my neighbour.\n\n2. I found a wallet. It contained €50.\n   → I found a wallet which/that contained €50.\n\n3. She lives in a house. The house was built in 1850.\n   → She lives in a house which/that was built in 1850.\n\n4. Leonardo DiCaprio is a famous actor. His films are known worldwide.\n   → Leonardo DiCaprio, whose films are known worldwide, is a famous actor.\n\n5. New York is a city. Millions of tourists visit it every year.\n   → New York is a city where millions of tourists go every year."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-4e-ch3-q1',
        title: 'Quiz: Relative Clauses',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Choose the correct relative pronoun: \"The doctor ___ treated me was very kind.\"",
            options: ["which", "whose", "who", "where"],
            correctAnswer: 2,
            explanation: "\"Who\" is used for people. The doctor is a person, so we use \"who\": The doctor who treated me was very kind."
          },
          {
            id: 'q2',
            question: "\"This is the city ___ I was born.\"",
            options: ["who", "which", "whose", "where"],
            correctAnswer: 3,
            explanation: "\"Where\" is used for places. We use it to refer to a location: This is the city where I was born."
          },
          {
            id: 'q3',
            question: "Which sentence uses a NON-DEFINING relative clause correctly?",
            options: [
              "My brother that lives in Canada is a teacher.",
              "My brother, who lives in Canada, is a teacher.",
              "My brother which lives in Canada is a teacher.",
              "My brother, that lives in Canada, is a teacher."
            ],
            correctAnswer: 1,
            explanation: "Non-defining relative clauses use commas and cannot use \"that\". Since we're talking about a specific brother (extra information added), we need commas and \"who\": My brother, who lives in Canada, is a teacher."
          },
          {
            id: 'q4',
            question: "\"I found the keys ___ you lost yesterday.\"",
            options: ["who", "whose", "where", "which"],
            correctAnswer: 3,
            explanation: "\"Which\" (or \"that\") is used for things. Keys are things, so we use \"which\": I found the keys which you lost yesterday."
          },
          {
            id: 'q5',
            question: "\"She is the author ___ latest novel became a bestseller.\"",
            options: ["who", "which", "whose", "that"],
            correctAnswer: 2,
            explanation: "\"Whose\" expresses possession. The novel belongs to the author: She is the author whose latest novel became a bestseller."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-4e-ch3-e1',
        title: 'Fill in the blanks: who, which, that, whose or where',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "The film {{blank}} we watched last night was really scary.", answer: "which / that" },
          { type: 'fill-blank', sentence: "I have a friend {{blank}} mother is a famous actress.", answer: "whose" },
          { type: 'fill-blank', sentence: "That's the school {{blank}} I studied for five years.", answer: "where" },
          { type: 'fill-blank', sentence: "The scientist {{blank}} discovered the vaccine received a Nobel Prize.", answer: "who" },
          { type: 'fill-blank', sentence: "London, {{blank}} is the capital of England, has over 9 million inhabitants.", answer: "which" }
        ]
      }
    ]
  },
  {
    id: 'en-4e-ch4',
    subjectId: 'anglais',
    grade: '4e',
    title: 'Reported Speech Basics',
    description: 'Apprendre à rapporter les paroles de quelqu\'un au discours indirect en anglais (reported speech)',
    order: 4,
    lessons: [
      {
        id: 'en-4e-ch4-l1',
        title: 'Reported Speech: Statements, Questions and Commands',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Reported speech (discours indirect) is used to tell someone what another person said, without quoting their exact words. Instead of repeating someone's words directly (direct speech), we report them with a \"backshift\" of tenses and changes in pronouns and time expressions."
          },
          {
            type: 'definition',
            title: 'Reported Statements — reporting what someone said',
            content: "To report a statement, we use a reporting verb (say, tell, explain, add...) followed by \"that\" (which can often be omitted).\n\nDirect speech:  She said, \"I am tired.\"\nReported speech: She said (that) she was tired.\n\nKey rule — Tense Backshift:\nWhen the reporting verb is in the past, the verb in the reported clause shifts one tense back:\n- Present Simple → Past Simple\n  \"I love music.\" → He said he loved music.\n- Present Continuous → Past Continuous\n  \"I am reading.\" → She said she was reading.\n- Past Simple → Past Perfect\n  \"I visited Rome.\" → He said he had visited Rome.\n- Will → Would\n  \"I will call you.\" → She said she would call me.\n- Can → Could\n  \"I can help.\" → He said he could help."
          },
          {
            type: 'keypoint',
            title: 'Changes in pronouns and time expressions',
            content: "Pronouns change to reflect the new speaker's perspective:\n- I → he/she\n- we → they\n- my → his/her\n- me → him/her\n\nExamples:\n\"I forgot my bag.\" → She said she had forgotten her bag.\n\"We are going to win.\" → They said they were going to win.\n\nTime expressions also change:\n- now → then\n- today → that day\n- yesterday → the day before / the previous day\n- tomorrow → the next day / the following day\n- last week → the previous week\n- here → there\n- this → that\n\nExample:\n\"I will see you tomorrow.\" → He said he would see me the next day."
          },
          {
            type: 'definition',
            title: 'Reported Questions',
            content: "To report a question, we use ask + (object) + if/whether (for yes/no questions) or a question word (for wh- questions). The word order becomes AFFIRMATIVE (no inversion, no auxiliary do/does/did).\n\nYes/No questions:\nDirect:   \"Are you coming?\" she asked.\nReported: She asked if/whether I was coming.\n\nWh- questions:\nDirect:   \"Where do you live?\" he asked.\nReported: He asked where I lived.\n\nDirect:   \"What time does the film start?\"\nReported: She asked what time the film started.\n\nIMPORTANT: In reported questions, there is NO question mark and NO auxiliary \"do/does/did\".\nWRONG: He asked where did I live.\nRIGHT: He asked where I lived."
          },
          {
            type: 'definition',
            title: 'Reported Commands and Requests',
            content: "To report orders, commands or requests, we use:\ntell/ask + object + to + infinitive (for positive commands)\ntell/ask + object + not + to + infinitive (for negative commands)\n\nDirect:   \"Open the window!\" the teacher said.\nReported: The teacher told us to open the window.\n\nDirect:   \"Don't be late,\" she said.\nReported: She told him not to be late.\n\nDirect:   \"Please sit down,\" he said.\nReported: He asked us to sit down.\n\nCommon reporting verbs for commands: tell, ask, order, warn, advise, remind, beg."
          },
          {
            type: 'example',
            title: 'Full reported speech practice',
            content: "Direct: \"I can't find my keys,\" Tom said.\nReported: Tom said he couldn't find his keys.\n\nDirect: \"Did you finish the homework?\" the teacher asked.\nReported: The teacher asked if we had finished the homework.\n\nDirect: \"Don't touch that!\" she warned.\nReported: She warned them not to touch that.\n\nDirect: \"We went to the cinema yesterday,\" they said.\nReported: They said they had gone to the cinema the day before.\n\nDirect: \"Where is the nearest station?\" he asked.\nReported: He asked where the nearest station was."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-4e-ch4-q1',
        title: 'Quiz: Reported Speech',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Direct: \"I am happy.\" → Reported: She said ___.",
            options: [
              "she is happy.",
              "she was happy.",
              "she has been happy.",
              "she will be happy."
            ],
            correctAnswer: 1,
            explanation: "When the reporting verb is in the past (said), the Present Simple (am) shifts to the Past Simple (was): She said she was happy."
          },
          {
            id: 'q2',
            question: "Direct: \"I will call you tomorrow.\" → Reported: He said ___.",
            options: [
              "he will call me the next day.",
              "he would call me the next day.",
              "he would call me tomorrow.",
              "he will call me tomorrow."
            ],
            correctAnswer: 1,
            explanation: "\"Will\" changes to \"would\" in reported speech, and \"tomorrow\" changes to \"the next day\": He said he would call me the next day."
          },
          {
            id: 'q3',
            question: "Direct: \"Where do you live?\" she asked. → Reported: She asked ___.",
            options: [
              "where do I live.",
              "where did I live.",
              "where I lived.",
              "where I live."
            ],
            correctAnswer: 2,
            explanation: "In reported questions, we use affirmative word order (no inversion) and apply tense backshift. Present Simple (live) → Past Simple (lived): She asked where I lived."
          },
          {
            id: 'q4',
            question: "Direct: \"Don't run in the corridor!\" the teacher said. → Reported: ___.",
            options: [
              "The teacher said don't run in the corridor.",
              "The teacher told us not to run in the corridor.",
              "The teacher asked us don't run in the corridor.",
              "The teacher said to us not run in the corridor."
            ],
            correctAnswer: 1,
            explanation: "For negative commands, we use: tell + object + not + to + infinitive. The teacher told us not to run in the corridor."
          },
          {
            id: 'q5',
            question: "Direct: \"Are you coming to the party?\" → Reported: She asked ___.",
            options: [
              "are you coming to the party.",
              "if I am coming to the party.",
              "if I was coming to the party.",
              "whether am I coming to the party."
            ],
            correctAnswer: 2,
            explanation: "For yes/no questions in reported speech, we use \"if\" or \"whether\" + affirmative word order + tense backshift. \"Are\" (Present) → \"was\" (Past): She asked if I was coming to the party."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-4e-ch4-e1',
        title: 'Fill in the blanks: Reported Speech',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "Direct: \"I love pizza.\" → He said he {{blank}} pizza.", answer: "loved" },
          { type: 'fill-blank', sentence: "Direct: \"We will come tomorrow.\" → They said they {{blank}} the next day.", answer: "would come" },
          { type: 'fill-blank', sentence: "Direct: \"Did you see the match?\" → She asked if I {{blank}} the match.", answer: "had seen" },
          { type: 'fill-blank', sentence: "Direct: \"Clean your room!\" → Mum told me {{blank}} my room.", answer: "to clean" },
          { type: 'fill-blank', sentence: "Direct: \"I can swim.\" → She said she {{blank}} swim.", answer: "could" }
        ]
      }
    ]
  }
];
