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
  }
];
