import type { Chapter } from '../../types';

export const histoireGeo5e: Chapter[] = [
  {
    id: 'hg-5e-ch1',
    subjectId: 'histoire-geo',
    grade: '5e',
    title: 'Chrétientés et islam (VIe-XIIIe s.)',
    description: 'Les empires byzantin et carolingien, et le monde musulman',
    order: 1,
    lessons: [
      {
        id: 'hg-5e-ch1-l1',
        title: 'L\'empire byzantin et l\'empire carolingien',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Après la chute de l'Empire romain d'Occident en 476, deux grands empires chrétiens dominent l'Europe : l'Empire byzantin à l'est et l'Empire carolingien à l'ouest."
          },
          {
            type: 'keypoint',
            title: 'L\'Empire byzantin',
            content: "- Capitale : Constantinople\n- Religion : christianisme orthodoxe\n- Empereur célèbre : Justinien (527-565)\n- Dure jusqu'en 1453\n- Héritage romain et culture grecque"
          },
          {
            type: 'keypoint',
            title: 'L\'Empire carolingien',
            content: "- Fondé par Charlemagne, couronné empereur en 800\n- Capitale : Aix-la-Chapelle\n- Religion : christianisme catholique\n- Partage en 843 (traité de Verdun)\n- Renouveau culturel : la renaissance carolingienne"
          },
          {
            type: 'definition',
            title: 'Le traité de Verdun (843)',
            content: "Le traité de Verdun partage l'Empire carolingien entre les trois petits-fils de Charlemagne : Charles le Chauve (Francie occidentale), Lothaire (Lotharingie) et Louis le Germanique (Francie orientale)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-5e-ch1-q1',
        title: 'Quiz : Chrétientés médiévales',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "En quelle année Charlemagne est-il couronné empereur ?",
            options: ['476', '622', '800', '843'],
            correctAnswer: 2,
            explanation: "Charlemagne est couronné empereur par le pape Léon III à Rome le 25 décembre 800."
          },
          {
            id: 'q2',
            question: "Quelle est la capitale de l'Empire byzantin ?",
            options: ['Rome', 'Constantinople', 'Aix-la-Chapelle', 'Jérusalem'],
            correctAnswer: 1,
            explanation: "Constantinople (aujourd'hui Istanbul) était la capitale de l'Empire byzantin."
          },
          {
            id: 'q3',
            question: "Que se passe-t-il en 843 ?",
            options: ['Couronnement de Charlemagne', 'Chute de Rome', 'Traité de Verdun', 'Prise de Constantinople'],
            correctAnswer: 2,
            explanation: "Le traité de Verdun (843) partage l'Empire carolingien entre les trois petits-fils de Charlemagne."
          },
          {
            id: 'q4',
            question: "L'Empire byzantin pratique le christianisme...",
            options: ['catholique', 'orthodoxe', 'protestant', 'copte'],
            correctAnswer: 1,
            explanation: "L'Empire byzantin pratique le christianisme orthodoxe, dirigé par le patriarche de Constantinople."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-5e-ch1-e1',
        title: 'Vrai ou Faux : Le Moyen Âge',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "L'Empire romain d'Occident chute en 476.",
            isTrue: true,
            explanation: "En 476, le dernier empereur romain d'Occident, Romulus Augustule, est déposé."
          },
          {
            type: 'true-false',
            statement: "Charlemagne est le fondateur de l'Empire byzantin.",
            isTrue: false,
            explanation: "Charlemagne a fondé l'Empire carolingien. L'Empire byzantin est l'héritier de l'Empire romain d'Orient."
          },
          {
            type: 'true-false',
            statement: "Constantinople est aujourd'hui Istanbul.",
            isTrue: true,
            explanation: "Constantinople a été renommée Istanbul après la conquête ottomane de 1453."
          }
        ]
      }
    ]
  },
  {
    id: 'hg-5e-ch2',
    subjectId: 'histoire-geo',
    grade: '5e',
    title: "L'Occident féodal (XIe-XVe siècles)",
    description: "La société féodale, les seigneuries et la vie au Moyen Âge",
    order: 2,
    lessons: [
      {
        id: 'hg-5e-ch2-l1',
        title: 'La société féodale et la seigneurie',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Aux XIe-XVe siècles, l'Europe occidentale est organisée selon un système féodal. La société est structurée autour de liens de dépendance personnelle entre seigneurs et vassaux, et entre seigneurs et paysans."
          },
          {
            type: 'definition',
            title: 'La féodalité',
            content: "La féodalité est un système politique et social basé sur des liens de vassalité : un vassal jure fidélité à son seigneur (l'hommage), qui lui accorde en échange un fief (terre ou revenu). Le seigneur protège, le vassal sert militairement."
          },
          {
            type: 'keypoint',
            title: 'Les trois ordres de la société médiévale',
            content: "La société médiévale est divisée en trois ordres :\n• Les oratores (ceux qui prient) : le clergé (évêques, moines, curés)\n• Les bellatores (ceux qui combattent) : la noblesse et les chevaliers\n• Les laboratores (ceux qui travaillent) : les paysans (serfs et vilains)\n\nCette hiérarchie est considérée comme voulue par Dieu."
          },
          {
            type: 'keypoint',
            title: 'La seigneurie',
            content: "La seigneurie est l'unité économique et sociale de base :\n• La réserve seigneuriale : terres cultivées pour le seigneur\n• Les tenures : terres louées aux paysans contre des redevances (cens)\n• Les banalités : droits sur le four, le moulin, le pressoir\n• La corvée : travail gratuit dû au seigneur\n• Le château ou manoir : résidence du seigneur"
          },
          {
            type: 'definition',
            title: 'Le serf et le vilain',
            content: "Le serf est un paysan attaché à la terre du seigneur (il ne peut pas la quitter sans permission). Le vilain est un paysan libre, mais soumis aux taxes seigneuriales. La majorité de la population médiévale est composée de paysans."
          },
          {
            type: 'example',
            title: "Les Croisades (1096-1291)",
            content: "Les Croisades sont des expéditions militaires organisées par la chrétienté occidentale pour reprendre Jérusalem aux musulmans.\n• 1ère Croisade (1096-1099) : prise de Jérusalem\n• 3ème Croisade (1189-1192) : Saladin face à Richard Cœur de Lion\n• Création d'États latins d'Orient\n• Développement des ordres militaires (Templiers, Hospitaliers)"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-5e-ch2-q1',
        title: "Quiz : L'Occident féodal",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Comment appelle-t-on le serment de fidélité d'un vassal à son seigneur ?",
            options: ["La corvée", "L'hommage", "La banalité", "Le cens"],
            correctAnswer: 1,
            explanation: "L'hommage est la cérémonie au cours de laquelle le vassal prête serment de fidélité à son seigneur, en échange d'un fief."
          },
          {
            id: 'q2',
            question: "Quels sont les trois ordres de la société médiévale ?",
            options: [
              "Rois, nobles, bourgeois",
              "Clergé, noblesse, tiers état",
              "Oratores, bellatores, laboratores",
              "Seigneurs, chevaliers, serfs"
            ],
            correctAnswer: 2,
            explanation: "La société médiévale est divisée en trois ordres : ceux qui prient (oratores/clergé), ceux qui combattent (bellatores/noblesse) et ceux qui travaillent (laboratores/paysans)."
          },
          {
            id: 'q3',
            question: "Quelle est la différence entre un serf et un vilain ?",
            options: [
              "Le serf est plus riche",
              "Le serf est attaché à la terre, le vilain est libre",
              "Le vilain est plus riche",
              "Il n'y a aucune différence"
            ],
            correctAnswer: 1,
            explanation: "Le serf est attaché à la terre seigneuriale et ne peut pas la quitter librement. Le vilain est un paysan juridiquement libre, mais soumis aux redevances du seigneur."
          },
          {
            id: 'q4',
            question: "En quelle année a lieu la première Croisade ?",
            options: ['843', '1066', '1096', '1453'],
            correctAnswer: 2,
            explanation: "La première Croisade est lancée en 1096 par le pape Urbain II. Elle aboutit à la prise de Jérusalem en 1099."
          },
          {
            id: 'q5',
            question: "Qu'est-ce qu'une banalité seigneuriale ?",
            options: [
              "Un impôt versé au roi",
              "Un droit du seigneur sur l'usage de ses équipements (four, moulin...)",
              "Une parcelle de terre donnée aux paysans",
              "Un tribut versé à l'Église"
            ],
            correctAnswer: 1,
            explanation: "Les banalités sont des droits que le seigneur perçoit pour l'usage obligatoire de ses équipements : four banal, moulin banal, pressoir banal."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-5e-ch2-e1',
        title: "Vrai ou Faux : La société féodale",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le vassal jure fidélité à son seigneur en échange d'un fief.",
            isTrue: true,
            explanation: "C'est le principe du lien vassalique : l'hommage (serment de fidélité) contre l'octroi d'un fief (terre ou revenu)."
          },
          {
            type: 'true-false',
            statement: "Les paysans représentaient une minorité de la population médiévale.",
            isTrue: false,
            explanation: "Les paysans (laboratores) représentaient l'immense majorité de la population médiévale, entre 80 et 90 % de la population."
          },
          {
            type: 'true-false',
            statement: "Les Templiers étaient un ordre militaire et religieux créé lors des Croisades.",
            isTrue: true,
            explanation: "Les Templiers (ordre du Temple) sont fondés vers 1119 pour protéger les pèlerins en route vers Jérusalem. Ils sont à la fois moines et guerriers."
          },
          {
            type: 'true-false',
            statement: "La corvée est un impôt en argent versé par les paysans au seigneur.",
            isTrue: false,
            explanation: "La corvée est un travail gratuit (non rémunéré) que les paysans doivent effectuer sur les terres du seigneur. L'impôt en argent s'appelle le cens."
          }
        ]
      }
    ]
  },
  {
    id: 'hg-5e-ch3',
    subjectId: 'histoire-geo',
    grade: '5e',
    title: "La France sous l'Ancien Régime",
    description: "La monarchie absolue, la société d'ordres et la vie au XVIIe-XVIIIe siècles",
    order: 3,
    lessons: [
      {
        id: 'hg-5e-ch3-l1',
        title: "La monarchie absolue et la société d'ordres",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "L'Ancien Régime",
            content: "L'Ancien Régime désigne le système politique et social de la France avant la Révolution de 1789. Il est caractérisé par la monarchie absolue et une société divisée en trois ordres aux droits inégaux."
          },
          {
            type: 'keypoint',
            title: "La monarchie absolue",
            content: "Sous l'Ancien Régime, le roi de France est un monarque absolu :\n• Son pouvoir vient de Dieu (droit divin)\n• Il légifère, juge et gouverne sans partage\n• Louis XIV (1638-1715) en est le modèle : « L'État, c'est moi »\n• Versailles devient le symbole du pouvoir royal\n• Les nobles sont tenus à la cour, loin de leurs terres"
          },
          {
            type: 'keypoint',
            title: "Les trois ordres",
            content: "La société d'Ancien Régime est divisée en trois ordres :\n• 1er ordre : le Clergé (environ 0,5 % de la population, ne paye pas d'impôt)\n• 2e ordre : la Noblesse (environ 1,5 % de la population, exemptée d'impôts)\n• 3e ordre : le Tiers État (98 % de la population : bourgeois, artisans, paysans)\n\nSeul le Tiers État paye les impôts (la taille, la gabelle…)."
          },
          {
            type: 'definition',
            title: "Versailles et la cour",
            content: "Louis XIV fait construire le château de Versailles à partir de 1661. La cour rassemble des milliers de courtisans. L'étiquette codifie la vie quotidienne du roi. Versailles est le symbole du pouvoir absolu et de la grandeur de la France."
          },
          {
            type: 'keypoint',
            title: "Les mécontentements et les Lumières",
            content: "Au XVIIIe siècle, les philosophes des Lumières (Voltaire, Rousseau, Montesquieu) critiquent l'absolutisme et les inégalités :\n• Montesquieu : séparation des pouvoirs\n• Rousseau : souveraineté du peuple\n• Voltaire : liberté d'expression, tolérance\nCes idées alimentent la contestation qui mènera à la Révolution de 1789."
          },
          {
            type: 'example',
            title: "Louis XIV, le Roi-Soleil",
            content: "Louis XIV règne de 1643 à 1715 (72 ans, le règne le plus long de l'histoire de France).\n• Symbole du soleil : tout tourne autour de lui\n• Il révoque l'Édit de Nantes (1685) : les protestants doivent se convertir ou fuir\n• Il mène de nombreuses guerres pour agrandir la France\n• Son règne laisse la France très endettée"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-5e-ch3-q1',
        title: "Quiz : L'Ancien Régime",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel roi est le symbole de la monarchie absolue en France ?",
            options: ['Henri IV', 'Louis XIV', 'Louis XVI', 'François Ier'],
            correctAnswer: 1,
            explanation: "Louis XIV, le Roi-Soleil, est le symbole de la monarchie absolue. Il règne de 1643 à 1715 et incarne le pouvoir absolu avec la formule « L'État, c'est moi »."
          },
          {
            id: 'q2',
            question: "Quel ordre payait les impôts sous l'Ancien Régime ?",
            options: ['Le Clergé', 'La Noblesse', 'Le Tiers État', 'Les trois ordres'],
            correctAnswer: 2,
            explanation: "Seul le Tiers État (98 % de la population) payait les impôts comme la taille ou la gabelle. Le Clergé et la Noblesse en étaient exemptés."
          },
          {
            id: 'q3',
            question: "Quel philosophe des Lumières a théorisé la séparation des pouvoirs ?",
            options: ['Voltaire', 'Rousseau', 'Montesquieu', 'Diderot'],
            correctAnswer: 2,
            explanation: "Montesquieu, dans « De l'Esprit des lois » (1748), théorise la séparation des pouvoirs (législatif, exécutif, judiciaire) pour éviter la tyrannie."
          },
          {
            id: 'q4',
            question: "Quelle est la particularité du 1er ordre (le Clergé) ?",
            options: [
              "Il paye le plus d'impôts",
              "Il ne paye pas d'impôts et représente environ 0,5 % de la population",
              "Il gouverne la France",
              "Il est composé uniquement de nobles"
            ],
            correctAnswer: 1,
            explanation: "Le Clergé est le premier ordre de la société d'Ancien Régime. Il représente environ 0,5 % de la population mais est exempté d'impôts et joue un rôle majeur dans l'éducation et l'assistance."
          },
          {
            id: 'q5',
            question: "Que symbolise le château de Versailles ?",
            options: [
              "La puissance de l'Église",
              "La richesse du Tiers État",
              "La puissance et le faste de la monarchie absolue",
              "Les idées des Lumières"
            ],
            correctAnswer: 2,
            explanation: "Versailles, construit à partir de 1661 sur ordre de Louis XIV, est le symbole du pouvoir royal absolu et de la grandeur de la France. La cour y rassemble la noblesse sous la domination du roi."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-5e-ch3-e1',
        title: "Vrai ou Faux : L'Ancien Régime",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Sous l'Ancien Régime, le roi tire son pouvoir de Dieu.",
            isTrue: true,
            explanation: "La monarchie de droit divin signifie que le roi reçoit son pouvoir de Dieu. Il est son représentant sur Terre et n'a de compte à rendre qu'à Dieu."
          },
          {
            type: 'true-false',
            statement: "La Noblesse constituait environ 50 % de la population sous l'Ancien Régime.",
            isTrue: false,
            explanation: "La Noblesse ne représentait qu'environ 1,5 % de la population. Le Tiers État représentait environ 98 % de la population."
          },
          {
            type: 'true-false',
            statement: "Voltaire et Rousseau sont des philosophes des Lumières.",
            isTrue: true,
            explanation: "Voltaire et Rousseau sont deux grandes figures des Lumières au XVIIIe siècle. Leurs idées critiquent l'absolutisme et les inégalités et influencent la Révolution de 1789."
          },
          {
            type: 'true-false',
            statement: "Louis XIV a le règne le plus court de l'histoire de France.",
            isTrue: false,
            explanation: "Louis XIV a le règne le plus LONG de l'histoire de France : 72 ans (1643-1715). C'est également l'un des plus longs règnes de l'histoire mondiale."
          },
          {
            type: 'true-false',
            statement: "L'Édit de Nantes accordait la liberté de culte aux protestants.",
            isTrue: true,
            explanation: "L'Édit de Nantes (1598) accordait la liberté de conscience et de culte aux protestants (huguenots). Louis XIV le révoque en 1685, forçant les protestants à fuir ou à se convertir."
          }
        ]
      }
    ]
  },
  {
    id: 'hg-5e-ch4',
    subjectId: 'histoire-geo',
    grade: '5e',
    title: 'La répartition de la richesse dans le monde',
    description: 'Comprendre les inégalités de développement à l\'échelle mondiale',
    order: 4,
    lessons: [
      {
        id: 'hg-5e-ch4-l1',
        title: 'Richesse et pauvreté dans le monde',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Le PIB et le PIB par habitant',
            content: "Le PIB (Produit Intérieur Brut) mesure la richesse produite par un pays en une année. Le PIB par habitant divise cette richesse par le nombre d'habitants : c'est un indicateur du niveau de vie moyen."
          },
          {
            type: 'definition',
            title: "L'IDH (Indice de Développement Humain)",
            content: "L'IDH est un indicateur composé de trois dimensions :\n• La santé (espérance de vie)\n• L'éducation (taux d'alphabétisation, durée de scolarisation)\n• Le niveau de vie (PIB par habitant)\nIl varie de 0 (faible développement) à 1 (fort développement)."
          },
          {
            type: 'keypoint',
            title: 'Les grandes disparités mondiales',
            content: "On distingue schématiquement :\n• Les pays du Nord (pays développés) : Europe, Amérique du Nord, Japon, Australie → IDH élevé, PIB/hab. fort\n• Les pays émergents : Chine, Inde, Brésil, Mexique → croissance rapide, inégalités internes fortes\n• Les pays les moins avancés (PMA) : nombreux pays d'Afrique subsaharienne → IDH très faible, pauvreté extrême"
          },
          {
            type: 'keypoint',
            title: 'Les causes des inégalités',
            content: "Les inégalités de développement ont plusieurs causes :\n• L'histoire : colonisation, traite négrière, exploitation des ressources\n• La géographie : enclavement, climat, risques naturels\n• La politique : instabilité, corruption, conflits armés\n• L'économie : dette, termes de l'échange défavorables, faiblesse des investissements"
          },
          {
            type: 'keypoint',
            title: 'Les acteurs du développement',
            content: "Face aux inégalités, plusieurs acteurs interviennent :\n• Les États et organisations internationales (ONU, FMI, Banque mondiale)\n• Les ONG (Médecins Sans Frontières, Croix-Rouge, Oxfam)\n• Les programmes d'aide au développement (APD)\n• Les Objectifs de Développement Durable (ODD) fixés par l'ONU pour 2030"
          },
          {
            type: 'example',
            title: 'Exemples de contrastes',
            content: "• Norvège : IDH = 0,96, PIB/hab. ≈ 80 000 $/an\n• Niger : IDH = 0,39, PIB/hab. ≈ 550 $/an\n• 1 % des personnes les plus riches possèdent plus de 50 % des richesses mondiales\n• 700 millions de personnes vivent sous le seuil de pauvreté (moins de 2,15 $/jour)"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-5e-ch4-q1',
        title: 'Quiz : Les inégalités mondiales',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Que mesure l'IDH ?",
            options: [
              "Uniquement le PIB d'un pays",
              "Le développement humain (santé, éducation, niveau de vie)",
              "La superficie d'un pays",
              "Le nombre d'habitants"
            ],
            correctAnswer: 1,
            explanation: "L'Indice de Développement Humain (IDH) mesure trois dimensions : la santé (espérance de vie), l'éducation et le niveau de vie (PIB/habitant). Il varie de 0 à 1."
          },
          {
            id: 'q2',
            question: "Que signifie le sigle PMA ?",
            options: [
              "Pays à Marché Avancé",
              "Pays les Moins Avancés",
              "Produit Mondial Agrégé",
              "Politique Mondiale d'Aide"
            ],
            correctAnswer: 1,
            explanation: "PMA signifie « Pays les Moins Avancés ». Ce sont les pays avec les IDH les plus bas, souvent situés en Afrique subsaharienne."
          },
          {
            id: 'q3',
            question: "Parmi ces régions, laquelle concentre le plus de pays à IDH élevé ?",
            options: ["L'Afrique subsaharienne", "L'Asie du Sud", "L'Europe occidentale", "L'Amérique centrale"],
            correctAnswer: 2,
            explanation: "L'Europe occidentale concentre de nombreux pays à IDH très élevé (France, Allemagne, Norvège, Suède…). La Norvège est régulièrement en tête du classement mondial."
          },
          {
            id: 'q4',
            question: "Quel organisme international a défini les Objectifs de Développement Durable (ODD) ?",
            options: ["L'Union Européenne", "L'ONU", "Le FMI", "L'OTAN"],
            correctAnswer: 1,
            explanation: "Les 17 Objectifs de Développement Durable (ODD) ont été définis par l'ONU (Organisation des Nations Unies) en 2015, à atteindre d'ici 2030."
          },
          {
            id: 'q5',
            question: "Le PIB par habitant mesure...",
            options: [
              "La superficie productive d'un pays",
              "Le niveau de vie moyen d'un pays",
              "Le nombre de personnes vivant en dessous du seuil de pauvreté",
              "La dette d'un pays"
            ],
            correctAnswer: 1,
            explanation: "Le PIB par habitant est le PIB total divisé par le nombre d'habitants. Il donne une indication du niveau de vie moyen dans un pays, même s'il ne reflète pas les inégalités internes."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-5e-ch4-e1',
        title: 'Vrai ou Faux : Les inégalités mondiales',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Un pays peut avoir un PIB total élevé mais un IDH bas.",
            isTrue: true,
            explanation: "Oui, par exemple un pays très peuplé peut avoir un PIB total important mais un PIB par habitant faible, et donc un IDH bas en raison d'inégalités internes ou d'un faible accès à l'éducation et à la santé."
          },
          {
            type: 'true-false',
            statement: "L'IDH prend en compte uniquement la richesse économique.",
            isTrue: false,
            explanation: "L'IDH prend en compte trois dimensions : la santé (espérance de vie), l'éducation (alphabétisation, durée de scolarisation) ET le niveau de vie (PIB/habitant)."
          },
          {
            type: 'true-false',
            statement: "Les ONG jouent un rôle dans l'aide au développement.",
            isTrue: true,
            explanation: "Les ONG (Organisations Non Gouvernementales) comme Médecins Sans Frontières, Oxfam ou la Croix-Rouge jouent un rôle important dans l'aide humanitaire et le développement."
          },
          {
            type: 'true-false',
            statement: "Les pays émergents connaissent une croissance économique rapide mais sans inégalités internes.",
            isTrue: false,
            explanation: "Les pays émergents (Chine, Inde, Brésil…) connaissent bien une croissance rapide, mais celle-ci s'accompagne souvent de fortes inégalités internes entre riches et pauvres."
          },
          {
            type: 'true-false',
            statement: "La colonisation a contribué aux inégalités actuelles entre pays riches et pays pauvres.",
            isTrue: true,
            explanation: "La colonisation a en effet contribué aux inégalités actuelles : exploitation des ressources, traite des esclaves, destruction des structures locales et dépendance économique ont freiné le développement de nombreux pays."
          }
        ]
      }
    ]
  }
];
