import type { Chapter } from '../../types';

export const svt4e: Chapter[] = [
  {
    id: 'sv-4e-ch1',
    subjectId: 'svt',
    grade: '4e',
    title: 'La reproduction et la sexualité',
    description: "Comprendre la puberté, la reproduction humaine et les mécanismes biologiques associés",
    order: 1,
    lessons: [
      {
        id: 'sv-4e-ch1-l1',
        title: "La puberté et la reproduction humaine",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'La puberté',
            content: "La puberté est la période de transition entre l'enfance et l'âge adulte au cours de laquelle l'organisme se transforme et devient capable de se reproduire. Elle est déclenchée par des hormones sécrétées par le cerveau et les glandes sexuelles."
          },
          {
            type: 'keypoint',
            title: "Les transformations à la puberté",
            content: "Chez la fille (entre 10 et 14 ans environ) :\n- Développement des seins\n- Élargissement du bassin\n- Apparition des poils pubiens et axillaires\n- Début des règles (ménarche)\n- Sécrétion d'œstrogènes par les ovaires\n\nChez le garçon (entre 11 et 15 ans environ) :\n- Augmentation de la taille des testicules et du pénis\n- Mue de la voix\n- Apparition des poils pubiens, axillaires et faciaux\n- Premières éjaculations\n- Sécrétion de testostérone par les testicules"
          },
          {
            type: 'keypoint',
            title: "Les organes reproducteurs",
            content: "Appareil reproducteur féminin :\n- Ovaires : produisent les ovules (gamètes femelles) et les hormones féminines (œstrogènes, progestérone)\n- Trompes de Fallope : conduisent l'ovule vers l'utérus\n- Utérus : organe creux où se développe l'embryon\n- Vagin : canal reliant l'utérus à l'extérieur\n\nAppareil reproducteur masculin :\n- Testicules : produisent les spermatozoïdes (gamètes mâles) et la testostérone\n- Épididyme : lieu de maturation des spermatozoïdes\n- Canaux déférents : transportent les spermatozoïdes\n- Vésicules séminales et prostate : produisent le liquide séminal"
          },
          {
            type: 'definition',
            title: 'La fécondation',
            content: "La fécondation est l'union d'un spermatozoïde et d'un ovule. Elle se produit dans les trompes de Fallope. La cellule-œuf (zygote) ainsi formée contient 46 chromosomes (23 provenant de chaque gamète)."
          },
          {
            type: 'keypoint',
            title: "Le cycle menstruel",
            content: "Le cycle menstruel dure en moyenne 28 jours chez la femme adulte :\n- Jours 1-5 : règles (élimination de la muqueuse utérine)\n- Jours 6-13 : phase folliculaire (croissance d'un follicule dans l'ovaire)\n- Jour 14 (environ) : ovulation (libération d'un ovule)\n- Jours 15-28 : phase lutéale (l'utérus se prépare à accueillir un embryon)\n\nSi l'ovule n'est pas fécondé, les règles surviennent et un nouveau cycle commence."
          },
          {
            type: 'keypoint',
            title: "La grossesse et le développement de l'embryon",
            content: "Après la fécondation :\n- Le zygote se divise et forme l'embryon.\n- L'embryon s'implante dans la muqueuse utérine (nidation).\n- Le placenta se forme : il assure les échanges de nutriments, d'oxygène et de déchets entre la mère et l'embryon.\n- La grossesse dure environ 9 mois (38-40 semaines).\n- On parle de fœtus à partir de la 8e semaine de grossesse."
          },
          {
            type: 'example',
            title: "Rôle des hormones",
            content: "Les hormones sont des messagers chimiques sécrétés par des glandes :\n- La FSH et la LH (sécrétées par l'hypophyse) contrôlent le cycle menstruel et la production de gamètes.\n- Les œstrogènes (ovaires) féminisent l'organisme et régulent le cycle.\n- La testostérone (testicules) masculinise l'organisme et stimule la production de spermatozoïdes.\n- La progestérone prépare l'utérus à la nidation."
          },
          {
            type: 'warning',
            title: "Points clés à retenir",
            content: "- Gamète femelle = ovule ; gamète mâle = spermatozoïde.\n- La fécondation a lieu dans les trompes de Fallope (et non dans l'utérus).\n- Un ovule n'est viable que 24 h après l'ovulation ; un spermatozoïde peut survivre 2 à 3 jours dans les voies génitales féminines.\n- Le placenta ne mélange pas le sang de la mère et celui de l'embryon."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-4e-ch1-q1',
        title: "Quiz : La reproduction et la sexualité",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Où se produit la fécondation chez la femme ?",
            options: ["Dans l'utérus", "Dans les trompes de Fallope", "Dans les ovaires", "Dans le vagin"],
            correctAnswer: 1,
            explanation: "La fécondation a lieu dans les trompes de Fallope, où l'ovule libéré lors de l'ovulation rencontre un spermatozoïde."
          },
          {
            id: 'q2',
            question: "Quelle hormone est principalement sécrétée par les testicules lors de la puberté ?",
            options: ["La progestérone", "Les œstrogènes", "La testostérone", "La FSH"],
            correctAnswer: 2,
            explanation: "La testostérone est l'hormone masculine sécrétée par les testicules. Elle est responsable des transformations observées chez le garçon à la puberté."
          },
          {
            id: 'q3',
            question: "Combien de chromosomes contient la cellule-œuf (zygote) après la fécondation ?",
            options: ['23', '46', '92', '22'],
            correctAnswer: 1,
            explanation: "Chaque gamète (ovule et spermatozoïde) contient 23 chromosomes. Après la fécondation, le zygote contient 23 + 23 = 46 chromosomes."
          },
          {
            id: 'q4',
            question: "Quel est le rôle du placenta pendant la grossesse ?",
            options: [
              "Produire des gamètes",
              "Assurer les échanges de nutriments et de gaz entre la mère et l'embryon",
              "Déclencher l'ovulation",
              "Stocker les hormones féminines"
            ],
            correctAnswer: 1,
            explanation: "Le placenta est l'organe qui assure les échanges entre la mère et l'embryon : il lui apporte les nutriments et le dioxygène, et élimine ses déchets, sans que les sangs se mélangent."
          },
          {
            id: 'q5',
            question: "Lors du cycle menstruel, à quel moment environ se produit l'ovulation ?",
            options: ["Jour 1", "Jour 7", "Jour 14", "Jour 28"],
            correctAnswer: 2,
            explanation: "Dans un cycle de 28 jours, l'ovulation se produit généralement vers le 14e jour. C'est le moment où un ovule est libéré par l'ovaire."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-4e-ch1-e1',
        title: "Vrai ou Faux : La reproduction humaine",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La fécondation a lieu dans l'utérus.",
            isTrue: false,
            explanation: "La fécondation se produit dans les trompes de Fallope. L'ovule fécondé migre ensuite vers l'utérus pour s'y implanter (nidation)."
          },
          {
            type: 'true-false',
            statement: "Les ovaires produisent les ovules et les œstrogènes.",
            isTrue: true,
            explanation: "Les ovaires ont une double fonction : produire les ovules (gamètes femelles) et sécréter les hormones féminines comme les œstrogènes et la progestérone."
          },
          {
            type: 'true-false',
            statement: "Le placenta mélange le sang de la mère et celui du fœtus.",
            isTrue: false,
            explanation: "Le sang de la mère et celui du fœtus ne se mélangent jamais. Le placenta assure les échanges par diffusion à travers une fine membrane, sans contact direct entre les deux sangs."
          },
          {
            type: 'true-false',
            statement: "La puberté est déclenchée par la sécrétion d'hormones.",
            isTrue: true,
            explanation: "La puberté est initiée par l'hypothalamus et l'hypophyse (dans le cerveau) qui sécrètent des hormones stimulant les glandes sexuelles (testicules et ovaires) à produire leurs propres hormones."
          }
        ]
      }
    ]
  },
  {
    id: 'sv-4e-ch2',
    subjectId: 'svt',
    grade: '4e',
    title: "La génétique et l'hérédité",
    description: "Comprendre comment les caractères héréditaires se transmettent de génération en génération via les gènes et les chromosomes",
    order: 2,
    lessons: [
      {
        id: 'sv-4e-ch2-l1',
        title: "Gènes, chromosomes et transmission des caractères héréditaires",
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Pourquoi ressemble-t-on à nos parents ? Pourquoi certaines maladies se transmettent-elles de génération en génération ? La génétique, science de l'hérédité, répond à ces questions en étudiant les gènes, les chromosomes et les mécanismes de transmission des informations biologiques. Ces découvertes, initiées par Gregor Mendel au XIXe siècle et révolutionnées par la découverte de la structure de l'ADN en 1953, ont transformé la médecine et notre compréhension du vivant."
          },
          {
            type: 'definition',
            title: "Les notions fondamentales : ADN, gènes et chromosomes",
            content: "L'ADN (acide désoxyribonucléique) est la molécule qui contient toutes les informations génétiques d'un organisme. Il est présent dans le noyau de chaque cellule.\n\n- Un gène est un segment d'ADN qui code pour la fabrication d'une protéine déterminée. Chaque gène est responsable d'un ou plusieurs caractères héréditaires (couleur des yeux, groupe sanguin, etc.).\n- Les chromosomes sont des structures présentes dans le noyau cellulaire constituées d'ADN enroulé autour de protéines (les histones). Ils portent les gènes.\n- Les cellules humaines contiennent 46 chromosomes organisés en 23 paires. Ces paires sont homologues : chaque chromosome d'une paire contient les mêmes gènes que son homologue, mais avec des versions différentes possibles (allèles).\n- La 23e paire est la paire de chromosomes sexuels : XX chez la femme, XY chez l'homme."
          },
          {
            type: 'definition',
            title: "Allèles, génotype et phénotype",
            content: "Un allèle est une version différente d'un même gène. Par exemple, le gène qui détermine la couleur des yeux peut exister sous forme d'allèle « yeux marrons » ou « yeux bleus ».\n\n- Le génotype est l'ensemble des allèles qu'un individu possède pour un gène donné (ce qui est écrit dans l'ADN). Il n'est pas directement visible.\n  Exemple : pour le groupe sanguin ABO, un individu peut être AA, AO, BB, BO, AB ou OO.\n\n- Le phénotype est l'expression visible (ou mesurable) du génotype : la couleur des yeux, le groupe sanguin, la forme du nez...\n  Le phénotype peut être influencé par l'environnement : un jumeau identique (même génotype) peut développer des maladies différentes selon son mode de vie.\n\n- Un allèle est dominant s'il s'exprime dans le phénotype même en présence d'un seul exemplaire (noté A).\n- Un allèle est récessif s'il ne s'exprime que lorsqu'il est présent en double exemplaire (noté a)."
          },
          {
            type: 'keypoint',
            title: "La méiose et la transmission des chromosomes",
            content: "Les gamètes (ovules et spermatozoïdes) sont des cellules particulières car elles ne contiennent que 23 chromosomes (une seule copie de chaque paire), au lieu de 46. Cette réduction est réalisée par la méiose.\n\nLors de la fécondation :\n- L'ovule apporte 23 chromosomes (dont un chromosome sexuel X).\n- Le spermatozoïde apporte 23 chromosomes (dont un chromosome sexuel X ou Y).\n- Le zygote reconstitue les 46 chromosomes (23 paires) : il possède alors deux allèles pour chaque gène, un d'origine maternelle et un d'origine paternelle.\n\nC'est pourquoi chaque individu hérite de la moitié de ses caractères de sa mère et de l'autre moitié de son père.\n\nDétermination du sexe :\n- Si le spermatozoïde porteur du chromosome Y féconde l'ovule → XY → garçon.\n- Si le spermatozoïde porteur du chromosome X féconde l'ovule → XX → fille.\n→ C'est donc le spermatozoïde du père qui détermine le sexe de l'enfant."
          },
          {
            type: 'keypoint',
            title: "Les maladies génétiques héréditaires",
            content: "Certaines maladies sont dues à des anomalies dans les gènes ou les chromosomes. Elles peuvent être :\n\n1. Monogéniques : causées par la mutation d'un seul gène.\n   - La mucoviscidose (allèle récessif) : maladie pulmonaire grave. Les parents peuvent être porteurs sains (un seul allèle muté) sans être malades.\n   - La drépanocytose (allèle récessif) : anomalie des globules rouges, fréquente en Afrique subsaharienne.\n   - La myopathie de Duchenne (liée au chromosome X).\n\n2. Chromosomiques : causées par une anomalie dans le nombre ou la structure des chromosomes.\n   - La trisomie 21 (syndrome de Down) : présence de trois chromosomes 21 au lieu de deux, due à une erreur lors de la méiose.\n\nLes tests génétiques permettent aujourd'hui de détecter la présence de certains allèles pathologiques, avant ou après la naissance (diagnostic prénatal)."
          },
          {
            type: 'example',
            title: "Exemple d'application : hérédité de la couleur des yeux",
            content: "Simplifions l'hérédité de la couleur des yeux (modèle simplifié) :\n- Allèle B (yeux marrons) : dominant\n- Allèle b (yeux bleus) : récessif\n\nSi les deux parents ont le génotype Bb (yeux marrons, porteurs de l'allèle bleu) :\n→ Un enfant sur quatre aura le génotype bb (yeux bleus).\n→ Trois enfants sur quatre auront des yeux marrons (génotypes BB ou Bb).\n\nCeci explique pourquoi deux parents aux yeux marrons peuvent avoir un enfant aux yeux bleus, si tous deux transmettent leur allèle récessif b."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-4e-ch2-q1',
        title: "Quiz : La génétique et l'hérédité",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Combien de chromosomes contient une cellule humaine normale (non reproductive) ?",
            options: ["23", "44", "46", "48"],
            correctAnswer: 2,
            explanation: "Les cellules somatiques (non reproductrices) humaines contiennent 46 chromosomes organisés en 23 paires homologues. Les gamètes (ovules et spermatozoïdes) n'en contiennent que 23."
          },
          {
            id: 'q2',
            question: "Qu'est-ce qu'un allèle ?",
            options: [
              "Un chromosome entier.",
              "Une version différente d'un même gène.",
              "Une protéine fabriquée par une cellule.",
              "Un segment d'ADN qui ne code pour aucun caractère."
            ],
            correctAnswer: 1,
            explanation: "Un allèle est l'une des formes possibles d'un même gène. Par exemple, pour le gène de la couleur des yeux, il existe un allèle « marron » et un allèle « bleu ». Chaque individu possède deux allèles pour chaque gène (un d'origine maternelle, un d'origine paternelle)."
          },
          {
            id: 'q3',
            question: "Qu'est-ce qui détermine le sexe biologique d'un enfant ?",
            options: [
              "La température à laquelle l'ovule a été fécondé.",
              "Le chromosome sexuel apporté par l'ovule de la mère.",
              "Le chromosome sexuel apporté par le spermatozoïde du père.",
              "Le génotype de la mère uniquement."
            ],
            correctAnswer: 2,
            explanation: "Tous les ovules contiennent un chromosome X. Les spermatozoïdes portent soit un chromosome X, soit un chromosome Y. Si un spermatozoïde X féconde l'ovule → XX (fille) ; si un spermatozoïde Y féconde l'ovule → XY (garçon). C'est donc le père qui détermine le sexe de l'enfant."
          },
          {
            id: 'q4',
            question: "La trisomie 21 est causée par :",
            options: [
              "La mutation d'un seul gène sur le chromosome 21.",
              "La présence de trois chromosomes 21 au lieu de deux.",
              "L'absence d'un chromosome 21.",
              "Une infection virale pendant la grossesse."
            ],
            correctAnswer: 1,
            explanation: "La trisomie 21 (syndrome de Down) est une anomalie chromosomique : l'individu possède trois exemplaires du chromosome 21 au lieu de deux, en raison d'une erreur lors de la division cellulaire (méiose)."
          },
          {
            id: 'q5',
            question: "Quelle est la différence entre génotype et phénotype ?",
            options: [
              "Le génotype est visible, le phénotype est invisible.",
              "Le génotype est l'ensemble des allèles d'un individu ; le phénotype est l'expression visible de ces allèles.",
              "Le génotype concerne les animaux, le phénotype concerne les végétaux.",
              "Il n'y a aucune différence, ce sont deux mots synonymes."
            ],
            correctAnswer: 1,
            explanation: "Le génotype est l'information génétique (les allèles présents dans l'ADN), invisible à l'œil nu. Le phénotype est l'expression observable de cette information (couleur des yeux, groupe sanguin...). Le phénotype peut aussi être influencé par l'environnement."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-4e-ch2-e1',
        title: "Vrai ou Faux : La génétique et l'hérédité",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Chaque cellule humaine contient 46 chromosomes, sauf les gamètes qui n'en contiennent que 23.",
            isTrue: true,
            explanation: "Vrai. Les cellules somatiques (non reproductrices) humaines contiennent 46 chromosomes (23 paires). Les gamètes (ovules et spermatozoïdes) sont produits par méiose et ne contiennent que 23 chromosomes, ce qui permet de retrouver 46 chromosomes après la fécondation."
          },
          {
            type: 'true-false',
            statement: "Un allèle récessif s'exprime dans le phénotype même lorsqu'un seul exemplaire est présent.",
            isTrue: false,
            explanation: "Faux. Un allèle récessif ne s'exprime dans le phénotype que s'il est présent en double exemplaire (homozygote récessif). S'il est en présence d'un allèle dominant, c'est ce dernier qui s'exprime. Un individu porteur d'un seul allèle récessif est appelé porteur sain."
          },
          {
            type: 'true-false',
            statement: "L'ADN est présent uniquement dans les gamètes.",
            isTrue: false,
            explanation: "Faux. L'ADN est présent dans le noyau de TOUTES les cellules de l'organisme (à l'exception des globules rouges matures qui n'ont pas de noyau). Chaque cellule somatique contient l'intégralité du génome de l'individu."
          },
          {
            type: 'true-false',
            statement: "Deux parents aux yeux marrons peuvent avoir un enfant aux yeux bleus si tous deux sont porteurs de l'allèle récessif.",
            isTrue: true,
            explanation: "Vrai. Si les deux parents ont le génotype Bb (un allèle dominant B « marron » et un allèle récessif b « bleu »), il y a une probabilité d'un sur quatre que l'enfant hérite des deux allèles b (génotype bb) et ait donc les yeux bleus."
          },
          {
            type: 'true-false',
            statement: "La mucoviscidose est une maladie génétique due à une anomalie chromosomique (nombre de chromosomes anormal).",
            isTrue: false,
            explanation: "Faux. La mucoviscidose est une maladie génétique monogénique : elle est causée par la mutation d'un seul gène (le gène CFTR), et non par une anomalie du nombre de chromosomes. Les maladies dues à une anomalie du nombre de chromosomes incluent la trisomie 21."
          }
        ]
      }
    ]
  },
  {
    id: 'sv-4e-ch3',
    subjectId: 'svt',
    grade: '4e',
    title: "L'énergie et l'alimentation",
    description: "Comprendre les besoins énergétiques de l'organisme, le rôle des nutriments et l'importance d'une alimentation équilibrée",
    order: 3,
    lessons: [
      {
        id: 'sv-4e-ch3-l1',
        title: "Besoins énergétiques, nutriments et alimentation équilibrée",
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Notre organisme a besoin d'énergie pour fonctionner en permanence : pour se déplacer, maintenir sa température corporelle, assurer les battements du cœur, fabriquer de nouvelles cellules ou encore permettre le fonctionnement du cerveau. Cette énergie provient de l'alimentation, qui doit être suffisante en quantité et équilibrée en qualité pour couvrir tous les besoins du corps."
          },
          {
            type: 'definition',
            title: "Les nutriments et leurs rôles",
            content: "Les aliments sont composés de nutriments, des substances absorbées par l'organisme après la digestion. On distingue :\n\n1. Les glucides (ou sucres) : principale source d'énergie rapide de l'organisme.\n   - Sucres simples (glucose, fructose) : assimilation rapide → fruits, sucre.\n   - Sucres complexes (amidon) : assimilation lente → pain, pâtes, riz, pommes de terre.\n\n2. Les lipides (ou graisses) : source d'énergie de réserve, constituants des membranes cellulaires.\n   - Acides gras saturés : beurre, viande grasse (à limiter).\n   - Acides gras insaturés : huiles végétales, poissons gras, noix (bénéfiques pour le cœur).\n\n3. Les protéines : constituants des muscles, enzymes, hormones, anticorps.\n   - Protéines animales : viande, poisson, œufs, produits laitiers.\n   - Protéines végétales : légumineuses (lentilles, pois chiches, soja).\n\n4. Les vitamines et minéraux : molécules indispensables en faible quantité.\n   - Vitamine C (agrumes, kiwi) : défenses immunitaires.\n   - Calcium (produits laitiers, brocolis) : solidité des os et des dents.\n   - Fer (viande rouge, légumineuses) : transport de l'oxygène par les globules rouges.\n\n5. Les fibres alimentaires : non digérées, mais essentielles au bon fonctionnement du transit intestinal.\n   - Sources : légumes, fruits, céréales complètes, légumineuses.\n\n6. L'eau : indispensable à toutes les réactions chimiques de l'organisme. Besoin quotidien : 1,5 à 2 litres."
          },
          {
            type: 'keypoint',
            title: "Les besoins énergétiques et les apports caloriques",
            content: "L'énergie contenue dans les aliments est mesurée en kilocalories (kcal) ou en kilojoules (kJ).\n1 kcal = 4,18 kJ\n\nApports énergétiques des macronutriments :\n- 1 g de glucides → 4 kcal\n- 1 g de protéines → 4 kcal\n- 1 g de lipides → 9 kcal\n\nBesoins énergétiques journaliers recommandés :\n- Adolescent (collège) : environ 2 200 à 2 500 kcal/jour.\n- Adulte sédentaire : environ 2 000 kcal/jour.\n- Adulte actif ou sportif : 2 500 à 3 000 kcal/jour.\n\nCes besoins varient selon l'âge, le sexe, la taille, le poids et le niveau d'activité physique."
          },
          {
            type: 'keypoint',
            title: "La digestion : transformer les aliments en nutriments",
            content: "La digestion est l'ensemble des transformations subies par les aliments dans le tube digestif pour être transformés en nutriments assimilables par l'organisme.\n\nLes grandes étapes :\n1. La bouche : mastication mécanique + salive (amylase salivaire commence la digestion des glucides).\n2. L'œsophage : simple transport des aliments vers l'estomac.\n3. L'estomac : brassage mécanique + acide chlorhydrique + pepsine → digestion des protéines.\n4. L'intestin grêle : lieu principal de la digestion chimique (enzymes pancréatiques, bile du foie) et de l'absorption des nutriments (via les villosités intestinales).\n5. Le gros intestin : réabsorption de l'eau et élimination des déchets non digestibles (fibres → selles).\n\nLe foie joue un rôle central : il produit la bile (digestion des graisses) et régule la glycémie (taux de glucose dans le sang)."
          },
          {
            type: 'definition',
            title: "Une alimentation équilibrée : le modèle nutritionnel",
            content: "Une alimentation équilibrée repose sur la variété et la juste proportion des aliments. Le Programme National Nutrition Santé (PNNS) français recommande :\n\n- Fruits et légumes : au moins 5 portions par jour → vitamines, minéraux, fibres.\n- Féculents (pain, pâtes, riz, pommes de terre) : à chaque repas → énergie de longue durée.\n- Protéines (viande, poisson, œufs, légumineuses) : 1 à 2 fois par jour.\n- Produits laitiers : 3 fois par jour pour les adolescents → calcium et vitamine D.\n- Matières grasses : en quantité modérée, privilégier les huiles végétales.\n- Sucres et sel ajoutés : à limiter.\n- Eau : 1,5 à 2 litres par jour.\n- Activité physique : 60 minutes par jour pour les enfants et adolescents.\n\nDéséquilibres alimentaires :\n- Surnutrition (excès calorique) → surpoids, obésité, diabète de type 2, maladies cardiovasculaires.\n- Sous-nutrition (manque de calories ou de nutriments essentiels) → malnutrition, anémie, carences en vitamines."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-4e-ch3-q1',
        title: "Quiz : L'énergie et l'alimentation",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel nutriment fournit le plus d'énergie par gramme ?",
            options: ["Les glucides (4 kcal/g)", "Les protéines (4 kcal/g)", "Les lipides (9 kcal/g)", "Les fibres (0 kcal/g)"],
            correctAnswer: 2,
            explanation: "Les lipides (graisses) fournissent 9 kcal par gramme, soit plus du double des glucides et des protéines (4 kcal/g chacun). C'est pourquoi les lipides sont une source d'énergie de réserve très concentrée."
          },
          {
            id: 'q2',
            question: "Dans quel organe du tube digestif l'essentiel de l'absorption des nutriments se produit-elle ?",
            options: ["L'estomac", "Le gros intestin", "L'intestin grêle", "Le foie"],
            correctAnswer: 2,
            explanation: "L'intestin grêle est le lieu principal d'absorption des nutriments grâce à ses villosités intestinales qui augmentent considérablement la surface de contact. C'est aussi là que s'effectue la majorité de la digestion chimique (enzymes pancréatiques et bile)."
          },
          {
            id: 'q3',
            question: "Quelle vitamine est essentielle à l'absorption du calcium et à la solidité des os ?",
            options: ["La vitamine C", "La vitamine D", "La vitamine B12", "La vitamine A"],
            correctAnswer: 1,
            explanation: "La vitamine D est indispensable à l'absorption intestinale du calcium et à sa fixation dans les os. Sa carence entraîne le rachitisme chez l'enfant. Elle est synthétisée par la peau sous l'effet des rayons ultraviolets du soleil."
          },
          {
            id: 'q4',
            question: "Quel est le rôle principal des fibres alimentaires ?",
            options: [
              "Fournir de l'énergie rapide à l'organisme.",
              "Construire les muscles.",
              "Favoriser le bon fonctionnement du transit intestinal.",
              "Transporter l'oxygène dans le sang."
            ],
            correctAnswer: 2,
            explanation: "Les fibres alimentaires ne sont pas digérées et absorbées par l'intestin grêle. Elles jouent un rôle essentiel dans le bon fonctionnement du transit intestinal (elles accélèrent le transit et nourrissent la flore intestinale). On les trouve dans les légumes, les fruits, les céréales complètes et les légumineuses."
          },
          {
            id: 'q5',
            question: "Combien de portions de fruits et légumes le PNNS recommande-t-il de consommer par jour ?",
            options: ["2 portions", "3 portions", "Au moins 5 portions", "Au moins 8 portions"],
            correctAnswer: 2,
            explanation: "Le Programme National Nutrition Santé (PNNS) français recommande de consommer au moins 5 portions de fruits et légumes par jour. Ces aliments apportent des vitamines, des minéraux, des fibres et des antioxydants essentiels à la santé."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-4e-ch3-e1',
        title: "Vrai ou Faux : L'énergie et l'alimentation",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Les protéines ont pour rôle principal de fournir de l'énergie rapide à l'organisme.",
            isTrue: false,
            explanation: "Faux. Le rôle principal des protéines est structural et fonctionnel : elles constituent les muscles, les enzymes, les hormones et les anticorps. Bien qu'elles puissent fournir de l'énergie (4 kcal/g), ce ne sont pas les nutriments énergétiques prioritaires (les glucides jouent ce rôle)."
          },
          {
            type: 'true-false',
            statement: "La digestion des glucides commence dans la bouche grâce à l'amylase salivaire.",
            isTrue: true,
            explanation: "Vrai. La salive contient une enzyme appelée amylase salivaire (ou ptyaline) qui commence à décomposer l'amidon (glucide complexe) en sucres plus simples dès que les aliments entrent dans la bouche. C'est pourquoi un morceau de pain mâché longtemps finit par avoir un goût sucré."
          },
          {
            type: 'true-false',
            statement: "Tous les lipides sont mauvais pour la santé et doivent être complètement supprimés de l'alimentation.",
            isTrue: false,
            explanation: "Faux. Les lipides sont indispensables à l'organisme : ils constituent les membranes cellulaires, permettent l'absorption des vitamines liposolubles (A, D, E, K) et fournissent des acides gras essentiels. Il faut distinguer les acides gras saturés (à limiter) des acides gras insaturés (huiles végétales, poissons gras), bénéfiques pour la santé cardiovasculaire."
          },
          {
            type: 'true-false',
            statement: "Le foie joue un rôle dans la régulation de la glycémie (taux de sucre dans le sang).",
            isTrue: true,
            explanation: "Vrai. Le foie est un organe clé dans la régulation de la glycémie. Après un repas, il stocke le glucose excédentaire sous forme de glycogène (glycogénogenèse). Entre les repas, il libère le glucose dans le sang pour maintenir une glycémie stable (glycogénolyse et néoglucogenèse)."
          }
        ]
      }
    ]
  },
  {
    id: 'sv-4e-ch4',
    subjectId: 'svt',
    grade: '4e',
    title: "Les séismes et les volcans",
    description: "Comprendre les mécanismes des séismes et des éruptions volcaniques, leur origine dans la tectonique des plaques et les risques associés",
    order: 4,
    lessons: [
      {
        id: 'sv-4e-ch4-l1',
        title: "Séismes, volcans et tectonique des plaques",
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "La Terre n'est pas une sphère inerte : son intérieur est animé par une chaleur colossale qui provoque des mouvements à la surface, engendrant des séismes et des éruptions volcaniques. Ces phénomènes sont regroupés sous le terme de risques géologiques naturels. Comprendre leur origine permet de mieux anticiper les catastrophes et de protéger les populations."
          },
          {
            type: 'definition',
            title: "La structure interne de la Terre",
            content: "La Terre est constituée de plusieurs couches concentriques :\n\n1. La croûte terrestre : couche solide externe très mince (5 à 70 km selon qu'elle est océanique ou continentale). C'est là que nous vivons.\n\n2. Le manteau : couche semi-solide épaisse d'environ 2 900 km. Le manteau supérieur, partiellement fondu, forme l'asthénosphère, sur laquelle reposent les plaques.\n\n3. Le noyau externe : liquide, composé principalement de fer et de nickel. C'est sa rotation qui génère le champ magnétique terrestre.\n\n4. Le noyau interne (graine) : solide, très chaud (~5 000 °C), composé de fer et de nickel.\n\nLa lithosphère (croûte + partie supérieure du manteau) est découpée en plaques tectoniques rigides qui se déplacent lentement (quelques centimètres par an) sur l'asthénosphère visqueuse."
          },
          {
            type: 'definition',
            title: "La tectonique des plaques : mouvements et frontières",
            content: "La théorie de la tectonique des plaques, établie dans les années 1960, explique la plupart des phénomènes géologiques. Il existe une douzaine de grandes plaques tectoniques (Eurasiatique, Africaine, Américaine, Pacifique, Indienne...)\n\nLes trois types de frontières de plaques :\n\n1. Frontières divergentes (dorsales océaniques) : les plaques s'écartent, du magma remonte et crée de la nouvelle lithosphère océanique. Exemple : la dorsale médio-atlantique sépare l'Amérique de l'Europe/Afrique à raison de ~2,5 cm/an. Phénomène associé : volcanisme peu explosif (lave fluide basaltique).\n\n2. Frontières convergentes (zones de subduction ou collision) : les plaques se rapprochent. La plaque la plus dense s'enfonce (subduction) sous l'autre et fond dans le manteau. Exemple : la plaque de Nazca s'enfonce sous la plaque sud-américaine → Andes, Chili. Phénomènes associés : séismes violents, volcanisme explosif.\n\n3. Frontières transformantes (failles) : les plaques coulissent latéralement l'une par rapport à l'autre. Exemple : la faille de San Andreas en Californie. Phénomène associé : séismes fréquents, pas de volcanisme."
          },
          {
            type: 'keypoint',
            title: "Les séismes : mécanismes et mesure",
            content: "Un séisme est une série de vibrations du sol causées par la rupture brutale de roches le long d'une faille, à la suite d'accumulation de contraintes tectoniques.\n\nVocabulaire clé :\n- Le foyer (ou hypocentre) : point en profondeur où se produit la rupture.\n- L'épicentre : point à la surface de la Terre situé à la verticale du foyer. C'est là que les secousses sont les plus intenses.\n- Les ondes sismiques : vibrations qui se propagent dans toutes les directions à partir du foyer (ondes P et ondes S).\n\nMesure des séismes :\n- L'échelle de Richter (ou magnitude de moment Mw) mesure l'énergie libérée par le séisme (valeur logarithmique : un séisme de magnitude 7 libère 32 fois plus d'énergie qu'un séisme de magnitude 6).\n- L'échelle MSK ou EMS (intensité) mesure les effets ressentis par la population et les dégâts provoqués (de I à XII).\n\nConséquences d'un séisme majeur :\n- Effondrements de bâtiments.\n- Tsunamis (si le foyer est sous-marin).\n- Glissements de terrain, liquéfaction des sols.\n- Incendies (rupture de canalisations de gaz)."
          },
          {
            type: 'keypoint',
            title: "Les volcans : mécanismes et types d'éruptions",
            content: "Un volcan est une structure géologique par laquelle du magma (roche fondue) remonte des profondeurs de la Terre pour s'épancher à la surface sous forme de lave, de gaz et de cendres.\n\nFormation du magma : la roche fond dans le manteau lorsque la pression diminue (dorsales) ou lorsque de l'eau abaisse son point de fusion (zones de subduction).\n\nDeux grands types d'éruptions :\n\n1. Éruptions effusives (volcans boucliers) :\n   - Lave fluide et peu visqueuse (basaltique), qui s'écoule lentement.\n   - Peu de gaz piégés → pas d'explosions violentes.\n   - Exemple : Piton de la Fournaise (La Réunion), Kilauea (Hawaï).\n   - Danger modéré : la lave est prévisible et lente.\n\n2. Éruptions explosives (volcans stratovolcans) :\n   - Lave visqueuse et riche en gaz : les gaz sont piégés et explosent violemment.\n   - Émission de pyroclastes (bombes volcaniques, cendres, nuées ardentes).\n   - Exemple : mont Saint Helens (États-Unis, 1980), Pinatubo (Philippines, 1991), Vésuve (Italie).\n   - Danger majeur : les nuées ardentes (mélange de gaz, cendres et roches à 700 °C) sont les plus meurtrières."
          },
          {
            type: 'example',
            title: "La ceinture de feu du Pacifique",
            content: "La ceinture de feu du Pacifique est une zone géographique qui encercle l'océan Pacifique. Elle concentre :\n- Environ 75 % des volcans actifs du monde.\n- Environ 90 % des séismes de la planète.\n\nCette concentration s'explique par le grand nombre de zones de subduction qui bordent la plaque Pacifique (sous les plaques Américaine, Eurasiatique, Philippinenne, Australienne...).\n\nExemples de catastrophes majeures dans cette zone :\n- Séisme de 2011 au Japon (magnitude 9,0) → tsunami dévastateur → accident nucléaire de Fukushima.\n- Séisme de 2010 en Haïti (magnitude 7,0) → plus de 200 000 morts (constructions non parasismiques).\n- Éruption du Pinatubo en 1991 aux Philippines → refroidissement climatique mondial pendant 2 ans (nuage de cendres).\n\nLa surveillance des séismes et des volcans (sismographes, satellites, GPS) permet aujourd'hui de mieux prédire ces catastrophes et de sauver des vies."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-4e-ch4-q1',
        title: "Quiz : Les séismes et les volcans",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qu'est-ce que l'épicentre d'un séisme ?",
            options: [
              "Le point en profondeur où se produit la rupture des roches.",
              "Le point à la surface de la Terre situé à la verticale du foyer.",
              "La zone où les dégâts sont les moins importants.",
              "Le centre géographique d'une plaque tectonique."
            ],
            correctAnswer: 1,
            explanation: "L'épicentre est le point de la surface terrestre situé à la verticale du foyer (hypocentre). C'est à l'épicentre que les secousses sont ressenties le plus fortement et que les dégâts sont généralement les plus importants."
          },
          {
            id: 'q2',
            question: "Quelle est la caractéristique principale d'une éruption volcanique EXPLOSIVE ?",
            options: [
              "La lave est très fluide et s'écoule lentement.",
              "Il n'y a pas de gaz dans le magma.",
              "La lave est très visqueuse et riche en gaz piégés, ce qui provoque des explosions violentes.",
              "Ce type d'éruption ne produit pas de cendres."
            ],
            correctAnswer: 2,
            explanation: "Dans les éruptions explosives (stratovolcans), le magma est très visqueux et emprisonné avec une grande quantité de gaz. Lorsque la pression devient trop forte, le magma explose violemment, projetant des cendres, des bombes volcaniques et des nuées ardentes."
          },
          {
            id: 'q3',
            question: "Que se produit-il au niveau d'une frontière de plaques DIVERGENTE ?",
            options: [
              "Une plaque s'enfonce sous une autre (subduction).",
              "Les plaques coulissent latéralement l'une par rapport à l'autre.",
              "Les plaques s'écartent et du nouveau plancher océanique se forme.",
              "Les plaques entrent en collision et forment des chaînes de montagnes."
            ],
            correctAnswer: 2,
            explanation: "Au niveau des frontières divergentes (dorsales océaniques), les plaques s'éloignent l'une de l'autre. Du magma remonte de l'asthénosphère pour combler l'espace créé, formant une nouvelle lithosphère océanique. Ce phénomène s'appelle l'expansion des fonds océaniques."
          },
          {
            id: 'q4',
            question: "La ceinture de feu du Pacifique concentre environ quel pourcentage des séismes mondiaux ?",
            options: ["30 %", "50 %", "75 %", "90 %"],
            correctAnswer: 3,
            explanation: "La ceinture de feu du Pacifique est responsable d'environ 90 % des séismes de la planète et de 75 % des volcans actifs. Cette concentration est due au grand nombre de zones de subduction qui bordent la plaque Pacifique."
          },
          {
            id: 'q5',
            question: "Quel est le phénomène le plus meurtrier lors d'une éruption explosive ?",
            options: [
              "Les coulées de lave lente.",
              "Les nuées ardentes.",
              "Les émissions de vapeur d'eau.",
              "L'augmentation de la température de l'air."
            ],
            correctAnswer: 1,
            explanation: "Les nuées ardentes sont des avalanches de gaz brûlants, de cendres et de fragments de roche à des températures pouvant dépasser 700 °C, se déplaçant à plus de 200 km/h. Elles sont les manifestations volcaniques les plus meurtrières. La destruction de Pompéi en 79 ap. J.-C. par le Vésuve en est l'exemple historique le plus connu."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-4e-ch4-e1',
        title: "Vrai ou Faux : Les séismes et les volcans",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le foyer d'un séisme est toujours situé à la surface de la Terre.",
            isTrue: false,
            explanation: "Faux. Le foyer (ou hypocentre) est le point en profondeur dans la croûte terrestre (ou le manteau supérieur) où se produit la rupture brutale des roches. C'est l'épicentre qui se trouve à la surface, à la verticale du foyer."
          },
          {
            type: 'true-false',
            statement: "L'échelle de Richter mesure l'énergie libérée par un séisme (sa magnitude).",
            isTrue: true,
            explanation: "Vrai. L'échelle de Richter (aujourd'hui remplacée par l'échelle de magnitude de moment, Mw) mesure l'énergie libérée par un séisme. C'est une échelle logarithmique : chaque degré correspond à une énergie environ 32 fois supérieure au degré précédent."
          },
          {
            type: 'true-false',
            statement: "Les volcans de type bouclier (éruptions effusives) sont plus dangereux que les stratovolcans car leur lave est plus chaude.",
            isTrue: false,
            explanation: "Faux. Les stratovolcans (éruptions explosives) sont généralement beaucoup plus dangereux que les volcans boucliers. Leur lave visqueuse et riche en gaz provoque des explosions violentes, des nuées ardentes et des projections de pyroclastes. La lave des volcans boucliers est fluide et s'écoule lentement, ce qui permet généralement l'évacuation des populations."
          },
          {
            type: 'true-false',
            statement: "Un tsunami peut être déclenché par un séisme dont le foyer est situé sous l'océan.",
            isTrue: true,
            explanation: "Vrai. Lorsqu'un séisme se produit sous le plancher océanique et provoque un déplacement vertical du fond marin, il peut générer un tsunami : une série de vagues géantes qui se propagent à grande vitesse (jusqu'à 800 km/h en pleine mer). Le séisme de 2011 au Japon (magnitude 9,0) a ainsi déclenché un tsunami dévastateur."
          },
          {
            type: 'true-false',
            statement: "La faille de San Andreas, en Californie, est une frontière divergente entre deux plaques tectoniques.",
            isTrue: false,
            explanation: "Faux. La faille de San Andreas est une frontière transformante (ou décrochante) : les plaques Nord-Américaine et Pacifique y coulissent latéralement l'une par rapport à l'autre. Ce type de frontière génère de nombreux séismes mais pas de volcanisme. Ce n'est pas une frontière divergente (les plaques ne s'écartent pas)."
          }
        ]
      }
    ]
  }
];
