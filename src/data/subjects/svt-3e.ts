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
  },
  {
    id: 'sv-3e-ch2',
    subjectId: 'svt',
    grade: '3e',
    title: "Le corps humain et la santé — la nutrition",
    description: "Comprendre les mécanismes de la digestion, le rôle des nutriments et l'importance d'une alimentation équilibrée pour la santé",
    order: 2,
    lessons: [
      {
        id: 'sv-3e-ch2-l1',
        title: "Digestion, nutriments et alimentation équilibrée",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "La digestion : définition et étapes",
            content: "La digestion est l'ensemble des transformations que les aliments subissent pour être utilisables par l'organisme. Elle se déroule dans le tube digestif et comprend deux types de transformations :\n\n- La digestion mécanique : broyage des aliments par les dents (mastication) et brassage dans l'estomac.\n- La digestion chimique : dégradation des grosses molécules alimentaires en molécules simples (nutriments) grâce aux enzymes digestives.\n\nLes grandes étapes de la digestion :\n1. Bouche : mastication + action de la salive (amylase salivaire → amidon → maltose).\n2. Œsophage : transport des aliments vers l'estomac.\n3. Estomac : brassage mécanique + action de l'acide chlorhydrique et de la pepsine (protéines → peptides).\n4. Intestin grêle : digestion finale (lipase, amylase pancréatique, protéase) + absorption des nutriments.\n5. Gros intestin : absorption de l'eau + formation des selles.\n6. Rectum/anus : élimination des déchets (fèces)."
          },
          {
            type: 'keypoint',
            title: "Les nutriments et leurs rôles",
            content: "Les nutriments sont les molécules simples issues de la digestion, absorbées dans le sang ou la lymphe.\n\n- Les glucides (sucres) → source d'énergie principale. Exemples : glucose (issu de l'amidon), fructose (fruits).\n- Les lipides (graisses) → réserve d'énergie, constitution des membranes cellulaires, isolation thermique.\n- Les protides (protéines) → construction et réparation des tissus (muscles, enzymes, anticorps). Acides aminés après digestion.\n- Les vitamines → régulation de nombreuses fonctions physiologiques (croissance, immunité). Exemple : vitamine C, vitamine D.\n- Les minéraux (calcium, fer, magnésium) → structure osseuse, transport de l'oxygène (fer dans l'hémoglobine).\n- L'eau → essentielle à toutes les réactions chimiques de l'organisme ; à boire environ 1,5 litre par jour.\n- Les fibres → non digérées, elles facilitent le transit intestinal et préviennent certaines maladies."
          },
          {
            type: 'definition',
            title: "L'absorption intestinale",
            content: "L'intestin grêle est l'organe principal de l'absorption des nutriments. Sa surface interne est considérablement augmentée par :\n- Les replis de la paroi intestinale.\n- Les villosités intestinales (doigts de gant microscopiques).\n- Les microvillosités (bordure en brosse).\n\nAu total, la surface d'absorption de l'intestin grêle est d'environ 200 m² (l'équivalent d'un court de tennis !).\n\nAbsorption des nutriments :\n- Glucose, acides aminés, vitamines, minéraux → absorbés dans les capillaires sanguins des villosités → transportés par le sang vers le foie.\n- Acides gras et glycérol (lipides) → absorbés dans les vaisseaux chyllifères (lymphatiques) → rejoignent la circulation sanguine."
          },
          {
            type: 'keypoint',
            title: "Une alimentation équilibrée",
            content: "Une alimentation équilibrée apporte tous les nutriments nécessaires en quantités adaptées aux besoins de l'organisme.\n\nRecommandations nutritionnelles (Programme national nutrition santé — PNNS) :\n- Fruits et légumes : 5 portions par jour (source de vitamines, minéraux, fibres).\n- Féculents (pain, pâtes, riz, légumineuses) : à chaque repas (glucides complexes pour l'énergie).\n- Protéines (viande, poisson, œufs, légumineuses) : 1 à 2 fois par jour.\n- Produits laitiers : 2 à 3 par jour (calcium, protéines).\n- Matières grasses : en quantité limitée et de qualité (huiles végétales de préférence).\n- Sucres ajoutés et sel : à limiter.\n- Eau : 1,5 litre par jour minimum.\n\nUne alimentation déséquilibrée peut entraîner des carences (manque de nutriments essentiels) ou à l'inverse des maladies liées à l'excès : obésité, diabète de type 2, maladies cardiovasculaires."
          },
          {
            type: 'keypoint',
            title: "Les maladies liées à une mauvaise nutrition",
            content: "Maladies par excès :\n- L'obésité : indice de masse corporelle (IMC) > 30. Facteur de risque de diabète, maladies cardio-vasculaires, cancers.\n- Le diabète de type 2 : résistance à l'insuline liée à une alimentation trop riche en sucres rapides et à la sédentarité.\n- Les maladies cardiovasculaires : athérosclérose liée à un excès de graisses saturées.\n\nMaladies par carence :\n- L'anémie : manque de fer → insuffisance d'hémoglobine → fatigue, essoufflement.\n- Le rachitisme : manque de vitamine D et calcium → déformation osseuse chez l'enfant.\n- Le scorbut (rare) : manque de vitamine C → problèmes de cicatrisation et de gencives.\n\nL'activité physique régulière est indissociable d'une bonne nutrition : elle favorise la dépense énergétique, renforce les muscles et prévient de nombreuses maladies chroniques."
          },
          {
            type: 'warning',
            title: "Points essentiels pour le Brevet",
            content: "- La digestion transforme les aliments en nutriments grâce à des enzymes.\n- Les nutriments sont absorbés au niveau de l'intestin grêle dont la surface est très grande (villosités).\n- Glucides → énergie rapide ; lipides → énergie de réserve ; protides → construction des tissus.\n- Une alimentation équilibrée couvre tous les besoins sans excès ni carence.\n- L'IMC (Indice de Masse Corporelle) = poids (kg) / taille² (m²). IMC normal entre 18,5 et 25.\n- Les fibres ne sont pas digestibles mais sont essentielles pour le transit intestinal."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-3e-ch2-q1',
        title: "Quiz : Le corps humain et la santé — la nutrition",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel organe est le principal site d'absorption des nutriments ?",
            options: ["L'estomac", "Le foie", "L'intestin grêle", "Le gros intestin"],
            correctAnswer: 2,
            explanation: "L'intestin grêle est le principal organe d'absorption des nutriments. Sa surface est considérablement agrandie par les villosités intestinales et les microvillosités, atteignant environ 200 m², ce qui optimise l'absorption des glucides, lipides, protides, vitamines et minéraux."
          },
          {
            id: 'q2',
            question: "Quelle est la principale fonction des glucides dans l'organisme ?",
            options: [
              "Construire et réparer les tissus musculaires.",
              "Fournir de l'énergie immédiatement utilisable par les cellules.",
              "Assurer l'isolation thermique du corps.",
              "Transporter l'oxygène dans le sang."
            ],
            correctAnswer: 1,
            explanation: "Les glucides (sucres) sont la principale source d'énergie de l'organisme. Après digestion, ils sont transformés en glucose, qui est directement utilisé par les cellules pour produire de l'énergie (notamment par le cerveau et les muscles)."
          },
          {
            id: 'q3',
            question: "Que sont les villosités intestinales ?",
            options: [
              "Des enzymes qui digèrent les protéines dans l'estomac.",
              "Des replis microscopiques de la paroi de l'intestin grêle qui augmentent la surface d'absorption.",
              "Des cellules immunitaires présentes dans le tube digestif.",
              "Des bactéries bénéfiques du microbiote intestinal."
            ],
            correctAnswer: 1,
            explanation: "Les villosités intestinales sont de petites projections en forme de doigts de gant situées sur la paroi de l'intestin grêle. Elles augmentent considérablement la surface d'absorption (jusqu'à 200 m²), permettant un passage efficace des nutriments dans le sang et la lymphe."
          },
          {
            id: 'q4',
            question: "Quelle maladie est causée par un manque de fer dans l'alimentation ?",
            options: ["Le rachitisme", "L'anémie", "Le diabète", "L'obésité"],
            correctAnswer: 1,
            explanation: "L'anémie est causée par un manque de fer, qui entraîne une production insuffisante d'hémoglobine dans les globules rouges. L'hémoglobine transporte l'oxygène dans le sang. Les symptômes comprennent la fatigue, la pâleur et l'essoufflement."
          },
          {
            id: 'q5',
            question: "Selon le PNNS (Programme national nutrition santé), combien de portions de fruits et légumes faut-il consommer par jour ?",
            options: ["2 portions", "3 portions", "5 portions", "7 portions"],
            correctAnswer: 2,
            explanation: "Le PNNS recommande de consommer au moins 5 portions de fruits et légumes par jour. Ils sont riches en vitamines, minéraux, fibres et antioxydants essentiels à la santé, et contribuent à la prévention de nombreuses maladies chroniques."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-3e-ch2-e1',
        title: "Vrai ou Faux : La nutrition et la digestion",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La digestion chimique des protéines débute dans l'estomac grâce à la pepsine.",
            isTrue: true,
            explanation: "Vrai. La pepsine est une enzyme produite par l'estomac qui commence la digestion chimique des protéines, en les découpant en peptides (chaînes d'acides aminés plus courtes). La digestion des protéines se termine dans l'intestin grêle."
          },
          {
            type: 'true-false',
            statement: "Les lipides sont absorbés directement dans les capillaires sanguins des villosités intestinales.",
            isTrue: false,
            explanation: "Faux. Les lipides (acides gras et glycérol) sont absorbés dans les vaisseaux chyllifères (vaisseaux lymphatiques) présents dans les villosités intestinales, et non directement dans les capillaires sanguins. Ils rejoignent ensuite la circulation sanguine via le canal thoracique."
          },
          {
            type: 'true-false',
            statement: "Les fibres alimentaires sont des nutriments qui fournissent de l'énergie à l'organisme.",
            isTrue: false,
            explanation: "Faux. Les fibres alimentaires ne sont pas digestibles par les enzymes humaines et ne fournissent pas d'énergie. Leur rôle est mécanique : elles facilitent le transit intestinal, réduisent l'absorption des sucres rapides et des graisses, et nourrissent le microbiote intestinal."
          },
          {
            type: 'true-false',
            statement: "Un indice de masse corporelle (IMC) compris entre 18,5 et 25 est considéré comme normal.",
            isTrue: true,
            explanation: "Vrai. L'IMC se calcule en divisant le poids (en kg) par le carré de la taille (en m²). Un IMC entre 18,5 et 25 correspond à un poids normal. En dessous de 18,5 : insuffisance pondérale. Entre 25 et 30 : surpoids. Au-delà de 30 : obésité."
          }
        ]
      }
    ]
  },
  {
    id: 'sv-3e-ch3',
    subjectId: 'svt',
    grade: '3e',
    title: "La reproduction humaine et la contraception",
    description: "Comprendre les mécanismes de la reproduction humaine, du cycle menstruel, de la fécondation et des moyens de contraception",
    order: 3,
    lessons: [
      {
        id: 'sv-3e-ch3-l1',
        title: "Reproduction humaine, cycle menstruel, fécondation et contraception",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Les appareils reproducteurs",
            content: "L'appareil reproducteur masculin produit et achemine les spermatozoïdes :\n- Les testicules : produisent en continu des millions de spermatozoïdes à partir de la puberté (spermatogenèse), et sécrètent la testostérone.\n- Les voies génitales : épididyme (maturation), canaux déférents, urètre.\n- Les glandes annexes : vésicules séminales, prostate → sécrètent le liquide séminal.\n\nL'appareil reproducteur féminin produit les ovules et accueille l'embryon :\n- Les ovaires : contiennent les follicules qui produisent les ovules (ovogenèse) et sécrètent les hormones (œstrogènes, progestérone).\n- Les trompes de Fallope (ou utérines) : lieu de la fécondation ; acheminent l'ovule vers l'utérus.\n- L'utérus : organe musculaire où se développe l'embryon (grossesse).\n- Le vagin : voie de passage lors de l'accouchement et des rapports sexuels."
          },
          {
            type: 'keypoint',
            title: "Le cycle menstruel",
            content: "Le cycle menstruel dure en moyenne 28 jours (entre 21 et 35 jours selon les femmes), à partir de la puberté et jusqu'à la ménopause. Il est contrôlé par des hormones :\n\nPhase 1 — Phase folliculaire (j1 à j14) :\n- Les règles (menstruations) surviennent au début (j1 à j5).\n- Un follicule ovarien se développe et sécrète des œstrogènes.\n- L'endomètre (muqueuse utérine) se reconstruit et s'épaissit.\n\nPhase 2 — Ovulation (environ j14) :\n- Libération d'un ovule par l'ovaire (sous l'effet d'un pic de LH).\n- L'ovule peut être fécondé pendant 12 à 24 heures.\n\nPhase 3 — Phase lutéale (j14 à j28) :\n- Le corps jaune (ancien follicule) sécrète de la progestérone.\n- L'endomètre se prépare à accueillir un embryon.\n- Si absence de fécondation : le corps jaune se dégrade → chute des hormones → début des règles (j1 du cycle suivant)."
          },
          {
            type: 'definition',
            title: "La fécondation et le développement embryonnaire",
            content: "La fécondation est l'union d'un spermatozoïde et d'un ovule pour former une cellule-œuf (zygote), qui contient 46 chromosomes (23 + 23).\n\nLieu : les trompes de Fallope.\n\nÉtapes du développement :\n1. Fécondation (j1) : formation du zygote dans la trompe.\n2. Segmentation : divisions cellulaires successives → morula → blastocyste.\n3. Nidation (j6-j7) : implantation du blastocyste dans l'endomètre utérin.\n4. Période embryonnaire (semaine 3 à semaine 8) : mise en place de tous les organes (organogenèse).\n5. Période fœtale (semaine 9 à la naissance) : croissance et maturation des organes.\n6. Accouchement : en moyenne à 39 semaines d'aménorrhée (SA).\n\nDétermination du sexe chromosomique :\n- Fille : XX (un X de la mère + un X du père)\n- Garçon : XY (un X de la mère + un Y du père)"
          },
          {
            type: 'keypoint',
            title: "La contraception : principes et méthodes",
            content: "La contraception désigne l'ensemble des méthodes permettant d'éviter une grossesse non désirée. Elle agit sur différentes étapes :\n\n1. En empêchant l'ovulation :\n   - La pilule contraceptive (œstroprogestative ou microprogestative) : hormones de synthèse qui bloquent l'ovulation.\n   - L'implant contraceptif : bâtonnet placé sous la peau libérant de la progestérone.\n   - Le patch, l'anneau vaginal.\n\n2. En empêchant la fécondation :\n   - Le préservatif masculin ou féminin : seule méthode protégeant aussi contre les infections sexuellement transmissibles (IST).\n   - La cape cervicale, le diaphragme (barrière mécanique).\n   - Les spermicides (inactivent les spermatozoïdes).\n\n3. En empêchant la nidation :\n   - Le stérilet (DIU — dispositif intra-utérin) : modifie l'endomètre et empêche l'implantation de l'embryon.\n\n4. Contraception d'urgence :\n   - La pilule du lendemain : à prendre dans les 72 heures (idéalement 24 h) après un rapport non protégé. Elle retarde ou bloque l'ovulation."
          },
          {
            type: 'definition',
            title: "Les infections sexuellement transmissibles (IST)",
            content: "Les IST sont des infections qui se transmettent principalement lors de rapports sexuels non protégés. Les principales sont :\n\n- Le VIH (virus de l'immunodéficience humaine) : provoque le SIDA (syndrome d'immunodéficience acquise). Il n'existe pas de guérison, mais des traitements permettent de vivre longtemps avec le virus.\n- La chlamydiose : infection bactérienne fréquente, souvent asymptomatique.\n- La gonorrhée (« chaude-pisse ») : infection bactérienne.\n- L'herpès génital : infection virale chronique.\n- Les papillomavirus (HPV) : peuvent provoquer des verrues génitales et certains cancers (col de l'utérus). Un vaccin existe.\n- La syphilis : infection bactérienne grave en recrudescence.\n\nPrévention des IST : le préservatif (masculin ou féminin) est la seule méthode contraceptive qui protège également contre les IST. Le dépistage régulier est recommandé."
          },
          {
            type: 'warning',
            title: "Points essentiels pour le Brevet",
            content: "- L'ovulation a lieu environ au 14e jour d'un cycle de 28 jours.\n- La fécondation se produit dans les trompes de Fallope.\n- La nidation est l'implantation du blastocyste dans l'endomètre utérin (environ j6-j7 après la fécondation).\n- La pilule agit principalement en bloquant l'ovulation.\n- Le préservatif est le seul moyen contraceptif qui protège contre les IST.\n- Le sexe de l'enfant est déterminé par le chromosome sexuel du spermatozoïde (X → fille ; Y → garçon)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-3e-ch3-q1',
        title: "Quiz : La reproduction humaine et la contraception",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Où se produit la fécondation chez la femme ?",
            options: [
              "Dans l'ovaire",
              "Dans l'utérus",
              "Dans les trompes de Fallope",
              "Dans le vagin"
            ],
            correctAnswer: 2,
            explanation: "La fécondation — c'est-à-dire la rencontre et la fusion d'un spermatozoïde et d'un ovule pour former un zygote — se produit dans les trompes de Fallope (trompes utérines). L'ovule ne peut être fécondé que pendant 12 à 24 heures après l'ovulation."
          },
          {
            id: 'q2',
            question: "Qu'est-ce que la nidation ?",
            options: [
              "La libération d'un ovule par l'ovaire.",
              "La rencontre du spermatozoïde et de l'ovule.",
              "L'implantation du blastocyste dans la muqueuse utérine (endomètre).",
              "La formation des spermatozoïdes dans les testicules."
            ],
            correctAnswer: 2,
            explanation: "La nidation est l'implantation du blastocyste (embryon au stade d'environ 5-7 jours) dans la muqueuse utérine (endomètre). Elle survient environ 6 à 7 jours après la fécondation. Sans nidation, la grossesse ne peut pas se poursuivre."
          },
          {
            id: 'q3',
            question: "Quelle est la SEULE méthode contraceptive qui protège également contre les infections sexuellement transmissibles (IST) ?",
            options: [
              "La pilule contraceptive",
              "Le stérilet (DIU)",
              "Le préservatif",
              "L'implant contraceptif"
            ],
            correctAnswer: 2,
            explanation: "Le préservatif (masculin ou féminin) est la seule méthode contraceptive qui protège à la fois contre une grossesse non désirée ET contre les IST (dont le VIH). Les autres méthodes (pilule, stérilet, implant) préviennent uniquement la grossesse."
          },
          {
            id: 'q4',
            question: "Quel chromosome sexuel est apporté par le spermatozoïde pour que l'enfant soit une fille ?",
            options: ["Chromosome Y", "Chromosome X", "Chromosome X ou Y (hasard)", "Chromosome XX"],
            correctAnswer: 1,
            explanation: "Les spermatozoïdes portent soit un chromosome X (→ fille si il féconde l'ovule), soit un chromosome Y (→ garçon). Les ovules portent toujours un chromosome X. Si le spermatozoïde apporte un X : enfant XX (fille). S'il apporte un Y : enfant XY (garçon)."
          },
          {
            id: 'q5',
            question: "À quel moment du cycle menstruel (28 jours) l'ovulation se produit-elle généralement ?",
            options: ["Jour 1", "Jour 7", "Jour 14", "Jour 28"],
            correctAnswer: 2,
            explanation: "Dans un cycle de 28 jours, l'ovulation se produit généralement autour du 14e jour. C'est le moment où un pic de LH (hormone lutéinisante) déclenche la libération d'un ovule par l'ovaire. L'ovule est alors fécondable pendant 12 à 24 heures."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-3e-ch3-e1',
        title: "Vrai ou Faux : La reproduction et la contraception",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La pilule contraceptive protège contre les infections sexuellement transmissibles.",
            isTrue: false,
            explanation: "Faux. La pilule contraceptive agit sur le cycle hormonal de la femme pour bloquer l'ovulation, mais elle ne protège pas contre les IST. Seul le préservatif (masculin ou féminin) offre une protection efficace contre les IST, y compris le VIH."
          },
          {
            type: 'true-false',
            statement: "Les testicules produisent à la fois les spermatozoïdes et la testostérone.",
            isTrue: true,
            explanation: "Vrai. Les testicules ont deux fonctions : la spermatogenèse (production continue de spermatozoïdes) et la sécrétion de testostérone (hormone sexuelle masculine responsable du développement des caractères sexuels secondaires et de la libido)."
          },
          {
            type: 'true-false',
            statement: "Un fœtus au caryotype XY sera une fille.",
            isTrue: false,
            explanation: "Faux. Un caryotype XY correspond à un individu de sexe masculin (garçon). Le chromosome Y, présent dans le spermatozoïde paternel, détermine le développement de l'appareil reproducteur masculin. Un caryotype XX correspond à une fille."
          },
          {
            type: 'true-false',
            statement: "La pilule du lendemain doit être prise dans les 72 heures suivant un rapport non protégé.",
            isTrue: true,
            explanation: "Vrai. La contraception d'urgence (pilule du lendemain) est plus efficace prise le plus tôt possible après le rapport non protégé, idéalement dans les 24 heures. Son efficacité diminue avec le temps mais reste possible jusqu'à 72 heures (3 jours)."
          }
        ]
      }
    ]
  },
  {
    id: 'sv-3e-ch4',
    subjectId: 'svt',
    grade: '3e',
    title: "Le développement durable et l'environnement",
    description: "Comprendre les enjeux du développement durable, l'impact des activités humaines sur l'environnement et les solutions pour préserver la planète",
    order: 4,
    lessons: [
      {
        id: 'sv-3e-ch4-l1',
        title: "Développement durable, biodiversité et impact des activités humaines",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Le développement durable : définition",
            content: "Le développement durable est défini par le rapport Brundtland (1987) de l'ONU comme « un développement qui répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs ».\n\nIl repose sur trois piliers interdépendants :\n- Le pilier économique : produire des richesses tout en assurant leur juste répartition.\n- Le pilier social : garantir l'accès aux besoins fondamentaux (santé, éducation, alimentation) pour tous.\n- Le pilier environnemental : préserver les ressources naturelles, la biodiversité et les équilibres écologiques.\n\nL'Agenda 2030 de l'ONU (2015) a défini 17 Objectifs de développement durable (ODD) pour orienter les politiques mondiales : lutte contre la pauvreté, accès à l'eau, énergie propre, lutte contre le changement climatique, etc."
          },
          {
            type: 'keypoint',
            title: "Le changement climatique",
            content: "Le changement climatique désigne les modifications à long terme des températures et des régimes météorologiques à l'échelle planétaire.\n\nCauses :\n- L'augmentation des gaz à effet de serre (GES) dans l'atmosphère, principalement le CO₂ (dioxyde de carbone), le méthane (CH₄) et le protoxyde d'azote (N₂O).\n- Ces GES sont émis par la combustion des énergies fossiles (charbon, pétrole, gaz naturel), la déforestation, l'agriculture intensive et l'industrie.\n\nConséquences observées :\n- Hausse des températures moyennes mondiales (+ 1,1 °C depuis l'ère préindustrielle).\n- Fonte des glaces polaires et des glaciers → élévation du niveau des mers.\n- Multiplication des événements météorologiques extrêmes (canicules, sécheresses, inondations, cyclones).\n- Perturbation des écosystèmes et des cycles biologiques (floraison précoce, migrations modifiées).\n\nAccord de Paris (COP21, 2015) : 196 pays s'engagent à limiter le réchauffement à +1,5 °C / +2 °C d'ici 2100."
          },
          {
            type: 'definition',
            title: "La biodiversité : définition et menaces",
            content: "La biodiversité désigne la variété du vivant à trois niveaux :\n- La diversité des espèces : nombre d'espèces différentes dans un milieu.\n- La diversité génétique : variabilité génétique au sein d'une espèce.\n- La diversité des écosystèmes : variété des milieux de vie (forêts, océans, prairies, zones humides...).\n\nÉtat actuel : la 6e extinction de masse est en cours. Le taux d'extinction des espèces est 100 à 1 000 fois supérieur au taux naturel.\n\nPrincipales menaces sur la biodiversité (les « 5 pressions » — IPBES) :\n1. Destruction et fragmentation des habitats (déforestation, urbanisation, agriculture intensive).\n2. Surexploitation des ressources naturelles (pêche, chasse, prélèvements).\n3. Pollutions (pesticides, plastiques, nitrates).\n4. Espèces invasives (espèces introduites qui perturbent les écosystèmes locaux).\n5. Changement climatique (déplacement des aires de répartition, stress thermique)."
          },
          {
            type: 'keypoint',
            title: "La pollution et ses impacts",
            content: "La pollution désigne l'introduction dans un milieu naturel de substances nuisibles qui perturbent les équilibres écologiques.\n\nPrincipaux types de pollution :\n- Pollution atmosphérique : particules fines (PM2,5), dioxyde d'azote (NO₂), ozone troposphérique. Responsable de maladies respiratoires et de près de 40 000 décès prématurés par an en France.\n- Pollution des eaux : nitrates (engrais agricoles), pesticides, médicaments, microplastiques. Entraîne l'eutrophisation (prolifération d'algues qui asphyxie les milieux aquatiques).\n- Pollution des sols : produits chimiques industriels, déchets plastiques, métaux lourds.\n- Pollution lumineuse et sonore : perturbent les comportements animaux (migration, reproduction).\n\nLes microplastiques : fragments de plastique < 5 mm. Ils s'accumulent dans les chaînes alimentaires (bioaccumulation) et ont été retrouvés dans le sang humain, les poumons et le placenta."
          },
          {
            type: 'keypoint',
            title: "Les énergies renouvelables et les solutions",
            content: "Face au changement climatique et à l'épuisement des ressources fossiles, la transition énergétique est indispensable.\n\nÉnergies fossiles (non renouvelables) : charbon, pétrole, gaz naturel → émettent du CO₂ lors de leur combustion.\n\nÉnergies renouvelables (inépuisables à l'échelle humaine) :\n- Énergie solaire (panneaux photovoltaïques, centrales solaires).\n- Énergie éolienne (éoliennes terrestres et offshore).\n- Énergie hydraulique (barrages, turbines sur cours d'eau).\n- Énergie de la biomasse (bois, biogaz, biocarburants).\n- Énergie géothermique (chaleur de la Terre).\n- Énergie marémotrice (force des marées).\n\nAutres solutions :\n- Économies d'énergie et efficacité énergétique.\n- Agriculture biologique et raisonnée.\n- Économie circulaire : réduire, réutiliser, recycler.\n- Reboisement et protection des espaces naturels.\n- Modes de transport durables (transports en commun, vélo, voiture électrique)."
          },
          {
            type: 'warning',
            title: "Points essentiels pour le Brevet",
            content: "- Le développement durable articule 3 piliers : économique, social, environnemental.\n- Les principaux GES sont le CO₂ (combustion) et le CH₄ (agriculture, élevage).\n- La biodiversité est menacée par 5 facteurs : destruction des habitats, surexploitation, pollution, espèces invasives, changement climatique.\n- L'Accord de Paris (2015) vise à limiter le réchauffement à +1,5 °C ou +2 °C.\n- Les énergies renouvelables (solaire, éolien, hydraulique) ne produisent pas de CO₂ lors de leur utilisation.\n- L'eutrophisation est causée par l'excès de nitrates qui entraîne une prolifération d'algues asphyxiant les milieux aquatiques."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-3e-ch4-q1',
        title: "Quiz : Le développement durable et l'environnement",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Combien de piliers compose le développement durable ?",
            options: ["2 piliers", "3 piliers", "4 piliers", "5 piliers"],
            correctAnswer: 1,
            explanation: "Le développement durable repose sur 3 piliers interdépendants : le pilier économique (produire des richesses), le pilier social (satisfaire les besoins humains fondamentaux) et le pilier environnemental (préserver les ressources naturelles et les écosystèmes)."
          },
          {
            id: 'q2',
            question: "Quel gaz est le principal responsable du renforcement de l'effet de serre d'origine humaine ?",
            options: ["L'oxygène (O₂)", "L'azote (N₂)", "Le dioxyde de carbone (CO₂)", "L'argon (Ar)"],
            correctAnswer: 2,
            explanation: "Le dioxyde de carbone (CO₂) est le principal gaz à effet de serre d'origine humaine. Il est émis lors de la combustion des énergies fossiles (charbon, pétrole, gaz), de la déforestation et de certains procédés industriels. Sa concentration dans l'atmosphère a augmenté de 50 % depuis l'ère préindustrielle."
          },
          {
            id: 'q3',
            question: "Qu'est-ce que l'eutrophisation ?",
            options: [
              "La hausse des températures des océans due au changement climatique.",
              "La prolifération excessive d'algues dans un milieu aquatique due à un apport trop important de nutriments (nitrates, phosphates), qui asphyxie le milieu.",
              "L'extinction d'espèces marines causée par la pêche intensive.",
              "La transformation des forêts en terres agricoles."
            ],
            correctAnswer: 1,
            explanation: "L'eutrophisation est un phénomène de dégradation d'un milieu aquatique causé par l'excès de nutriments (nitrates et phosphates, provenant souvent des engrais agricoles et des eaux usées). Cela entraîne une prolifération d'algues qui consomment tout l'oxygène dissous, asphyxiant la faune et la flore aquatiques."
          },
          {
            id: 'q4',
            question: "Lequel de ces éléments N'est PAS une énergie renouvelable ?",
            options: ["L'énergie solaire", "L'énergie éolienne", "Le charbon", "L'énergie hydraulique"],
            correctAnswer: 2,
            explanation: "Le charbon est une énergie fossile (non renouvelable), formée sur des millions d'années à partir de matières organiques. Sa combustion produit du CO₂ et des polluants. L'énergie solaire, éolienne et hydraulique sont des énergies renouvelables car leurs sources (soleil, vent, eau) sont inépuisables à l'échelle humaine."
          },
          {
            id: 'q5',
            question: "Quelle est la principale menace pour la biodiversité selon les scientifiques ?",
            options: [
              "Les espèces invasives",
              "La destruction et la fragmentation des habitats naturels",
              "La surpêche",
              "La pollution lumineuse"
            ],
            correctAnswer: 1,
            explanation: "Selon l'IPBES (Plateforme intergouvernementale sur la biodiversité), la destruction et la fragmentation des habitats naturels (déforestation, urbanisation, agriculture intensive) constituent la principale menace pour la biodiversité mondiale, avant la surexploitation, les pollutions, les espèces invasives et le changement climatique."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-3e-ch4-e1',
        title: "Vrai ou Faux : Le développement durable et l'environnement",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "L'Accord de Paris (COP21, 2015) vise à limiter le réchauffement climatique à +1,5 °C ou +2 °C par rapport aux niveaux préindustriels.",
            isTrue: true,
            explanation: "Vrai. L'Accord de Paris, signé en décembre 2015 lors de la COP21 et ratifié par 196 pays, fixe l'objectif de maintenir le réchauffement climatique « bien en dessous de 2 °C » et de poursuivre les efforts pour le limiter à 1,5 °C d'ici la fin du siècle."
          },
          {
            type: 'true-false',
            statement: "Les microplastiques sont des fragments de plastique de plus de 5 cm qui flottent à la surface des océans.",
            isTrue: false,
            explanation: "Faux. Les microplastiques sont des fragments de plastique de MOINS de 5 mm (pas 5 cm). Ils proviennent de la dégradation des plastiques plus grands, des microbilles de cosmétiques et des fibres synthétiques des textiles. On les retrouve partout : dans les océans, les sols, l'air, et même dans le sang humain."
          },
          {
            type: 'true-false',
            statement: "La déforestation est une des principales causes de la perte de biodiversité.",
            isTrue: true,
            explanation: "Vrai. La déforestation (destruction des forêts pour l'agriculture, l'élevage, l'exploitation du bois) est l'une des principales causes de la disparition des espèces. Les forêts tropicales abritent environ 50 % des espèces terrestres connues. Leur destruction détruit des habitats irremplaçables."
          },
          {
            type: 'true-false',
            statement: "L'énergie éolienne produit du CO₂ pendant son fonctionnement.",
            isTrue: false,
            explanation: "Faux. L'énergie éolienne (produite par les éoliennes grâce à la force du vent) ne produit pas de CO₂ lors de son fonctionnement. Elle fait partie des énergies renouvelables propres. Du CO₂ est émis lors de la fabrication et du transport des éoliennes, mais la quantité est très faible comparée aux énergies fossiles."
          }
        ]
      }
    ]
  }
];
