import type { Chapter } from '../../types';

export const francais3e: Chapter[] = [
  {
    id: 'fr-3e-ch1',
    subjectId: 'francais',
    grade: '3e',
    title: "L'argumentation",
    description: "Comprendre et construire un texte argumentatif : thèse, arguments, exemples et connecteurs logiques",
    order: 1,
    lessons: [
      {
        id: 'fr-3e-ch1-l1',
        title: "L'argumentation : thèse, arguments et connecteurs logiques",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Le texte argumentatif",
            content: "Un texte argumentatif a pour but de convaincre ou de persuader le lecteur d'adopter un point de vue. Il présente une thèse (l'opinion défendue), des arguments (les raisons) et des exemples (les preuves qui illustrent les arguments)."
          },
          {
            type: 'keypoint',
            title: "La thèse",
            content: "La thèse est la position, l'opinion ou l'idée principale que l'auteur défend.\n\nExemple : « La lecture est essentielle au développement de l'intelligence. »\n\nLa thèse peut être :\n- Explicite : clairement énoncée dans le texte.\n- Implicite : suggérée sans être directement formulée.\n\nDans un plan dialectique (thèse / antithèse / synthèse), on présente d'abord une thèse, puis une thèse adverse (antithèse), avant de dépasser les deux dans une synthèse."
          },
          {
            type: 'keypoint',
            title: "L'argument et l'exemple",
            content: "Un argument est une raison logique qui soutient la thèse. Il répond à la question « Pourquoi ? »\n\nUn exemple illustre l'argument de façon concrète. Il répond à la question « Par exemple ? »\n\nStructure attendue :\nThèse → Argument → Exemple\n\nExemple développé :\nThèse : « La lecture développe l'intelligence. »\nArgument : « Elle enrichit le vocabulaire et la capacité de raisonnement. »\nExemple : « Selon une étude de l'université d'Édimbourg, les enfants qui lisent régulièrement obtiennent de meilleurs résultats scolaires. »"
          },
          {
            type: 'keypoint',
            title: "Les connecteurs logiques",
            content: "Les connecteurs logiques organisent le discours et guident le lecteur. Ils expriment :\n\n• L'addition : de plus, en outre, par ailleurs, également, et\n• La cause : car, parce que, en effet, puisque, étant donné que\n• La conséquence : donc, ainsi, c'est pourquoi, par conséquent, de ce fait\n• L'opposition / la concession : mais, cependant, or, néanmoins, toutefois, certes… mais, bien que (+ subjonctif)\n• L'illustration : par exemple, ainsi, notamment, c'est le cas de\n• La conclusion : en conclusion, en définitive, pour conclure, finalement"
          },
          {
            type: 'example',
            title: "Exemple de paragraphe argumentatif structuré",
            content: "Thèse : Le sport est bénéfique pour la santé mentale.\n\n« Premièrement, la pratique sportive réduit considérablement le stress et l'anxiété. En effet, l'activité physique libère des endorphines, des hormones du bien-être qui agissent directement sur l'humeur. Par exemple, une étude de l'Organisation mondiale de la santé (OMS) montre que 30 minutes d'exercice par jour diminuent de 30 % le risque de dépression. Ainsi, le sport constitue un véritable remède naturel contre les troubles psychologiques. »\n\nDans ce paragraphe :\n- Connecteur d'addition : « Premièrement »\n- Connecteur de cause : « En effet »\n- Connecteur d'illustration : « Par exemple »\n- Connecteur de conséquence : « Ainsi »"
          },
          {
            type: 'definition',
            title: "Convaincre vs persuader",
            content: "Convaincre : s'adresser à la raison du lecteur par des arguments logiques et des preuves vérifiables.\n\nPersuader : s'adresser aux émotions et aux sentiments du lecteur (registre pathétique, anecdotes touchantes...).\n\nLes textes argumentatifs mêlent souvent les deux stratégies."
          },
          {
            type: 'warning',
            title: "Erreurs à éviter",
            content: "- Confondre argument et exemple : l'argument explique POURQUOI ; l'exemple montre COMMENT ou donne une preuve concrète.\n- Enchaîner des arguments sans connecteurs : le texte devient décousu et difficile à suivre.\n- Oublier de réfuter la thèse adverse dans un plan dialectique.\n- Utiliser trop de « je pense que » ou « à mon avis » sans les étayer par des arguments solides."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-3e-ch1-q1',
        title: "Quiz : L'argumentation",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans un texte argumentatif, qu'est-ce que la thèse ?",
            options: [
              "Une preuve concrète tirée de la réalité",
              "L'opinion ou le point de vue défendu par l'auteur",
              "Un connecteur logique qui relie deux idées",
              "Un résumé du texte"
            ],
            correctAnswer: 1,
            explanation: "La thèse est l'opinion principale que l'auteur cherche à défendre et à faire partager au lecteur. C'est le point de départ de toute argumentation."
          },
          {
            id: 'q2',
            question: "Quel connecteur logique exprime une conséquence ?",
            options: ['Certes', 'Par exemple', 'Par conséquent', 'Bien que'],
            correctAnswer: 2,
            explanation: "« Par conséquent » introduit une conséquence logique. Les connecteurs de conséquence répondent à la question « Qu'est-ce que cela entraîne ? » : donc, ainsi, c'est pourquoi, de ce fait..."
          },
          {
            id: 'q3',
            question: "Dans la phrase « La lecture est utile. En effet, elle enrichit le vocabulaire. », quel est le rôle de « en effet » ?",
            options: [
              "Il exprime une opposition",
              "Il introduit une cause ou une justification",
              "Il exprime une conséquence",
              "Il introduit un exemple"
            ],
            correctAnswer: 1,
            explanation: "« En effet » introduit ici la raison, la justification de la thèse énoncée. C'est un connecteur de cause ou d'explication."
          },
          {
            id: 'q4',
            question: "Quelle est la différence entre convaincre et persuader ?",
            options: [
              "Il n'y a aucune différence, les deux termes sont synonymes",
              "Convaincre s'adresse à la raison ; persuader s'adresse aux émotions",
              "Persuader s'adresse à la raison ; convaincre s'adresse aux émotions",
              "Convaincre concerne les textes écrits ; persuader concerne les discours oraux"
            ],
            correctAnswer: 1,
            explanation: "Convaincre utilise des arguments logiques pour s'adresser à la raison du lecteur. Persuader cherche à toucher ses émotions et sentiments pour l'influencer."
          },
          {
            id: 'q5',
            question: "Dans un plan dialectique, dans quel ordre les parties se succèdent-elles ?",
            options: [
              "Synthèse → Thèse → Antithèse",
              "Antithèse → Thèse → Synthèse",
              "Thèse → Antithèse → Synthèse",
              "Thèse → Synthèse → Antithèse"
            ],
            correctAnswer: 2,
            explanation: "Le plan dialectique suit l'ordre : Thèse (position défendue) → Antithèse (position adverse) → Synthèse (dépassement des deux positions). C'est le plan le plus courant au collège et au lycée."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-3e-ch1-e1',
        title: "Vrai ou Faux : L'argumentation",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Un argument doit toujours être accompagné d'un exemple pour être efficace.",
            isTrue: true,
            explanation: "L'exemple apporte la preuve concrète de l'argument. Sans exemple, un argument reste abstrait et moins convaincant. Le schéma idéal est : thèse → argument → exemple."
          },
          {
            type: 'true-false',
            statement: "Le connecteur « cependant » exprime une conséquence.",
            isTrue: false,
            explanation: "« Cependant » exprime une opposition ou une concession, pas une conséquence. Les connecteurs de conséquence sont : donc, ainsi, par conséquent, c'est pourquoi, de ce fait."
          },
          {
            type: 'true-false',
            statement: "Dans un texte argumentatif, la thèse est toujours explicitement formulée.",
            isTrue: false,
            explanation: "La thèse peut être implicite, c'est-à-dire suggérée sans être directement énoncée. Le lecteur doit alors la déduire à partir des arguments et de la tonalité du texte."
          },
          {
            type: 'true-false',
            statement: "Persuader consiste à s'adresser aux émotions du lecteur plutôt qu'à sa raison.",
            isTrue: true,
            explanation: "La persuasion joue sur les émotions, les sentiments et l'affectivité du lecteur (registre pathétique, anecdotes émouvantes...). Convaincre, en revanche, s'appuie sur des arguments rationnels."
          }
        ]
      }
    ]
  }
];
