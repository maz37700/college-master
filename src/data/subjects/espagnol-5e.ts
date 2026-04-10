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
  }
];
