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
  }
];
