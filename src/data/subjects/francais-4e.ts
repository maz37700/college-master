import type { Chapter } from '../../types';

export const francais4e: Chapter[] = [
  {
    id: 'fr-4e-ch1',
    subjectId: 'francais',
    grade: '4e',
    title: 'Les figures de style',
    description: 'Identifier et analyser les principales figures de style dans les textes littéraires',
    order: 1,
    lessons: [
      {
        id: 'fr-4e-ch1-l1',
        title: 'Les figures de style : comparaison, métaphore et hyperbole',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Figure de style',
            content: "Une figure de style est un procédé d'écriture qui vise à produire un effet particulier sur le lecteur. Les auteurs les utilisent pour rendre leur texte plus expressif, plus imagé ou plus percutant."
          },
          {
            type: 'keypoint',
            title: 'La comparaison',
            content: "La comparaison rapproche deux éléments (le comparé et le comparant) à l'aide d'un outil de comparaison (comme, tel, semblable à, pareil à, ressembler à...).\n\nExemple : « Il est courageux comme un lion. »\n- Comparé : il\n- Outil de comparaison : comme\n- Comparant : un lion"
          },
          {
            type: 'keypoint',
            title: 'La métaphore',
            content: "La métaphore rapproche deux éléments SANS outil de comparaison. C'est une comparaison implicite plus forte et plus poétique.\n\nExemple : « C'est un lion sur le terrain. »\nIci, on assimile directement l'homme au lion, sans \"comme\"."
          },
          {
            type: 'keypoint',
            title: "L'hyperbole",
            content: "L'hyperbole est une exagération volontaire pour renforcer une idée ou une émotion.\n\nExemples :\n- « Je t'ai attendu une éternité ! »\n- « Il y avait un million de personnes dans la rue. »\n- « Je meurs de faim. »"
          },
          {
            type: 'keypoint',
            title: "La personnification et l'allitération",
            content: "La personnification attribue des caractéristiques humaines à un animal ou une chose.\nEx : « Le vent soupirait entre les branches. »\n\nL'allitération est la répétition d'un même son consonantique.\nEx : « Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine)"
          },
          {
            type: 'example',
            title: 'Récapitulatif en contexte',
            content: "Extrait imaginaire :\n« Ses yeux étaient deux étoiles brillantes (métaphore), sa voix douce comme le miel (comparaison). Le public, submergé par des milliers d'émotions (hyperbole), retenait son souffle. »"
          },
          {
            type: 'warning',
            title: 'Ne pas confondre',
            content: "Comparaison : avec un outil de comparaison visible (comme, tel, semblable à...).\nMétaphore : sans outil de comparaison — l'image est directe.\nAstuce : si tu peux retirer « comme » et que la phrase reste compréhensible, c'est une métaphore."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-4e-ch1-q1',
        title: 'Quiz : Les figures de style',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans la phrase « Elle chante comme un rossignol », quelle figure de style est utilisée ?",
            options: ['Une métaphore', 'Une comparaison', 'Une hyperbole', 'Une personnification'],
            correctAnswer: 1,
            explanation: "Il y a un outil de comparaison (« comme »), donc c'est une comparaison. La métaphore, elle, n'utilise pas de mot comparatif."
          },
          {
            id: 'q2',
            question: "« Ce garçon est un vrai requin en affaires. » Quelle est la figure de style employée ?",
            options: ['Une comparaison', 'Une hyperbole', 'Une métaphore', 'Une allitération'],
            correctAnswer: 2,
            explanation: "Il n'y a pas d'outil de comparaison visible. On assimile directement le garçon à un requin : c'est une métaphore."
          },
          {
            id: 'q3',
            question: "« J'ai un million de choses à faire ! » est un exemple de...",
            options: ['Allitération', 'Personnification', 'Comparaison', 'Hyperbole'],
            correctAnswer: 3,
            explanation: "L'hyperbole est une exagération volontaire. Dire « un million de choses » est une façon exagérée d'exprimer qu'on a beaucoup à faire."
          },
          {
            id: 'q4',
            question: "« Le soleil souriait aux promeneurs. » Quelle figure de style identifiez-vous ?",
            options: ['Métaphore', 'Personnification', 'Hyperbole', 'Comparaison'],
            correctAnswer: 1,
            explanation: "On attribue au soleil une action humaine (sourire) : c'est une personnification."
          },
          {
            id: 'q5',
            question: "Dans « Pour qui sont ces serpents qui sifflent sur vos têtes ? », quel procédé sonore est utilisé ?",
            options: ['Une hyperbole', 'Une métaphore', 'Une allitération', 'Une comparaison'],
            correctAnswer: 2,
            explanation: "La répétition du son [s] tout au long du vers constitue une allitération, qui crée un effet sonore évoquant le sifflement des serpents."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-4e-ch1-e1',
        title: 'Vrai ou Faux : Les figures de style',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Une métaphore utilise toujours un mot de comparaison comme « comme » ou « tel ».",
            isTrue: false,
            explanation: "C'est la comparaison qui utilise un outil de comparaison. La métaphore, elle, rapproche deux éléments sans outil de comparaison."
          },
          {
            type: 'true-false',
            statement: "L'hyperbole est une figure d'exagération volontaire.",
            isTrue: true,
            explanation: "L'hyperbole consiste à exagérer une idée pour la renforcer, comme « Je suis mort de rire » ou « Il y avait un million de gens »."
          },
          {
            type: 'true-false',
            statement: "La personnification attribue des caractéristiques humaines à des choses ou des animaux.",
            isTrue: true,
            explanation: "Oui, la personnification prête des sentiments, des actions ou des traits humains à des éléments non humains."
          },
          {
            type: 'true-false',
            statement: "« Il court comme le vent » est une métaphore.",
            isTrue: false,
            explanation: "La présence de « comme » en fait une comparaison, pas une métaphore. La version métaphore serait : « Il est le vent sur la piste. »"
          }
        ]
      }
    ]
  }
,
  {
    id: 'fr-4e-ch2',
    subjectId: 'francais',
    grade: '4e',
    title: 'Le récit fantastique',
    description: "Comprendre les caractéristiques du récit fantastique et analyser l'hésitation entre réel et surnaturel",
    order: 2,
    lessons: [
      {
        id: 'fr-4e-ch2-l1',
        title: 'Le récit fantastique : entre réel et surnaturel',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Le fantastique',
            content: "Le fantastique est un genre littéraire dans lequel un événement inexplicable et troublant vient bouleverser un univers réaliste. Le lecteur — comme le personnage — hésite entre une explication rationnelle et une explication surnaturelle. Cette hésitation est au cœur du fantastique, selon le théoricien Tzvetan Todorov."
          },
          {
            type: 'keypoint',
            title: 'Les caractéristiques du récit fantastique',
            content: "1. Un cadre réaliste : le récit commence dans un monde ordinaire et crédible.\n2. Un événement perturbateur : un phénomène étrange et inexplicable survient.\n3. L'hésitation : ni le personnage ni le lecteur ne savent si l'événement est réel ou imaginaire.\n4. Une atmosphère angoissante : la peur, le doute et l'inquiétude dominent.\n5. Un narrateur souvent à la première personne : le lecteur partage le trouble du héros."
          },
          {
            type: 'keypoint',
            title: 'Fantastique, merveilleux et étrange : les différences',
            content: "- Le fantastique : l'hésitation entre réel et surnaturel persiste jusqu'à la fin.\n- Le merveilleux : le surnaturel est accepté comme normal (les contes de fées).\n- L'étrange : l'événement troublant finit par recevoir une explication rationnelle.\n\nExemple : Dans un conte de fées, la citrouille se transforme en carrosse sans que personne ne s'en étonne → c'est le merveilleux."
          },
          {
            type: 'keypoint',
            title: 'Les auteurs majeurs du fantastique',
            content: "- Guy de Maupassant (1850-1893) : « Le Horla » (1887), « La Main » — maître du fantastique français.\n- Edgar Allan Poe (1809-1849) : « La Chute de la maison Usher », « Le Chat noir ».\n- Théophile Gautier : « La Cafetière », « La Morte amoureuse ».\n- Prosper Mérimée : « La Vénus d'Ille ».\n\nCes auteurs du XIXe siècle ont construit les codes du genre fantastique moderne."
          },
          {
            type: 'example',
            title: 'Analyse d\'un extrait : « Le Horla » de Maupassant',
            content: "« Je dors — longtemps — deux ou trois heures — puis un rêve — non — un cauchemar m'étreint. Je sens bien que je suis couché et que je dors... je le sens et je le sais... et je sens aussi que quelqu'un s'approche de moi, me regarde, me palpe, monte sur mon lit, s'agenouille sur ma poitrine... »\n\nAnalyse : Le narrateur hésite entre le rêve et la réalité. La créature n'est jamais décrite clairement, ce qui entretient l'hésitation fantastique. L'atmosphère est oppressante et angoissante."
          },
          {
            type: 'warning',
            title: 'À ne pas confondre avec la science-fiction et l\'horreur',
            content: "La science-fiction explique les phénomènes étranges par la science ou la technologie : il n'y a pas d'hésitation.\nL'horreur vise à provoquer la peur, mais le surnaturel est souvent affiché clairement (vampires, zombies...).\nDans le fantastique pur, le doute et l'hésitation sont les éléments essentiels — on ne sait jamais avec certitude ce qui se passe."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-4e-ch2-q1',
        title: 'Quiz : Le récit fantastique',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Selon Todorov, qu'est-ce qui est au cœur du genre fantastique ?",
            options: [
              "La présence d'un monstre effrayant",
              "L'hésitation entre une explication rationnelle et surnaturelle",
              "Une fin heureuse obligatoire",
              "Un décor médiéval"
            ],
            correctAnswer: 1,
            explanation: "Todorov définit le fantastique par l'hésitation : ni le personnage ni le lecteur ne savent si l'événement est réel ou surnaturel. C'est ce doute persistant qui caractérise le genre."
          },
          {
            id: 'q2',
            question: "Quel auteur français est considéré comme le maître du récit fantastique avec « Le Horla » ?",
            options: ['Émile Zola', 'Victor Hugo', 'Guy de Maupassant', 'Gustave Flaubert'],
            correctAnswer: 2,
            explanation: "Guy de Maupassant est le grand maître du fantastique français. « Le Horla » (1887) est l'une de ses nouvelles fantastiques les plus célèbres, dans laquelle le narrateur se demande s'il est fou ou si une créature invisible l'habite."
          },
          {
            id: 'q3',
            question: "Dans quel genre littéraire le surnaturel est-il accepté comme normal, sans que les personnages ne s'en étonnent ?",
            options: ['Le fantastique', "L'étrange", 'Le merveilleux', "L'horreur"],
            correctAnswer: 2,
            explanation: "Dans le merveilleux (comme les contes de fées), les phénomènes surnaturels sont intégrés à l'univers et acceptés naturellement. Personne ne s'étonne qu'une citrouille devienne un carrosse."
          },
          {
            id: 'q4',
            question: "Quelle atmosphère domine typiquement le récit fantastique ?",
            options: [
              'Joyeuse et lumineuse',
              'Comique et légère',
              'Angoissante et oppressante',
              'Épique et héroïque'
            ],
            correctAnswer: 2,
            explanation: "Le récit fantastique crée une atmosphère d'angoisse, de doute et d'inquiétude. La peur de l'inexplicable est centrale : on ne sait pas ce qui est réel."
          },
          {
            id: 'q5',
            question: "Pourquoi le narrateur fantastique est-il souvent à la première personne ?",
            options: [
              "Pour que l'histoire soit plus courte",
              "Pour partager le trouble et le doute du personnage avec le lecteur",
              "Parce que c'est une règle grammaticale",
              "Pour décrire les autres personnages objectivement"
            ],
            correctAnswer: 1,
            explanation: "Le « je » narrateur plonge le lecteur dans la subjectivité et le trouble du personnage. Le lecteur vit l'hésitation de l'intérieur, ce qui renforce l'effet fantastique."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-4e-ch2-e1',
        title: 'Vrai ou Faux : Le récit fantastique',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Dans le fantastique, le surnaturel est toujours clairement expliqué à la fin du récit.",
            isTrue: false,
            explanation: "Non, c'est précisément l'inverse : le fantastique maintient l'hésitation et le doute. Si l'événement est clairement expliqué de façon rationnelle, on parle d'étrange, pas de fantastique."
          },
          {
            type: 'true-false',
            statement: "Guy de Maupassant est l'auteur de la nouvelle fantastique « Le Horla ».",
            isTrue: true,
            explanation: "Oui, « Le Horla » (1887) est une nouvelle de Guy de Maupassant dans laquelle le narrateur se demande si une créature invisible appelée le Horla s'est installée chez lui."
          },
          {
            type: 'true-false',
            statement: "Le merveilleux et le fantastique sont des genres identiques.",
            isTrue: false,
            explanation: "Ces deux genres sont différents. Dans le merveilleux, le surnaturel est accepté sans hésitation. Dans le fantastique, l'hésitation entre le naturel et le surnaturel est au cœur du récit."
          },
          {
            type: 'true-false',
            statement: "Le récit fantastique commence généralement dans un cadre réaliste et ordinaire.",
            isTrue: true,
            explanation: "Oui, c'est une caractéristique fondamentale du genre : le cadre initial est réaliste et crédible. C'est justement ce qui rend l'événement perturbateur si troublant."
          },
          {
            type: 'true-false',
            statement: "Edgar Allan Poe est un auteur américain du XIXe siècle qui a contribué au genre fantastique.",
            isTrue: true,
            explanation: "Edgar Allan Poe (1809-1849) est effectivement un pionnier du fantastique américain. Des œuvres comme « La Chute de la maison Usher » ou « Le Chat noir » en sont des exemples emblématiques."
          }
        ]
      }
    ]
  },
  {
    id: 'fr-4e-ch3',
    subjectId: 'francais',
    grade: '4e',
    title: 'Les temps composés : passé composé et plus-que-parfait',
    description: 'Maîtriser la formation et l\'emploi du passé composé et du plus-que-parfait dans les récits',
    order: 3,
    lessons: [
      {
        id: 'fr-4e-ch3-l1',
        title: 'Le passé composé et le plus-que-parfait : formation et emploi',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Les temps composés',
            content: "Les temps composés sont formés d'un auxiliaire (être ou avoir) conjugué + le participe passé du verbe. Ils expriment une action achevée par rapport à un moment de référence. Les deux principaux temps composés du récit sont le passé composé et le plus-que-parfait."
          },
          {
            type: 'keypoint',
            title: 'Le passé composé : formation',
            content: "Formation : auxiliaire AVOIR ou ÊTRE au présent + participe passé\n\nAvec AVOIR : j'ai mangé, tu as couru, il a pris, nous avons vu\nAvec ÊTRE : je suis parti(e), tu es allé(e), il est arrivé, nous sommes venus\n\nVerbes avec ÊTRE : verbes pronominaux + les 14 verbes de mouvement/état (aller, venir, partir, arriver, naître, mourir, rester, tomber, monter, descendre, entrer, sortir, passer, retourner)."
          },
          {
            type: 'keypoint',
            title: 'Le passé composé : emploi',
            content: "Le passé composé exprime :\n1. Une action passée et achevée : « Elle a terminé son devoir. »\n2. Une action passée dont le résultat est encore présent : « J'ai perdu mes clés. » (je ne les ai toujours pas)\n3. Une succession d'actions passées dans un récit : « Il est entré, a posé son sac et a allumé la lumière. »\n\nDans un texte narratif, le passé composé alterne souvent avec l'imparfait (actions de fond)."
          },
          {
            type: 'keypoint',
            title: 'Le plus-que-parfait : formation et emploi',
            content: "Formation : auxiliaire AVOIR ou ÊTRE à l'imparfait + participe passé\n\nExemples :\n- j'avais mangé, tu avais couru, il avait pris\n- j'étais parti(e), elle était arrivée, nous étions sortis\n\nEmploi : le plus-que-parfait exprime une action ANTÉRIEURE à une autre action passée.\n« Quand il arriva, elle était déjà partie. »\nL'action de « partir » est antérieure à l'action d'« arriver »."
          },
          {
            type: 'example',
            title: 'Exemple en contexte narratif',
            content: "« Lorsque Marc entra dans la salle, il remarqua que quelqu'un avait ouvert la fenêtre. Les papiers avaient volé partout. Il comprit alors qu'on était passé avant lui. »\n\n- « entra », « remarqua », « comprit » → passé simple (actions de premier plan)\n- « avait ouvert », « avaient volé », « était passé » → plus-que-parfait (actions antérieures)\n\nLe plus-que-parfait marque ici ce qui s'est passé AVANT l'arrivée de Marc."
          },
          {
            type: 'warning',
            title: 'Accord du participe passé',
            content: "Avec AVOIR : le participe passé s'accorde avec le complément d'objet direct (COD) si celui-ci est placé AVANT le verbe.\n- « Les livres qu'il a lus » (COD « que » = les livres, placé avant → accord)\n- « Il a lu des livres » (COD après → pas d'accord)\n\nAvec ÊTRE : le participe passé s'accorde toujours avec le sujet.\n- « Elles sont parties tôt. »"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-4e-ch3-q1',
        title: 'Quiz : Passé composé et plus-que-parfait',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la formation du passé composé ?",
            options: [
              "Auxiliaire au futur + participe passé",
              "Auxiliaire au présent + participe passé",
              "Auxiliaire à l'imparfait + participe passé",
              "Radical + terminaisons -ai, -as, -a..."
            ],
            correctAnswer: 1,
            explanation: "Le passé composé se forme avec un auxiliaire (avoir ou être) conjugué au PRÉSENT, suivi du participe passé du verbe. Ex : j'ai parlé, je suis allé."
          },
          {
            id: 'q2',
            question: "Avec quel auxiliaire conjugue-t-on « partir » au passé composé ?",
            options: ['Avoir', 'Être', 'Les deux selon le sens', 'Aller'],
            correctAnswer: 1,
            explanation: "« Partir » fait partie des verbes qui se conjuguent avec l'auxiliaire ÊTRE. On dit : « je suis parti(e) », et non « j'ai parti » (qui est incorrect)."
          },
          {
            id: 'q3',
            question: "Dans la phrase « Quand elle arriva, il avait déjà mangé », à quel temps est « avait mangé » ?",
            options: ['Imparfait', 'Passé composé', 'Plus-que-parfait', 'Passé simple'],
            correctAnswer: 2,
            explanation: "« Avait mangé » est au plus-que-parfait (auxiliaire avoir à l'imparfait + participe passé). Il exprime une action antérieure à l'arrivée de « elle » : il a mangé AVANT qu'elle arrive."
          },
          {
            id: 'q4',
            question: "Quelle phrase contient un plus-que-parfait ?",
            options: [
              "Nous avons visité Paris la semaine dernière.",
              "Elle chantait doucement dans sa chambre.",
              "Il avait oublié ses devoirs chez son ami.",
              "Vous partirez demain matin."
            ],
            correctAnswer: 2,
            explanation: "« Avait oublié » est au plus-que-parfait : auxiliaire avoir à l'imparfait (avait) + participe passé (oublié). Il exprime une action antérieure à une autre action passée."
          },
          {
            id: 'q5',
            question: "Dans « Les lettres qu'il a écrites sont arrivées », comment s'accorde « écrites » ?",
            options: [
              "Pas d'accord, le participe reste invariable",
              "Accord avec le sujet « il »",
              "Accord avec le COD « que » (= les lettres) placé avant le verbe",
              "Accord avec « arrivées »"
            ],
            correctAnswer: 2,
            explanation: "Avec l'auxiliaire avoir, le participe passé s'accorde avec le COD quand celui-ci est placé AVANT le verbe. Ici, « que » reprend « les lettres » (féminin pluriel), donc « écrites » → -es."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-4e-ch3-e1',
        title: 'Vrai ou Faux : Passé composé et plus-que-parfait',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le plus-que-parfait se forme avec un auxiliaire conjugué à l'imparfait suivi du participe passé.",
            isTrue: true,
            explanation: "Oui, c'est exactement la formation du plus-que-parfait. Ex : j'avais mangé (avoir à l'imparfait + mangé), j'étais parti (être à l'imparfait + parti)."
          },
          {
            type: 'true-false',
            statement: "Le verbe « aller » se conjugue avec l'auxiliaire « avoir » au passé composé.",
            isTrue: false,
            explanation: "Non, « aller » se conjugue avec l'auxiliaire ÊTRE. On dit : « je suis allé(e) » et non « j'ai allé », qui est incorrect."
          },
          {
            type: 'true-false',
            statement: "Le plus-que-parfait exprime une action antérieure à une autre action passée.",
            isTrue: true,
            explanation: "C'est la fonction principale du plus-que-parfait : exprimer une action qui s'est déroulée AVANT une autre action elle-même passée. Ex : « Elle avait fini quand il arriva. »"
          },
          {
            type: 'true-false',
            statement: "Avec l'auxiliaire être, le participe passé s'accorde toujours avec le sujet.",
            isTrue: true,
            explanation: "Oui, avec être, le participe passé s'accorde en genre et en nombre avec le sujet. Ex : « Elles sont arrivées tard. » / « Il est parti tôt. »"
          }
        ]
      }
    ]
  },
  {
    id: 'fr-4e-ch4',
    subjectId: 'francais',
    grade: '4e',
    title: 'La lettre et l\'autobiographie',
    description: "Découvrir les caractéristiques de l'écriture épistolaire et de l'écriture autobiographique",
    order: 4,
    lessons: [
      {
        id: 'fr-4e-ch4-l1',
        title: "La lettre et l'autobiographie : écrire sur soi et aux autres",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "L'autobiographie",
            content: "Une autobiographie est un récit rétrospectif en prose qu'une personne réelle fait de sa propre existence, mettant l'accent sur sa vie individuelle, en particulier sur l'histoire de sa personnalité. (Définition de Philippe Lejeune, 1975.)\n\nLes trois conditions de Lejeune : identité de l'auteur, du narrateur et du personnage principal — ils sont la même personne."
          },
          {
            type: 'keypoint',
            title: 'Les caractéristiques de l\'autobiographie',
            content: "1. Narration à la première personne (« je »).\n2. Pacte autobiographique : l'auteur s'engage à dire la vérité sur lui-même.\n3. Récit rétrospectif : l'auteur raconte des événements passés.\n4. Double perspective : le « je narrant » (qui écrit aujourd'hui) et le « je narré » (celui du passé).\n5. Tonalités variées : nostalgique, critique, humoristique...\n\nExemples célèbres : « Les Confessions » de Rousseau, « Les Mots » de Sartre, « Si le grain ne meurt » de Gide."
          },
          {
            type: 'keypoint',
            title: 'L\'écriture épistolaire : la lettre',
            content: "L\'écriture épistolaire désigne l'ensemble des textes écrits sous forme de lettres. Une lettre comporte des éléments codifiés :\n\n1. Lieu et date en haut à droite.\n2. Formule d'appel (« Chère Marie », « Monsieur », « À qui de droit »...).\n3. Corps de la lettre (le message).\n4. Formule de politesse finale.\n5. Signature.\n\nLe roman épistolaire est un roman composé entièrement de lettres échangées entre personnages. Ex : « Les Liaisons dangereuses » de Laclos."
          },
          {
            type: 'keypoint',
            title: 'Mémoires, journal intime et autofiction',
            content: "- Les Mémoires : récit centré sur les événements historiques vécus par l'auteur plutôt que sur sa vie intérieure. Ex : « Mémoires de guerre » de De Gaulle.\n- Le journal intime : écriture quotidienne, datée, dans laquelle l'auteur note ses pensées et ses sentiments au fil des jours.\n- L'autofiction : mélange de faits autobiographiques et de fiction. L'auteur invente certains éléments tout en parlant de lui-même."
          },
          {
            type: 'example',
            title: "Extrait d'autobiographie : Jean-Jacques Rousseau, « Les Confessions »",
            content: "« Je forme une entreprise qui n'eut jamais d'exemple, et dont l'exécution n'aura point d'imitateur. Je veux montrer à mes semblables un homme dans toute la vérité de la nature ; et cet homme, ce sera moi. »\n\nAnalyse : Rousseau utilise le « je », affirme vouloir dire toute la vérité (pacte autobiographique), et s'adresse directement au lecteur (ses « semblables »). Le ton est à la fois humble et ambitieux."
          },
          {
            type: 'warning',
            title: 'Autobiographie ≠ biographie',
            content: "La biographie est écrite par une personne sur la vie d'UNE AUTRE personne.\nL'autobiographie est écrite par l'auteur sur SA PROPRE vie.\n\nAttention aussi : l'autofiction ressemble à l'autobiographie mais mélange vrai et inventé. L'auteur peut choisir de romancer certains souvenirs ou d'inventer des épisodes pour des raisons artistiques."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-4e-ch4-q1',
        title: "Quiz : La lettre et l'autobiographie",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Selon Philippe Lejeune, quelles sont les trois identités qui coïncident dans une autobiographie ?",
            options: [
              "L'éditeur, l'auteur et le lecteur",
              "L'auteur, le narrateur et le personnage principal",
              "Le héros, l'antagoniste et le narrateur",
              "L'auteur, le traducteur et le critique"
            ],
            correctAnswer: 1,
            explanation: "Philippe Lejeune définit l'autobiographie par la coïncidence entre l'auteur (qui signe le livre), le narrateur (qui dit « je ») et le personnage principal (celui dont on parle). Ce sont la même personne réelle."
          },
          {
            id: 'q2',
            question: "Qu'est-ce que le « pacte autobiographique » ?",
            options: [
              "Un contrat entre l'auteur et son éditeur",
              "L'engagement de l'auteur à dire la vérité sur lui-même au lecteur",
              "La règle d'écrire uniquement au passé",
              "L'obligation de nommer tous les personnages réels"
            ],
            correctAnswer: 1,
            explanation: "Le pacte autobiographique est l'engagement implicite (ou explicite) que prend l'auteur envers son lecteur de raconter sa propre vie de façon sincère et véridique."
          },
          {
            id: 'q3',
            question: "Quel roman épistolaire célèbre est composé entièrement de lettres échangées entre personnages ?",
            options: [
              "« Germinal » de Zola",
              "« Le Rouge et le Noir » de Stendhal",
              "« Les Liaisons dangereuses » de Laclos",
              "« Notre-Dame de Paris » de Hugo"
            ],
            correctAnswer: 2,
            explanation: "« Les Liaisons dangereuses » (1782) de Pierre Choderlos de Laclos est le roman épistolaire français le plus célèbre. Il est entièrement composé de lettres échangées entre les personnages."
          },
          {
            id: 'q4',
            question: "Quelle est la différence principale entre une autobiographie et une biographie ?",
            options: [
              "La biographie est plus longue",
              "L'autobiographie est écrite en vers",
              "La biographie est écrite par quelqu'un d'autre sur la vie d'une personne",
              "L'autobiographie parle toujours d'enfance"
            ],
            correctAnswer: 2,
            explanation: "La biographie est rédigée par un auteur sur la vie d'UNE AUTRE personne. L'autobiographie, elle, est écrite par l'auteur sur sa propre vie, à la première personne."
          },
          {
            id: 'q5',
            question: "Qu'est-ce que le journal intime ?",
            options: [
              "Un roman policier se déroulant à Paris",
              "Une écriture quotidienne et datée dans laquelle l'auteur note ses pensées au fil des jours",
              "Un recueil de poèmes personnels",
              "Un compte rendu de voyages effectués à l'étranger"
            ],
            correctAnswer: 1,
            explanation: "Le journal intime est une forme d'écriture de soi, rédigée au jour le jour et datée. L'auteur y note ses pensées, émotions, et événements vécus, sans nécessairement destiner ce texte à la publication."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-4e-ch4-e1',
        title: "Vrai ou Faux : La lettre et l'autobiographie",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Dans une autobiographie, l'auteur, le narrateur et le personnage principal sont la même personne.",
            isTrue: true,
            explanation: "C'est la définition même de l'autobiographie selon Lejeune : les trois instances coïncident. L'auteur parle de lui-même à la première personne."
          },
          {
            type: 'true-false',
            statement: "Une lettre formelle ne nécessite pas de formule de politesse à la fin.",
            isTrue: false,
            explanation: "La formule de politesse finale est un élément codifié et obligatoire de toute lettre formelle. Elle peut varier selon le destinataire et le contexte (ex : « Veuillez agréer, Monsieur, mes salutations distinguées »)."
          },
          {
            type: 'true-false',
            statement: "L'autofiction mélange des éléments autobiographiques réels et des éléments inventés.",
            isTrue: true,
            explanation: "L'autofiction est un genre hybride qui combine la vérité autobiographique et la fiction. L'auteur parle de lui-même tout en inventant ou romançant certains épisodes."
          },
          {
            type: 'true-false',
            statement: "Les Mémoires se concentrent uniquement sur la vie intérieure et les sentiments de l'auteur.",
            isTrue: false,
            explanation: "Les Mémoires se concentrent surtout sur les événements historiques et publics auxquels l'auteur a participé, plutôt que sur sa vie intime. C'est la différence avec le journal intime ou l'autobiographie."
          },
          {
            type: 'true-false',
            statement: "Jean-Jacques Rousseau est l'auteur des « Confessions », une autobiographie célèbre.",
            isTrue: true,
            explanation: "Oui, « Les Confessions » de Jean-Jacques Rousseau (publiées après sa mort, en 1782 et 1789) sont considérées comme l'une des premières grandes autobiographies modernes de la littérature française."
          }
        ]
      }
    ]
  }
];
