import type { Chapter } from '../../types';

export const francais5e: Chapter[] = [
  {
    id: 'fr-5e-ch1',
    subjectId: 'francais',
    grade: '5e',
    title: 'Les classes grammaticales',
    description: 'Identifier et distinguer les différentes classes de mots',
    order: 1,
    lessons: [
      {
        id: 'fr-5e-ch1-l1',
        title: 'Les mots variables et invariables',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Classe grammaticale',
            content: "La classe grammaticale (ou nature) d'un mot est son identité. Elle ne change jamais, quel que soit l'emploi du mot dans la phrase."
          },
          {
            type: 'text',
            content: "En français, on distingue deux grandes catégories de mots : les mots variables (qui changent de forme) et les mots invariables (qui ne changent jamais)."
          },
          {
            type: 'keypoint',
            title: 'Les 5 classes de mots variables',
            content: "1. Le nom (ex: chat, liberté)\n2. Le déterminant (ex: le, une, ces)\n3. L'adjectif (ex: grand, bleu)\n4. Le pronom (ex: je, celui-ci)\n5. Le verbe (ex: manger, être)"
          },
          {
            type: 'keypoint',
            title: 'Les 4 classes de mots invariables',
            content: "1. L'adverbe (ex: rapidement, très)\n2. La préposition (ex: à, de, pour)\n3. La conjonction (ex: et, mais, parce que)\n4. L'interjection (ex: oh!, hélas!)"
          },
          {
            type: 'example',
            title: 'Exemple',
            content: "Dans la phrase \"Le petit chat noir dort paisiblement.\"\n- Le = déterminant\n- petit = adjectif\n- chat = nom\n- noir = adjectif\n- dort = verbe\n- paisiblement = adverbe"
          }
        ]
      },
      {
        id: 'fr-5e-ch1-l2',
        title: 'Le nom et le déterminant',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Le nom',
            content: "Le nom (ou substantif) désigne un être, une chose, une idée. Il peut être commun (chien, table) ou propre (Paris, Marie)."
          },
          {
            type: 'keypoint',
            title: 'Les types de déterminants',
            content: "- Articles définis : le, la, les, l'\n- Articles indéfinis : un, une, des\n- Articles partitifs : du, de la, de l'\n- Déterminants possessifs : mon, ton, son...\n- Déterminants démonstratifs : ce, cet, cette, ces\n- Déterminants interrogatifs : quel, quelle..."
          },
          {
            type: 'warning',
            title: 'Attention',
            content: "Ne confonds pas le déterminant \"les\" avec le pronom \"les\". Le déterminant accompagne toujours un nom (\"les enfants\"), tandis que le pronom remplace un nom (\"je les vois\")."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-5e-ch1-q1',
        title: 'Quiz : Les classes grammaticales',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la classe grammaticale du mot \"rapidement\" ?",
            options: ['Adjectif', 'Adverbe', 'Nom', 'Verbe'],
            correctAnswer: 1,
            explanation: "\"Rapidement\" est un adverbe. Il modifie un verbe, un adjectif ou un autre adverbe. On le reconnaît souvent à sa terminaison en -ment."
          },
          {
            id: 'q2',
            question: "Dans la phrase \"Ce petit chien aboie fort\", quel mot est un déterminant ?",
            options: ['petit', 'Ce', 'chien', 'fort'],
            correctAnswer: 1,
            explanation: "\"Ce\" est un déterminant démonstratif. Il accompagne le nom \"chien\" en le désignant."
          },
          {
            id: 'q3',
            question: "Combien y a-t-il de classes de mots variables ?",
            options: ['3', '4', '5', '6'],
            correctAnswer: 2,
            explanation: "Il y a 5 classes de mots variables : le nom, le déterminant, l'adjectif, le pronom et le verbe."
          },
          {
            id: 'q4',
            question: "Lequel de ces mots est un mot invariable ?",
            options: ['chaise', 'pour', 'grande', 'mangeons'],
            correctAnswer: 1,
            explanation: "\"Pour\" est une préposition, donc un mot invariable. Il ne change jamais de forme."
          },
          {
            id: 'q5',
            question: "Quelle est la nature du mot \"liberté\" ?",
            options: ['Verbe', 'Adjectif', 'Nom commun', 'Adverbe'],
            correctAnswer: 2,
            explanation: "\"Liberté\" est un nom commun abstrait. Il désigne une idée, un concept."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-5e-ch1-e1',
        title: 'Vrai ou Faux : Classes grammaticales',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Un adverbe est un mot variable.",
            isTrue: false,
            explanation: "L'adverbe est un mot invariable. Il ne change jamais de forme."
          },
          {
            type: 'true-false',
            statement: "\"Le\" peut être un déterminant ou un pronom.",
            isTrue: true,
            explanation: "\"Le\" est un déterminant quand il accompagne un nom (\"le chat\") et un pronom quand il remplace un nom (\"je le vois\")."
          },
          {
            type: 'true-false',
            statement: "Un nom propre commence toujours par une majuscule.",
            isTrue: true,
            explanation: "Les noms propres (personnes, lieux, etc.) prennent toujours une majuscule : Paris, Marie, la France."
          },
          {
            type: 'true-false',
            statement: "Les prépositions sont des mots variables.",
            isTrue: false,
            explanation: "Les prépositions (à, de, pour, avec, etc.) sont des mots invariables."
          }
        ]
      }
    ]
  },
  {
    id: 'fr-5e-ch2',
    subjectId: 'francais',
    grade: '5e',
    title: 'La conjugaison du présent',
    description: 'Maîtriser le présent de l\'indicatif des trois groupes',
    order: 2,
    lessons: [
      {
        id: 'fr-5e-ch2-l1',
        title: 'Le présent des verbes du 1er groupe',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Les verbes du 1er groupe',
            content: "Les verbes du 1er groupe sont les verbes dont l'infinitif se termine par -er (sauf aller). C'est le groupe le plus important : il contient environ 90% des verbes français."
          },
          {
            type: 'keypoint',
            title: 'Terminaisons du présent (1er groupe)',
            content: "je -e\ntu -es\nil/elle -e\nnous -ons\nvous -ez\nils/elles -ent"
          },
          {
            type: 'example',
            title: 'Conjugaison de \"chanter\"',
            content: "je chante\ntu chantes\nil/elle chante\nnous chantons\nvous chantez\nils/elles chantent"
          },
          {
            type: 'warning',
            title: 'Pièges courants',
            content: "- Les verbes en -cer prennent une cédille devant a et o : nous lançons\n- Les verbes en -ger prennent un e devant a et o : nous mangeons\n- Les verbes en -yer changent le y en i devant un e muet : j'envoie"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-5e-ch2-q1',
        title: 'Quiz : Le présent de l\'indicatif',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la bonne conjugaison : \"Nous ... (manger) à midi\" ?",
            options: ['mangons', 'mangeons', 'mangeon', 'mangent'],
            correctAnswer: 1,
            explanation: "Les verbes en -ger prennent un \"e\" avant la terminaison -ons : nous mangeons."
          },
          {
            id: 'q2',
            question: "\"Tu ... (lancer) le ballon.\" Quelle forme est correcte ?",
            options: ['lances', 'lance', 'lancez', 'lancent'],
            correctAnswer: 0,
            explanation: "Avec \"tu\", la terminaison du 1er groupe est -es : tu lances."
          },
          {
            id: 'q3',
            question: "Quel est le groupe du verbe \"aller\" ?",
            options: ['1er groupe', '2e groupe', '3e groupe', 'Auxiliaire'],
            correctAnswer: 2,
            explanation: "Bien que \"aller\" se termine par -er, c'est un verbe du 3e groupe car il est irrégulier."
          },
          {
            id: 'q4',
            question: "\"Ils ... (finir) leur travail.\" Quelle est la bonne forme ?",
            options: ['finis', 'finit', 'finissent', 'finissont'],
            correctAnswer: 2,
            explanation: "\"Finir\" est un verbe du 2e groupe. Au présent, avec \"ils\", on ajoute -issent au radical : ils finissent."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-5e-ch2-e1',
        title: 'Texte à trous : Conjugaison',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "Je {{blank}} (chanter) sous la pluie.", answer: "chante" },
          { type: 'fill-blank', sentence: "Nous {{blank}} (manger) à la cantine.", answer: "mangeons" },
          { type: 'fill-blank', sentence: "Vous {{blank}} (danser) très bien.", answer: "dansez" },
          { type: 'fill-blank', sentence: "Ils {{blank}} (jouer) dans la cour.", answer: "jouent" },
          { type: 'fill-blank', sentence: "Tu {{blank}} (finir) tes devoirs.", answer: "finis" }
        ]
      }
    ]
  }
];
