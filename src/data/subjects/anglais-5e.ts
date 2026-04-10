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
  },
  {
    id: 'en-5e-ch2',
    subjectId: 'anglais',
    grade: '5e',
    title: 'Modal Verbs (can, must, should)',
    description: "Apprendre à utiliser les verbes modaux can, must et should pour exprimer la capacité, l'obligation et le conseil",
    order: 2,
    lessons: [
      {
        id: 'en-5e-ch2-l1',
        title: 'Les verbes modaux : can, must, should',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Les verbes modaux (modal verbs) sont des auxiliaires très particuliers en anglais. Ils se placent avant le verbe principal (toujours à la base verbale, sans « to ») et expriment une nuance : capacité, obligation, conseil, permission, etc. Dans ce chapitre, nous étudions les trois modaux les plus courants en 5e : can, must et should."
          },
          {
            type: 'definition',
            title: 'CAN – La capacité et la permission',
            content: "CAN exprime :\n- Une capacité (ce que l'on sait faire) : I can swim. (Je sais nager.)\n- Une permission : You can leave now. (Tu peux partir maintenant.)\n\nFormes :\n- Affirmatif : Subject + can + base verbale → She can play the guitar.\n- Négatif : Subject + cannot (can't) + base verbale → He can't drive.\n- Interrogatif : Can + subject + base verbale? → Can you help me?"
          },
          {
            type: 'definition',
            title: 'MUST – L\'obligation',
            content: "MUST exprime :\n- Une obligation forte (souvent interne, venant du locuteur) : You must study. (Tu dois étudier.)\n- Une interdiction à la forme négative : You must not (mustn't) run in the corridors. (Tu ne dois pas courir dans les couloirs.)\n\nFormes :\n- Affirmatif : Subject + must + base verbale → We must arrive on time.\n- Négatif : Subject + mustn't + base verbale → You mustn't cheat.\n- Interrogatif : Must + subject + base verbale? → Must I come?"
          },
          {
            type: 'definition',
            title: 'SHOULD – Le conseil',
            content: "SHOULD exprime :\n- Un conseil ou une recommandation : You should eat more vegetables. (Tu devrais manger plus de légumes.)\n- Une opinion sur ce qui est bien ou juste : She should apologize. (Elle devrait s'excuser.)\n\nFormes :\n- Affirmatif : Subject + should + base verbale → You should sleep earlier.\n- Négatif : Subject + shouldn't + base verbale → You shouldn't smoke.\n- Interrogatif : Should + subject + base verbale? → Should I call him?"
          },
          {
            type: 'keypoint',
            title: 'Règles grammaticales communes aux modaux',
            content: "- Les modaux ne prennent jamais de « s » à la 3e personne du singulier : She can (PAS She cans)\n- Le verbe qui suit un modal est toujours à la base verbale (infinitif sans « to ») : He must go (PAS He must to go)\n- Les modaux n'ont pas de forme en -ing ni de participe passé direct\n- Pour le passé de CAN, on utilise COULD : I could swim when I was 5."
          },
          {
            type: 'keypoint',
            title: 'Comparaison : must vs have to',
            content: "- MUST exprime une obligation personnelle/interne : I must call my mum (je ressens que c'est important).\n- HAVE TO exprime une obligation externe (règle, loi) : I have to wear a uniform at school (c'est la règle).\n- À la forme négative, la différence est importante :\n  mustn't = interdiction (You mustn't smoke here.)\n  don't have to = pas d'obligation (You don't have to come if you're busy.)"
          },
          {
            type: 'example',
            title: 'Exemples de phrases avec les trois modaux',
            content: "Can: Can you speak French? — Yes, I can speak a little French.\nMust: Students must be quiet in the library. / You mustn't use your phone during class.\nShould: You should revise your lessons every evening. / He shouldn't stay up so late."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-5e-ch2-q1',
        title: 'Quiz: Modal Verbs',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Which sentence is grammatically correct?",
            options: [
              "She musts study harder.",
              "She must to study harder.",
              "She must study harder.",
              "She must studying harder."
            ],
            correctAnswer: 2,
            explanation: "Modal verbs never take an 's' (no musts), and the verb following a modal is always the base form without 'to': She must study harder."
          },
          {
            id: 'q2',
            question: "\"Tu ne dois pas parler pendant l'examen.\" Quelle est la traduction correcte ?",
            options: [
              "You don't have to talk during the exam.",
              "You mustn't talk during the exam.",
              "You shouldn't to talk during the exam.",
              "You can't talking during the exam."
            ],
            correctAnswer: 1,
            explanation: "Pour exprimer une interdiction forte (il est interdit de...), on utilise mustn't. Don't have to signifie qu'il n'y a pas d'obligation, ce qui est un sens différent."
          },
          {
            id: 'q3',
            question: "\"___ I borrow your pen, please?\"",
            options: ['Must', 'Should', 'Can', 'Have to'],
            correctAnswer: 2,
            explanation: "Pour demander une permission de façon polie, on utilise CAN : Can I borrow your pen? (Puis-je emprunter ton stylo ?)"
          },
          {
            id: 'q4',
            question: "\"You ___ eat more fruit — it's good for your health.\" Which modal fits best?",
            options: ['must', 'can', 'should', "mustn't"],
            correctAnswer: 2,
            explanation: "SHOULD est le modal qui convient pour donner un conseil ou une recommandation : You should eat more fruit. (Tu devrais manger plus de fruits.)"
          },
          {
            id: 'q5',
            question: "What is the past form of CAN?",
            options: ['Musted', 'Could', 'Canned', 'Should'],
            correctAnswer: 1,
            explanation: "Le passé de CAN est COULD. Exemple : When I was 8, I could already read. (Quand j'avais 8 ans, je savais déjà lire.)"
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-5e-ch2-e1',
        title: 'Fill in the blanks: Modal Verbs',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "She {{blank}} play the piano very well. (capacité)", answer: "can" },
          { type: 'fill-blank', sentence: "You {{blank}} run in the corridors! (interdiction)", answer: "mustn't" },
          { type: 'fill-blank', sentence: "He {{blank}} go to bed earlier. (conseil)", answer: "should" },
          { type: 'fill-blank', sentence: "{{blank}} you speak German? (question sur capacité)", answer: "Can" },
          { type: 'fill-blank', sentence: "We {{blank}} be quiet in the library. (obligation)", answer: "must" }
        ]
      }
    ]
  },
  {
    id: 'en-5e-ch3',
    subjectId: 'anglais',
    grade: '5e',
    title: 'Past Simple',
    description: "Apprendre à former et utiliser le Past Simple pour parler d'actions passées et terminées",
    order: 3,
    lessons: [
      {
        id: 'en-5e-ch3-l1',
        title: 'Le Past Simple : passé simple en anglais',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Le Past Simple (ou prétérit) est le temps le plus utilisé en anglais pour raconter des événements passés et terminés. Il correspond souvent au passé composé ou à l'imparfait en français (selon le contexte). On l'utilise pour des actions ponctuelles ou une suite d'actions dans le passé."
          },
          {
            type: 'definition',
            title: 'Quand utiliser le Past Simple ?',
            content: "Le Past Simple s'utilise pour :\n- Une action passée et terminée à un moment précis : I visited Paris last year. (J'ai visité Paris l'année dernière.)\n- Une suite d'actions dans le passé : She woke up, had breakfast and left. (Elle s'est levée, a pris son petit-déjeuner et est partie.)\n- Une habitude passée : When I was young, I played football every day. (Quand j'étais jeune, je jouais au foot tous les jours.)"
          },
          {
            type: 'keypoint',
            title: 'Formation : verbes réguliers',
            content: "Pour les verbes réguliers, on ajoute -ed à la base verbale :\n- play → played\n- watch → watched\n- visit → visited\n- like → liked (on supprime le e final)\n- study → studied (y → ied)\n\nCette forme est identique pour toutes les personnes : I played, you played, she played, we played..."
          },
          {
            type: 'keypoint',
            title: 'Formation : verbes irréguliers',
            content: "De nombreux verbes ont une forme irrégulière au Past Simple (à mémoriser) :\n- go → went (aller)\n- be → was/were (être)\n- have → had (avoir)\n- see → saw (voir)\n- eat → ate (manger)\n- come → came (venir)\n- take → took (prendre)\n- write → wrote (écrire)\n- run → ran (courir)\n- buy → bought (acheter)"
          },
          {
            type: 'keypoint',
            title: 'Forme négative',
            content: "Pour la forme négative, on utilise l'auxiliaire DID NOT (didn't) + base verbale. La base verbale reste invariable :\n- I didn't go to school yesterday. (Je ne suis pas allé à l'école hier.)\n- She didn't like the film. (Elle n'a pas aimé le film.)\n- ATTENTION : did + base verbale, jamais did + forme passée !"
          },
          {
            type: 'keypoint',
            title: 'Forme interrogative',
            content: "Pour poser une question, on utilise DID + sujet + base verbale :\n- Did you see the match? (As-tu regardé le match ?)\n- Did she call you? (T'a-t-elle appelé ?)\n- What did they eat? (Qu'est-ce qu'ils ont mangé ?)\n\nPour les réponses courtes : Yes, I did. / No, I didn't."
          },
          {
            type: 'example',
            title: 'Marqueurs de temps du Past Simple',
            content: "yesterday (hier), last week/month/year (la semaine/le mois/l'année dernière), ago (il y a : two days ago = il y a deux jours), in 2020, when I was young (quand j'étais jeune), on Monday (lundi dernier)"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-5e-ch3-q1',
        title: 'Quiz: Past Simple',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "What is the Past Simple form of the verb \"go\"?",
            options: ['goed', 'gone', 'went', 'goes'],
            correctAnswer: 2,
            explanation: "GO est un verbe irrégulier. Son Past Simple est WENT : I went to the cinema last Saturday. (Je suis allé au cinéma samedi dernier.)"
          },
          {
            id: 'q2',
            question: "\"She ___ (not/watch) the film last night.\" Choose the correct form.",
            options: ["didn't watched", "doesn't watch", "didn't watch", "wasn't watching"],
            correctAnswer: 2,
            explanation: "Pour la forme négative au Past Simple, on utilise didn't + base verbale : She didn't watch. L'erreur fréquente est d'ajouter -ed après didn't (didn't watched — faux)."
          },
          {
            id: 'q3',
            question: "\"___ you enjoy the party?\"",
            options: ['Do', 'Did', 'Does', 'Were'],
            correctAnswer: 1,
            explanation: "Pour les questions au Past Simple, on utilise DID + sujet + base verbale : Did you enjoy the party? (As-tu apprécié la fête ?)"
          },
          {
            id: 'q4',
            question: "Which time expression is typically used with Past Simple?",
            options: ['now', 'every day', 'yesterday', 'at the moment'],
            correctAnswer: 2,
            explanation: "YESTERDAY (hier) est un marqueur de temps typique du Past Simple. NOW et AT THE MOMENT indiquent une action en cours (Present Continuous), et EVERY DAY indique une habitude (Present Simple)."
          },
          {
            id: 'q5',
            question: "\"They ___ (buy) a new car two years ago.\"",
            options: ['buyed', 'buys', 'buy', 'bought'],
            correctAnswer: 3,
            explanation: "BUY est un verbe irrégulier. Son Past Simple est BOUGHT : They bought a new car two years ago. (Ils ont acheté une nouvelle voiture il y a deux ans.)"
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-5e-ch3-e1',
        title: 'Fill in the blanks: Past Simple',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "She {{blank}} (go) to the library yesterday.", answer: "went" },
          { type: 'fill-blank', sentence: "They {{blank}} (not/eat) breakfast this morning.", answer: "didn't eat" },
          { type: 'fill-blank', sentence: "{{blank}} he (call) you last night?", answer: "Did" },
          { type: 'fill-blank', sentence: "I {{blank}} (watch) a film two days ago.", answer: "watched" },
          { type: 'fill-blank', sentence: "We {{blank}} (have) a great time at the party.", answer: "had" }
        ]
      }
    ]
  },
  {
    id: 'en-5e-ch4',
    subjectId: 'anglais',
    grade: '5e',
    title: 'Comparatives and Superlatives',
    description: "Apprendre à comparer des personnes, des objets ou des lieux à l'aide des comparatifs et des superlatifs en anglais",
    order: 4,
    lessons: [
      {
        id: 'en-5e-ch4-l1',
        title: 'Les comparatifs et les superlatifs',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "En anglais, pour comparer des personnes, des objets ou des situations, on utilise les formes comparatives et superlatives des adjectifs. La façon de les former dépend du nombre de syllabes de l'adjectif."
          },
          {
            type: 'definition',
            title: 'Le comparatif de supériorité',
            content: "Le comparatif de supériorité (plus... que) se forme ainsi :\n- Adjectifs courts (1 syllabe) : adjectif + -er + than\n  tall → taller than (plus grand que)\n  fast → faster than (plus rapide que)\n- Adjectifs longs (2 syllabes ou plus) : more + adjectif + than\n  beautiful → more beautiful than (plus beau que)\n  interesting → more interesting than (plus intéressant que)"
          },
          {
            type: 'definition',
            title: 'Le comparatif d\'égalité et d\'infériorité',
            content: "- Comparatif d'égalité (aussi... que) : as + adjectif + as\n  She is as tall as her brother. (Elle est aussi grande que son frère.)\n- Comparatif d'infériorité (moins... que) : less + adjectif + than\n  This book is less interesting than the other one. (Ce livre est moins intéressant que l'autre.)"
          },
          {
            type: 'definition',
            title: 'Le superlatif',
            content: "Le superlatif (le/la plus...) se forme ainsi :\n- Adjectifs courts (1 syllabe) : the + adjectif + -est\n  tall → the tallest (le plus grand)\n  fast → the fastest (le plus rapide)\n- Adjectifs longs (2 syllabes ou plus) : the most + adjectif\n  beautiful → the most beautiful (le plus beau)\n  interesting → the most interesting (le plus intéressant)"
          },
          {
            type: 'keypoint',
            title: 'Règles orthographiques',
            content: "- Adjectif se terminant par une consonne précédée d'une voyelle courte : on double la consonne\n  big → bigger / the biggest\n  hot → hotter / the hottest\n- Adjectif se terminant par -e : on ajoute -r / -st\n  nice → nicer / the nicest\n- Adjectif se terminant par -y : y devient i\n  happy → happier / the happiest"
          },
          {
            type: 'keypoint',
            title: 'Formes irrégulières',
            content: "Certains adjectifs très courants ont des formes irrégulières :\n- good → better (comparatif) → the best (superlatif)\n- bad → worse → the worst\n- far → further/farther → the furthest/farthest\n- little → less → the least\n- many/much → more → the most"
          },
          {
            type: 'example',
            title: 'Exemples de phrases',
            content: "A car is faster than a bicycle. (Une voiture est plus rapide qu'un vélo.)\nMount Everest is the highest mountain in the world. (L'Everest est la montagne la plus haute du monde.)\nMaths is more difficult than PE for me. (Les maths sont plus difficiles que l'EPS pour moi.)\nShe is the best student in the class. (Elle est la meilleure élève de la classe.)"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'en-5e-ch4-q1',
        title: 'Quiz: Comparatives and Superlatives',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "What is the comparative form of the adjective \"big\"?",
            options: ['more big', 'biger', 'bigger', 'bigest'],
            correctAnswer: 2,
            explanation: "BIG est un adjectif court qui se termine par une consonne précédée d'une voyelle courte. On double la consonne et on ajoute -er : bigger."
          },
          {
            id: 'q2',
            question: "\"This film is ___ the book.\" (plus intéressant que)",
            options: [
              "more interesting as",
              "more interesting than",
              "interestinger than",
              "the most interesting than"
            ],
            correctAnswer: 1,
            explanation: "Pour les adjectifs longs, le comparatif de supériorité se forme avec MORE + adjectif + THAN : more interesting than."
          },
          {
            id: 'q3',
            question: "What is the superlative form of \"good\"?",
            options: ['the goodest', 'the most good', 'the best', 'the better'],
            correctAnswer: 2,
            explanation: "GOOD est un adjectif irrégulier. Son comparatif est BETTER et son superlatif est THE BEST."
          },
          {
            id: 'q4',
            question: "\"She is ___ student in the class.\" (la meilleure)",
            options: ['the most good', 'the better', 'the best', 'a better'],
            correctAnswer: 2,
            explanation: "Pour exprimer le superlatif de GOOD, on utilise THE BEST : She is the best student in the class. (Elle est la meilleure élève de la classe.)"
          },
          {
            id: 'q5',
            question: "\"Tom is ___ his brother.\" (aussi grand que)",
            options: [
              "as tall as",
              "taller than",
              "more tall than",
              "the tallest of"
            ],
            correctAnswer: 0,
            explanation: "Le comparatif d'égalité se forme avec AS + adjectif + AS : Tom is as tall as his brother. (Tom est aussi grand que son frère.)"
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'en-5e-ch4-e1',
        title: 'Fill in the blanks: Comparatives and Superlatives',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "An elephant is {{blank}} a cat. (lourd → comparatif de supériorité)", answer: "heavier than" },
          { type: 'fill-blank', sentence: "She is {{blank}} student in the school. (intelligent → superlatif)", answer: "the most intelligent" },
          { type: 'fill-blank', sentence: "This test is {{blank}} the last one. (difficile → comparatif de supériorité : difficult)", answer: "more difficult than" },
          { type: 'fill-blank', sentence: "He runs {{blank}} his sister. (rapide → comparatif d'égalité : fast)", answer: "as fast as" },
          { type: 'fill-blank', sentence: "That was {{blank}} day of my life! (bon → superlatif)", answer: "the best" }
        ]
      }
    ]
  }
];
