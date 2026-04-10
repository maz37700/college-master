import type { Chapter } from '../../types';

export const latin4e: Chapter[] = [
  {
    id: 'lat-4e-ch1',
    subjectId: 'latin',
    grade: '4e',
    title: "La 2e déclinaison",
    description: "Maîtriser la 2e déclinaison latine : noms masculins en -us et noms neutres en -um",
    order: 1,
    lessons: [
      {
        id: 'lat-4e-ch1-l1',
        title: "La 2e déclinaison : masculins en -us et neutres en -um",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Rappel : les cas et leurs fonctions",
            content: "En latin, la fonction grammaticale d'un nom dans la phrase est indiquée par sa terminaison (son cas), non par sa place. Il existe 6 cas principaux :\n\n- Nominatif : sujet du verbe\n- Vocatif : apostrophe (pour appeler quelqu'un)\n- Accusatif : complément d'objet direct (COD)\n- Génitif : complément du nom (= « de » en français)\n- Datif : complément d'attribution (= « à, pour » en français)\n- Ablatif : compléments circonstanciels (lieu, moyen, manière, etc.)\n\nLa 2e déclinaison se reconnaît au génitif singulier en -i. Elle regroupe principalement des noms masculins (en -us au nominatif) et des noms neutres (en -um au nominatif)."
          },
          {
            type: 'keypoint',
            title: "La 2e déclinaison : noms masculins en -us (modèle : dominus)",
            content: "Le mot-modèle masculin est dominus, domini (le maître, le seigneur).\n\nSingulier :\n- Nominatif : domin-us    (le maître — sujet)\n- Vocatif :    domin-e     (ô maître — apostrophe)\n- Accusatif :  domin-um    (le maître — COD)\n- Génitif :    domin-i     (du maître)\n- Datif :      domin-o     (au maître)\n- Ablatif :    domin-o     (avec/par/de... le maître)\n\nPluriel :\n- Nominatif : domin-i     (les maîtres — sujet)\n- Vocatif :    domin-i     (ô maîtres)\n- Accusatif :  domin-os    (les maîtres — COD)\n- Génitif :    domin-orum  (des maîtres)\n- Datif :      domin-is    (aux maîtres)\n- Ablatif :    domin-is    (avec/par/de... les maîtres)\n\nAutres noms masculins de la 2e déclinaison :\n- servus, servi : l'esclave\n- filius, filii : le fils\n- amicus, amici : l'ami\n- lupus, lupi : le loup\n- equus, equi : le cheval\n- annus, anni : l'année\n- populus, populi : le peuple\n- deus, dei : le dieu"
          },
          {
            type: 'keypoint',
            title: "La 2e déclinaison : noms neutres en -um (modèle : bellum)",
            content: "Le mot-modèle neutre est bellum, belli (la guerre).\n\nSingulier :\n- Nominatif : bell-um     (la guerre — sujet)\n- Vocatif :    bell-um     (ô guerre)\n- Accusatif :  bell-um     (la guerre — COD)\n- Génitif :    bell-i      (de la guerre)\n- Datif :      bell-o      (à la guerre)\n- Ablatif :    bell-o      (par/avec/de... la guerre)\n\nPluriel :\n- Nominatif : bell-a      (les guerres — sujet)\n- Vocatif :    bell-a      (ô guerres)\n- Accusatif :  bell-a      (les guerres — COD)\n- Génitif :    bell-orum   (des guerres)\n- Datif :      bell-is     (aux guerres)\n- Ablatif :    bell-is     (par/avec/de... les guerres)\n\nAutres noms neutres de la 2e déclinaison :\n- templum, templi : le temple\n- verbum, verbi : le mot, la parole\n- oppidum, oppidi : la ville fortifiée\n- regnum, regni : le royaume\n- consilium, consilii : le conseil, le plan\n- auxilium, auxilii : l'aide, le secours\n- periculum, periculi : le danger\n- caelum, caeli : le ciel"
          },
          {
            type: 'warning',
            title: "La règle fondamentale du neutre",
            content: "Pour tous les noms neutres, quelle que soit la déclinaison, une règle est absolue :\n\nLe nominatif, le vocatif et l'accusatif sont TOUJOURS identiques.\n\nAu singulier : ces trois cas se terminent en -um pour la 2e déclinaison.\nAu pluriel : ces trois cas se terminent en -a pour la 2e déclinaison.\n\nConséquence pratique : pour un neutre, on ne peut pas distinguer sujet et COD par la terminaison seule. C'est le sens de la phrase et le verbe qui permettent de trancher.\n\nExemple :\n« Bellum populum delet. » → La guerre détruit le peuple.\n- bellum → nominatif neutre → sujet\n- populum → accusatif masculin → COD"
          },
          {
            type: 'definition',
            title: "Le cas particulier de filius et deus",
            content: "Deux noms présentent des formes particulières :\n\nfilius, filii (le fils) :\nAu vocatif singulier, la terminaison est -i et non -e : fili (ô fils).\nAu génitif singulier et au nominatif pluriel, la forme est filii (deux i).\n\ndeus, dei (le dieu) :\nLa déclinaison de deus est irrégulière au pluriel :\n- Nominatif pluriel : di ou dii ou dei\n- Datif et ablatif pluriel : dis ou diis ou deis\n\nCes formes multiples coexistent dans les textes latins selon les auteurs et les époques."
          },
          {
            type: 'example',
            title: "Analyser et traduire des phrases avec la 2e déclinaison",
            content: "Méthode : identifier le cas de chaque nom pour déterminer sa fonction, puis repérer le verbe et traduire.\n\nPhrase 1 : Servus domini filium amat.\n- Servus → nominatif singulier masc. → sujet (l'esclave)\n- domini → génitif singulier → compl. du nom (du maître)\n- filium → accusatif singulier masc. → COD (le fils)\n- amat → 3e pers. sing. de amare → aime\n→ « L'esclave aime le fils du maître. »\n\nPhrase 2 : Romani oppidum bello delent.\n- Romani → nominatif pluriel masc. → sujet (les Romains)\n- oppidum → accusatif singulier neutre → COD (la ville)\n- bello → ablatif singulier → compl. circ. de moyen (par la guerre)\n- delent → 3e pers. plur. de delere → détruisent\n→ « Les Romains détruisent la ville par la guerre. »\n\nPhrase 3 : In templo dei verba sunt sacra.\n- In templo → ablatif de lieu → dans le temple\n- dei → génitif sing. → du dieu\n- verba → nominatif plur. neutre → sujet (les paroles)\n- sunt → 3e pers. plur. de esse → sont\n- sacra → nominatif plur. neutre → attribut (sacrées)\n→ « Dans le temple du dieu, les paroles sont sacrées. »"
          },
          {
            type: 'keypoint',
            title: "Mots de la 2e déclinaison dans le vocabulaire français",
            content: "De nombreux mots français et termes savants viennent directement de la 2e déclinaison latine :\n\n- dominus → domination, dominateur, Seigneur (traduction de Dominus dans la Bible)\n- servus → servitude, serveur, service, desservir\n- amicus → amical, amicalement, inimitié\n- populus → populaire, population, dépopulation\n- annus → annuel, anniversaire, annuaire, biennal\n- bellum → belligérant, belliqueux, rébellion\n- templum → temple, contempler (à l'origine : observer le ciel pour les augures)\n- verbum → verbe, verbal, proverbe, adverbe\n- regnum → règne, roi (via rex), régner\n- periculum → péril, périlleux, impérieux\n- caelum → céleste, Ciel (en théologie)"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'lat-4e-ch1-q1',
        title: "Quiz : La 2e déclinaison latine",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la terminaison du nominatif singulier des noms masculins de la 2e déclinaison ?",
            options: ["-a", "-um", "-us", "-is"],
            correctAnswer: 2,
            explanation: "Les noms masculins de la 2e déclinaison se terminent en -us au nominatif singulier. Exemples : dominus (le maître), servus (l'esclave), amicus (l'ami). La terminaison -a est celle de la 1re déclinaison, -um celle du neutre de la 2e déclinaison."
          },
          {
            id: 'q2',
            question: "Pour les noms neutres latins, quelle règle fondamentale s'applique ?",
            options: [
              "Le génitif et le datif sont toujours identiques.",
              "Le nominatif, le vocatif et l'accusatif sont toujours identiques.",
              "L'ablatif et le datif singulier ont toujours la même terminaison.",
              "Le nominatif pluriel se termine toujours en -i."
            ],
            correctAnswer: 1,
            explanation: "La règle fondamentale du neutre latin est que le nominatif, le vocatif et l'accusatif sont toujours identiques. Pour la 2e déclinaison, ces trois cas se terminent en -um au singulier et en -a au pluriel."
          },
          {
            id: 'q3',
            question: "Quelle est la terminaison du génitif pluriel à la 2e déclinaison ?",
            options: ["-orum", "-arum", "-is", "-ium"],
            correctAnswer: 0,
            explanation: "Le génitif pluriel de la 2e déclinaison se termine en -orum. Exemple : dominorum (des maîtres), bellorum (des guerres). La terminaison -arum est celle du génitif pluriel de la 1re déclinaison."
          },
          {
            id: 'q4',
            question: "Dans la phrase « Romani oppidum capiunt », quel est le cas et la fonction du mot « oppidum » ?",
            options: [
              "Nominatif singulier, sujet",
              "Accusatif singulier, complément d'objet direct",
              "Génitif singulier, complément du nom",
              "Ablatif singulier, complément circonstanciel"
            ],
            correctAnswer: 1,
            explanation: "Oppidum est un nom neutre de la 2e déclinaison. Ici, c'est l'accusatif singulier (terminaison -um), donc il est complément d'objet direct. Romani est le sujet (nominatif). La phrase signifie : « Les Romains prennent la ville. »"
          },
          {
            id: 'q5',
            question: "Lequel de ces mots français vient du latin « bellum, belli » (la guerre) ?",
            options: ["Belle", "Belligérant", "Belvédère", "Bélier"],
            correctAnswer: 1,
            explanation: "Le mot « belligérant » vient du latin bellum (la guerre) et gerere (mener) : un pays belligérant est un pays qui mène une guerre. On retrouve également « belliqueux » (qui aime la guerre) et « rébellion » dans la même famille."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'lat-4e-ch1-e1',
        title: "Vrai ou Faux : La 2e déclinaison",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "À la 2e déclinaison, le datif et l'ablatif singulier ont la même terminaison : -o.",
            isTrue: true,
            explanation: "Vrai. Pour la 2e déclinaison (masculin et neutre), le datif singulier et l'ablatif singulier ont tous les deux la terminaison -o. Exemple : domino (au maître / par le maître). Le contexte de la phrase permet de déterminer la fonction."
          },
          {
            type: 'true-false',
            statement: "Au nominatif pluriel, les noms neutres de la 2e déclinaison se terminent en -i, comme les masculins.",
            isTrue: false,
            explanation: "Faux. Au nominatif pluriel, les noms neutres de la 2e déclinaison se terminent en -a (ex. : bella, les guerres), tandis que les masculins se terminent en -i (ex. : domini, les maîtres). C'est une distinction essentielle."
          },
          {
            type: 'true-false',
            statement: "La 2e déclinaison latine regroupe principalement des noms masculins en -us et des noms neutres en -um au nominatif singulier.",
            isTrue: true,
            explanation: "Vrai. La 2e déclinaison se caractérise par le génitif singulier en -i et regroupe des masculins en -us (dominus, servus...) et des neutres en -um (bellum, templum...). Quelques noms masculins en -er (puer, ager) appartiennent aussi à cette déclinaison."
          },
          {
            type: 'true-false',
            statement: "En latin, la place d'un nom dans la phrase détermine s'il est sujet ou complément d'objet.",
            isTrue: false,
            explanation: "Faux. En latin, c'est la terminaison (le cas) qui indique la fonction grammaticale d'un nom, pas sa place dans la phrase. L'ordre des mots est libre : « Servus dominum amat » et « Dominum servus amat » ont le même sens (L'esclave aime le maître)."
          }
        ]
      }
    ]
  }
];
