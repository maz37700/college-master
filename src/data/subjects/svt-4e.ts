import type { Chapter } from '../../types';

export const svt4e: Chapter[] = [
  {
    id: 'sv-4e-ch1',
    subjectId: 'svt',
    grade: '4e',
    title: 'La reproduction et la sexualité',
    description: "Comprendre la puberté, la reproduction humaine et les mécanismes biologiques associés",
    order: 1,
    lessons: [
      {
        id: 'sv-4e-ch1-l1',
        title: "La puberté et la reproduction humaine",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'La puberté',
            content: "La puberté est la période de transition entre l'enfance et l'âge adulte au cours de laquelle l'organisme se transforme et devient capable de se reproduire. Elle est déclenchée par des hormones sécrétées par le cerveau et les glandes sexuelles."
          },
          {
            type: 'keypoint',
            title: "Les transformations à la puberté",
            content: "Chez la fille (entre 10 et 14 ans environ) :\n- Développement des seins\n- Élargissement du bassin\n- Apparition des poils pubiens et axillaires\n- Début des règles (ménarche)\n- Sécrétion d'œstrogènes par les ovaires\n\nChez le garçon (entre 11 et 15 ans environ) :\n- Augmentation de la taille des testicules et du pénis\n- Mue de la voix\n- Apparition des poils pubiens, axillaires et faciaux\n- Premières éjaculations\n- Sécrétion de testostérone par les testicules"
          },
          {
            type: 'keypoint',
            title: "Les organes reproducteurs",
            content: "Appareil reproducteur féminin :\n- Ovaires : produisent les ovules (gamètes femelles) et les hormones féminines (œstrogènes, progestérone)\n- Trompes de Fallope : conduisent l'ovule vers l'utérus\n- Utérus : organe creux où se développe l'embryon\n- Vagin : canal reliant l'utérus à l'extérieur\n\nAppareil reproducteur masculin :\n- Testicules : produisent les spermatozoïdes (gamètes mâles) et la testostérone\n- Épididyme : lieu de maturation des spermatozoïdes\n- Canaux déférents : transportent les spermatozoïdes\n- Vésicules séminales et prostate : produisent le liquide séminal"
          },
          {
            type: 'definition',
            title: 'La fécondation',
            content: "La fécondation est l'union d'un spermatozoïde et d'un ovule. Elle se produit dans les trompes de Fallope. La cellule-œuf (zygote) ainsi formée contient 46 chromosomes (23 provenant de chaque gamète)."
          },
          {
            type: 'keypoint',
            title: "Le cycle menstruel",
            content: "Le cycle menstruel dure en moyenne 28 jours chez la femme adulte :\n- Jours 1-5 : règles (élimination de la muqueuse utérine)\n- Jours 6-13 : phase folliculaire (croissance d'un follicule dans l'ovaire)\n- Jour 14 (environ) : ovulation (libération d'un ovule)\n- Jours 15-28 : phase lutéale (l'utérus se prépare à accueillir un embryon)\n\nSi l'ovule n'est pas fécondé, les règles surviennent et un nouveau cycle commence."
          },
          {
            type: 'keypoint',
            title: "La grossesse et le développement de l'embryon",
            content: "Après la fécondation :\n- Le zygote se divise et forme l'embryon.\n- L'embryon s'implante dans la muqueuse utérine (nidation).\n- Le placenta se forme : il assure les échanges de nutriments, d'oxygène et de déchets entre la mère et l'embryon.\n- La grossesse dure environ 9 mois (38-40 semaines).\n- On parle de fœtus à partir de la 8e semaine de grossesse."
          },
          {
            type: 'example',
            title: "Rôle des hormones",
            content: "Les hormones sont des messagers chimiques sécrétés par des glandes :\n- La FSH et la LH (sécrétées par l'hypophyse) contrôlent le cycle menstruel et la production de gamètes.\n- Les œstrogènes (ovaires) féminisent l'organisme et régulent le cycle.\n- La testostérone (testicules) masculinise l'organisme et stimule la production de spermatozoïdes.\n- La progestérone prépare l'utérus à la nidation."
          },
          {
            type: 'warning',
            title: "Points clés à retenir",
            content: "- Gamète femelle = ovule ; gamète mâle = spermatozoïde.\n- La fécondation a lieu dans les trompes de Fallope (et non dans l'utérus).\n- Un ovule n'est viable que 24 h après l'ovulation ; un spermatozoïde peut survivre 2 à 3 jours dans les voies génitales féminines.\n- Le placenta ne mélange pas le sang de la mère et celui de l'embryon."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'sv-4e-ch1-q1',
        title: "Quiz : La reproduction et la sexualité",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Où se produit la fécondation chez la femme ?",
            options: ["Dans l'utérus", "Dans les trompes de Fallope", "Dans les ovaires", "Dans le vagin"],
            correctAnswer: 1,
            explanation: "La fécondation a lieu dans les trompes de Fallope, où l'ovule libéré lors de l'ovulation rencontre un spermatozoïde."
          },
          {
            id: 'q2',
            question: "Quelle hormone est principalement sécrétée par les testicules lors de la puberté ?",
            options: ["La progestérone", "Les œstrogènes", "La testostérone", "La FSH"],
            correctAnswer: 2,
            explanation: "La testostérone est l'hormone masculine sécrétée par les testicules. Elle est responsable des transformations observées chez le garçon à la puberté."
          },
          {
            id: 'q3',
            question: "Combien de chromosomes contient la cellule-œuf (zygote) après la fécondation ?",
            options: ['23', '46', '92', '22'],
            correctAnswer: 1,
            explanation: "Chaque gamète (ovule et spermatozoïde) contient 23 chromosomes. Après la fécondation, le zygote contient 23 + 23 = 46 chromosomes."
          },
          {
            id: 'q4',
            question: "Quel est le rôle du placenta pendant la grossesse ?",
            options: [
              "Produire des gamètes",
              "Assurer les échanges de nutriments et de gaz entre la mère et l'embryon",
              "Déclencher l'ovulation",
              "Stocker les hormones féminines"
            ],
            correctAnswer: 1,
            explanation: "Le placenta est l'organe qui assure les échanges entre la mère et l'embryon : il lui apporte les nutriments et le dioxygène, et élimine ses déchets, sans que les sangs se mélangent."
          },
          {
            id: 'q5',
            question: "Lors du cycle menstruel, à quel moment environ se produit l'ovulation ?",
            options: ["Jour 1", "Jour 7", "Jour 14", "Jour 28"],
            correctAnswer: 2,
            explanation: "Dans un cycle de 28 jours, l'ovulation se produit généralement vers le 14e jour. C'est le moment où un ovule est libéré par l'ovaire."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'sv-4e-ch1-e1',
        title: "Vrai ou Faux : La reproduction humaine",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La fécondation a lieu dans l'utérus.",
            isTrue: false,
            explanation: "La fécondation se produit dans les trompes de Fallope. L'ovule fécondé migre ensuite vers l'utérus pour s'y implanter (nidation)."
          },
          {
            type: 'true-false',
            statement: "Les ovaires produisent les ovules et les œstrogènes.",
            isTrue: true,
            explanation: "Les ovaires ont une double fonction : produire les ovules (gamètes femelles) et sécréter les hormones féminines comme les œstrogènes et la progestérone."
          },
          {
            type: 'true-false',
            statement: "Le placenta mélange le sang de la mère et celui du fœtus.",
            isTrue: false,
            explanation: "Le sang de la mère et celui du fœtus ne se mélangent jamais. Le placenta assure les échanges par diffusion à travers une fine membrane, sans contact direct entre les deux sangs."
          },
          {
            type: 'true-false',
            statement: "La puberté est déclenchée par la sécrétion d'hormones.",
            isTrue: true,
            explanation: "La puberté est initiée par l'hypothalamus et l'hypophyse (dans le cerveau) qui sécrètent des hormones stimulant les glandes sexuelles (testicules et ovaires) à produire leurs propres hormones."
          }
        ]
      }
    ]
  }
];
