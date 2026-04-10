import type { Chapter } from '../../types';

export const technologie5e: Chapter[] = [
  {
    id: 'tech-5e-ch1',
    subjectId: 'technologie',
    grade: '5e',
    title: "L'informatique et la programmation",
    description: "Comprendre les bases des algorithmes et créer des programmes simples avec Scratch",
    order: 1,
    lessons: [
      {
        id: 'tech-5e-ch1-l1',
        title: "Algorithmes et programmation avec Scratch",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce qu'un algorithme ?",
            content: "Un algorithme est une suite finie et ordonnée d'instructions permettant de résoudre un problème ou de réaliser une tâche. C'est une recette que l'ordinateur suit pas à pas pour obtenir un résultat."
          },
          {
            type: 'keypoint',
            title: "Les trois structures de base",
            content: "Tout algorithme repose sur trois structures fondamentales :\n\n1. La séquence : les instructions s'exécutent les unes après les autres dans l'ordre.\n   Exemple : avancer de 10 pas → tourner à droite → avancer de 10 pas\n\n2. La condition (si…alors…sinon) : l'ordinateur choisit une action selon une situation.\n   Exemple : SI la couleur est rouge ALORS s'arrêter SINON avancer\n\n3. La boucle (répétition) : une série d'instructions se répète un certain nombre de fois.\n   Exemple : RÉPÉTER 4 fois (avancer de 100 pas, tourner de 90°)"
          },
          {
            type: 'definition',
            title: "Scratch : un langage de programmation visuel",
            content: "Scratch est un environnement de programmation visuel créé par le MIT. Au lieu d'écrire du texte, on assemble des blocs colorés qui représentent des instructions. Chaque bloc correspond à une action : bouger, tourner, dire quelque chose, jouer un son, etc.\n\nL'interface de Scratch comprend :\n- La scène : où le programme s'exécute et où les personnages (lutins) s'animent\n- Les lutins : les personnages ou objets que l'on programme\n- La palette de blocs : les instructions disponibles\n- La zone de scripts : où l'on assemble les blocs pour créer un programme"
          },
          {
            type: 'keypoint',
            title: "Les catégories de blocs dans Scratch",
            content: "Les blocs sont regroupés par catégories, chacune d'une couleur différente :\n\n- Mouvement (bleu foncé) : faire avancer, tourner, aller à une position\n- Apparence (violet) : changer de costume, afficher un message, modifier la taille\n- Son (rose) : jouer un son, régler le volume\n- Événements (jaune) : Quand le drapeau vert est cliqué, Quand une touche est pressée\n- Contrôle (orange) : attendre, répéter, si...alors, si...alors...sinon\n- Capteurs (cyan) : touche-t-on une couleur ?, position de la souris\n- Opérateurs (vert) : calculs mathématiques, comparaisons\n- Variables (rouge orangé) : stocker et modifier des valeurs"
          },
          {
            type: 'example',
            title: "Exemple : dessiner un carré avec Scratch",
            content: "Pour dessiner un carré, on peut utiliser une boucle :\n\nQuand [drapeau vert] est cliqué\nStylo en position d'écriture\nRépéter (4) fois\n   Avancer de (100) pas\n   Tourner de (90) degrés\n\nExplication : le lutin avance de 100 pas et tourne de 90° quatre fois, ce qui trace un carré parfait. On utilise une boucle « Répéter 4 fois » plutôt que d'écrire les mêmes instructions quatre fois de suite."
          },
          {
            type: 'keypoint',
            title: "Variables et données",
            content: "Une variable est une boîte dans laquelle on stocke une information (un nombre, un mot). Elle peut changer de valeur pendant le programme.\n\nExemple : une variable « Score » commence à 0 et augmente de 1 chaque fois que le joueur attrape un objet.\n\nDans Scratch : Définir [Score] à (0)\nQuand le lutin touche l'objet → Ajouter (1) à [Score]"
          },
          {
            type: 'warning',
            title: "Attention aux erreurs courantes",
            content: "Quelques erreurs fréquentes à éviter en programmation :\n\n- Oublier de cliquer sur le drapeau vert pour démarrer le programme\n- Confondre « Répéter X fois » (nombre fixe) et « Répéter jusqu'à » (condition)\n- Ne pas réinitialiser les variables au début du programme (ex : remettre le score à 0)\n- Mal indenter ou imbriquer les blocs : un bloc à l'intérieur d'un autre change complètement le comportement du programme"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-5e-ch1-q1',
        title: "Quiz : Algorithmes et programmation",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qu'est-ce qu'un algorithme ?",
            options: [
              "Un type d'ordinateur très puissant",
              "Une suite ordonnée d'instructions pour résoudre un problème",
              "Un langage de programmation pour adultes",
              "Un logiciel de traitement de texte"
            ],
            correctAnswer: 1,
            explanation: "Un algorithme est une suite finie et ordonnée d'instructions qui permet de résoudre un problème étape par étape."
          },
          {
            id: 'q2',
            question: "Dans Scratch, quelle structure permet de répéter une série d'instructions un nombre fixe de fois ?",
            options: [
              "Si...alors",
              "Attendre X secondes",
              "Répéter X fois",
              "Quand le drapeau vert est cliqué"
            ],
            correctAnswer: 2,
            explanation: "Le bloc « Répéter X fois » est une boucle qui exécute les instructions qu'il contient un nombre précis de fois."
          },
          {
            id: 'q3',
            question: "Pour dessiner un carré avec Scratch en utilisant une boucle « Répéter 4 fois », de combien de degrés le lutin doit-il tourner à chaque étape ?",
            options: ["45°", "60°", "90°", "180°"],
            correctAnswer: 2,
            explanation: "Un carré a 4 angles droits de 90° chacun. En répétant 4 fois « avancer puis tourner de 90° », on obtient un carré parfait."
          },
          {
            id: 'q4',
            question: "Quelle est la couleur des blocs « Contrôle » dans Scratch (blocs si…alors, répéter, attendre) ?",
            options: ["Bleu foncé", "Violet", "Orange", "Vert"],
            correctAnswer: 2,
            explanation: "Dans Scratch, les blocs de la catégorie Contrôle (répéter, si...alors, attendre) sont de couleur orange."
          },
          {
            id: 'q5',
            question: "Qu'est-ce qu'une variable en programmation ?",
            options: [
              "Un bloc qui fait bouger le lutin",
              "Un espace mémoire qui stocke une information pouvant changer",
              "Une image de fond de la scène",
              "Un son que le lutin peut jouer"
            ],
            correctAnswer: 1,
            explanation: "Une variable est une boîte mémoire qui stocke une valeur (nombre, texte) pouvant évoluer au cours du programme, comme un score ou un compteur."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-5e-ch1-e1',
        title: "Vrai ou Faux : Concepts de programmation",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Scratch est un environnement de programmation visuel où l'on assemble des blocs pour créer des programmes.",
            isTrue: true,
            explanation: "Vrai. Scratch est un langage de programmation visuel créé par le MIT, où les instructions sont représentées par des blocs colorés que l'on assemble."
          },
          {
            type: 'true-false',
            statement: "Dans une boucle « Répéter 4 fois », les instructions à l'intérieur s'exécutent une seule fois.",
            isTrue: false,
            explanation: "Faux. Dans une boucle « Répéter 4 fois », les instructions s'exécutent 4 fois de suite, pas une seule fois."
          },
          {
            type: 'true-false',
            statement: "La structure « si…alors…sinon » permet au programme de choisir entre deux actions selon une condition.",
            isTrue: true,
            explanation: "Vrai. La structure conditionnelle si…alors…sinon permet d'exécuter une action si la condition est vraie, et une autre action si la condition est fausse."
          },
          {
            type: 'true-false',
            statement: "Un algorithme peut avoir un nombre infini d'instructions et ne jamais se terminer.",
            isTrue: false,
            explanation: "Faux. Par définition, un algorithme est une suite FINIE d'instructions : il doit toujours se terminer après un nombre limité d'étapes."
          },
          {
            type: 'true-false',
            statement: "Dans Scratch, les lutins sont les personnages ou objets que l'on peut programmer pour qu'ils se déplacent et interagissent sur la scène.",
            isTrue: true,
            explanation: "Vrai. Les lutins (sprites en anglais) sont les personnages ou objets programmables de Scratch ; ils évoluent sur la scène selon les scripts qu'on leur attribue."
          }
        ]
      }
    ]
  },
  {
    id: 'tech-5e-ch2',
    subjectId: 'technologie',
    grade: '5e',
    title: 'Les objets techniques et leur fonction',
    description: 'Analyser les objets techniques, comprendre leur fonction et leur fonctionnement',
    order: 2,
    lessons: [
      {
        id: 'tech-5e-ch2-l1',
        title: 'Analyser un objet technique : fonction et structure',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Qu\'est-ce qu\'un objet technique ?',
            content: "Un objet technique est un objet conçu et fabriqué par l\'être humain pour répondre à un besoin. Il se distingue des objets naturels (rocher, arbre) par son origine artificielle et son utilité précise.\n\nExemples d\'objets techniques : un stylo, une bicyclette, un téléphone portable, un pont, une voiture électrique.\n\nUn objet technique est toujours le fruit d\'une démarche de conception : on identifie un besoin, on imagine des solutions, on choisit la meilleure, on fabrique, on teste et on améliore."
          },
          {
            type: 'keypoint',
            title: 'La fonction d\'usage et les fonctions de service',
            content: "Tout objet technique possède une fonction principale appelée fonction d\'usage ou fonction d\'estime :\n\n- Fonction d\'usage (ou fonction principale) : ce à quoi l\'objet sert réellement. Ex : une lampe torche sert à éclairer.\n\n- Fonctions de service : l\'ensemble des services que l\'objet doit rendre à l\'utilisateur dans son environnement. Elles se décomposent en :\n  • Fonctions principales (FP) : raison d\'être de l\'objet. Ex : éclairer (lampe).\n  • Fonctions contraintes (FC) : conditions à respecter. Ex : être portable, résister à l\'eau, être économique.\n\nMéthode APTE (Analyse des fonctions) : on liste toutes les fonctions de service en observant les interactions entre l\'objet, l\'utilisateur et l\'environnement."
          },
          {
            type: 'definition',
            title: 'La chaîne fonctionnelle d\'un objet',
            content: "Pour comprendre comment un objet technique fonctionne, on peut décomposer son fonctionnement en une chaîne fonctionnelle :\n\n1. Alimentation (énergie) : l\'énergie qui fait fonctionner l\'objet (électrique, thermique, mécanique, humaine…)\n   Ex : pile → énergie électrique pour la lampe torche.\n\n2. Acquisition/Traitement : la partie qui transforme l\'énergie ou l\'information.\n   Ex : l\'ampoule transforme l\'électricité en lumière.\n\n3. Communication/Action : le résultat produit, la sortie du système.\n   Ex : la lumière émise illumine l\'espace.\n\nCette chaîne se résume par : ÉNERGIE ENTRANTE → TRAITEMENT → ÉNERGIE/EFFET SORTANT\n\nExemple avec un aspirateur :\n- Entrée : énergie électrique du secteur\n- Traitement : le moteur aspire l\'air et les poussières (filtrage)\n- Sortie : air propre rejeté, poussières captées dans le sac"
          },
          {
            type: 'keypoint',
            title: 'Les différentes familles d\'objets techniques',
            content: "On peut classer les objets techniques selon plusieurs critères :\n\nSelon leur domaine :\n- Transport : vélo, voiture, avion, bateau\n- Communication : téléphone, radio, ordinateur\n- Habitat : lave-linge, réfrigérateur, chauffage\n- Santé : stéthoscope, thermomètre, scanner\n- Énergie : panneau solaire, éolienne, batterie\n\nSelon leur source d\'énergie :\n- Manuels (énergie humaine) : ciseau, marteau, vélo\n- Électriques : aspirateur, lampe, ordinateur\n- Thermiques : moteur à essence, chaudière\n- Hydrauliques : barrage, vérin hydraulique\n\nSelon leur complexité :\n- Objets simples : clé, règle, bouton\n- Systèmes complexes (multi-composants) : smartphone, robot"
          },
          {
            type: 'example',
            title: 'Exemple d\'analyse : la bicyclette',
            content: "Analysons la bicyclette comme objet technique :\n\nBesoin satisfait : se déplacer par ses propres moyens, sans moteur, de façon écologique.\n\nFonctions de service :\n- FP1 : permettre à l\'utilisateur de se déplacer\n- FC1 : être stable et sûre\n- FC2 : être maniable (diriger facilement)\n- FC3 : résister aux intempéries\n- FC4 : être accessible (prix raisonnable)\n\nChaîne fonctionnelle :\n- Énergie entrante : énergie musculaire du cycliste (jambes sur les pédales)\n- Traitement : pédalier → chaîne → roue arrière → avancement\n- Énergie sortante : énergie cinétique (mouvement)\n\nPrincipaux constituants :\n- Cadre (structure) : supporte l\'ensemble\n- Guidon (direction) : oriente le vélo\n- Freins (sécurité) : ralentissent et arrêtent\n- Dérailleur (adaptation) : change les vitesses"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-5e-ch2-q1',
        title: 'Quiz : Les objets techniques et leur fonction',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qu\'est-ce qui distingue un objet technique d\'un objet naturel ?",
            options: [
              'Sa couleur',
              'Sa taille',
              'Il est conçu et fabriqué par l\'être humain pour répondre à un besoin',
              'Il est toujours alimenté par l\'électricité'
            ],
            correctAnswer: 2,
            explanation: "Un objet technique est créé par l\'être humain pour répondre à un besoin précis, contrairement aux objets naturels (rocher, arbre…) qui existent sans intervention humaine."
          },
          {
            id: 'q2',
            question: "La fonction principale (FP) d\'un aspirateur est :",
            options: [
              'Être silencieux',
              'Aspirer les poussières et nettoyer les surfaces',
              'Consommer peu d\'électricité',
              'Être léger et portable'
            ],
            correctAnswer: 1,
            explanation: "La fonction principale est la raison d\'être de l\'objet. Pour un aspirateur, c\'est d\'aspirer les poussières. Le silence, la légèreté et la faible consommation sont des fonctions contraintes."
          },
          {
            id: 'q3',
            question: "Dans la chaîne fonctionnelle d\'une lampe électrique, quelle est l\'énergie entrante ?",
            options: ['L\'énergie lumineuse', 'L\'énergie électrique', 'L\'énergie thermique', 'L\'énergie mécanique'],
            correctAnswer: 1,
            explanation: "Une lampe électrique est alimentée par l\'énergie électrique (pile ou secteur). Elle la transforme en énergie lumineuse (et en chaleur). L\'énergie entrante est donc électrique."
          },
          {
            id: 'q4',
            question: "Laquelle de ces propositions est une FONCTION CONTRAINTE (FC) pour un vélo ?",
            options: [
              'Permettre à l\'utilisateur de se déplacer',
              'Transmettre le mouvement des pédales à la roue',
              'Résister aux intempéries (pluie, vent)',
              'Avancer quand on pédale'
            ],
            correctAnswer: 2,
            explanation: "La résistance aux intempéries est une contrainte à respecter, pas la raison d\'être du vélo. La fonction principale est de permettre le déplacement. Les fonctions contraintes sont des conditions imposées par l\'environnement."
          },
          {
            id: 'q5',
            question: "Un panneau solaire photovoltaïque convertit l\'énergie solaire en :",
            options: ['Énergie mécanique', 'Énergie thermique', 'Énergie électrique', 'Énergie chimique'],
            correctAnswer: 2,
            explanation: "Un panneau solaire photovoltaïque transforme l\'énergie lumineuse du soleil en énergie électrique. C\'est l\'effet photovoltaïque, découvert par Becquerel en 1839."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-5e-ch2-e1',
        title: 'Vrai ou Faux : Objets techniques et fonctions',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Une pierre taillée par un humain préhistorique pour couper est un objet technique.",
            isTrue: true,
            explanation: "Vrai. Dès lors qu\'un objet est conçu et fabriqué par l\'être humain pour répondre à un besoin, c\'est un objet technique. La pierre taillée du paléolithique est l\'un des premiers objets techniques connus."
          },
          {
            type: 'true-false',
            statement: "La fonction principale d\'un objet technique peut changer selon l\'utilisateur et l\'usage.",
            isTrue: true,
            explanation: "Vrai. Selon le contexte et l\'utilisateur, la fonction perçue comme principale peut varier. Par exemple, un téléphone peut être principalement utilisé pour téléphoner, photographier ou naviguer sur Internet."
          },
          {
            type: 'true-false',
            statement: "Dans un système technique, il n\'y a toujours qu\'une seule source d\'énergie possible.",
            isTrue: false,
            explanation: "Faux. Un objet technique peut utiliser plusieurs sources d\'énergie. Ex : une voiture hybride utilise à la fois un moteur thermique (essence) et un moteur électrique (batterie)."
          },
          {
            type: 'true-false',
            statement: "Les fonctions contraintes (FC) sont moins importantes que la fonction principale (FP) et peuvent être ignorées.",
            isTrue: false,
            explanation: "Faux. Les fonctions contraintes doivent impérativement être respectées lors de la conception. Si un objet ne les respecte pas (trop lourd, pas assez solide, trop cher), il ne sera pas acceptable malgré une bonne fonction principale."
          },
          {
            type: 'true-false',
            statement: "La chaîne fonctionnelle d\'un objet décrit comment l\'énergie entre dans le système, est transformée, puis produit un effet.",
            isTrue: true,
            explanation: "Vrai. La chaîne fonctionnelle modélise le flux d\'énergie : énergie entrante → transformation → effet/énergie sortante. C\'est un outil d\'analyse fondamental en technologie."
          }
        ]
      }
    ]
  },
  {
    id: 'tech-5e-ch3',
    subjectId: 'technologie',
    grade: '5e',
    title: 'Les matériaux',
    description: 'Identifier et classer les matériaux, comprendre leurs propriétés et leurs usages',
    order: 3,
    lessons: [
      {
        id: 'tech-5e-ch3-l1',
        title: 'Les familles de matériaux et leurs propriétés',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Qu\'est-ce qu\'un matériau ?',
            content: "Un matériau est une matière choisie et utilisée pour fabriquer un objet technique en raison de ses propriétés. Le choix du matériau est fondamental : il conditionne les performances, la durée de vie, le coût et l\'impact environnemental de l\'objet.\n\nOn distingue les matières premières (ressources naturelles brutes : minerai de fer, pétrole, bois…) et les matériaux (matières transformées prêtes à l\'emploi : acier, plastique, bois raboté…)."
          },
          {
            type: 'keypoint',
            title: 'Les grandes familles de matériaux',
            content: "Les matériaux se classent en cinq grandes familles :\n\n1. Les métaux et alliages\n   - Métaux purs : fer, aluminium, cuivre, or, argent\n   - Alliages (mélange de métaux) : acier (fer + carbone), laiton (cuivre + zinc), bronze (cuivre + étain)\n   - Propriétés typiques : conducteurs thermiques et électriques, résistants, recyclables\n   - Usages : ponts, voitures, fils électriques, casseroles\n\n2. Les polymères (plastiques)\n   - Thermoplastiques (se ramollissent à la chaleur) : PET, polypropylène, polyéthylène\n   - Thermodurcissables (ne fondent pas une fois moulés) : résine époxy, bakélite\n   - Propriétés : légers, isolants, faciles à mouler, résistants à la corrosion\n   - Usages : bouteilles, emballages, jouets, pièces automobiles\n\n3. Les céramiques et verres\n   - Céramiques : porcelaine, terres cuites, carreaux, briques\n   - Verres : verre sodo-calcique (vitres), verre borosilicate (verrerie de laboratoire)\n   - Propriétés : durs, fragiles, isolants thermiques et électriques, résistants aux hautes températures\n   - Usages : fenêtres, vaisselle, carrelage, fibre optique\n\n4. Les matériaux d\'origine naturelle (bois, pierre, textiles naturels)\n   - Bois : chêne, pin, hêtre, bambou\n   - Pierres : calcaire, granit, marbre\n   - Textiles : coton, laine, lin, soie\n   - Propriétés : renouvelables, biodégradables, propriétés très variables selon l\'espèce\n   - Usages : construction, ameublement, vêtements\n\n5. Les matériaux composites\n   - Association de deux matériaux ou plus pour combiner leurs propriétés\n   - Exemples : fibre de carbone + résine époxy (très léger et très résistant), béton armé (béton + acier)\n   - Usages : aéronautique, sport de haut niveau, génie civil"
          },
          {
            type: 'definition',
            title: 'Les propriétés des matériaux',
            content: "Pour choisir un matériau, on analyse ses propriétés selon plusieurs critères :\n\nPropriétés mécaniques :\n- Résistance : capacité à supporter des efforts sans se casser\n- Dureté : résistance à la rayure ou à l\'indentation\n- Élasticité : capacité à se déformer et retrouver sa forme initiale\n- Plasticité : capacité à se déformer de façon permanente sans casser\n- Ductilité : capacité à être étiré en fils\n\nPropriétés thermiques :\n- Conductivité thermique : capacité à conduire la chaleur (acier : bon conducteur ; bois : isolant)\n- Résistance thermique : capacité à supporter de hautes températures\n\nPropriétés électriques :\n- Conductivité électrique : cuivre → conducteur / plastique → isolant\n\nPropriétés chimiques :\n- Résistance à la corrosion : l\'acier inoxydable résiste à l\'oxydation, le fer rouille\n- Résistance aux acides, aux bases\n\nPropriétés optiques :\n- Opaque, translucide ou transparent (verre, plastique transparent)"
          },
          {
            type: 'keypoint',
            title: 'Le cycle de vie des matériaux',
            content: "Tout matériau suit un cycle de vie qui a un impact sur l\'environnement :\n\n1. Extraction : prélèvement de la matière première dans la nature (mine, forêt, puits de pétrole…)\n2. Transformation : traitement pour obtenir le matériau utilisable (haut fourneau pour l\'acier, raffinage pour le plastique)\n3. Mise en forme : usinage, moulage, découpe pour obtenir la pièce souhaitée\n4. Utilisation : l\'objet remplit sa fonction pendant sa durée de vie\n5. Fin de vie : recyclage, réutilisation, valorisation énergétique ou mise en décharge\n\nMatériaux recyclables : métaux (acier, aluminium, cuivre), verre, certains plastiques, papier/carton.\n\nÉco-conception : démarche visant à réduire l\'impact environnemental dès la conception (choisir des matériaux recyclés, réduire la masse, faciliter le démontage)."
          },
          {
            type: 'example',
            title: 'Exemple : le choix des matériaux pour une bouteille d\'eau',
            content: "Comparaison des matériaux pour une bouteille d\'eau :\n\nVerre :\n+ Transparent, sans goût, recyclable à l\'infini\n+ Résistant chimiquement (pas de migration de substances)\n− Lourd, fragile (cassant), coût de transport élevé\n\nPlastique PET :\n+ Léger, incassable, peu coûteux, transparent\n+ Facilement mis en forme par moulage par soufflage\n− Impact environnemental (déchets plastiques), recyclable mais dégradation des propriétés à chaque recyclage\n\nAcier (canette) :\n+ Très résistant, 100 % recyclable indéfiniment, barrière totale aux gaz\n− Lourd, pas transparent, nécessite un revêtement intérieur (laque alimentaire)\n\nAluminium :\n+ Léger, recyclable à 100 %, barrière aux gaz et à la lumière\n− Coût de production élevé (électrolyse énergivore)\n\nLe choix dépend des contraintes : contenu, budget, transport, durée de conservation, impact environnemental."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-5e-ch3-q1',
        title: 'Quiz : Les matériaux',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "L\'acier est un exemple de :",
            options: ['Métal pur', 'Alliage', 'Polymère', 'Céramique'],
            correctAnswer: 1,
            explanation: "L\'acier est un alliage de fer et de carbone. Les alliages sont des mélanges de deux métaux ou plus (ou d\'un métal et d\'un autre élément) pour améliorer les propriétés."
          },
          {
            id: 'q2',
            question: "Quelle famille de matériaux est généralement isolante électriquement et thermiquement ?",
            options: ['Les métaux', 'Les alliages', 'Les polymères (plastiques)', 'Le cuivre'],
            correctAnswer: 2,
            explanation: "Les polymères (plastiques) sont généralement de mauvais conducteurs électriques et thermiques : ce sont des isolants. C\'est pourquoi on les utilise pour gainer les fils électriques."
          },
          {
            id: 'q3',
            question: "La capacité d\'un matériau à se laisser étirer en fils sans se casser s\'appelle :",
            options: ['La dureté', 'La ductilité', 'La fragilité', 'La plasticité'],
            correctAnswer: 1,
            explanation: "La ductilité est la propriété d\'un matériau à être étiré en fils sans se rompre. Le cuivre et l\'aluminium sont très ductiles, ce qui permet de les transformer en câbles électriques."
          },
          {
            id: 'q4',
            question: "Le béton armé (béton + armatures en acier) est un exemple de :",
            options: ['Métal', 'Céramique', 'Matériau composite', 'Polymère'],
            correctAnswer: 2,
            explanation: "Le béton armé est un matériau composite : il associe le béton (résistance à la compression) et l\'acier (résistance à la traction) pour obtenir un matériau aux propriétés supérieures à chacun pris séparément."
          },
          {
            id: 'q5',
            question: "Quel matériau est recyclable à l\'infini sans perte de propriétés ?",
            options: ['Le papier', 'Le plastique PET', 'Le verre', 'Le bois'],
            correctAnswer: 2,
            explanation: "Le verre est recyclable à l\'infini : on peut le faire fondre et le reformer autant de fois que l\'on veut sans qu\'il perde ses propriétés. C\'est un avantage environnemental majeur par rapport à de nombreux plastiques."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-5e-ch3-e1',
        title: 'Vrai ou Faux : Les matériaux et leurs propriétés',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le bois est un matériau d\'origine naturelle et renouvelable.",
            isTrue: true,
            explanation: "Vrai. Le bois est issu des forêts, une ressource naturelle renouvelable si elle est gérée durablement (replantation). C\'est l\'un des rares matériaux de construction à la fois naturel, renouvelable et biodégradable."
          },
          {
            type: 'true-false',
            statement: "Un alliage est moins performant qu\'un métal pur car il contient plusieurs éléments.",
            isTrue: false,
            explanation: "Faux. Les alliages sont précisément conçus pour améliorer les propriétés des métaux purs. Par exemple, l\'acier (fer + carbone) est bien plus résistant que le fer pur, et le bronze est plus dur que le cuivre pur."
          },
          {
            type: 'true-false',
            statement: "La corrosion (rouille) est un phénomène qui touche le fer et l\'acier au contact de l\'eau et de l\'air.",
            isTrue: true,
            explanation: "Vrai. La rouille est une oxydation du fer en présence d\'eau et d\'oxygène. Elle fragilise les structures. Pour s\'en protéger, on galvanise (revêtement de zinc), on peint, ou on utilise de l\'acier inoxydable."
          },
          {
            type: 'true-false',
            statement: "Le cycle de vie d\'un matériau commence à sa mise en forme et se termine lors de l\'utilisation de l\'objet.",
            isTrue: false,
            explanation: "Faux. Le cycle de vie d\'un matériau commence dès l\'extraction de la matière première et se termine à la fin de vie de l\'objet (recyclage, mise en décharge, valorisation énergétique). La mise en forme et l\'utilisation sont des étapes intermédiaires."
          }
        ]
      }
    ]
  }
];
