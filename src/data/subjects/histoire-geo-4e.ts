import type { Chapter } from '../../types';

export const histoireGeo4e: Chapter[] = [
  {
    id: 'hg-4e-ch1',
    subjectId: 'histoire-geo',
    grade: '4e',
    title: 'La Révolution française (1789)',
    description: "Comprendre les causes, les événements majeurs et les conséquences de la Révolution française",
    order: 1,
    lessons: [
      {
        id: 'hg-4e-ch1-l1',
        title: "La Révolution française : causes, ruptures et héritage",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "La Révolution française",
            content: "La Révolution française est une période de bouleversements politiques et sociaux majeurs qui débute en 1789 et transforme radicalement la France. Elle met fin à la monarchie absolue et à l'Ancien Régime, et pose les bases de la République et des droits de l'homme."
          },
          {
            type: 'keypoint',
            title: "Les causes de la Révolution",
            content: "Causes sociales : La société d'Ancien Régime est divisée en trois ordres inégaux : le clergé (1er ordre), la noblesse (2e ordre) et le Tiers État (3e ordre, 98 % de la population) qui supporte l'essentiel des impôts.\n\nCauses économiques : Les mauvaises récoltes de 1788 provoquent une famine et le prix du pain monte en flèche. Les caisses de l'État sont vides.\n\nCauses politiques et intellectuelles : Les idées des Lumières (Voltaire, Rousseau, Montesquieu) remettent en cause l'absolutisme et réclament liberté, égalité et séparation des pouvoirs."
          },
          {
            type: 'keypoint',
            title: "Les événements clés de 1789",
            content: "- Mai 1789 : Réunion des États généraux à Versailles par Louis XVI.\n- 17 juin 1789 : Le Tiers État se proclame Assemblée nationale.\n- 20 juin 1789 : Serment du Jeu de Paume — les députés jurent de donner une constitution à la France.\n- 14 juillet 1789 : Prise de la Bastille par le peuple de Paris (symbole de la tyrannie royale).\n- 26 août 1789 : Déclaration des droits de l'homme et du citoyen."
          },
          {
            type: 'keypoint',
            title: "La Déclaration des droits de l'homme et du citoyen (1789)",
            content: "Ce texte fondamental proclame :\n- La liberté et l'égalité en droits de tous les hommes.\n- La souveraineté nationale (le pouvoir appartient à la nation).\n- La liberté d'expression et de conscience.\n- La sûreté et la résistance à l'oppression.\n\nSon article 1er : « Les hommes naissent et demeurent libres et égaux en droits. »"
          },
          {
            type: 'keypoint',
            title: "Les grandes phases de la Révolution",
            content: "1789-1792 : Monarchie constitutionnelle — Louis XVI doit accepter une constitution.\n1792 : Proclamation de la République (Ire République).\n1793-1794 : La Terreur — Robespierre et le Comité de salut public gouvernent par la peur ; Louis XVI est guillotiné le 21 janvier 1793.\n1795-1799 : Le Directoire, puis le coup d'État de Napoléon Bonaparte (18 Brumaire, novembre 1799)."
          },
          {
            type: 'example',
            title: "L'héritage de la Révolution",
            content: "La Révolution française a transmis des valeurs universelles :\n- La devise « Liberté, Égalité, Fraternité »\n- Le principe de souveraineté nationale\n- Les droits de l'homme comme fondement du droit moderne\n- La laïcité et la fin des privilèges aristocratiques\nCes idées ont influencé de nombreux pays à travers le monde."
          },
          {
            type: 'warning',
            title: "Dates à retenir absolument",
            content: "14 juillet 1789 : Prise de la Bastille (fête nationale française depuis 1880).\n26 août 1789 : Déclaration des droits de l'homme et du citoyen.\n21 janvier 1793 : Exécution de Louis XVI.\n9 novembre 1799 (18 Brumaire) : Coup d'État de Napoléon Bonaparte."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-4e-ch1-q1',
        title: "Quiz : La Révolution française",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle prison est prise par le peuple de Paris le 14 juillet 1789 ?",
            options: ['Le Louvre', 'La Bastille', 'Le Château de Versailles', 'La Conciergerie'],
            correctAnswer: 1,
            explanation: "La prise de la Bastille le 14 juillet 1789 est le symbole du début de la Révolution française. Cette forteresse représentait l'arbitraire royal."
          },
          {
            id: 'q2',
            question: "Quel document fondamental est adopté le 26 août 1789 ?",
            options: [
              'La Constitution de 1791',
              'Le Serment du Jeu de Paume',
              'La Déclaration des droits de l\'homme et du citoyen',
              'Le Code civil'
            ],
            correctAnswer: 2,
            explanation: "La Déclaration des droits de l'homme et du citoyen est adoptée le 26 août 1789 par l'Assemblée nationale. Elle proclame les droits fondamentaux de tout être humain."
          },
          {
            id: 'q3',
            question: "Quelle est la devise de la République française héritée de la Révolution ?",
            options: [
              'Travail, Famille, Patrie',
              'Liberté, Égalité, Fraternité',
              'Un pour tous, tous pour un',
              'Honneur et Patrie'
            ],
            correctAnswer: 1,
            explanation: "« Liberté, Égalité, Fraternité » est la devise de la République française, directement héritée des idéaux révolutionnaires de 1789."
          },
          {
            id: 'q4',
            question: "Qui est guillotiné le 21 janvier 1793 ?",
            options: ['Robespierre', 'Napoléon Bonaparte', 'Louis XVI', 'Marie-Antoinette'],
            correctAnswer: 2,
            explanation: "Louis XVI est condamné à mort et guillotiné le 21 janvier 1793. Sa condamnation marque la fin de la monarchie et le début de la République."
          },
          {
            id: 'q5',
            question: "Quelles idées des Lumières ont alimenté la Révolution française ?",
            options: [
              "La défense des droits divins du roi",
              "La liberté, l'égalité et la séparation des pouvoirs",
              'Le retour à la féodalité',
              "L'expansion coloniale"
            ],
            correctAnswer: 1,
            explanation: "Les philosophes des Lumières (Montesquieu, Rousseau, Voltaire) ont défendu la liberté, l'égalité, la souveraineté du peuple et la séparation des pouvoirs, des idées qui ont inspiré les révolutionnaires."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-4e-ch1-e1',
        title: "Vrai ou Faux : La Révolution française",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La prise de la Bastille a lieu le 14 juillet 1789.",
            isTrue: true,
            explanation: "Oui, le 14 juillet 1789 est la date de la prise de la Bastille. C'est la fête nationale française depuis 1880."
          },
          {
            type: 'true-false',
            statement: "Le Tiers État représentait environ 2 % de la population française sous l'Ancien Régime.",
            isTrue: false,
            explanation: "Le Tiers État représentait environ 98 % de la population (paysans, bourgeois, artisans...). Le clergé et la noblesse ne formaient que 2 % de la population mais bénéficiaient de nombreux privilèges."
          },
          {
            type: 'true-false',
            statement: "La Déclaration des droits de l'homme de 1789 proclame que tous les hommes naissent libres et égaux en droits.",
            isTrue: true,
            explanation: "L'article 1er de la Déclaration des droits de l'homme et du citoyen stipule : « Les hommes naissent et demeurent libres et égaux en droits. »"
          },
          {
            type: 'true-false',
            statement: "Napoléon Bonaparte prend le pouvoir par un coup d'État en 1789.",
            isTrue: false,
            explanation: "Le coup d'État de Napoléon Bonaparte (18 Brumaire) a lieu en novembre 1799, dix ans après 1789. Il met fin au Directoire et instaure le Consulat."
          }
        ]
      }
    ]
  }
];
