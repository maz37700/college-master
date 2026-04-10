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
,
  {
    id: 'hg-4e-ch2',
    subjectId: 'histoire-geo',
    grade: '4e',
    title: "L'Europe des Lumières (XVIIIe siècle)",
    description: "Comprendre le mouvement des Lumières, ses idées fondatrices et son impact sur les sociétés européennes",
    order: 2,
    lessons: [
      {
        id: 'hg-4e-ch2-l1',
        title: "Les Lumières : raison, liberté et progrès au XVIIIe siècle",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Le mouvement des Lumières",
            content: "Les Lumières (en anglais : Enlightenment ; en allemand : Aufklärung) est un mouvement intellectuel et philosophique qui se développe principalement en Europe au XVIIIe siècle (« le siècle des Lumières »). Il prône le recours à la raison pour combattre l'obscurantisme, la superstition et le fanatisme, et défend les droits naturels de l'être humain."
          },
          {
            type: 'keypoint',
            title: "Les grandes idées des Lumières",
            content: "1. La raison : la raison humaine est le principal outil de connaissance et de progrès. Elle doit primer sur la tradition et la religion.\n2. La liberté : liberté de pensée, d'expression, de conscience et de culte.\n3. L'égalité : tous les hommes naissent libres et égaux en droits.\n4. La tolérance : respect des différences religieuses et culturelles (Voltaire).\n5. La séparation des pouvoirs : Montesquieu distingue le pouvoir législatif, exécutif et judiciaire pour éviter la tyrannie.\n6. La souveraineté du peuple : Rousseau défend le contrat social et la volonté générale."
          },
          {
            type: 'keypoint',
            title: "Les philosophes des Lumières",
            content: "- Voltaire (1694-1778) : combat le fanatisme religieux et l'intolérance. Défend la liberté d'expression (« Écrasez l'infâme ! »). Auteur de « Candide ».\n- Montesquieu (1689-1755) : théorise la séparation des pouvoirs dans « De l'Esprit des lois » (1748).\n- Jean-Jacques Rousseau (1712-1778) : défend l'égalité naturelle des hommes et le contrat social (« Du Contrat social », 1762).\n- Denis Diderot et d'Alembert : dirigent la grande entreprise de l'Encyclopédie (1751-1772), qui rassemble tous les savoirs du temps."
          },
          {
            type: 'keypoint',
            title: "L'Encyclopédie : le symbole des Lumières",
            content: "L'Encyclopédie (titre complet : Encyclopédie ou Dictionnaire raisonné des sciences, des arts et des métiers) est publiée entre 1751 et 1772 sous la direction de Diderot et d'Alembert.\n\nElle réunit 28 volumes et plus de 70 000 articles rédigés par les plus grands esprits du temps.\n\nSon but : diffuser les connaissances et les idées nouvelles pour lutter contre l'ignorance et le fanatisme. Elle représente le triomphe de la raison sur l'obscurantisme."
          },
          {
            type: 'keypoint',
            title: "L'impact des Lumières en Europe",
            content: "Les idées des Lumières se diffusent à travers les salons littéraires (tenus souvent par des femmes comme Mme du Deffand), les cafés, les journaux et les correspondances entre philosophes.\n\nElles inspirent :\n- La Révolution américaine (1776) : la Déclaration d'indépendance reprend les idées de Locke et Rousseau.\n- La Révolution française (1789) : la Déclaration des droits de l'homme s'inspire directement des Lumières.\n- Les réformes des « despotes éclairés » : Frédéric II de Prusse, Catherine II de Russie et Joseph II d'Autriche s'inspirent des Lumières tout en maintenant leur pouvoir absolu."
          },
          {
            type: 'example',
            title: "Extrait : Voltaire, « Traité sur la tolérance » (1763)",
            content: "« Il ne faut pas un grand art, une éloquence bien recherchée, pour prouver que des chrétiens doivent se tolérer les uns les autres. Je vais plus loin : je vous dis qu'il faut regarder tous les hommes comme nos frères. »\n\nAnalyse : Voltaire plaide ici pour la tolérance religieuse universelle, une des valeurs fondamentales des Lumières. Il élargit même son propos à l'humanité tout entière, au-delà du seul cadre chrétien."
          },
          {
            type: 'warning',
            title: "Limites et contradictions des Lumières",
            content: "Malgré leur universalisme proclamé, les Lumières présentent des contradictions :\n- Certains philosophes justifient l'esclavage ou s'y intéressent peu.\n- Les femmes sont largement exclues de l'égalité proclamée (Rousseau considère leur rôle limité au foyer).\n- Les Lumières restent un mouvement essentiellement élitiste, limité aux couches cultivées et bourgeoises.\nCes limites seront progressivement remises en cause par des figures comme l'abbé Grégoire (contre l'esclavage) ou Olympe de Gouges (pour les droits des femmes)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-4e-ch2-q1',
        title: "Quiz : L'Europe des Lumières",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel philosophe des Lumières est l'auteur de « De l'Esprit des lois » et défend la séparation des pouvoirs ?",
            options: ['Voltaire', 'Rousseau', 'Montesquieu', 'Diderot'],
            correctAnswer: 2,
            explanation: "Montesquieu publie « De l'Esprit des lois » en 1748. Il y théorise la séparation des trois pouvoirs (législatif, exécutif, judiciaire) pour prévenir la tyrannie."
          },
          {
            id: 'q2',
            question: "Qu'est-ce que l'Encyclopédie ?",
            options: [
              "Un roman philosophique de Voltaire",
              "Un recueil de lois publié par Louis XVI",
              "Un ouvrage collectif rassemblant tous les savoirs du XVIIIe siècle, dirigé par Diderot et d'Alembert",
              "Un journal politique de la Révolution française"
            ],
            correctAnswer: 2,
            explanation: "L'Encyclopédie (1751-1772), dirigée par Diderot et d'Alembert, est le symbole des Lumières. Cet ouvrage collectif en 28 volumes vise à rassembler et diffuser toutes les connaissances de l'époque."
          },
          {
            id: 'q3',
            question: "Quelle est la principale idée défendue par le mouvement des Lumières ?",
            options: [
              "La toute-puissance de l'Église catholique",
              "Le droit divin des rois à gouverner",
              "Le recours à la raison pour combattre l'obscurantisme et défendre les droits de l'homme",
              "Le retour à une société rurale et traditionnelle"
            ],
            correctAnswer: 2,
            explanation: "Les Lumières défendent avant tout l'usage de la raison comme outil de progrès et de liberté, contre l'ignorance, la superstition et le fanatisme. Elles placent l'homme et ses droits au centre."
          },
          {
            id: 'q4',
            question: "Lequel de ces événements a été directement inspiré par les idées des Lumières ?",
            options: [
              "Les croisades médiévales",
              "La Révolution française de 1789",
              "La guerre de Cent Ans",
              "La conquête de l'Amérique au XVIe siècle"
            ],
            correctAnswer: 1,
            explanation: "La Révolution française de 1789 est directement inspirée par les idées des Lumières. La Déclaration des droits de l'homme et du citoyen reprend les concepts de liberté, égalité et séparation des pouvoirs."
          },
          {
            id: 'q5',
            question: "Quel philosophe des Lumières est célèbre pour sa défense de la tolérance et son combat contre le fanatisme religieux ?",
            options: ['Rousseau', 'Montesquieu', 'Diderot', 'Voltaire'],
            correctAnswer: 3,
            explanation: "Voltaire est le champion de la tolérance et du combat contre le fanatisme religieux et l'intolérance. Son « Traité sur la tolérance » (1763) et son célèbre cri « Écrasez l'infâme ! » en témoignent."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-4e-ch2-e1',
        title: "Vrai ou Faux : L'Europe des Lumières",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le XVIIIe siècle est souvent appelé le « siècle des Lumières ».",
            isTrue: true,
            explanation: "Oui, le XVIIIe siècle est surnommé le « siècle des Lumières » en raison de l'essor du mouvement philosophique qui place la raison et le progrès au cœur de la réflexion intellectuelle."
          },
          {
            type: 'true-false',
            statement: "L'Encyclopédie a été dirigée par Voltaire et Rousseau.",
            isTrue: false,
            explanation: "L'Encyclopédie (1751-1772) a été dirigée par Denis Diderot et Jean le Rond d'Alembert, et non par Voltaire et Rousseau. Ces derniers y ont contribué avec des articles, mais n'en ont pas été les directeurs."
          },
          {
            type: 'true-false',
            statement: "Les idées des Lumières ont influencé la Déclaration d'indépendance américaine de 1776.",
            isTrue: true,
            explanation: "Oui, la Déclaration d'indépendance américaine (1776) est directement inspirée des idées de Locke, Montesquieu et Rousseau sur les droits naturels et la souveraineté du peuple."
          },
          {
            type: 'true-false',
            statement: "Les Lumières défendent le maintien du pouvoir absolu des rois.",
            isTrue: false,
            explanation: "Au contraire, les Lumières remettent en cause le pouvoir absolu des rois. Montesquieu défend la séparation des pouvoirs, Rousseau la souveraineté du peuple, et Voltaire critique l'arbitraire royal."
          }
        ]
      }
    ]
  },
  {
    id: 'hg-4e-ch3',
    subjectId: 'histoire-geo',
    grade: '4e',
    title: "L'Europe et l'industrialisation au XIXe siècle",
    description: "Comprendre les transformations économiques, sociales et techniques liées à la révolution industrielle en Europe",
    order: 3,
    lessons: [
      {
        id: 'hg-4e-ch3-l1',
        title: "La révolution industrielle : transformations et enjeux au XIXe siècle",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "La révolution industrielle",
            content: "La révolution industrielle désigne l'ensemble des transformations économiques, techniques et sociales qui font passer les sociétés d'une économie agricole et artisanale à une économie fondée sur l'industrie et la machine. Elle commence en Grande-Bretagne dans la seconde moitié du XVIIIe siècle et se répand en Europe continentale tout au long du XIXe siècle."
          },
          {
            type: 'keypoint',
            title: "Les innovations techniques de la révolution industrielle",
            content: "Les inventions majeures :\n- La machine à vapeur (James Watt, 1769) : elle remplace la force humaine et animale dans les usines.\n- La locomotive à vapeur (George Stephenson, 1814) : révolutionne les transports terrestres.\n- Le métier à tisser mécanique : permet la production industrielle du textile.\n- La sidérurgie : production massive de charbon et d'acier (hauts-fourneaux).\n\nLe charbon et le fer sont les deux matières premières essentielles de cette première révolution industrielle."
          },
          {
            type: 'keypoint',
            title: "La Grande-Bretagne, berceau de l'industrialisation",
            content: "La Grande-Bretagne est la première nation à s'industrialiser, pour plusieurs raisons :\n- De vastes réserves de charbon et de minerai de fer.\n- Un empire colonial qui fournit des matières premières et des débouchés commerciaux.\n- Un capitalisme commercial développé (banques, investisseurs).\n- Une main-d'œuvre abondante liée à l'exode rural.\n\nDès les années 1830-1850, le modèle britannique se diffuse en Belgique, en France, en Allemagne et dans d'autres pays européens."
          },
          {
            type: 'keypoint',
            title: "La condition ouvrière au XIXe siècle",
            content: "L'industrialisation crée une nouvelle classe sociale : le prolétariat (les ouvriers d'usine).\n\nConditions de vie et de travail difficiles :\n- Journées de travail de 12 à 16 heures, 6 jours sur 7.\n- Travail des enfants dès 6-7 ans dans les mines et les usines.\n- Salaires très bas et absence de protection sociale.\n- Logements insalubres dans les quartiers ouvriers (taudis).\n- Accidents du travail fréquents (machines dangereuses).\n\nCes conditions engendrent un mouvement ouvrier : grèves, syndicats et partis socialistes apparaissent progressivement."
          },
          {
            type: 'keypoint',
            title: "La croissance des villes : l'urbanisation",
            content: "L'industrialisation entraîne un exode rural massif et une explosion urbaine.\n\nExemples :\n- Manchester (Angleterre) passe de 25 000 habitants en 1772 à 300 000 en 1850.\n- Paris et Lyon connaissent aussi une croissance rapide.\n\nLes villes industrielles se transforment : nouveaux quartiers ouvriers surpeuplés, construction de gares, de ponts en métal (tour Eiffel, 1889), de grands magasins et de boulevards haussmanniens à Paris."
          },
          {
            type: 'example',
            title: "Témoignage : le travail des enfants dans les mines",
            content: "Commission parlementaire britannique (1842) : « Des enfants de cinq à six ans descendent dans les mines. On les voit tirer des wagonnets de charbon dans des galeries basses où les adultes ne peuvent passer. Ils travaillent dans l'obscurité complète pendant 12 heures d'affilée. »\n\nCe témoignage illustre la dureté des conditions de travail à cette époque. Il contribua à faire adopter en Grande-Bretagne les premières lois sociales limitant le travail des enfants."
          },
          {
            type: 'warning',
            title: "Ne pas confondre les deux révolutions industrielles",
            content: "1re révolution industrielle (1760-1850) : charbon, vapeur, textile, fer. Centrée sur la Grande-Bretagne.\n\n2e révolution industrielle (1870-1914) : électricité, pétrole, acier, chimie, automobile. Elle touche les États-Unis, l'Allemagne et d'autres grandes puissances.\n\nC'est la 1re révolution industrielle qui est au programme de la 4e."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-4e-ch3-q1',
        title: "Quiz : L'industrialisation au XIXe siècle",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans quel pays la révolution industrielle commence-t-elle en premier ?",
            options: ['La France', "L'Allemagne", 'La Grande-Bretagne', "Les États-Unis"],
            correctAnswer: 2,
            explanation: "La Grande-Bretagne est le berceau de la révolution industrielle, dès la seconde moitié du XVIIIe siècle. Elle bénéficiait de réserves de charbon, d'un empire colonial et d'un capitalisme développé."
          },
          {
            id: 'q2',
            question: "Quelle invention, associée à James Watt, est au cœur de la première révolution industrielle ?",
            options: [
              "Le moteur électrique",
              "La machine à vapeur",
              "Le moteur à explosion",
              "La dynamo"
            ],
            correctAnswer: 1,
            explanation: "James Watt perfectionne la machine à vapeur en 1769. C'est la grande innovation technique de la première révolution industrielle, qui révolutionne l'industrie textile, la métallurgie et les transports."
          },
          {
            id: 'q3',
            question: "Quelle nouvelle classe sociale naît avec l'industrialisation ?",
            options: [
              "La noblesse",
              "La bourgeoisie commerçante",
              "Le clergé",
              "Le prolétariat ouvrier"
            ],
            correctAnswer: 3,
            explanation: "L'industrialisation crée le prolétariat : des travailleurs dépourvus de propriété, vendant leur force de travail dans les usines, souvent dans des conditions difficiles."
          },
          {
            id: 'q4',
            question: "Quelle est une conséquence majeure de l'industrialisation sur la population ?",
            options: [
              "Un retour massif à l'agriculture",
              "Une diminution de la population urbaine",
              "Un exode rural et une croissance rapide des villes",
              "La disparition des inégalités sociales"
            ],
            correctAnswer: 2,
            explanation: "L'industrialisation provoque un exode rural : les paysans quittent les campagnes pour travailler dans les usines des villes. Cela entraîne une urbanisation rapide et la croissance spectaculaire des cités industrielles."
          },
          {
            id: 'q5',
            question: "Quelles étaient les deux matières premières essentielles de la première révolution industrielle ?",
            options: [
              "L'or et l'argent",
              "Le pétrole et le gaz naturel",
              "Le charbon et le fer",
              "Le coton et le caoutchouc"
            ],
            correctAnswer: 2,
            explanation: "Le charbon (pour l'énergie) et le fer (pour construire machines, rails et structures métalliques) sont les deux piliers de la première révolution industrielle. On parle d'une civilisation du charbon et de l'acier."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-4e-ch3-e1',
        title: "Vrai ou Faux : L'industrialisation au XIXe siècle",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La révolution industrielle commence d'abord en France avant de se répandre en Grande-Bretagne.",
            isTrue: false,
            explanation: "C'est l'inverse : la révolution industrielle commence en Grande-Bretagne dans la seconde moitié du XVIIIe siècle, puis se diffuse en Europe continentale (Belgique, France, Allemagne...) au XIXe siècle."
          },
          {
            type: 'true-false',
            statement: "La machine à vapeur est l'une des grandes innovations de la première révolution industrielle.",
            isTrue: true,
            explanation: "Oui, la machine à vapeur perfectionnée par James Watt en 1769 est au cœur de la première révolution industrielle. Elle permet de mécaniser de nombreuses tâches industrielles et de développer les transports ferroviaires."
          },
          {
            type: 'true-false',
            statement: "Le travail des enfants dans les usines et les mines était courant au XIXe siècle.",
            isTrue: true,
            explanation: "Oui, les enfants travaillaient dès l'âge de 5-6 ans dans les mines et les usines, dans des conditions très dures. Ce n'est qu'après des lois sociales progressives (d'abord en Grande-Bretagne) que le travail des enfants a été réglementé et progressivement interdit."
          },
          {
            type: 'true-false',
            statement: "L'industrialisation n'a eu aucun impact sur la croissance des villes au XIXe siècle.",
            isTrue: false,
            explanation: "Au contraire, l'industrialisation a provoqué une urbanisation massive. Des villes comme Manchester ont vu leur population décupler en quelques décennies. L'exode rural a transformé la géographie humaine de l'Europe."
          }
        ]
      }
    ]
  },
  {
    id: 'hg-4e-ch4',
    subjectId: 'histoire-geo',
    grade: '4e',
    title: "Les espaces transformés par la mondialisation",
    description: "Comprendre comment la mondialisation transforme les territoires, les économies et les sociétés à l'échelle mondiale",
    order: 4,
    lessons: [
      {
        id: 'hg-4e-ch4-l1',
        title: "La mondialisation : définition, acteurs et effets sur les territoires",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "La mondialisation",
            content: "La mondialisation est le processus d'intensification des échanges (de marchandises, de capitaux, d'informations et de personnes) à l'échelle planétaire, qui conduit à une interdépendance croissante des économies, des sociétés et des cultures. Ce phénomène s'accélère depuis les années 1980-1990 avec l'essor des technologies de l'information et des communications."
          },
          {
            type: 'keypoint',
            title: "Les principaux acteurs de la mondialisation",
            content: "1. Les firmes transnationales (FTN) : entreprises dont les activités s'étendent sur plusieurs pays (ex : Apple, Samsung, Total, Nike). Elles organisent la production à l'échelle mondiale pour réduire les coûts.\n2. Les États : ils régulent les échanges par des traités commerciaux, des douanes ou des accords (OMC, Union européenne).\n3. Les organisations internationales : OMC (commerce), FMI (finance), ONU (politique).\n4. Les individus : les consommateurs, les travailleurs migrants, les touristes participent aussi à la mondialisation."
          },
          {
            type: 'keypoint',
            title: "Les espaces moteurs de la mondialisation",
            content: "La mondialisation crée une hiérarchie des territoires :\n\n- La Triade : les trois grands pôles de l'économie mondiale → Amérique du Nord (États-Unis), Europe (Union européenne), Asie orientale (Japon, Chine, Corée du Sud). Ces régions concentrent l'essentiel des échanges, des capitaux et des décisions.\n\n- Les pays émergents (BRICS : Brésil, Russie, Inde, Chine, Afrique du Sud) : en fort développement, ils s'intègrent de plus en plus à l'économie mondiale.\n\n- Les espaces marginalisés : certaines régions d'Afrique subsaharienne restent très peu intégrées."
          },
          {
            type: 'keypoint',
            title: "Les flux de la mondialisation",
            content: "La mondialisation se traduit par des flux intenses :\n- Flux commerciaux : échanges de marchandises (matières premières, produits manufacturés).\n- Flux financiers : mouvements de capitaux, investissements étrangers, spéculation.\n- Flux d'informations : internet, médias mondiaux, réseaux sociaux.\n- Flux humains : migrations économiques, tourisme international (1,4 milliard de touristes en 2019).\n\nCes flux passent par des nœuds stratégiques : les métropoles mondiales (New York, Londres, Tokyo, Shanghai) et les grandes zones portuaires."
          },
          {
            type: 'keypoint',
            title: "Les effets de la mondialisation sur les territoires",
            content: "Effets positifs :\n- Croissance économique dans de nombreux pays (réduction de la pauvreté en Chine, en Inde).\n- Diffusion des technologies et des innovations.\n- Accès à une grande diversité de produits et de cultures.\n\nEffets négatifs :\n- Creusement des inégalités entre les territoires et au sein des sociétés.\n- Délocalisations industrielles (perte d'emplois dans les pays développés).\n- Homogénéisation culturelle (« McDonaldisation » du monde).\n- Dégradation de l'environnement (pollution, surexploitation des ressources)."
          },
          {
            type: 'example',
            title: "Étude de cas : la chaîne de production d'un jean",
            content: "Un jean vendu en France peut être le résultat d'une chaîne mondiale :\n- Coton cultivé aux États-Unis ou en Inde.\n- Tissé et teint au Pakistan ou au Bangladesh (main-d'œuvre bon marché).\n- Boutons fabriqués en Chine.\n- Étiquettes imprimées au Vietnam.\n- Assemblage final au Maroc ou en Turquie.\n- Commercialisé en France par une marque française.\n\nCet exemple illustre la fragmentation internationale des processus productifs (ou FIPP), caractéristique des firmes transnationales."
          },
          {
            type: 'warning',
            title: "Mondialisation ≠ uniformisation totale",
            content: "La mondialisation ne signifie pas que tous les pays et toutes les cultures deviennent identiques. On observe aussi :\n- Des résistances culturelles (mouvements locaux, régionaux).\n- Des adaptations locales des produits mondiaux (le « glocal » : global + local).\n- Des inégalités persistantes entre régions du monde.\n\nLa mondialisation crée à la fois de l'intégration et de l'exclusion, de l'uniformisation et de la différenciation."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'hg-4e-ch4-q1',
        title: "Quiz : Les espaces transformés par la mondialisation",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Que désigne la « Triade » dans le cadre de la mondialisation ?",
            options: [
              "Les trois continents les plus peuplés",
              "Les trois grands pôles économiques mondiaux : Amérique du Nord, Europe et Asie orientale",
              "Les trois pays les plus riches du monde",
              "Les trois organisations internationales les plus importantes"
            ],
            correctAnswer: 1,
            explanation: "La Triade désigne les trois grands pôles de l'économie mondiale : l'Amérique du Nord (États-Unis), l'Europe (Union européenne) et l'Asie orientale (Japon, Chine, Corée du Sud). Ces régions concentrent l'essentiel des échanges et des capitaux mondiaux."
          },
          {
            id: 'q2',
            question: "Qu'est-ce qu'une firme transnationale (FTN) ?",
            options: [
              "Une entreprise qui n'exporte jamais ses produits",
              "Une organisation internationale comme l'ONU",
              "Une entreprise dont les activités s'étendent sur plusieurs pays",
              "Un syndicat de travailleurs internationaux"
            ],
            correctAnswer: 2,
            explanation: "Une firme transnationale (FTN) est une entreprise qui possède des filiales, des usines ou des activités dans plusieurs pays. Elle organise sa production à l'échelle mondiale pour optimiser ses coûts et ses profits."
          },
          {
            id: 'q3',
            question: "Quel est l'un des effets négatifs de la mondialisation sur les pays développés ?",
            options: [
              "Une augmentation des emplois industriels",
              "Une réduction des importations",
              "Les délocalisations industrielles vers des pays à moindres coûts",
              "Une homogénéisation des cultures uniquement dans les pays pauvres"
            ],
            correctAnswer: 2,
            explanation: "Les délocalisations industrielles sont un effet négatif de la mondialisation pour les pays développés : des entreprises transfèrent leurs usines vers des pays où la main-d'œuvre est moins chère, entraînant des suppressions d'emplois dans les pays d'origine."
          },
          {
            id: 'q4',
            question: "Quel acronyme désigne les grands pays émergents qui s'intègrent rapidement à l'économie mondiale ?",
            options: ['OTAN', 'BRICS', 'G8', 'FMI'],
            correctAnswer: 1,
            explanation: "Les BRICS (Brésil, Russie, Inde, Chine, Afrique du Sud) désignent les grandes économies émergentes qui connaissent une forte croissance et s'intègrent de plus en plus à l'économie mondiale."
          },
          {
            id: 'q5',
            question: "Par quoi se caractérisent les métropoles mondiales (comme New York, Londres ou Shanghai) dans le cadre de la mondialisation ?",
            options: [
              "Elles sont isolées des échanges mondiaux",
              "Elles concentrent des nœuds de flux financiers, commerciaux et d'informations",
              "Elles ne possèdent pas de zones portuaires",
              "Elles refusent les investissements étrangers"
            ],
            correctAnswer: 1,
            explanation: "Les métropoles mondiales (ou villes globales) sont des nœuds essentiels de la mondialisation : elles concentrent les sièges des grandes entreprises, les bourses, les aéroports et les flux d'informations. Elles commandent l'économie mondiale."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'hg-4e-ch4-e1',
        title: "Vrai ou Faux : Les espaces transformés par la mondialisation",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La mondialisation touche de manière égale tous les territoires de la planète.",
            isTrue: false,
            explanation: "Non, la mondialisation crée une hiérarchie entre les territoires. Certains espaces (la Triade, les pays émergents) sont très intégrés, tandis que d'autres (certaines régions d'Afrique subsaharienne) restent marginalisés."
          },
          {
            type: 'true-false',
            statement: "Les firmes transnationales jouent un rôle central dans l'organisation de l'économie mondiale.",
            isTrue: true,
            explanation: "Oui, les firmes transnationales (FTN) sont des acteurs majeurs de la mondialisation. Elles organisent des chaînes de production mondiales, délocalisent leurs activités et génèrent d'importants flux commerciaux et financiers."
          },
          {
            type: 'true-false',
            statement: "La mondialisation se traduit uniquement par des flux de marchandises.",
            isTrue: false,
            explanation: "La mondialisation génère de nombreux types de flux : flux commerciaux (marchandises), flux financiers (capitaux), flux d'informations (internet, médias) et flux humains (migrations, tourisme)."
          },
          {
            type: 'true-false',
            statement: "L'essor d'internet et des technologies de communication a accéléré le processus de mondialisation.",
            isTrue: true,
            explanation: "Oui, la révolution numérique (internet, téléphonie mobile, réseaux sociaux) a considérablement accéléré la mondialisation en permettant des échanges d'informations quasi-instantanés à l'échelle planétaire."
          },
          {
            type: 'true-false',
            statement: "Les BRICS sont des pays qui restent totalement en dehors de l'économie mondiale.",
            isTrue: false,
            explanation: "Au contraire, les BRICS (Brésil, Russie, Inde, Chine, Afrique du Sud) sont des puissances émergentes qui s'intègrent de plus en plus à l'économie mondiale et jouent un rôle croissant dans les échanges internationaux."
          }
        ]
      }
    ]
  }
];
