import type { Chapter } from '../../types';

export const espagnol4e: Chapter[] = [
  {
    id: 'esp-4e-ch1',
    subjectId: 'espagnol',
    grade: '4e',
    title: "El pretérito indefinido",
    description: "Maîtriser le passé simple espagnol : verbes réguliers et irréguliers les plus fréquents",
    order: 1,
    lessons: [
      {
        id: 'esp-4e-ch1-l1',
        title: "Le pretérito indefinido : verbes réguliers et irréguliers",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce que le pretérito indefinido ?",
            content: "Le pretérito indefinido (prétérit indéfini) est l'un des temps du passé en espagnol. Il s'utilise pour exprimer des actions terminées, ponctuelles et délimitées dans le temps, souvent accompagnées de marqueurs temporels précis.\n\nMarqueurs temporels fréquents :\n- ayer (hier)\n- anteayer (avant-hier)\n- el año pasado (l'année dernière)\n- el lunes pasado (lundi dernier)\n- hace dos días (il y a deux jours)\n- en 2020 (en 2020)\n\nExemple : Ayer fui al cine con mis amigos. → Hier, je suis allé au cinéma avec mes amis."
          },
          {
            type: 'keypoint',
            title: "Conjugaison des verbes réguliers en -AR",
            content: "Pour les verbes réguliers en -AR (hablar, trabajar, escuchar...), on retire la terminaison -AR et on ajoute les terminaisons suivantes :\n\n- yo              → -é          → hablé        (je parlai / j'ai parlé)\n- tú              → -aste       → hablaste     (tu parlas / tu as parlé)\n- él / ella / Ud. → -ó          → habló        (il/elle parla)\n- nosotros        → -amos       → hablamos     (nous parlâmes)\n- vosotros        → -asteis     → hablasteis   (vous parlâtes)\n- ellos / Uds.    → -aron       → hablaron     (ils/elles parlèrent)\n\nAttention : les terminaisons de la 1re et de la 3e personne du singulier portent un accent écrit (é, ó), ce qui les distingue du présent."
          },
          {
            type: 'keypoint',
            title: "Conjugaison des verbes réguliers en -ER et -IR",
            content: "Pour les verbes réguliers en -ER (comer, beber...) et -IR (vivir, salir...), les terminaisons sont communes :\n\n- yo              → -í          → comí         (je mangeai)\n- tú              → -iste       → comiste      (tu mangeas)\n- él / ella / Ud. → -ió         → comió        (il/elle mangea)\n- nosotros        → -imos       → comimos      (nous mangeâmes)\n- vosotros        → -isteis     → comisteis    (vous mangeâtes)\n- ellos / Uds.    → -ieron      → comieron     (ils/elles mangèrent)\n\nExemples avec vivir :\n- Viví dos años en España. → J'ai vécu deux ans en Espagne.\n- ¿Dónde viviste el verano pasado? → Où as-tu vécu l'été dernier ?"
          },
          {
            type: 'definition',
            title: "Les verbes irréguliers fondamentaux : ser et ir",
            content: "Les verbes ser (être) et ir (aller) ont la même conjugaison au pretérito indefinido (c'est le contexte qui permet de les distinguer) :\n\n- yo              → fui\n- tú              → fuiste\n- él / ella / Ud. → fue\n- nosotros        → fuimos\n- vosotros        → fuisteis\n- ellos / Uds.    → fueron\n\nExemples :\n- Ayer fui al mercado. → Hier, je suis allé au marché. (ir)\n- Picasso fue un gran pintor. → Picasso fut un grand peintre. (ser)\n- El año pasado fuimos de vacaciones a México. → L'année dernière, nous sommes allés en vacances au Mexique."
          },
          {
            type: 'keypoint',
            title: "Autres verbes irréguliers fréquents",
            content: "Plusieurs verbes très courants ont un radical irrégulier au pretérito indefinido. Leurs terminaisons sont différentes des terminaisons régulières :\n\nTerminaisons irrégulières communes : -e, -iste, -o, -imos, -isteis, -ieron (ou -eron)\n\n- tener (avoir)  → tuv-  : tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron\n- estar (être)   → estuv- : estuve, estuviste, estuvo, estuvimos, estuvisteis, estuvieron\n- hacer (faire)  → hic- / hiz- : hice, hiciste, hizo, hicimos, hicisteis, hicieron\n- poder (pouvoir)→ pud- : pude, pudiste, pudo, pudimos, pudisteis, pudieron\n- venir (venir)  → vin- : vine, viniste, vino, vinimos, vinisteis, vinieron\n- decir (dire)   → dij- : dije, dijiste, dijo, dijimos, dijisteis, dijeron\n- querer (vouloir)→ quis- : quise, quisiste, quiso, quisimos, quisisteis, quisieron\n\nExemples :\n- Ayer hice los deberes. → Hier, j'ai fait mes devoirs.\n- ¿Pudiste hablar con ella? → As-tu pu lui parler ?\n- Vine a verte porque te quería. → Je suis venu te voir parce que je t'aimais."
          },
          {
            type: 'warning',
            title: "Pretérito indefinido ou pretérito imperfecto ?",
            content: "Ces deux temps du passé peuvent être confondus par les francophones.\n\nPretérito indefinido → action passée, terminée, ponctuelle, délimitée dans le temps.\n  « Ayer comí una pizza. » → Hier, j'ai mangé une pizza. (action terminée)\n\nPretérito imperfecto → description, habitude dans le passé, action en cours.\n  « Cuando era niño, comía pizza todos los viernes. » → Quand j'étais enfant, je mangeais de la pizza tous les vendredis. (habitude)\n\nAstuce : si on peut remplacer par « j'avais l'habitude de » ou si c'est une description → imperfecto. Si c'est une action précise et finie → indefinido."
          },
          {
            type: 'example',
            title: "Texte d'application : le journal d'Ana",
            content: "El sábado pasado, me levanté a las ocho. Desayuné con mi familia y después salí con mis amigos. Fuimos al parque y jugamos al fútbol. Por la tarde, comimos en un restaurante y vimos una película muy divertida. Cuando llegué a casa, estuve cansada pero muy contenta.\n\nTraduction :\nLe samedi dernier, je me suis levée à huit heures. J'ai pris le petit-déjeuner avec ma famille et ensuite je suis sortie avec mes amis. Nous sommes allés au parc et nous avons joué au football. L'après-midi, nous avons mangé au restaurant et nous avons vu un film très amusant. Quand je suis rentrée à la maison, j'étais fatiguée mais très contente."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-4e-ch1-q1',
        title: "Quiz : El pretérito indefinido",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la terminaison du pretérito indefinido pour « yo » avec un verbe régulier en -AR (comme hablar) ?",
            options: ["-aba", "-é", "-ía", "-aste"],
            correctAnswer: 1,
            explanation: "Au pretérito indefinido, la terminaison pour la 1re personne du singulier (yo) des verbes en -AR est -é. Exemple : hablar → hablé (je parlai / j'ai parlé). Attention à l'accent écrit !"
          },
          {
            id: 'q2',
            question: "Comment se conjugue le verbe « ir » (aller) à la 3e personne du pluriel du pretérito indefinido ?",
            options: ["iban", "iran", "fueron", "ieron"],
            correctAnswer: 2,
            explanation: "Le verbe ir est irrégulier au pretérito indefinido. Sa conjugaison à la 3e personne du pluriel (ellos/ellas) est « fueron ». Attention : ser et ir ont la même conjugaison à ce temps."
          },
          {
            id: 'q3',
            question: "Quelle phrase utilise correctement le pretérito indefinido ?",
            options: [
              "Cuando era joven, vivía en Madrid.",
              "Ayer, comiste en casa de tu abuela.",
              "Todos los días iba al colegio en bicicleta.",
              "Mi madre trabajaba mucho de niña."
            ],
            correctAnswer: 1,
            explanation: "« Ayer, comiste en casa de tu abuela » utilise correctement le pretérito indefinido : c'est une action passée, terminée et datée (ayer = hier). Les autres phrases utilisent l'imparfait (imperfecto) pour des habitudes ou descriptions."
          },
          {
            id: 'q4',
            question: "Quelle est la conjugaison correcte du verbe « hacer » (faire) à la 1re personne du singulier du pretérito indefinido ?",
            options: ["hacé", "hicé", "hice", "hací"],
            correctAnswer: 2,
            explanation: "Le verbe hacer est irrégulier. Au pretérito indefinido, yo hice (sans accent). Attention : à la 3e personne du singulier, la graphie change : él hizo (avec z pour conserver le son [s] devant o)."
          },
          {
            id: 'q5',
            question: "Lequel de ces marqueurs temporels est typiquement associé au pretérito indefinido ?",
            options: ["siempre (toujours)", "normalmente (normalement)", "ayer (hier)", "cuando era niño (quand j'étais enfant)"],
            correctAnswer: 2,
            explanation: "« Ayer » (hier) est un marqueur temporel précis qui délimite une action dans le temps, caractéristique du pretérito indefinido. Les autres expressions indiquent des habitudes ou des états passés, qui s'expriment à l'imparfait."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-4e-ch1-e1',
        title: "Complète les phrases : pretérito indefinido",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "Ayer, nosotros {{blank}} (ir) al cine y {{blank}} (ver) una película de ciencia ficción.",
            answer: "fuimos / vimos"
          },
          {
            type: 'fill-blank',
            sentence: "El año pasado, Ana {{blank}} (vivir) seis meses en México.",
            answer: "vivió"
          },
          {
            type: 'fill-blank',
            sentence: "¿Tú {{blank}} (hacer) los deberes anoche?",
            answer: "hiciste"
          },
          {
            type: 'fill-blank',
            sentence: "Mis abuelos {{blank}} (llegar) de España hace tres días.",
            answer: "llegaron"
          }
        ]
      }
    ]
  }
];
