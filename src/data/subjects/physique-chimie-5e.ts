import type { Chapter } from '../../types';

export const physiqueChimie5e: Chapter[] = [
  {
    id: 'pc-5e-ch1',
    subjectId: 'physique-chimie',
    grade: '5e',
    title: 'L\'eau dans notre environnement',
    description: 'Les états de l\'eau et les changements d\'état',
    order: 1,
    lessons: [
      {
        id: 'pc-5e-ch1-l1',
        title: 'Les trois états de l\'eau',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Les états de la matière',
            content: "L'eau existe sous trois états physiques : solide (glace), liquide (eau) et gazeux (vapeur d'eau). L'état dépend de la température."
          },
          {
            type: 'keypoint',
            title: 'Propriétés de chaque état',
            content: "Solide : forme propre, volume propre, incompressible\nLiquide : pas de forme propre (prend la forme du récipient), volume propre, incompressible\nGazeux : pas de forme propre, pas de volume propre, compressible"
          },
          {
            type: 'keypoint',
            title: 'Changements d\'état',
            content: "- Fusion : solide → liquide (à 0 degré C pour l'eau)\n- Solidification : liquide → solide (à 0 degré C)\n- Vaporisation : liquide → gaz (à 100 degrés C à pression normale)\n- Liquéfaction : gaz → liquide\n- Sublimation : solide → gaz\n- Condensation : gaz → solide"
          },
          {
            type: 'warning',
            title: 'Attention',
            content: "Pendant un changement d'état, la température reste constante. C'est un palier de température. L'énergie apportée sert à changer l'état, pas à augmenter la température."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-5e-ch1-q1',
        title: 'Quiz : Les états de l\'eau',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "À quelle température l'eau pure gèle-t-elle ?",
            options: ['-10 degrés C', '0 degré C', '50 degrés C', '100 degrés C'],
            correctAnswer: 1,
            explanation: "L'eau pure gèle (solidification) à 0 degré C sous pression atmosphérique normale."
          },
          {
            id: 'q2',
            question: "Comment s'appelle le passage de l'état liquide à l'état gazeux ?",
            options: ['Fusion', 'Solidification', 'Vaporisation', 'Liquéfaction'],
            correctAnswer: 2,
            explanation: "La vaporisation est le passage de l'état liquide à l'état gazeux (ébullition ou évaporation)."
          },
          {
            id: 'q3',
            question: "Que se passe-t-il pendant un changement d'état ?",
            options: ['La température augmente', 'La température diminue', 'La température reste constante', 'La masse change'],
            correctAnswer: 2,
            explanation: "Pendant un changement d'état, la température reste constante : c'est le palier de température."
          },
          {
            id: 'q4',
            question: "Quel état de la matière est compressible ?",
            options: ['Solide', 'Liquide', 'Gazeux', 'Les trois'],
            correctAnswer: 2,
            explanation: "Seul l'état gazeux est compressible car les molécules sont très éloignées les unes des autres."
          },
          {
            id: 'q5',
            question: "La fusion est le passage de l'état...",
            options: ['liquide à gazeux', 'solide à liquide', 'gazeux à liquide', 'liquide à solide'],
            correctAnswer: 1,
            explanation: "La fusion est le passage de l'état solide à l'état liquide (ex : la glace qui fond)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-5e-ch1-e1',
        title: 'Vrai ou Faux : Les états de l\'eau',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La vapeur d'eau est invisible.",
            isTrue: true,
            explanation: "La vapeur d'eau est un gaz invisible. Ce que l'on voit au-dessus d'une casserole d'eau bouillante, ce sont de minuscules gouttelettes d'eau liquide en suspension."
          },
          {
            type: 'true-false',
            statement: "L'eau bout à 100 degrés C quelle que soit la pression.",
            isTrue: false,
            explanation: "La température d'ébullition dépend de la pression. À 100 degrés C, c'est sous pression atmosphérique normale (au niveau de la mer). En altitude, l'eau bout à une température plus basse."
          },
          {
            type: 'true-false',
            statement: "La masse de l'eau ne change pas lors d'un changement d'état.",
            isTrue: true,
            explanation: "Lors d'un changement d'état, la masse se conserve. Seul le volume peut changer (l'eau se dilate en gelant)."
          }
        ]
      }
    ]
  },
  {
    id: 'pc-5e-ch2',
    subjectId: 'physique-chimie',
    grade: '5e',
    title: 'Les mélanges et les solutions',
    description: 'Comprendre les différents types de mélanges et les propriétés des solutions',
    order: 2,
    lessons: [
      {
        id: 'pc-5e-ch2-l1',
        title: 'Les mélanges homogènes et hétérogènes',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Qu\'est-ce qu\'un mélange ?',
            content: "Un mélange est une substance composée d\'au moins deux corps purs. On distingue deux grands types de mélanges :\n\n- Le mélange homogène : l\'aspect est uniforme dans tout l\'échantillon, on ne distingue pas les constituants à l\'œil nu. Exemple : l\'eau salée, l\'air, le sirop.\n\n- Le mélange hétérogène : on distingue plusieurs phases (parties) à l\'œil nu. Exemple : l\'eau et l\'huile, le sable dans l\'eau, le lait non homogénéisé."
          },
          {
            type: 'definition',
            title: 'La dissolution : former une solution',
            content: "La dissolution est le processus par lequel un soluté se mélange dans un solvant pour former une solution homogène.\n\n- Solvant : le liquide dans lequel on dissout (ex : l\'eau).\n- Soluté : la substance que l\'on dissout (ex : le sel, le sucre).\n- Solution : le mélange homogène obtenu (ex : eau salée = solution de sel dans l\'eau).\n\nConcentration : plus on ajoute de soluté, plus la solution est concentrée. Il existe une limite au-delà de laquelle le soluté ne se dissout plus : c\'est la saturation."
          },
          {
            type: 'keypoint',
            title: 'Corps miscibles et non miscibles',
            content: "Deux liquides sont miscibles s\'ils se mélangent de façon homogène :\n- Eau + alcool éthylique → miscibles → mélange homogène\n- Eau + vinaigre → miscibles → mélange homogène\n\nDeux liquides sont non miscibles s\'ils se séparent en deux phases :\n- Eau + huile → non miscibles → mélange hétérogène (l\'huile surnage car elle est moins dense)\n- Eau + hexane → non miscibles\n\nRègle générale : « Qui se ressemble s\'assemble » — les substances polaires se dissolvent dans des solvants polaires (comme l\'eau), et les substances non polaires dans des solvants non polaires."
          },
          {
            type: 'keypoint',
            title: 'Méthodes de séparation des mélanges',
            content: "Pour séparer les constituants d\'un mélange, on choisit une technique adaptée à la nature du mélange :\n\n1. La filtration : sépare un solide non dissous d\'un liquide. Ex : retirer le sable de l\'eau trouble.\n\n2. La décantation : laisse reposer le mélange, le composant le plus dense tombe au fond. Ex : eau + huile → on recueille l\'eau en dessous.\n\n3. La distillation : chauffe le mélange pour évaporer le composant le plus volatil, puis on le refroidit pour récupérer le liquide. Ex : obtenir de l\'eau pure à partir d\'eau salée.\n\n4. La chromatographie : sépare des substances dissoutes selon leur affinité avec un solvant. Ex : séparer les pigments d\'une encre."
          },
          {
            type: 'example',
            title: 'Exemple : l\'eau potable, un mélange traité',
            content: "L\'eau du robinet est un mélange homogène : elle contient de l\'eau, des sels minéraux dissous, du chlore (pour la désinfection) et d\'autres substances.\n\nL\'eau minérale est aussi un mélange : les sels minéraux qu\'elle contient (calcium, magnésium, sodium…) sont dissous et ne sont pas visibles.\n\nLa mer est un mélange d\'eau et de sel (environ 35 g de sel par litre d\'eau de mer).\n\nPour obtenir de l\'eau pure, on utilise la distillation : on évapore l\'eau, la vapeur monte et se condense dans un réfrigérant. Les sels restent dans le ballon."
          },
          {
            type: 'warning',
            title: 'À ne pas confondre',
            content: "- Un corps pur est une substance composée d\'une seule espèce chimique (ex : eau distillée H₂O pure, fer pur, sucre pur). Il a des propriétés physiques précises et constantes.\n\n- Un mélange contient plusieurs espèces chimiques. Ses propriétés (température de fusion, d\'ébullition…) ne sont pas fixes mais dépendent de la composition.\n\nExemple : l\'eau pure bout exactement à 100 °C. L\'eau salée bout à une température légèrement supérieure à 100 °C."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-5e-ch2-q1',
        title: 'Quiz : Les mélanges et les solutions',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans une solution, comment appelle-t-on la substance qui se dissout ?",
            options: ['Le solvant', 'Le soluté', 'Le filtrat', 'Le réactif'],
            correctAnswer: 1,
            explanation: "Le soluté est la substance dissoute (ex : le sel). Le solvant est le liquide qui dissout (ex : l\'eau). Ensemble, ils forment une solution."
          },
          {
            id: 'q2',
            question: "Laquelle de ces associations donne un mélange homogène ?",
            options: ['Eau + huile', 'Sable + eau', 'Eau + sucre', 'Craie + eau'],
            correctAnswer: 2,
            explanation: "Le sucre se dissout dans l\'eau : on obtient une solution sucrée homogène. L\'huile, le sable et la craie forment des mélanges hétérogènes avec l\'eau."
          },
          {
            id: 'q3',
            question: "Quelle technique utilise-t-on pour séparer le sel dissous de l\'eau ?",
            options: ['La filtration', 'La décantation', 'La distillation', 'La chromatographie'],
            correctAnswer: 2,
            explanation: "La distillation permet de séparer un soluté dissous d\'un solvant : on évapore l\'eau, la vapeur se condense et on récupère l\'eau pure. La filtration ne retient que les solides non dissous."
          },
          {
            id: 'q4',
            question: "Que signifie qu\'une solution est saturée ?",
            options: [
              'Elle est très colorée',
              'Elle ne peut plus dissoudre davantage de soluté',
              'Elle contient beaucoup d\'eau',
              'Elle est à 100 °C'
            ],
            correctAnswer: 1,
            explanation: "Une solution saturée a atteint la limite maximale de dissolution : elle ne peut plus accueillir de soluté supplémentaire. Si on en ajoute, il reste sous forme solide au fond."
          },
          {
            id: 'q5',
            question: "L\'eau et l\'huile sont des liquides :",
            options: ['Miscibles', 'Non miscibles', 'Identiques', 'Solubles l\'un dans l\'autre'],
            correctAnswer: 1,
            explanation: "L\'eau et l\'huile sont non miscibles : elles ne se mélangent pas de façon homogène. L\'huile, moins dense, surnage sur l\'eau. On peut les séparer par décantation."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-5e-ch2-e1',
        title: 'Vrai ou Faux : Mélanges et solutions',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "L\'eau salée est un mélange hétérogène car elle contient du sel.",
            isTrue: false,
            explanation: "Faux. L\'eau salée est un mélange homogène : le sel est complètement dissous dans l\'eau et on ne distingue pas les deux constituants à l\'œil nu."
          },
          {
            type: 'true-false',
            statement: "La filtration permet de retirer des particules solides non dissoutes d\'un liquide.",
            isTrue: true,
            explanation: "Vrai. La filtration retient les solides sur le filtre et laisse passer le liquide (appelé filtrat). Elle est inefficace pour les substances dissoutes."
          },
          {
            type: 'true-false',
            statement: "Plus on chauffe de l\'eau, plus la quantité de sucre qu\'on peut y dissoudre augmente.",
            isTrue: true,
            explanation: "Vrai. En général, la solubilité d\'un solide dans un liquide augmente avec la température : l\'eau chaude peut dissoudre plus de sucre que l\'eau froide."
          },
          {
            type: 'true-false',
            statement: "Un corps pur et un mélange peuvent avoir exactement la même température d\'ébullition.",
            isTrue: false,
            explanation: "Faux. Un corps pur a une température d\'ébullition précise et fixe. Un mélange bout à une température différente de celle du corps pur, et cette température peut varier selon la concentration."
          }
        ]
      }
    ]
  },
  {
    id: 'pc-5e-ch3',
    subjectId: 'physique-chimie',
    grade: '5e',
    title: 'Introduction à l\'électricité : le circuit simple',
    description: 'Découvrir les composants d\'un circuit électrique et les lois de base de l\'électricité',
    order: 3,
    lessons: [
      {
        id: 'pc-5e-ch3-l1',
        title: 'Le circuit électrique simple',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Qu\'est-ce qu\'un circuit électrique ?',
            content: "Un circuit électrique est un ensemble de composants reliés entre eux par des fils conducteurs, formant un chemin fermé dans lequel peut circuler le courant électrique.\n\nPour qu\'un circuit fonctionne, il doit être :\n- Fermé : le courant ne peut circuler que dans un circuit sans interruption.\n- Alimenté : une source d\'énergie électrique (pile, générateur) est indispensable.\n\nSi le circuit est ouvert (interrupteur ouvert, fil coupé), le courant ne circule plus."
          },
          {
            type: 'keypoint',
            title: 'Les composants essentiels d\'un circuit',
            content: "Un circuit électrique simple comprend :\n\n1. Le générateur (la pile) : fournit l\'énergie électrique. Il possède une borne positive (+) et une borne négative (–).\n\n2. Le récepteur (la lampe, le moteur…) : utilise l\'énergie électrique pour produire de la lumière, du mouvement, de la chaleur…\n\n3. Les fils conducteurs : permettent au courant de circuler entre les composants. Ils sont en cuivre, bon conducteur.\n\n4. L\'interrupteur : permet d\'ouvrir ou de fermer le circuit pour arrêter ou laisser passer le courant.\n\nSymboles utilisés dans les schémas :\n- Pile : deux traits parallèles (un long = +, un court = –)\n- Lampe : croix dans un cercle\n- Interrupteur ouvert : trait brisé\n- Fils : lignes droites horizontales/verticales"
          },
          {
            type: 'definition',
            title: 'Courant électrique, tension et résistance',
            content: "Le courant électrique est un déplacement ordonné de charges électriques (électrons) dans un conducteur.\n\n- Intensité du courant (I) : mesure la quantité de charges qui circule par seconde. Unité : l\'ampère (A). On la mesure avec un ampèremètre.\n\n- Tension électrique (U) : mesure la différence de potentiel entre deux points du circuit. Unité : le volt (V). On la mesure avec un voltmètre.\n\n- Résistance électrique (R) : s\'oppose au passage du courant. Unité : l\'ohm (Ω).\n\nLoi d\'Ohm : U = R × I\nExemple : si R = 10 Ω et I = 0,5 A, alors U = 5 V."
          },
          {
            type: 'keypoint',
            title: 'Conducteurs et isolants',
            content: "Selon leur capacité à laisser passer le courant électrique, les matériaux se classent en deux catégories :\n\nConducteurs : laissent passer le courant facilement. Exemples :\n- Les métaux : cuivre (fils électriques), aluminium, fer, argent, or\n- L\'eau salée\n- Le graphite (mine de crayon)\n\nIsolants : s\'opposent au passage du courant. Exemples :\n- Le plastique (gaine des fils électriques)\n- Le verre\n- Le caoutchouc (semelle des chaussures de sécurité)\n- Le bois sec\n- L\'air\n\nApplication pratique : les fils électriques ont une âme en cuivre (conducteur) entourée d\'une gaine en plastique (isolant) pour la sécurité."
          },
          {
            type: 'keypoint',
            title: 'Branchement en série et en dérivation',
            content: "Il existe deux façons de brancher plusieurs composants dans un circuit :\n\n1. En série : les composants sont branchés les uns après les autres sur un seul chemin.\n   - Le courant passe successivement par chaque composant.\n   - Si un composant est coupé, tout le circuit s\'éteint.\n   - L\'intensité est la même partout : I₁ = I₂ = I.\n   - La tension se répartit : U = U₁ + U₂.\n\n2. En dérivation (parallèle) : les composants sont branchés sur des chemins séparés.\n   - Chaque composant est alimenté directement par le générateur.\n   - Si un composant est coupé, les autres continuent à fonctionner.\n   - La tension est la même aux bornes de chaque branche : U₁ = U₂ = U.\n   - L\'intensité se partage : I = I₁ + I₂.\n\nExemple de la vie courante : les lampes d\'une maison sont en dérivation (si une lampe grille, les autres restent allumées)."
          },
          {
            type: 'warning',
            title: 'Sécurité électrique',
            content: "L\'électricité est dangereuse. Règles de sécurité à respecter absolument :\n\n- Ne jamais toucher des fils électriques dénudés sous tension.\n- Ne jamais mélanger eau et électricité (risque d\'électrocution).\n- Utiliser uniquement des appareils portant la marque CE (conformité européenne).\n- En cas de surcharge, un fusible ou un disjoncteur coupe automatiquement le circuit pour éviter un incendie.\n- Le courant du secteur (220 V en France) est mortel : on ne travaille qu\'avec des piles (1,5 V à 9 V) en classe."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-5e-ch3-q1',
        title: 'Quiz : Le circuit électrique',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel appareil mesure l\'intensité du courant électrique dans un circuit ?",
            options: ['Le voltmètre', 'L\'ampèremètre', 'L\'ohmmètre', 'Le thermomètre'],
            correctAnswer: 1,
            explanation: "L\'ampèremètre mesure l\'intensité du courant électrique en ampères (A). Il se branche en série dans le circuit. Le voltmètre, lui, mesure la tension et se branche en dérivation."
          },
          {
            id: 'q2',
            question: "Quelle est la condition indispensable pour qu\'un courant électrique circule dans un circuit ?",
            options: [
              'Le circuit doit être ouvert',
              'Le circuit doit être fermé et alimenté par un générateur',
              'Il faut plusieurs lampes dans le circuit',
              'Il faut utiliser uniquement du cuivre'
            ],
            correctAnswer: 1,
            explanation: "Pour qu\'un courant circule, le circuit doit être à la fois fermé (sans interruption) et alimenté par une source d\'énergie (pile, générateur). Un circuit ouvert laisse le courant s\'interrompre."
          },
          {
            id: 'q3',
            question: "Dans un circuit en série avec deux lampes, que se passe-t-il si l\'une des lampes grille (filament cassé) ?",
            options: [
              'L\'autre lampe brille plus fort',
              'L\'autre lampe continue à fonctionner normalement',
              'Les deux lampes s\'éteignent',
              'Le générateur se coupe automatiquement'
            ],
            correctAnswer: 2,
            explanation: "En série, il n\'existe qu\'un seul chemin pour le courant. Si une lampe grille, le circuit est ouvert et le courant ne peut plus circuler : les deux lampes s\'éteignent."
          },
          {
            id: 'q4',
            question: "Lequel de ces matériaux est un conducteur électrique ?",
            options: ['Le plastique', 'Le verre', 'Le bois sec', 'Le cuivre'],
            correctAnswer: 3,
            explanation: "Le cuivre est un excellent conducteur électrique, c\'est pourquoi il est utilisé pour les fils électriques. Le plastique, le verre et le bois sec sont des isolants."
          },
          {
            id: 'q5',
            question: "Selon la loi d\'Ohm (U = R × I), si la résistance vaut 20 Ω et l\'intensité 0,3 A, quelle est la tension ?",
            options: ['6 V', '60 V', '0,015 V', '23 V'],
            correctAnswer: 0,
            explanation: "Loi d\'Ohm : U = R × I = 20 × 0,3 = 6 V. La tension aux bornes de la résistance est donc de 6 volts."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-5e-ch3-e1',
        title: 'Vrai ou Faux : L\'électricité et les circuits',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "L\'unité de la tension électrique est l\'ampère (A).",
            isTrue: false,
            explanation: "Faux. L\'ampère est l\'unité de l\'intensité du courant électrique. La tension électrique s\'exprime en volts (V) et se mesure avec un voltmètre."
          },
          {
            type: 'true-false',
            statement: "Dans un circuit en dérivation, si une lampe grille, les autres continuent à fonctionner.",
            isTrue: true,
            explanation: "Vrai. En dérivation, chaque branche constitue un chemin indépendant. Si une branche est interrompue, le courant continue à passer dans les autres branches."
          },
          {
            type: 'true-false',
            statement: "Le plastique est un bon conducteur électrique, c\'est pourquoi il entoure les fils électriques.",
            isTrue: false,
            explanation: "Faux. Le plastique est un isolant électrique. Il entoure les fils en cuivre (conducteur) justement pour empêcher le courant de passer à l\'extérieur et éviter les électrocutions."
          },
          {
            type: 'true-false',
            statement: "Pour qu\'un circuit fonctionne, l\'interrupteur doit être en position fermée.",
            isTrue: true,
            explanation: "Vrai. Un interrupteur fermé laisse passer le courant (circuit fermé). Un interrupteur ouvert interrompt le circuit et le courant ne peut plus circuler."
          },
          {
            type: 'true-false',
            statement: "Dans un circuit en série, l\'intensité du courant est la même en tout point du circuit.",
            isTrue: true,
            explanation: "Vrai. En série, il n\'existe qu\'un seul chemin pour le courant. Par conséquent, l\'intensité est identique en tout point du circuit : I₁ = I₂ = I."
          }
        ]
      }
    ]
  }
];
