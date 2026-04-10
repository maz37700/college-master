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
  }
];
