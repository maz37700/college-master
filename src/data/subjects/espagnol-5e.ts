import type { Chapter } from '../../types';

export const espagnol5e: Chapter[] = [
  {
    id: 'esp-5e-ch1',
    subjectId: 'espagnol',
    grade: '5e',
    title: "Presentarse y saludar",
    description: "Apprendre à se présenter, saluer et utiliser les verbes ser, estar et tener au présent",
    order: 1,
    lessons: [
      {
        id: 'esp-5e-ch1-l1',
        title: "Se présenter et saluer en espagnol",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Les salutations (Los saludos)",
            content: "En espagnol, les formules de salutation varient selon le moment de la journée et le degré de formalité :\n\n- ¡Hola! → Salut ! / Bonjour !\n- ¡Buenos días! → Bonjour ! (le matin)\n- ¡Buenas tardes! → Bonjour / Bonsoir ! (l'après-midi)\n- ¡Buenas noches! → Bonsoir / Bonne nuit ! (le soir)\n- ¡Adiós! → Au revoir !\n- ¡Hasta luego! → À tout à l'heure !\n- ¡Hasta mañana! → À demain !\n\nPour demander comment ça va :\n- ¿Cómo estás? (tutoiement, informel) → Comment vas-tu ?\n- ¿Cómo está usted? (vouvoiement, formel) → Comment allez-vous ?\n- ¿Qué tal? → Ça va ? (très courant, informel)\n\nPour répondre :\n- Muy bien, gracias. → Très bien, merci.\n- Bien, ¿y tú? → Bien, et toi ?\n- Regular. → Comme ci comme ça.\n- Mal. → Mal."
          },
          {
            type: 'keypoint',
            title: "Se présenter (Presentarse)",
            content: "Pour se présenter en espagnol, on utilise plusieurs formules :\n\n- Me llamo... → Je m'appelle...\n- Mi nombre es... → Mon prénom est...\n- Soy... → Je suis... (pour l'identité)\n- Tengo ... años. → J'ai ... ans.\n- Soy de... / Vivo en... → Je viens de... / J'habite à...\n- Soy francés / francesa. → Je suis français(e).\n- Soy español / española. → Je suis espagnol(e).\n\nExemple de présentation complète :\n¡Hola! Me llamo Léa. Tengo doce años. Soy de Lyon y vivo en Francia. Soy francesa."
          },
          {
            type: 'definition',
            title: "Le verbe SER (être) au présent",
            content: "SER s'utilise pour les caractéristiques permanentes : l'identité, la nationalité, la profession, l'origine, la description physique et morale.\n\nConjugaison de SER au présent de l'indicatif :\n\n- yo soy → je suis\n- tú eres → tu es\n- él / ella / usted es → il / elle est / vous êtes (formel)\n- nosotros / nosotras somos → nous sommes\n- vosotros / vosotras sois → vous êtes (informel, Espagne)\n- ellos / ellas / ustedes son → ils / elles sont\n\nExemples :\n- Yo soy estudiante. → Je suis élève.\n- Ella es simpática. → Elle est sympathique.\n- Nosotros somos franceses. → Nous sommes français."
          },
          {
            type: 'definition',
            title: "Le verbe ESTAR (être) au présent",
            content: "ESTAR s'utilise pour les états temporaires, les émotions, la localisation et les situations qui peuvent changer.\n\nConjugaison de ESTAR au présent de l'indicatif :\n\n- yo estoy → je suis\n- tú estás → tu es\n- él / ella / usted está → il / elle est\n- nosotros / nosotras estamos → nous sommes\n- vosotros / vosotras estáis → vous êtes\n- ellos / ellas / ustedes están → ils / elles sont\n\nExemples :\n- Estoy cansado. → Je suis fatigué. (état temporaire)\n- ¿Dónde está el colegio? → Où est le collège ? (localisation)\n- Ella está contenta hoy. → Elle est contente aujourd'hui. (émotion)"
          },
          {
            type: 'warning',
            title: "SER ou ESTAR ? La distinction fondamentale",
            content: "C'est l'une des difficultés majeures de l'espagnol pour les francophones, car les deux verbes se traduisent par « être » en français.\n\nRègle générale :\n- SER → permanent, identité, définition de ce qu'est quelque chose\n  « Pedro es alto. » → Pedro est grand. (caractéristique permanente)\n\n- ESTAR → temporaire, état, localisation, résultat d'une action\n  « Pedro está enfermo. » → Pedro est malade. (état temporaire)\n\nCas particuliers :\n- La mort : « Está muerto. » (avec estar, car c'est le résultat d'un processus)\n- La localisation : toujours estar → « Madrid está en España. »\n- L'heure : toujours ser → « Son las tres. » (Il est trois heures.)"
          },
          {
            type: 'definition',
            title: "Le verbe TENER (avoir) au présent",
            content: "TENER s'utilise pour exprimer la possession, l'âge et certaines expressions idiomatiques.\n\nConjugaison de TENER au présent de l'indicatif :\n\n- yo tengo → j'ai\n- tú tienes → tu as\n- él / ella / usted tiene → il / elle a\n- nosotros / nosotras tenemos → nous avons\n- vosotros / vosotras tenéis → vous avez\n- ellos / ellas / ustedes tienen → ils / elles ont\n\nExemples :\n- Tengo doce años. → J'ai douze ans.\n- ¿Tienes hermanos? → Tu as des frères et sœurs ?\n- Ella tiene un perro. → Elle a un chien.\n\nExpressions idiomatiques avec TENER :\n- tener hambre → avoir faim\n- tener sed → avoir soif\n- tener miedo → avoir peur\n- tener razón → avoir raison\n- tener sueño → avoir sommeil"
          },
          {
            type: 'example',
            title: "Dialogue de présentation complet",
            content: "- ¡Hola! ¿Cómo te llamas?\n  → Salut ! Comment tu t'appelles ?\n\n- Me llamo Carlos. ¿Y tú?\n  → Je m'appelle Carlos. Et toi ?\n\n- Soy María. ¿Cuántos años tienes?\n  → Je suis María. Tu as quel âge ?\n\n- Tengo trece años. ¿De dónde eres?\n  → J'ai treize ans. Tu viens d'où ?\n\n- Soy española, de Madrid. ¿Y tú?\n  → Je suis espagnole, de Madrid. Et toi ?\n\n- Soy francés, de París. Estoy muy contento de conocerte.\n  → Je suis français, de Paris. Je suis très content de te rencontrer.\n\n- ¡Igualmente! ¡Hasta luego!\n  → Pareil ! À tout à l'heure !"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-5e-ch1-q1',
        title: "Quiz : Salutations et verbes ser/estar/tener",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Comment dit-on « Je m'appelle » en espagnol ?",
            options: ["Soy llamado", "Me llamo", "Tengo nombre", "Estoy llamado"],
            correctAnswer: 1,
            explanation: "« Me llamo » est la formule correcte pour dire « Je m'appelle » en espagnol. Elle vient du verbe llamarse (s'appeler)."
          },
          {
            id: 'q2',
            question: "Quelle est la bonne conjugaison du verbe SER pour « nosotros » ?",
            options: ["somos", "estamos", "sois", "son"],
            correctAnswer: 0,
            explanation: "La conjugaison de SER pour nosotros est « somos ». Exemple : Nosotros somos franceses (Nous sommes français)."
          },
          {
            id: 'q3',
            question: "Quelle phrase utilise correctement le verbe ESTAR ?",
            options: [
              "Ella está española.",
              "El colegio está lejos de mi casa.",
              "Tú estás estudiante.",
              "Nosotros estamos de Madrid."
            ],
            correctAnswer: 1,
            explanation: "ESTAR s'utilise pour la localisation. « El colegio está lejos de mi casa » (Le collège est loin de ma maison) est correct. Les nationalités et professions se construisent avec SER."
          },
          {
            id: 'q4',
            question: "Comment dit-on « J'ai douze ans » en espagnol ?",
            options: [
              "Soy doce años.",
              "Estoy de doce años.",
              "Tengo doce años.",
              "Hay doce años."
            ],
            correctAnswer: 2,
            explanation: "En espagnol, l'âge se dit avec le verbe TENER (avoir) : Tengo doce años. Attention : on ne dit pas « soy » comme en français (« je suis »)."
          },
          {
            id: 'q5',
            question: "Quelle formule de salutation utilise-t-on le soir pour dire « bonsoir » en espagnol ?",
            options: [
              "¡Buenos días!",
              "¡Buenas tardes!",
              "¡Buenas noches!",
              "¡Hasta mañana!"
            ],
            correctAnswer: 2,
            explanation: "¡Buenas noches! signifie « bonsoir » ou « bonne nuit » en espagnol. ¡Buenos días! s'utilise le matin et ¡Buenas tardes! l'après-midi."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-5e-ch1-e1',
        title: "Complète les phrases : ser, estar ou tener",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "Me llamo Lucas. {{blank}} doce años.",
            answer: "Tengo"
          },
          {
            type: 'fill-blank',
            sentence: "María {{blank}} española, de Sevilla.",
            answer: "es"
          },
          {
            type: 'fill-blank',
            sentence: "¿Dónde {{blank}} la biblioteca? — Está en el centro.",
            answer: "está"
          },
          {
            type: 'fill-blank',
            sentence: "Nosotros {{blank}} muy cansados después del partido.",
            answer: "estamos"
          }
        ]
      }
    ]
  },
  {
    id: 'esp-5e-ch2',
    subjectId: 'espagnol',
    grade: '5e',
    title: 'La familia y los amigos',
    description: 'Parler de sa famille et de ses amis, utiliser les adjectifs possessifs et le vocabulaire de la famille',
    order: 2,
    lessons: [
      {
        id: 'esp-5e-ch2-l1',
        title: 'La famille et les possessifs en espagnol',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'El vocabulario de la familia (Le vocabulaire de la famille)',
            content: "Les membres de la famille en espagnol :\n\n- los padres → les parents\n- el padre / el papá → le père / papa\n- la madre / la mamá → la mère / maman\n- el hijo / la hija → le fils / la fille\n- el hermano / la hermana → le frère / la sœur\n- los hermanos → les frères et sœurs (ou les frères)\n- el abuelo / la abuela → le grand-père / la grand-mère\n- los abuelos → les grands-parents\n- el nieto / la nieta → le petit-fils / la petite-fille\n- el tío / la tía → l\'oncle / la tante\n- el primo / la prima → le cousin / la cousine\n- el sobrino / la sobrina → le neveu / la nièce\n- el marido / la mujer → le mari / la femme\n- el novio / la novia → le petit-ami / la petite-amie\n- el hijo único / la hija única → l\'enfant unique\n\nExpressions utiles :\n- ¿Tienes hermanos? → Tu as des frères et sœurs ?\n- Soy hijo único / hija única. → Je suis enfant unique.\n- Somos tres hermanos. → Nous sommes trois enfants."
          },
          {
            type: 'keypoint',
            title: 'Los adjetivos posesivos (Les adjectifs possessifs)',
            content: "Les adjectifs possessifs s\'accordent en genre et en nombre avec le NOM qu\'ils accompagnent (et non avec le possesseur, contrairement au français).\n\nFormes courtes (devant le nom) :\n\n| Possesseur | Masculin sing. | Féminin sing. | Pluriel |\n|---|---|---|---|\n| yo (moi) | mi | mi | mis |\n| tú (toi) | tu | tu | tus |\n| él/ella/usted | su | su | sus |\n| nosotros | nuestro | nuestra | nuestros/nuestras |\n| vosotros | vuestro | vuestra | vuestros/vuestras |\n| ellos/ustedes | su | su | sus |\n\nExemples :\n- mi madre → ma mère (mi ne change pas selon le genre)\n- mis hermanos → mes frères/sœurs (mis au pluriel)\n- nuestro padre → notre père (masculin)\n- nuestra abuela → notre grand-mère (féminin)\n- tu primo → ton cousin\n- tus primas → tes cousines\n\nAttention : en espagnol, « su » peut signifier son, sa, ses, leur, leurs selon le contexte."
          },
          {
            type: 'keypoint',
            title: 'Décrire les membres de sa famille',
            content: "Pour décrire les membres de sa famille, on utilise le verbe SER (caractéristiques permanentes) et le vocabulaire des adjectifs :\n\nAdjectifs physiques :\n- alto/alta → grand(e)\n- bajo/baja → petit(e)\n- delgado/delgada → mince\n- gordo/gorda → gros(se)\n- rubio/rubia → blond(e)\n- moreno/morena → brun(e)\n- pelirrojo/pelirroja → roux/rousse\n- joven → jeune (invariable)\n- mayor → âgé(e), aîné(e)\n\nAdjectifs de caractère :\n- simpático/simpática → sympathique\n- divertido/divertida → drôle, amusant(e)\n- serio/seria → sérieux/sérieuse\n- inteligente → intelligent(e) (invariable)\n- trabajador/trabajadora → travailleur/travailleuse\n- tímido/tímida → timide\n\nAccord des adjectifs : en espagnol, l\'adjectif s\'accorde en genre et en nombre avec le nom.\n- Mi hermano es alto y moreno.\n- Mi hermana es alta y morena."
          },
          {
            type: 'definition',
            title: 'Parler de ses amis (Los amigos)',
            content: "Vocabulaire pour parler de ses amis :\n\n- mi mejor amigo / mi mejor amiga → mon meilleur ami / ma meilleure amie\n- un amigo íntimo / una amiga íntima → un ami proche / une amie proche\n- un conocido / una conocida → une connaissance\n- llevarse bien con → bien s\'entendre avec\n- llevarse mal con → mal s\'entendre avec\n- hacer amigos → se faire des amis\n- tener amigos → avoir des amis\n\nExpressions pour parler de l\'amitié :\n- Me llevo muy bien con mi amigo Carlos. → Je m\'entends très bien avec mon ami Carlos.\n- Mi mejor amiga se llama Sofía. → Ma meilleure amie s\'appelle Sofía.\n- Somos amigos desde pequeños. → Nous sommes amis depuis l\'enfance.\n- Compartimos los mismos gustos. → Nous partageons les mêmes goûts.\n\nQuelques faux amis :\n- simpático ≠ sympathique (en français), mais « gentil, agréable »\n- largo ≠ large → largo signifie « long » en espagnol\n- embarazada ≠ embarrassée → embarazada signifie « enceinte »"
          },
          {
            type: 'example',
            title: 'Présenter sa famille : texte modèle',
            content: "Mi familia no es muy grande. Somos cuatro en casa: mi padre, mi madre, mi hermana y yo.\n→ Ma famille n\'est pas très grande. Nous sommes quatre à la maison : mon père, ma mère, ma sœur et moi.\n\nMi padre se llama Roberto. Tiene cuarenta y dos años. Es alto, moreno y muy simpático. Trabaja como médico.\n→ Mon père s\'appelle Roberto. Il a quarante-deux ans. Il est grand, brun et très sympa. Il travaille comme médecin.\n\nMi madre se llama Carmen. Es profesora de inglés. Es inteligente y trabajadora.\n→ Ma mère s\'appelle Carmen. Elle est professeure d\'anglais. Elle est intelligente et travailleuse.\n\nMi hermana mayor se llama Lucía. Tiene dieciséis años. Es rubia y muy divertida. Es mi mejor amiga.\n→ Ma grande sœur s\'appelle Lucía. Elle a seize ans. Elle est blonde et très drôle. C\'est ma meilleure amie.\n\nTambién tengo dos abuelos. Mis abuelos viven en Salamanca. Nuestros abuelos son muy cariñosos.\n→ J\'ai aussi deux grands-parents. Mes grands-parents vivent à Salamanque. Nos grands-parents sont très affectueux."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-5e-ch2-q1',
        title: 'Quiz : La familia y los posesivos',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Comment dit-on « ma sœur » en espagnol ?",
            options: ['su hermana', 'mi hermana', 'tu hermana', 'nuestra hermana'],
            correctAnswer: 1,
            explanation: "« Mi hermana » signifie « ma sœur » en espagnol. Mi est l\'adjectif possessif de première personne du singulier, invariable en genre : mi hermano (mon frère), mi hermana (ma sœur)."
          },
          {
            id: 'q2',
            question: "¿Cómo se dice « nos grands-parents » en espagnol ?",
            options: ['nuestros abuelas', 'nuestros abuelos', 'mis abuelos', 'sus abuelos'],
            correctAnswer: 1,
            explanation: "« Nuestros abuelos » signifie « nos grands-parents ». Nuestros s\'accorde au masculin pluriel avec abuelos. Si on parlait de grands-mères uniquement, on dirait « nuestras abuelas »."
          },
          {
            id: 'q3',
            question: "Quelle phrase décrit correctement un personnage avec l\'adjectif accordé ?",
            options: [
              'Mi hermana es alto.',
              'Mis primos son simpática.',
              'Mi abuela es trabajadora.',
              'Nuestro madre es divertido.'
            ],
            correctAnswer: 2,
            explanation: "« Mi abuela es trabajadora » est correcte : abuela est féminin, donc l\'adjectif prend la forme féminine (-a). Mi hermana es alta (pas alto), mis primos son simpáticos, nuestra madre es divertida."
          },
          {
            id: 'q4',
            question: "Comment demande-t-on « Tu as des frères et sœurs ? » en espagnol ?",
            options: [
              '¿Tienes hermanos?',
              '¿Tienes padres?',
              '¿Cuántos años tienes?',
              '¿Eres hijo único?'
            ],
            correctAnswer: 0,
            explanation: "¿Tienes hermanos? signifie « Tu as des frères et sœurs ? ». En espagnol, hermanos au pluriel désigne les frères et sœurs (frères et/ou sœurs ensemble)."
          },
          {
            id: 'q5',
            question: "Que signifie « llevarse bien con alguien » en espagnol ?",
            options: [
              'Emmener quelqu\'un quelque part',
              'Bien s\'entendre avec quelqu\'un',
              'Rencontrer quelqu\'un pour la première fois',
              'Oublier quelqu\'un'
            ],
            correctAnswer: 1,
            explanation: "« Llevarse bien con alguien » signifie « bien s\'entendre avec quelqu\'un ». Son contraire est « llevarse mal con alguien » (mal s\'entendre avec quelqu\'un)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-5e-ch2-e1',
        title: 'Complète les phrases : les possessifs et la famille',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "Tengo dos hermanos. {{blank}} hermanos se llaman Andrés y Felipe.",
            answer: "Mis"
          },
          {
            type: 'fill-blank',
            sentence: "Ella vive con su madre. {{blank}} madre es muy simpática.",
            answer: "Su"
          },
          {
            type: 'fill-blank',
            sentence: "Nosotros visitamos a los abuelos cada verano. {{blank}} abuelos viven en Andalucía.",
            answer: "Nuestros"
          },
          {
            type: 'fill-blank',
            sentence: "¿Tienes hermanos? — No, soy {{blank}} única.",
            answer: "hija"
          },
          {
            type: 'fill-blank',
            sentence: "Mi prima es rubia y muy {{blank}}. (divertida / divertido)",
            answer: "divertida"
          }
        ]
      }
    ]
  },
  {
    id: 'esp-5e-ch3',
    subjectId: 'espagnol',
    grade: '5e',
    title: 'Los pasatiempos',
    description: 'Parler de ses loisirs, exprimer ses goûts avec le verbe gustar et les activités préférées',
    order: 3,
    lessons: [
      {
        id: 'esp-5e-ch3-l1',
        title: 'Les loisirs et le verbe gustar',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'El vocabulario de los pasatiempos (Les loisirs)',
            content: "Les activités de loisirs en espagnol :\n\nSports et activités physiques :\n- jugar al fútbol → jouer au football\n- jugar al baloncesto → jouer au basketball\n- nadar → nager\n- montar en bici → faire du vélo\n- bailar → danser\n- hacer deporte → faire du sport\n- hacer atletismo → faire de l\'athlétisme\n\nActivités culturelles et créatives :\n- leer (libros, cómics) → lire (des livres, des BD)\n- escuchar música → écouter de la musique\n- tocar la guitarra / el piano → jouer de la guitare / du piano\n- dibujar / pintar → dessiner / peindre\n- ver películas / series → regarder des films / des séries\n- ir al cine / al teatro → aller au cinéma / au théâtre\n\nActivités sociales et numériques :\n- chatear con amigos → tchatter avec des amis\n- jugar a los videojuegos → jouer aux jeux vidéo\n- navegar por internet → naviguer sur internet\n- hacer fotos → faire des photos\n- salir con amigos → sortir avec des amis\n- ir de compras → faire du shopping"
          },
          {
            type: 'definition',
            title: 'Le verbe GUSTAR : exprimer ses goûts',
            content: "GUSTAR est le verbe pour exprimer ce que l\'on aime. Sa construction est très différente du français et demande une attention particulière.\n\nConstruction : (a mí/ti/él…) + pronom COI + gusta/gustan + sujet\n\nLes pronoms indirects utilisés avec GUSTAR :\n- (a mí) me → me\n- (a ti) te → te\n- (a él/ella/usted) le → lui\n- (a nosotros) nos → nous\n- (a vosotros) os → vous\n- (a ellos/ustedes) les → leur\n\nCLÉ : on utilise GUSTA si ce qui suit est singulier ou un infinitif, et GUSTAN si ce qui suit est pluriel.\n\nExemples :\n- Me gusta el fútbol. → J\'aime le football. (el fútbol = singulier → gusta)\n- Me gustan los videojuegos. → J\'aime les jeux vidéo. (los videojuegos = pluriel → gustan)\n- Me gusta bailar. → J\'aime danser. (bailar = infinitif → gusta)\n- ¿Te gusta la música? → Tu aimes la musique ?\n- A ella le gustan las películas de acción. → Elle aime les films d\'action.\n- Nos gusta salir con amigos. → Nous aimons sortir avec des amis."
          },
          {
            type: 'keypoint',
            title: 'Intensifier et nuancer avec GUSTAR',
            content: "On peut exprimer différents degrés d\'appréciation avec GUSTAR :\n\n- Me encanta / Me encantan → J\'adore (degré supérieur à gustar)\n- Me gusta mucho → J\'aime beaucoup\n- Me gusta bastante → J\'aime assez\n- Me gusta → J\'aime\n- Me gusta un poco → J\'aime un peu\n- No me gusta (mucho) → Je n\'aime pas (beaucoup)\n- No me gusta nada → Je n\'aime pas du tout\n- Me disgusta / Me desagrada → Ça me déplaît, je n\'aime pas\n- No soporto → Je ne supporte pas\n\nExemples :\n- Me encanta la música. → J\'adore la musique.\n- Me gustan mucho las películas de aventura. → J\'aime beaucoup les films d\'aventure.\n- No me gusta nada el deporte. → Je n\'aime pas du tout le sport.\n\nPour demander les goûts :\n- ¿Qué te gusta hacer en tu tiempo libre? → Qu\'est-ce que tu aimes faire pendant ton temps libre ?\n- ¿Te gusta el cine? → Tu aimes le cinéma ?\n- ¿Cuál es tu pasatiempo favorito? → Quel est ton passe-temps favori ?"
          },
          {
            type: 'keypoint',
            title: 'La fréquence et les habitudes',
            content: "Pour dire à quelle fréquence on pratique une activité, on utilise des adverbes de fréquence :\n\n- siempre → toujours\n- normalmente / generalmente → normalement / généralement\n- a menudo / frecuentemente → souvent / fréquemment\n- a veces → parfois\n- de vez en cuando → de temps en temps\n- pocas veces / raramente → rarement\n- casi nunca → presque jamais\n- nunca → jamais\n\nExemples :\n- Siempre escucho música cuando estudio. → J\'écoute toujours de la musique quand j\'étudie.\n- A veces voy al cine con mis amigos. → Parfois je vais au cinéma avec mes amis.\n- Nunca juego a los videojuegos en semana. → Je ne joue jamais aux jeux vidéo en semaine.\n\nVerbes utiles pour parler de ses activités :\n- jugar a + sport (avec el) : jugar al tenis, jugar al ajedrez\n- practicar + sport (sans article) : practicar natación, practicar atletismo\n- hacer + activité : hacer yoga, hacer los deberes\n- ir a + lieu : ir al gimnasio, ir al parque"
          },
          {
            type: 'example',
            title: 'Dialogue : parler de ses loisirs',
            content: "— ¿Qué te gusta hacer en tu tiempo libre?\n→ Qu\'est-ce que tu aimes faire pendant ton temps libre ?\n\n— Me encanta la música. Toco la guitarra y canto. También me gusta mucho leer novelas de aventura.\n→ J\'adore la musique. Je joue de la guitare et je chante. J\'aime aussi beaucoup lire des romans d\'aventure.\n\n— ¿Y el deporte? ¿Practicas algún deporte?\n→ Et le sport ? Tu pratiques un sport ?\n\n— Sí, juego al fútbol con mis amigos los sábados. A veces vamos al polideportivo para nadar.\n→ Oui, je joue au football avec mes amis le samedi. Parfois nous allons au centre sportif pour nager.\n\n— A mí me gustan los videojuegos, pero no me gusta nada el fútbol. Prefiero el baloncesto.\n→ Moi, j\'aime les jeux vidéo, mais je n\'aime pas du tout le football. Je préfère le basketball.\n\n— ¿Cuántas horas a la semana juegas a los videojuegos?\n→ Combien d\'heures par semaine tu joues aux jeux vidéo ?\n\n— Normalmente una o dos horas al día, pero nunca los días de colegio.\n→ Normalement une ou deux heures par jour, mais jamais les jours d\'école."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-5e-ch3-q1',
        title: 'Quiz : Los pasatiempos y el verbo gustar',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la traduction correcte de « J\'aime les films » en espagnol ?",
            options: [
              'Me gusta las películas.',
              'Me gustan las películas.',
              'Te gustan las películas.',
              'Me gusta la película.'
            ],
            correctAnswer: 1,
            explanation: "On utilise « me gustan » (pluriel) car « las películas » est un nom pluriel. Le verbe gustar s\'accorde avec ce qui est aimé, pas avec la personne qui aime."
          },
          {
            id: 'q2',
            question: "Comment dit-on « À elle, elle adore la danse » en espagnol ?",
            options: [
              'A ella le gusta el baile.',
              'A ella le encanta el baile.',
              'A ella me encanta el baile.',
              'A ella les encanta el baile.'
            ],
            correctAnswer: 1,
            explanation: "Pour « elle adore », on utilise « a ella le encanta » (pronom le pour elle/usted, et encanta car el baile est singulier). « Me encanta » serait « j\'adore »."
          },
          {
            id: 'q3',
            question: "Quelle phrase est correcte pour dire « Nous n\'aimons pas du tout le sport » ?",
            options: [
              'No nos gusta nada el deporte.',
              'No me gusta nada el deporte.',
              'No nos gustan nada los deportes.',
              'No os gusta nada el deporte.'
            ],
            correctAnswer: 0,
            explanation: "Pour « nous », le pronom avec gustar est « nos ». El deporte est singulier donc « gusta ». La phrase correcte est « No nos gusta nada el deporte. »"
          },
          {
            id: 'q4',
            question: "Comment dit-on « jouer au tennis » en espagnol ?",
            options: ['hacer tenis', 'practicar al tenis', 'jugar al tenis', 'ir al tenis'],
            correctAnswer: 2,
            explanation: "Pour les sports avec une balle ou un adversaire, on utilise « jugar a + article contracté » : jugar al tenis, jugar al fútbol, jugar al ajedrez. Practicar s\'utilise sans article : practicar natación."
          },
          {
            id: 'q5',
            question: "Quel adverbe de fréquence signifie « de temps en temps » en espagnol ?",
            options: ['siempre', 'nunca', 'a veces', 'de vez en cuando'],
            correctAnswer: 3,
            explanation: "« De vez en cuando » signifie « de temps en temps » en espagnol. « A veces » signifie « parfois », « siempre » signifie « toujours » et « nunca » signifie « jamais »."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-5e-ch3-e1',
        title: 'Complète avec la bonne forme de GUSTAR',
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "A mí me {{blank}} mucho la música. (gustar)",
            answer: "gusta"
          },
          {
            type: 'fill-blank',
            sentence: "A ella le {{blank}} los videojuegos. (gustar)",
            answer: "gustan"
          },
          {
            type: 'fill-blank',
            sentence: "¿A ti te {{blank}} bailar? (gustar)",
            answer: "gusta"
          },
          {
            type: 'fill-blank',
            sentence: "A nosotros nos {{blank}} las películas de acción. (encantar)",
            answer: "encantan"
          },
          {
            type: 'fill-blank',
            sentence: "No me gusta {{blank}} el fútbol. Prefiero la natación. (nada / mucho)",
            answer: "nada"
          }
        ]
      }
    ]
  }
];
