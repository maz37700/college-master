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
  },
  {
    id: 'emc-5e-ch2',
    subjectId: 'emc',
    grade: '5e',
    title: 'La liberté',
    description: "Comprendre le concept de liberté, ses fondements, ses limites et son articulation avec les droits des autres",
    order: 2,
    lessons: [
      {
        id: 'emc-5e-ch2-l1',
        title: 'La liberté : définition, fondements et limites',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "La liberté est l'une des valeurs fondatrices de la République française. Elle figure en première position dans la devise nationale « Liberté, Égalité, Fraternité » et est au cœur de la Déclaration des droits de l'homme et du citoyen de 1789. Mais qu'est-ce que la liberté ? Comment s'exerce-t-elle ? Quelles en sont les limites ?"
          },
          {
            type: 'definition',
            title: 'La liberté',
            content: "La liberté est le pouvoir d'agir, de penser et de s'exprimer selon sa propre volonté, sans être soumis à une contrainte extérieure injustifiée. Elle comprend à la fois une dimension individuelle (les libertés personnelles) et une dimension collective (les libertés politiques et civiques)."
          },
          {
            type: 'keypoint',
            title: 'Les grandes libertés fondamentales',
            content: "- La liberté de conscience et de religion : chacun est libre de croire ou de ne pas croire\n- La liberté d'expression : liberté de dire, écrire, publier ses opinions\n- La liberté de la presse : les journalistes peuvent informer sans censure de l'État\n- La liberté de réunion et d'association : se rassembler et créer des associations\n- La liberté d'aller et venir : circuler librement sur le territoire\n- La liberté du travail : choisir son métier"
          },
          {
            type: 'text',
            content: "L'article 4 de la Déclaration des droits de l'homme et du citoyen de 1789 pose le principe essentiel : « La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui. » Cela signifie que la liberté de chacun s'arrête là où commence celle des autres. La loi fixe ces limites pour permettre la vie en société."
          },
          {
            type: 'keypoint',
            title: 'Les limites de la liberté',
            content: "- La liberté s'exerce dans le respect des droits d'autrui\n- La loi peut restreindre certaines libertés pour protéger l'ordre public, la sécurité ou la santé\n- Les discours de haine, les appels à la violence et la diffamation ne sont pas protégés par la liberté d'expression\n- L'état d'urgence peut temporairement restreindre certaines libertés en cas de menace grave"
          },
          {
            type: 'definition',
            title: 'La laïcité',
            content: "La laïcité est un principe qui garantit la liberté de conscience et de religion en séparant les institutions publiques des religions. En France, la loi de 1905 sépare l'Église de l'État. Dans les écoles publiques, le port de signes religieux ostensibles est interdit afin de garantir à tous les élèves un espace neutre et commun."
          },
          {
            type: 'text',
            content: "La liberté n'est pas seulement un droit, c'est aussi une responsabilité. Exercer sa liberté de façon responsable, c'est tenir compte des conséquences de ses actes sur les autres et sur la société. C'est pourquoi la liberté est indissociable de la notion de responsabilité individuelle et collective."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'emc-5e-ch2-q1',
        title: 'Quiz : La liberté',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Selon l'article 4 de la DDHC de 1789, où s'arrête la liberté de chacun ?",
            options: [
              "Là où commence l'autorité de l'État",
              "Là où commence la liberté des autres",
              "Là où la loi le décide arbitrairement",
              "Elle ne s'arrête jamais"
            ],
            correctAnswer: 1,
            explanation: "L'article 4 de la Déclaration des droits de l'homme et du citoyen stipule que la liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui : la liberté de chacun s'arrête là où commence celle des autres."
          },
          {
            id: 'q2',
            question: "Quelle loi a séparé l'Église de l'État en France, posant le principe de laïcité ?",
            options: ['La loi de 1789', 'La loi de 1881', 'La loi de 1905', 'La loi de 1958'],
            correctAnswer: 2,
            explanation: "La loi du 9 décembre 1905 a séparé les Églises de l'État, fondant le principe de laïcité en France."
          },
          {
            id: 'q3',
            question: "Laquelle de ces affirmations est correcte concernant la liberté d'expression ?",
            options: [
              "Elle est absolue et sans limite",
              "Elle ne s'applique qu'aux journalistes",
              "Elle ne protège pas les discours de haine ni les appels à la violence",
              "Elle interdit toute critique du gouvernement"
            ],
            correctAnswer: 2,
            explanation: "La liberté d'expression est un droit fondamental, mais elle ne protège pas les propos haineux, les appels à la violence, la diffamation ou l'incitation à la discrimination, qui sont sanctionnés par la loi."
          },
          {
            id: 'q4',
            question: "Quelle est la première valeur citée dans la devise de la République française ?",
            options: ['Égalité', 'Fraternité', 'Liberté', 'Laïcité'],
            correctAnswer: 2,
            explanation: "La devise de la République française est « Liberté, Égalité, Fraternité ». La liberté est la première valeur citée."
          },
          {
            id: 'q5',
            question: "Dans les écoles publiques françaises, que prévoit la loi concernant les signes religieux ?",
            options: [
              "Ils sont autorisés pour tous les élèves",
              "Ils sont interdits uniquement pour les enseignants",
              "Le port de signes religieux ostensibles est interdit pour les élèves",
              "Seuls les signes islamiques sont interdits"
            ],
            correctAnswer: 2,
            explanation: "La loi de 2004 interdit le port de signes religieux ostensibles à tous les élèves dans les écoles, collèges et lycées publics, afin de garantir un espace neutre et laïque pour tous."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'emc-5e-ch2-e1',
        title: 'Vrai ou Faux : La liberté',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La liberté d'expression permet de tenir des propos racistes ou haineux sans être sanctionné.",
            isTrue: false,
            explanation: "Faux. La liberté d'expression a des limites légales : les propos racistes, antisémites, homophobes ou incitant à la haine sont interdits et pénalement sanctionnés en France."
          },
          {
            type: 'true-false',
            statement: "La laïcité garantit la liberté de conscience et de religion en séparant les institutions publiques des religions.",
            isTrue: true,
            explanation: "Vrai. La laïcité, fondée sur la loi de 1905, garantit que l'État est neutre vis-à-vis des religions et que chacun peut croire ou ne pas croire librement."
          },
          {
            type: 'true-false',
            statement: "La liberté est un droit absolu qui ne peut jamais être limité par la loi.",
            isTrue: false,
            explanation: "Faux. La liberté peut être limitée par la loi pour protéger les droits d'autrui, l'ordre public, la sécurité et la santé. Aucune liberté n'est absolue dans une société démocratique."
          },
          {
            type: 'true-false',
            statement: "La liberté de réunion et d'association est une liberté fondamentale garantie en France.",
            isTrue: true,
            explanation: "Vrai. La liberté de réunion et d'association est une liberté fondamentale qui permet aux citoyens de se rassembler et de créer des associations pour défendre des intérêts communs."
          },
          {
            type: 'true-false',
            statement: "Exercer sa liberté de façon responsable, c'est tenir compte des conséquences de ses actes sur les autres.",
            isTrue: true,
            explanation: "Vrai. La liberté s'accompagne de responsabilité. Chaque individu doit mesurer l'impact de ses actes sur autrui et sur la société."
          }
        ]
      }
    ]
  },
  {
    id: 'emc-5e-ch3',
    subjectId: 'emc',
    grade: '5e',
    title: 'La responsabilité individuelle et collective',
    description: "Comprendre ce qu'est la responsabilité, distinguer responsabilité individuelle et collective, et connaître ses formes juridiques et morales",
    order: 3,
    lessons: [
      {
        id: 'emc-5e-ch3-l1',
        title: 'Être responsable : individu, groupe et société',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Être citoyen, c'est non seulement jouir de droits, mais aussi assumer des responsabilités envers soi-même, envers les autres et envers la société. La responsabilité est une notion centrale en EMC : elle articule la liberté individuelle avec les obligations que la vie en commun impose à chacun."
          },
          {
            type: 'definition',
            title: 'La responsabilité',
            content: "La responsabilité est l'obligation de répondre de ses actes et d'en assumer les conséquences. Être responsable, c'est reconnaître que ses choix et ses actions ont des effets sur soi-même, sur les autres et sur l'environnement, et accepter d'en répondre."
          },
          {
            type: 'keypoint',
            title: 'Responsabilité individuelle et responsabilité collective',
            content: "- La responsabilité individuelle : chaque personne répond de ses propres actes\n- La responsabilité collective : un groupe (une famille, une classe, une entreprise, un État) peut être tenu responsable des actes commis en son nom\n- Ces deux formes de responsabilité sont complémentaires et parfois imbriquées"
          },
          {
            type: 'definition',
            title: 'La responsabilité civile',
            content: "La responsabilité civile oblige à réparer le préjudice causé à autrui. Si l'on casse un objet appartenant à quelqu'un, si l'on blesse quelqu'un par maladresse, la loi prévoit une réparation (souvent financière). Les parents sont civilement responsables des actes de leurs enfants mineurs."
          },
          {
            type: 'definition',
            title: 'La responsabilité pénale',
            content: "La responsabilité pénale concerne les infractions à la loi (contraventions, délits, crimes). Elle entraîne des sanctions : amende, travaux d'intérêt général, emprisonnement. En France, la responsabilité pénale est atténuée pour les mineurs : des tribunaux spéciaux (tribunaux pour enfants) traitent les affaires les concernant."
          },
          {
            type: 'keypoint',
            title: 'La responsabilité morale et citoyenne',
            content: "- La responsabilité morale : agir selon ses valeurs et sa conscience, même sans contrainte légale\n- La responsabilité citoyenne : s'impliquer dans la vie de la cité, voter, participer, respecter les règles communes\n- La responsabilité environnementale : tenir compte de l'impact de ses actes sur la planète\n- La solidarité : répondre collectivement aux difficultés d'autrui"
          },
          {
            type: 'text',
            content: "La responsabilité ne se réduit pas à la peur de la sanction. Un citoyen responsable agit de façon éthique parce qu'il est convaincu que ses actes ont une valeur morale et sociale. C'est en ce sens que liberté et responsabilité sont inséparables : on ne peut jouir de ses libertés que si l'on accepte d'en répondre."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'emc-5e-ch3-q1',
        title: 'Quiz : La responsabilité individuelle et collective',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qu'est-ce que la responsabilité civile ?",
            options: [
              "L'obligation d'aller voter aux élections",
              "L'obligation de réparer le préjudice causé à autrui",
              "La sanction pénale prononcée par un tribunal",
              "Le droit de refuser une mission dangereuse"
            ],
            correctAnswer: 1,
            explanation: "La responsabilité civile oblige à réparer les dommages causés à autrui, le plus souvent par une indemnisation financière."
          },
          {
            id: 'q2',
            question: "Qui est civilement responsable des actes d'un enfant mineur en France ?",
            options: ['L\'enfant lui-même', 'Ses parents', 'Son école', "L'État"],
            correctAnswer: 1,
            explanation: "En France, les parents sont civilement responsables des dommages causés par leurs enfants mineurs. Ils peuvent donc être tenus d'indemniser les victimes."
          },
          {
            id: 'q3',
            question: "Quelle juridiction traite les affaires pénales impliquant des mineurs en France ?",
            options: ['La Cour d\'assises', 'Le tribunal correctionnel', 'Le tribunal pour enfants', 'Le Conseil d\'État'],
            correctAnswer: 2,
            explanation: "Les affaires pénales impliquant des mineurs sont traitées par des tribunaux spéciaux appelés tribunaux pour enfants, qui prennent en compte le jeune âge et les circonstances particulières."
          },
          {
            id: 'q4',
            question: "La responsabilité morale implique d'agir selon...",
            options: [
              "La peur de la sanction",
              "Les ordres d'une autorité",
              "Ses valeurs et sa conscience",
              "Les intérêts économiques"
            ],
            correctAnswer: 2,
            explanation: "La responsabilité morale pousse à agir selon ses valeurs et sa conscience, indépendamment de toute contrainte légale ou peur de sanction."
          },
          {
            id: 'q5',
            question: "La responsabilité collective signifie que...",
            options: [
              "Chaque individu répond uniquement de ses propres actes",
              "Un groupe peut être tenu responsable des actes commis en son nom",
              "L'État seul est responsable de tous les problèmes sociaux",
              "La responsabilité est partagée entre toutes les personnes de la planète"
            ],
            correctAnswer: 1,
            explanation: "La responsabilité collective désigne la situation où un groupe (famille, entreprise, État) peut être tenu responsable des actes accomplis en son nom, au-delà des seules responsabilités individuelles."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'emc-5e-ch3-e1',
        title: 'Vrai ou Faux : La responsabilité',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "En France, les mineurs ne peuvent jamais être tenus responsables pénalement de leurs actes.",
            isTrue: false,
            explanation: "Faux. Les mineurs peuvent être tenus pénalement responsables, mais leur responsabilité est atténuée par rapport aux adultes. Des tribunaux spéciaux (tribunaux pour enfants) traitent leurs affaires."
          },
          {
            type: 'true-false',
            statement: "La responsabilité environnementale fait partie de la responsabilité citoyenne.",
            isTrue: true,
            explanation: "Vrai. Être citoyen responsable implique aussi de tenir compte de l'impact de ses actes sur l'environnement et de contribuer à la protection de la planète."
          },
          {
            type: 'true-false',
            statement: "Un citoyen responsable n'agit correctement que par peur de la sanction.",
            isTrue: false,
            explanation: "Faux. Un citoyen véritablement responsable agit selon ses valeurs et sa conscience, indépendamment de la peur d'être sanctionné. La responsabilité morale va au-delà de la simple crainte de la punition."
          },
          {
            type: 'true-false',
            statement: "Liberté et responsabilité sont des notions indissociables.",
            isTrue: true,
            explanation: "Vrai. On ne peut jouir pleinement de sa liberté que si l'on accepte d'en répondre. Liberté et responsabilité sont les deux faces d'une même réalité citoyenne."
          }
        ]
      }
    ]
  },
  {
    id: 'emc-5e-ch4',
    subjectId: 'emc',
    grade: '5e',
    title: 'Les règles de la vie collective',
    description: "Comprendre pourquoi des règles sont nécessaires à la vie en société, comment elles sont élaborées et comment les respecter",
    order: 4,
    lessons: [
      {
        id: 'emc-5e-ch4-l1',
        title: 'Les règles : fondement de la vie en société',
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Vivre ensemble implique de partager des règles communes. Ces règles organisent les relations entre les individus, protègent les droits de chacun et permettent de résoudre les conflits de façon pacifique. Sans règles, la vie collective serait impossible : ce serait la loi du plus fort."
          },
          {
            type: 'definition',
            title: 'Une règle',
            content: "Une règle est une norme qui définit ce que l'on doit faire ou ne pas faire dans une situation donnée. Elle peut être formelle (écrite dans un texte officiel, comme la loi) ou informelle (non écrite, comme les règles de politesse ou de courtoisie)."
          },
          {
            type: 'keypoint',
            title: 'Les différents types de règles',
            content: "- Les lois : règles juridiques votées par le Parlement, obligatoires pour tous\n- Les règlements : règles établies par le gouvernement ou les administrations\n- Le règlement intérieur : règles propres à une institution (collège, entreprise)\n- Les règles sociales et morales : règles de vie en commun non écrites (politesse, respect d'autrui)\n- Les normes culturelles : règles liées aux traditions d'un groupe ou d'une société"
          },
          {
            type: 'text',
            content: "Dans un collège, le règlement intérieur fixe les droits et les obligations de chaque membre de la communauté scolaire : élèves, enseignants, personnels. Il prévoit par exemple les heures d'entrée et de sortie, les règles de comportement en classe, les sanctions en cas de manquement. Ce règlement est élaboré avec la participation des représentants des élèves et des parents."
          },
          {
            type: 'keypoint',
            title: 'Pourquoi respecter les règles ?',
            content: "- Les règles protègent les droits et la sécurité de chacun\n- Elles permettent une coexistence pacifique et organisée\n- Elles garantissent l'égalité de traitement entre tous\n- Les enfreindre entraîne des sanctions (punitions, amendes, sanctions pénales)\n- Les respecter, c'est aussi respecter les autres membres de la communauté"
          },
          {
            type: 'definition',
            title: "L'État de droit",
            content: "Un État de droit est un système dans lequel toutes les personnes, y compris les gouvernants, sont soumises au droit. La loi est la même pour tous. Les droits fondamentaux des citoyens sont garantis, et tout pouvoir doit respecter la Constitution et les lois. La France est un État de droit."
          },
          {
            type: 'text',
            content: "Participer à l'élaboration des règles renforce leur légitimité et encourage leur respect. Dans un collège, les délégués de classe participent au conseil de vie collégienne et peuvent proposer des modifications au règlement intérieur. Dans la société, les citoyens participent à l'élaboration des lois à travers leurs représentants élus au Parlement."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'emc-5e-ch4-q1',
        title: 'Quiz : Les règles de la vie collective',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qu'est-ce qu'un État de droit ?",
            options: [
              "Un État où le gouvernement peut agir sans contrainte légale",
              "Un État dans lequel toutes les personnes, y compris les gouvernants, sont soumises au droit",
              "Un État où seules les lois économiques s'appliquent",
              "Un État géré exclusivement par des juristes"
            ],
            correctAnswer: 1,
            explanation: "Un État de droit est un système dans lequel toutes les personnes, y compris les gouvernants, sont soumises au droit et à la Constitution. Les droits fondamentaux y sont garantis."
          },
          {
            id: 'q2',
            question: "Qui vote les lois en France ?",
            options: ['Le Président de la République', 'Le gouvernement', 'Le Parlement', 'Le Conseil constitutionnel'],
            correctAnswer: 2,
            explanation: "En France, les lois sont votées par le Parlement, composé de l'Assemblée nationale et du Sénat, dont les membres sont élus par les citoyens."
          },
          {
            id: 'q3',
            question: "Quel document fixe les règles de vie dans un collège ?",
            options: ['La Constitution', 'Le Code civil', 'Le règlement intérieur', 'Le Code pénal'],
            correctAnswer: 2,
            explanation: "Le règlement intérieur fixe les droits et les obligations de chaque membre de la communauté scolaire dans un collège : élèves, enseignants et personnels."
          },
          {
            id: 'q4',
            question: "Pourquoi les règles de vie collective sont-elles nécessaires ?",
            options: [
              "Pour avantager les plus forts",
              "Pour permettre une coexistence pacifique et protéger les droits de chacun",
              "Pour empêcher les individus d'être libres",
              "Elles ne sont pas vraiment nécessaires"
            ],
            correctAnswer: 1,
            explanation: "Les règles de vie collective permettent une coexistence pacifique et organisée, protègent les droits et la sécurité de chacun, et garantissent l'égalité de traitement."
          },
          {
            id: 'q5',
            question: "Quelle est la différence entre une règle formelle et une règle informelle ?",
            options: [
              "La règle formelle est plus juste que la règle informelle",
              "La règle formelle est écrite et officielle, la règle informelle est non écrite",
              "La règle informelle est imposée par l'État, la formelle par la société",
              "Il n'y a aucune différence"
            ],
            correctAnswer: 1,
            explanation: "Une règle formelle est écrite dans un texte officiel (loi, règlement). Une règle informelle est non écrite mais reconnue socialement (politesse, usage, tradition)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'emc-5e-ch4-e1',
        title: 'Vrai ou Faux : Les règles de la vie collective',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "En France, les lois sont votées par le Président de la République.",
            isTrue: false,
            explanation: "Faux. Les lois sont votées par le Parlement (Assemblée nationale et Sénat). Le Président de la République peut promulguer les lois, mais il ne les vote pas."
          },
          {
            type: 'true-false',
            statement: "Un État de droit est un système dans lequel tout le monde, y compris les gouvernants, est soumis à la loi.",
            isTrue: true,
            explanation: "Vrai. Dans un État de droit, personne n'est au-dessus des lois, pas même le gouvernement. La Constitution et les lois s'appliquent à tous."
          },
          {
            type: 'true-false',
            statement: "Les règles informelles, comme les règles de politesse, n'ont aucune importance pour la vie collective.",
            isTrue: false,
            explanation: "Faux. Les règles informelles comme la politesse, le respect mutuel ou les conventions sociales jouent un rôle essentiel dans la qualité des relations humaines et la cohésion sociale."
          },
          {
            type: 'true-false',
            statement: "Les délégués de classe peuvent participer à l'élaboration du règlement intérieur de leur collège.",
            isTrue: true,
            explanation: "Vrai. Les délégués de classe participent au conseil de vie collégienne et peuvent proposer des modifications au règlement intérieur, exerçant ainsi une forme de démocratie participative."
          },
          {
            type: 'true-false',
            statement: "Respecter les règles, c'est aussi une façon de respecter les autres membres de la communauté.",
            isTrue: true,
            explanation: "Vrai. Le respect des règles communes témoigne du respect que l'on porte aux autres membres de la communauté et à la vie collective."
          }
        ]
      }
    ]
  }
];
