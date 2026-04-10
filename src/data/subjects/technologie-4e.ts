import type { Chapter } from '../../types';

export const technologie4e: Chapter[] = [
  {
    id: 'tech-4e-ch1',
    subjectId: 'technologie',
    grade: '4e',
    title: "Les réseaux informatiques",
    description: "Comprendre le fonctionnement d'Internet, les protocoles de communication et les adresses IP",
    order: 1,
    lessons: [
      {
        id: 'tech-4e-ch1-l1',
        title: "Internet, protocoles et adresses IP",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce qu'un réseau informatique ?",
            content: "Un réseau informatique est un ensemble d'équipements (ordinateurs, smartphones, serveurs, imprimantes...) reliés entre eux pour échanger des données. On distingue :\n\n- Le réseau local (LAN – Local Area Network) : réseau limité à une zone géographique restreinte (domicile, école, entreprise).\n- Le réseau étendu (WAN – Wide Area Network) : réseau couvrant une grande zone géographique (ville, pays, continent).\n- Internet : le réseau mondial des réseaux, reliant des milliards d'équipements à travers le monde."
          },
          {
            type: 'definition',
            title: "Qu'est-ce qu'Internet ?",
            content: "Internet est un réseau mondial décentralisé, né dans les années 1960 (projet ARPANET aux États-Unis). Il relie des milliards d'appareils à travers le monde grâce à une infrastructure physique (câbles, fibres optiques, satellites, antennes) et à des protocoles de communication standardisés.\n\nInternet n'appartient à personne en particulier : c'est un bien commun mondial géré par des organisations internationales (ICANN, IETF, W3C...).\n\nÀ ne pas confondre :\n- Internet : l'infrastructure réseau mondiale.\n- Le Web (World Wide Web) : un service qui fonctionne sur Internet, permettant de naviguer sur des pages web via un navigateur."
          },
          {
            type: 'keypoint',
            title: "L'adresse IP : l'identifiant de chaque machine",
            content: "Chaque équipement connecté à un réseau possède une adresse IP (Internet Protocol) qui l'identifie de façon unique sur le réseau, comme une adresse postale.\n\nIPv4 (version 4) : composée de 4 nombres de 0 à 255, séparés par des points.\nExemple : 192.168.1.1\nLimite : environ 4 milliards d'adresses possibles, insuffisant pour tous les appareils connectés.\n\nIPv6 (version 6) : composée de 8 groupes de 4 chiffres hexadécimaux, séparés par des deux-points.\nExemple : 2001:0db8:85a3:0000:0000:8a2e:0370:7334\nCapacité : 340 sextillions d'adresses (340 × 10³⁶), suffisant pour très longtemps.\n\nAdresse IP publique : visible sur Internet, unique dans le monde.\nAdresse IP privée : utilisée à l'intérieur d'un réseau local (ex. : 192.168.x.x)."
          },
          {
            type: 'definition',
            title: "Les protocoles de communication",
            content: "Un protocole est un ensemble de règles qui définissent comment les données sont échangées entre équipements. Sans protocoles communs, les machines ne pourraient pas se comprendre.\n\nPrincipaux protocoles :\n- TCP/IP (Transmission Control Protocol / Internet Protocol) : protocoles de base d'Internet. TCP découpe les données en paquets et vérifie leur bonne réception. IP gère l'adressage et le routage.\n- HTTP (HyperText Transfer Protocol) : protocole utilisé pour afficher des pages web dans un navigateur.\n- HTTPS : version sécurisée d'HTTP (les données sont chiffrées). À utiliser pour toute transaction sensible.\n- DNS (Domain Name System) : traduit les noms de domaine (www.education.fr) en adresses IP.\n- SMTP / IMAP / POP3 : protocoles d'envoi et de réception des courriers électroniques."
          },
          {
            type: 'keypoint',
            title: "Comment fonctionne l'envoi d'une page web ?",
            content: "Quand tu saisis une adresse dans ton navigateur (ex. : www.education.fr), voici ce qui se passe :\n\n1. Le navigateur interroge un serveur DNS pour traduire l'adresse (www.education.fr) en adresse IP.\n2. Le navigateur envoie une requête HTTP (ou HTTPS) au serveur web correspondant à cette adresse IP.\n3. Le serveur web reçoit la requête et renvoie la page HTML demandée.\n4. Les données sont découpées en paquets par le protocole TCP, envoyées via Internet et réassemblées à l'arrivée.\n5. Le navigateur interprète le code HTML/CSS/JavaScript et affiche la page à l'écran.\n\nTout cela se déroule en quelques fractions de seconde !"
          },
          {
            type: 'definition',
            title: "Les équipements d'un réseau",
            content: "Un réseau informatique est composé de plusieurs équipements :\n\n- Le serveur : ordinateur puissant qui stocke et fournit des ressources (pages web, fichiers, e-mails) aux autres équipements.\n- Le client : équipement (ordinateur, smartphone) qui envoie des requêtes au serveur.\n- Le routeur : équipement qui dirige les paquets de données d'un réseau à un autre. La box Internet est un routeur.\n- Le commutateur (switch) : équipement qui relie les machines à l'intérieur d'un réseau local.\n- Le pare-feu (firewall) : équipement logiciel ou matériel qui filtre le trafic réseau pour protéger contre les intrusions."
          },
          {
            type: 'warning',
            title: "Sécurité et bonnes pratiques sur les réseaux",
            content: "Naviguer sur Internet expose à des risques. Quelques règles essentielles :\n\n- Vérifie toujours que l'URL commence par « https:// » avant de saisir un mot de passe ou des données bancaires.\n- Ne communique jamais tes informations personnelles (mot de passe, adresse, numéro de téléphone) à des inconnus en ligne.\n- Méfie-toi du phishing (hameçonnage) : faux e-mails imitant des sites officiels pour voler tes identifiants.\n- Utilise des mots de passe longs et uniques pour chaque site.\n- Mets à jour régulièrement tes logiciels et antivirus."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-4e-ch1-q1',
        title: "Quiz : Les réseaux informatiques",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la différence entre Internet et le Web ?",
            options: [
              "Internet et le Web sont deux mots pour désigner la même chose.",
              "Internet est l'infrastructure réseau mondiale ; le Web est un service qui fonctionne sur Internet.",
              "Le Web est l'infrastructure réseau mondiale ; Internet est un service du Web.",
              "Internet est uniquement utilisé pour les e-mails, le Web pour les pages web."
            ],
            correctAnswer: 1,
            explanation: "Internet est l'infrastructure réseau mondiale (câbles, routeurs, protocoles). Le Web (World Wide Web) est l'un des services qui utilisent Internet : il permet de naviguer sur des pages web via un navigateur."
          },
          {
            id: 'q2',
            question: "À quoi sert un serveur DNS ?",
            options: [
              "À chiffrer les données échangées sur Internet.",
              "À traduire les noms de domaine (ex. : www.education.fr) en adresses IP.",
              "À protéger le réseau contre les attaques extérieures.",
              "À découper les données en paquets pour les envoyer."
            ],
            correctAnswer: 1,
            explanation: "Le DNS (Domain Name System) traduit les noms de domaine lisibles par les humains (www.education.fr) en adresses IP numériques compréhensibles par les machines. Sans DNS, il faudrait mémoriser des adresses IP pour accéder à chaque site."
          },
          {
            id: 'q3',
            question: "Quelle est la principale différence entre HTTP et HTTPS ?",
            options: [
              "HTTPS est plus rapide qu'HTTP.",
              "HTTP est utilisé pour les images, HTTPS pour les textes.",
              "HTTPS chiffre les données échangées, assurant une communication sécurisée.",
              "HTTP est réservé aux sites gouvernementaux, HTTPS aux sites commerciaux."
            ],
            correctAnswer: 2,
            explanation: "HTTPS est la version sécurisée d'HTTP : il utilise un chiffrement (SSL/TLS) pour protéger les données échangées entre le navigateur et le serveur. Il est indispensable pour les transactions sensibles (paiements, connexions)."
          },
          {
            id: 'q4',
            question: "Quelle est la structure d'une adresse IPv4 ?",
            options: [
              "8 groupes de 4 chiffres hexadécimaux séparés par des deux-points.",
              "4 nombres de 0 à 255 séparés par des points.",
              "Un nom de domaine suivi d'un numéro de port.",
              "Une suite de 32 lettres et chiffres."
            ],
            correctAnswer: 1,
            explanation: "Une adresse IPv4 est composée de 4 nombres compris entre 0 et 255, séparés par des points. Exemple : 192.168.1.1. Elle permet d'identifier de façon unique chaque équipement sur un réseau."
          },
          {
            id: 'q5',
            question: "Quel équipement réseau dirige les paquets de données d'un réseau à un autre ?",
            options: ["Le serveur", "Le commutateur (switch)", "Le routeur", "Le pare-feu"],
            correctAnswer: 2,
            explanation: "Le routeur est l'équipement qui dirige (route) les paquets de données entre différents réseaux. La box Internet que l'on a chez soi est un routeur qui relie le réseau domestique à Internet."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-4e-ch1-e1',
        title: "Vrai ou Faux : Les réseaux informatiques",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Internet appartient à une seule entreprise privée qui en contrôle le fonctionnement mondial.",
            isTrue: false,
            explanation: "Faux. Internet est un bien commun mondial décentralisé : il n'appartient à personne en particulier. Son fonctionnement est coordonné par des organisations internationales comme l'ICANN, l'IETF et le W3C."
          },
          {
            type: 'true-false',
            statement: "Le protocole TCP découpe les données en paquets avant de les envoyer sur le réseau.",
            isTrue: true,
            explanation: "Vrai. TCP (Transmission Control Protocol) est responsable du découpage des données en paquets avant l'envoi et de la vérification que tous les paquets sont bien arrivés à destination et dans le bon ordre."
          },
          {
            type: 'true-false',
            statement: "L'adresse IPv6 a été créée pour pallier le manque d'adresses IPv4 disponibles.",
            isTrue: true,
            explanation: "Vrai. IPv4 ne permet que 4 milliards d'adresses environ, un nombre devenu insuffisant avec l'explosion des appareils connectés. IPv6 offre 340 sextillions d'adresses, résolvant ainsi le problème d'épuisement des adresses."
          },
          {
            type: 'true-false',
            statement: "La présence du préfixe « https:// » dans une URL garantit que le site web est fiable et sécurisé.",
            isTrue: false,
            explanation: "Faux. HTTPS garantit que les données échangées sont chiffrées, mais ne certifie pas que le site est fiable ou légitime. Un site malveillant peut parfaitement utiliser HTTPS. Il faut toujours vérifier l'adresse complète du site."
          },
          {
            type: 'true-false',
            statement: "Un réseau local (LAN) peut fonctionner sans connexion à Internet.",
            isTrue: true,
            explanation: "Vrai. Un réseau local (LAN) relie des appareils dans une zone restreinte (maison, école) et peut très bien fonctionner indépendamment d'Internet, par exemple pour partager des fichiers ou une imprimante entre plusieurs ordinateurs."
          }
        ]
      }
    ]
  },
  {
    id: 'tech-4e-ch2',
    subjectId: 'technologie',
    grade: '4e',
    title: "La domotique et les objets connectés",
    description: "Découvrir les systèmes domotiques, l'Internet des objets (IoT) et leurs applications dans la maison intelligente",
    order: 2,
    lessons: [
      {
        id: 'tech-4e-ch2-l1',
        title: "La maison intelligente : domotique et objets connectés",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce que la domotique ?",
            content: "La domotique (du latin « domus » = maison, et « informatique ») est l'ensemble des techniques permettant d'automatiser et de contrôler à distance les équipements d'un logement.\n\nObjectifs de la domotique :\n- Confort : régler automatiquement la température, l'éclairage, les volets\n- Sécurité : surveiller le logement, détecter les intrusions, les fuites de gaz ou d'eau\n- Économies d'énergie : optimiser la consommation électrique et de chauffage\n- Accessibilité : aider les personnes âgées ou handicapées à vivre de façon autonome\n\nHistorique :\n- Années 1970-1980 : premiers systèmes domotiques réservés aux grandes entreprises et aux logements de luxe\n- Années 2010 : démocratisation grâce à Internet et aux smartphones\n- Aujourd'hui : les objets connectés sont accessibles à tous"
          },
          {
            type: 'definition',
            title: "L'Internet des objets (IoT)",
            content: "L'Internet des objets (en anglais : Internet of Things, IoT) désigne l'ensemble des objets du quotidien équipés de capteurs, de processeurs et de connexions réseau, capables de communiquer entre eux et avec des serveurs via Internet.\n\nExemples d'objets connectés :\n- Thermostats intelligents (Nest, Netatmo) : régulent automatiquement la température\n- Ampoules connectées (Philips Hue) : s'allument, s'éteignent et changent de couleur à distance\n- Réfrigérateurs connectés : suggèrent des recettes selon leur contenu\n- Montres connectées (smartwatches) : mesurent l'activité physique, le rythme cardiaque\n- Assistants vocaux (Alexa, Google Home) : répondent aux commandes vocales\n- Caméras de surveillance connectées\n- Serrures connectées\n\nEn 2025, on estime à plus de 15 milliards le nombre d'objets connectés dans le monde."
          },
          {
            type: 'keypoint',
            title: "Architecture d'un système domotique",
            content: "Un système domotique est composé de plusieurs éléments :\n\n1. Les capteurs : ils perçoivent l'environnement et collectent des données.\n   Exemples : capteur de température, de luminosité, de mouvement, de fumée, d'humidité\n\n2. Les actionneurs : ils agissent sur l'environnement en réponse aux données reçues.\n   Exemples : moteur de volet roulant, radiateur, ampoule, serrure électrique\n\n3. Le contrôleur central (hub) : cerveau du système, il reçoit les données des capteurs, les traite et envoie des ordres aux actionneurs.\n   Exemples : box domotique, Raspberry Pi, serveur local\n\n4. L'interface utilisateur : permet à l'utilisateur de configurer et contrôler le système.\n   Exemples : application smartphone, tablette, écran tactile, commande vocale\n\n5. La connexion réseau : relie tous les composants entre eux.\n   Protocoles utilisés : Wi-Fi, Zigbee, Z-Wave, Bluetooth, filaire"
          },
          {
            type: 'keypoint',
            title: "Les protocoles de communication domotiques",
            content: "Les objets connectés utilisent différents protocoles sans fil pour communiquer :\n\n- Wi-Fi : protocole universel, longue portée, consomme beaucoup d'énergie. Utilisé par les caméras, les thermostats.\n\n- Bluetooth / Bluetooth Low Energy (BLE) : faible consommation, courte portée (≈ 10 m). Utilisé par les montres connectées, les capteurs de santé.\n\n- Zigbee : faible consommation, crée un réseau maillé (chaque objet peut relayer le signal). Portée ≈ 10-100 m. Utilisé par les ampoules Philips Hue, les capteurs de mouvement.\n\n- Z-Wave : similaire à Zigbee, réseau maillé, fréquence différente (868 MHz en Europe). Très utilisé dans la domotique résidentielle.\n\n- Thread / Matter : nouveaux protocoles standardisés pour assurer l'interopérabilité entre objets de différentes marques.\n\nLe choix du protocole dépend de la portée nécessaire, de la consommation d'énergie et du nombre d'objets."
          },
          {
            type: 'definition',
            title: "Les enjeux de sécurité et de vie privée",
            content: "Les objets connectés collectent en permanence des données sur notre vie quotidienne, ce qui soulève des questions importantes :\n\nRisques pour la vie privée :\n- Les données collectées (habitudes, présence, santé) peuvent être revendues à des tiers\n- Les microphones et caméras peuvent être piratés\n- Les historiques de données révèlent des informations intimes\n\nRisques de cybersécurité :\n- Un objet connecté mal sécurisé peut servir de porte d'entrée pour un pirate sur le réseau domestique\n- En 2016, le botnet Mirai a utilisé des millions de caméras connectées mal sécurisées pour mener des attaques massives\n\nBonnes pratiques :\n- Changer les mots de passe par défaut de chaque objet connecté\n- Mettre à jour régulièrement le firmware des appareils\n- Isoler les objets connectés sur un réseau Wi-Fi dédié (réseau invité)\n- Limiter les autorisations accordées aux applications"
          },
          {
            type: 'warning',
            title: "Impact environnemental des objets connectés",
            content: "L'essor des objets connectés a un impact environnemental significatif :\n\n- Consommation énergétique : chaque objet connecté consomme de l'énergie en permanence (mode veille, transmission de données). Multiplié par des milliards d'objets, cela représente une consommation considérable.\n\n- Centres de données (data centers) : les données collectées sont stockées et traitées dans des serveurs qui consomment énormément d'énergie et d'eau pour leur refroidissement.\n\n- Obsolescence programmée : les objets connectés sont souvent remplacés rapidement, générant des déchets électroniques (DEEE).\n\n- Fabrication : la production de composants électroniques (puces, capteurs) nécessite des ressources rares (métaux précieux, terres rares).\n\nConseils : privilégier les objets durables, les mettre en veille prolongée, les recycler en déchetterie."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-4e-ch2-q1',
        title: "Quiz : La domotique et les objets connectés",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Que signifie le terme « domotique » ?",
            options: [
              "La science de l'étude des maisons anciennes",
              "L'ensemble des techniques d'automatisation et de contrôle des équipements d'un logement",
              "La conception de robots industriels pour les usines",
              "Le réseau de câbles électriques d'un bâtiment"
            ],
            correctAnswer: 1,
            explanation: "La domotique (du latin domus = maison, et informatique) désigne l'ensemble des techniques permettant d'automatiser et de contrôler à distance les équipements d'un logement, pour améliorer le confort, la sécurité, les économies d'énergie et l'accessibilité."
          },
          {
            id: 'q2',
            question: "Que signifie l'acronyme « IoT » ?",
            options: [
              "Internet of Technology",
              "Input Output Terminal",
              "Internet of Things (Internet des objets)",
              "Integrated Operating Technology"
            ],
            correctAnswer: 2,
            explanation: "IoT signifie « Internet of Things » (Internet des objets en français). Il désigne l'ensemble des objets du quotidien connectés à Internet, capables de collecter et d'échanger des données entre eux et avec des serveurs."
          },
          {
            id: 'q3',
            question: "Quel composant d'un système domotique perçoit l'environnement et collecte des données (température, mouvement, luminosité...) ?",
            options: ["L'actionneur", "Le capteur", "Le contrôleur (hub)", "L'interface utilisateur"],
            correctAnswer: 1,
            explanation: "Le capteur est le composant qui perçoit l'environnement et mesure des grandeurs physiques (température, luminosité, mouvement, humidité...). Il transmet ces données au contrôleur central qui décide des actions à effectuer via les actionneurs."
          },
          {
            id: 'q4',
            question: "Quel protocole sans fil crée un réseau maillé où chaque objet connecté peut relayer le signal des autres ?",
            options: ["Bluetooth", "Wi-Fi", "Zigbee", "4G"],
            correctAnswer: 2,
            explanation: "Zigbee crée un réseau maillé (mesh) : chaque objet connecté peut relayer le signal vers les autres appareils, ce qui étend la portée du réseau sans câble supplémentaire. Il est très utilisé dans les systèmes d'éclairage connecté (Philips Hue) et les capteurs domotiques."
          },
          {
            id: 'q5',
            question: "Pourquoi est-il recommandé de changer le mot de passe par défaut des objets connectés ?",
            options: [
              "Pour améliorer les performances de l'objet connecté.",
              "Les mots de passe par défaut sont connus des pirates et facilitent l'accès non autorisé.",
              "Cela permet de réduire la consommation électrique de l'objet.",
              "Le fabricant exige ce changement pour activer la garantie."
            ],
            correctAnswer: 1,
            explanation: "Les mots de passe par défaut des objets connectés (souvent 'admin/admin' ou '0000') sont publics et connus des pirates informatiques. Ne pas les changer expose le réseau domestique à des intrusions. En 2016, le botnet Mirai a exploité ce problème pour pirater des millions de caméras connectées."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-4e-ch2-e1',
        title: "Vrai ou Faux : La domotique et les objets connectés",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Un actionneur est un composant domotique qui perçoit l'environnement et mesure des grandeurs physiques.",
            isTrue: false,
            explanation: "Faux. C'est le capteur qui perçoit l'environnement (température, mouvement, luminosité...). L'actionneur est le composant qui agit sur l'environnement en réponse aux données reçues : moteur, résistance chauffante, ampoule, serrure électrique..."
          },
          {
            type: 'true-false',
            statement: "Les objets connectés peuvent présenter des risques pour la vie privée car ils collectent en permanence des données sur nos habitudes.",
            isTrue: true,
            explanation: "Vrai. Les objets connectés (assistants vocaux, caméras, thermostats...) collectent en continu des données sur nos habitudes, notre présence, notre santé. Ces données peuvent être revendues à des tiers ou piratées si les mesures de sécurité sont insuffisantes."
          },
          {
            type: 'true-false',
            statement: "Le protocole Wi-Fi est le plus économe en énergie parmi tous les protocoles de communication domotiques.",
            isTrue: false,
            explanation: "Faux. Le Wi-Fi est au contraire le protocole le plus énergivore parmi les protocoles domotiques courants. Des protocoles comme le Bluetooth Low Energy (BLE) ou le Zigbee ont été spécialement conçus pour minimiser la consommation d'énergie, ce qui les rend adaptés aux capteurs fonctionnant sur batterie."
          },
          {
            type: 'true-false',
            statement: "La domotique peut contribuer à réaliser des économies d'énergie dans un logement.",
            isTrue: true,
            explanation: "Vrai. En automatisant le chauffage (thermostat intelligent), l'éclairage (extinction automatique) et les volets (optimisation de l'apport solaire), la domotique permet de réduire significativement la consommation énergétique d'un logement, pouvant atteindre 20 à 30 % d'économies selon les études."
          }
        ]
      }
    ]
  },
  {
    id: 'tech-4e-ch3',
    subjectId: 'technologie',
    grade: '4e',
    title: "Le fonctionnement d'un algorithme",
    description: "Comprendre la notion d'algorithme, ses structures de base et savoir lire et écrire des algorithmes simples",
    order: 3,
    lessons: [
      {
        id: 'tech-4e-ch3-l1',
        title: "Algorithmes : structures de base et programmation",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce qu'un algorithme ?",
            content: "Un algorithme est une suite finie et ordonnée d'instructions permettant de résoudre un problème ou d'accomplir une tâche.\n\nCaractéristiques d'un algorithme :\n- Fini : il doit se terminer après un nombre fini d'étapes\n- Non ambigu : chaque instruction doit être précise et sans ambiguïté\n- Efficace : il doit produire un résultat correct\n- Général : il doit fonctionner pour toutes les entrées valides du problème\n\nExemple de la vie quotidienne : une recette de cuisine est un algorithme !\n1. Faire bouillir de l'eau\n2. Ajouter les pâtes\n3. Attendre 10 minutes\n4. Égoutter\n5. Servir\n\nHistorique : le terme « algorithme » vient du nom du mathématicien perse Al-Khwarizmi (IXe siècle), dont le nom latinisé a donné « algorismus » puis « algorithme »."
          },
          {
            type: 'keypoint',
            title: "Les trois structures de base d'un algorithme",
            content: "Tout algorithme, aussi complexe soit-il, est construit à partir de seulement trois structures fondamentales :\n\n1. La séquence : les instructions sont exécutées l'une après l'autre, dans l'ordre.\n   Exemple :\n   DÉBUT\n     afficher(\"Bonjour\")\n     afficher(\"Comment vas-tu ?\")\n   FIN\n\n2. L'alternative (condition / si...alors...sinon) : une instruction est exécutée ou non selon une condition.\n   Exemple :\n   SI age >= 18 ALORS\n     afficher(\"Vous êtes majeur\")\n   SINON\n     afficher(\"Vous êtes mineur\")\n   FIN SI\n\n3. La boucle (répétition) : un bloc d'instructions est répété plusieurs fois.\n   Exemple (POUR) :\n   POUR i DE 1 À 5 FAIRE\n     afficher(i)\n   FIN POUR\n   → Affiche : 1, 2, 3, 4, 5\n\n   Exemple (TANT QUE) :\n   TANT QUE compteur < 10 FAIRE\n     compteur ← compteur + 1\n   FIN TANT QUE"
          },
          {
            type: 'definition',
            title: "Variables et types de données",
            content: "Une variable est un espace mémoire nommé qui stocke une valeur pouvant changer au cours de l'exécution du programme.\n\nDéclaration et affectation :\n- En algorithmique : age ← 15 (l'opérateur ← signifie « prend la valeur »)\n- En Python : age = 15\n- En Scratch : mettre age à 15\n\nTypes de données courants :\n- Entier (integer) : nombre entier → 42, -7, 0\n- Décimal (float) : nombre à virgule → 3.14, -0.5\n- Chaîne de caractères (string) : texte entre guillemets → \"Bonjour\", \"Paris\"\n- Booléen (boolean) : valeur logique vraie ou fausse → Vrai / Faux (True / False)\n\nOpérations sur les variables :\n- Arithmétiques : +, -, ×, ÷ (ou / en Python)\n- Comparaison : =, ≠, <, >, ≤, ≥\n- Logiques : ET (and), OU (or), NON (not)"
          },
          {
            type: 'keypoint',
            title: "Lire et écrire un algorithme en Python",
            content: "Python est un langage de programmation populaire, lisible et adapté aux débutants. Voici les correspondances entre l'algorithmique et Python :\n\nAfficher une valeur :\n  Algorithmique : afficher(\"Bonjour\")    →    Python : print(\"Bonjour\")\n\nDemander une entrée à l'utilisateur :\n  Python : prenom = input(\"Quel est ton prénom ? \")\n\nStructure conditionnelle :\n  Python :\n  if age >= 18:\n      print(\"Majeur\")\n  else:\n      print(\"Mineur\")\n\nBoucle POUR (répétition fixe) :\n  Python :\n  for i in range(1, 6):   # de 1 à 5\n      print(i)\n\nBoucle TANT QUE :\n  Python :\n  compteur = 0\n  while compteur < 10:\n      compteur = compteur + 1\n\nCommentaires (non exécutés, servent à expliquer le code) :\n  Python : # Ceci est un commentaire"
          },
          {
            type: 'example',
            title: "Algorithme complet : calcul d'une moyenne",
            content: "Problème : calculer la moyenne de trois notes saisies par l'utilisateur et indiquer si elle est suffisante (≥ 10).\n\nAlgorithme :\nDÉBUT\n  afficher(\"Saisissez trois notes :\")\n  note1 ← lire()\n  note2 ← lire()\n  note3 ← lire()\n  moyenne ← (note1 + note2 + note3) / 3\n  afficher(\"Votre moyenne est : \", moyenne)\n  SI moyenne >= 10 ALORS\n    afficher(\"Moyenne suffisante.\")\n  SINON\n    afficher(\"Moyenne insuffisante.\")\n  FIN SI\nFIN\n\nCode Python équivalent :\nnote1 = float(input(\"Note 1 : \"))\nnote2 = float(input(\"Note 2 : \"))\nnote3 = float(input(\"Note 3 : \"))\nmoyenne = (note1 + note2 + note3) / 3\nprint(\"Votre moyenne est :\", moyenne)\nif moyenne >= 10:\n    print(\"Moyenne suffisante.\")\nelse:\n    print(\"Moyenne insuffisante.\")"
          },
          {
            type: 'warning',
            title: "Erreurs courantes en algorithmique",
            content: "Les débutants font souvent les erreurs suivantes :\n\n1. Confondre = (comparaison) et ← (affectation) :\n   - age ← 15 : on stocke 15 dans la variable age (affectation)\n   - SI age = 15 ALORS : on compare age à 15 (test d'égalité)\n   En Python, on utilise = pour l'affectation et == pour la comparaison.\n\n2. Oublier d'initialiser les variables :\n   Si on écrit somme ← somme + 5 sans avoir initialisé somme à 0 avant, l'algorithme est erroné.\n\n3. Confondre POUR et TANT QUE :\n   - POUR : quand on connaît à l'avance le nombre de répétitions\n   - TANT QUE : quand on répète jusqu'à ce qu'une condition soit fausse\n\n4. Oublier les conditions d'arrêt d'une boucle TANT QUE → boucle infinie.\n\n5. L'indentation en Python est obligatoire (elle remplace les FIN SI, FIN POUR...). Une erreur d'indentation provoque un bug."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-4e-ch3-q1',
        title: "Quiz : Le fonctionnement d'un algorithme",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qu'est-ce qu'un algorithme ?",
            options: [
              "Un logiciel permettant de créer des sites web",
              "Une suite finie et ordonnée d'instructions permettant de résoudre un problème",
              "Un langage de programmation utilisé pour les jeux vidéo",
              "Un virus informatique auto-réplicant"
            ],
            correctAnswer: 1,
            explanation: "Un algorithme est une suite finie et ordonnée d'instructions permettant de résoudre un problème ou d'accomplir une tâche. Il doit être fini, non ambigu et efficace. Une recette de cuisine est un exemple d'algorithme de la vie quotidienne."
          },
          {
            id: 'q2',
            question: "Quelles sont les trois structures de base d'un algorithme ?",
            options: [
              "La variable, la fonction et le tableau",
              "La séquence, l'alternative et la boucle",
              "L'entrée, le traitement et la sortie",
              "Le début, le milieu et la fin"
            ],
            correctAnswer: 1,
            explanation: "Tout algorithme est construit à partir de trois structures fondamentales : la séquence (instructions exécutées dans l'ordre), l'alternative (si...alors...sinon) et la boucle (répétition). Ces trois structures suffisent pour programmer n'importe quel algorithme."
          },
          {
            id: 'q3',
            question: "En Python, quel symbole est utilisé pour tester si deux valeurs sont égales (comparaison) ?",
            options: ["=", ":=", "==", "=>"],
            correctAnswer: 2,
            explanation: "En Python, l'opérateur = est réservé à l'affectation (age = 15 stocke 15 dans la variable age). Pour tester l'égalité entre deux valeurs, on utilise == (double signe égal) : if age == 18: ... C'est une erreur très fréquente chez les débutants."
          },
          {
            id: 'q4',
            question: "Quelle structure répétitive utiliser quand on ne connaît pas à l'avance le nombre de répétitions ?",
            options: [
              "La boucle POUR (for)",
              "La structure conditionnelle SI...SINON",
              "La séquence",
              "La boucle TANT QUE (while)"
            ],
            correctAnswer: 3,
            explanation: "La boucle TANT QUE (while en Python) est utilisée quand on répète des instructions jusqu'à ce qu'une condition devienne fausse, sans connaître à l'avance le nombre de répétitions. La boucle POUR (for) est préférable quand on connaît le nombre exact de répétitions."
          },
          {
            id: 'q5',
            question: "Quel est le résultat de l'algorithme suivant ?\ncompteur ← 0\nPOUR i DE 1 À 4 FAIRE\n  compteur ← compteur + i\nFIN POUR\nafficher(compteur)",
            options: ["4", "10", "16", "0"],
            correctAnswer: 1,
            explanation: "La boucle additionne les valeurs de i de 1 à 4 : compteur = 0 + 1 + 2 + 3 + 4 = 10. Détail : i=1 → compteur=1 ; i=2 → compteur=3 ; i=3 → compteur=6 ; i=4 → compteur=10. L'algorithme calcule la somme des entiers de 1 à 4."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-4e-ch3-e1',
        title: "Vrai ou Faux : Les algorithmes",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Un algorithme doit toujours se terminer après un nombre fini d'étapes.",
            isTrue: true,
            explanation: "Vrai. Un algorithme doit obligatoirement être fini : il doit se terminer après un nombre fini d'étapes. Une boucle infinie (qui ne s'arrête jamais) est une erreur de programmation, sauf dans certains programmes spéciaux (systèmes d'exploitation, serveurs) qui sont conçus pour tourner en continu."
          },
          {
            type: 'true-false',
            statement: "En Python, l'opérateur = sert à la fois pour l'affectation et pour tester l'égalité entre deux valeurs.",
            isTrue: false,
            explanation: "Faux. En Python, = est réservé à l'affectation (age = 15) et == est utilisé pour tester l'égalité (if age == 15:). Utiliser = au lieu de == dans une condition est une erreur très courante qui provoque un bug (souvent une erreur de syntaxe ou un comportement inattendu)."
          },
          {
            type: 'true-false',
            statement: "La boucle POUR est plus adaptée que la boucle TANT QUE quand on connaît à l'avance le nombre de répétitions.",
            isTrue: true,
            explanation: "Vrai. La boucle POUR (for en Python) est idéale quand on connaît à l'avance le nombre de répétitions (ex. : répéter 10 fois, parcourir une liste). La boucle TANT QUE (while) est préférable quand on répète jusqu'à ce qu'une condition soit satisfaite, sans connaître le nombre de tours à l'avance."
          },
          {
            type: 'true-false',
            statement: "En Python, l'indentation (les espaces en début de ligne) est purement esthétique et n'a aucun effet sur l'exécution du programme.",
            isTrue: false,
            explanation: "Faux. En Python, l'indentation est obligatoire et fait partie de la syntaxe du langage. Elle délimite les blocs d'instructions (corps des conditions, des boucles, des fonctions...). Une erreur d'indentation provoque une erreur IndentationError et empêche l'exécution du programme."
          }
        ]
      }
    ]
  }
];
