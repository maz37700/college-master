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
  },
  {
    id: 'esp-4e-ch2',
    subjectId: 'espagnol',
    grade: '4e',
    title: "La ciudad y los medios de transporte",
    description: "Apprendre à décrire une ville, s'orienter et parler des moyens de transport en espagnol",
    order: 2,
    lessons: [
      {
        id: 'esp-4e-ch2-l1',
        title: "La ville et les transports : vocabulaire et expressions",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Le vocabulaire de la ville (el vocabulario de la ciudad)",
            content: "Pour décrire une ville en espagnol, voici le vocabulaire essentiel :\n\nLieux :\n- la ciudad → la ville\n- el barrio → le quartier\n- el centro → le centre-ville\n- la calle → la rue\n- la plaza → la place\n- el ayuntamiento → la mairie\n- la iglesia → l'église\n- el mercado → le marché\n- el supermercado → le supermarché\n- la tienda → le magasin\n- el banco → la banque\n- la farmacia → la pharmacie\n- el hospital → l'hôpital\n- el colegio / el instituto → l'école / le lycée\n- el parque → le parc\n- el museo → le musée\n- la biblioteca → la bibliothèque\n- el estadio → le stade\n- el puerto → le port\n- la estación (de tren / de metro) → la gare (de train / de métro)"
          },
          {
            type: 'keypoint',
            title: "S'orienter dans la ville (orientarse en la ciudad)",
            content: "Pour demander et indiquer son chemin en espagnol :\n\nDemander son chemin :\n- ¿Dónde está...? → Où est... ?\n- ¿Cómo se va a...? → Comment on va à... ?\n- ¿Hay un/una... cerca de aquí? → Y a-t-il un/une... près d'ici ?\n- Perdone, ¿puede indicarme cómo llegar a...? → Excusez-moi, pouvez-vous m'indiquer comment aller à... ?\n\nIndiquer le chemin :\n- Seguir todo recto → Aller tout droit\n- Girar / Doblar a la derecha → Tourner à droite\n- Girar / Doblar a la izquierda → Tourner à gauche\n- Cruzar la calle / el puente → Traverser la rue / le pont\n- Tomar la primera / segunda calle → Prendre la première / deuxième rue\n- Está a... metros / minutos de aquí → C'est à... mètres / minutes d'ici\n- Está enfrente de... → C'est en face de...\n- Está al lado de... → C'est à côté de...\n- Está entre... y... → C'est entre... et...\n- Está cerca / lejos → C'est près / loin"
          },
          {
            type: 'definition',
            title: "Les moyens de transport (los medios de transporte)",
            content: "Le vocabulaire des transports :\n\n- el coche / el carro → la voiture\n- el autobús / el bus → le bus\n- el metro → le métro\n- el tren → le train\n- el tranvía → le tramway\n- la bicicleta / la bici → le vélo\n- el avión → l'avion\n- el barco → le bateau\n- la moto → la moto\n- el taxi → le taxi\n- a pie → à pied\n- el AVE → le TGV espagnol (Alta Velocidad Española)\n\nVerbes utiles :\n- coger / tomar el autobús → prendre le bus\n- ir en coche / en metro / en tren → aller en voiture / en métro / en train\n- ir a pie → aller à pied\n- llegar → arriver\n- salir → partir\n- cambiar de línea → changer de ligne\n- bajarse en... → descendre à...\n- subirse a... → monter dans..."
          },
          {
            type: 'keypoint',
            title: "Exprimer la fréquence et les habitudes de déplacement",
            content: "Pour parler de ses habitudes de déplacement, on utilise le présent de l'indicatif avec des adverbes de fréquence :\n\nAdverbes de fréquence :\n- siempre → toujours\n- normalmente / generalmente → normalement / généralement\n- a menudo → souvent\n- a veces → parfois\n- de vez en cuando → de temps en temps\n- pocas veces → rarement\n- nunca / jamás → jamais\n\nExemples de phrases :\n- Siempre voy al colegio a pie. → Je vais toujours à l'école à pied.\n- Normalmente cojo el autobús para ir al centro. → Normalement, je prends le bus pour aller au centre-ville.\n- A veces mi madre me lleva en coche. → Parfois, ma mère m'emmène en voiture.\n- Nunca voy en taxi, es muy caro. → Je ne prends jamais le taxi, c'est trop cher.\n- Los fines de semana, a veces vamos en tren a visitar a mis abuelos. → Le week-end, parfois nous allons en train rendre visite à mes grands-parents."
          },
          {
            type: 'definition',
            title: "Les prépositions de lieu",
            content: "Les prépositions de lieu sont indispensables pour s'orienter et décrire l'emplacement d'un lieu :\n\n- en → à, dans, en (para transportes : en coche, en metro)\n- a → à (destination : voy a Madrid)\n- de → de, du (origen : vengo de París)\n- cerca de → près de\n- lejos de → loin de\n- enfrente de → en face de\n- al lado de → à côté de\n- detrás de → derrière\n- delante de → devant\n- entre... y... → entre... et...\n- encima de → au-dessus de\n- debajo de → en dessous de\n- dentro de → à l'intérieur de\n- fuera de → à l'extérieur de\n\nNote : « a + el » se contracte en « al » (voy al mercado, no voy a el mercado).\n« de + el » se contracte en « del » (vengo del parque, no vengo de el parque)."
          },
          {
            type: 'example',
            title: "Dialogue : ¿Cómo se va a la estación?",
            content: "— Perdona, ¿sabes cómo se va a la estación de tren?\n— Sí, es fácil. Sigue todo recto por esta calle hasta el semáforo. En el semáforo, gira a la derecha y toma la segunda calle a la izquierda. La estación está enfrente del parque, no tiene pérdida.\n— ¿Está lejos de aquí?\n— No, está a unos diez minutos a pie. O si prefieres, puedes coger el autobús número 5, que para justo delante.\n— Muchas gracias.\n— ¡De nada! ¡Buen viaje!\n\nTraduction :\n— Excuse-moi, tu sais comment on va à la gare ?\n— Oui, c'est facile. Vas tout droit dans cette rue jusqu'au feu tricolore. Au feu, tourne à droite et prends la deuxième rue à gauche. La gare est en face du parc, tu ne peux pas te tromper.\n— C'est loin d'ici ?\n— Non, c'est à environ dix minutes à pied. Ou si tu préfères, tu peux prendre le bus numéro 5, qui s'arrête juste devant.\n— Merci beaucoup.\n— De rien ! Bon voyage !"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-4e-ch2-q1',
        title: "Quiz : La ciudad y los medios de transporte",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Comment dit-on « tourner à gauche » en espagnol ?",
            options: [
              "Seguir todo recto",
              "Girar a la derecha",
              "Girar a la izquierda",
              "Cruzar la calle"
            ],
            correctAnswer: 2,
            explanation: "« Girar a la izquierda » (ou « doblar a la izquierda ») signifie « tourner à gauche ». « Girar a la derecha » signifie « tourner à droite » et « seguir todo recto » signifie « aller tout droit »."
          },
          {
            id: 'q2',
            question: "Quelle est la traduction espagnole de « la mairie » ?",
            options: ["el mercado", "la biblioteca", "el ayuntamiento", "la farmacia"],
            correctAnswer: 2,
            explanation: "« El ayuntamiento » est la traduction de « la mairie » en espagnol. « El mercado » = le marché, « la biblioteca » = la bibliothèque, « la farmacia » = la pharmacie."
          },
          {
            id: 'q3',
            question: "Quelle est la contraction correcte de « a + el » en espagnol ?",
            options: ["ae", "al", "del", "a'l"],
            correctAnswer: 1,
            explanation: "En espagnol, « a + el » se contracte obligatoirement en « al ». Exemple : Voy al mercado (et non : Voy a el mercado). De même, « de + el » se contracte en « del ». Ce sont les seules contractions qui existent en espagnol."
          },
          {
            id: 'q4',
            question: "Comment demande-t-on « Où est la gare ? » en espagnol ?",
            options: [
              "¿Cómo está la estación?",
              "¿Dónde está la estación?",
              "¿Cuándo llega la estación?",
              "¿Qué es la estación?"
            ],
            correctAnswer: 1,
            explanation: "Pour demander l'emplacement d'un lieu, on utilise « ¿Dónde está...? » (Où est... ?). « ¿Cómo está? » demande comment quelqu'un va, « ¿Cuándo? » signifie quand et « ¿Qué es? » signifie qu'est-ce que c'est."
          },
          {
            id: 'q5',
            question: "Quelle phrase signifie « Je prends toujours le bus pour aller au lycée » ?",
            options: [
              "A veces cojo el tren para ir al instituto.",
              "Nunca voy en autobús al instituto.",
              "Siempre cojo el autobús para ir al instituto.",
              "Normalmente voy al instituto en coche."
            ],
            correctAnswer: 2,
            explanation: "« Siempre cojo el autobús para ir al instituto » = Je prends toujours le bus pour aller au lycée. « Siempre » = toujours, « cojo » = je prends (coger), « el autobús » = le bus, « para ir » = pour aller, « al instituto » = au lycée."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-4e-ch2-e1',
        title: "Complète les phrases : la ciudad y los transportes",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "Para ir al {{blank}} (stade), {{blank}} todo recto y luego {{blank}} a la derecha.",
            answer: "estadio / sigue / gira"
          },
          {
            type: 'fill-blank',
            sentence: "Normalmente voy al colegio {{blank}} (à pied) porque está muy {{blank}} (près) de mi casa.",
            answer: "a pie / cerca"
          },
          {
            type: 'fill-blank',
            sentence: "La farmacia está {{blank}} (en face de) la {{blank}} (église).",
            answer: "enfrente de / iglesia"
          },
          {
            type: 'fill-blank',
            sentence: "¿Hay una {{blank}} (bibliothèque) {{blank}} (près d'ici) ?",
            answer: "biblioteca / cerca de aquí"
          },
          {
            type: 'fill-blank',
            sentence: "Los domingos, mis padres siempre van {{blank}} (en voiture) al {{blank}} (marché).",
            answer: "en coche / mercado"
          }
        ]
      }
    ]
  },
  {
    id: 'esp-4e-ch3',
    subjectId: 'espagnol',
    grade: '4e',
    title: "Las vacaciones y el tiempo libre",
    description: "Parler de ses loisirs, de ses vacances et exprimer ses goûts en espagnol",
    order: 3,
    lessons: [
      {
        id: 'esp-4e-ch3-l1',
        title: "Les vacances et les loisirs : exprimer ses goûts et ses activités",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Le vocabulaire des vacances (las vacaciones)",
            content: "Vocabulaire essentiel sur les vacances :\n\nLieux de vacances :\n- la playa → la plage\n- la montaña → la montagne\n- el campo → la campagne\n- el extranjero → l'étranger\n- el camping → le camping\n- el hotel → l'hôtel\n- la casa rural → le gîte\n- la ciudad → la ville\n\nActivités de vacances :\n- bañarse → se baigner\n- tomar el sol → prendre le soleil / bronzer\n- hacer senderismo → faire de la randonnée\n- visitar museos → visiter des musées\n- ir de compras → faire du shopping\n- descansar → se reposer\n- conocer gente → rencontrer des gens\n- hacer fotos → prendre des photos\n- montar en bicicleta → faire du vélo\n- hacer surf → faire du surf\n- ir de excursión → faire une excursion\n\nExpressions utiles :\n- las vacaciones de verano / invierno → les vacances d'été / d'hiver\n- pasar las vacaciones en... → passer les vacances à...\n- quedarse en casa → rester à la maison"
          },
          {
            type: 'keypoint',
            title: "Exprimer ses goûts avec « gustar »",
            content: "En espagnol, pour exprimer qu'on aime quelque chose, on utilise le verbe « gustar » (plaire). Sa construction est différente du français :\n\nConstruction : (a mí) me gusta(n)... / (a ti) te gusta(n)...\n\nRègle :\n- GUSTAR (singulier) : si ce qui plaît est singulier ou un verbe à l'infinitif\n  Me gusta la playa. → J'aime la plage.\n  Me gusta nadar. → J'aime nager.\n\n- GUSTAN (pluriel) : si ce qui plaît est pluriel\n  Me gustan las vacaciones. → J'aime les vacances.\n\nFormes selon la personne :\n- (a mí) me gusta(n) → j'aime\n- (a ti) te gusta(n) → tu aimes\n- (a él/ella) le gusta(n) → il/elle aime\n- (a nosotros) nos gusta(n) → nous aimons\n- (a vosotros) os gusta(n) → vous aimez\n- (a ellos) les gusta(n) → ils/elles aiment\n\nDegrés d'intensité :\n- Me encanta(n)... → J'adore...\n- Me gusta(n) mucho... → J'aime beaucoup...\n- Me gusta(n) bastante... → J'aime assez...\n- No me gusta(n)... → Je n'aime pas...\n- No me gusta(n) nada... → Je n'aime pas du tout...\n- Me molesta(n)... → Ça m'énerve..."
          },
          {
            type: 'definition',
            title: "Les loisirs et activités (los pasatiempos y las actividades)",
            content: "Vocabulaire des loisirs :\n\nSports :\n- jugar al fútbol / al baloncesto / al tenis → jouer au foot / au basket / au tennis\n- nadar → nager\n- correr → courir\n- hacer yoga / pilates → faire du yoga / du pilates\n- esquiar → skier\n- hacer ciclismo → faire du cyclisme\n\nActivités culturelles et numériques :\n- escuchar música → écouter de la musique\n- tocar la guitarra / el piano → jouer de la guitare / du piano\n- leer (libros / cómics) → lire (des livres / des BD)\n- ver series / películas → regarder des séries / des films\n- jugar a los videojuegos → jouer aux jeux vidéo\n- dibujar / pintar → dessiner / peindre\n- hacer fotos → faire de la photo\n- salir con los amigos → sortir avec des amis\n- ir al cine / al teatro → aller au cinéma / au théâtre\n- cocinar → cuisiner\n- bailar → danser"
          },
          {
            type: 'keypoint',
            title: "Le verbe « ir + a + infinitif » pour le futur proche",
            content: "Pour parler de projets de vacances ou d'activités futures, on utilise la construction :\n\nir (conjugué au présent) + a + infinitif\n\nConjugaison du présent de ir :\n- yo voy → je vais\n- tú vas → tu vas\n- él / ella va → il / elle va\n- nosotros vamos → nous allons\n- vosotros vais → vous allez\n- ellos / ellas van → ils / elles vont\n\nExemples :\n- Este verano, voy a ir a la playa. → Cet été, je vais aller à la plage.\n- ¿Qué vas a hacer en las vacaciones? → Qu'est-ce que tu vas faire pendant les vacances ?\n- Vamos a visitar Barcelona. → Nous allons visiter Barcelone.\n- Mis amigos van a hacer surf. → Mes amis vont faire du surf.\n- No voy a quedarme en casa esta vez. → Je ne vais pas rester à la maison cette fois.\n\nCette construction est l'équivalent espagnol de « aller + infinitif » en français pour exprimer le futur proche."
          },
          {
            type: 'example',
            title: "Monologue : Mes vacances idéales",
            content: "Mis vacaciones ideales\n\nMe encantan las vacaciones de verano porque puedo hacer todo lo que me gusta. Normalmente, mi familia y yo vamos a la playa. Me gusta mucho bañarme en el mar y tomar el sol. También me gusta leer novelas y escuchar música bajo la sombrilla.\n\nPor las tardes, salgo con mis amigos: vamos al cine, jugamos al voleibol en la playa o simplemente charlamos en la terraza de un bar. No me gustan nada los museos, ¡los encuentro muy aburridos!\n\nEste verano, vamos a ir a Andalucía. Quiero visitar Granada y ver la Alhambra. También vamos a hacer una excursión por Sierra Nevada. ¡Va a ser genial!\n\nTraduction :\nJ'adore les vacances d'été parce que je peux faire tout ce que j'aime. Normalement, ma famille et moi allons à la plage. J'aime beaucoup me baigner dans la mer et prendre le soleil. J'aime aussi lire des romans et écouter de la musique sous le parasol.\n\nL'après-midi, je sors avec mes amis : on va au cinéma, on joue au volleyball sur la plage ou on discute simplement en terrasse d'un bar. Je n'aime pas du tout les musées, je les trouve très ennuyeux !\n\nCet été, nous allons aller en Andalousie. Je veux visiter Grenade et voir l'Alhambra. Nous allons aussi faire une randonnée dans la Sierra Nevada. Ça va être génial !"
          },
          {
            type: 'warning',
            title: "Attention aux faux amis et aux pièges grammaticaux",
            content: "Quelques points de vigilance pour les francophones :\n\n1. « Gustar » ne signifie pas « aimer » mais « plaire » : le sujet grammatical est ce qui plaît, pas la personne.\n   ✗ Yo gusto el fútbol.\n   ✓ Me gusta el fútbol. (Le foot me plaît.)\n\n2. « Jugar » (jouer à un sport / un jeu) vs « tocar » (jouer d'un instrument) :\n   ✓ Juego al tenis. → Je joue au tennis.\n   ✓ Toco la guitarra. → Je joue de la guitare.\n   ✗ Juego la guitarra. (incorrect)\n\n3. Accord de « gustar » : il s'accorde avec CE QUI plaît, pas avec la personne.\n   ✓ Me gusta la playa. (singulier)\n   ✓ Me gustan las playas. (pluriel)\n\n4. « Las vacaciones » est toujours au pluriel en espagnol.\n   ✗ Tengo una vacación.\n   ✓ Tengo vacaciones. / Estoy de vacaciones."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-4e-ch3-q1',
        title: "Quiz : Las vacaciones y el tiempo libre",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la construction correcte pour dire « J'aime le football » avec le verbe gustar ?",
            options: [
              "Yo gusto el fútbol.",
              "Me gusta el fútbol.",
              "Me gustan el fútbol.",
              "Gusto de fútbol."
            ],
            correctAnswer: 1,
            explanation: "Avec le verbe gustar, la construction est : pronom + gustar (accordé avec ce qui plaît) + sujet grammatical. Le football étant singulier, on utilise « gusta » : « Me gusta el fútbol » (Le football me plaît = J'aime le football). Le pronom « me » correspond à « moi »."
          },
          {
            id: 'q2',
            question: "Comment traduit-on « Nous allons visiter Séville cet été » en utilisant le futur proche espagnol ?",
            options: [
              "Visitamos Sevilla este verano.",
              "Visitaremos Sevilla este verano.",
              "Vamos a visitar Sevilla este verano.",
              "Vamos visitar Sevilla este verano."
            ],
            correctAnswer: 2,
            explanation: "Le futur proche en espagnol se forme avec : ir (au présent) + a + infinitif. Pour « nous », c'est « vamos a + infinitif » : « Vamos a visitar Sevilla este verano ». Sans le « a », la phrase est incorrecte. « Visitamos » est le présent et « visitaremos » est le futur simple."
          },
          {
            id: 'q3',
            question: "Quelle est la différence entre « jugar » et « tocar » en espagnol ?",
            options: [
              "Il n'y a aucune différence, les deux verbes sont synonymes.",
              "« Jugar » s'utilise pour les sports et les jeux ; « tocar » pour les instruments de musique.",
              "« Tocar » s'utilise pour les sports ; « jugar » pour la musique.",
              "« Jugar » est réservé aux enfants ; « tocar » aux adultes."
            ],
            correctAnswer: 1,
            explanation: "En espagnol, « jugar » (jouer) s'utilise pour les sports et les jeux (jugar al tenis, jugar a los videojuegos), tandis que « tocar » s'utilise pour les instruments de musique (tocar la guitarra, tocar el piano). Confondre ces deux verbes est une erreur fréquente des francophones."
          },
          {
            id: 'q4',
            question: "Quelle phrase exprime correctement « Ils adorent les vacances » ?",
            options: [
              "Les encantan las vacaciones.",
              "Les encanta las vacaciones.",
              "Los encantan las vacaciones.",
              "Ellos encantan las vacaciones."
            ],
            correctAnswer: 0,
            explanation: "« Les encantan las vacaciones » est correct : le pronom de la 3e personne du pluriel est « les », et « encantan » (pluriel) s'accorde avec « las vacaciones » (pluriel). « Encantar » fonctionne comme « gustar » : il s'accorde avec ce qui plaît, pas avec la personne."
          },
          {
            id: 'q5',
            question: "Comment dit-on « faire de la randonnée » en espagnol ?",
            options: [
              "Hacer natación",
              "Hacer senderismo",
              "Hacer surf",
              "Hacer ciclismo"
            ],
            correctAnswer: 1,
            explanation: "« Hacer senderismo » signifie « faire de la randonnée ». Les autres expressions : « hacer natación » = faire de la natation, « hacer surf » = faire du surf, « hacer ciclismo » = faire du cyclisme."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-4e-ch3-e1',
        title: "Complète les phrases : vacaciones y tiempo libre",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "Me {{blank}} mucho la playa pero no me {{blank}} nada el camping.",
            answer: "gusta / gusta"
          },
          {
            type: 'fill-blank',
            sentence: "Este verano, nosotros {{blank}} a {{blank}} (visiter) Barcelone.",
            answer: "vamos / visitar"
          },
          {
            type: 'fill-blank',
            sentence: "Mi hermana {{blank}} (joue de) la guitarra y mi hermano {{blank}} (joue au) baloncesto.",
            answer: "toca / juega al"
          },
          {
            type: 'fill-blank',
            sentence: "¿Qué {{blank}} a hacer tú en las {{blank}} (vacances) de verano?",
            answer: "vas / vacaciones"
          },
          {
            type: 'fill-blank',
            sentence: "A mis amigos les {{blank}} (encanta/encantan) los videojuegos pero a mí me {{blank}} más salir al aire libre.",
            answer: "encantan / gusta"
          }
        ]
      }
    ]
  }
];
