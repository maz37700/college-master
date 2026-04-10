import type { Chapter } from '../../types';

export const svt5e: Chapter[] = [
  {
    id: 'sv-5e-ch1',
    subjectId: 'svt',
    grade: '5e',
    title: 'La nutrition des organismes',
    description: 'Comprendre comment les êtres vivants se nourrissent',
    order: 1,
    lessons: [
      {
        id: 'sv-5e-ch1-l1',
        title: 'La nutrition des animaux',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Nutrition',
            content: "La nutrition est l'ensemble des processus par lesquels un organisme prélève dans son milieu les substances nécessaires à son fonctionnement et rejette les déchets."
          },
          {
            type: 'keypoint',
            title: 'Les besoins des animaux',
            content: "Les animaux ont besoin de :\n- Nutriments (glucides, lipides, protéines)\n- Eau\n- Dioxygène (O2)\n\nIls rejettent :\n- Dioxyde de carbone (CO2)\n- Déchets azotés (urée)\n- Eau"
          },
          {
            type: 'keypoint',
            title: 'Les appareils impliqués',
            content: "- Appareil digestif : transforme les aliments en nutriments\n- Appareil respiratoire : permet les échanges de gaz\n- Appareil circulatoire : transporte les nutriments et les gaz\n- Appareil excréteur : élimine les déchets"
          },
          {
            type: 'example',
            title: 'La digestion',
            content: "Les aliments sont broyés par les dents, puis transformés chimiquement par les enzymes digestives. Les nutriments obtenus passent dans le sang au niveau de l'intestin grêle."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-5e-ch1-q1',
        title: 'Quiz : La nutrition',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel gaz les animaux rejettent-ils lors de la respiration ?",
            options: ['Dioxygène (O2)', 'Dioxyde de carbone (CO2)', 'Azote (N2)', 'Hydrogène (H2)'],
            correctAnswer: 1,
            explanation: "Les animaux inspirent du dioxygène (O2) et rejettent du dioxyde de carbone (CO2)."
          },
          {
            id: 'q2',
            question: "Où les nutriments passent-ils dans le sang ?",
            options: ['Dans l\'estomac', 'Dans l\'intestin grêle', 'Dans le gros intestin', 'Dans la bouche'],
            correctAnswer: 1,
            explanation: "L'absorption des nutriments se fait principalement au niveau de l'intestin grêle, grâce à ses villosités."
          },
          {
            id: 'q3',
            question: "Quel appareil transporte les nutriments dans le corps ?",
            options: ['Appareil digestif', 'Appareil respiratoire', 'Appareil circulatoire', 'Appareil excréteur'],
            correctAnswer: 2,
            explanation: "L'appareil circulatoire (cœur, sang, vaisseaux) transporte les nutriments et les gaz dans tout le corps."
          },
          {
            id: 'q4',
            question: "Les protéines, les glucides et les lipides sont des...",
            options: ['Vitamines', 'Nutriments', 'Enzymes', 'Hormones'],
            correctAnswer: 1,
            explanation: "Les protéines, glucides et lipides sont les trois grandes familles de nutriments."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-5e-ch1-e1',
        title: 'Vrai ou Faux : La nutrition',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Les animaux produisent du dioxygène lors de la respiration.",
            isTrue: false,
            explanation: "Les animaux consomment du dioxygène et produisent du dioxyde de carbone. Ce sont les plantes qui produisent du dioxygène lors de la photosynthèse."
          },
          {
            type: 'true-false',
            statement: "La digestion transforme les aliments en nutriments.",
            isTrue: true,
            explanation: "La digestion est le processus mécanique et chimique qui transforme les aliments en nutriments assimilables."
          },
          {
            type: 'true-false',
            statement: "Le sang transporte les nutriments dans tout le corps.",
            isTrue: true,
            explanation: "Le sang, pompé par le cœur, distribue les nutriments et le dioxygène à toutes les cellules du corps."
          }
        ]
      }
    ]
  },
  {
    id: 'sv-5e-ch2',
    subjectId: 'svt',
    grade: '5e',
    title: 'La nutrition des plantes',
    description: "Comprendre comment les plantes fabriquent leur propre matière organique grâce à la photosynthèse et absorbent eau et sels minéraux",
    order: 2,
    lessons: [
      {
        id: 'sv-5e-ch2-l1',
        title: 'La photosynthèse et la nutrition minérale des plantes',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Contrairement aux animaux, les plantes dites autotrophes sont capables de fabriquer elles-mêmes leur propre matière organique. Elles n'ont pas besoin d'ingérer d'autres organismes pour se nourrir. Ce processus extraordinaire s'appelle la photosynthèse et il est fondamental pour la vie sur Terre."
          },
          {
            type: 'definition',
            title: 'La photosynthèse',
            content: "La photosynthèse est le processus par lequel les plantes chlorophylliennes fabriquent de la matière organique (des glucides) à partir de matière minérale (eau, dioxyde de carbone et sels minéraux), grâce à l'énergie lumineuse du Soleil. Elle se déroule principalement dans les feuilles, au niveau des chloroplastes."
          },
          {
            type: 'keypoint',
            title: "L'équation simplifiée de la photosynthèse",
            content: "Eau (H₂O) + Dioxyde de carbone (CO₂) → Glucose + Dioxygène (O₂)\n\nLa lumière du soleil est indispensable à cette réaction.\nLes plantes absorbent du CO₂ par leurs stomates (petits pores sur les feuilles).\nElles rejettent du O₂ dans l'atmosphère, ce qui est essentiel pour tous les êtres vivants."
          },
          {
            type: 'definition',
            title: 'La chlorophylle',
            content: "La chlorophylle est le pigment vert contenu dans les chloroplastes des cellules végétales. Elle est responsable de la couleur verte des plantes et capture l'énergie lumineuse nécessaire à la photosynthèse. C'est grâce à elle que les plantes peuvent transformer la lumière en énergie chimique."
          },
          {
            type: 'keypoint',
            title: "L'absorption de l'eau et des sels minéraux",
            content: "Les plantes absorbent l'eau et les sels minéraux (nitrates, phosphates, potassium…) du sol grâce à leurs racines, plus précisément par les poils absorbants. Cette solution (eau + sels minéraux) appelée sève brute monte dans la tige via les vaisseaux du xylème jusqu'aux feuilles.\n\nLes sels minéraux sont nécessaires à la construction de la matière vivante (protéines, ADN, etc.)."
          },
          {
            type: 'text',
            content: "La matière organique fabriquée lors de la photosynthèse (glucose) est ensuite transportée dans toute la plante sous forme de sève élaborée, via les vaisseaux du phloème. Cette matière sert à la croissance, à la reproduction et aux réserves (amidon dans les tubercules comme la pomme de terre, sucre dans les fruits)."
          },
          {
            type: 'keypoint',
            title: "Bilan de la nutrition des plantes",
            content: "Entrées :\n- Eau et sels minéraux (racines)\n- Dioxyde de carbone CO₂ (stomates des feuilles)\n- Lumière (chlorophylle)\n\nSorties :\n- Dioxygène O₂ (rejeté par les stomates)\n- Matière organique (glucose, amidon, cellulose) utilisée pour la croissance"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-5e-ch2-q1',
        title: 'Quiz : La nutrition des plantes',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel gaz les plantes absorbent-elles pour réaliser la photosynthèse ?",
            options: ['Le dioxygène (O₂)', 'L\'azote (N₂)', 'Le dioxyde de carbone (CO₂)', 'L\'hydrogène (H₂)'],
            correctAnswer: 2,
            explanation: "Pour réaliser la photosynthèse, les plantes absorbent du dioxyde de carbone (CO₂) par leurs stomates. En retour, elles rejettent du dioxygène (O₂)."
          },
          {
            id: 'q2',
            question: "Où se trouve la chlorophylle dans les cellules végétales ?",
            options: ['Dans le noyau', 'Dans les mitochondries', 'Dans les chloroplastes', 'Dans la membrane cellulaire'],
            correctAnswer: 2,
            explanation: "La chlorophylle est le pigment vert contenu dans les chloroplastes, des organites propres aux cellules végétales. Elle capture l'énergie lumineuse pour la photosynthèse."
          },
          {
            id: 'q3',
            question: "Par quel organe les plantes absorbent-elles l'eau et les sels minéraux du sol ?",
            options: ['Les feuilles', 'Les fleurs', 'Les tiges', 'Les racines'],
            correctAnswer: 3,
            explanation: "Les plantes absorbent l'eau et les sels minéraux du sol grâce à leurs racines, et plus précisément grâce aux poils absorbants situés à leur extrémité."
          },
          {
            id: 'q4',
            question: "Quel est le produit principal fabriqué par les plantes lors de la photosynthèse ?",
            options: ['Des protéines', 'Du glucose (matière organique)', 'Des sels minéraux', 'Du dioxyde de carbone'],
            correctAnswer: 1,
            explanation: "Lors de la photosynthèse, les plantes fabriquent principalement du glucose, un sucre simple qui est la forme de base de la matière organique végétale."
          },
          {
            id: 'q5',
            question: "Quel est le rôle des stomates chez les plantes ?",
            options: [
              "Absorber l'eau du sol",
              "Fabriquer la chlorophylle",
              "Permettre les échanges de gaz (CO₂ et O₂) avec l'atmosphère",
              "Transporter la sève élaborée dans la plante"
            ],
            correctAnswer: 2,
            explanation: "Les stomates sont de petits pores situés principalement sur la face inférieure des feuilles. Ils permettent les échanges gazeux : absorption du CO₂ et rejet du O₂ lors de la photosynthèse."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-5e-ch2-e1',
        title: 'Vrai ou Faux : La nutrition des plantes',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Les plantes ont besoin de lumière pour réaliser la photosynthèse.",
            isTrue: true,
            explanation: "Vrai. La lumière du soleil est indispensable à la photosynthèse : elle fournit l'énergie nécessaire pour transformer l'eau et le CO₂ en matière organique."
          },
          {
            type: 'true-false',
            statement: "Les plantes absorbent le dioxygène (O₂) pour fabriquer leur matière organique.",
            isTrue: false,
            explanation: "Faux. Les plantes absorbent du dioxyde de carbone (CO₂) et rejettent du dioxygène (O₂) lors de la photosynthèse. C'est le contraire de ce que font les animaux lors de la respiration."
          },
          {
            type: 'true-false',
            statement: "La sève brute est composée d'eau et de sels minéraux absorbés par les racines.",
            isTrue: true,
            explanation: "Vrai. La sève brute est la solution d'eau et de sels minéraux qui monte des racines vers les feuilles via les vaisseaux du xylème."
          },
          {
            type: 'true-false',
            statement: "La photosynthèse se déroule dans toutes les cellules de la plante, y compris les racines.",
            isTrue: false,
            explanation: "Faux. La photosynthèse se déroule uniquement dans les cellules contenant des chloroplastes (et donc de la chlorophylle), principalement dans les feuilles. Les racines, situées dans l'obscurité du sol, ne réalisent pas la photosynthèse."
          },
          {
            type: 'true-false',
            statement: "La chlorophylle est responsable de la couleur verte des plantes.",
            isTrue: true,
            explanation: "Vrai. La chlorophylle est le pigment vert contenu dans les chloroplastes. C'est elle qui donne leur couleur verte aux feuilles et aux parties aériennes des plantes."
          }
        ]
      }
    ]
  },
  {
    id: 'sv-5e-ch3',
    subjectId: 'svt',
    grade: '5e',
    title: 'La respiration et la circulation',
    description: "Comprendre le fonctionnement des appareils respiratoire et circulatoire, et leurs rôles dans l'approvisionnement des cellules",
    order: 3,
    lessons: [
      {
        id: 'sv-5e-ch3-l1',
        title: 'La respiration, la circulation et les échanges cellulaires',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Toutes les cellules de notre corps ont besoin en permanence de dioxygène (O₂) et de nutriments pour fonctionner et produire de l'énergie. Ces substances leur sont apportées grâce à la coopération de deux appareils : l'appareil respiratoire et l'appareil circulatoire. En retour, les cellules rejettent du dioxyde de carbone (CO₂) et d'autres déchets qui doivent être évacués."
          },
          {
            type: 'keypoint',
            title: "L'appareil respiratoire",
            content: "L'appareil respiratoire comprend :\n- Les voies aériennes supérieures : nez, bouche, pharynx, larynx, trachée\n- Les bronches et les bronchioles (ramifications dans les poumons)\n- Les alvéoles pulmonaires : petits sacs entourés de capillaires sanguins où ont lieu les échanges gazeux\n\nLors de l'inspiration, l'air riche en O₂ entre dans les poumons. Lors de l'expiration, l'air chargé en CO₂ est rejeté."
          },
          {
            type: 'definition',
            title: 'Les échanges gazeux au niveau des alvéoles',
            content: "Au niveau des alvéoles pulmonaires, les échanges se font par diffusion à travers de très fines membranes :\n- Le dioxygène (O₂) passe de l'air alvéolaire vers le sang (hématose)\n- Le dioxyde de carbone (CO₂) passe du sang vers l'air alvéolaire pour être expiré\nCes échanges sont possibles grâce à la très grande surface des alvéoles (environ 70 m² chez l'adulte) et à la minceur de leurs parois."
          },
          {
            type: 'keypoint',
            title: "L'appareil circulatoire",
            content: "L'appareil circulatoire comprend :\n- Le cœur : pompe musculaire qui propulse le sang dans les vaisseaux\n- Les artères : transportent le sang du cœur vers les organes\n- Les veines : ramènent le sang des organes vers le cœur\n- Les capillaires : minuscules vaisseaux permettant les échanges entre le sang et les cellules\n\nLe sang transporte le O₂ (fixé sur l'hémoglobine des globules rouges), les nutriments, les hormones et le CO₂."
          },
          {
            type: 'definition',
            title: 'La double circulation',
            content: "Le sang suit deux circuits distincts chez l'être humain :\n- La petite circulation (pulmonaire) : du cœur vers les poumons et retour — le sang se charge en O₂ et se décharge en CO₂\n- La grande circulation (systémique) : du cœur vers tous les organes et retour — le sang apporte O₂ et nutriments aux organes et récupère le CO₂"
          },
          {
            type: 'keypoint',
            title: 'La respiration cellulaire',
            content: "Dans chaque cellule, le dioxygène est utilisé pour « brûler » les nutriments (glucides, lipides) et produire de l'énergie. Ce processus est la respiration cellulaire :\n\nGlucose + O₂ → CO₂ + H₂O + Énergie\n\nCette énergie permet toutes les fonctions cellulaires : contraction musculaire, synthèse de molécules, maintien de la température corporelle."
          },
          {
            type: 'text',
            content: "La fréquence cardiaque (nombre de battements par minute) et la fréquence respiratoire augmentent lors d'un effort physique car les muscles ont besoin de plus d'O₂ et produisent plus de CO₂. C'est pourquoi on s'essouffle et que le cœur bat plus vite à l'effort. Une activité physique régulière renforce le cœur et améliore les capacités respiratoires."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-5e-ch3-q1',
        title: 'Quiz : La respiration et la circulation',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Où ont lieu les échanges gazeux entre l'air et le sang dans les poumons ?",
            options: ['Dans la trachée', 'Dans les bronches', 'Dans les alvéoles pulmonaires', 'Dans le larynx'],
            correctAnswer: 2,
            explanation: "Les échanges gazeux (O₂ et CO₂) se font au niveau des alvéoles pulmonaires, qui sont entourées de capillaires sanguins. Leur très grande surface (environ 70 m²) facilite ces échanges."
          },
          {
            id: 'q2',
            question: "Quel est le rôle principal du cœur dans l'organisme ?",
            options: [
              "Filtrer le sang",
              "Produire du dioxygène",
              "Propulser le sang dans les vaisseaux",
              "Digérer les nutriments"
            ],
            correctAnswer: 2,
            explanation: "Le cœur est une pompe musculaire dont le rôle est de propulser le sang dans l'ensemble des vaisseaux sanguins, assurant ainsi la circulation du sang dans tout le corps."
          },
          {
            id: 'q3',
            question: "Comment le dioxygène est-il transporté dans le sang ?",
            options: [
              "Dissous dans le plasma",
              "Fixé sur l'hémoglobine des globules rouges",
              "Transporté dans les globules blancs",
              "Sous forme de bulles gazeuses"
            ],
            correctAnswer: 1,
            explanation: "Le dioxygène est principalement transporté dans le sang fixé sur l'hémoglobine, une protéine contenue dans les globules rouges (érythrocytes). Cette liaison est réversible, ce qui permet de libérer l'O₂ au niveau des cellules."
          },
          {
            id: 'q4',
            question: "Que produit la respiration cellulaire ?",
            options: [
              "De l'oxygène et du glucose",
              "Du CO₂, de l'eau et de l'énergie",
              "De la chlorophylle",
              "Des sels minéraux"
            ],
            correctAnswer: 1,
            explanation: "La respiration cellulaire décompose le glucose en présence d'O₂ pour produire de l'énergie, du dioxyde de carbone (CO₂) et de l'eau. Cette énergie est utilisée pour toutes les fonctions cellulaires."
          },
          {
            id: 'q5',
            question: "Pourquoi le cœur bat-il plus vite lors d'un effort physique ?",
            options: [
              "Parce que les muscles ont besoin de moins d'oxygène",
              "Parce que les muscles produisent plus d'O₂ à éliminer",
              "Parce que les muscles ont besoin de plus d'O₂ et produisent plus de CO₂",
              "Parce que la pression atmosphérique augmente"
            ],
            correctAnswer: 2,
            explanation: "Lors d'un effort physique, les muscles consomment davantage d'O₂ et produisent plus de CO₂. Le cœur et les poumons accélèrent leur rythme pour répondre à ces besoins accrus."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-5e-ch3-e1',
        title: 'Vrai ou Faux : La respiration et la circulation',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Les artères transportent le sang des organes vers le cœur.",
            isTrue: false,
            explanation: "Faux. Les artères transportent le sang du cœur vers les organes. Ce sont les veines qui ramènent le sang des organes vers le cœur."
          },
          {
            type: 'true-false',
            statement: "Les échanges gazeux entre l'air et le sang ont lieu au niveau des alvéoles pulmonaires.",
            isTrue: true,
            explanation: "Vrai. Les alvéoles pulmonaires sont le lieu des échanges gazeux : le O₂ passe de l'air vers le sang, et le CO₂ passe du sang vers l'air alvéolaire pour être expiré."
          },
          {
            type: 'true-false',
            statement: "La respiration cellulaire produit de l'énergie en utilisant le glucose et le dioxygène.",
            isTrue: true,
            explanation: "Vrai. La respiration cellulaire est le processus par lequel les cellules utilisent du glucose et du O₂ pour produire de l'énergie, du CO₂ et de l'eau."
          },
          {
            type: 'true-false',
            statement: "Le dioxyde de carbone est transporté des cellules vers les poumons par le sang.",
            isTrue: true,
            explanation: "Vrai. Le CO₂ produit par les cellules lors de la respiration cellulaire est récupéré par le sang et transporté jusqu'aux poumons où il est éliminé lors de l'expiration."
          }
        ]
      }
    ]
  },
  {
    id: 'sv-5e-ch4',
    subjectId: 'svt',
    grade: '5e',
    title: 'Les écosystèmes',
    description: "Comprendre ce qu'est un écosystème, les relations entre les êtres vivants et leur milieu, et les notions de chaîne et de réseau alimentaire",
    order: 4,
    lessons: [
      {
        id: 'sv-5e-ch4-l1',
        title: 'Les écosystèmes : milieu, biodiversité et relations alimentaires',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "La Terre est constituée d'une multitude d'écosystèmes différents : forêt tempérée, savane africaine, récif corallien, prairie, étang... Chaque écosystème est un ensemble d'êtres vivants en relation les uns avec les autres et avec leur environnement non vivant. L'étude des écosystèmes est au cœur des sciences de la vie et de la Terre."
          },
          {
            type: 'definition',
            title: 'Un écosystème',
            content: "Un écosystème est l'ensemble formé par :\n- La biocénose : la communauté de tous les êtres vivants (végétaux, animaux, champignons, micro-organismes) présents dans un milieu donné\n- Le biotope : le milieu physique et chimique (sol, eau, air, température, lumière, etc.) dans lequel ils vivent\n\nBiocénose + Biotope = Écosystème"
          },
          {
            type: 'definition',
            title: 'La biodiversité',
            content: "La biodiversité désigne la variété du monde vivant à toutes les échelles :\n- La diversité des espèces : le nombre d'espèces différentes dans un écosystème\n- La diversité génétique : la variété des individus au sein d'une même espèce\n- La diversité des écosystèmes : la variété des milieux de vie sur Terre\n\nLa biodiversité est menacée par les activités humaines : déforestation, pollution, changement climatique."
          },
          {
            type: 'keypoint',
            title: 'Les relations alimentaires dans un écosystème',
            content: "Dans un écosystème, les êtres vivants sont liés par des relations de nutrition :\n- Les producteurs : les végétaux chlorophylliens qui fabriquent la matière organique par photosynthèse\n- Les consommateurs primaires (herbivores) : mangent les végétaux\n- Les consommateurs secondaires (carnivores) : mangent les herbivores\n- Les consommateurs tertiaires : mangent les carnivores\n- Les décomposeurs (bactéries, champignons) : décomposent la matière organique morte et restituent les sels minéraux au sol"
          },
          {
            type: 'definition',
            title: 'La chaîne alimentaire et le réseau trophique',
            content: "Une chaîne alimentaire est une suite d'êtres vivants où chacun mange le précédent et est mangé par le suivant :\nHerbe → Lapin → Renard → Aigle\n\nDans la réalité, les animaux ne se nourrissent pas d'une seule espèce : on parle de réseau trophique (ou réseau alimentaire), qui est l'ensemble des chaînes alimentaires d'un écosystème interconnectées."
          },
          {
            type: 'keypoint',
            title: 'Les perturbations des écosystèmes',
            content: "Les écosystèmes peuvent être perturbés par :\n- Des causes naturelles : éruption volcanique, incendie naturel, épidémie, inondation\n- Des causes humaines : déforestation, pollution de l'eau et de l'air, introduction d'espèces invasives, surpêche, urbanisation\n\nLa disparition d'une espèce peut déséquilibrer tout un réseau alimentaire et menacer la survie d'autres espèces."
          },
          {
            type: 'text',
            content: "La protection des écosystèmes est un enjeu majeur pour la survie des espèces et de l'humanité. Des aires protégées (parcs nationaux, réserves naturelles) sont créées pour préserver la biodiversité. Les citoyens peuvent également agir à leur niveau : réduire leur empreinte écologique, ne pas introduire d'espèces invasives, limiter l'utilisation de pesticides, participer à des inventaires de biodiversité."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-5e-ch4-q1',
        title: 'Quiz : Les écosystèmes',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la définition d'un écosystème ?",
            options: [
              "L'ensemble des animaux d'une région",
              "L'ensemble des plantes d'un milieu donné",
              "L'ensemble formé par la biocénose (êtres vivants) et le biotope (milieu physique)",
              "L'ensemble des relations entre les êtres humains et la nature"
            ],
            correctAnswer: 2,
            explanation: "Un écosystème est l'ensemble formé par la biocénose (communauté des êtres vivants) et le biotope (milieu physique et chimique). Les deux composantes sont en interaction permanente."
          },
          {
            id: 'q2',
            question: "Dans une chaîne alimentaire, qui sont les producteurs ?",
            options: [
              "Les carnivores au sommet de la chaîne",
              "Les végétaux chlorophylliens qui réalisent la photosynthèse",
              "Les décomposeurs qui recyclent la matière organique",
              "Les herbivores qui mangent les plantes"
            ],
            correctAnswer: 1,
            explanation: "Les producteurs sont les végétaux chlorophylliens, car ils produisent de la matière organique grâce à la photosynthèse. Ils constituent la base de toutes les chaînes alimentaires."
          },
          {
            id: 'q3',
            question: "Quel est le rôle des décomposeurs dans un écosystème ?",
            options: [
              "Manger les herbivores",
              "Réaliser la photosynthèse",
              "Décomposer la matière organique morte et restituer les sels minéraux au sol",
              "Contrôler les populations de végétaux"
            ],
            correctAnswer: 2,
            explanation: "Les décomposeurs (bactéries et champignons) dégradent la matière organique morte (cadavres, feuilles mortes) et restituent les sels minéraux au sol, qui peuvent alors être réabsorbés par les plantes."
          },
          {
            id: 'q4',
            question: "Qu'est-ce que la biodiversité ?",
            options: [
              "Le nombre d'individus d'une seule espèce",
              "La variété du monde vivant à toutes les échelles (espèces, gènes, écosystèmes)",
              "L'étude des écosystèmes marins uniquement",
              "La production de nourriture par les végétaux"
            ],
            correctAnswer: 1,
            explanation: "La biodiversité désigne la variété du monde vivant à toutes les échelles : diversité des espèces, diversité génétique au sein des espèces et diversité des écosystèmes."
          },
          {
            id: 'q5',
            question: "La chaîne alimentaire suivante est-elle correctement ordonnée : Herbe → Lapin → Renard → Aigle ?",
            options: [
              "Non, le renard devrait manger l'aigle",
              "Non, l'herbe n'est pas un producteur",
              "Oui, chaque être vivant mange le précédent et est mangé par le suivant",
              "Non, le lapin devrait être en dernier"
            ],
            correctAnswer: 2,
            explanation: "La chaîne alimentaire est correcte : l'herbe (producteur) est mangée par le lapin (consommateur primaire), le lapin est mangé par le renard (consommateur secondaire), et le renard est mangé par l'aigle (consommateur tertiaire)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-5e-ch4-e1',
        title: 'Vrai ou Faux : Les écosystèmes',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Un écosystème est uniquement composé des êtres vivants d'un milieu, sans tenir compte du milieu physique.",
            isTrue: false,
            explanation: "Faux. Un écosystème comprend à la fois la biocénose (êtres vivants) et le biotope (milieu physique et chimique). Les deux composantes sont indissociables et en interaction permanente."
          },
          {
            type: 'true-false',
            statement: "Les végétaux sont les producteurs de base dans toutes les chaînes alimentaires terrestres.",
            isTrue: true,
            explanation: "Vrai. Les végétaux chlorophylliens sont les producteurs primaires : ils fabriquent de la matière organique par photosynthèse et constituent la base de toutes les chaînes alimentaires terrestres."
          },
          {
            type: 'true-false',
            statement: "La disparition d'une espèce dans un écosystème n'a aucune conséquence sur les autres espèces.",
            isTrue: false,
            explanation: "Faux. La disparition d'une espèce peut déséquilibrer tout le réseau trophique. Par exemple, si une proie disparaît, ses prédateurs peuvent mourir de faim ; si un prédateur disparaît, ses proies peuvent proliférer excessivement."
          },
          {
            type: 'true-false',
            statement: "Les décomposeurs jouent un rôle essentiel dans le recyclage de la matière organique dans les écosystèmes.",
            isTrue: true,
            explanation: "Vrai. Les décomposeurs (bactéries et champignons) dégradent la matière organique morte et restituent des sels minéraux au sol. Sans eux, la matière organique s'accumulerait et les nutriments ne seraient plus disponibles pour les plantes."
          },
          {
            type: 'true-false',
            statement: "La déforestation est une menace pour la biodiversité car elle détruit les habitats naturels de nombreuses espèces.",
            isTrue: true,
            explanation: "Vrai. La déforestation détruit les écosystèmes forestiers et prive de nombreuses espèces animales et végétales de leur habitat. C'est l'une des principales causes de la perte de biodiversité à l'échelle mondiale."
          }
        ]
      }
    ]
  }
];
