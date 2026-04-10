import type { Chapter } from '../../types';

export const espagnol3e: Chapter[] = [
  {
    id: 'esp-3e-ch1',
    subjectId: 'espagnol',
    grade: '3e',
    title: "El subjuntivo presente",
    description: "Comprendre la formation et les principaux emplois du subjonctif présent en espagnol",
    order: 1,
    lessons: [
      {
        id: 'esp-3e-ch1-l1',
        title: "Le subjonctif présent : formation et emplois",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce que le subjonctif présent (subjuntivo presente) ?",
            content: "Le subjonctif présent (subjuntivo presente) est un mode verbal exprimant non pas un fait réel et objectif, mais une subjectivité : un souhait, un doute, une émotion, une nécessité ou une hypothèse.\n\nContrairement à l'indicatif qui présente les faits comme réels, le subjonctif présente les choses du point de vue du locuteur : ce qu'il désire, craint, doute ou juge nécessaire.\n\nComparaison :\n- Indicatif (fait réel) : Sé que Juan viene. → Je sais que Juan vient. (certitude)\n- Subjonctif (souhait/doute) : Quiero que Juan venga. → Je veux que Juan vienne. (désir)\n\nLe subjonctif est beaucoup plus fréquent en espagnol qu'en français. Il apparaît presque toujours dans une proposition subordonnée introduite par « que »."
          },
          {
            type: 'keypoint',
            title: "Formation du subjonctif présent : verbes réguliers",
            content: "La formation du subjonctif présent repose sur un principe simple : on part de la 1re personne du singulier du présent de l'indicatif, on retire le -o final, et on ajoute les terminaisons du subjonctif.\n\nRègle : radical de « yo » au présent indicatif + terminaisons du subjonctif\n\nTerminaisons pour les verbes en -AR :\n- (yo) habl-e\n- (tú) habl-es\n- (él/ella/Ud.) habl-e\n- (nosotros) habl-emos\n- (vosotros) habl-éis\n- (ellos/Uds.) habl-en\n\nTerminaisons pour les verbes en -ER et -IR :\n- (yo) com-a\n- (tú) com-as\n- (él/ella/Ud.) com-a\n- (nosotros) com-amos\n- (vosotros) com-áis\n- (ellos/Uds.) com-an\n\nAstuce mémorisation : les verbes en -AR prennent les terminaisons en -E, et les verbes en -ER/-IR prennent les terminaisons en -A. C'est le phénomène d'inversion des voyelles thématiques."
          },
          {
            type: 'keypoint',
            title: "Subjonctif des verbes à diphtongue et à alternance vocalique",
            content: "Les verbes à alternance vocalique au présent de l'indicatif conservent cette alternance au subjonctif, selon le même schéma.\n\nVerbes à diphtongue (e→ie, o→ue) — changement aux mêmes personnes qu'à l'indicatif (toutes sauf nosotros et vosotros) :\n\nquerer (vouloir) : quiera, quieras, quiera, queramos, queráis, quieran\npoder (pouvoir) : pueda, puedas, pueda, podamos, podáis, puedan\nvolver (revenir) : vuelva, vuelvas, vuelva, volvamos, volváis, vuelvan\n\nVerbes à alternance e→i (verbes en -IR uniquement) — changement à TOUTES les personnes :\n\npedir (demander) : pida, pidas, pida, pidamos, pidáis, pidan\nsentir (sentir/regretter) : sienta, sientas, sienta, sintamos, sintáis, sientan\ndormir (dormir) : duerma, duermas, duerma, durmamos, durmáis, duerman"
          },
          {
            type: 'definition',
            title: "Les subjonctifs irréguliers à mémoriser absolument",
            content: "Six verbes fondamentaux ont un subjonctif entièrement irrégulier :\n\n- ser (être) : sea, seas, sea, seamos, seáis, sean\n- estar (être/se trouver) : esté, estés, esté, estemos, estéis, estén\n- haber (avoir — auxiliaire) : haya, hayas, haya, hayamos, hayáis, hayan\n- ir (aller) : vaya, vayas, vaya, vayamos, vayáis, vayan\n- saber (savoir) : sepa, sepas, sepa, sepamos, sepáis, sepan\n- dar (donner) : dé, des, dé, demos, deis, den\n\nAttention à ne pas confondre :\n- sea (subjonctif de ser) ≠ esté (subjonctif de estar)\n- vaya (subjonctif de ir) ≠ vaya au sens de « allez ! » (exclamatif)\n\nCes verbes sont très fréquents : il est indispensable de les mémoriser."
          },
          {
            type: 'keypoint',
            title: "Les principaux emplois du subjonctif",
            content: "Le subjonctif présent s'emploie dans plusieurs contextes. Les plus courants en 3e :\n\n1. Après les verbes de volonté, de souhait, de demande (querer que, desear que, pedir que, esperar que, necesitar que) :\n« Quiero que vengas a mi fiesta. » → Je veux que tu viennes à ma fête.\n« Te pido que seas honesto. » → Je te demande d'être honnête.\n\n2. Après les verbes d'émotion (alegrarse de que, tener miedo de que, sentir que, sorprender que) :\n« Me alegra que estés bien. » → Je suis content(e) que tu ailles bien.\n« Es una lástima que no puedas venir. » → C'est dommage que tu ne puisses pas venir.\n\n3. Après les expressions de doute ou de possibilité (dudar que, no creer que, quizás, tal vez, es posible que) :\n« No creo que tenga razón. » → Je ne crois pas qu'il ait raison.\n« Quizás llueva mañana. » → Peut-être qu'il pleuvra demain.\n\n4. Après les expressions d'obligation ou de nécessité impersonnelles (es necesario que, es importante que, hace falta que) :\n« Es necesario que estudies para el examen. » → Il est nécessaire que tu étudies pour l'examen.\n\n5. Pour exprimer un souhait (introduit par « ojalá ») :\n« ¡Ojalá apruebe el Brevet! » → Pourvu que je réussisse le Brevet !"
          },
          {
            type: 'warning',
            title: "Quand NE PAS utiliser le subjonctif",
            content: "Le subjonctif n'est pas utilisé dans tous les cas où le français emploie le subjonctif.\n\nRègle principale : le subjonctif n'apparaît QUE si les deux propositions ont des sujets différents.\n\n- Deux sujets différents → subjonctif : « Quiero que tú estudies. » (Je veux que TU étudies.)\n- Même sujet → infinitif : « Quiero estudiar. » (Je veux étudier. = moi)\n\nApres les verbes de certitude à la forme affirmative, on utilise l'indicatif :\n- « Creo que viene. » (forme affirmative) → indicatif (certitude relative)\n- « No creo que venga. » (forme négative) → subjonctif (doute)\n\nPièges fréquents pour les francophones :\n- « Je suis sûr(e) que... » → Estoy seguro/a de que + indicatif (PAS subjonctif)\n- « Je sais que... » → Sé que + indicatif (PAS subjonctif)\n- « Il est évident que... » → Es evidente que + indicatif (PAS subjonctif)"
          },
          {
            type: 'example',
            title: "Mise en pratique : El futuro de Carmen",
            content: "Contexte : Carmen parle de ses projets et de ses souhaits pour son avenir.\n\n— Quiero que mis padres sepan que trabajo duro. (Je veux que mes parents sachent que je travaille dur.)\n— Espero que sea posible ir a la universidad. (J'espère qu'il sera possible d'aller à l'université.)\n— Mis profesores me piden que estudie más matemáticas. (Mes professeurs me demandent d'étudier davantage les maths.)\n— Es importante que todos tengamos las mismas oportunidades. (Il est important que nous ayons tous les mêmes opportunités.)\n— ¡Ojalá encuentre un trabajo que me guste! (Pourvu que je trouve un travail qui me plaise !)\n\nAnalyse : dans chaque phrase, le subjonctif est déclenché par un verbe principal exprimant un désir (quiero, espero), une demande (piden), une nécessité (es importante) ou un souhait fort (ojalá)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-3e-ch1-q1',
        title: "Quiz : El subjuntivo presente",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la terminaison du subjonctif présent pour « tú » avec un verbe régulier en -AR (comme hablar) ?",
            options: ["-as", "-es", "-ás", "-és"],
            correctAnswer: 1,
            explanation: "Au subjonctif présent, les verbes réguliers en -AR prennent les terminaisons en -E. Pour la 2e personne du singulier (tú), la terminaison est -es. Exemple : hablar → que tú hables. Les terminaisons en -E pour les -AR sont l'inverse des terminaisons de l'indicatif (inversion des voyelles thématiques)."
          },
          {
            id: 'q2',
            question: "Quelle phrase utilise correctement le subjonctif présent ?",
            options: [
              "Creo que tiene razón.",
              "Sé que ella viene mañana.",
              "Quiero que mis amigos vengan a la fiesta.",
              "Es evidente que hay un problema."
            ],
            correctAnswer: 2,
            explanation: "« Quiero que mis amigos vengan » est correct : le verbe querer (vouloir) exprime un désir, ce qui déclenche le subjonctif (vengan). Les autres phrases utilisent des verbes de certitude (creer affirmatif, saber, ser evidente) qui sont suivis de l'indicatif."
          },
          {
            id: 'q3',
            question: "Quelle est la forme correcte du subjonctif présent du verbe « ser » (être) pour « nosotros » ?",
            options: ["somos", "seamos", "estemos", "éramos"],
            correctAnswer: 1,
            explanation: "Le subjonctif présent de ser est entièrement irrégulier : sea, seas, sea, seamos, seáis, sean. Pour nosotros, la forme est seamos. Ne pas confondre avec estemos, qui est le subjonctif de estar (autre verbe signifiant « être »)."
          },
          {
            id: 'q4',
            question: "Dans quelle situation utilise-t-on l'infinitif plutôt que le subjonctif en espagnol ?",
            options: [
              "Quand on exprime un doute.",
              "Quand les deux propositions ont le même sujet.",
              "Quand le verbe principal est un verbe de volonté.",
              "Quand la phrase est à la forme négative."
            ],
            correctAnswer: 1,
            explanation: "En espagnol, si les deux propositions partagent le même sujet, on utilise l'infinitif et non le subjonctif. Exemple : « Quiero estudiar » (je veux étudier — même sujet) vs « Quiero que tú estudies » (je veux que tu étudies — sujets différents → subjonctif)."
          },
          {
            id: 'q5',
            question: "Laquelle de ces expressions déclenche systématiquement le subjonctif ?",
            options: [
              "Creo que...",
              "Es evidente que...",
              "Sé que...",
              "Es posible que..."
            ],
            correctAnswer: 3,
            explanation: "« Es posible que » (il est possible que) exprime une possibilité et déclenche le subjonctif : « Es posible que llueva mañana. » Les expressions de certitude comme « creo que » (affirmatif), « es evidente que » et « sé que » sont suivies de l'indicatif."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-3e-ch1-e1',
        title: "Complète avec le subjonctif présent",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "Quiero que tú {{blank}} (venir) a mi cumpleaños este sábado.",
            answer: "vengas"
          },
          {
            type: 'fill-blank',
            sentence: "Es necesario que todos {{blank}} (estudiar) para el examen del Brevet.",
            answer: "estudien"
          },
          {
            type: 'fill-blank',
            sentence: "Me alegra mucho que vosotros {{blank}} (ser) mis amigos.",
            answer: "seáis"
          },
          {
            type: 'fill-blank',
            sentence: "¡Ojalá nosotros {{blank}} (tener) más tiempo libre este verano!",
            answer: "tengamos"
          }
        ]
      }
    ]
  },
  {
    id: 'esp-3e-ch2',
    subjectId: 'espagnol',
    grade: '3e',
    title: "Las tradiciones hispánicas",
    description: "Découvrir les fêtes, traditions et manifestations culturelles du monde hispanophone",
    order: 2,
    lessons: [
      {
        id: 'esp-3e-ch2-l1',
        title: "Las fiestas y la cultura hispánica",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "El mundo hispanohablante : diversidad cultural",
            content: "Le monde hispanophone (el mundo hispanohablante) regroupe plus de 500 millions de personnes réparties sur 4 continents dans 21 pays où l'espagnol est langue officielle.\n\nEn América Latina : México, Colombia, Argentina, Perú, Chile, Venezuela, Ecuador, Bolivia, Paraguay, Uruguay, Cuba, República Dominicana, Puerto Rico, Costa Rica, Honduras, El Salvador, Guatemala, Nicaragua, Panamá.\nEn Europa : España.\nEn África : Guinea Ecuatorial.\n\nDiversidad lingüística : malgré une langue commune, les variantes régionales sont nombreuses (accents, vocabulaire, expressions idiomatiques).\n\n¿Sabías que...?\n- El español es la segunda lengua más hablada del mundo como lengua materna, después del chino mandarín.\n- Hay más hispanohablantes en Estados Unidos que en España.\n- El español se llama también « castellano » (castillan), du nom de la région de Castille d'où il est originaire.\n\nVocabulario esencial :\n- la lengua / el idioma : la langue\n- el pueblo : le peuple / le village\n- la cultura : la culture\n- la tradición : la tradition\n- la costumbre : la coutume / l'habitude\n- el patrimonio : le patrimoine"
          },
          {
            type: 'keypoint',
            title: "Las fiestas más importantes del mundo hispánico",
            content: "Le monde hispanophone est riche en fêtes traditionnelles, souvent mêlant racines indigènes, colonisation espagnole et catholicisme.\n\nEn España :\n- La Semana Santa (Pâques) : processions religieuses spectaculaires, surtout à Sevilla. Nazarenos (pénitents en robe et capuchon pointu) portent des pasos (chars processionnels).\n- Los Sanfermines (7 juillet, Pamplona) : fête de San Fermín, célèbre pour l'encierro (lâcher de taureaux dans les rues).\n- La Feria de Abril (Sevilla) : fête andalouse avec flamenco, trajes de gitana (robes colorées), casetas (tentes festives) et horse riding.\n- Las Fallas (Valencia, mars) : sculptures géantes en papier mâché (fallas) brûlées le 19 mars. Déclaré patrimoine immatériel de l'UNESCO.\n\nEn México :\n- El Día de los Muertos (1er et 2 novembre) : fête des morts mêlant traditions aztèques et catholiques. Ofrendas (autels avec photos, fleurs, nourriture des défunts), calaveritas (têtes de mort sucrées), marigolds (fleurs de cempasúchil). Inscrit au patrimoine de l'UNESCO.\n- Las Posadas (16-24 décembre) : processions nocturnes commémorant le voyage de Marie et Joseph.\n\nEn toda América Latina : el Carnaval, con versiones propias en cada país (Carnaval de Barranquilla en Colombia, declarado patrimonio de la UNESCO)."
          },
          {
            type: 'definition',
            title: "El flamenco y las artes hispánicas",
            content: "El flamenco est la tradition artistique la plus emblématique d'Espagne, née en Andalousie au XVIIIe siècle d'un mélange de cultures gitane, maure et juive.\n\nEl flamenco se compone de tres elementos :\n- El cante : le chant, souvent mélancolique, exprimant des émotions intenses.\n- El baile : la danse, caractérisée par les mouvements des bras (braceos), des mains (floreos), les frappes de pieds (zapateado) et la robe à volants (traje de flamenca).\n- El toque : la guitare flamenca (guitarra flamenca).\n\nEn 2010, el flamenco a été déclaré Patrimoine Culturel Immatériel de l'Humanité par l'UNESCO.\n\nAutres arts hispaniques importants :\n- La corrida de toros : tradition controversée impliquant des matadors ; progressivement interdite dans certaines régions.\n- La música latinoamericana : salsa, merengue, cumbia, tango (Argentina et Uruguay), reggaeton, bachata...\n- La literatura hispanica : Cervantes (Don Quijote, 1605), García Márquez (Cien años de soledad), Pablo Neruda, Isabel Allende...\n- El muralismo mexicano : Diego Rivera, José Clemente Orozco, David Alfaro Siqueiros.\n\nVocabulario :\n- el patrimonio inmaterial : le patrimoine immatériel\n- la danza / el baile : la danse\n- el cante jondo : le chant profond (style de flamenco)\n- el artesanato : l'artisanat"
          },
          {
            type: 'keypoint',
            title: "La gastronomía hispánica",
            content: "La gastronomie hispanique est diverse et reflet des histoires et géographies de chaque pays.\n\nEn España :\n- La paella valenciana : riz au safran avec poulet, lapin, haricots (pas de fruits de mer dans la version originale).\n- La tortilla española : omelette aux pommes de terre et oignons.\n- El jamón ibérico : jambon séché de porc ibérique, considéré comme l'un des meilleurs au monde.\n- Las tapas : petites portions d'aliments accompagnant une boisson, culture sociale du « tapeo ».\n- El gazpacho : soupe froide de tomates, poivrons, concombre et ail (cuisine andalouse).\n- La turrón : nougat aux amandes, traditionnel à Noël.\n\nEn México : los tacos, el guacamole, el mole, los tamales, los chiles en nogada.\nEn Argentina : el asado (barbecue), las empanadas, el mate (infusion traditionnelle).\nEn Perú : el ceviche (poisson cru mariné au citron vert), la causa, el lomo saltado.\n\nLa cuisine méditerranéenne espagnole et certaines cuisines latino-américaines sont reconnues pour leurs qualités nutritives.\n\nVocabulario :\n- el sabor : la saveur\n- picante : épicé\n- dulce : sucré / doux\n- amargo : amer\n- la receta : la recette\n- los ingredientes : les ingrédients"
          },
          {
            type: 'definition',
            title: "Las relaciones entre España y América Latina : historia y herencia",
            content: "La relation entre l'Espagne et l'Amérique latine est complexe, marquée par la conquête coloniale (XVe-XVIe siècles) et les indépendances (XIXe siècle).\n\nLa Conquista (1492-XVIe s.) :\n- En 1492, Christophe Colomb (Cristóbal Colón) arrive aux Antilles sous pavillon espagnol.\n- Les conquistadores espagnols (Hernán Cortés au Mexique, Francisco Pizarro au Pérou) conquièrent les grands empires indigènes (aztèque, inca, maya).\n- Le métissage culturel (mestizaje) donne naissance à des cultures nouvelles mêlant traditions indigènes, européennes et africaines.\n\nLas independencias (1810-1830) :\n- La plupart des pays d'Amérique latine accèdent à l'indépendance au XIXe siècle, inspirés par les Révolutions américaine et française.\n- Héros de l'indépendance : Simón Bolívar (Venezuela, Colombia, Ecuador, Perú, Bolivia), José de San Martín (Argentina), Miguel Hidalgo (México).\n\nHerencia hispánica : l'espagnol, le catholicisme, l'architecture coloniale, le droit romain et une partie des traditions culturelles.\nHerencia indígena : langues indigènes (nahuatl, quechua, maya...), gastronomie (maïs, cacao, tomate, pomme de terre), croyances spirituelles.\n\nVocabulario :\n- la conquista : la conquête\n- el colonialismo : le colonialisme\n- la independencia : l'indépendance\n- el mestizaje : le métissage\n- los pueblos indígenas : les peuples indigènes"
          },
          {
            type: 'example',
            title: "Texte authentique : El Día de los Muertos",
            content: "Lis ce texte sur le Día de los Muertos et entraîne-toi à comprendre l'espagnol authentique :\n\n« El Día de los Muertos se celebra en México los días 1 y 2 de noviembre. Es una tradición muy especial porque la gente no llora a sus seres queridos muertos, sino que los celebra con alegría. Las familias construyen ofrendas en sus casas o en los cementerios. En las ofrendas ponen fotos de los muertos, sus comidas favoritas, velas, flores de cempasúchil y calaveras de azúcar. Según la tradición, durante esos días, los espíritus de los difuntos regresan al mundo de los vivos para reunirse con su familia. »\n\nVocabulaire du texte :\n- los seres queridos : les êtres chers\n- la ofrenda : l'offrande / l'autel\n- las velas : les bougies\n- las flores : les fleurs\n- la calavera : le crâne / la tête de mort\n- los difuntos : les défunts\n- los espíritus : les esprits\n- regresar : revenir\n- reunirse : se réunir\n\nQuestion de compréhension : ¿Por qué el Día de los Muertos es especial? → Porque la gente no llora, sino que celebra con alegría a sus muertos."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-3e-ch2-q1',
        title: "Quiz : Las tradiciones hispánicas",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans quelle ville espagnole se déroule la Feria de Abril ?",
            options: ["Barcelona", "Madrid", "Sevilla", "Valencia"],
            correctAnswer: 2,
            explanation: "La Feria de Abril se déroule à Sevilla (Séville), capitale de l'Andalousie, au sud de l'Espagne. Cette fête colorée, qui se tient deux semaines après Pâques, est caractérisée par les trajes de flamenca (robes à volants), les casetas (tentes festives), le flamenco et les chevaux. Elle attire chaque année plus d'un million de visiteurs."
          },
          {
            id: 'q2',
            question: "Qu'est-ce que le « Día de los Muertos » célébré au Mexique les 1er et 2 novembre ?",
            options: [
              "Un jour de deuil national où toutes les activités sont suspendues.",
              "Une fête qui célèbre joyeusement les défunts, avec des ofrendas, des fleurs et des calaveritas.",
              "Une fête uniquement religieuse catholique sans traditions indigènes.",
              "Une fête importée d'Espagne pendant la période coloniale, sans racines mexicaines."
            ],
            correctAnswer: 1,
            explanation: "El Día de los Muertos est une fête mexicaine qui mêle traditions aztèques et catholiques. Les familles construisent des ofrendas (autels) avec photos, nourriture et fleurs de cempasúchil pour accueillir les esprits des défunts qui reviendraient ce jour-là. C'est une célébration joyeuse, pas lugubre. Elle est inscrite au patrimoine immatériel de l'UNESCO."
          },
          {
            id: 'q3',
            question: "De quels trois éléments se compose traditionnellement le flamenco ?",
            options: [
              "La danse, la musique de piano et le chant.",
              "El cante (le chant), el baile (la danse) et el toque (la guitare).",
              "La corrida, la danse et la musique de trompette.",
              "La chanson, le théâtre et la poésie."
            ],
            correctAnswer: 1,
            explanation: "Le flamenco est composé de trois éléments indissociables : el cante (le chant, souvent mélancolique), el baile (la danse, avec mouvements des bras, des mains et zapateado - frappes de pieds) et el toque (la guitare flamenca). Né en Andalousie au XVIIIe siècle d'un mélange de cultures gitane, maure et juive, il a été inscrit au patrimoine de l'UNESCO en 2010."
          },
          {
            id: 'q4',
            question: "Combien de pays ont l'espagnol comme langue officielle dans le monde ?",
            options: ["12", "16", "21", "30"],
            correctAnswer: 2,
            explanation: "21 pays dans le monde ont l'espagnol comme langue officielle : 19 en Amérique latine, 1 en Europe (Espagne) et 1 en Afrique (Guinée Équatoriale). Au total, l'espagnol est la langue maternelle de plus de 500 millions de personnes, ce qui en fait la deuxième langue maternelle la plus parlée au monde après le mandarin chinois."
          },
          {
            id: 'q5',
            question: "Qu'est-ce que « las tapas » en Espagne ?",
            options: [
              "Des chapeaux traditionnels portés lors des fêtes andalouses.",
              "Des danses folkloriques des régions du nord de l'Espagne.",
              "De petites portions d'aliments servies pour accompagner une boisson, dans un cadre convivial.",
              "Des desserts sucrés typiques de la cuisine madrilène."
            ],
            correctAnswer: 2,
            explanation: "Las tapas sont de petites portions d'aliments (jambon, croquettes, olives, tortilla...) servies pour accompagner une boisson dans les bars espagnols. Elles font partie d'une culture sociale du « tapeo » ou « ir de tapas » (faire la tournée des bars). Dans certaines villes comme Granada, les tapas sont offertes gratuitement avec chaque consommation. Cette tradition est l'une des plus caractéristiques de la vie sociale espagnole."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-3e-ch2-e1',
        title: "Complète avec le bon mot sur les traditions hispaniques",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "El flamenco nació en {{blank}}, en el sur de España, y fue declarado Patrimonio de la Humanidad por la UNESCO en 2010.",
            answer: "Andalucía"
          },
          {
            type: 'fill-blank',
            sentence: "Durante el Día de los Muertos, las familias mexicanas construyen {{blank}} con fotos, comida y flores para honrar a sus difuntos.",
            answer: "ofrendas"
          },
          {
            type: 'fill-blank',
            sentence: "Los tres elementos del flamenco son el cante, el {{blank}} y el toque.",
            answer: "baile"
          },
          {
            type: 'fill-blank',
            sentence: "En total, {{blank}} países tienen el español como lengua oficial en el mundo.",
            answer: "veintiún"
          },
          {
            type: 'fill-blank',
            sentence: "La paella es un plato típico de {{blank}}, hecho con arroz, azafrán, pollo y verduras.",
            answer: "Valencia"
          }
        ]
      }
    ]
  },
  {
    id: 'esp-3e-ch3',
    subjectId: 'espagnol',
    grade: '3e',
    title: "El medio ambiente",
    description: "Vocabulaire et structures pour parler de l'écologie, des problèmes environnementaux et des solutions en espagnol",
    order: 3,
    lessons: [
      {
        id: 'esp-3e-ch3-l1',
        title: "El medio ambiente y la ecología en español",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Vocabulario esencial sobre el medio ambiente",
            content: "Pour parler d'environnement en espagnol, il faut maîtriser un vocabulaire spécifique. Voici les mots incontournables :\n\nProblemas medioambientales (problèmes environnementaux) :\n- el cambio climático : le changement climatique\n- el calentamiento global : le réchauffement climatique\n- el efecto invernadero : l'effet de serre\n- la contaminación : la pollution (del aire = de l'air, del agua = de l'eau, del suelo = du sol)\n- la deforestación : la déforestation\n- la extinción de especies : l'extinction des espèces\n- la pérdida de biodiversidad : la perte de biodiversité\n- el derretimiento de los glaciares : la fonte des glaciers\n- la subida del nivel del mar : la montée du niveau de la mer\n- la sequía : la sécheresse\n- las inundaciones : les inondations\n- los incendios forestales : les incendies de forêt\n- los residuos / la basura : les déchets / les ordures\n- el plástico : le plastique\n- las emisiones de CO₂ : les émissions de CO₂\n- los gases de efecto invernadero : les gaz à effet de serre\n\nEcosistemas (écosystèmes) :\n- el bosque tropical : la forêt tropicale\n- el océano : l'océan\n- los arrecifes de coral : les récifs coralliens\n- la selva amazónica : la forêt amazonienne\n- la fauna y la flora : la faune et la flore"
          },
          {
            type: 'keypoint',
            title: "Expresar preocupación y opinión sobre el medio ambiente",
            content: "Pour exprimer son opinion et ses préoccupations sur l'environnement en espagnol, voici les structures essentielles :\n\nExprimer une opinion :\n- Creo que... / Pienso que... : Je crois que... / Je pense que...\n- En mi opinión... : À mon avis...\n- Me parece que... : Il me semble que...\n- Estoy convencido/a de que... : Je suis convaincu(e) que...\n\nExprimer une préoccupation (+ subjonctif !) :\n- Me preocupa que + subjonctif : Ça m'inquiète que...\n- Es preocupante que + subjonctif : Il est inquiétant que...\n- Tengo miedo de que + subjonctif : J'ai peur que...\n- Es una lástima que + subjonctif : C'est dommage que...\n- Es urgente que + subjonctif : Il est urgent que...\n\nExemples :\n- Me preocupa que la temperatura del planeta siga subiendo. (Ça m'inquiète que la température de la planète continue de monter.)\n- Es urgente que los países reduzcan sus emisiones de CO₂. (Il est urgent que les pays réduisent leurs émissions de CO₂.)\n- Es una lástima que tantos animales estén en peligro de extinción. (C'est dommage que tant d'animaux soient en danger d'extinction.)\n\nExprimer la nécessité (+ infinitif ou subjonctif) :\n- Hay que + infinitif : Il faut + infinitif\n- Es necesario + infinitif : Il est nécessaire de...\n- Es importante que + subjonctif : Il est important que..."
          },
          {
            type: 'definition',
            title: "Las soluciones : acciones para proteger el planeta",
            content: "Vocabulaire pour exprimer les solutions et les actions écologiques :\n\nEnergías renovables (énergies renouvelables) :\n- la energía solar : l'énergie solaire\n- la energía eólica : l'énergie éolienne\n- la energía hidráulica : l'énergie hydraulique\n- la energía geotérmica : l'énergie géothermique\n- los paneles solares : les panneaux solaires\n- los aerogeneradores / los molinos de viento : les éoliennes\n\nAcciones ecológicas (actions écologiques) :\n- reciclar : recycler\n- reutilizar : réutiliser\n- reducir el consumo : réduire la consommation\n- ahorrar energía / agua : économiser l'énergie / l'eau\n- usar el transporte público : utiliser les transports en commun\n- ir en bicicleta : aller à vélo\n- comprar productos ecológicos / orgánicos : acheter des produits biologiques\n- reducir el consumo de carne : réduire la consommation de viande\n- plantar árboles : planter des arbres\n- evitar los plásticos de un solo uso : éviter les plastiques à usage unique\n- separar los residuos : trier les déchets\n- apagar las luces : éteindre les lumières\n- desenchufar los aparatos : débrancher les appareils\n\nMouvements et concepts :\n- el desarrollo sostenible : le développement durable\n- la huella de carbono : l'empreinte carbone\n- el ecologismo : l'écologisme\n- un ecologista / un activista : un écologiste / un activiste\n- el Acuerdo de París : l'Accord de Paris (2015)"
          },
          {
            type: 'keypoint',
            title: "El impacto del cambio climático en el mundo hispánico",
            content: "Le monde hispanophone est particulièrement vulnérable aux effets du changement climatique :\n\nEn España :\n- Risque accru de désertification dans le sud et le centre du pays (Espagne possède la seule zone semi-aride d'Europe occidentale, en Almería).\n- Augmentation de la fréquence et de l'intensité des incendies forestiers.\n- Épisodes de sécheresse plus longs et plus intenses.\n- Risque pour les stations de ski des Pyrénées et de la Sierra Nevada.\n\nEn América Latina :\n- La Amazonia : déforestation et sécheresses qui fragilisent le « poumon de la Terre ». La forêt amazonienne absorbe 2 milliards de tonnes de CO₂ par an.\n- Los glaciares de Los Andes : recul alarmant (glacier Chacaltaya en Bolivie, disparu en 2009).\n- Las islas del Caribe : vulnérabilité aux ouragans de plus en plus intenses.\n- Los países costeros : élévation du niveau de la mer menaçant les zones littorales.\n- Mexico D.F. : l'une des villes les plus polluées d'Amérique latine, avec des problèmes de smog.\n\nEngagement hispanique pour le climat :\n- Greta Thunberg a inspiré de nombreux jeunes activistes en Amérique latine et en Espagne.\n- La COP (Conferencia de las Partes) réunit régulièrement les pays pour négocier des engagements climatiques."
          },
          {
            type: 'keypoint',
            title: "Rédiger un texte engagé sur l'environnement en espagnol",
            content: "Pour le Brevet, tu dois être capable de rédiger un court texte argumentatif en espagnol. Voici les connecteurs logiques indispensables :\n\nIntroduire :\n- Hoy en día... : Aujourd'hui...\n- En la actualidad... : Actuellement...\n- Vivimos en un mundo donde... : Nous vivons dans un monde où...\n\nAjouter un argument :\n- Además... : De plus...\n- También... : Aussi...\n- Por otro lado... : D'un autre côté...\n- Por una parte... / Por otra parte... : D'une part... / D'autre part...\n\nExprimer une conséquence :\n- Por eso... : C'est pourquoi...\n- Por lo tanto... : Par conséquent...\n- Como consecuencia... : En conséquence...\n\nConclure :\n- En conclusión... : En conclusion...\n- Para terminar... : Pour finir...\n- En resumen... : En résumé...\n\nModèle de mini-texte (niveau Brevet) :\n« Hoy en día, el cambio climático es uno de los mayores problemas de nuestro tiempo. Hay que reducir nuestras emisiones de CO₂ y usar más energías renovables. Además, es importante reciclar y evitar los plásticos de un solo uso. Por eso, todos debemos actuar ahora para proteger el planeta. »"
          },
          {
            type: 'warning',
            title: "Pièges à éviter : vocabulaire et structures",
            content: "Attention à ces erreurs fréquentes sur le thème de l'environnement :\n\n1. Confusion entre contaminación et polución :\nLes deux mots existent en espagnol, mais contaminación est plus courant et standard.\n\n2. La traduction littérale du français :\n- « Il faut recycler » → Hay que reciclar (PAS : Il faut + infinitif sans hay que)\n- « Je m'inquiète du changement climatique » → Me preocupa el cambio climático (PAS : estoy preocupado del...)\n- « C'est important que nous agissions » → Es importante que actuemos (subjonctif obligatoire !)\n\n3. Género de los sustantivos (genre des noms) :\n- el problema (masculin, malgré la terminaison -a) : el problema medioambiental\n- el clima (masculin) : el clima está cambiando\n- la sequía (féminin) : la sequía es grave\n\n4. Ne pas oublier les accents :\n- el océano (pas « oceano »)\n- la energía (pas « energia »)\n- el árbol (pas « arbol »)\n- la pérdida (pas « perdida »)\n\n5. Hay que vs es necesario que :\n- Hay que + infinitif (sujet indéfini) : Hay que reciclar.\n- Es necesario que + subjonctif (sujet précis) : Es necesario que los gobiernos actúen."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-3e-ch3-q1',
        title: "Quiz : El medio ambiente en español",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Comment dit-on « le réchauffement climatique » en espagnol ?",
            options: [
              "el enfriamiento global",
              "la contaminación del aire",
              "el calentamiento global",
              "el efecto invernadero"
            ],
            correctAnswer: 2,
            explanation: "« Le réchauffement climatique » se dit el calentamiento global en espagnol. El efecto invernadero désigne l'effet de serre (mécanisme physique qui cause le réchauffement). La contaminación del aire est la pollution de l'air, et el enfriamiento global (le refroidissement global) est le contraire du réchauffement."
          },
          {
            id: 'q2',
            question: "Quelle structure utilise-t-on pour exprimer « il faut recycler » en espagnol de manière générale ?",
            options: [
              "Es necesario que recicla.",
              "Hay que reciclar.",
              "Debes a reciclar.",
              "Es importante reciclas."
            ],
            correctAnswer: 1,
            explanation: "Pour exprimer une nécessité générale sans préciser de sujet particulier, on utilise hay que + infinitif : hay que reciclar (il faut recycler). C'est une expression impersonnelle très courante. Pour un sujet précis, on utiliserait es necesario que + subjonctif : es necesario que nosotros reciclemos (il est nécessaire que nous recyclions)."
          },
          {
            id: 'q3',
            question: "Laquelle de ces phrases exprime correctement une préoccupation en espagnol avec le subjonctif ?",
            options: [
              "Me preocupa que los glaciares se derriten.",
              "Me preocupa que los glaciares se derritan.",
              "Me preocupa los glaciares se derriten.",
              "Preocupo que los glaciares se derritan."
            ],
            correctAnswer: 1,
            explanation: "Me preocupa que los glaciares se derritan est la forme correcte. Après me preocupa que, on utilise le subjonctif (se derritan = que fondent, subjonctif de derretirse). La forme se derriten est l'indicatif, incorrect après une expression d'émotion/préoccupation. Me preocupa (impersonnel, 3e personne du sing.) s'accorde avec le sujet de la subordonnée."
          },
          {
            id: 'q4',
            question: "Comment dit-on « les énergies renouvelables » en espagnol ?",
            options: [
              "las energías reutilizables",
              "las fuerzas ecológicas",
              "las energías renovables",
              "los poderes verdes"
            ],
            correctAnswer: 2,
            explanation: "« Les énergies renouvelables » se dit las energías renovables en espagnol. Attention à l'accent sur energías (féminin pluriel de energía). Parmi les énergies renouvelables : la energía solar (solaire), la energía eólica (éolienne), la energía hidráulica (hydraulique). Las energías reutilizables serait « les énergies réutilisables », terme qui n'est pas usité en ce sens."
          },
          {
            id: 'q5',
            question: "Quel connecteur logique utilise-t-on pour exprimer « c'est pourquoi » en espagnol ?",
            options: [
              "Sin embargo",
              "Además",
              "Por eso",
              "Aunque"
            ],
            correctAnswer: 2,
            explanation: "Por eso signifie « c'est pourquoi » ou « pour cette raison » en espagnol. C'est un connecteur de conséquence très utile pour les textes argumentatifs. Sin embargo signifie « cependant / néanmoins » (opposition), además signifie « de plus » (addition), et aunque signifie « bien que / même si » (concession)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-3e-ch3-e1',
        title: "Complète avec le bon vocabulaire environnemental",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "El {{blank}} global es una de las mayores amenazas para el planeta en el siglo XXI.",
            answer: "calentamiento"
          },
          {
            type: 'fill-blank',
            sentence: "Es urgente que los países {{blank}} (reducir) sus emisiones de gases de efecto invernadero.",
            answer: "reduzcan"
          },
          {
            type: 'fill-blank',
            sentence: "Para proteger el medio ambiente, hay que {{blank}} los residuos en diferentes contenedores.",
            answer: "reciclar"
          },
          {
            type: 'fill-blank',
            sentence: "La selva {{blank}}, en Sudamérica, es considerada el pulmón del planeta.",
            answer: "amazónica"
          },
          {
            type: 'fill-blank',
            sentence: "Me preocupa que tantas especies animales estén en peligro de {{blank}} debido a la destrucción de su hábitat.",
            answer: "extinción"
          }
        ]
      }
    ]
  }
];
