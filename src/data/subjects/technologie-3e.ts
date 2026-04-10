import type { Chapter } from '../../types';

export const technologie3e: Chapter[] = [
  {
    id: 'tech-3e-ch1',
    subjectId: 'technologie',
    grade: '3e',
    title: "La modélisation et la simulation",
    description: "Comprendre la maquette numérique, le prototypage et la simulation dans la conception d'objets techniques",
    order: 1,
    lessons: [
      {
        id: 'tech-3e-ch1-l1',
        title: "Maquette numérique, prototypage et simulation",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce que la modélisation ?",
            content: "La modélisation consiste à créer une représentation simplifiée d'un objet, d'un phénomène ou d'un système réel, afin de mieux le comprendre, l'analyser ou le concevoir.\n\nUn modèle n'est pas la réalité : c'est une abstraction qui conserve les caractéristiques utiles à l'étude menée, en simplifiant ce qui n'est pas pertinent.\n\nDifférents types de modèles en technologie :\n- Le modèle géométrique (ou forme) : représentation des dimensions et de la forme d'un objet (dessin technique, modèle 3D).\n- Le modèle fonctionnel : représentation des fonctions d'un système (que fait-il ?).\n- Le modèle de comportement : représentation du comportement dynamique d'un système dans le temps (comment réagit-il à des sollicitations ?).\n- Le modèle de données : représentation de l'organisation et des flux d'informations."
          },
          {
            type: 'definition',
            title: "La maquette numérique (ou maquette 3D)",
            content: "La maquette numérique est une représentation tridimensionnelle d'un objet ou d'un bâtiment, créée à l'aide d'un logiciel de conception assistée par ordinateur (CAO).\n\nElle permet de :\n- Visualiser l'objet avant sa fabrication physique.\n- Tester l'assemblage des différentes pièces.\n- Détecter les conflits géométriques (pièces qui se chevauchent).\n- Réaliser des simulations (résistance mécanique, thermique, aérodynamique).\n- Générer automatiquement les plans de fabrication.\n- Préparer les fichiers pour la fabrication numérique (impression 3D, usinage CNC).\n\nLogiciels de CAO couramment utilisés :\n- En milieu scolaire : FreeCAD (libre), Onshape (en ligne), SolidWorks Éducation.\n- Dans l'industrie : CATIA, SolidWorks, Inventor, Creo, Fusion 360.\n\nLe BIM (Building Information Modeling) est la maquette numérique appliquée au bâtiment."
          },
          {
            type: 'keypoint',
            title: "La démarche de conception en technologie",
            content: "La conception d'un objet technique suit une démarche structurée :\n\n1. Expression du besoin : identifier ce que l'objet doit faire et pour qui.\n2. Analyse des fonctions : décomposer le besoin en fonctions de service (FS) et fonctions techniques (FT).\n3. Recherche de solutions : imaginer et comparer des solutions techniques possibles (créativité, cahier des charges).\n4. Modélisation : créer une maquette numérique 3D de la solution choisie.\n5. Simulation : tester virtuellement le comportement de l'objet (solidité, déplacement, consommation...).\n6. Prototypage : fabriquer un premier exemplaire physique (prototype) pour valider les choix.\n7. Fabrication en série : une fois le prototype validé, lancer la production.\n8. Communication : rédiger un dossier technique, présenter la solution.\n\nCette démarche est itérative : on revient en arrière si une étape révèle des problèmes."
          },
          {
            type: 'definition',
            title: "Le prototypage : du virtuel au physique",
            content: "Le prototype est le premier exemplaire physique d'un objet conçu, fabriqué pour valider les choix de conception avant la production en série.\n\nDifférents types de prototypes :\n- Le prototype d'aspect : vérifie l'esthétique et l'ergonomie (dimensions, forme, couleur).\n- Le prototype fonctionnel : vérifie que l'objet remplit bien ses fonctions.\n- Le prototype de présérie : proche de l'objet final, fabriqué avec les mêmes procédés qu'en production.\n\nLe prototypage rapide regroupe des techniques permettant de fabriquer rapidement un prototype à partir de fichiers numériques :\n- L'impression 3D (fabrication additive) : dépôt de couches successives de matière (plastique, résine, métal).\n- La découpe laser : découpe de pièces dans des plaques de matériau (bois, acrylique, carton).\n- L'usinage CNC (fraisage numérique) : enlèvement de matière contrôlé par ordinateur.\n\nLe prototypage rapide réduit considérablement le temps et le coût de développement."
          },
          {
            type: 'keypoint',
            title: "La simulation numérique",
            content: "La simulation consiste à faire fonctionner un modèle numérique pour prédire le comportement d'un système réel dans diverses conditions, sans avoir à construire de prototype physique.\n\nTypes de simulations courantes :\n- Simulation mécanique (calcul par éléments finis - FEM) : calcule les contraintes et déformations sous des charges. Permet de vérifier la résistance d'une pièce.\n- Simulation aérodynamique (CFD – Computational Fluid Dynamics) : simule l'écoulement de l'air autour d'un objet (carrosserie de voiture, aile d'avion).\n- Simulation thermique : analyse la distribution de la chaleur dans un système.\n- Simulation cinématique : analyse les mouvements et les trajectoires des pièces mobiles d'un mécanisme.\n- Simulation électrique : prédit le comportement d'un circuit électronique.\n\nAvantages de la simulation :\n- Économies importantes (pas besoin de fabriquer des prototypes coûteux).\n- Rapidité : les tests virtuels prennent des secondes ou des minutes.\n- Sécurité : on peut simuler des situations dangereuses sans risque.\n- Optimisation : on peut tester de nombreuses variantes rapidement."
          },
          {
            type: 'definition',
            title: "Le cahier des charges fonctionnel (CdCF)",
            content: "Le cahier des charges fonctionnel (CdCF) est un document qui décrit de façon précise les fonctions que doit remplir un objet technique, sans imposer de solution technique a priori.\n\nIl contient :\n- La description du besoin : à quoi sert l'objet, qui l'utilise, dans quel contexte ?\n- Les fonctions de service (FS) : ce que l'objet doit faire pour satisfaire le besoin de l'utilisateur.\n- Les contraintes : limitations imposées (budget, dimensions maximales, masse, matériaux autorisés, normes à respecter).\n- Les critères d'appréciation : comment mesurer si chaque fonction est bien remplie.\n- Les niveaux et les flexibilités : valeurs cibles et marges acceptables pour chaque critère.\n\nLe diagramme pieuvre (ou APTE) est un outil graphique qui représente les fonctions de service d'un objet en montrant les relations entre l'objet, l'utilisateur et les éléments du milieu environnant."
          },
          {
            type: 'warning',
            title: "Modèle numérique ≠ réalité physique",
            content: "Un modèle numérique est toujours une simplification de la réalité. Ses résultats dépendent :\n- De la qualité du modèle (hypothèses retenues, précision de la géométrie).\n- Des données d'entrée (propriétés des matériaux, conditions aux limites).\n- Des paramètres de calcul (taille du maillage en éléments finis).\n\nUne simulation peut donner des résultats erronés si le modèle n'est pas correctement paramétré. C'est pourquoi la validation expérimentale (tests physiques sur un prototype) reste indispensable, même après une simulation concluante.\n\nLe prototypage physique valide les hypothèses du modèle numérique : c'est la complémentarité entre le virtuel et le réel qui garantit la fiabilité d'un produit."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-3e-ch1-q1',
        title: "Quiz : La modélisation et la simulation",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Qu'est-ce qu'une maquette numérique en technologie ?",
            options: [
              "Un dessin à main levée de l'objet à concevoir.",
              "Une représentation 3D virtuelle d'un objet créée par un logiciel de CAO.",
              "Un prototype physique fabriqué en plastique.",
              "Un tableau de données décrivant les fonctions de l'objet."
            ],
            correctAnswer: 1,
            explanation: "Une maquette numérique est une représentation tridimensionnelle virtuelle d'un objet, créée à l'aide d'un logiciel de CAO (Conception Assistée par Ordinateur). Elle permet de visualiser, tester et simuler l'objet avant toute fabrication physique."
          },
          {
            id: 'q2',
            question: "Quel est l'avantage principal de la simulation numérique par rapport à la fabrication d'un prototype physique ?",
            options: [
              "La simulation donne toujours des résultats plus précis que les tests physiques.",
              "La simulation permet de tester virtuellement un objet, ce qui est plus rapide et moins coûteux.",
              "La simulation remplace définitivement le besoin de fabriquer des prototypes.",
              "La simulation est obligatoire avant toute mise en vente d'un produit."
            ],
            correctAnswer: 1,
            explanation: "La simulation numérique permet de tester le comportement d'un objet sans le fabriquer physiquement, ce qui est plus rapide et beaucoup moins coûteux. Elle ne remplace pas totalement les tests physiques : la validation expérimentale reste nécessaire pour confirmer les résultats de la simulation."
          },
          {
            id: 'q3',
            question: "Qu'est-ce que le prototypage rapide ?",
            options: [
              "Une méthode pour concevoir très vite un cahier des charges.",
              "L'ensemble des techniques (impression 3D, découpe laser...) permettant de fabriquer rapidement un prototype à partir de fichiers numériques.",
              "Un procédé de fabrication en grande série utilisant des robots.",
              "Un logiciel permettant d'accélérer la simulation numérique."
            ],
            correctAnswer: 1,
            explanation: "Le prototypage rapide désigne les techniques de fabrication qui permettent de passer rapidement d'un fichier numérique à un objet physique : impression 3D, découpe laser, usinage CNC. Ces techniques réduisent considérablement le temps et le coût de développement des prototypes."
          },
          {
            id: 'q4',
            question: "Quel document décrit les fonctions que doit remplir un objet technique, sans imposer de solution technique ?",
            options: [
              "Le rapport de simulation",
              "Le plan de fabrication",
              "Le cahier des charges fonctionnel (CdCF)",
              "La notice d'utilisation"
            ],
            correctAnswer: 2,
            explanation: "Le cahier des charges fonctionnel (CdCF) décrit les fonctions de service d'un objet (ce qu'il doit faire) ainsi que les contraintes à respecter, sans imposer de solution technique particulière. C'est la base de toute démarche de conception."
          },
          {
            id: 'q5',
            question: "Lors de la démarche de conception en technologie, à quelle étape le prototype physique est-il fabriqué ?",
            options: [
              "Avant la modélisation numérique, pour avoir une base de départ.",
              "Après la modélisation et la simulation, pour valider les choix de conception.",
              "Simultanément avec la simulation numérique.",
              "Uniquement après la fabrication en série."
            ],
            correctAnswer: 1,
            explanation: "Dans la démarche de conception, le prototype physique est fabriqué après la modélisation numérique et la simulation. Il sert à valider expérimentalement les choix de conception avant de lancer la production en série. La démarche suit l'ordre : besoin → modélisation → simulation → prototypage → fabrication."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-3e-ch1-e1',
        title: "Vrai ou Faux : La modélisation et le prototypage",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Un modèle numérique est une représentation exacte et complète de la réalité physique.",
            isTrue: false,
            explanation: "Faux. Un modèle numérique est toujours une simplification de la réalité. Il repose sur des hypothèses et des approximations. Ses résultats dépendent de la qualité du modèle et des données d'entrée. C'est pourquoi la validation expérimentale par des prototypes physiques reste indispensable."
          },
          {
            type: 'true-false',
            statement: "L'impression 3D est une technique de prototypage rapide qui dépose des couches successives de matière pour construire un objet.",
            isTrue: true,
            explanation: "Vrai. L'impression 3D (ou fabrication additive) construit un objet couche par couche à partir d'un fichier numérique. Elle peut utiliser différents matériaux (plastique PLA ou ABS, résine, métal). C'est l'une des techniques de prototypage rapide les plus répandues dans les établissements scolaires."
          },
          {
            type: 'true-false',
            statement: "La simulation par éléments finis (FEM) permet de calculer les contraintes et les déformations d'une pièce soumise à des charges.",
            isTrue: true,
            explanation: "Vrai. La simulation par éléments finis (FEM – Finite Element Method) découpe l'objet en petits éléments et calcule les contraintes mécaniques et les déformations pour chaque élément. Elle permet de vérifier la résistance d'une pièce et d'identifier les zones fragiles avant la fabrication."
          },
          {
            type: 'true-false',
            statement: "Le cahier des charges fonctionnel impose une solution technique précise que le concepteur doit respecter.",
            isTrue: false,
            explanation: "Faux. Le cahier des charges fonctionnel (CdCF) décrit les fonctions à remplir et les contraintes à respecter, mais il ne prescrit pas de solution technique particulière. L'objectif est de laisser la liberté au concepteur de trouver la meilleure solution pour satisfaire le besoin."
          }
        ]
      }
    ]
  }
];
