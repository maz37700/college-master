import type { Chapter } from '../../types';

export const emc5e: Chapter[] = [
  {
    id: 'emc-5e-ch1',
    subjectId: 'emc',
    grade: '5e',
    title: "L'égalité et les discriminations",
    description: "Comprendre le principe d'égalité, identifier les discriminations et connaître les protections juridiques",
    order: 1,
    lessons: [
      {
        id: 'emc-5e-ch1-l1',
        title: "L'égalité, les discriminations et la loi",
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "En France, l'égalité est un principe fondamental inscrit dans la devise nationale : « Liberté, Égalité, Fraternité ». Elle est également garantie par la Constitution de 1958 et par la Déclaration des droits de l'homme et du citoyen de 1789. Pourtant, dans la réalité, des inégalités et des discriminations persistent. Les reconnaître et les combattre est un enjeu citoyen essentiel."
          },
          {
            type: 'keypoint',
            title: "Le principe d'égalité",
            content: "- Toutes les personnes ont la même valeur et les mêmes droits fondamentaux\n- L'égalité formelle : la loi s'applique de la même façon à tous\n- L'égalité réelle : chacun doit pouvoir exercer ses droits effectivement\n- Elle est protégée par la Constitution, la loi et les institutions"
          },
          {
            type: 'definition',
            title: 'La discrimination',
            content: "Une discrimination est le fait de traiter une personne de façon défavorable en raison d'un critère qui lui est propre et qui n'est pas justifié. En France, la loi interdit 25 critères de discrimination, parmi lesquels : l'origine, le sexe, l'âge, le handicap, la religion, l'orientation sexuelle, l'apparence physique ou la situation de famille."
          },
          {
            type: 'keypoint',
            title: 'Les principaux types de discrimination',
            content: "- Le racisme et la xénophobie : discrimination fondée sur l'origine ou la nationalité\n- Le sexisme : discrimination fondée sur le sexe ou le genre\n- L'homophobie : discrimination fondée sur l'orientation sexuelle\n- La handiphobie : discrimination fondée sur le handicap\n- L'antisémitisme : discrimination envers les personnes de confession ou d'origine juive\n- L'âgisme : discrimination fondée sur l'âge"
          },
          {
            type: 'text',
            content: "Il existe deux formes de discrimination. La discrimination directe est visible et volontaire : refuser un emploi à quelqu'un en raison de son origine, par exemple. La discrimination indirecte est moins évidente : une règle apparemment neutre peut désavantager certaines personnes. Par exemple, une condition de diplôme qui, en pratique, exclut une catégorie de personnes."
          },
          {
            type: 'definition',
            title: 'Le Défenseur des droits',
            content: "Le Défenseur des droits est une autorité indépendante créée en 2011, inscrite dans la Constitution. Il est chargé de défendre les droits et libertés des citoyens, de lutter contre les discriminations et de promouvoir l'égalité. Toute personne qui s'estime victime d'une discrimination peut saisir gratuitement le Défenseur des droits."
          },
          {
            type: 'keypoint',
            title: 'La loi contre les discriminations',
            content: "- La loi française punit les discriminations de 3 ans d'emprisonnement et 45 000 € d'amende\n- La loi du 27 mai 2008 interdit toute discrimination dans l'emploi, l'éducation et l'accès aux biens et services\n- Les propos et actes racistes, antisémites ou homophobes sont pénalement sanctionnés\n- La loi protège également les victimes de harcèlement discriminatoire"
          },
          {
            type: 'text',
            content: "Face à une discrimination, plusieurs recours existent : témoigner et soutenir la victime, alerter un adulte de confiance, contacter le Défenseur des droits (formulaire en ligne ou courrier), porter plainte auprès de la police ou de la gendarmerie, ou saisir un tribunal. L'éducation et la sensibilisation sont aussi des moyens essentiels pour prévenir les discriminations au quotidien."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'emc-5e-ch1-q1',
        title: "Quiz : L'égalité et les discriminations",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Combien de critères de discrimination sont reconnus et interdits par la loi française ?",
            options: ['10', '18', '25', '32'],
            correctAnswer: 2,
            explanation: "La loi française interdit 25 critères de discrimination, dont l'origine, le sexe, l'âge, le handicap, la religion, l'orientation sexuelle et l'apparence physique."
          },
          {
            id: 'q2',
            question: "Quelle institution peut être saisie gratuitement par une victime de discrimination en France ?",
            options: ["Le Conseil d'État", 'Le Défenseur des droits', 'Le Sénat', "La Cour d'assises"],
            correctAnswer: 1,
            explanation: "Le Défenseur des droits, autorité indépendante inscrite dans la Constitution, peut être saisi gratuitement par toute personne s'estimant victime d'une discrimination."
          },
          {
            id: 'q3',
            question: "Qu'est-ce qu'une discrimination indirecte ?",
            options: [
              "Une discrimination visant plusieurs personnes à la fois",
              "Une règle apparemment neutre qui désavantage en pratique certaines personnes",
              "Un refus explicite fondé sur l'origine d'une personne",
              "Une discrimination commise sans intention de nuire"
            ],
            correctAnswer: 1,
            explanation: "La discrimination indirecte est une règle ou pratique apparemment neutre qui, en réalité, désavantage certaines personnes en raison d'un critère protégé par la loi."
          },
          {
            id: 'q4',
            question: "Quelle est la peine maximale prévue par la loi française pour un acte discriminatoire ?",
            options: [
              "1 an d'emprisonnement et 10 000 € d'amende",
              "2 ans d'emprisonnement et 30 000 € d'amende",
              "3 ans d'emprisonnement et 45 000 € d'amende",
              "5 ans d'emprisonnement et 75 000 € d'amende"
            ],
            correctAnswer: 2,
            explanation: "La loi française punit les discriminations de 3 ans d'emprisonnement et 45 000 € d'amende."
          },
          {
            id: 'q5',
            question: "Lequel de ces actes est un exemple de discrimination fondée sur le sexisme ?",
            options: [
              "Refuser l'accès à un club en raison de l'âge",
              "Payer une femme moins qu'un homme pour le même travail",
              "Exclure une personne en raison de sa religion",
              "Moquer une personne en raison de sa nationalité"
            ],
            correctAnswer: 1,
            explanation: "Payer une femme moins qu'un homme pour un travail identique est une discrimination directe fondée sur le sexe, c'est-à-dire du sexisme, interdit par la loi."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'emc-5e-ch1-e1',
        title: "Vrai ou Faux : Égalité et discriminations",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "En France, la discrimination est autorisée dans les entreprises privées car elles ne sont pas soumises à la loi.",
            isTrue: false,
            explanation: "Faux. La loi française interdit les discriminations dans tous les domaines, y compris l'emploi dans les entreprises privées, l'éducation et l'accès aux biens et services."
          },
          {
            type: 'true-false',
            statement: "Le Défenseur des droits est une autorité indépendante inscrite dans la Constitution française.",
            isTrue: true,
            explanation: "Vrai. Créé en 2011, le Défenseur des droits est une autorité constitutionnelle indépendante chargée de protéger les droits des citoyens et de lutter contre les discriminations."
          },
          {
            type: 'true-false',
            statement: "Une discrimination indirecte peut être commise même sans intention de discriminer.",
            isTrue: true,
            explanation: "Vrai. La discrimination indirecte résulte d'une règle ou pratique qui semble neutre, mais qui désavantage en réalité certaines personnes, même sans volonté de nuire de la part de son auteur."
          },
          {
            type: 'true-false',
            statement: "L'égalité formelle garantit que chaque personne peut exercer ses droits de façon effective dans la réalité quotidienne.",
            isTrue: false,
            explanation: "Faux. L'égalité formelle signifie que la loi s'applique de la même manière à tous. C'est l'égalité réelle qui vise à garantir que chaque personne peut effectivement exercer ses droits dans la pratique."
          }
        ]
      }
    ]
  }
];
