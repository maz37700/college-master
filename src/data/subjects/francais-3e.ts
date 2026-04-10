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
,
  {
    id: 'fr-3e-ch2',
    subjectId: 'francais',
    grade: '3e',
    title: 'La poésie engagée (XXe siècle)',
    description: "Étudier la poésie engagée du XXe siècle : caractéristiques, auteurs majeurs, formes poétiques et registres au service d'un combat",
    order: 2,
    lessons: [
      {
        id: 'fr-3e-ch2-l1',
        title: 'La poésie engagée : formes, registres et auteurs du XXe siècle',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Qu\'est-ce que la poésie engagée ?',
            content: "La poésie engagée est une poésie qui prend parti pour une cause politique, sociale ou humaniste. Le poète n'est plus seulement un artiste : il devient un témoin, un résistant ou un militant qui utilise les mots comme des armes.\n\nL'engagement poétique peut porter sur :\n- La résistance à l'oppression (nazisme, colonialisme, dictature).\n- La défense de la liberté, de la justice et de la dignité humaine.\n- La dénonciation de la guerre et de ses horreurs.\n- La lutte contre le racisme et les inégalités sociales."
          },
          {
            type: 'keypoint',
            title: 'Les auteurs majeurs de la poésie engagée au XXe siècle',
            content: "• Paul Éluard (1895-1952) : surréaliste, résistant. Son poème « Liberté » (1942), composé pendant l'Occupation, est l'un des textes les plus célèbres de la Résistance française. Il fut parachuté dans toute l'Europe occupée.\n\n• Louis Aragon (1897-1982) : proche du Parti communiste, auteur du recueil « Le Crève-cœur » (1941) et de « La Rose et le Réséda » (1943), hymne à la Résistance.\n\n• Jacques Prévert (1900-1977) : poète populaire, auteur de « Paroles » (1946). Il dénonce les injustices sociales, la guerre et les institutions avec humour et ironie.\n\n• Aimé Césaire (1913-2008) : poète martiniquais, fondateur du mouvement de la Négritude. Son « Cahier d'un retour au pays natal » (1939) dénonce le colonialisme et revendique la dignité africaine.\n\n• Pablo Neruda (1904-1973) : poète chilien, prix Nobel de littérature. Il défend les opprimés et dénonce le fascisme dans « Espagne au cœur » (1937)."
          },
          {
            type: 'keypoint',
            title: 'Les registres de la poésie engagée',
            content: "La poésie engagée mobilise plusieurs registres pour convaincre et émouvoir :\n\n• Le registre lyrique : le poète exprime ses émotions (douleur, espoir, amour de la liberté) pour toucher le lecteur.\n\n• Le registre épique : le poète célèbre des figures héroïques (résistants, combattants de la liberté) et exalte le courage collectif.\n\n• Le registre pathétique : le poète décrit la souffrance des victimes pour susciter la pitié et l'indignation du lecteur.\n\n• Le registre satirique / ironique : le poète ridiculise ou dénonce les oppresseurs avec ironie et humour (Prévert).\n\n• Le registre polémique : le poète attaque violemment et frontalement ses adversaires (Aragon contre le nazisme)."
          },
          {
            type: 'keypoint',
            title: 'Les procédés stylistiques au service de l\'engagement',
            content: "Les poètes engagés utilisent des procédés rhétoriques puissants :\n\n• L'anaphore : répétition d'un mot ou groupe de mots en début de vers, pour créer un effet incantatoire et insistant. Exemple : dans « Liberté » d'Éluard, chaque strophe se termine par « J'écris ton nom ».\n\n• L'apostrophe : le poète s'adresse directement à une entité abstraite (la Liberté, la Paix, la France) pour personnifier l'idéal défendu.\n\n• La métaphore filée : une image développée sur plusieurs vers pour frapper les esprits.\n\n• L'accumulation et l'énumération : pour montrer l'étendue d'une injustice ou d'une souffrance.\n\n• Le symbole : des éléments concrets qui représentent des valeurs abstraites (la rose = la beauté / la fragilité ; les barbelés = la prison / la guerre)."
          },
          {
            type: 'example',
            title: 'Analyse : « Liberté » de Paul Éluard (extrait)',
            content: "Sur mes cahiers d'écolier\nSur mon pupitre et les arbres\nSur le sable sur la neige\nJ'écris ton nom\n\n[...]\n\nEt par le pouvoir d'un mot\nJe recommence ma vie\nJe suis né pour te connaître\nPour te nommer\nLibertés\n\n— Paul Éluard, « Liberté », Poésie et Vérité, 1942.\n\nAnalyse :\n- Structure : 21 strophes de 4 vers + un vers final. Le nom « Liberté » n'apparaît qu'à la fin, ce qui crée un puissant effet de chute.\n- Anaphore : « J'écris ton nom » répété à la fin de chaque strophe → rythme incantatoire, comme une prière ou un acte de résistance.\n- Apostrophe : le poète s'adresse directement à la Liberté (personnifiée), la rendant tangible et précieuse.\n- Registre lyrique et épique : élan émotionnel et universel, le poème dépasse la France pour s'adresser à tous les peuples opprimés.\n- Contexte : écrit pendant l'Occupation nazie, diffusé clandestinement en France et parachuté dans les pays occupés par la RAF."
          },
          {
            type: 'warning',
            title: 'Points essentiels pour le Brevet',
            content: "- Identifier le contexte historique d'un poème engagé (Résistance, colonialisme, guerre froide...) est indispensable pour comprendre le sens du texte.\n- Mémoriser au moins 3 auteurs engagés du XXe siècle avec leurs œuvres et causes défendues.\n- Savoir distinguer les registres (lyrique, épique, pathétique, satirique) et les illustrer par des citations.\n- L'anaphore est la figure de style la plus caractéristique de la poésie engagée : la repérer et expliquer son effet.\n- Dans une rédaction sur la poésie engagée, toujours lier forme et fond : les choix stylistiques du poète servent son engagement."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-3e-ch2-q1',
        title: 'Quiz : La poésie engagée',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel poète a écrit « Liberté », diffusé clandestinement pendant l'Occupation nazie ?",
            options: ['Louis Aragon', 'Jacques Prévert', 'Paul Éluard', 'Aimé Césaire'],
            correctAnswer: 2,
            explanation: "« Liberté » est un poème de Paul Éluard, publié en 1942 dans le recueil « Poésie et Vérité ». Diffusé clandestinement en France et parachuté dans les pays occupés, il est devenu l'un des symboles de la Résistance française."
          },
          {
            id: 'q2',
            question: "Quel est le mouvement littéraire fondé par Aimé Césaire pour revendiquer la dignité et l'identité africaine ?",
            options: ['Le surréalisme', 'La Négritude', 'L\'existentialisme', 'Le romantisme'],
            correctAnswer: 1,
            explanation: "Aimé Césaire est le cofondateur du mouvement de la Négritude, qui revendique la dignité et la richesse des cultures africaines face au colonialisme européen. Son « Cahier d'un retour au pays natal » (1939) est le manifeste de ce mouvement."
          },
          {
            id: 'q3',
            question: "Quelle figure de style consiste à répéter un mot ou un groupe de mots en début de vers pour créer un effet insistant ?",
            options: ['La métaphore', 'L\'hyperbole', 'L\'anaphore', 'La personnification'],
            correctAnswer: 2,
            explanation: "L'anaphore est la répétition d'un mot ou d'un groupe de mots en début de vers ou de phrase. Dans la poésie engagée, elle crée un rythme incantatoire et renforce l'insistance sur un message (ex : « J'écris ton nom » chez Éluard)."
          },
          {
            id: 'q4',
            question: "Quel registre est utilisé quand le poète décrit la souffrance des victimes pour susciter la pitié du lecteur ?",
            options: ['Le registre épique', 'Le registre satirique', 'Le registre lyrique', 'Le registre pathétique'],
            correctAnswer: 3,
            explanation: "Le registre pathétique vise à émouvoir le lecteur en décrivant la souffrance, la douleur ou le malheur des victimes, afin de susciter sa pitié et son indignation."
          },
          {
            id: 'q5',
            question: "Jacques Prévert est connu pour utiliser quel procédé pour dénoncer les injustices sociales ?",
            options: ['La tragédie et le registre épique', 'L\'ironie et l\'humour', 'Le vocabulaire technique et scientifique', 'Les alexandrins et la versification classique'],
            correctAnswer: 1,
            explanation: "Jacques Prévert se distingue par son usage de l'ironie, du registre satirique et d'un humour populaire pour dénoncer les injustices sociales, la guerre et les institutions. Son recueil « Paroles » (1946) en est l'exemple le plus célèbre."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-3e-ch2-e1',
        title: 'Vrai ou Faux : La poésie engagée',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le poème « Liberté » de Paul Éluard cite le mot « Liberté » dès la première strophe.",
            isTrue: false,
            explanation: "Le mot « Liberté » n'apparaît qu'à la toute fin du poème, créant un puissant effet de chute. Pendant 21 strophes, Éluard écrit « J'écris ton nom » sans jamais nommer la destinataire, ce qui renforce l'attente et l'impact final."
          },
          {
            type: 'true-false',
            statement: "La poésie engagée peut utiliser le registre satirique pour dénoncer les oppresseurs avec humour et ironie.",
            isTrue: true,
            explanation: "Oui, le registre satirique est l'un des outils de la poésie engagée. Jacques Prévert, notamment, utilise l'ironie et l'humour pour ridiculiser les injustices et les institutions, rendant sa poésie accessible et percutante."
          },
          {
            type: 'true-false',
            statement: "Aimé Césaire est un poète français métropolitain engagé contre le nazisme.",
            isTrue: false,
            explanation: "Aimé Césaire est un poète martiniquais (né en Martinique, département français d'outre-mer). Son engagement principal porte sur la lutte contre le colonialisme et la revendication de la dignité africaine, à travers le mouvement de la Négritude."
          },
          {
            type: 'true-false',
            statement: "L'anaphore est la figure de style la plus caractéristique de la poésie engagée, car elle crée un rythme insistant et incantatoire.",
            isTrue: true,
            explanation: "L'anaphore, par la répétition d'un même élément en tête de vers, crée un rythme martelé qui renforce la conviction du poète et grave le message dans l'esprit du lecteur. C'est pourquoi elle est très fréquente dans la poésie de combat."
          },
          {
            type: 'true-false',
            statement: "Louis Aragon écrit « La Rose et le Réséda » (1943) pour opposer résistants et collaborateurs, appelant à l'union nationale.",
            isTrue: true,
            explanation: "Dans « La Rose et le Réséda », Aragon évoque deux soldats — l'un croyant, l'autre non-croyant — tous deux morts pour la France. La rose et le réséda symbolisent leurs différences, mais la mort pour la patrie les unit dans un même hommage."
          }
        ]
      }
    ]
  },
  {
    id: 'fr-3e-ch3',
    subjectId: 'francais',
    grade: '3e',
    title: 'Le subjonctif : formation et emplois',
    description: "Maîtriser la formation et les principaux emplois du subjonctif présent et passé pour les utiliser correctement à l'écrit",
    order: 3,
    lessons: [
      {
        id: 'fr-3e-ch3-l1',
        title: 'Le subjonctif : formation, emplois et pièges à éviter',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Qu\'est-ce que le subjonctif ?',
            content: "Le subjonctif est un mode verbal qui exprime une action envisagée de façon subjective : le doute, le souhait, la possibilité, la crainte, la nécessité ou la volonté. Il s'oppose à l'indicatif, qui présente les faits comme réels et certains.\n\nLe subjonctif est presque toujours introduit par la conjonction « que » dans une proposition subordonnée.\n\nExemple :\n- Indicatif (fait réel) : « Il viendra demain. »\n- Subjonctif (souhait) : « Je veux qu'il vienne demain. »"
          },
          {
            type: 'keypoint',
            title: 'Formation du subjonctif présent',
            content: "Pour les verbes réguliers, le subjonctif présent se forme à partir du radical de la 3e personne du pluriel de l'indicatif présent, auquel on ajoute les terminaisons : -e, -es, -e, -ions, -iez, -ent.\n\nExemple avec « parler » (ils parlent → parl-) :\n- que je parle\n- que tu parles\n- qu'il / elle parle\n- que nous parlions\n- que vous parliez\n- qu'ils / elles parlent\n\nAttention aux verbes irréguliers :\n- être : que je sois, que tu sois, qu'il soit, que nous soyons, que vous soyez, qu'ils soient\n- avoir : que j'aie, que tu aies, qu'il ait, que nous ayons, que vous ayez, qu'ils aient\n- aller : que j'aille, que tu ailles, qu'il aille, que nous allions, que vous alliez, qu'ils aillent\n- faire : que je fasse, que tu fasses, qu'il fasse, que nous fassions, que vous fassiez, qu'ils fassent\n- pouvoir : que je puisse, que tu puisses, qu'il puisse, que nous puissions, que vous puissiez, qu'ils puissent\n- vouloir : que je veuille, que tu veuilles, qu'il veuille, que nous voulions, que vous vouliez, qu'ils veuillent\n- savoir : que je sache, que tu saches, qu'il sache, que nous sachions, que vous sachiez, qu'ils sachent"
          },
          {
            type: 'keypoint',
            title: 'Les principaux emplois du subjonctif',
            content: "Le subjonctif s'emploie dans les propositions subordonnées introduites par « que » après :\n\n1. Les verbes de volonté et de souhait :\nvouloir que, désirer que, souhaiter que, exiger que, préférer que, demander que\n→ « Je veux que tu finisses tes devoirs. »\n\n2. Les verbes de sentiment et d'émotion :\naimer que, regretter que, craindre que, avoir peur que, être heureux/triste/fier que, s'étonner que\n→ « Je regrette qu'il ne soit pas là. »\n\n3. Les verbes de doute et de possibilité :\ndouter que, ne pas croire que, ne pas penser que, il est possible que, il se peut que\n→ « Il est possible qu'elle vienne. »\n\n4. Les expressions impersonnelles :\nil faut que, il est nécessaire que, il vaut mieux que, il est important que, il est rare que\n→ « Il faut que vous appreniez vos leçons. »\n\n5. Certaines conjonctions de subordination :\nbien que, quoique, pour que, afin que, avant que, à moins que, pourvu que, jusqu'à ce que\n→ « Je partirai avant qu'il arrive. »"
          },
          {
            type: 'definition',
            title: 'Le subjonctif passé',
            content: "Le subjonctif passé exprime une action achevée avant celle du verbe principal. Il se forme avec l'auxiliaire être ou avoir au subjonctif présent + le participe passé du verbe.\n\nFormation :\n- avec avoir : que j'aie parlé, que tu aies mangé, qu'il ait fini...\n- avec être : que je sois parti(e), que tu sois arrivé(e), qu'il soit venu...\n\nExemples :\n- « Je suis contente que tu aies réussi ton examen. » (l'examen est déjà terminé)\n- « Bien qu'elle soit partie tôt, elle est arrivée en retard. »"
          },
          {
            type: 'example',
            title: 'Exemples récapitulatifs en contexte',
            content: "• Volonté : « Le professeur exige que nous rendions notre copie avant la fin de l'heure. »\n• Sentiment : « Nos parents sont fiers que nous ayons obtenu de bons résultats. » (subjonctif passé)\n• Doute : « Je ne suis pas sûr qu'il ait compris la leçon. » (subjonctif passé)\n• Expression impersonnelle : « Il est indispensable que vous sachiez conjuguer le subjonctif pour le Brevet. »\n• Conjonction : « Reste ici jusqu'à ce que je revienne. »\n• Conjonction d'opposition : « Bien qu'il fasse froid, les enfants jouent dehors. »"
          },
          {
            type: 'warning',
            title: 'Pièges et erreurs fréquents',
            content: "- Ne pas confondre le subjonctif et l'indicatif après « penser que » et « croire que » :\n  → Affirmation : « Je crois qu'il viendra. » (indicatif — fait probable)\n  → Doute ou négation : « Je ne crois pas qu'il vienne. » (subjonctif — incertitude)\n\n- Ne pas oublier le subjonctif après « bien que » et « quoique » (erreur très fréquente) :\n  → FAUX : « Bien qu'il est fatigué... »\n  → JUSTE : « Bien qu'il soit fatigué... »\n\n- Le subjonctif passé s'emploie quand l'action de la subordonnée est antérieure à celle de la principale :\n  → « Je suis surpris qu'il soit parti si tôt. » (il est déjà parti)\n\n- Les terminaisons -e, -es, -e sont identiques pour tous les groupes au subjonctif : ne pas les confondre avec le présent de l'indicatif."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-3e-ch3-q1',
        title: 'Quiz : Le subjonctif',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la conjugaison correcte du verbe « être » au subjonctif présent, à la 1re personne du singulier ?",
            options: ['que je suis', 'que je soie', 'que je sois', 'que j\'étais'],
            correctAnswer: 2,
            explanation: "Le verbe « être » est irrégulier au subjonctif. Sa conjugaison est : que je sois, que tu sois, qu'il soit, que nous soyons, que vous soyez, qu'ils soient."
          },
          {
            id: 'q2',
            question: "Dans quelle phrase le subjonctif est-il correctement employé ?",
            options: [
              "Je pense qu'il vienne demain.",
              "Il faut que tu finisses tes devoirs.",
              "Je sais qu'elle soit là.",
              "Il est certain qu'ils aient raison."
            ],
            correctAnswer: 1,
            explanation: "Le subjonctif s'emploie obligatoirement après « il faut que ». Les autres phrases sont incorrectes : après « penser que » (affirmatif), « savoir que » et « il est certain que », on utilise l'indicatif car on exprime une certitude."
          },
          {
            id: 'q3',
            question: "Quelle conjonction impose obligatoirement le subjonctif dans la proposition subordonnée ?",
            options: ['parce que', 'depuis que', 'bien que', 'pendant que'],
            correctAnswer: 2,
            explanation: "« Bien que » est une conjonction de concession qui impose le subjonctif : « Bien qu'il soit fatigué, il continue à travailler. » Les autres conjonctions (parce que, depuis que, pendant que) se construisent avec l'indicatif."
          },
          {
            id: 'q4',
            question: "Comment se forme le subjonctif passé du verbe « partir » à la 1re personne du singulier ?",
            options: ['que je partisse', 'que je sois parti(e)', 'que j\'aie parti', 'que je partais'],
            correctAnswer: 1,
            explanation: "Le subjonctif passé se forme avec l'auxiliaire (être ou avoir) au subjonctif présent + le participe passé. « Partir » se conjugue avec « être » : que je sois parti(e). On n'utilise pas « avoir » avec les verbes de déplacement comme partir."
          },
          {
            id: 'q5',
            question: "Dans quelle phrase le subjonctif est-il INCORRECTEMENT utilisé ?",
            options: [
              "Je veux que tu viennes ce soir.",
              "Bien qu'il soit tard, il travaille encore.",
              "Je ne crois pas qu'elle ait menti.",
              "Je suis certain qu'il vienne demain."
            ],
            correctAnswer: 3,
            explanation: "Après « être certain que » (expression de certitude à l'affirmative), on utilise l'indicatif, pas le subjonctif. La phrase correcte est : « Je suis certain qu'il viendra demain. » Les trois autres phrases emploient correctement le subjonctif."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-3e-ch3-e1',
        title: 'Vrai ou Faux : Le subjonctif',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La conjonction « bien que » est toujours suivie du subjonctif.",
            isTrue: true,
            explanation: "Oui, « bien que » (et son synonyme « quoique ») exprime une concession et impose toujours le subjonctif dans la proposition subordonnée. Exemple : « Bien qu'il fasse froid, nous sortons. »"
          },
          {
            type: 'true-false',
            statement: "Après « je suis sûr que » (à la forme affirmative), on emploie le subjonctif.",
            isTrue: false,
            explanation: "Après « je suis sûr que », « je sais que », « il est certain que » (expressions de certitude à la forme affirmative), on emploie l'indicatif, pas le subjonctif. Ex : « Je suis sûr qu'il viendra. » Le subjonctif s'emploie si la certitude est niée : « Je ne suis pas sûr qu'il vienne. »"
          },
          {
            type: 'true-false',
            statement: "Le subjonctif passé de « finir » à la 1re personne du singulier est « que j'aie fini ».",
            isTrue: true,
            explanation: "Le subjonctif passé se forme avec l'auxiliaire avoir ou être au subjonctif présent + participe passé. « Finir » utilise l'auxiliaire « avoir » : que j'aie fini, que tu aies fini, qu'il ait fini..."
          },
          {
            type: 'true-false',
            statement: "Le verbe « avoir » est régulier au subjonctif présent.",
            isTrue: false,
            explanation: "Le verbe « avoir » est irrégulier au subjonctif présent. Sa conjugaison est : que j'aie, que tu aies, qu'il ait, que nous ayons, que vous ayez, qu'ils aient — et non « *que j'ave » ou « *que j'avoir »."
          }
        ]
      }
    ]
  },
  {
    id: 'fr-3e-ch4',
    subjectId: 'francais',
    grade: '3e',
    title: 'La rédaction au Brevet',
    description: "Maîtriser les exigences et la méthodologie de la rédaction au diplôme national du Brevet : plan, introduction, développement et conclusion",
    order: 4,
    lessons: [
      {
        id: 'fr-3e-ch4-l1',
        title: 'Réussir la rédaction au Brevet : méthode et critères d\'évaluation',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'La rédaction au Brevet : présentation générale',
            content: "L'épreuve de rédaction au Diplôme National du Brevet (DNB) évalue la capacité du candidat à rédiger un texte long, cohérent et bien écrit. Elle compte pour 40 points dans l'épreuve de français.\n\nDeux types de sujets sont proposés au choix :\n1. La rédaction narrative : rédiger un récit (suite de texte, insertion d'un épisode, texte à contraintes narratives).\n2. La rédaction argumentative : défendre un point de vue, rédiger un texte argumentatif structuré en lien avec la thématique du groupement de textes.\n\nVolume attendu : environ 300 à 400 mots minimum (il est conseillé de viser 450-500 mots pour les meilleurs résultats)."
          },
          {
            type: 'keypoint',
            title: 'Les critères d\'évaluation officiels',
            content: "La copie est évaluée selon 4 grands critères :\n\n1. Respect de la consigne (5 pts) : le sujet est traité dans sa totalité, le type de texte demandé est respecté (narratif ou argumentatif), la longueur est suffisante.\n\n2. Qualité et richesse du contenu (15 pts) : les idées sont pertinentes, développées et illustrées. Le texte est organisé (introduction, développement en paragraphes, conclusion). Pour le narratif : cohérence du récit, richesse descriptive et dialogues. Pour l'argumentatif : thèse claire, arguments développés avec exemples, connecteurs logiques.\n\n3. Qualité de la langue — grammaire et syntaxe (10 pts) : les phrases sont correctement construites, les temps verbaux sont cohérents, la ponctuation est maîtrisée.\n\n4. Qualité de l'orthographe (10 pts) : orthographe lexicale et grammaticale, accords (sujet-verbe, adjectif-nom, participe passé)."
          },
          {
            type: 'keypoint',
            title: 'Méthode : construire un plan efficace',
            content: "Avant d'écrire, consacrez 5 à 10 minutes au brouillon pour organiser vos idées.\n\nPour une rédaction argumentative :\n\nIntroduction (1 paragraphe) :\n- Accroche : citation, question rhétorique, fait frappant, définition.\n- Présentation du sujet et de la problématique.\n- Annonce du plan.\n\nDéveloppement (2 ou 3 paragraphes) :\n- 1 idée principale par paragraphe.\n- Structure : Argument → Explication → Exemple concret.\n- Connecteurs logiques entre les paragraphes et à l'intérieur.\n\nConclusion (1 paragraphe) :\n- Bilan des arguments développés.\n- Réponse claire à la problématique posée.\n- Ouverture possible (question sur un aspect non traité, élargissement).\n\nPour une rédaction narrative :\n- Schéma narratif : situation initiale → élément perturbateur → péripéties → élément de résolution → situation finale.\n- Respect du point de vue narratif (focalisation) demandé par le sujet.\n- Utiliser l'imparfait (description, état) et le passé simple (actions) au bon escient."
          },
          {
            type: 'keypoint',
            title: 'Les outils linguistiques indispensables',
            content: "Pour enrichir et valoriser votre rédaction :\n\n• Vocabulaire varié : éviter les répétitions en utilisant des synonymes. Ex : « intéressant » → « passionnant, stimulant, captivant, enrichissant ».\n\n• Figures de style : métaphore, comparaison, personnification, anaphore — elles enrichissent le style.\n\n• Substituts nominaux : remplacer la répétition d'un nom par un pronom, un synonyme ou une périphrase. Ex : « le héros » → « il », « ce personnage courageux », « le protagoniste ».\n\n• Connecteurs logiques variés : ne pas utiliser que « mais » et « et » — varier avec « cependant, toutefois, en outre, de surcroît, par conséquent, c'est pourquoi ».\n\n• Temps verbaux cohérents : dans un récit au passé, l'imparfait décrit et le passé simple raconte les actions principales. Ne pas mélanger passé composé et passé simple dans le même récit."
          },
          {
            type: 'example',
            title: 'Exemple d\'introduction argumentative réussie',
            content: "Sujet : « Les réseaux sociaux sont-ils bénéfiques pour les adolescents ? Développez votre point de vue en vous appuyant sur des arguments et des exemples précis. »\n\nIntroduction modèle :\n« En 2024, plus de 90 % des adolescents français utilisent au moins un réseau social quotidiennement. Ces plateformes numériques ont profondément transformé les modes de communication et de sociabilité de la jeune génération. Mais sont-elles véritablement bénéfiques pour leur développement ? Si les réseaux sociaux offrent de réels avantages en matière de communication et d'accès à la culture, ils présentent également des risques non négligeables pour la santé mentale et la vie privée des jeunes utilisateurs. »\n\nAnalyse :\n- Accroche : statistique frappante.\n- Présentation du contexte et du sujet.\n- Problématique clairement posée (question rhétorique).\n- Annonce implicite du plan (avantages → risques).\n- Longueur : environ 80 mots, soit 1/5 de l'introduction idéale."
          },
          {
            type: 'warning',
            title: 'Les erreurs les plus pénalisées au Brevet',
            content: "- Hors-sujet ou consigne non respectée : rédiger un récit quand un texte argumentatif est demandé (ou inversement).\n- Copie trop courte : moins de 250 mots est très fortement pénalisé.\n- Absence de plan : paragraphes non séparés, idées mélangées sans organisation.\n- Oubli de la ponctuation : les virgules, points, points-virgules et guillemets sont évalués.\n- Pas de relecture : les fautes d'accord (sujet/verbe, participe passé) et les oublis de majuscules sont lourdement sanctionnés.\n- Style pauvre : un vocabulaire limité et des phrases trop courtes réduisent la note de contenu.\n- Utiliser « je pense que » sans développer : chaque opinion doit être étayée par un argument et un exemple."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-3e-ch4-q1',
        title: 'Quiz : La rédaction au Brevet',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Combien de points vaut l'épreuve de rédaction dans l'épreuve de français au Brevet ?",
            options: ['20 points', '25 points', '40 points', '50 points'],
            correctAnswer: 2,
            explanation: "La rédaction au Brevet vaut 40 points dans l'épreuve de français. C'est la partie la plus importante de l'épreuve, ce qui justifie de lui consacrer un temps suffisant (environ 1 heure sur les 3 heures de l'épreuve)."
          },
          {
            id: 'q2',
            question: "Dans une rédaction argumentative au Brevet, quelle est la structure attendue d'un paragraphe de développement ?",
            options: [
              "Introduction → conclusion → exemples",
              "Argument → explication → exemple concret",
              "Exemple → contre-exemple → opinion personnelle",
              "Citation → paraphrase → résumé"
            ],
            correctAnswer: 1,
            explanation: "Chaque paragraphe de développement doit suivre la structure : Argument (l'idée principale) → Explication (développement de l'argument) → Exemple concret (preuve ou illustration). Cette structure garantit la clarté et la cohérence du propos."
          },
          {
            id: 'q3',
            question: "Dans un récit au passé, quel temps verbal s'utilise pour décrire un état ou un décor (et non pour raconter une action) ?",
            options: ['Le passé composé', 'Le passé simple', 'L\'imparfait', 'Le plus-que-parfait'],
            correctAnswer: 2,
            explanation: "L'imparfait s'emploie pour les descriptions (décor, portraits, états), les actions habituelles ou répétées dans le passé. Le passé simple, lui, est réservé aux actions ponctuelles et successives qui font avancer le récit."
          },
          {
            id: 'q4',
            question: "Quel est le volume de mots minimum conseillé pour une rédaction au Brevet ?",
            options: ['100 à 150 mots', '200 à 250 mots', '300 à 400 mots', '600 à 800 mots'],
            correctAnswer: 2,
            explanation: "Il est conseillé d'écrire au minimum 300 à 400 mots pour une rédaction au Brevet. Les correcteurs pénalisent fortement les copies trop courtes, car elles ne permettent pas de développer les idées et les arguments suffisamment."
          },
          {
            id: 'q5',
            question: "Quelle est la fonction d'une accroche dans l'introduction d'une rédaction argumentative ?",
            options: [
              "Annoncer le plan détaillé de la rédaction",
              "Conclure le sujet en résumant les arguments",
              "Attirer l'attention du lecteur et introduire le sujet de façon originale",
              "Donner la définition de tous les mots du sujet"
            ],
            correctAnswer: 2,
            explanation: "L'accroche a pour rôle d'attirer l'attention du lecteur dès le début et d'introduire le sujet de manière originale. Elle peut prendre la forme d'une citation, d'une question rhétorique, d'un fait frappant ou d'une statistique surprenante."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-3e-ch4-e1',
        title: 'Vrai ou Faux : La rédaction au Brevet',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Une rédaction narrative au Brevet doit respecter le schéma narratif : situation initiale, élément perturbateur, péripéties, résolution, situation finale.",
            isTrue: true,
            explanation: "Le schéma narratif est la structure de base de tout récit. Le respecter garantit la cohérence et la progression du récit, deux critères évalués dans la note de contenu au Brevet."
          },
          {
            type: 'true-false',
            statement: "Dans une rédaction au Brevet, il est conseillé de n'utiliser que « mais » et « et » comme connecteurs logiques pour aller à l'essentiel.",
            isTrue: false,
            explanation: "Au contraire, il faut varier les connecteurs logiques pour montrer la richesse de son expression. Utiliser uniquement « mais » et « et » appauvrit le style et nuit à la note de langue. Il faut employer : cependant, toutefois, en outre, par conséquent, c'est pourquoi, de surcroît..."
          },
          {
            type: 'true-false',
            statement: "L'orthographe représente une part importante de la note de rédaction au Brevet.",
            isTrue: true,
            explanation: "L'orthographe est évaluée sur 10 points dans la rédaction au Brevet. Les fautes d'accord (sujet/verbe, participe passé, adjectif/nom) et les erreurs lexicales sont pénalisées. Une relecture attentive est indispensable."
          },
          {
            type: 'true-false',
            statement: "La conclusion d'une rédaction argumentative doit introduire de nouveaux arguments non développés dans le corps du texte.",
            isTrue: false,
            explanation: "La conclusion ne doit pas introduire de nouveaux arguments. Son rôle est de faire le bilan des idées développées, de répondre clairement à la problématique, et éventuellement de proposer une ouverture. Introduire de nouveaux éléments en conclusion déstabilise le lecteur."
          },
          {
            type: 'true-false',
            statement: "Pour la rédaction argumentative, on peut choisir de défendre une thèse ou son contraire, du moment que les arguments sont bien développés.",
            isTrue: true,
            explanation: "Au Brevet, le candidat est libre de défendre la position de son choix (pour ou contre). Ce qui est évalué, c'est la qualité de l'argumentation : clarté de la thèse, pertinence des arguments, richesse des exemples et maîtrise de la langue."
          }
        ]
      }
    ]
  }
];
