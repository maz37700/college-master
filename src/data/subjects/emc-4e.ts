import type { Chapter } from '../../types';

export const emc4e: Chapter[] = [
  {
    id: 'emc-4e-ch1',
    subjectId: 'emc',
    grade: '4e',
    title: "La justice en France",
    description: "Comprendre l'organisation de la justice française, les droits et les devoirs des citoyens face à la loi",
    order: 1,
    lessons: [
      {
        id: 'emc-4e-ch1-l1',
        title: "Les tribunaux, les droits et les devoirs des citoyens",
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "La justice est l'un des piliers fondamentaux de la République française. Elle garantit le respect des droits de chacun, sanctionne les infractions à la loi et règle les conflits entre les personnes. En France, la justice est rendue « au nom du peuple français » par des juges indépendants. Nul ne peut se faire justice lui-même : c'est l'État qui détient le monopole de la force légitime et du pouvoir de juger."
          },
          {
            type: 'keypoint',
            title: "Les grands principes de la justice française",
            content: "- La présomption d'innocence : toute personne est considérée innocente jusqu'à ce que sa culpabilité soit prouvée.\n- Le droit à un procès équitable : chacun a le droit d'être entendu, de se défendre et d'être représenté par un avocat.\n- L'égalité devant la loi : la même loi s'applique à tous, sans distinction de rang ou de fortune.\n- L'indépendance de la justice : les juges sont indépendants du pouvoir politique (séparation des pouvoirs).\n- La publicité des débats : les audiences sont en principe ouvertes au public, sauf exceptions (mineurs, vie privée)."
          },
          {
            type: 'definition',
            title: "Les deux grands ordres de juridiction",
            content: "La justice française est organisée en deux grands ordres :\n\n1. L'ordre judiciaire traite :\n   - Les affaires pénales : infractions à la loi pénale (crimes, délits, contraventions)\n   - Les affaires civiles : conflits entre personnes privées (divorces, successions, litiges commerciaux)\n\n2. L'ordre administratif traite les litiges entre les citoyens et l'administration (État, collectivités locales, hôpitaux publics...).\n   La juridiction suprême de l'ordre administratif est le Conseil d'État."
          },
          {
            type: 'keypoint',
            title: "Les principales juridictions de l'ordre judiciaire",
            content: "En matière pénale, les tribunaux varient selon la gravité de l'infraction :\n\n- Le tribunal de police : juge les contraventions (infractions les moins graves, ex. : excès de vitesse).\n- Le tribunal correctionnel : juge les délits (infractions de gravité intermédiaire, ex. : vol, violence, escroquerie). Peine maximale : 10 ans d'emprisonnement.\n- La cour d'assises : juge les crimes (infractions les plus graves, ex. : meurtre, viol). Elle est composée de 3 magistrats professionnels et de 6 jurés citoyens tirés au sort.\n\nEn matière civile :\n- Le tribunal judiciaire traite la majorité des litiges entre particuliers.\n- Le conseil de prud'hommes règle les conflits entre employeurs et salariés.\n- Le tribunal de commerce tranche les litiges entre entreprises."
          },
          {
            type: 'definition',
            title: "La justice des mineurs",
            content: "Les mineurs (personnes de moins de 18 ans) bénéficient d'une justice spécifique, fondée sur l'éducation plutôt que sur la seule punition. Le tribunal pour enfants et la cour d'assises des mineurs sont compétents selon la gravité des faits.\n\nLe Code de la justice pénale des mineurs (entré en vigueur en 2021) prévoit :\n- Une présomption d'irresponsabilité pénale pour les enfants de moins de 13 ans.\n- Des mesures éducatives prioritaires (avertissement judiciaire, stage, placement).\n- Des peines possibles à partir de 13 ans, mais toujours adaptées à l'âge et à la personnalité du mineur.\n- La confidentialité des débats pour protéger le mineur."
          },
          {
            type: 'keypoint',
            title: "Les droits et devoirs du citoyen face à la justice",
            content: "Droits du citoyen :\n- Le droit d'accès à la justice : tout citoyen peut saisir un tribunal.\n- L'aide juridictionnelle : prise en charge des frais d'avocat pour les personnes aux ressources modestes.\n- Le droit de faire appel : contester une décision de justice devant une juridiction supérieure.\n- La présomption d'innocence : ne pas être traité comme coupable avant le jugement.\n\nDevoirs du citoyen :\n- Respecter la loi et ne pas nuire à autrui.\n- Répondre aux convocations de la justice (témoin, partie).\n- Participer au jury populaire de la cour d'assises si l'on est tiré au sort (devoir civique).\n- Ne pas se faire justice soi-même (ce serait une infraction)."
          },
          {
            type: 'text',
            content: "La justice peut être saisie par le procureur de la République (au nom de la société), par une victime (plainte avec constitution de partie civile) ou par un citoyen ordinaire. En cas de désaccord avec une décision, il est possible de faire appel devant une cour d'appel, puis, en dernier recours, devant la Cour de cassation pour les affaires judiciaires. La France est également soumise à la Cour européenne des droits de l'homme (CEDH), qui peut être saisie après épuisement des voies de recours internes."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'emc-4e-ch1-q1',
        title: "Quiz : La justice en France",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel tribunal juge les crimes les plus graves en France (meurtres, viols) ?",
            options: ["Le tribunal correctionnel", "Le tribunal de police", "La cour d'assises", "Le conseil de prud'hommes"],
            correctAnswer: 2,
            explanation: "La cour d'assises est la juridiction compétente pour juger les crimes, c'est-à-dire les infractions les plus graves. Elle est composée de 3 magistrats professionnels et de 6 jurés citoyens."
          },
          {
            id: 'q2',
            question: "Que signifie le principe de présomption d'innocence ?",
            options: [
              "Toute personne accusée est considérée coupable jusqu'à preuve du contraire.",
              "Toute personne est considérée innocente jusqu'à ce que sa culpabilité soit prouvée.",
              "Les mineurs ne peuvent jamais être jugés coupables.",
              "La justice présume que les témoins disent toujours la vérité."
            ],
            correctAnswer: 1,
            explanation: "La présomption d'innocence est un principe fondamental : toute personne est considérée innocente tant que sa culpabilité n'a pas été établie par un tribunal. Ce principe protège les accusés contre les jugements hâtifs."
          },
          {
            id: 'q3',
            question: "Quel est le rôle de l'ordre administratif dans la justice française ?",
            options: [
              "Juger les crimes et délits commis par les citoyens.",
              "Régler les conflits entre particuliers pour les divorces.",
              "Traiter les litiges entre les citoyens et l'administration publique.",
              "Juger les conflits entre employeurs et salariés."
            ],
            correctAnswer: 2,
            explanation: "L'ordre administratif est compétent pour les litiges opposant les citoyens à l'administration (État, mairies, hôpitaux publics...). La juridiction suprême de cet ordre est le Conseil d'État."
          },
          {
            id: 'q4',
            question: "À partir de quel âge un mineur peut-il être condamné à une peine pénale en France ?",
            options: ["10 ans", "13 ans", "15 ans", "16 ans"],
            correctAnswer: 1,
            explanation: "Selon le Code de la justice pénale des mineurs, des peines peuvent être prononcées à partir de 13 ans. En dessous de 13 ans, il existe une présomption d'irresponsabilité pénale, et seules des mesures éducatives sont possibles."
          },
          {
            id: 'q5',
            question: "Qu'est-ce que l'aide juridictionnelle ?",
            options: [
              "Une aide financière pour payer une amende.",
              "La prise en charge des frais d'avocat pour les personnes aux ressources modestes.",
              "Un service d'orientation vers le tribunal compétent.",
              "Une réduction de peine accordée aux bons comportements."
            ],
            correctAnswer: 1,
            explanation: "L'aide juridictionnelle permet à toute personne disposant de ressources insuffisantes d'avoir accès à un avocat dont les honoraires sont pris en charge, totalement ou partiellement, par l'État. Elle garantit ainsi l'accès de tous à la justice."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'emc-4e-ch1-e1',
        title: "Vrai ou Faux : La justice en France",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "En France, les juges sont soumis aux ordres du gouvernement pour rendre leurs décisions.",
            isTrue: false,
            explanation: "Faux. En France, la justice est indépendante du pouvoir politique. Les juges sont protégés par le principe de séparation des pouvoirs et ne peuvent recevoir d'instructions du gouvernement pour rendre leurs décisions."
          },
          {
            type: 'true-false',
            statement: "La cour d'assises est la seule juridiction pénale française qui fait appel à des jurés citoyens tirés au sort.",
            isTrue: true,
            explanation: "Vrai. La cour d'assises est composée de 3 magistrats professionnels et de 6 jurés citoyens tirés au sort parmi les électeurs inscrits. C'est la seule juridiction de droit commun faisant appel à des jurés populaires en France."
          },
          {
            type: 'true-false',
            statement: "Se faire justice soi-même est autorisé en France lorsque la victime a clairement identifié le coupable.",
            isTrue: false,
            explanation: "Faux. Se faire justice soi-même est une infraction en France, quelle que soit la situation. L'État détient le monopole de la justice. Toute personne qui s'estime lésée doit saisir les tribunaux compétents."
          },
          {
            type: 'true-false',
            statement: "La Cour européenne des droits de l'homme (CEDH) peut être saisie par un citoyen français après épuisement des recours nationaux.",
            isTrue: true,
            explanation: "Vrai. La CEDH, siégeant à Strasbourg, peut être saisie par tout ressortissant d'un État membre du Conseil de l'Europe — dont la France — à condition d'avoir d'abord épuisé toutes les voies de recours disponibles dans son pays."
          }
        ]
      }
    ]
  },
  {
    id: 'emc-4e-ch2',
    subjectId: 'emc',
    grade: '4e',
    title: "Les libertés individuelles et collectives",
    description: "Comprendre ce que sont les libertés fondamentales, comment elles sont protégées et pourquoi elles peuvent être limitées dans une démocratie",
    order: 2,
    lessons: [
      {
        id: 'emc-4e-ch2-l1',
        title: "Les libertés fondamentales : définition, protection et limites",
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Dans une démocratie, les libertés sont au cœur de l'organisation de la société. Elles permettent à chaque individu de vivre selon ses choix, de s'exprimer, de se déplacer et de participer à la vie politique. En France, ces libertés sont garanties par la Constitution du 4 octobre 1958, la Déclaration des droits de l'homme et du citoyen de 1789, et le Préambule de 1946. Elles sont également protégées au niveau européen par la Convention européenne des droits de l'homme."
          },
          {
            type: 'definition',
            title: "Libertés individuelles et libertés collectives",
            content: "Les libertés individuelles concernent la personne dans sa vie privée et personnelle :\n- La liberté d'aller et venir (se déplacer librement sur le territoire).\n- La liberté de conscience et de religion (croire ou ne pas croire).\n- Le respect de la vie privée (correspondance, domicile, données personnelles).\n- La liberté d'expression (dire, écrire, publier ses opinions).\n- La liberté d'entreprendre (créer une activité économique).\n\nLes libertés collectives concernent la vie en société et l'action commune :\n- La liberté de réunion (se regrouper pacifiquement).\n- La liberté d'association (créer une organisation, un club).\n- La liberté de manifestation (défiler dans la rue pour défendre une cause).\n- La liberté syndicale (se regrouper pour défendre ses droits au travail).\n- La liberté de la presse (informer le public librement)."
          },
          {
            type: 'keypoint',
            title: "Les textes qui garantissent les libertés en France",
            content: "Le « bloc de constitutionnalité » regroupe les textes fondamentaux qui ont valeur constitutionnelle :\n\n1. La Déclaration des droits de l'homme et du citoyen (1789) : affirme la liberté, l'égalité, la sûreté, la résistance à l'oppression ; garantit la liberté d'opinion, la présomption d'innocence, la propriété.\n\n2. Le Préambule de la Constitution de 1946 : ajoute des droits économiques et sociaux (droit au travail, à la santé, à l'éducation, égalité homme-femme).\n\n3. La Charte de l'environnement de 2004 : affirme le droit à un environnement sain.\n\n4. La Constitution de 1958 : affirme les principes républicains (liberté, égalité, fraternité, laïcité, souveraineté du peuple)."
          },
          {
            type: 'keypoint',
            title: "Le Conseil constitutionnel : gardien des libertés",
            content: "Le Conseil constitutionnel est une institution française chargée de veiller à la conformité des lois à la Constitution. Il peut :\n- Contrôler les lois avant leur promulgation (contrôle a priori).\n- Depuis 2010, tout citoyen peut saisir le Conseil via la Question Prioritaire de Constitutionnalité (QPC) s'il estime qu'une loi porte atteinte à ses droits fondamentaux (contrôle a posteriori).\n\nLe Défenseur des droits est une autorité indépendante qui aide les citoyens dont les droits ne sont pas respectés par les administrations ou services publics."
          },
          {
            type: 'definition',
            title: "Les limites aux libertés : pourquoi et comment ?",
            content: "Aucune liberté n'est absolue. Une liberté peut être limitée pour :\n- Protéger les droits et libertés d'autrui (ma liberté s'arrête où commence celle des autres).\n- Préserver l'ordre public (sécurité, tranquillité, salubrité publiques).\n- Protéger la santé publique ou la morale.\n- Défendre les intérêts de la Nation (secret défense, état d'urgence).\n\nCes limites doivent être :\n- Prévues par la loi (principe de légalité).\n- Nécessaires et proportionnées au but recherché.\n- Non discriminatoires.\n\nExemple : la liberté d'expression est limitée par la loi qui interdit l'incitation à la haine, la diffamation ou l'apologie de crimes."
          },
          {
            type: 'example',
            title: "Exemples concrets de conflits entre libertés",
            content: "Liberté d'expression vs vie privée :\nUn journaliste a le droit d'enquêter sur la corruption, mais il ne peut pas publier des informations purement privées sans intérêt public.\n\nLiberté de manifester vs ordre public :\nLes manifestations sont autorisées si elles sont déclarées en préfecture à l'avance et restent pacifiques. Les autorités peuvent les interdire en cas de risque grave pour l'ordre public.\n\nLiberté d'entreprendre vs protection des travailleurs :\nUn employeur est libre de diriger son entreprise, mais il doit respecter le Code du travail (salaire minimum, durée du travail, sécurité des salariés).\n\nLiberté de conscience vs laïcité :\nChacun est libre de croire et de pratiquer sa religion, mais dans les services publics et les écoles publiques, les agents et les élèves ne peuvent pas afficher ostensiblement des signes religieux."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'emc-4e-ch2-q1',
        title: "Quiz : Les libertés individuelles et collectives",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Laquelle de ces libertés est une liberté COLLECTIVE ?",
            options: [
              "La liberté de conscience",
              "La liberté d'aller et venir",
              "La liberté syndicale",
              "Le respect de la vie privée"
            ],
            correctAnswer: 2,
            explanation: "La liberté syndicale est une liberté collective car elle concerne le regroupement de travailleurs pour défendre leurs droits communs. Les autres options sont des libertés individuelles."
          },
          {
            id: 'q2',
            question: "Quel texte fondamental de 1789 garantit en France la liberté d'opinion et la présomption d'innocence ?",
            options: [
              "La Constitution de 1958",
              "La Déclaration des droits de l'homme et du citoyen",
              "Le Préambule de 1946",
              "La Charte de l'environnement"
            ],
            correctAnswer: 1,
            explanation: "La Déclaration des droits de l'homme et du citoyen de 1789 affirme les droits naturels et inaliénables de tout être humain : liberté, propriété, sûreté, résistance à l'oppression, et inclut la liberté d'opinion et la présomption d'innocence."
          },
          {
            id: 'q3',
            question: "Qu'est-ce que la Question Prioritaire de Constitutionnalité (QPC) ?",
            options: [
              "Une procédure permettant au gouvernement de modifier la Constitution.",
              "Un mécanisme permettant à tout citoyen de contester une loi qui porte atteinte à ses droits fondamentaux.",
              "Une question posée par les juges au Conseil d'État.",
              "Un référendum organisé par le Président de la République."
            ],
            correctAnswer: 1,
            explanation: "Depuis 2010, la QPC permet à tout justiciable de saisir le Conseil constitutionnel, via les tribunaux, s'il estime qu'une loi viole ses droits et libertés garantis par la Constitution."
          },
          {
            id: 'q4',
            question: "Pour quelle raison les libertés peuvent-elles être légalement limitées ?",
            options: [
              "Pour satisfaire les désirs de la majorité de la population.",
              "Uniquement en temps de guerre.",
              "Pour protéger les droits d'autrui et préserver l'ordre public.",
              "Elles ne peuvent jamais être limitées dans une démocratie."
            ],
            correctAnswer: 2,
            explanation: "Dans une démocratie, une liberté peut être limitée pour protéger les droits d'autrui, l'ordre public, la santé publique ou la sécurité nationale. Ces limitations doivent être prévues par la loi et proportionnées au but visé."
          },
          {
            id: 'q5',
            question: "Quel principe s'applique à la liberté d'expression en France ?",
            options: [
              "Elle est absolue et ne peut jamais être limitée.",
              "Elle est interdite dans les lieux publics.",
              "Elle est garantie mais peut être limitée, notamment pour interdire l'incitation à la haine.",
              "Elle ne s'applique qu'aux journalistes professionnels."
            ],
            correctAnswer: 2,
            explanation: "La liberté d'expression est un droit fondamental garanti en France, mais elle comporte des limites légales : sont interdits la diffamation, l'injure, l'incitation à la haine raciale ou religieuse, l'apologie de crimes contre l'humanité."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'emc-4e-ch2-e1',
        title: "Vrai ou Faux : Les libertés fondamentales",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Les libertés individuelles concernent uniquement la vie privée et personnelle de chaque individu.",
            isTrue: true,
            explanation: "Vrai. Les libertés individuelles (liberté d'aller et venir, de conscience, de religion, respect de la vie privée, liberté d'expression) concernent bien la sphère personnelle de chaque individu, par opposition aux libertés collectives qui impliquent des groupes."
          },
          {
            type: 'true-false',
            statement: "En France, les libertés sont absolues et ne peuvent jamais être limitées par la loi.",
            isTrue: false,
            explanation: "Faux. Aucune liberté n'est absolue. La loi peut limiter les libertés pour protéger les droits d'autrui, préserver l'ordre public ou la sécurité nationale, à condition que ces limitations soient nécessaires et proportionnées."
          },
          {
            type: 'true-false',
            statement: "Le Défenseur des droits peut aider les citoyens dont les droits ne sont pas respectés par l'administration.",
            isTrue: true,
            explanation: "Vrai. Le Défenseur des droits est une autorité administrative indépendante, inscrite dans la Constitution depuis 2011, qui peut être saisie gratuitement par tout citoyen en conflit avec une administration ou un service public."
          },
          {
            type: 'true-false',
            statement: "La liberté de manifestation est illimitée : toute manifestation est autorisée en France sans déclaration préalable.",
            isTrue: false,
            explanation: "Faux. En France, toute manifestation sur la voie publique doit faire l'objet d'une déclaration préalable en préfecture. Les autorités peuvent l'interdire en cas de risque grave pour l'ordre public."
          },
          {
            type: 'true-false',
            statement: "La Charte de l'environnement de 2004 a valeur constitutionnelle en France.",
            isTrue: true,
            explanation: "Vrai. La Charte de l'environnement a été intégrée au bloc de constitutionnalité en 2005. Elle affirme le droit de chacun à vivre dans un environnement équilibré et respectueux de la santé, et impose aux autorités publiques de prévenir les atteintes à l'environnement."
          }
        ]
      }
    ]
  },
  {
    id: 'emc-4e-ch3',
    subjectId: 'emc',
    grade: '4e',
    title: "Le harcèlement et la cyberviolence",
    description: "Identifier les formes de harcèlement et de cyberviolence, comprendre leurs conséquences et savoir comment réagir",
    order: 3,
    lessons: [
      {
        id: 'emc-4e-ch3-l1',
        title: "Harcèlement et cyberviolence : reconnaître, comprendre et agir",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce que le harcèlement ?",
            content: "Le harcèlement est une violence répétée, physique ou psychologique, exercée par une ou plusieurs personnes contre une victime qui ne peut pas se défendre seule. Il se caractérise par trois critères fondamentaux :\n\n1. La répétition : les actes se reproduisent dans le temps (ce n'est pas un conflit ponctuel).\n2. L'intentionnalité : les auteurs cherchent à nuire, à humilier ou à exclure la victime.\n3. Le déséquilibre de pouvoir : la victime est en situation de faiblesse face à ses agresseurs (isolement, différence physique, numérique de personnes...).\n\nLe harcèlement scolaire touche environ 1 élève sur 10 en France. Il peut prendre des formes verbales (moqueries, insultes), physiques (coups, bousculades), sociales (exclusion, rumeurs) ou numériques."
          },
          {
            type: 'definition',
            title: "La cyberviolence : une forme de harcèlement numérique",
            content: "La cyberviolence (ou cyberharcèlement) désigne l'utilisation des outils numériques (réseaux sociaux, messageries, jeux en ligne) pour harceler, menacer, humilier ou exclure une personne.\n\nSes formes principales :\n- Le cyberharcèlement : insultes, moqueries répétées en ligne.\n- Le doxing : publication sans consentement des informations personnelles (adresse, numéro de téléphone) d'une personne pour lui nuire.\n- Le flaming : échanges agressifs et insultants en ligne.\n- Le happy slapping : filmer une agression physique et la diffuser sur Internet.\n- Le sexting non consenti : diffusion de photos ou vidéos intimes sans l'accord de la personne.\n- L'usurpation d'identité numérique : créer un faux profil au nom d'une autre personne pour la ridiculiser."
          },
          {
            type: 'keypoint',
            title: "Les conséquences du harcèlement sur la victime",
            content: "Le harcèlement a des conséquences graves et durables :\n\nConséquences psychologiques :\n- Anxiété, dépression, perte de confiance en soi.\n- Isolement social et sentiment de solitude.\n- Troubles du sommeil, cauchemars.\n- Dans les cas les plus graves : idées suicidaires ou passage à l'acte.\n\nConséquences scolaires :\n- Décrochage scolaire, baisse des résultats.\n- Refus d'aller à l'école (phobie scolaire).\n- Difficultés de concentration.\n\nConséquences physiques :\n- Maux de ventre, maux de tête psychosomatiques.\n- Troubles alimentaires.\n\nLa cyberviolence aggrave ces conséquences car la victime ne peut pas s'échapper : le harcèlement la suit jusque chez elle, 24h/24."
          },
          {
            type: 'keypoint',
            title: "Le cadre juridique : le harcèlement est un délit",
            content: "En France, le harcèlement scolaire est reconnu comme un délit depuis la loi du 2 mars 2022. Les sanctions sont :\n- Pour les majeurs : jusqu'à 3 ans de prison et 45 000 € d'amende ; jusqu'à 10 ans et 150 000 € si les faits entraînent une incapacité de travail supérieure à 8 jours ou si la victime s'est suicidée.\n- Pour les mineurs : des mesures éducatives ou des peines adaptées à leur âge selon le Code de la justice pénale des mineurs.\n\nLe cyberharcèlement est également sanctionné par le Code pénal (art. 222-33-2-2). Signaler une publication illicite est possible via la plateforme PHAROS (signalement en ligne).\n\nNuméros utiles :\n- 3020 : numéro national contre le harcèlement scolaire.\n- 3018 : numéro national contre le cyberharcèlement."
          },
          {
            type: 'keypoint',
            title: "Comment réagir face au harcèlement ?",
            content: "Pour la victime :\n- Ne pas rester seul(e) : en parler à un adulte de confiance (parent, professeur, infirmière scolaire, CPE).\n- Conserver les preuves numériques (captures d'écran, messages).\n- Bloquer et signaler l'agresseur sur les réseaux sociaux.\n- Appeler le 3018 (cyberharcèlement) ou le 3020 (harcèlement scolaire).\n\nPour les témoins (rôle crucial) :\n- Ne pas rire, ne pas partager les contenus humiliants (ce serait complicité).\n- Soutenir la victime en privé (lui témoigner de la solidarité).\n- Alerter un adulte sans tarder.\n- Signaler les contenus inappropriés sur les plateformes.\n\nPour la communauté scolaire :\n- Les établissements sont tenus de mettre en place des actions de prévention.\n- Le programme pHARe (plan de prévention du harcèlement à l'école) est déployé dans tous les collèges."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'emc-4e-ch3-q1',
        title: "Quiz : Le harcèlement et la cyberviolence",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Parmi ces trois critères, lequel ne caractérise PAS le harcèlement ?",
            options: [
              "La répétition des actes",
              "Le déséquilibre de pouvoir entre les protagonistes",
              "Le fait que cela se passe uniquement dans la cour de récréation",
              "L'intentionnalité de nuire à la victime"
            ],
            correctAnswer: 2,
            explanation: "Le harcèlement peut se produire n'importe où : dans la cour de récréation, en classe, dans la rue, et aussi en ligne (cyberviolence). Les trois critères qui le définissent sont la répétition, l'intentionnalité et le déséquilibre de pouvoir."
          },
          {
            id: 'q2',
            question: "Quel est le numéro national dédié au cyberharcèlement en France ?",
            options: ["15", "3020", "3018", "17"],
            correctAnswer: 2,
            explanation: "Le 3018 est le numéro national contre le cyberharcèlement, disponible 7j/7 et 24h/24, géré par l'association e-Enfance. Le 3020 est le numéro dédié au harcèlement scolaire en général."
          },
          {
            id: 'q3',
            question: "Qu'est-ce que le « happy slapping » ?",
            options: [
              "Un jeu vidéo en ligne multijoueur.",
              "Le fait de filmer une agression physique et de la diffuser sur Internet.",
              "Une blague bienveillante entre amis filmée et partagée.",
              "Un réseau social réservé aux collégiens."
            ],
            correctAnswer: 1,
            explanation: "Le happy slapping consiste à filmer volontairement une agression physique et à la diffuser sur Internet pour humilier la victime. C'est une forme de cyberviolence et une infraction pénale grave."
          },
          {
            id: 'q4',
            question: "Depuis quelle loi le harcèlement scolaire est-il reconnu comme un délit en France ?",
            options: [
              "La loi du 2 mars 2022",
              "La loi du 1er juillet 1972",
              "La loi du 15 novembre 2001",
              "La loi du 26 janvier 2016"
            ],
            correctAnswer: 0,
            explanation: "La loi du 2 mars 2022 a créé un délit spécifique de harcèlement scolaire, avec des peines pouvant aller jusqu'à 10 ans de prison si les faits ont conduit au suicide ou à une tentative de suicide de la victime."
          },
          {
            id: 'q5',
            question: "Quel est le rôle des témoins de harcèlement ?",
            options: [
              "Ils ne doivent pas s'impliquer pour ne pas avoir de problèmes.",
              "Ils peuvent rire des moqueries sans conséquences juridiques.",
              "Ils ont un rôle crucial : alerter un adulte et soutenir la victime sans partager les contenus humiliants.",
              "Ils doivent confronter physiquement l'agresseur."
            ],
            correctAnswer: 2,
            explanation: "Les témoins jouent un rôle essentiel dans la lutte contre le harcèlement. En alertant un adulte, en soutenant la victime et en refusant de diffuser des contenus humiliants, ils peuvent contribuer à faire cesser les violences. Partager des contenus humiliants rend complice."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'emc-4e-ch3-e1',
        title: "Vrai ou Faux : Harcèlement et cyberviolence",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Une seule moquerie, même méchante, suffit à constituer du harcèlement.",
            isTrue: false,
            explanation: "Faux. Le harcèlement se définit par la répétition des actes. Une moquerie isolée, même blessante, n'est pas du harcèlement. C'est la répétition et l'intention de nuire qui caractérisent le harcèlement."
          },
          {
            type: 'true-false',
            statement: "Le cyberharcèlement est plus difficile à fuir pour la victime car il la suit jusque chez elle.",
            isTrue: true,
            explanation: "Vrai. Contrairement au harcèlement physique qui se limite à des lieux précis, la cyberviolence est permanente : la victime reçoit les messages insultants à toute heure, même chez elle, ce qui amplifie les conséquences psychologiques."
          },
          {
            type: 'true-false',
            statement: "Partager une vidéo humiliante d'une victime de harcèlement est une action neutre qui n'engage pas la responsabilité de celui qui la partage.",
            isTrue: false,
            explanation: "Faux. Partager un contenu humiliant rend complice de la cyberviolence. Cela peut constituer une infraction pénale. Les témoins qui diffusent de tels contenus peuvent être poursuivis au même titre que les auteurs principaux."
          },
          {
            type: 'true-false',
            statement: "Le programme pHARe est un dispositif national de prévention du harcèlement déployé dans les collèges français.",
            isTrue: true,
            explanation: "Vrai. Le programme pHARe (Programme de lutte contre le Harcèlement À l'École) est un plan national mis en place par l'Éducation nationale. Il forme des élèves ambassadeurs, développe des actions de prévention et instaure des protocoles de traitement des situations de harcèlement."
          }
        ]
      }
    ]
  },
  {
    id: 'emc-4e-ch4',
    subjectId: 'emc',
    grade: '4e',
    title: "La presse et l'information",
    description: "Comprendre le rôle de la presse dans la démocratie, distinguer information et désinformation, développer son esprit critique",
    order: 4,
    lessons: [
      {
        id: 'emc-4e-ch4-l1',
        title: "La presse, la liberté d'informer et l'esprit critique",
        xpReward: 15,
        content: [
          {
            type: 'text',
            content: "Dans une démocratie, la presse joue un rôle fondamental : elle informe les citoyens, surveille le pouvoir et participe au débat public. C'est pourquoi on l'appelle parfois le « quatrième pouvoir », aux côtés des pouvoirs législatif, exécutif et judiciaire. La liberté de la presse est une liberté fondamentale, garantie en France par la loi du 29 juillet 1881 et protégée par la Déclaration des droits de l'homme."
          },
          {
            type: 'definition',
            title: "Les différents types de médias",
            content: "Les médias sont les supports de diffusion de l'information. On distingue :\n\n- La presse écrite : journaux quotidiens nationaux (Le Monde, Le Figaro, Libération), régionaux (Ouest France, La Voix du Nord) et magazines.\n- La presse audiovisuelle : chaînes de télévision (TF1, France 2, BFM TV) et stations de radio (France Inter, RTL).\n- La presse en ligne : sites d'information (Mediapart, 20minutes.fr) et pure players (médias qui n'existent qu'en ligne).\n- Les réseaux sociaux : Facebook, Twitter/X, Instagram, TikTok — ce ne sont pas des médias professionnels, mais ils diffusent massivement de l'information, vraie ou fausse.\n\nChaque type de média a ses propres codes, rythmes de publication et contraintes économiques qui influencent le traitement de l'information."
          },
          {
            type: 'keypoint',
            title: "Les garanties de la liberté de la presse",
            content: "La liberté de la presse repose sur plusieurs principes :\n\n- L'indépendance éditoriale : les journalistes doivent pouvoir travailler sans subir de pression de leurs propriétaires, annonceurs ou du pouvoir politique.\n- Le secret des sources : un journaliste n'est pas tenu de révéler l'identité de ses informateurs (loi du 4 janvier 2010).\n- La clause de conscience : un journaliste peut refuser d'écrire un article contraire à ses convictions professionnelles sans être licencié.\n- Le droit de réponse : toute personne mise en cause dans un article peut demander la publication d'un droit de réponse.\n\nL'Arcom (Autorité de régulation de la communication audiovisuelle et numérique) surveille les médias audiovisuels et garantit leur pluralisme et leur indépendance."
          },
          {
            type: 'definition',
            title: "Désinformation, fake news et infox",
            content: "La désinformation désigne la diffusion délibérée d'informations fausses ou trompeuses dans le but de manipuler l'opinion publique.\n\nSes formes :\n- La fake news (ou infox) : fausse information présentée comme vraie.\n- La théorie du complot : explication simpliste et non vérifiable d'un événement attribuée à un groupe caché.\n- La satire mal comprise : article humoristique pris au sérieux hors contexte.\n- La manipulation d'image : photographie ou vidéo retouchée, sortie de son contexte.\n- Les « deepfakes » : vidéos générées par intelligence artificielle faisant dire ou faire des choses fausses à de vraies personnes.\n\nLa désinformation se propage rapidement sur les réseaux sociaux car les algorithmes favorisent les contenus qui suscitent des émotions fortes."
          },
          {
            type: 'keypoint',
            title: "Comment vérifier une information ? Le fact-checking",
            content: "Le fact-checking (vérification des faits) est une pratique journalistique essentielle. Pour vérifier une information :\n\n1. Identifier la source : qui a publié cette information ? Est-ce un média reconnu et sérieux ?\n2. Chercher des confirmations : l'information est-elle reprise par d'autres sources indépendantes et fiables ?\n3. Vérifier la date : l'information est-elle récente ? Une vieille information peut être ressortie hors contexte.\n4. Analyser les images : rechercher l'origine de la photo avec un moteur de recherche d'images inversée (Google Images, TinEye).\n5. Consulter des sites de fact-checking : Les Décodeurs (Le Monde), CheckNews (Libération), AFP Factuel.\n\nQuestions à se poser avant de partager :\n- Qui a écrit cet article ?\n- Quelles sources sont citées ?\n- Est-ce que d'autres médias sérieux en parlent ?\n- Est-ce que cela me semble trop extrême pour être vrai ?"
          },
          {
            type: 'example',
            title: "Le rôle civique du journalisme",
            content: "Le journalisme d'investigation permet de révéler des scandales que les puissants voudraient cacher. Exemples historiques :\n\n- Le Watergate (1972-1974) : deux journalistes du Washington Post ont révélé l'espionnage politique orchestré par la présidence américaine de Nixon, conduisant à sa démission.\n- Les « Panama Papers » (2016) : une enquête internationale de 400 journalistes a révélé l'évasion fiscale massive de personnalités politiques et d'entreprises via des paradis fiscaux.\n- L'affaire Snowden (2013) : le lanceur d'alerte Edward Snowden a révélé aux journalistes la surveillance de masse pratiquée par les services de renseignement américains.\n\nCes exemples montrent que la liberté de la presse est indispensable à la démocratie : sans journalistes capables d'enquêter librement, les citoyens ne peuvent pas exercer un contrôle sur le pouvoir."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'emc-4e-ch4-q1',
        title: "Quiz : La presse et l'information",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Pourquoi appelle-t-on la presse le « quatrième pouvoir » ?",
            options: [
              "Parce qu'elle est financée par l'État au même titre que les autres institutions.",
              "Parce qu'elle surveille et contrôle les autres pouvoirs (législatif, exécutif, judiciaire) en informant les citoyens.",
              "Parce qu'elle a le droit de voter les lois.",
              "Parce qu'elle est dirigée par un ministre spécifique."
            ],
            correctAnswer: 1,
            explanation: "La presse est appelée « quatrième pouvoir » car elle exerce une fonction de contrôle des pouvoirs publics en informant les citoyens. Une presse libre et indépendante est indispensable au fonctionnement d'une démocratie."
          },
          {
            id: 'q2',
            question: "Qu'est-ce qu'un « deepfake » ?",
            options: [
              "Un article de presse très approfondi et documenté.",
              "Une vidéo ou une image falsifiée par intelligence artificielle pour faire croire à de faux propos ou événements.",
              "Un compte de réseau social anonyme utilisé pour critiquer le gouvernement.",
              "Une technique de fact-checking utilisée par les journalistes."
            ],
            correctAnswer: 1,
            explanation: "Un deepfake est une vidéo, une image ou un audio généré ou manipulé par intelligence artificielle de façon à faire tenir à une vraie personne des propos ou des gestes qu'elle n'a jamais eus. C'est un outil de désinformation particulièrement dangereux."
          },
          {
            id: 'q3',
            question: "Quel site permet de signaler des contenus illicites sur Internet en France ?",
            options: ["PHAROS", "ARCOM", "CheckNews", "Les Décodeurs"],
            correctAnswer: 0,
            explanation: "PHAROS (Plateforme d'Harmonisation, d'Analyse, de Recoupement et d'Orientation des Signalements) est la plateforme officielle du ministère de l'Intérieur permettant aux internautes de signaler des contenus illicites (apologie du terrorisme, pédopornographie, haine en ligne...)."
          },
          {
            id: 'q4',
            question: "Qu'est-ce que la clause de conscience pour un journaliste ?",
            options: [
              "L'obligation de révéler ses sources à la justice.",
              "Le droit de refuser d'écrire un article contraire à ses convictions professionnelles sans être licencié.",
              "L'obligation de vérifier toutes ses informations avant publication.",
              "Le droit de publier des informations confidentielles sans autorisation."
            ],
            correctAnswer: 1,
            explanation: "La clause de conscience permet à un journaliste de refuser une mission ou d'écrire un article qui serait contraire à ses convictions professionnelles ou éthiques, sans que cela puisse être considéré comme une faute justifiant son licenciement."
          },
          {
            id: 'q5',
            question: "Quelle est la première étape pour vérifier une information suspecte vue sur les réseaux sociaux ?",
            options: [
              "La partager rapidement avant qu'elle ne soit censurée.",
              "Faire confiance si elle a beaucoup de « likes ».",
              "Identifier la source : qui a publié cette information et est-ce un média reconnu ?",
              "Attendre que le gouvernement la confirme."
            ],
            correctAnswer: 2,
            explanation: "La première étape du fact-checking est d'identifier la source de l'information : s'agit-il d'un média sérieux et reconnu ? Le nombre de partages ou de likes n'est pas un indicateur de fiabilité — les fausses nouvelles se propagent souvent plus vite que les vraies."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'emc-4e-ch4-e1',
        title: "Vrai ou Faux : La presse et l'information",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Les réseaux sociaux sont des médias d'information professionnels au même titre que les journaux.",
            isTrue: false,
            explanation: "Faux. Les réseaux sociaux sont des plateformes de diffusion de contenus, mais ils ne sont pas des médias professionnels. Ils ne sont soumis ni aux obligations déontologiques des journalistes, ni à la loi de 1881 sur la presse. L'information qui y circule doit être vérifiée avec un esprit critique."
          },
          {
            type: 'true-false',
            statement: "En France, la liberté de la presse est garantie par la loi du 29 juillet 1881.",
            isTrue: true,
            explanation: "Vrai. La loi du 29 juillet 1881 sur la liberté de la presse est l'un des textes fondamentaux de la République française. Elle pose le principe de la liberté de publication tout en définissant les abus de la liberté d'expression (diffamation, injure, provocation à la haine)."
          },
          {
            type: 'true-false',
            statement: "Un journaliste est légalement tenu de révéler ses sources à la police ou à la justice dans tous les cas.",
            isTrue: false,
            explanation: "Faux. Le secret des sources des journalistes est protégé par la loi du 4 janvier 2010. Un journaliste ne peut être contraint de révéler ses sources que dans des cas très exceptionnels (menace grave pour la vie des personnes). Ce principe est essentiel pour permettre aux lanceurs d'alerte de contacter la presse en toute sécurité."
          },
          {
            type: 'true-false',
            statement: "Le fact-checking consiste à vérifier la véracité des informations diffusées dans les médias.",
            isTrue: true,
            explanation: "Vrai. Le fact-checking (vérification des faits) est une pratique journalistique qui consiste à contrôler l'exactitude des informations et des déclarations, notamment celles des personnalités politiques. Des rubriques spécialisées existent dans plusieurs médias (Les Décodeurs du Monde, CheckNews de Libération, AFP Factuel)."
          }
        ]
      }
    ]
  }
];
