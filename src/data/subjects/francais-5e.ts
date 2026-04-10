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
  },
  {
    id: 'fr-5e-ch3',
    subjectId: 'francais',
    grade: '5e',
    title: 'Le récit au passé (passé simple et imparfait)',
    description: 'Comprendre et utiliser le passé simple et l\'imparfait dans un récit',
    order: 3,
    lessons: [
      {
        id: 'fr-5e-ch3-l1',
        title: 'Passé simple et imparfait dans le récit',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Le passé simple',
            content: "Le passé simple est un temps du passé utilisé à l'écrit pour exprimer une action accomplie, délimitée dans le temps. On l'appelle aussi le « temps du récit »."
          },
          {
            type: 'definition',
            title: "L'imparfait",
            content: "L'imparfait exprime une action passée qui dure, qui se répète ou qui sert de cadre à une autre action. Il décrit le décor, les habitudes ou les états."
          },
          {
            type: 'keypoint',
            title: 'Terminaisons du passé simple (1er groupe)',
            content: "je -ai\ntu -as\nil/elle -a\nnous -âmes\nvous -âtes\nils/elles -èrent\n\nExemple avec « chanter » : je chantai, tu chantas, il chanta, nous chantâmes, vous chantâtes, ils chantèrent."
          },
          {
            type: 'keypoint',
            title: 'Terminaisons du passé simple (2e et 3e groupes)',
            content: "2e groupe (finir) : je finis, tu finis, il finit, nous finîmes, vous finîtes, ils finirent.\n3e groupe (venir) : je vins, tu vins, il vint, nous vînmes, vous vîntes, ils vinrent."
          },
          {
            type: 'example',
            title: 'Exemple de texte narratif',
            content: "« Il faisait nuit noire (imparfait — décor). Soudain, la porte s'ouvrit (passé simple — action). Un homme entra dans la pièce (passé simple — action). Les bougies tremblaient (imparfait — état). »\n\nLe passé simple exprime les actions qui font avancer le récit ; l'imparfait pose le cadre."
          },
          {
            type: 'warning',
            title: 'Erreur fréquente',
            content: "Ne confonds pas « il chanta » (passé simple) et « il chantait » (imparfait). Le passé simple indique qu'une action est terminée et unique ; l'imparfait indique une action répétée ou un état."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-5e-ch3-q1',
        title: 'Quiz : Passé simple et imparfait',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la forme correcte du passé simple de « parler » à la 3e personne du singulier ?",
            options: ['parlait', 'parla', 'parlera', 'parlé'],
            correctAnswer: 1,
            explanation: "Au passé simple, la 3e personne du singulier des verbes du 1er groupe se termine par -a : il/elle parla."
          },
          {
            id: 'q2',
            question: "Dans la phrase « Le soleil brillait quand il arriva », quel temps est « brillait » ?",
            options: ['Passé simple', 'Imparfait', 'Plus-que-parfait', 'Présent'],
            correctAnswer: 1,
            explanation: "« Brillait » est à l'imparfait : il décrit le décor, le contexte dans lequel se déroule l'action principale (arriva)."
          },
          {
            id: 'q3',
            question: "Quelle est la terminaison du passé simple pour « nous » (1er groupe) ?",
            options: ['-ons', '-âmes', '-îmes', '-ûmes'],
            correctAnswer: 1,
            explanation: "Pour les verbes du 1er groupe, la terminaison de « nous » au passé simple est -âmes (avec un accent circonflexe) : nous chantâmes."
          },
          {
            id: 'q4',
            question: "Quel temps utilise-t-on pour décrire les habitudes dans un récit au passé ?",
            options: ['Le passé simple', "L'imparfait", 'Le futur', 'Le présent'],
            correctAnswer: 1,
            explanation: "L'imparfait est le temps des habitudes, des états et des descriptions dans un récit au passé."
          },
          {
            id: 'q5',
            question: "« Ils chantèrent » est conjugué à quel temps et à quelle personne ?",
            options: ['Imparfait, 3e personne du pluriel', 'Passé simple, 3e personne du pluriel', 'Passé composé, 3e personne du pluriel', 'Plus-que-parfait, 3e personne du pluriel'],
            correctAnswer: 1,
            explanation: "La terminaison -èrent est la marque du passé simple à la 3e personne du pluriel pour les verbes du 1er groupe."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-5e-ch3-e1',
        title: 'Texte à trous : Passé simple et imparfait',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          { type: 'fill-blank', sentence: "Il {{blank}} (faire — imparfait) chaud lorsque l'orage éclata.", answer: "faisait" },
          { type: 'fill-blank', sentence: "Le chevalier {{blank}} (entrer — passé simple) dans la salle du trône.", answer: "entra" },
          { type: 'fill-blank', sentence: "Chaque matin, elle {{blank}} (chanter — imparfait) en se levant.", answer: "chantait" },
          { type: 'fill-blank', sentence: "Soudain, un cri {{blank}} (retentir — passé simple) dans la nuit.", answer: "retentit" },
          { type: 'fill-blank', sentence: "Nous {{blank}} (partir — passé simple) à l'aube sans faire de bruit.", answer: "partîmes" }
        ]
      }
    ]
  },
  {
    id: 'fr-5e-ch4',
    subjectId: 'francais',
    grade: '5e',
    title: 'La phrase et ses composants',
    description: 'Identifier les fonctions grammaticales dans la phrase',
    order: 4,
    lessons: [
      {
        id: 'fr-5e-ch4-l1',
        title: 'Sujet, verbe, compléments et attribut',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Le sujet',
            content: "Le sujet est l'élément qui fait l'action ou qui est caractérisé par le verbe. Il commande l'accord du verbe. Pour le trouver, on pose la question « Qui est-ce qui ? » ou « Qu'est-ce qui ? » devant le verbe."
          },
          {
            type: 'definition',
            title: 'Le complément d\'objet',
            content: "Le complément d'objet direct (COD) répond à la question « qui ? » ou « quoi ? » posée après le verbe, sans préposition.\nLe complément d'objet indirect (COI) répond à « à qui ? », « à quoi ? », « de qui ? », « de quoi ? » avec une préposition."
          },
          {
            type: 'keypoint',
            title: 'Les compléments circonstanciels',
            content: "Les compléments circonstanciels (CC) apportent des informations sur les circonstances de l'action :\n- CC de lieu : il indique où\n- CC de temps : il indique quand\n- CC de manière : il indique comment\n- CC de cause : il indique pourquoi\nIls sont généralement déplaçables et supprimables."
          },
          {
            type: 'definition',
            title: "L'attribut du sujet",
            content: "L'attribut du sujet est un mot qui caractérise le sujet par l'intermédiaire d'un verbe d'état (être, paraître, sembler, devenir, rester, avoir l'air…). Exemple : « Le ciel est bleu. » → bleu est attribut du sujet « ciel »."
          },
          {
            type: 'example',
            title: 'Analyse d\'une phrase',
            content: "« Le matin, Marie mange une pomme avec appétit dans le jardin. »\n- Sujet : Marie\n- Verbe : mange\n- COD : une pomme\n- CC de temps : le matin\n- CC de manière : avec appétit\n- CC de lieu : dans le jardin"
          },
          {
            type: 'warning',
            title: 'Attention : COD et COI',
            content: "On ne confond pas le COD et le COI.\nCOD (sans préposition) : « Il voit sa mère. » → voit qui ? sa mère.\nCOI (avec préposition) : « Il parle à sa mère. » → parle à qui ? à sa mère."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-5e-ch4-q1',
        title: 'Quiz : Les fonctions dans la phrase',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans la phrase « Les élèves lisent un roman. », quel est le COD ?",
            options: ['Les élèves', 'lisent', 'un roman', 'Il n\'y en a pas'],
            correctAnswer: 2,
            explanation: "« Un roman » est le COD : il répond à « lisent quoi ? » sans préposition."
          },
          {
            id: 'q2',
            question: "Quelle question permet de trouver le sujet ?",
            options: ['Quoi ?', 'Qui est-ce qui ?', 'À qui ?', 'Comment ?'],
            correctAnswer: 1,
            explanation: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » ou « Qu'est-ce qui ? » devant le verbe."
          },
          {
            id: 'q3',
            question: "Dans « Il pense à ses vacances », quel est le complément ?",
            options: ['COD', 'COI', 'CC de lieu', 'Attribut du sujet'],
            correctAnswer: 1,
            explanation: "« À ses vacances » est un COI car il répond à « pense à quoi ? » avec la préposition « à »."
          },
          {
            id: 'q4',
            question: "Dans « Elle semble fatiguée », quel est le rôle de « fatiguée » ?",
            options: ['COD', 'CC de manière', 'Attribut du sujet', 'Sujet'],
            correctAnswer: 2,
            explanation: "« Fatiguée » est un attribut du sujet relié par le verbe d'état « sembler »."
          },
          {
            id: 'q5',
            question: "Lequel de ces mots est un verbe d'état ?",
            options: ['manger', 'courir', 'paraître', 'chanter'],
            correctAnswer: 2,
            explanation: "« Paraître » est un verbe d'état (comme être, sembler, devenir, rester). Il introduit un attribut du sujet."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-5e-ch4-e1',
        title: 'Vrai ou Faux : Les fonctions grammaticales',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le sujet est toujours placé avant le verbe.",
            isTrue: false,
            explanation: "Le sujet peut être inversé et placé après le verbe, notamment dans les questions ou dans certaines tournures littéraires."
          },
          {
            type: 'true-false',
            statement: "Le COD peut être remplacé par « le », « la » ou « les ».",
            isTrue: true,
            explanation: "Oui, le COD peut être pronominalisé : « Il mange la pomme. » → « Il la mange. »"
          },
          {
            type: 'true-false',
            statement: "Un complément circonstanciel est toujours indispensable à la phrase.",
            isTrue: false,
            explanation: "Le complément circonstanciel est généralement facultatif et déplaçable, contrairement au COD qui peut être essentiel."
          },
          {
            type: 'true-false',
            statement: "L'attribut du sujet s'emploie avec un verbe d'état.",
            isTrue: true,
            explanation: "L'attribut du sujet est toujours relié au sujet par un verbe d'état : être, paraître, sembler, devenir, rester…"
          }
        ]
      }
    ]
  },
  {
    id: 'fr-5e-ch5',
    subjectId: 'francais',
    grade: '5e',
    title: 'Le vocabulaire des sentiments',
    description: 'Enrichir son vocabulaire pour exprimer et nuancer les émotions',
    order: 5,
    lessons: [
      {
        id: 'fr-5e-ch5-l1',
        title: 'Exprimer et nuancer les émotions',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Un sentiment',
            content: "Un sentiment est un état affectif durable, plus stable qu'une émotion. L'émotion est une réaction immédiate (la peur soudaine), le sentiment est plus profond (l'amour, la honte, la jalousie)."
          },
          {
            type: 'keypoint',
            title: 'Les grandes familles de sentiments',
            content: "• La joie : le bonheur, l'allégresse, la félicité, l'euphorie, l'enthousiasme\n• La tristesse : la mélancolie, le chagrin, la nostalgie, l'affliction, le désespoir\n• La peur : l'inquiétude, l'angoisse, la terreur, l'effroi, l'appréhension\n• La colère : l'irritation, la fureur, l'indignation, le courroux, la rage\n• La honte : le remords, la culpabilité, la gêne, la confusion"
          },
          {
            type: 'keypoint',
            title: 'Nuancer l\'intensité',
            content: "On peut exprimer différents degrés d'intensité :\n- Légère joie → contentement → bonheur → allégresse → extase\n- Légère inquiétude → crainte → peur → terreur → épouvante\n\nUtilise des adverbes pour nuancer : légèrement triste, profondément malheureux, vaguement inquiet…"
          },
          {
            type: 'example',
            title: 'Enrichir sa description d\'un personnage',
            content: "Au lieu de : « Il était triste. »\nOn peut écrire : « Une profonde mélancolie l'envahissait. » / « Le chagrin lui serrait le cœur. » / « Il ressentait une nostalgie douce-amère. »"
          },
          {
            type: 'keypoint',
            title: 'Les mots pour exprimer les sentiments',
            content: "• Verbes : ressentir, éprouver, se sentir, déborder de, sombrer dans…\n• Noms : joie, peine, amour, haine, jalousie, compassion, empathie, rancœur…\n• Adjectifs : joyeux, épanoui, désespéré, furieux, anxieux, nostalgique…\n• Expressions imagées : avoir le cœur léger, broyer du noir, être aux anges, avoir la rage au ventre…"
          },
          {
            type: 'warning',
            title: 'Registres de langue',
            content: "Certains mots appartiennent à un registre soutenu (le courroux, l'affliction, la félicité) et d'autres au registre courant (la colère, la tristesse, le bonheur). Dans un texte littéraire, préfère le registre soutenu pour plus d'expressivité."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-5e-ch5-q1',
        title: 'Quiz : Le vocabulaire des sentiments',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel mot est un synonyme soutenu de « colère » ?",
            options: ['Joie', 'Courroux', 'Nostalgie', 'Effroi'],
            correctAnswer: 1,
            explanation: "« Le courroux » est un synonyme soutenu de « la colère », utilisé notamment dans la langue littéraire et classique."
          },
          {
            id: 'q2',
            question: "Quel sentiment exprime une tristesse douce liée au souvenir du passé ?",
            options: ["L'angoisse", 'La jalousie', 'La nostalgie', "L'euphorie"],
            correctAnswer: 2,
            explanation: "La nostalgie est une tristesse mêlée de douceur que l'on ressent en se souvenant du passé ou de ce qui n'existe plus."
          },
          {
            id: 'q3',
            question: "Quelle expression imagée signifie « être très heureux » ?",
            options: ['Broyer du noir', 'Avoir le cafard', 'Être aux anges', 'Avoir la gorge serrée'],
            correctAnswer: 2,
            explanation: "« Être aux anges » signifie être très heureux, dans un état de bonheur intense. « Broyer du noir » et « avoir le cafard » signifient au contraire être déprimé."
          },
          {
            id: 'q4',
            question: "Lequel de ces mots appartient à la famille de la peur, du moins intense au plus intense ?",
            options: ['Terreur, inquiétude, effroi', 'Inquiétude, crainte, terreur', 'Effroi, terreur, peur', 'Peur, terreur, inquiétude'],
            correctAnswer: 1,
            explanation: "La gradation correcte de la moins intense à la plus intense est : inquiétude → crainte → peur → terreur → épouvante → effroi."
          },
          {
            id: 'q5',
            question: "Que signifie « éprouver de la compassion » ?",
            options: ['Ressentir de la jalousie', 'Ressentir de la joie pour quelqu\'un', 'Ressentir de la pitié et de l\'empathie pour quelqu\'un qui souffre', 'Ressentir de la colère'],
            correctAnswer: 2,
            explanation: "La compassion est un sentiment par lequel on est sensible aux souffrances d'autrui et on partage sa peine. C'est proche de l'empathie."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-5e-ch5-e1',
        title: 'Vrai ou Faux : Les sentiments',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La nostalgie est un sentiment lié au passé.",
            isTrue: true,
            explanation: "La nostalgie est bien un sentiment de tristesse douce provoqué par le souvenir d'un passé heureux ou regretté."
          },
          {
            type: 'true-false',
            statement: "« L'allégresse » est un synonyme de « tristesse ».",
            isTrue: false,
            explanation: "L'allégresse est un synonyme de joie intense, de gaieté vive. C'est l'opposé de la tristesse."
          },
          {
            type: 'true-false',
            statement: "On peut nuancer un sentiment avec un adverbe d'intensité.",
            isTrue: true,
            explanation: "Oui, des adverbes comme « légèrement », « profondément », « vaguement » permettent de nuancer l'intensité d'un sentiment."
          },
          {
            type: 'true-false',
            statement: "Le courroux appartient au registre familier.",
            isTrue: false,
            explanation: "« Le courroux » appartient au registre soutenu ou littéraire. Dans le registre courant ou familier, on dirait simplement « la colère » ou « la rage »."
          },
          {
            type: 'true-false',
            statement: "L'empathie consiste à ressentir et comprendre les émotions d'autrui.",
            isTrue: true,
            explanation: "L'empathie est la capacité à se mettre à la place de l'autre, à ressentir et comprendre ses émotions et ses sentiments."
          }
        ]
      }
    ]
  }
];
