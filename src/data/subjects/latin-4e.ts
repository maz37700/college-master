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
  },
  {
    id: 'lat-4e-ch2',
    subjectId: 'latin',
    grade: '4e',
    title: "Les verbes latins (présent de l'indicatif)",
    description: "Maîtriser la conjugaison des verbes latins au présent de l'indicatif actif : les quatre conjugaisons",
    order: 2,
    lessons: [
      {
        id: 'lat-4e-ch2-l1',
        title: "Les quatre conjugaisons latines au présent de l'indicatif",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Les verbes latins : infinitif et groupes de conjugaison",
            content: "En latin, les verbes se classent en quatre conjugaisons (groupes) selon la voyelle de leur radical à l'infinitif présent :\n\n1re conjugaison : infinitif en -ARE → amare (aimer)\n2e conjugaison : infinitif en -ERE (long ē) → monere (conseiller, avertir)\n3e conjugaison : infinitif en -ERE (bref ĕ) → legere (lire)\n4e conjugaison : infinitif en -IRE → audire (entendre)\n\nComment reconnaître la conjugaison d'un verbe :\nLes verbes latins sont présentés dans le dictionnaire avec deux formes :\n- La 1re personne du singulier du présent (forme de citation)\n- L'infinitif présent\nExemple : amo, amare → j'aime, aimer → 1re conjugaison\n\nVerbes essentiels à connaître :\n- amo, amare (1) → aimer\n- habeo, habere (2) → avoir\n- lego, legere (3) → lire\n- audio, audire (4) → entendre, écouter\n- sum, esse → être (irrégulier, très important)"
          },
          {
            type: 'keypoint',
            title: "1re et 2e conjugaisons au présent de l'indicatif",
            content: "Les terminaisons personnelles du présent de l'indicatif actif sont communes à toutes les conjugaisons :\n-o, -s, -t, -mus, -tis, -nt\n\n1re conjugaison : amare (aimer) — radical : am-\n- amo     → j'aime\n- amas    → tu aimes\n- amat    → il / elle aime\n- amamus  → nous aimons\n- amatis  → vous aimez\n- amant   → ils / elles aiment\n\n2e conjugaison : monere (conseiller) — radical : mon-\n- moneo   → je conseille\n- mones   → tu conseilles\n- monet   → il / elle conseille\n- monemus → nous conseillons\n- monetis → vous conseillez\n- monent  → ils / elles conseillent\n\nAutres verbes fréquents de la 1re conjugaison :\nlaboro (travailler), porto (porter), voco (appeler), narro (raconter), pugno (combattre)\n\nAutres verbes fréquents de la 2e conjugaison :\ntimeo (craindre), video (voir), debeo (devoir), terreo (terrifier)"
          },
          {
            type: 'keypoint',
            title: "3e et 4e conjugaisons au présent de l'indicatif",
            content: "3e conjugaison : legere (lire) — radical : leg-\nAttention : la voyelle de liaison e s'affaiblit en i à certaines personnes.\n- lego    → je lis\n- legis   → tu lis\n- legit   → il / elle lit\n- legimus → nous lisons\n- legitis → vous lisez\n- legunt  → ils / elles lisent\n\n4e conjugaison : audire (entendre) — radical : aud-\n- audio   → j'entends\n- audis   → tu entends\n- audit   → il / elle entend\n- audimus → nous entendons\n- auditis → vous entendez\n- audiunt → ils / elles entendent\n\nAutres verbes fréquents de la 3e conjugaison :\ndico (dire), duco (conduire, mener), capio (prendre), curro (courir), mitto (envoyer), scribo (écrire), vinco (vaincre)\n\nAutres verbes fréquents de la 4e conjugaison :\nvenio (venir), sentio (sentir, percevoir), scio (savoir)"
          },
          {
            type: 'definition',
            title: "Le verbe esse (être) : conjugaison irrégulière",
            content: "Le verbe esse (être) est très irrégulier et doit être appris par cœur. Il est indispensable car il sert aussi d'auxiliaire.\n\nPrésent de l'indicatif de esse :\n- sum   → je suis\n- es    → tu es\n- est   → il / elle est\n- sumus → nous sommes\n- estis → vous êtes\n- sunt  → ils / elles sont\n\nExemples d'utilisation :\n- Servus bonus est. → L'esclave est bon.\n- Romani fortes sunt. → Les Romains sont forts.\n- In foro sumus. → Nous sommes sur le forum.\n- Ubi es, amice? → Où es-tu, ami ?\n\nComposés de esse fréquents :\n- adesse → être présent (adsum, ades, adest...)\n- abesse → être absent (absum, abes, abest...)\n- posse → pouvoir (possum, potes, potest...)"
          },
          {
            type: 'keypoint',
            title: "Identifier la personne et traduire un verbe latin",
            content: "Méthode pour identifier et traduire un verbe latin :\n\nÉtape 1 : identifier la terminaison personnelle\n-o / -m → 1re pers. sing. (je)\n-s       → 2e pers. sing. (tu)\n-t       → 3e pers. sing. (il/elle)\n-mus     → 1re pers. plur. (nous)\n-tis     → 2e pers. plur. (vous)\n-nt      → 3e pers. plur. (ils/elles)\n\nÉtape 2 : trouver le radical en retirant la terminaison\nÉtape 3 : chercher l'infinitif dans le dictionnaire\nÉtape 4 : traduire\n\nExemple : « portant »\n- Terminaison : -nt → 3e pers. plur.\n- Radical : port-\n- Infinitif : portare (1re conjugaison)\n- Traduction : ils / elles portent\n\nExemple : « scribit »\n- Terminaison : -it → 3e pers. sing.\n- Radical : scrib-\n- Infinitif : scribere (3e conjugaison)\n- Traduction : il / elle écrit"
          },
          {
            type: 'example',
            title: "Phrases d'entraînement : analyser et traduire",
            content: "Analysons quelques phrases au présent :\n\n1. Pueri in schola scribunt et legunt.\n- Pueri → nominatif plur. (sujet) : les garçons\n- in schola → ablatif de lieu : à l'école\n- scribunt → 3e plur. de scribere : ils écrivent\n- et → et\n- legunt → 3e plur. de legere : ils lisent\n→ « Les garçons écrivent et lisent à l'école. »\n\n2. Magister discipulos vocat.\n- Magister → nominatif sing. (sujet) : le maître\n- discipulos → accusatif plur. (COD) : les élèves\n- vocat → 3e sing. de vocare : il appelle\n→ « Le maître appelle les élèves. »\n\n3. Cur times, serve? Dominus adest.\n- Cur → pourquoi\n- times → 2e sing. de timere : tu crains\n- serve → vocatif sing. : ô esclave\n- Dominus → nominatif sing. (sujet) : le maître\n- adest → composé de esse, 3e sing. : est présent\n→ « Pourquoi crains-tu, ô esclave ? Le maître est présent. »"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'lat-4e-ch2-q1',
        title: "Quiz : Les verbes latins au présent",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Comment reconnaît-on un verbe de la 1re conjugaison latine ?",
            options: [
              "Son infinitif se termine en -ere (bref).",
              "Son infinitif se termine en -ire.",
              "Son infinitif se termine en -are.",
              "Son infinitif se termine en -ere (long)."
            ],
            correctAnswer: 2,
            explanation: "Les verbes de la 1re conjugaison latine ont leur infinitif en -ARE (ex. : amare, portare, vocare). Les autres conjugaisons : 2e → -ĒRE long (monere), 3e → -ĕRE bref (legere), 4e → -IRE (audire)."
          },
          {
            id: 'q2',
            question: "Quelle est la terminaison de la 3e personne du pluriel au présent de l'indicatif actif ?",
            options: ["-t", "-mus", "-nt", "-tis"],
            correctAnswer: 2,
            explanation: "La terminaison de la 3e personne du pluriel au présent de l'indicatif actif est -NT. Exemples : amant (ils aiment), legunt (ils lisent), audiunt (ils entendent). Les terminaisons à connaître : -o, -s, -t, -mus, -tis, -nt."
          },
          {
            id: 'q3',
            question: "Comment se conjugue le verbe esse (être) à la 1re personne du pluriel ?",
            options: ["sum", "est", "sumus", "sunt"],
            correctAnswer: 2,
            explanation: "Le verbe esse (être) est irrégulier. Sa conjugaison au présent : sum, es, est, sumus, estis, sunt. « Sumus » correspond à la 1re personne du pluriel (nous sommes). Ce verbe est fondamental et doit être appris par cœur."
          },
          {
            id: 'q4',
            question: "Quelle est la traduction correcte de « legitis » ?",
            options: ["il lit", "vous lisez", "nous lisons", "ils lisent"],
            correctAnswer: 1,
            explanation: "La terminaison -TIS correspond à la 2e personne du pluriel (vous). Le radical leg- correspond au verbe legere (lire). Donc « legitis » = vous lisez. Les autres formes : lego (je lis), legis (tu lis), legit (il lit), legimus (nous lisons), legunt (ils lisent)."
          },
          {
            id: 'q5',
            question: "Quelle phrase latine signifie « Le maître appelle les élèves » ?",
            options: [
              "Discipuli magistrum vocant.",
              "Magister discipulos vocat.",
              "Magistrum discipuli vocat.",
              "Magister discipuli vocat."
            ],
            correctAnswer: 1,
            explanation: "« Magister discipulos vocat » : magister (nominatif, sujet = le maître), discipulos (accusatif pluriel, COD = les élèves), vocat (3e sing. de vocare = appelle). Dans la phrase A, ce sont les élèves (discipuli, nominatif plur.) qui appellent le maître (magistrum, accusatif sing.)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'lat-4e-ch2-e1',
        title: "Vrai ou Faux : Les verbes latins au présent",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La terminaison -mus au présent de l'indicatif actif correspond à la 1re personne du pluriel (nous).",
            isTrue: true,
            explanation: "Vrai. La terminaison -mus correspond bien à la 1re personne du pluriel. Exemples : amamus (nous aimons), legimus (nous lisons), sumus (nous sommes). Les six terminaisons personnelles du présent actif sont : -o, -s, -t, -mus, -tis, -nt."
          },
          {
            type: 'true-false',
            statement: "Le verbe esse (être) appartient à la 1re conjugaison latine car son infinitif se termine en -esse.",
            isTrue: false,
            explanation: "Faux. Le verbe esse (être) est un verbe irrégulier qui n'appartient à aucune des quatre conjugaisons régulières. Sa conjugaison au présent (sum, es, est, sumus, estis, sunt) est entièrement irrégulière et doit être apprise par cœur."
          },
          {
            type: 'true-false',
            statement: "La forme « audiunt » est la 3e personne du pluriel du présent de l'indicatif du verbe audire (entendre).",
            isTrue: true,
            explanation: "Vrai. Audire appartient à la 4e conjugaison. Au présent : audio, audis, audit, audimus, auditis, audiunt. La terminaison -unt (et non -nt seul) est caractéristique de la 3e et 4e conjugaison à la 3e personne du pluriel."
          },
          {
            type: 'true-false',
            statement: "En latin, la terminaison -t peut correspondre aussi bien à la 2e qu'à la 3e personne du singulier.",
            isTrue: false,
            explanation: "Faux. La terminaison -t correspond uniquement à la 3e personne du singulier (il/elle). La 2e personne du singulier (tu) se termine en -s. Exemples : amat (il/elle aime, 3e sing.) mais amas (tu aimes, 2e sing.)."
          }
        ]
      }
    ]
  },
  {
    id: 'lat-4e-ch3',
    subjectId: 'latin',
    grade: '4e',
    title: "Les héros de l'Énéide",
    description: "Découvrir l'Énéide de Virgile, ses personnages, ses thèmes et son héritage dans la culture européenne",
    order: 3,
    lessons: [
      {
        id: 'lat-4e-ch3-l1',
        title: "L'Énéide : Virgile, Énée et la fondation de Rome",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Virgile et la composition de l'Énéide",
            content: "L'Énéide (Aeneis en latin) est une épopée écrite par le poète latin Publius Vergilius Maro (Virgile, 70-19 av. J.-C.), considéré comme le plus grand poète latin.\n\nContexte de composition :\n- Commandée (ou encouragée) par l'empereur Auguste, qui voulait une épopée nationale pour Rome à l'égal de l'Iliade et de l'Odyssée d'Homère.\n- Composée entre 29 et 19 av. J.-C.\n- Virgile mourut avant de terminer sa révision : il aurait souhaité la détruire, mais Auguste ordonna sa publication.\n\nStructure de l'œuvre :\n- 12 chants (livres), environ 9 900 vers en hexamètres dactyliques.\n- Livres 1-6 : l'Odyssée latine (les errances d'Énée sur la mer)\n- Livres 7-12 : l'Iliade latine (les guerres en Italie pour fonder une nouvelle cité)\n\nIncipit (début) célèbre :\n« Arma virumque cano... » → « Je chante les armes et l'homme... »"
          },
          {
            type: 'keypoint',
            title: "Énée : le héros troyen, ancêtre des Romains",
            content: "Énée (Aeneas) est le héros central de l'épopée. Il est fils de la déesse Vénus (Aphrodite) et du mortel Anchise, prince troyen.\n\nSon destin (fatum) :\nDès la chute de Troie, les dieux ont prévu qu'Énée quitterait Troie et fonderait une cité en Italie, dont les descendants fonderaient Rome. Cette mission divine est le fil conducteur de l'épopée.\n\nSes vertus (les valeurs romaines idéales) :\n- La pietas : la piété envers les dieux, ses ancêtres et sa famille. C'est la vertu principale d'Énée, souvent appelé « pius Aeneas ».\n- La virtus : le courage au combat\n- La fides : la loyauté, le respect des engagements\n- L'imperium : le sens du commandement\n\nLien avec Rome :\n- Énée est l'ancêtre légendaire des Romains.\n- Son fils Ascagne (Iule) fonde Albe la Longue.\n- Des siècles plus tard, Romulus et Rémus, descendants d'Énée, fondent Rome.\n- Auguste prétendait descendre d'Énée (via Iule → gens Iulia)."
          },
          {
            type: 'keypoint',
            title: "Les principales aventures de l'Énéide",
            content: "Résumé des grandes étapes de l'épopée :\n\nLivres 1-3 : La fuite de Troie et les errances en mer\n- Troie vient de tomber. Énée fuit avec son père Anchise sur ses épaules (célèbre image de la pietas), son fils Ascagne et ses compagnons.\n- Une tempête, déclenchée par Junon (qui hait les Troyens), jette Énée sur les côtes de Carthage.\n\nLivre 4 : L'épisode de Didon\n- Didon, reine de Carthage, tombe amoureuse d'Énée (grâce à Cupidon envoyé par Vénus).\n- Énée doit quitter Carthage pour obéir à son destin (les dieux le lui ordonnent).\n- Désespérée, Didon se suicide sur un bûcher. C'est l'épisode le plus célèbre de l'œuvre.\n\nLivre 6 : La descente aux Enfers\n- Guidé par la Sibylle de Cumes, Énée descend aux Enfers pour rencontrer l'ombre de son père Anchise.\n- Anchise lui révèle le glorieux destin de Rome et lui montre les âmes de ses futurs descendants, dont Auguste.\n\nLivres 7-12 : La guerre en Italie\n- Énée arrive dans le Latium. Des combats s'engagent contre le roi Turnus.\n- Énée tue Turnus au combat final et fonde les bases de la future Rome."
          },
          {
            type: 'definition',
            title: "Les dieux et leur rôle dans l'Énéide",
            content: "Comme dans l'Iliade et l'Odyssée, les dieux interviennent constamment dans les affaires humaines :\n\nFavorables à Énée :\n- Vénus (Venus) : sa mère divine, qui le protège et intervient en sa faveur\n- Jupiter (Iuppiter) : le roi des dieux, garant du destin de Rome\n- Mercure (Mercurius) : messager des dieux, envoie Énée quitter Carthage\n- Neptune (Neptunus) : dieu de la mer, calme les tempêtes pour protéger Énée\n\nHostile à Énée :\n- Junon (Iuno) : reine des dieux, elle hait les Troyens (à cause du jugement de Pâris et de l'enlèvement de Ganymède, son favori). Elle est le principal obstacle au destin d'Énée.\n- Éole (Aeolus) : dieu des vents, incité par Junon à déchaîner les tempêtes\n\nConcept fondamental : le fatum (le destin)\nDans l'Énéide, le destin (fatum = ce qui a été dit par les dieux) est irrésistible. Même Junon ne peut que retarder, et non empêcher, la fondation de Rome. C'est cette vision d'un destin providentiel qui légitime la domination romaine sur le monde méditerranéen."
          },
          {
            type: 'definition',
            title: "L'épisode de Didon : tragédie et conflits intérieurs",
            content: "Le livre 4 est considéré comme le chef-d'œuvre psychologique de l'Énéide.\n\nDidon (Dido), reine et fondatrice de Carthage, est une figure tragique :\n- Elle a fait vœu de rester fidèle à son mari défunt (Sychée).\n- Vénus, pour protéger Énée, envoie Cupidon prendre l'apparence d'Ascagne et enflamme le cœur de Didon.\n- Didon déchire entre son amour pour Énée et son devoir de reine.\n\nLe départ d'Énée :\nMercure, envoyé par Jupiter, ordonne à Énée de quitter Carthage pour accomplir son destin. Énée obéit, même si cela lui coûte. Didon, trahie, maudit Énée et ses descendants :\n« Exoriare aliquis nostris ex ossibus ultor ! » → « Qu'il s'élève de mes os un vengeur ! »\n(Allusion à Hannibal, ennemi de Rome, futur descendant de Carthage)\n\nHéritage littéraire : Didon est l'une des grandes figures féminines tragiques de la littérature antique, inspirant de nombreux opéras (Didon et Énée de Purcell), pièces de théâtre et romans."
          },
          {
            type: 'keypoint',
            title: "L'Énéide : une épopée nationale et son héritage",
            content: "L'Énéide est bien plus qu'une épopée de divertissement : c'est un texte politique et idéologique.\n\nMessage politique :\n- Légitimer le pouvoir d'Auguste : en rattachant Auguste à Énée (ancêtre de la gens Iulia), Virgile fait de lui le digne héritier du destin de Rome.\n- Glorifier les valeurs romaines : la pietas, la fides, la virtus, le dévouement à l'État au détriment des intérêts personnels (Énée sacrifie son amour pour Didon).\n- Présenter la domination romaine comme voulue par les dieux.\n\nHéritage dans la culture européenne :\n- L'Énéide est devenue le texte de référence de l'enseignement latin pendant des siècles.\n- Dante Alighieri utilise Virgile comme guide dans la Divine Comédie (XIVe siècle).\n- Didon et Énée ont inspiré de nombreux peintres (Pierre-Narcisse Guérin, Joseph Turner...) et compositeurs.\n- Des expressions latines de l'Énéide sont encore utilisées : « Timeo Danaos et dona ferentes » (Je crains les Grecs, même porteurs de cadeaux).\n- Le cheval de Troie, thème lié à la chute de Troie, est devenu une métaphore universelle (y compris en informatique)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'lat-4e-ch3-q1',
        title: "Quiz : Les héros de l'Énéide",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qui est l'auteur de l'Énéide ?",
            options: ["Ovide", "Cicéron", "Virgile", "Horace"],
            correctAnswer: 2,
            explanation: "L'Énéide est l'œuvre du poète latin Virgile (Publius Vergilius Maro, 70-19 av. J.-C.), considéré comme le plus grand poète de la littérature latine. Il l'a composée entre 29 et 19 av. J.-C., à la demande (ou avec l'encouragement) de l'empereur Auguste."
          },
          {
            id: 'q2',
            question: "Quelle est la vertu principale d'Énée, qui lui vaut le surnom de « pius Aeneas » ?",
            options: ["La virtus (le courage)", "La pietas (la piété envers les dieux et la famille)", "La fides (la loyauté)", "L'imperium (le sens du commandement)"],
            correctAnswer: 1,
            explanation: "La pietas (la piété) est la vertu fondamentale d'Énée : respect des dieux, de ses ancêtres et de sa famille. La célèbre image d'Énée portant son vieux père Anchise sur ses épaules lors de la fuite de Troie est le symbole de cette pietas. C'est pourquoi Virgile l'appelle constamment « pius Aeneas »."
          },
          {
            id: 'q3',
            question: "Quelle déesse est la principale ennemie d'Énée dans l'Énéide ?",
            options: ["Vénus", "Minerve", "Diane", "Junon"],
            correctAnswer: 3,
            explanation: "Junon (Iuno, l'Héra grecque) est la principale opposante à Énée. Elle hait les Troyens en raison du jugement de Pâris (qui avait préféré Vénus à Junon) et cherche à empêcher la fondation de Rome. Elle déchaîne des tempêtes, suscite des guerres, mais ne peut finalement pas s'opposer au fatum (destin)."
          },
          {
            id: 'q4',
            question: "Que se passe-t-il dans le livre 4 de l'Énéide, l'un des plus célèbres ?",
            options: [
              "Énée descend aux Enfers pour rencontrer son père Anchise.",
              "La chute de Troie et la fuite d'Énée.",
              "L'histoire d'amour entre Énée et Didon, puis le départ d'Énée et le suicide de Didon.",
              "La victoire d'Énée sur Turnus au combat final."
            ],
            correctAnswer: 2,
            explanation: "Le livre 4, chef-d'œuvre de psychologie, raconte l'amour tragique entre Énée et Didon, reine de Carthage. Contraint par les dieux d'obéir à son destin, Énée quitte Carthage. Désespérée, Didon se suicide sur un bûcher, maudissant Énée et ses descendants. C'est l'épisode le plus lu et commenté de l'œuvre."
          },
          {
            id: 'q5',
            question: "Quel poète médiéval a utilisé Virgile comme guide dans son célèbre voyage imaginaire aux Enfers ?",
            options: ["Pétrarque", "Dante Alighieri", "Boccace", "Chaucer"],
            correctAnswer: 1,
            explanation: "Dans la Divine Comédie (XIVe siècle), le poète florentin Dante Alighieri choisit Virgile comme guide pour son voyage à travers l'Enfer et le Purgatoire, témoignant de l'immense prestige de Virgile au Moyen Âge. Virgile représente la sagesse humaine et la raison, tandis que Béatrice représente la foi."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'lat-4e-ch3-e1',
        title: "Vrai ou Faux : Les héros de l'Énéide",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "L'Énéide de Virgile est composée de 12 chants et commence par les mots « Arma virumque cano ».",
            isTrue: true,
            explanation: "Vrai. L'Énéide comprend 12 livres (chants) et débute par la formule célèbre « Arma virumque cano » (Je chante les armes et l'homme). Ce premier vers annonce le double programme de l'œuvre : la guerre (arma, inspirée de l'Iliade) et les errances d'un héros (virum, inspirées de l'Odyssée)."
          },
          {
            type: 'true-false',
            statement: "Énée est le fils du dieu Mars et d'une mortelle, ce qui explique sa force au combat.",
            isTrue: false,
            explanation: "Faux. Énée est le fils de la déesse Vénus (l'Aphrodite grecque) et du mortel Anchise, prince troyen. C'est sa mère divine Vénus qui le protège tout au long de l'épopée. Mars est le dieu de la Guerre, père de Romulus et Rémus, selon la tradition romaine."
          },
          {
            type: 'true-false',
            statement: "Dans l'Énéide, Junon finit par empêcher définitivement la fondation de Rome grâce à ses interventions répétées.",
            isTrue: false,
            explanation: "Faux. Malgré ses nombreuses interventions (tempêtes, guerres, intrigues), Junon ne peut pas s'opposer au fatum (le destin divin). Elle ne peut que retarder la réalisation du destin d'Énée. À la fin de l'épopée, Jupiter lui-même lui demande de cesser de s'opposer aux Troyens, et Junon accepte."
          },
          {
            type: 'true-false',
            statement: "La pietas d'Énée se manifeste notamment par le fait qu'il porte son père Anchise sur ses épaules lors de la fuite de Troie.",
            isTrue: true,
            explanation: "Vrai. La célèbre image d'Énée (Aeneas) fuyant Troie en flammes avec son vieux père Anchise sur ses épaules et tenant la main de son jeune fils Ascagne est devenue le symbole de la pietas romaine : respect filial, soin des anciens, transmission des valeurs familiales. Cette scène a été représentée dans d'innombrables œuvres d'art."
          }
        ]
      }
    ]
  }
];
