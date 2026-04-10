import type { Chapter } from '../../types';

export const svt3e: Chapter[] = [
  {
    id: 'sv-3e-ch1',
    subjectId: 'svt',
    grade: '3e',
    title: "L'immunité et la vaccination",
    description: "Comprendre le fonctionnement du système immunitaire, le rôle des anticorps et le principe de la vaccination",
    order: 1,
    lessons: [
      {
        id: 'sv-3e-ch1-l1',
        title: "Le système immunitaire, les anticorps et la vaccination",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Le système immunitaire",
            content: "Le système immunitaire est l'ensemble des organes, cellules et molécules qui protègent l'organisme contre les agents pathogènes (bactéries, virus, parasites, champignons). Il est capable de distinguer les cellules du « soi » (appartenant à l'organisme) des éléments du « non-soi » (étrangers à l'organisme)."
          },
          {
            type: 'keypoint',
            title: "Les deux lignes de défense",
            content: "1re ligne : La réaction inflammatoire (défense non spécifique)\nLorsqu'un agent pathogène franchit les barrières naturelles (peau, muqueuses), l'organisme déclenche une réaction inflammatoire :\n- Les phagocytes (macrophages et polynucléaires) se déplacent vers le site d'infection.\n- Ils ingèrent et détruisent les agents pathogènes par phagocytose.\n- Cette réaction est rapide et non spécifique (identique quel que soit l'agent pathogène).\n\n2e ligne : La réaction immunitaire adaptative (défense spécifique)\nSi la première ligne est dépassée, le système immunitaire met en place une réaction spécifique :\n- Les lymphocytes reconnaissent l'antigène de l'agent pathogène.\n- Des anticorps spécifiques sont produits.\n- Des cellules mémoire sont formées."
          },
          {
            type: 'definition',
            title: "Antigène et anticorps",
            content: "Antigène : toute molécule étrangère à l'organisme (souvent une protéine à la surface d'un agent pathogène) capable de déclencher une réponse immunitaire. Chaque pathogène possède ses propres antigènes.\n\nAnticorps (ou immunoglobuline) : protéine produite par les lymphocytes B en réponse à un antigène spécifique. Les anticorps se fixent sur les antigènes pour les neutraliser ou les marquer afin qu'ils soient détruits."
          },
          {
            type: 'keypoint',
            title: "Le rôle des lymphocytes",
            content: "Les lymphocytes sont des globules blancs spécialisés, produits dans la moelle osseuse :\n\n• Lymphocytes B : produisent les anticorps spécifiques de l'antigène rencontré. Ils se différencient en plasmocytes (fabriques à anticorps) et en cellules B mémoire.\n\n• Lymphocytes T :\n  - Lymphocytes T auxiliaires (helper) : coordonnent la réponse immunitaire.\n  - Lymphocytes T cytotoxiques : détruisent directement les cellules infectées.\n  - Lymphocytes T mémoire : conservent l'information pour une réponse plus rapide lors d'un second contact.\n\nRôle de la mémoire immunitaire : lors d'un deuxième contact avec le même antigène, la réponse immunitaire est beaucoup plus rapide et intense grâce aux cellules mémoire."
          },
          {
            type: 'definition',
            title: "La vaccination",
            content: "La vaccination consiste à introduire dans l'organisme une forme inoffensive d'un agent pathogène (pathogène atténué, tué, ou fragment d'antigène) afin de déclencher une réponse immunitaire sans provoquer la maladie.\n\nRésultat : l'organisme produit des cellules mémoire spécifiques. En cas de contact ultérieur avec le vrai agent pathogène, la réponse immunitaire est rapide et efficace, empêchant le développement de la maladie."
          },
          {
            type: 'keypoint',
            title: "Les différents types de vaccins",
            content: "• Vaccins à pathogène vivant atténué : le micro-organisme est affaibli mais encore vivant (ex : ROR — rougeole, oreillons, rubéole). Très efficaces, immunité durable.\n\n• Vaccins à pathogène inactivé (tué) : le micro-organisme est mort (ex : vaccin contre la grippe). Souvent nécessité de rappels.\n\n• Vaccins à sous-unités (antigènes purifiés) : contiennent seulement des fragments du pathogène (ex : vaccin contre l'hépatite B).\n\n• Vaccins à ARN messager (ARNm) : contiennent des instructions génétiques pour que nos cellules fabriquent temporairement un antigène (ex : certains vaccins contre la COVID-19). L'ARN ne modifie pas l'ADN."
          },
          {
            type: 'keypoint',
            title: "L'immunité collective",
            content: "L'immunité collective (ou immunité de groupe) est atteinte lorsqu'une proportion suffisamment grande de la population est immunisée contre une maladie (par vaccination ou par infection naturelle).\n\nEffet : la circulation du pathogène dans la population est fortement réduite, ce qui protège même les personnes non immunisées (nourrissons, personnes immunodéprimées).\n\nSeuil d'immunité collective : variable selon la maladie. Pour la rougeole, il faut environ 95 % de la population immunisée ; pour la grippe, environ 70 %."
          },
          {
            type: 'warning',
            title: "Points essentiels à retenir pour le Brevet",
            content: "- Un antigène déclenche la production d'anticorps SPÉCIFIQUES.\n- Les anticorps sont produits par les lymphocytes B (différenciés en plasmocytes).\n- La mémoire immunitaire explique pourquoi la 2e réponse est plus rapide et plus forte.\n- La vaccination imite une infection naturelle sans provoquer la maladie.\n- La phagocytose est une réaction non spécifique ; la production d'anticorps est une réaction spécifique.\n- Les vaccins à ARNm ne modifient pas l'ADN de l'organisme."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-3e-ch1-q1',
        title: "Quiz : L'immunité et la vaccination",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle cellule du système immunitaire produit les anticorps ?",
            options: [
              "Le macrophage",
              "Le lymphocyte T cytotoxique",
              "Le lymphocyte B (plasmocyte)",
              "Le globule rouge"
            ],
            correctAnswer: 2,
            explanation: "Les lymphocytes B se différencient en plasmocytes, qui sont les usines de production des anticorps. Ces anticorps sont spécifiques de l'antigène qui a déclenché la réponse immunitaire."
          },
          {
            id: 'q2',
            question: "Qu'est-ce qu'un antigène ?",
            options: [
              "Une protéine produite par l'organisme pour se défendre",
              "Une molécule étrangère capable de déclencher une réponse immunitaire",
              "Un type de globule blanc",
              "Une hormone sécrétée lors d'une infection"
            ],
            correctAnswer: 1,
            explanation: "Un antigène est une molécule étrangère à l'organisme (souvent une protéine à la surface d'un agent pathogène) qui déclenche une réponse immunitaire et la production d'anticorps spécifiques."
          },
          {
            id: 'q3',
            question: "Quel est le principe de la vaccination ?",
            options: [
              "Introduire des anticorps directement dans l'organisme",
              "Administrer un antibiotique pour tuer les bactéries",
              "Introduire une forme inoffensive d'un antigène pour créer une mémoire immunitaire",
              "Détruire les lymphocytes T défaillants"
            ],
            correctAnswer: 2,
            explanation: "La vaccination introduit un antigène inoffensif (pathogène atténué, tué ou fragment d'antigène) dans l'organisme. Cela déclenche une réponse immunitaire et la formation de cellules mémoire, sans provoquer la maladie."
          },
          {
            id: 'q4',
            question: "Pourquoi la réponse immunitaire est-elle plus rapide et plus efficace lors d'un second contact avec un même pathogène ?",
            options: [
              "Parce que les anticorps restent en circulation permanente dans le sang",
              "Grâce aux cellules mémoire formées lors du premier contact",
              "Parce que le pathogène est affaibli lors du second contact",
              "Grâce aux phagocytes qui détruisent plus rapidement les agents pathogènes"
            ],
            correctAnswer: 1,
            explanation: "Lors du premier contact, des cellules B et T mémoire sont formées. Elles reconnaissent immédiatement l'antigène lors d'un second contact et déclenchent une réponse immunitaire très rapide et intense, empêchant le développement de la maladie."
          },
          {
            id: 'q5',
            question: "Qu'est-ce que l'immunité collective ?",
            options: [
              "Le fait que tous les membres d'une famille soient vaccinés en même temps",
              "La protection d'une population entière lorsqu'une proportion suffisante est immunisée",
              "La transmission des anticorps de la mère à l'enfant",
              "La résistance naturelle de certains individus aux maladies infectieuses"
            ],
            correctAnswer: 1,
            explanation: "L'immunité collective est atteinte lorsqu'assez de personnes dans une population sont immunisées pour que la circulation du pathogène soit fortement réduite, protégeant même les individus non immunisés comme les nourrissons ou les immunodéprimés."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-3e-ch1-e1',
        title: "Vrai ou Faux : L'immunité et la vaccination",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Les anticorps produits contre un antigène peuvent neutraliser n'importe quel autre antigène.",
            isTrue: false,
            explanation: "Les anticorps sont SPÉCIFIQUES : chaque anticorps ne reconnaît et ne neutralise qu'un seul type d'antigène. C'est la clé de spécificité de la réponse immunitaire adaptative."
          },
          {
            type: 'true-false',
            statement: "La vaccination crée une mémoire immunitaire sans provoquer la maladie.",
            isTrue: true,
            explanation: "La vaccination introduit une forme inoffensive de l'antigène. L'organisme produit des cellules mémoire spécifiques sans développer la maladie. En cas de contact avec le vrai pathogène, la réponse est immédiate et efficace."
          },
          {
            type: 'true-false',
            statement: "Les vaccins à ARN messager (ARNm) modifient l'ADN des cellules de l'organisme.",
            isTrue: false,
            explanation: "L'ARN messager ne peut pas s'intégrer à l'ADN car il est dégradé rapidement par les cellules après utilisation. Il ne pénètre pas dans le noyau et ne modifie donc pas le génome."
          },
          {
            type: 'true-false',
            statement: "La phagocytose est une réaction immunitaire spécifique dirigée contre un agent pathogène précis.",
            isTrue: false,
            explanation: "La phagocytose est une réaction non spécifique : les phagocytes (macrophages, polynucléaires) ingèrent et détruisent tout agent étranger, quel que soit le pathogène. La spécificité est le propre de la réponse lymphocytaire (anticorps)."
          }
        ]
      }
    ]
  }
];
