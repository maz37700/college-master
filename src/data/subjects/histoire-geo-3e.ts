import type { Chapter } from '../../types';

export const histoireGeo3e: Chapter[] = [
  {
    id: 'hg-3e-ch1',
    subjectId: 'histoire-geo',
    grade: '3e',
    title: 'La Seconde Guerre mondiale (1939-1945)',
    description: "Comprendre les causes, les grandes phases et les conséquences de la Seconde Guerre mondiale, ainsi que les crimes contre l'humanité",
    order: 1,
    lessons: [
      {
        id: 'hg-3e-ch1-l1',
        title: "La Seconde Guerre mondiale : une guerre d'anéantissement",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "La Seconde Guerre mondiale",
            content: "La Seconde Guerre mondiale est un conflit mondial qui se déroule de 1939 à 1945. Elle oppose les Alliés (France, Royaume-Uni, URSS, États-Unis...) aux puissances de l'Axe (Allemagne nazie, Italie fasciste, Japon). C'est le conflit le plus meurtrier de l'histoire humaine, avec environ 60 millions de morts."
          },
          {
            type: 'keypoint',
            title: "Les causes du conflit",
            content: "• La montée des totalitarismes dans les années 1930 : le nazisme en Allemagne (Hitler, 1933) et le fascisme en Italie (Mussolini).\n• La politique d'expansion territoriale d'Hitler : annexion de l'Autriche (Anschluss, mars 1938), des Sudètes (octobre 1938) et invasion de la Pologne le 1er septembre 1939.\n• La Grande Dépression économique des années 1930, qui alimente les extrémismes.\n• L'échec de la Société des Nations (SDN) à maintenir la paix.\n• La politique d'apaisement des démocraties (accords de Munich, septembre 1938)."
          },
          {
            type: 'keypoint',
            title: "Les grandes phases de la guerre",
            content: "1939-1940 : Victoires allemandes. La France capitule en juin 1940 ; l'armistice est signé le 22 juin. Le maréchal Pétain instaure le régime de Vichy. De Gaulle lance son appel depuis Londres le 18 juin 1940.\n\n1941 : Mondialisation du conflit. Hitler attaque l'URSS (opération Barbarossa, juin 1941). Le Japon bombarde Pearl Harbor (7 décembre 1941) → entrée en guerre des États-Unis.\n\n1942-1943 : Retournement de la situation. Victoire soviétique à Stalingrad (février 1943). Les Alliés débarquent en Afrique du Nord puis en Italie.\n\n1944-1945 : Victoire des Alliés. Débarquement en Normandie (6 juin 1944, Jour J). Libération de Paris (25 août 1944). Capitulation de l'Allemagne le 8 mai 1945. Bombardements atomiques d'Hiroshima (6 août) et Nagasaki (9 août) → capitulation du Japon le 2 septembre 1945."
          },
          {
            type: 'definition',
            title: "La Shoah et les crimes contre l'humanité",
            content: "La Shoah (mot hébreu signifiant « catastrophe ») désigne le génocide des Juifs d'Europe perpétré par l'Allemagne nazie et ses complices. Environ 6 millions de Juifs sont assassinés entre 1941 et 1945.\n\nLes étapes de la persécution :\n- Lois de Nuremberg (1935) : les Juifs sont privés de leurs droits civiques.\n- La Nuit de Cristal (9-10 novembre 1938) : pogroms dans tout le Reich.\n- Les ghettos : regroupement forcé des Juifs dans des zones isolées.\n- La « Solution finale » (Wannsee, janvier 1942) : décision d'extermination systématique.\n- Les camps d'extermination : Auschwitz-Birkenau, Treblinka, Sobibor... Les victimes sont tuées dans des chambres à gaz."
          },
          {
            type: 'keypoint',
            title: "La France sous l'Occupation (1940-1944)",
            content: "La France est divisée en deux zones :\n- Zone occupée (nord) : sous contrôle allemand direct.\n- Zone libre (sud) : gouvernée par le régime de Vichy (Pétain), qui collabore avec l'occupant.\n\nLe régime de Vichy :\n- Met en place une politique antisémite dès 1940 (Statut des Juifs).\n- Participe activement à la rafle du Vél' d'Hiv' (16-17 juillet 1942) : plus de 13 000 Juifs arrêtés par la police française.\n- Instaure le Service du Travail Obligatoire (STO) pour envoyer des Français travailler en Allemagne.\n\nLa Résistance s'organise en France et à Londres (Forces françaises libres de De Gaulle)."
          },
          {
            type: 'keypoint',
            title: "Les conséquences de la guerre",
            content: "• Bilan humain : environ 60 millions de morts (dont une majorité de civils), millions de déplacés et réfugiés.\n• Bilan matériel : destructions massives en Europe et en Asie.\n• Création de l'ONU (1945) pour maintenir la paix internationale.\n• Procès de Nuremberg (1945-1946) : jugement des criminels de guerre nazis ; naissance du concept de « crime contre l'humanité ».\n• Début de la Guerre froide entre les États-Unis et l'URSS.\n• Décolonisation : affaiblissement des empires européens."
          },
          {
            type: 'warning',
            title: "Dates incontournables au Brevet",
            content: "1er septembre 1939 : Invasion de la Pologne → début de la guerre.\n22 juin 1940 : Armistice franco-allemand.\n18 juin 1940 : Appel du général de Gaulle depuis Londres.\n7 décembre 1941 : Attaque japonaise sur Pearl Harbor.\nJanvier 1942 : Conférence de Wannsee (« Solution finale »).\n16-17 juillet 1942 : Rafle du Vél' d'Hiv'.\n6 juin 1944 : Débarquement en Normandie (Jour J).\n8 mai 1945 : Capitulation de l'Allemagne (fin de la guerre en Europe).\n2 septembre 1945 : Capitulation du Japon (fin de la guerre)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-3e-ch1-q1',
        title: "Quiz : La Seconde Guerre mondiale",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel événement déclenche officiellement la Seconde Guerre mondiale le 1er septembre 1939 ?",
            options: [
              "L'attaque japonaise sur Pearl Harbor",
              "L'invasion de la Pologne par l'Allemagne nazie",
              "La capitulation de la France",
              "L'annexion de l'Autriche par Hitler"
            ],
            correctAnswer: 1,
            explanation: "Le 1er septembre 1939, l'Allemagne nazie envahit la Pologne. En réponse, la France et le Royaume-Uni déclarent la guerre à l'Allemagne le 3 septembre 1939."
          },
          {
            id: 'q2',
            question: "Qu'est-ce que la Shoah ?",
            options: [
              "Le nom du débarquement allié en Normandie",
              "Le génocide des Juifs d'Europe par le régime nazi",
              "Le régime politique instauré par Pétain en France",
              "La bataille décisive sur le front soviétique"
            ],
            correctAnswer: 1,
            explanation: "La Shoah désigne l'extermination systématique des Juifs d'Europe par l'Allemagne nazie et ses complices. Environ 6 millions de Juifs ont été assassinés entre 1941 et 1945."
          },
          {
            id: 'q3',
            question: "Qu'appelle-t-on le « Jour J » ?",
            options: [
              "Le jour de la capitulation de l'Allemagne, le 8 mai 1945",
              "Le jour du débarquement allié en Normandie, le 6 juin 1944",
              "Le jour de l'appel du général de Gaulle, le 18 juin 1940",
              "Le jour de la rafle du Vél' d'Hiv', le 16 juillet 1942"
            ],
            correctAnswer: 1,
            explanation: "Le « Jour J » (D-Day) désigne le 6 juin 1944, jour du débarquement des forces alliées sur les plages de Normandie. C'est l'opération militaire qui marque le début de la libération de l'Europe occidentale."
          },
          {
            id: 'q4',
            question: "Quel régime gouverne la France non occupée entre 1940 et 1944 ?",
            options: [
              "La IIIe République",
              "Le régime de Vichy, dirigé par le maréchal Pétain",
              "Le gouvernement provisoire de De Gaulle",
              "La République de Weimar"
            ],
            correctAnswer: 1,
            explanation: "Après la défaite de 1940, le maréchal Pétain instaure l'État français, dit régime de Vichy, qui collabore avec l'occupant nazi et met en œuvre une politique antisémite."
          },
          {
            id: 'q5',
            question: "Quel tribunal juge les dirigeants nazis après la guerre et forge le concept de « crime contre l'humanité » ?",
            options: [
              "La Cour internationale de justice de La Haye",
              "Le Tribunal de Nuremberg",
              "Le Conseil de sécurité de l'ONU",
              "Le Tribunal militaire de Genève"
            ],
            correctAnswer: 1,
            explanation: "Le procès de Nuremberg (1945-1946) juge les principaux responsables nazis pour crimes de guerre et crimes contre l'humanité. C'est la première fois que ce concept juridique est appliqué à l'échelle internationale."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-3e-ch1-e1',
        title: "Vrai ou Faux : La Seconde Guerre mondiale",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le général de Gaulle lance son appel à la résistance depuis Londres le 18 juin 1940.",
            isTrue: true,
            explanation: "Le 18 juin 1940, depuis Londres sur la BBC, le général de Gaulle appelle les Français à continuer le combat aux côtés des Alliés et refuse de reconnaître la capitulation."
          },
          {
            type: 'true-false',
            statement: "La rafle du Vél' d'Hiv' est organisée par les autorités allemandes sans participation française.",
            isTrue: false,
            explanation: "La rafle du Vél' d'Hiv' (16-17 juillet 1942) est organisée et exécutée par la police française, sous les ordres du régime de Vichy. Ce fut une collaboration active avec l'occupant nazi."
          },
          {
            type: 'true-false',
            statement: "La Seconde Guerre mondiale se termine en Europe le 8 mai 1945.",
            isTrue: true,
            explanation: "L'Allemagne nazie signe sa capitulation sans conditions le 8 mai 1945. Cette date est commémorée chaque année en France comme le jour de la victoire en Europe."
          },
          {
            type: 'true-false',
            statement: "Les accords de Munich (1938) permettent d'éviter la Seconde Guerre mondiale.",
            isTrue: false,
            explanation: "Les accords de Munich (septembre 1938) constituent une politique d'apaisement des démocraties face à Hitler. Loin d'éviter la guerre, ils l'ont retardée d'un an seulement, Hitler ayant continué son expansion en envahissant la Pologne en 1939."
          }
        ]
      }
    ]
  }
,
  {
    id: 'hg-3e-ch2',
    subjectId: 'histoire-geo',
    grade: '3e',
    title: 'La Première Guerre mondiale (1914-1918)',
    description: "Comprendre les causes, les grandes étapes et les conséquences de la Première Guerre mondiale, une guerre totale et industrielle",
    order: 2,
    lessons: [
      {
        id: 'hg-3e-ch2-l1',
        title: 'La Première Guerre mondiale : une guerre totale (1914-1918)',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'La Première Guerre mondiale : présentation générale',
            content: "La Première Guerre mondiale (1914-1918), également appelée la « Grande Guerre », est un conflit armé qui oppose deux grandes alliances :\n\n• La Triple-Entente (ou Alliés) : France, Royaume-Uni, Russie (puis États-Unis à partir d'avril 1917, Italie à partir de 1915).\n• Les Empires centraux (ou Puissances centrales) : Allemagne, Autriche-Hongrie, Empire ottoman et Bulgarie.\n\nBilan humain : environ 18 à 20 millions de morts (soldats et civils), des millions de blessés et d'invalides. Ce conflit est qualifié de « guerre totale » car il mobilise toutes les ressources des États (économiques, humaines, industrielles et psychologiques)."
          },
          {
            type: 'keypoint',
            title: 'Les causes du déclenchement de la guerre',
            content: "• L'assassinat de l'archiduc François-Ferdinand, héritier de l'empire austro-hongrois, à Sarajevo le 28 juin 1914 par Gavrilo Princip, un nationaliste serbe. Cet événement déclenche le « système des alliances ».\n\n• Les causes profondes :\n  - Le nationalisme exacerbé et les rivalités entre grandes puissances européennes.\n  - L'impérialisme : la concurrence pour les colonies et les marchés économiques.\n  - Le militarisme : la course aux armements depuis les années 1880.\n  - Le système d'alliances : la Triple-Alliance (Allemagne, Autriche-Hongrie, Italie) face à la Triple-Entente (France, Russie, Royaume-Uni).\n  - Les tensions dans les Balkans (« poudrière de l'Europe »).\n\n• Le mécanisme des alliances conduit à une escalade rapide : l'Autriche-Hongrie déclare la guerre à la Serbie (28 juillet 1914), entraînant la mobilisation générale de toute l'Europe."
          },
          {
            type: 'keypoint',
            title: 'Les grandes phases du conflit',
            content: "1914 — La guerre de mouvement :\nL'Allemagne envahit la Belgique neutre et tente d'encercler rapidement la France (plan Schlieffen). La progression allemande est stoppée lors de la bataille de la Marne (5-12 septembre 1914). Les armées s'enterrent dans des tranchées : c'est le début de la guerre de position.\n\n1915-1916 — La guerre des tranchées :\nLes soldats vivent dans des conditions inhumaines dans les tranchées. La bataille de Verdun (février-décembre 1916) est le symbole de cette guerre d'usure : plus de 300 000 morts pour une avancée quasi nulle. La bataille de la Somme (juillet-novembre 1916) voit la première utilisation des chars d'assaut.\n\n1917 — L'année de crises :\nMutineries dans l'armée française (« crise du moral »). Révolution russe (octobre 1917) → la Russie signe l'armistice de Brest-Litovsk et se retire de la guerre. Entrée en guerre des États-Unis (avril 1917) aux côtés des Alliés.\n\n1918 — La victoire des Alliés :\nL'arrivée des troupes américaines redonne l'avantage aux Alliés. L'Allemagne, à bout de forces, demande l'armistice. Le 11 novembre 1918, à 11 h, les armes se taisent sur le front occidental."
          },
          {
            type: 'definition',
            title: 'La guerre totale : une nouvelle forme de guerre',
            content: "La Première Guerre mondiale inaugure la notion de « guerre totale » :\n\n• Mobilisation de toute la société : l'arrière (femmes, vieillards, enfants) participe à l'effort de guerre en travaillant dans les usines d'armement (les « munitionnettes »).\n\n• Économie de guerre : toute l'économie est orientée vers la production militaire. Les États contrôlent les ressources et imposent le rationnement.\n\n• Propagande : les gouvernements utilisent affiches, journaux et films pour soutenir le moral et dénigrer l'ennemi. La censure (le « bourrage de crâne ») masque la réalité des tranchées.\n\n• Nouvelles armes meurtrières : gaz de combat (utilisés pour la première fois en 1915), chars d'assaut, avions de chasse, sous-marins, artillerie lourde. Ces armes font de la Grande Guerre la première guerre industrielle et chimique de l'histoire.\n\n• Les soldats dans les tranchées : le « poilu » français vit dans la boue, le froid, sous les obus, la peur des gaz et des assauts. Les « fraternisations » de Noël 1914 montrent la tragédie de cette guerre imposée."
          },
          {
            type: 'keypoint',
            title: 'Les conséquences de la guerre',
            content: "• Bilan humain catastrophique : environ 18-20 millions de morts, des millions de « gueules cassées » (soldats défigurés), une génération décimée.\n\n• Les traités de paix (1919-1920) : le traité de Versailles (28 juin 1919) impose à l'Allemagne des conditions humiliantes — perte de territoires (Alsace-Lorraine rendue à la France), lourdes réparations de guerre, limitation de son armée, reconnaissance de sa « responsabilité » dans le déclenchement du conflit (article 231, « clause de culpabilité »).\n\n• Reconfigurations géopolitiques : effondrement de quatre empires (austro-hongrois, ottoman, russe, allemand) et création de nouveaux États en Europe centrale.\n\n• Naissance de la Société des Nations (SDN, 1920) : organisation internationale créée pour maintenir la paix, précurseur de l'ONU.\n\n• Conséquences politiques : la frustration de l'Allemagne face au traité de Versailles et la crise économique des années 1930 favorisent la montée du nazisme et préparent la Seconde Guerre mondiale."
          },
          {
            type: 'warning',
            title: 'Dates incontournables pour le Brevet',
            content: "28 juin 1914 : Assassinat de François-Ferdinand à Sarajevo.\n1er août 1914 : Mobilisation générale en France.\n4 août 1914 : Déclaration de guerre de l'Allemagne à la France.\n5-12 septembre 1914 : Bataille de la Marne (arrêt de l'offensive allemande).\nFévrier-décembre 1916 : Bataille de Verdun.\nAvril 1917 : Entrée en guerre des États-Unis.\n11 novembre 1918 à 11 h : Armistice → fin de la guerre.\n28 juin 1919 : Signature du traité de Versailles."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-3e-ch2-q1',
        title: 'Quiz : La Première Guerre mondiale',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel événement déclenche directement la Première Guerre mondiale en juin 1914 ?",
            options: [
              "L'invasion de la Belgique par l'Allemagne",
              "L'assassinat de l'archiduc François-Ferdinand à Sarajevo",
              "La mobilisation générale française",
              "La bataille de la Marne"
            ],
            correctAnswer: 1,
            explanation: "L'assassinat de l'archiduc François-Ferdinand, héritier de l'empire austro-hongrois, le 28 juin 1914 à Sarajevo par le nationaliste serbe Gavrilo Princip, est l'étincelle qui déclenche le mécanisme des alliances et conduit à la guerre générale."
          },
          {
            id: 'q2',
            question: "Quelle est la date de l'armistice mettant fin aux combats de la Première Guerre mondiale ?",
            options: ['28 juin 1919', '11 novembre 1918', '4 août 1914', '8 mai 1918'],
            correctAnswer: 1,
            explanation: "L'armistice est signé le 11 novembre 1918 à 11 heures du matin, dans un wagon à Rethondes (forêt de Compiègne). C'est ce jour que l'on commémore chaque année en France le 11 novembre, jour du souvenir."
          },
          {
            id: 'q3',
            question: "Qu'est-ce qu'une « guerre totale » ?",
            options: [
              "Une guerre qui se déroule sur tous les continents simultanément",
              "Une guerre qui mobilise toutes les ressources de la société (économiques, humaines, industrielles)",
              "Une guerre sans prisonniers ni survivants",
              "Une guerre qui utilise uniquement des armes chimiques"
            ],
            correctAnswer: 1,
            explanation: "Une guerre totale est un conflit qui mobilise l'ensemble des ressources d'un pays : l'économie est orientée vers la production d'armement, toute la population (y compris les civils à l'arrière) participe à l'effort de guerre, et la propagande encadre les esprits."
          },
          {
            id: 'q4',
            question: "Quelle bataille de 1916, symbole de la guerre des tranchées, fait plus de 300 000 morts ?",
            options: ['La bataille de la Marne', 'La bataille de la Somme', 'La bataille de Verdun', 'La bataille de la Vistule'],
            correctAnswer: 2,
            explanation: "La bataille de Verdun (février-décembre 1916) est le symbole de la guerre d'usure. Plus de 300 000 soldats y meurent pour des gains territoriaux infimes. Elle reste gravée dans la mémoire collective française comme le plus grand sacrifice de la Grande Guerre."
          },
          {
            id: 'q5',
            question: "Quel traité, signé en 1919, impose à l'Allemagne de lourdes conditions après la Première Guerre mondiale ?",
            options: [
              "Le traité de Brest-Litovsk",
              "Le traité de Versailles",
              "Le traité de Francfort",
              "Le traité de Trianon"
            ],
            correctAnswer: 1,
            explanation: "Le traité de Versailles, signé le 28 juin 1919, impose à l'Allemagne des conditions humiliantes : perte de territoires, lourdes réparations, limitation de son armée et reconnaissance de sa responsabilité dans le déclenchement du conflit (article 231). Ces conditions alimenteront le ressentiment allemand et favoriseront la montée du nazisme."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-3e-ch2-e1',
        title: 'Vrai ou Faux : La Première Guerre mondiale',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La Première Guerre mondiale débute en 1914 et se termine le 11 novembre 1918.",
            isTrue: true,
            explanation: "La Grande Guerre dure du 28 juillet 1914 (déclaration de guerre de l'Autriche-Hongrie à la Serbie) au 11 novembre 1918 (armistice). La France est entrée en guerre le 4 août 1914 après l'ultimatum allemand et l'invasion de la Belgique."
          },
          {
            type: 'true-false',
            statement: "Les États-Unis entrent en guerre en 1915, dès le début du conflit.",
            isTrue: false,
            explanation: "Les États-Unis restent neutres jusqu'en avril 1917. Ils entrent en guerre aux côtés des Alliés après que l'Allemagne a déclaré la guerre sous-marine à outrance et à la suite de la révélation du télégramme Zimmermann (l'Allemagne promettait au Mexique de l'aider à récupérer des territoires américains)."
          },
          {
            type: 'true-false',
            statement: "Le traité de Versailles (1919) est perçu par l'Allemagne comme une paix juste et équilibrée.",
            isTrue: false,
            explanation: "Non, l'Allemagne perçoit le traité de Versailles comme un « Diktat » (une paix imposée) humiliant. Les réparations de guerre colossales, la perte de territoires et surtout la « clause de culpabilité » (article 231) suscitent un profond ressentiment qui alimentera la montée du nazisme dans les années 1930."
          },
          {
            type: 'true-false',
            statement: "La guerre des tranchées est une forme de guerre d'usure où les armées progressent peu malgré des pertes énormes.",
            isTrue: true,
            explanation: "Oui, la guerre de position (tranchées) est caractérisée par des batailles meurtrières pour des gains territoriaux minimes. La bataille de Verdun (1916) en est l'exemple le plus frappant : après 10 mois de combats et 300 000 morts, les lignes avaient à peine bougé."
          }
        ]
      }
    ]
  },
  {
    id: 'hg-3e-ch3',
    subjectId: 'histoire-geo',
    grade: '3e',
    title: 'La guerre froide (1947-1991)',
    description: "Comprendre les origines, les crises majeures et la fin de la guerre froide, une période de rivalité idéologique entre les États-Unis et l'URSS",
    order: 3,
    lessons: [
      {
        id: 'hg-3e-ch3-l1',
        title: 'La guerre froide : deux blocs, un monde bipolaire (1947-1991)',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Qu\'est-ce que la guerre froide ?',
            content: "La guerre froide (1947-1991) est une période de tension et de rivalité intense entre deux superpuissances : les États-Unis et l'URSS. Elle est qualifiée de « froide » car les deux Grands ne s'affrontent jamais directement militairement, mais s'opposent par :\n\n• Des guerres par procuration (Corée, Vietnam, Angola...) où chacun soutient un camp.\n• Une course aux armements nucléaires (« équilibre de la terreur »).\n• Une bataille idéologique : démocratie libérale et capitalisme (États-Unis) contre régime communiste à parti unique (URSS).\n• Une compétition économique, technologique (course à l'espace) et culturelle.\n\nLe monde est alors bipolaire : divisé en deux blocs antagonistes alignés sur l'une ou l'autre des deux superpuissances."
          },
          {
            type: 'keypoint',
            title: 'Les origines de la guerre froide (1945-1947)',
            content: "Dès la fin de la Seconde Guerre mondiale, des tensions apparaissent entre anciens alliés :\n\n• La conférence de Yalta (février 1945) divise l'Europe en zones d'influence. L'URSS installe des régimes communistes prosoviétiques en Europe de l'Est (« démocraties populaires »).\n\n• Le discours de Churchill sur le « rideau de fer » (mars 1946) : « De Stettin sur la Baltique à Trieste sur l'Adriatique, un rideau de fer est descendu à travers le continent. »\n\n• La doctrine Truman (mars 1947) : les États-Unis s'engagent à contenir l'expansion du communisme dans le monde (politique de « containment »).\n\n• Le plan Marshall (juin 1947) : aide économique américaine à l'Europe occidentale pour la reconstruire et l'éloigner du communisme. L'URSS refuse pour elle-même et ses satellites.\n\n• La création du Kominform (octobre 1947) : organisation soviétique de coordination des partis communistes du monde."
          },
          {
            type: 'keypoint',
            title: 'Les crises majeures de la guerre froide',
            content: "• Le blocus de Berlin (1948-1949) : l'URSS bloque les accès terrestres à Berlin-Ouest. Les Occidentaux organisent un pont aérien colossal pendant 11 mois pour ravitailler la ville. C'est la première grande crise de la guerre froide.\n\n• La guerre de Corée (1950-1953) : première guerre par procuration. La Corée du Nord (soutenue par l'URSS et la Chine) attaque la Corée du Sud (défendue par une coalition conduite par les États-Unis sous mandat de l'ONU). Armistice en 1953, sans vainqueur clair ; la Corée reste divisée au 38e parallèle.\n\n• La construction du mur de Berlin (13 août 1961) : l'URSS fait ériger un mur pour empêcher la fuite des Allemands de l'Est vers l'Ouest. Il devient le symbole de la division du monde en deux blocs.\n\n• La crise des missiles de Cuba (octobre 1962) : la crise la plus dangereuse de la guerre froide. L'URSS installe des missiles nucléaires à Cuba. Kennedy exige leur retrait et instaure un blocus naval. Après 13 jours de tension extrême, Khrouchtchev cède : les missiles sont démontés. Cette crise conduit à la création du « téléphone rouge » entre Washington et Moscou.\n\n• La guerre du Vietnam (1955-1975) : les États-Unis s'enlisent militairement au Vietnam du Sud pour empêcher la réunification communiste. Première défaite militaire des États-Unis dans l'histoire moderne (retrait en 1973, victoire communiste en 1975)."
          },
          {
            type: 'definition',
            title: 'La coexistence pacifique et la détente',
            content: "La guerre froide n'est pas linéaire : des périodes de tension alternent avec des phases de détente :\n\n• La coexistence pacifique (années 1950-1960) : après la mort de Staline (1953), Khrouchtchev prône une coexistence entre les deux systèmes tout en maintenant la compétition.\n\n• La détente (années 1970) : période de rapprochement relatif. Les accords SALT (1972) limitent les arsenaux nucléaires. La conférence d'Helsinki (1975) reconnaît les frontières européennes issues de 1945.\n\n• La deuxième guerre froide (1979-1985) : regain de tensions après l'invasion soviétique de l'Afghanistan (1979) et l'élection de Reagan aux États-Unis (1981) qui relance la course aux armements."
          },
          {
            type: 'keypoint',
            title: 'La fin de la guerre froide (1985-1991)',
            content: "• L'arrivée au pouvoir de Mikhaïl Gorbatchev en URSS (1985) marque un tournant. Il lance deux réformes majeures :\n  - La glasnost (transparence) : liberté d'expression et de la presse.\n  - La perestroïka (restructuration) : réformes économiques pour moderniser l'URSS.\n\n• La chute du mur de Berlin (9 novembre 1989) : les Allemands de l'Est brisent le mur dans l'allégresse. C'est le symbole de l'effondrement du bloc soviétique.\n\n• Les révolutions de velours (1989) : les régimes communistes d'Europe de l'Est s'effondrent pacifiquement les uns après les autres (Pologne, Hongrie, Tchécoslovaquie, Roumanie...).\n\n• La réunification allemande (3 octobre 1990).\n\n• La dissolution de l'URSS (25 décembre 1991) : Gorbatchev démissionne, l'URSS est remplacée par 15 républiques indépendantes. Boris Eltsine devient président de la Russie. C'est la fin officielle de la guerre froide.\n\nConséquence : les États-Unis deviennent la seule superpuissance mondiale (hyperpuissance) dans un monde désormais unipolaire."
          },
          {
            type: 'warning',
            title: 'Dates et notions clés pour le Brevet',
            content: "1947 : Doctrine Truman et plan Marshall → début officiel de la guerre froide.\n1948-1949 : Blocus de Berlin / pont aérien allié.\n1950-1953 : Guerre de Corée.\n13 août 1961 : Construction du mur de Berlin.\nOctobre 1962 : Crise des missiles de Cuba (13 jours qui faillirent déclencher la Troisième Guerre mondiale).\n1979 : Invasion soviétique de l'Afghanistan.\n9 novembre 1989 : Chute du mur de Berlin.\n25 décembre 1991 : Dissolution de l'URSS.\n\nNotions : containment, rideau de fer, équilibre de la terreur, coexistence pacifique, glasnost, perestroïka."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-3e-ch3-q1',
        title: 'Quiz : La guerre froide',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Pourquoi parle-t-on de guerre « froide » entre les États-Unis et l'URSS ?",
            options: [
              "Parce que les combats avaient lieu dans des pays très froids comme la Sibérie",
              "Parce que les deux superpuissances ne s'affrontent jamais directement militairement",
              "Parce que les négociations se déroulaient dans le froid de l'hiver européen",
              "Parce que la guerre se résumait à des échanges diplomatiques glacials"
            ],
            correctAnswer: 1,
            explanation: "La guerre est dite « froide » car les États-Unis et l'URSS ne s'affrontent jamais directement sur les champs de bataille. Ils s'opposent par des moyens indirects : propagande, course aux armements, guerres par procuration et compétition idéologique."
          },
          {
            id: 'q2',
            question: "Quelle crise de 1962 a failli déclencher une guerre nucléaire entre les États-Unis et l'URSS ?",
            options: [
              "La guerre de Corée",
              "La crise des missiles de Cuba",
              "Le blocus de Berlin",
              "L'invasion soviétique de l'Afghanistan"
            ],
            correctAnswer: 1,
            explanation: "La crise des missiles de Cuba (octobre 1962) est la crise la plus dangereuse de la guerre froide. L'installation de missiles soviétiques à Cuba, à 150 km des côtes américaines, conduit à 13 jours de tension extrême entre Kennedy et Khrouchtchev. Elle est la situation qui s'est approchée le plus d'une guerre nucléaire mondiale."
          },
          {
            id: 'q3',
            question: "Quel événement symbolique marque la fin de la guerre froide en novembre 1989 ?",
            options: [
              "La dissolution de l'URSS",
              "La chute du mur de Berlin",
              "La réunification allemande",
              "La démission de Gorbatchev"
            ],
            correctAnswer: 1,
            explanation: "La chute du mur de Berlin, le 9 novembre 1989, est le symbole de la fin de la guerre froide. Le mur, érigé en 1961 pour empêcher la fuite des Allemands de l'Est, tombe sous la pression des manifestants. C'est l'image la plus forte de l'effondrement du bloc soviétique."
          },
          {
            id: 'q4',
            question: "Que désigne la « politique de containment » (endiguement) lancée par les États-Unis en 1947 ?",
            options: [
              "La politique d'isolationnisme américain, refus de toute alliance",
              "La stratégie américaine visant à empêcher l'expansion du communisme dans le monde",
              "Le plan américain de reconstruction économique de l'Europe",
              "L'accord américano-soviétique de limitation des armements nucléaires"
            ],
            correctAnswer: 1,
            explanation: "La doctrine Truman (mars 1947) définit la politique de containment (endiguement) : les États-Unis s'engagent à contenir l'expansion du communisme, notamment en aidant les pays menacés par des mouvements communistes. C'est la base de la politique étrangère américaine pendant toute la guerre froide."
          },
          {
            id: 'q5',
            question: "Quelles réformes Gorbatchev lance-t-il en URSS à partir de 1985, contribuant à la fin du régime soviétique ?",
            options: [
              "Le plan Marshall soviétique et la dénucléarisation",
              "La glasnost (transparence) et la perestroïka (restructuration)",
              "La collectivisation agricole et l'industrialisation forcée",
              "La démocratisation immédiate et la privatisation de l'économie"
            ],
            correctAnswer: 1,
            explanation: "Gorbatchev lance deux réformes majeures : la glasnost (ouverture et transparence, liberté d'expression) et la perestroïka (restructuration économique et politique). Ces réformes, qui visaient à moderniser l'URSS, contribuèrent paradoxalement à son effondrement en libérant les forces centrifuges."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-3e-ch3-e1',
        title: 'Vrai ou Faux : La guerre froide',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le mur de Berlin est construit en 1961 par l'URSS pour empêcher les Allemands de l'Est de fuir vers l'Ouest.",
            isTrue: true,
            explanation: "Le mur de Berlin est érigé dans la nuit du 12 au 13 août 1961 par les autorités est-allemandes, avec le soutien de l'URSS. Avant sa construction, environ 3,5 millions d'Allemands de l'Est avaient fui vers l'Ouest depuis 1949, une hémorragie humaine et économique insupportable pour le régime communiste."
          },
          {
            type: 'true-false',
            statement: "Pendant la guerre froide, les États-Unis et l'URSS se sont directement affrontés militairement lors de la guerre du Vietnam.",
            isTrue: false,
            explanation: "Non, les États-Unis et l'URSS ne se sont jamais directement affrontés. Au Vietnam, les États-Unis combattaient directement, mais l'URSS se contentait de soutenir le Nord-Vietnam par des armes, du matériel et des conseillers militaires. C'est le principe des « guerres par procuration » caractéristique de la guerre froide."
          },
          {
            type: 'true-false',
            statement: "La dissolution de l'URSS a lieu le 25 décembre 1991, marquant officiellement la fin de la guerre froide.",
            isTrue: true,
            explanation: "Le 25 décembre 1991, Mikhaïl Gorbatchev annonce sa démission et la dissolution de l'Union soviétique. L'URSS est remplacée par la Communauté des États Indépendants (CEI), regroupant 11 des 15 anciennes républiques soviétiques. C'est la fin officielle de la guerre froide."
          },
          {
            type: 'true-false',
            statement: "Le plan Marshall est un plan soviétique d'aide économique aux pays d'Europe de l'Est.",
            isTrue: false,
            explanation: "Non, le plan Marshall est un plan américain d'aide économique à l'Europe occidentale, proposé en juin 1947. L'URSS refuse d'y participer et interdit à ses satellites d'y adhérer, considérant qu'il s'agit d'un instrument d'influence américaine. Elle y oppose le Kominform et le Kominform (organisation des partis communistes)."
          }
        ]
      }
    ]
  },
  {
    id: 'hg-3e-ch4',
    subjectId: 'histoire-geo',
    grade: '3e',
    title: 'Les aires urbaines en France',
    description: "Comprendre l'organisation du territoire français à travers les aires urbaines, la métropolisation et les déséquilibres entre espaces urbains et ruraux",
    order: 4,
    lessons: [
      {
        id: 'hg-3e-ch4-l1',
        title: 'Les aires urbaines en France : métropolisation et organisation du territoire',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Définitions : ville, agglomération et aire urbaine',
            content: "• Une ville (au sens statistique) : en France, toute commune comptant plus de 2 000 habitants agglomérés au chef-lieu.\n\n• Une agglomération : une ville-centre et ses banlieues qui forment un espace bâti continu (sans coupure de plus de 200 m).\n\n• Une aire urbaine (ou « grande aire urbaine ») : selon l'INSEE, une aire urbaine comprend :\n  - Un pôle urbain (agglomération de plus de 10 000 emplois).\n  - Une couronne périurbaine : communes dont 40 % ou plus des actifs travaillent dans le pôle ou dans des communes attirées par celui-ci.\n\nL'aire urbaine est le territoire réel d'influence d'une ville, incluant les zones où les habitants font leurs achats, travaillent ou se divertissent dans la ville-centre.\n\nExemple : L'aire urbaine de Paris couvre environ 17 millions d'habitants, soit plus d'un quart de la population française."
          },
          {
            type: 'keypoint',
            title: 'La métropolisation : concentration dans les grandes villes',
            content: "La métropolisation est le processus par lequel les plus grandes villes (métropoles) concentrent de plus en plus de population, d'activités économiques, de fonctions de commandement et d'équipements, au détriment des villes moyennes et des espaces ruraux.\n\nLes métropoles françaises concentrent :\n• Les sièges sociaux des grandes entreprises et multinationales.\n• Les universités, grandes écoles et centres de recherche.\n• Les hôpitaux universitaires (CHU) et équipements culturels de haut niveau.\n• Les nœuds de transport (aéroports internationaux, gares TGV).\n• La majorité des emplois qualifiés et des activités de services supérieurs.\n\nEn France, la métropolisation profite surtout à Paris, Lyon, Marseille, Bordeaux, Toulouse, Nantes, Lille et Strasbourg."
          },
          {
            type: 'keypoint',
            title: 'La hiérarchie urbaine française',
            content: "Le réseau de villes françaises est organisé de façon hiérarchique :\n\n1er niveau — Paris, la métropole mondiale :\nAvec environ 12 millions d'habitants dans son agglomération et 17 millions dans son aire urbaine, Paris est une ville mondiale (« ville globale ») qui rayonne à l'échelle internationale. Elle concentre à elle seule 30 % du PIB français.\n\n2e niveau — Les métropoles régionales :\nLyon (2e ville de France), Marseille-Aix, Bordeaux, Toulouse, Nantes, Lille, Nice, Strasbourg. Elles comptent de 500 000 à 2 millions d'habitants et jouent un rôle de commandement à l'échelle régionale.\n\n3e niveau — Les villes moyennes :\nDe 20 000 à 200 000 habitants. Elles offrent des services à un bassin de vie local mais peinent à retenir les jeunes et les activités face à la concurrence des métropoles.\n\n4e niveau — Les petites villes et les bourgs :\nVilles de moins de 20 000 habitants, souvent en difficulté économique dans les espaces ruraux ou industriels en reconversion."
          },
          {
            type: 'definition',
            title: 'Périurbanisation et étalement urbain',
            content: "La périurbanisation est le phénomène d'extension des villes vers leurs périphéries (zones périurbaines ou rurbaines), caractérisé par :\n\n• Des habitants qui vivent en zone périurbaine (villages ou lotissements en périphérie) tout en travaillant en ville-centre : les « navetteurs » ou « migrants pendulaires ».\n\n• Une forte croissance de l'habitat pavillonnaire individuel dans les communes rurales proches des grandes villes.\n\n• Un étalement urbain qui consomme des espaces agricoles et naturels, génère de la dépendance à la voiture et multiplie les déplacements.\n\nLa périurbanisation est alimentée par la recherche d'un cadre de vie plus agréable (maison avec jardin, calme), des prix fonciers moins élevés qu'en centre-ville, et le développement des infrastructures de transport.\n\nConséquences problématiques :\n- Consommation d'espaces naturels et agricoles (artificialisation des sols).\n- Dépendance à la voiture et émissions de CO₂.\n- Coûts d'infrastructure élevés pour les collectivités (routes, réseaux, écoles...)."
          },
          {
            type: 'keypoint',
            title: 'Les déséquilibres du territoire français',
            content: "Le territoire français est marqué par d'importants déséquilibres :\n\n• La macrocéphalie parisienne : Paris est disproportionnément grande par rapport aux autres villes françaises. Lyon (2e ville) est 5 fois plus petite que Paris, ce qui est très atypique en Europe. Cette hypertrophie de la capitale est héritée du centralisme français.\n\n• Des espaces en difficulté :\n  - Les zones rurales enclavées (diagonale du vide : de la Meuse aux Landes) qui souffrent de déprise agricole, de désertification des services publics et de vieillissement de la population.\n  - Les banlieues défavorisées des grandes villes (Zones Urbaines Sensibles / QPV) qui cumulent chômage, pauvreté et difficultés sociales.\n  - Les villes moyennes délaissées qui perdent leurs commerces, emplois et habitants au profit des métropoles.\n\n• Les politiques d'aménagement du territoire :\n  - La DATAR (Délégation à l'Aménagement du Territoire) depuis 1963.\n  - La politique de décentralisation (1982) pour rééquilibrer au profit des régions.\n  - Les pôles de compétitivité pour concentrer l'innovation dans des territoires spécifiques."
          },
          {
            type: 'warning',
            title: 'Notions et chiffres clés pour le Brevet',
            content: "Chiffres à retenir :\n- Plus de 80 % de la population française vit dans des aires urbaines.\n- L'aire urbaine de Paris regroupe environ 17 millions d'habitants (plus d'1/4 de la population française).\n- La France compte 12 grandes métropoles définies par la loi NOTRe (2015).\n\nNotions indispensables : aire urbaine, métropolisation, périurbanisation, étalement urbain, diagonale du vide, macrocéphalie, navetteur / migrant pendulaire, pôle urbain, couronne périurbaine.\n\nExemples à mobiliser : Paris (ville mondiale), Lyon (métropole régionale), la « diagonale du vide » (espaces ruraux dépeuplés), les banlieues (QPV)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-3e-ch4-q1',
        title: 'Quiz : Les aires urbaines en France',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qu'est-ce qu'une aire urbaine selon l'INSEE ?",
            options: [
              "Uniquement la ville-centre et ses quartiers",
              "Un pôle urbain et sa couronne périurbaine dont les habitants travaillent principalement dans la ville-centre",
              "L'ensemble des communes d'un département",
              "Une zone industrielle en périphérie d'une grande ville"
            ],
            correctAnswer: 1,
            explanation: "Une aire urbaine comprend un pôle urbain (agglomération d'au moins 10 000 emplois) et une couronne périurbaine, dont au moins 40 % des actifs résidents travaillent dans le pôle. C'est le territoire réel d'influence d'une ville."
          },
          {
            id: 'q2',
            question: "Qu'est-ce que la métropolisation ?",
            options: [
              "La construction de nouvelles lignes de métro dans les grandes villes",
              "Le processus par lequel les grandes villes concentrent populations, activités et fonctions de commandement",
              "Le mouvement de population des villes vers les campagnes",
              "La création administrative de nouvelles métropoles par l'État"
            ],
            correctAnswer: 1,
            explanation: "La métropolisation est le processus de concentration croissante des populations, des activités économiques et des fonctions de commandement (décision, finance, innovation) dans les plus grandes villes, au détriment des espaces moins bien dotés."
          },
          {
            id: 'q3',
            question: "Quelle est la deuxième ville de France par sa population ?",
            options: ['Marseille', 'Lyon', 'Toulouse', 'Bordeaux'],
            correctAnswer: 1,
            explanation: "Lyon est la deuxième métropole française, loin derrière Paris. L'agglomération lyonnaise compte environ 2 millions d'habitants. Marseille est la troisième ville de France en termes de population communale, mais Lyon reste la deuxième métropole française."
          },
          {
            id: 'q4',
            question: "Qu'est-ce que la périurbanisation ?",
            options: [
              "La concentration des habitants dans les centres-villes",
              "L'extension des villes vers leurs périphéries avec des habitants qui travaillent en ville-centre",
              "La transformation des zones industrielles en logements",
              "Le dépeuplement des villes moyennes au profit des villages"
            ],
            correctAnswer: 1,
            explanation: "La périurbanisation désigne l'extension des villes vers leurs périphéries. Des habitants s'installent dans des communes rurales ou périurbaines (souvent en maison individuelle) tout en continuant à travailler dans la ville-centre, ce qui génère d'importants déplacements quotidiens."
          },
          {
            id: 'q5',
            question: "Qu'appelle-t-on la « diagonale du vide » en France ?",
            options: [
              "L'autoroute A6 qui relie Paris à Lyon",
              "Une zone de faible densité de population qui s'étend de la Meuse aux Landes",
              "Le tracé du TGV Paris-Bordeaux",
              "La frontière entre zones rurales et zones urbaines en France"
            ],
            correctAnswer: 1,
            explanation: "La « diagonale du vide » (ou diagonale des faibles densités) désigne une bande de territoire allant de la Meuse (nord-est) aux Landes (sud-ouest), caractérisée par une faible densité de population, le vieillissement des habitants, le recul des services publics et la déprise agricole."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-3e-ch4-e1',
        title: 'Vrai ou Faux : Les aires urbaines en France',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Plus de 80 % de la population française vit dans des aires urbaines.",
            isTrue: true,
            explanation: "Oui, la France est un pays majoritairement urbanisé : plus de 80 % de sa population vit dans des aires urbaines. Cela traduit un phénomène d'urbanisation très avancé, même si la France conserve une image rurale dans l'imaginaire collectif."
          },
          {
            type: 'true-false',
            statement: "La métropolisation profite de manière équitable à toutes les villes françaises, grandes et petites.",
            isTrue: false,
            explanation: "Non, la métropolisation crée des inégalités territoriales. Elle profite principalement aux grandes métropoles (Paris, Lyon, Bordeaux, Toulouse...) qui concentrent emplois, formations et services de haut niveau, tandis que les villes moyennes et les espaces ruraux se trouvent souvent marginalisés et perdent de leur attractivité."
          },
          {
            type: 'true-false',
            statement: "La périurbanisation entraîne une consommation d'espaces agricoles et une dépendance accrue à la voiture.",
            isTrue: true,
            explanation: "Oui, l'étalement urbain lié à la périurbanisation consomme des espaces naturels et agricoles (artificialisation des sols) et génère une forte dépendance à la voiture, les zones périurbaines étant souvent mal desservies par les transports en commun. C'est un enjeu environnemental majeur."
          },
          {
            type: 'true-false',
            statement: "Paris représente une ville parmi d'autres en France, sans poids particulier sur le reste du territoire national.",
            isTrue: false,
            explanation: "Paris est une métropole mondiale hors norme dans le contexte français : elle concentre environ 30 % du PIB national, les sièges de la plupart des grandes entreprises, les principales institutions politiques et culturelles, et plus du quart de la population française dans son aire urbaine. Ce déséquilibre est appelé « macrocéphalie parisienne »."
          },
          {
            type: 'true-false',
            statement: "La couronne périurbaine d'une aire urbaine regroupe les communes dont au moins 40 % des actifs travaillent dans le pôle urbain.",
            isTrue: true,
            explanation: "Selon la définition de l'INSEE, la couronne périurbaine est constituée des communes dont au moins 40 % des actifs résidents travaillent dans le pôle urbain ou dans des communes attirées par ce pôle. C'est ce critère fonctionnel (les flux de travail) qui définit l'appartenance à une aire urbaine, et non uniquement la continuité du bâti."
          }
        ]
      }
    ]
  }
];
