import type { Chapter } from '../../types';

export const latin5e: Chapter[] = [
  {
    id: 'lat-5e-ch1',
    subjectId: 'latin',
    grade: '5e',
    title: "Les bases du latin",
    description: "Découvrir l'alphabet latin, la prononciation et la première déclinaison",
    order: 1,
    lessons: [
      {
        id: 'lat-5e-ch1-l1',
        title: "L'alphabet, la prononciation et la 1re déclinaison",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "L'alphabet latin",
            content: "L'alphabet latin est l'ancêtre direct de notre alphabet français. Il comporte 23 lettres (le latin classique ne distinguait pas U/V ni I/J) :\n\nA  B  C  D  E  F  G  H  I  K  L  M  N  O  P  Q  R  S  T  V  X  Y  Z\n\nLettres absentes en latin classique : J, U, W\n\nLe latin utilise également des lettres grecques translittérées pour les mots d'emprunt :\n- Y (upsilon) : dans des mots grecs comme lyra (la lyre)\n- Z (zêta) : dans des mots grecs comme zona (la zone)\n\nNotre écriture moderne vient directement du latin : la majorité des lettres que nous utilisons quotidiennement en français, en anglais et dans de nombreuses langues européennes sont d'origine latine."
          },
          {
            type: 'keypoint',
            title: "La prononciation du latin",
            content: "Le latin se prononce de façon très régulière : chaque lettre correspond à un son précis et toutes les lettres se prononcent.\n\nRègles essentielles de prononciation :\n\n1. Le C se prononce toujours [k], jamais [s] :\n   caesar → [kaïzar], non [sézar]\n   circus → [kirkus]\n\n2. Le G se prononce toujours [g] dur :\n   regina → [réguina], non [réjina]\n\n3. Le V se prononce [w] en latin classique :\n   vita → [wita] (la vie)\n   veni, vidi, vici → [wéni, widi, wiki]\n\n4. Les voyelles ont deux quantités : brève (courte) et longue (longue) :\n   La longueur peut changer le sens du mot :\n   malum (le mal) ≠ mālum (la pomme)\n\n5. L'accent tonique suit des règles précises :\n   - Mot de 2 syllabes : accent sur la 1re syllabe\n   - Mot de 3 syllabes et plus : accent sur l'avant-dernière si elle est longue, sinon sur l'antépénultième\n\n6. La combinaison AE se prononce [aï] ou [é] selon les traditions :\n   puellae → [pou-el-laï] ou [pou-el-lé]"
          },
          {
            type: 'definition',
            title: "La notion de déclinaison",
            content: "En latin, la fonction d'un mot dans la phrase n'est pas indiquée par sa place (comme en français) mais par sa terminaison : c'est la déclinaison.\n\nLe même mot change de terminaison selon son rôle :\n- sujet (nominatif) : puella cantat → La jeune fille chante.\n- complément d'objet (accusatif) : Iulius puellam amat → Jules aime la jeune fille.\n- complément du nom (génitif) : filia puellae → la fille de la jeune fille.\n\nIl existe 5 déclinaisons en latin, regroupant les noms selon leur terminaison au génitif singulier.\n\nLes 5 cas principaux et leurs fonctions :\n- Nominatif : sujet du verbe\n- Vocatif : apostrophe (pour appeler quelqu'un)\n- Accusatif : complément d'objet direct, complément de lieu (direction)\n- Génitif : complément du nom (équivaut à « de » en français)\n- Datif : complément d'attribution (équivaut à « à, pour » en français)\n- Ablatif : divers compléments circonstanciels (lieu, moyen, manière...)"
          },
          {
            type: 'keypoint',
            title: "La 1re déclinaison : tableau complet",
            content: "La 1re déclinaison regroupe des noms dont le génitif singulier se termine en -ae. La grande majorité sont féminins. Le mot-modèle est puella, puellae (la jeune fille).\n\nSingulier :\n- Nominatif : puell-a     (sujet)\n- Vocatif :    puell-a     (apostrophe)\n- Accusatif :  puell-am    (COD)\n- Génitif :    puell-ae    (compl. du nom)\n- Datif :      puell-ae    (compl. d'attribution)\n- Ablatif :    puell-ā     (compl. circ.)\n\nPluriel :\n- Nominatif : puell-ae    (sujet)\n- Vocatif :    puell-ae    (apostrophe)\n- Accusatif :  puell-ās    (COD)\n- Génitif :    puell-ārum  (compl. du nom)\n- Datif :      puell-īs    (compl. d'attribution)\n- Ablatif :    puell-īs    (compl. circ.)\n\nAutres noms de la 1re déclinaison :\n- terra, terrae : la terre\n- aqua, aquae : l'eau\n- via, viae : le chemin, la route\n- silva, silvae : la forêt\n- femina, feminae : la femme\n- lingua, linguae : la langue\n- patria, patriae : la patrie\n- natura, naturae : la nature"
          },
          {
            type: 'example',
            title: "Analyser et traduire des phrases latines",
            content: "Méthode pour traduire une phrase latine :\n1. Repérer les terminaisons des noms pour identifier leur cas (et donc leur fonction)\n2. Repérer le verbe (il s'accorde avec le sujet en personne et en nombre)\n3. Identifier le sujet (nominatif) et construire la phrase en français\n\nExemple 1 : Puella cantat.\n- puella → nominatif singulier → sujet\n- cantat → 3e personne du singulier de cantare (chanter)\n→ Traduction : « La jeune fille chante. »\n\nExemple 2 : Agricola puellam amat.\n- agricola → nominatif singulier → sujet (« le paysan »)\n- puellam → accusatif singulier → COD\n- amat → 3e personne du singulier de amare (aimer)\n→ Traduction : « Le paysan aime la jeune fille. »\n\nExemple 3 : Puellarum linguae pulchrae sunt.\n- puellarum → génitif pluriel → compl. du nom (« des jeunes filles »)\n- linguae → nominatif pluriel → sujet (« les langues »)\n- pulchrae → nominatif pluriel → attribut (« belles »)\n- sunt → 3e pers. pluriel de esse (être)\n→ Traduction : « Les langues des jeunes filles sont belles. »"
          },
          {
            type: 'keypoint',
            title: "Mots latins dans le français d'aujourd'hui",
            content: "Le français est une langue romane : environ 60 % de son vocabulaire vient directement du latin. Reconnaître la racine latine aide à comprendre le sens des mots.\n\nExemples avec des noms de la 1re déclinaison :\n- aqua → aquatique, aquarium, aqueduc\n- terra → terrain, territoire, Méditerranée (« mer au milieu des terres »)\n- lingua → linguistique, bilingue, langue\n- via → viaduc, déviation, trivial (de trivia, « carrefour de 3 routes »)\n- silva → sylvestre, sylviculture\n- natura → naturel, nature, surnaturel\n- patria → patriote, expatrié, rapatrier\n- femina → féminin, féminisme\n\nLe latin est également à l'origine de nombreux mots scientifiques, médicaux et juridiques utilisés en France et dans le monde entier."
          },
          {
            type: 'warning',
            title: "Pièges fréquents pour les débutants",
            content: "Erreurs courantes à éviter :\n\n1. Ne pas confondre -ae (génitif singulier ou nominatif pluriel) avec -a (nominatif singulier) : le contexte et le verbe permettent de trancher.\n\n2. En latin, l'ordre des mots est libre : le sujet n'est pas forcément en début de phrase. Fiez-vous aux cas, pas à la position !\n   « Puellam agricola amat » = « Agricola puellam amat » → même sens.\n\n3. Le datif et l'ablatif pluriel ont la même terminaison (-īs) : le contexte de la phrase indique la fonction.\n\n4. Certains noms masculins appartiennent à la 1re déclinaison :\n   nauta, nautae (le marin), agricola, agricolae (le paysan), poeta, poetae (le poète).\n   Ne pas supposer qu'un nom en -a est forcément féminin !"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'lat-5e-ch1-q1',
        title: "Quiz : Bases du latin et 1re déclinaison",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la terminaison du nominatif singulier de la 1re déclinaison latine ?",
            options: ["-us", "-a", "-um", "-is"],
            correctAnswer: 1,
            explanation: "La 1re déclinaison se caractérise par la terminaison -a au nominatif singulier. Exemple : puella (la jeune fille), terra (la terre), aqua (l'eau)."
          },
          {
            id: 'q2',
            question: "En latin, le cas qui indique la fonction de complément d'objet direct (COD) est :",
            options: ["Le nominatif", "Le génitif", "L'accusatif", "Le datif"],
            correctAnswer: 2,
            explanation: "L'accusatif est le cas du complément d'objet direct en latin. Sa terminaison à la 1re déclinaison est -am au singulier et -ās au pluriel."
          },
          {
            id: 'q3',
            question: "Comment se prononce le mot latin « Caesar » en latin classique ?",
            options: ["[sézar]", "[kaïzar]", "[tsézar]", "[chézar]"],
            correctAnswer: 1,
            explanation: "En latin classique, le C se prononce toujours [k]. Donc Caesar se prononce [kaïzar]. La prononciation [sézar] est une prononciation médiévale française adoptée par la suite."
          },
          {
            id: 'q4',
            question: "Quelle est la terminaison du génitif pluriel à la 1re déclinaison ?",
            options: ["-ae", "-ārum", "-īs", "-ās"],
            correctAnswer: 1,
            explanation: "Le génitif pluriel de la 1re déclinaison se termine en -ārum. Exemple : puellarum (des jeunes filles), terrarum (des terres). C'est une terminaison très reconnaissable."
          },
          {
            id: 'q5',
            question: "Que signifie le mot latin « aqua, aquae » en français ?",
            options: ["L'air", "La terre", "Le feu", "L'eau"],
            correctAnswer: 3,
            explanation: "Aqua, aquae signifie « l'eau ». On le retrouve dans de nombreux mots français comme aquatique, aquarium, aqueduc, ou encore Acqua en italien."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'lat-5e-ch1-e1',
        title: "Vrai ou Faux : L'alphabet et la 1re déclinaison",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "En latin classique, la lettre C se prononce toujours [k], comme dans « casa » qui se dit [kaza].",
            isTrue: true,
            explanation: "Vrai. En latin classique, le C se prononce systématiquement [k], quelle que soit la voyelle qui suit. La prononciation [s] est apparue plus tard, au Moyen Âge."
          },
          {
            type: 'true-false',
            statement: "La terminaison -am à la 1re déclinaison latine indique que le nom est au nominatif singulier (sujet).",
            isTrue: false,
            explanation: "Faux. La terminaison -am correspond à l'accusatif singulier (complément d'objet direct). Le nominatif singulier se termine en -a. Exemple : puella (nominatif) → puellam (accusatif)."
          },
          {
            type: 'true-false',
            statement: "En latin, la place des mots dans la phrase détermine leur fonction (sujet, COD, etc.), comme en français.",
            isTrue: false,
            explanation: "Faux. En latin, c'est la terminaison du mot (son cas) qui indique sa fonction grammaticale, pas sa place dans la phrase. L'ordre des mots est donc beaucoup plus libre qu'en français."
          },
          {
            type: 'true-false',
            statement: "Le mot français « linguistique » est issu du latin lingua, linguae (la langue).",
            isTrue: true,
            explanation: "Vrai. Le français « linguistique » vient directement du latin lingua (la langue). C'est un exemple de l'héritage latin dans le vocabulaire français."
          }
        ]
      }
    ]
  },
  {
    id: 'lat-5e-ch2',
    subjectId: 'latin',
    grade: '5e',
    title: 'La mythologie romaine : les dieux',
    description: 'Découvrir le panthéon romain, les principaux dieux et leurs attributs',
    order: 2,
    lessons: [
      {
        id: 'lat-5e-ch2-l1',
        title: 'Les dieux romains et le panthéon de Rome',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'La religion romaine : un polythéisme',
            content: "Les Romains pratiquaient une religion polythéiste : ils croyaient en de nombreux dieux (dii, deorum en latin) qui gouvernaient tous les aspects de la nature et de la vie humaine.\n\nLe panthéon romain (du grec pan = tous + theos = dieu) désigne l\'ensemble des dieux romains. Il s\'est largement inspiré du panthéon grec, adopté et adapté lors des conquêtes romaines en Grèce et en Méditerranée orientale (à partir du IIIe siècle av. J.-C.).\n\nLes principaux dieux romains habitent sur le mont Olympe et forment les Dii Consentes (les douze grands dieux olympiens). Chaque dieu possède :\n- Un domaine de compétence (la mer, la guerre, l\'amour…)\n- Des attributs symboliques (objets qui l\'identifient)\n- Un équivalent grec (les Romains ont assimilé leurs dieux aux dieux grecs)\n- Des temples et des fêtes qui lui sont dédiés à Rome"
          },
          {
            type: 'keypoint',
            title: 'Jupiter et Junon : le couple royal',
            content: "JUPITER (grec : Zeus)\n- Dieu suprême, roi des dieux et des hommes\n- Dieu du ciel, de la foudre et de la justice\n- Attributs : le foudre (fulmen), l\'aigle, le sceptre\n- Temple principal : le Capitole à Rome\n- Formule d\'invocation : « Par Jupiter ! » (Par Iovis !)\n- Planète associée : Jupiter\n\nJUNON (grec : Héra)\n- Épouse de Jupiter, reine des dieux\n- Déesse du mariage, de la maternité et des femmes\n- Attributs : le paon, la couronne\n- Protectrice de Rome (Junon Regina)\n- Mois de juin (Iunius) tire son nom d\'elle\n\nMINERVE (grec : Athéna)\n- Déesse de la sagesse, des arts, des métiers et de la guerre défensive\n- Avec Jupiter et Junon : la Triade Capitoline (les trois divinités les plus vénérées de Rome)\n- Attributs : le casque, la chouette, la lance, l\'égide (bouclier)\n- Fêtes : les Quinquatries (19-23 mars)"
          },
          {
            type: 'keypoint',
            title: 'Les autres grands dieux olympiens',
            content: "MARS (grec : Arès)\n- Dieu de la guerre\n- Père de Romulus, fondateur légendaire de Rome → dieu très vénéré\n- Attributs : lance, bouclier, casque, loup, pic-vert\n- Mois de mars (Martius) lui est consacré : début de la saison militaire\n- Planète Mars porte son nom\n\nVÉNUS (grec : Aphrodite)\n- Déesse de l\'amour, de la beauté et de la fécondité\n- Mère d\'Énée, ancêtre des Romains selon la légende\n- Attributs : la rose, la colombe, la ceinture magique\n- Planète Vénus\n\nMERCURE (grec : Hermès)\n- Messager des dieux, dieu du commerce, des voyageurs et des voleurs\n- Guide des âmes vers les Enfers (psychopompe)\n- Attributs : le caducée (bâton ailé entouré de serpents), les sandales ailées (talaires), le chapeau ailé (pétase)\n- Planète Mercure\n\nNEPTUNE (grec : Poséidon)\n- Dieu de la mer et des tremblements de terre\n- Frère de Jupiter\n- Attribut : le trident\n- Planète Neptune"
          },
          {
            type: 'keypoint',
            title: 'Apollon, Diane et les autres divinités',
            content: "APOLLON (même nom en grec)\n- Dieu du soleil, de la musique, de la poésie, des arts et de la médecine\n- Dieu des oracles : son oracle de Delphes était consulté par tous\n- Attributs : la lyre, l\'arc d\'argent, le laurier, le corbeau\n\nDIANE (grec : Artémis)\n- Déesse de la chasse, de la lune et de la nature sauvage\n- Sœur jumelle d\'Apollon\n- Attributs : l\'arc, le croissant de lune, la biche\n\nVULCAIN (grec : Héphaistos)\n- Dieu du feu et de la forge, artisan des dieux\n- Fabrique les armures et les armes des dieux (dont la foudre de Jupiter)\n- Attributs : le marteau, l\'enclume, les tenailles\n- Origine de notre mot « volcan »\n\nCÉRÈS (grec : Déméter)\n- Déesse des moissons, de l\'agriculture et de la fertilité\n- Origine des mots « céréale », « cérémonie »\n- Attributs : les épis de blé, la faucille\n\nBACCHUS (grec : Dionysos)\n- Dieu de la vigne, du vin et des fêtes\n- Attributs : la grappe de raisin, le thyrse (bâton orné de lierre)"
          },
          {
            type: 'definition',
            title: 'Les dieux romains dans notre quotidien',
            content: "Les dieux romains ont laissé une empreinte considérable dans notre vie quotidienne :\n\nLes jours de la semaine (en français, via le latin) :\n- Lundi : dies Lunae → jour de la Lune (Luna)\n- Mardi : dies Martis → jour de Mars\n- Mercredi : dies Mercurii → jour de Mercure\n- Jeudi : dies Iovis → jour de Jupiter\n- Vendredi : dies Veneris → jour de Vénus\n- Samedi : dies Saturni → jour de Saturne\n- Dimanche : dies Solis → jour du Soleil, puis dies Dominica (christianisme)\n\nLes planètes du système solaire portent presque toutes des noms de dieux romains : Jupiter, Mars, Vénus, Mercure, Saturne, Neptune, Uranus (Ouranos grec).\n\nDe nombreux mots français viennent directement des noms de dieux :\n- Mars → martial, mars (mois), marteau (via Martius)\n- Cérès → céréale\n- Vulcain → volcan, vulcaniser\n- Flore → fleur, floraison\n- Diane → prénom Diane, Diana\n- Jupiter → jovial (de Iovis)"
          },
          {
            type: 'warning',
            title: 'Correspondances entre dieux grecs et romains',
            content: "Les Romains ont adopté les dieux grecs en leur donnant des noms latins. Il est important de connaître ces correspondances :\n\n| Dieu romain | Dieu grec | Domaine |\n|---|---|---|\n| Jupiter | Zeus | Roi des dieux, foudre |\n| Junon | Héra | Mariage, femmes |\n| Minerve | Athéna | Sagesse, arts |\n| Mars | Arès | Guerre |\n| Vénus | Aphrodite | Amour, beauté |\n| Mercure | Hermès | Commerce, messager |\n| Neptune | Poséidon | Mer |\n| Apollon | Apollon | Soleil, arts, musique |\n| Diane | Artémis | Chasse, lune |\n| Vulcain | Héphaistos | Feu, forge |\n| Cérès | Déméter | Agriculture |\n| Bacchus | Dionysos | Vin, fêtes |\n\nAttention : bien que similaires, les dieux romains ne sont pas exactement identiques aux dieux grecs : ils ont leurs propres légendes, rituels et temples spécifiquement romains."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'lat-5e-ch2-q1',
        title: 'Quiz : La mythologie romaine et les dieux',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel dieu romain est le roi des dieux, maître de la foudre ?",
            options: ['Mars', 'Mercure', 'Jupiter', 'Neptune'],
            correctAnswer: 2,
            explanation: "Jupiter (grec : Zeus) est le roi des dieux romains, dieu du ciel et de la foudre. Son équivalent grec est Zeus. Il est représenté avec un foudre (fulmen) et un aigle."
          },
          {
            id: 'q2',
            question: "Quel jour de la semaine tire son nom du dieu Mars ?",
            options: ['Lundi', 'Mercredi', 'Jeudi', 'Mardi'],
            correctAnswer: 3,
            explanation: "Mardi vient du latin dies Martis (jour de Mars). De même, mercredi vient de dies Mercurii (Mercure), jeudi de dies Iovis (Jupiter), vendredi de dies Veneris (Vénus)."
          },
          {
            id: 'q3',
            question: "Quel est l\'équivalent grec de la déesse romaine Vénus ?",
            options: ['Héra', 'Artémis', 'Aphrodite', 'Athéna'],
            correctAnswer: 2,
            explanation: "Vénus est l\'équivalent romain d\'Aphrodite, déesse grecque de l\'amour et de la beauté. Les Romains ont adopté les dieux grecs en leur donnant des noms latins."
          },
          {
            id: 'q4',
            question: "Quel dieu romain est reconnaissable à son caducée (bâton ailé entouré de serpents) et ses sandales ailées ?",
            options: ['Apollon', 'Mercure', 'Vulcain', 'Mars'],
            correctAnswer: 1,
            explanation: "Mercure (grec : Hermès) est le messager des dieux, reconnaissable à son caducée, ses sandales ailées (talaires) et son chapeau ailé (pétase). Il est aussi dieu du commerce et des voyageurs."
          },
          {
            id: 'q5',
            question: "De quel nom de dieu romain vient le mot français « volcan » ?",
            options: ['Mars', 'Neptune', 'Apollon', 'Vulcain'],
            correctAnswer: 3,
            explanation: "Le mot « volcan » vient de Vulcain (latin : Volcanus), dieu du feu et de la forge. On imaginait que les volcans étaient la forge de Vulcain, qui y fabriquait les armes des dieux."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'lat-5e-ch2-e1',
        title: 'Vrai ou Faux : Les dieux romains',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La religion romaine était monothéiste : les Romains ne croyaient qu\'en un seul dieu.",
            isTrue: false,
            explanation: "Faux. La religion romaine était polythéiste : les Romains croyaient en de nombreux dieux (Jupiter, Junon, Mars, Vénus, etc.). Le monothéisme (un seul dieu) caractérise des religions comme le christianisme, le judaïsme ou l\'islam."
          },
          {
            type: 'true-false',
            statement: "Junon, Minerve et Jupiter forment la Triade Capitoline, les trois divinités les plus importantes de Rome.",
            isTrue: true,
            explanation: "Vrai. La Triade Capitoline (Jupiter, Junon, Minerve) était vénérée dans le grand temple du Capitole à Rome. C\'était les trois dieux protecteurs de la cité."
          },
          {
            type: 'true-false',
            statement: "Le mois de mars doit son nom au dieu romain Mars, dieu de la guerre.",
            isTrue: true,
            explanation: "Vrai. Le mois de mars (Martius en latin) est dédié à Mars, dieu de la guerre. C\'était le premier mois du calendrier romain originel et le début de la saison des campagnes militaires."
          },
          {
            type: 'true-false',
            statement: "Les dieux grecs et les dieux romains sont strictement identiques, avec exactement les mêmes histoires et attributs.",
            isTrue: false,
            explanation: "Faux. Bien que les Romains aient adopté les dieux grecs et établi des correspondances (Zeus = Jupiter, Aphrodite = Vénus…), les dieux romains ont leurs propres légendes, rituels et caractéristiques proprement romains."
          }
        ]
      }
    ]
  },
  {
    id: 'lat-5e-ch3',
    subjectId: 'latin',
    grade: '5e',
    title: 'La vie quotidienne à Rome',
    description: 'Découvrir comment vivaient les Romains : habitat, nourriture, éducation et loisirs',
    order: 3,
    lessons: [
      {
        id: 'lat-5e-ch3-l1',
        title: 'La vie des Romains au quotidien',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'L\'habitat romain : domus et insula',
            content: "À Rome, le logement variait considérablement selon la richesse et le statut social :\n\nLa DOMUS (maison individuelle des riches) :\n- Maison de plain-pied organisée autour de l\'atrium (cour intérieure à ciel ouvert)\n- L\'atrium recueille l\'eau de pluie dans un bassin central : l\'impluvium\n- Autour de l\'atrium : le tablinum (bureau du père de famille), les cubicula (chambres), le triclinium (salle à manger)\n- À l\'arrière : le peristyle (jardin intérieur entouré de colonnes)\n- Décoration élaborée : mosaïques au sol, fresques sur les murs, statues de divinités\n\nL\'INSULA (immeuble collectif des pauvres) :\n- Immeubles pouvant atteindre 5 à 7 étages\n- Les étages supérieurs étaient moins chers et plus dangereux (risque d\'effondrement, d\'incendie)\n- Pas d\'eau courante ni de toilettes dans les appartements\n- Les locataires utilisaient les latrines publiques et les fontaines de la rue\n- Rome comptait environ 46 000 insulae pour seulement 1 800 domus au IVe siècle ap. J.-C."
          },
          {
            type: 'keypoint',
            title: 'La journée d\'un Romain : horaires et rythme de vie',
            content: "La journée romaine était organisée différemment de la nôtre :\n\nLes Romains se levaient à l\'aurore (prima lux) et se couchaient peu après le coucher du soleil.\n\nOrganisation de la journée :\n- Prima hora (1re heure, ~6h) : lever, ablutions (toilette), petit-déjeuner léger (ientaculum) : pain, olive, fromage\n- Deuxième à sixième heure (~7h-12h) : travail, affaires, école pour les enfants, activités au forum\n- Septième heure (~13h) : pause méridienne (sieste en été)\n- Huitième à dixième heure : bains publics (thermae ou balnea)\n- Dixième à onzième heure (~16h-17h) : le repas principal (cena) qui pouvait durer plusieurs heures\n- Nuit : repos\n\nLes heures romaines n\'étaient pas d\'égale durée : elles dépendaient de la durée du jour (plus longues en été, plus courtes en hiver). Une « heure romaine » d\'été durait environ 75 minutes modernes."
          },
          {
            type: 'keypoint',
            title: 'L\'alimentation des Romains',
            content: "La nourriture romaine variait selon les classes sociales :\n\nAliments de base du peuple (plebs) :\n- Le pain (panis) : aliment fondamental, souvent distribué gratuitement par l\'État (annone)\n- Les légumes : lentilles (lentes), fèves (fabae), poireaux, choux, oignons\n- La bouillie de céréales (puls) : ancêtre de la polenta\n- L\'huile d\'olive (oleum) : indispensable pour cuisiner et s\'éclairer\n- Le garum : sauce fermentée de poissons, utilisée comme condiment (équivalent de notre sel)\n\nMenus des banquets des riches :\n- Entrées (gustatio) : huîtres, œufs, anchois\n- Plat principal (prima/secunda mensa) : viande rôtie, sanglier, paon, loir (animal réputé délicat !), poissons\n- Dessert (mensa secunda) : fruits frais et secs, gâteaux au miel\n- Boisson : le vin (vinum) toujours coupé d\'eau (boire du vin pur était considéré comme barbare)\n\nLe triclinium (salle à manger des riches) :\n- Les convives mangeaient allongés sur des lits (lecti) autour d\'une table basse\n- Le nombre de lits donnait le nom à la pièce : tri-clinium = trois lits"
          },
          {
            type: 'keypoint',
            title: 'L\'éducation à Rome',
            content: "L\'éducation romaine se déroulait en trois étapes :\n\n1. Le ludus (école primaire, de 7 à 11 ans environ) :\n- Le magister (maître d\'école) enseignait aux filles et aux garçons\n- Matières : lecture (legere), écriture (scribere), calcul (numerare)\n- Les élèves écrivaient sur des tablettes de cire avec un stylet (stilus)\n- L\'école avait souvent lieu dans la rue, à l\'ombre d\'un portique\n\n2. L\'enseignement du grammaticus (de 12 à 15 ans) :\n- Réservé aux garçons des familles aisées\n- Étude approfondie du latin et du grec\n- Lecture et commentaire des grands auteurs : Virgile, Homère, Cicéron\n\n3. La rhétorique (de 15 à 17 ans) :\n- Art de la parole et de la persuasion, indispensable pour la carrière politique\n- Enseigné par le rhetor\n- Exercices d\'éloquence, de plaidoiries, de discours\n\nLes filles des familles riches recevaient souvent leur éducation à la maison, auprès d\'un précepteur. On leur enseignait la lecture, l\'écriture, la musique (lyre, cithare) et les travaux de tissage."
          },
          {
            type: 'keypoint',
            title: 'Les loisirs et les spectacles',
            content: "Les Romains disposaient de nombreux divertissements, souvent offerts gratuitement par les magistrats ou l\'empereur (politique du « pain et des jeux » : panem et circenses) :\n\nLes jeux du cirque (Circus Maximus) :\n- Courses de chars (quadrigae) : 4 chevaux, 7 équipes de couleurs différentes\n- Pouvait accueillir jusqu\'à 250 000 spectateurs !\n- Les aurigues (cochers) étaient les stars de l\'Antiquité\n\nL\'amphithéâtre (Colisée = Colosseum) :\n- Combats de gladiateurs (munera gladiatorum)\n- Chasses aux fauves (venationes) avec des lions, ours, éléphants\n- Le gladiateur vaincu pouvait être gracié si la foule levait le pouce (pollice verso)\n- Le Colisée de Rome pouvait contenir 50 000 à 70 000 spectateurs\n\nLes thermes (bains publics) :\n- Lieu de rencontre social, pas seulement pour se laver\n- Succession de salles : frigidarium (froid), tepidarium (tiède), caldarium (chaud)\n- Les Romains y faisaient du sport, discutaient, lisaient, mangeaient\n- Entrée quasi gratuite pour le peuple\n\nLe théâtre :\n- Pièces de théâtre (comédies et tragédies)\n- Pantomimes et farces très populaires"
          },
          {
            type: 'example',
            title: 'Vocabulaire latin de la vie quotidienne',
            content: "Quelques mots latins liés à la vie quotidienne et leurs héritiers français :\n\n- aqua, aquae (l\'eau) → aqueduc, aquatique\n- via, viae (la route) → voie, viaduc, déviation\n- domus, domus (la maison) → domestique, domicile, dôme\n- panis, panis (le pain) → panification, panier, compagnon (cum + panis = celui avec qui on partage le pain)\n- vinum, vini (le vin) → vin, vinaigre, vigne, viticulture\n- schola, scholae (l\'école, le loisir savant) → école, scolaire\n- magister, magistri (le maître) → magistrat, maître, maestro\n- ludus, ludi (le jeu, l\'école) → ludique, prélude\n- circus, circi (le cirque, la piste) → cirque, circuit, circulaire\n- gladius, gladii (l\'épée) → gladiateur, glaïeul (la fleur en forme d\'épée)\n- thermae, thermarum (les bains chauds) → thermal, thermos, thermomètre"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'lat-5e-ch3-q1',
        title: 'Quiz : La vie quotidienne à Rome',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Comment s\'appelait la grande maison individuelle des Romains riches ?",
            options: ['L\'insula', 'Le forum', 'La domus', 'Le triclinium'],
            correctAnswer: 2,
            explanation: "La domus était la maison individuelle des Romains fortunés, organisée autour d\'un atrium central. L\'insula, au contraire, était l\'immeuble collectif où vivait le peuple, pouvant atteindre plusieurs étages."
          },
          {
            id: 'q2',
            question: "Qu\'est-ce que le « garum » dans la cuisine romaine ?",
            options: [
              'Un pain spécial cuit au four',
              'Une sauce fermentée de poissons utilisée comme condiment',
              'Un vin doux servi au dessert',
              'Une bouillie de céréales consommée au petit-déjeuner'
            ],
            correctAnswer: 1,
            explanation: "Le garum était une sauce liquide obtenue par fermentation de poissons (intestins, sang…) dans du sel. Très appréciée des Romains, elle servait de condiment universel, à peu près comme nous utilisons le sel ou la sauce soja."
          },
          {
            id: 'q3',
            question: "Quel instrument les élèves romains utilisaient-ils pour écrire sur leurs tablettes ?",
            options: ['La plume d\'oie', 'Le stylet (stilus)', 'Le pinceau', 'Le calame (roseau taillé)'],
            correctAnswer: 1,
            explanation: "Les élèves romains écrivaient sur des tablettes de cire avec un stylet (stilus en latin), une tige de métal pointue. Le mot « style » vient de ce même stilus. Le calame (roseau) s\'utilisait sur papyrus."
          },
          {
            id: 'q4',
            question: "La formule latine « panem et circenses » (pain et jeux) désigne la politique romaine consistant à :",
            options: [
              'Construire des boulangeries et des cirques dans tout l\'Empire',
              'Distribuer de la nourriture et offrir des spectacles au peuple pour le maintenir content',
              'Interdire les spectacles violents et distribuer du pain aux gladiateurs',
              'Taxer les spectacles pour financer l\'alimentation des pauvres'
            ],
            correctAnswer: 1,
            explanation: "« Panem et circenses » (pain et jeux du cirque) désigne la politique consistant à offrir de la nourriture et des divertissements gratuits au peuple pour assurer la paix sociale et la popularité du dirigeant. Cette expression satirique est attribuée au poète Juvénal."
          },
          {
            id: 'q5',
            question: "Quel mot français vient du latin « domus » (maison) ?",
            options: ['Dommage', 'Domestique', 'Domino', 'Dôme'],
            correctAnswer: 1,
            explanation: "« Domestique » vient directement du latin domesticus, dérivé de domus (la maison) : désigne ce qui appartient à la maison, à la vie privée. On peut aussi citer domicile (lieu de résidence), dome (voûte en forme de toit)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'lat-5e-ch3-e1',
        title: 'Vrai ou Faux : La vie quotidienne à Rome',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "L\'insula était la maison de campagne des riches citoyens romains.",
            isTrue: false,
            explanation: "Faux. L\'insula était l\'immeuble collectif urbain où vivait le peuple de Rome, dans des appartements souvent exigus et sans eau courante. La maison des riches était la domus. La maison de campagne des riches s\'appelait la villa."
          },
          {
            type: 'true-false',
            statement: "À Rome, les Romains buvaient généralement leur vin pur, sans le mélanger à de l\'eau.",
            isTrue: false,
            explanation: "Faux. Boire du vin pur (merum) était considéré comme barbare chez les Romains. On mélangeait toujours le vin à de l\'eau (environ un tiers de vin pour deux tiers d\'eau). Le vin était également parfois chauffé et parfumé d\'épices."
          },
          {
            type: 'true-false',
            statement: "Les thermes romains étaient uniquement des lieux pour se laver, sans autre fonction sociale.",
            isTrue: false,
            explanation: "Faux. Les thermes étaient de véritables centres de vie sociale : on y faisait du sport, on y discutait affaires et politique, on y lisait, on y mangeait. C\'était le lieu de rencontre principal des Romains de toutes classes sociales."
          },
          {
            type: 'true-false',
            statement: "Le mot français « compagnon » vient du latin cum (avec) et panis (pain), désignant celui avec qui on partage le pain.",
            isTrue: true,
            explanation: "Vrai. « Compagnon » vient du latin cum (avec) + panis (pain) : celui avec qui on partage le pain. C\'est un bel exemple de l\'héritage latin dans le vocabulaire français quotidien. On retrouve la même étymologie dans « copain » (co + pain)."
          },
          {
            type: 'true-false',
            statement: "À Rome, seuls les garçons avaient accès à l\'éducation ; les filles ne pouvaient pas apprendre à lire ni à écrire.",
            isTrue: false,
            explanation: "Faux. Au ludus (école primaire), les filles et les garçons étaient scolarisés ensemble. Les filles des familles riches recevaient également une éducation approfondie à la maison (lecture, écriture, musique, gestion du foyer). Certaines femmes romaines étaient très cultivées et influentes."
          }
        ]
      }
    ]
  }
];
