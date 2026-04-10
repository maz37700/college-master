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
];
