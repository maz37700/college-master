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
  },
  {
    id: 'tech-3e-ch2',
    subjectId: 'technologie',
    grade: '3e',
    title: "La programmation avec Python",
    description: "Découvrir les bases de la programmation en Python : variables, conditions, boucles et fonctions",
    order: 2,
    lessons: [
      {
        id: 'tech-3e-ch2-l1',
        title: "Introduction à la programmation Python",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce que la programmation et Python ?",
            content: "La programmation est l'art d'écrire des instructions compréhensibles par un ordinateur pour lui faire accomplir des tâches précises. Ces instructions sont écrites dans un langage de programmation.\n\nPython est l'un des langages de programmation les plus utilisés dans le monde :\n- Créé en 1991 par Guido van Rossum.\n- Langage interprété : les instructions sont exécutées ligne par ligne.\n- Syntaxe simple et lisible, idéale pour l'apprentissage.\n- Très utilisé dans la science des données, l'intelligence artificielle, le web, la robotique.\n- Gratuit et open source.\n\nUn programme Python est un fichier texte avec l'extension .py contenant des instructions que l'ordinateur exécute de haut en bas.\n\nPour afficher un message à l'écran :\nprint(\"Bonjour tout le monde !\")\n\nPour demander une information à l'utilisateur :\nprenom = input(\"Quel est ton prénom ? \")\nprint(\"Bonjour\", prenom, \"!\")"
          },
          {
            type: 'keypoint',
            title: "Les variables et les types de données",
            content: "Une variable est un espace de stockage en mémoire qui possède un nom et contient une valeur pouvant changer au cours du programme.\n\nEn Python, on crée une variable en lui affectant une valeur avec le signe = :\nage = 15\nnom = \"Alice\"\npi = 3.14159\nexamen_reussi = True\n\nLes types de données principaux en Python :\n- int (entier) : nombres entiers. Ex : age = 15\n- float (flottant) : nombres décimaux. Ex : note = 14.5\n- str (chaîne de caractères) : texte entre guillemets. Ex : prenom = \"Marie\"\n- bool (booléen) : True (vrai) ou False (faux). Ex : reussi = True\n- list (liste) : collection ordonnée d'éléments. Ex : notes = [12, 15, 9, 17]\n\nOpérations arithmétiques :\n+ addition, - soustraction, * multiplication, / division, // division entière, % modulo (reste), ** puissance\n\nExemples :\na = 10\nb = 3\nprint(a + b)   # affiche 13\nprint(a / b)   # affiche 3.333...\nprint(a // b)  # affiche 3\nprint(a % b)   # affiche 1\nprint(a ** b)  # affiche 1000"
          },
          {
            type: 'keypoint',
            title: "Les structures conditionnelles : if, elif, else",
            content: "Les structures conditionnelles permettent au programme d'exécuter des instructions différentes selon les conditions.\n\nSyntaxe Python (attention à l'indentation obligatoire !) :\nif condition1:\n    # instructions si condition1 est vraie\nelif condition2:\n    # instructions si condition2 est vraie\nelse:\n    # instructions si aucune condition n'est vraie\n\nOpérateurs de comparaison :\n== égal à, != différent de, > supérieur à, < inférieur à, >= supérieur ou égal, <= inférieur ou égal\n\nOpérateurs logiques : and (et), or (ou), not (non)\n\nExemple complet :\nnote = float(input(\"Entrez la note (sur 20) : \"))\nif note >= 10:\n    print(\"Admis(e) !\")\nelif note >= 8:\n    print(\"Rattrapage possible.\")\nelse:\n    print(\"Ajourné(e).\")\n\nL'indentation (décalage de 4 espaces) est obligatoire en Python pour délimiter les blocs d'instructions. Une erreur d'indentation provoque un bug."
          },
          {
            type: 'definition',
            title: "Les boucles : for et while",
            content: "Les boucles permettent de répéter des instructions plusieurs fois sans réécrire le code.\n\nBoucle for (pour un nombre connu de répétitions) :\nfor i in range(5):  # i prend les valeurs 0, 1, 2, 3, 4\n    print(\"Tour numéro\", i)\n\nrange(n) génère les entiers de 0 à n-1.\nrange(debut, fin) génère les entiers de debut à fin-1.\nrange(debut, fin, pas) génère avec un pas différent de 1.\n\nBoucle while (tant que une condition est vraie) :\ncompteur = 0\nwhile compteur < 5:\n    print(\"Compteur :\", compteur)\n    compteur = compteur + 1  # ou compteur += 1\n\nAttention avec while : si la condition ne devient jamais fausse, la boucle est infinie (plantage du programme).\n\nExemple pratique : calcul d'une moyenne :\nnotes = [12, 15, 8, 17, 14]\nsomme = 0\nfor note in notes:\n    somme = somme + note\nmoyenne = somme / len(notes)\nprint(\"Moyenne :\", moyenne)"
          },
          {
            type: 'keypoint',
            title: "Les fonctions : organiser et réutiliser le code",
            content: "Une fonction est un bloc d'instructions nommé qui effectue une tâche précise. Elle peut être appelée (exécutée) autant de fois que nécessaire.\n\nDéfinition d'une fonction en Python :\ndef nom_de_la_fonction(parametre1, parametre2):\n    \"\"\"Description de la fonction (docstring)\"\"\"\n    # instructions\n    return resultat\n\nExemple : fonction qui calcule l'aire d'un rectangle :\ndef aire_rectangle(longueur, largeur):\n    \"\"\"Calcule l'aire d'un rectangle.\"\"\"\n    aire = longueur * largeur\n    return aire\n\n# Appel de la fonction :\na = aire_rectangle(5, 3)\nprint(\"Aire :\", a, \"cm²\")  # affiche : Aire : 15 cm²\n\nFonctions Python utiles à connaître :\n- print() : afficher à l'écran\n- input() : lire une saisie de l'utilisateur\n- int(), float(), str() : convertir des types\n- len() : obtenir la longueur d'une liste ou d'une chaîne\n- range() : générer une séquence d'entiers\n- abs() : valeur absolue\n- max(), min() : maximum et minimum\n- round() : arrondir un nombre"
          },
          {
            type: 'warning',
            title: "Les erreurs fréquentes en Python à connaître",
            content: "Voici les erreurs les plus fréquentes rencontrées par les débutants en Python :\n\n1. Erreur d'indentation (IndentationError) : l'indentation doit être cohérente (4 espaces recommandés). Ne pas mélanger espaces et tabulations.\n\n2. Erreur de type (TypeError) : on essaie d'additionner un entier et une chaîne sans conversion.\n   Faux : print(\"Âge : \" + 15)  → erreur\n   Correct : print(\"Âge : \" + str(15))  ou  print(\"Âge :\", 15)\n\n3. Erreur de nom (NameError) : on utilise une variable qui n'a pas encore été définie.\n   Faux : print(resultat)  # resultat n'existe pas encore\n\n4. Erreur de division par zéro (ZeroDivisionError) : diviser par 0 provoque une erreur.\n   Toujours vérifier que le diviseur n'est pas 0 avant de diviser.\n\n5. Oublier les deux-points : après if, elif, else, for, while, def, il faut obligatoirement mettre :\n   Faux : if x > 0\n   Correct : if x > 0:\n\n6. Utiliser = au lieu de == dans une comparaison :\n   Faux (affectation) : if x = 5:\n   Correct (comparaison) : if x == 5:"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-3e-ch2-q1',
        title: "Quiz : La programmation Python",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle instruction Python permet d'afficher un message à l'écran ?",
            options: ["display()", "print()", "show()", "write()"],
            correctAnswer: 1,
            explanation: "En Python, la fonction print() permet d'afficher un texte ou la valeur d'une variable à l'écran (dans la console). Exemple : print(\"Bonjour !\") affiche le message Bonjour ! Les autres fonctions citées n'existent pas par défaut en Python standard."
          },
          {
            id: 'q2',
            question: "En Python, qu'affiche le code suivant ? a = 7  puis  b = 3  puis  print(a % b)",
            options: ["2", "2.33", "4", "1"],
            correctAnswer: 3,
            explanation: "L'opérateur % calcule le modulo, c'est-à-dire le reste de la division entière. 7 divisé par 3 donne 2 avec un reste de 1 (7 = 3 × 2 + 1). Donc 7 % 3 = 1. Le modulo est très utile pour tester si un nombre est pair (n % 2 == 0) ou pour des calculs cycliques."
          },
          {
            id: 'q3',
            question: "Que signifie l'indentation (les espaces en début de ligne) en Python ?",
            options: [
              "C'est purement esthétique, cela n'a aucun effet sur l'exécution.",
              "Elle délimite les blocs d'instructions (corps de if, boucles, fonctions) et est obligatoire.",
              "Elle indique les commentaires que Python doit ignorer.",
              "Elle sert à séparer les différentes variables du programme."
            ],
            correctAnswer: 1,
            explanation: "En Python, l'indentation est obligatoire et fonctionnelle : elle délimite les blocs d'instructions. Les instructions indentées après un if, un for, un while ou un def font partie de ce bloc. Une erreur d'indentation provoque une IndentationError qui empêche le programme de s'exécuter. C'est une particularité importante de Python par rapport à d'autres langages."
          },
          {
            id: 'q4',
            question: "Quelle est la différence entre une boucle for et une boucle while en Python ?",
            options: [
              "La boucle for s'exécute toujours exactement une fois, la boucle while peut s'exécuter plusieurs fois.",
              "La boucle for répète pour un nombre connu d'itérations, la boucle while répète tant qu'une condition est vraie.",
              "La boucle while est plus rapide que la boucle for pour les grandes quantités de données.",
              "Il n'y a aucune différence, les deux sont interchangeables dans tous les cas."
            ],
            correctAnswer: 1,
            explanation: "La boucle for est utilisée quand on connaît à l'avance le nombre d'itérations (ex : parcourir une liste, répéter N fois). La boucle while répète tant qu'une condition est vraie, sans nombre prédéfini d'itérations. Les deux peuvent techniquement être interconverties, mais le choix dépend de la situation pour un code plus clair."
          },
          {
            id: 'q5',
            question: "Que fait le mot-clé return dans une fonction Python ?",
            options: [
              "Il affiche la valeur à l'écran.",
              "Il répète la fonction depuis le début.",
              "Il renvoie une valeur au programme appelant et termine l'exécution de la fonction.",
              "Il supprime la variable de la mémoire."
            ],
            correctAnswer: 2,
            explanation: "Le mot-clé return met fin à l'exécution de la fonction et renvoie une valeur au code qui a appelé la fonction. Cette valeur peut être stockée dans une variable ou utilisée directement. Une fonction sans return renvoie None (rien). Ne pas confondre return avec print : return renvoie une valeur au programme, print l'affiche à l'écran."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-3e-ch2-e1',
        title: "Vrai ou Faux : La programmation Python",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "En Python, le signe = est utilisé pour comparer deux valeurs dans une condition if.",
            isTrue: false,
            explanation: "Faux. En Python, le signe = est l'opérateur d'affectation (pour donner une valeur à une variable) : age = 15. Pour comparer deux valeurs dans une condition, il faut utiliser le double égal == : if age == 15. Confondre = et == est l'une des erreurs les plus fréquentes des débutants et provoque un bug ou une SyntaxError."
          },
          {
            type: 'true-false',
            statement: "La fonction range(5) génère la séquence d'entiers 0, 1, 2, 3, 4.",
            isTrue: true,
            explanation: "Vrai. range(n) génère n entiers en commençant à 0 et en s'arrêtant à n-1. Donc range(5) génère 0, 1, 2, 3, 4 (5 valeurs, mais pas 5 lui-même). Pour obtenir 1, 2, 3, 4, 5, on écrit range(1, 6). Pour une boucle for i in range(5):, la variable i prend successivement les valeurs 0, 1, 2, 3 et 4."
          },
          {
            type: 'true-false',
            statement: "Une variable de type str (chaîne de caractères) peut contenir des chiffres.",
            isTrue: true,
            explanation: "Vrai. Une chaîne de caractères peut contenir n'importe quel caractère, y compris des chiffres. Exemple : code_postal = \"75001\" est de type str. Attention : \"15\" (str) n'est pas la même chose que 15 (int). On ne peut pas faire d'opérations arithmétiques directement sur des str contenant des chiffres : il faut les convertir avec int() ou float()."
          },
          {
            type: 'true-false',
            statement: "Une boucle while peut tourner indéfiniment (boucle infinie) si la condition n'est jamais rendue fausse.",
            isTrue: true,
            explanation: "Vrai. Une boucle while continue de s'exécuter tant que sa condition est True. Si la condition ne devient jamais False (par exemple si on oublie de modifier la variable de contrôle), le programme tourne indéfiniment et se bloque. C'est pourquoi il faut toujours s'assurer que la condition d'une boucle while finira par devenir False."
          }
        ]
      }
    ]
  },
  {
    id: 'tech-3e-ch3',
    subjectId: 'technologie',
    grade: '3e',
    title: "L'impact environnemental des objets techniques",
    description: "Analyser le cycle de vie des produits, leur empreinte écologique et les démarches d'écoconception",
    order: 3,
    lessons: [
      {
        id: 'tech-3e-ch3-l1',
        title: "Cycle de vie, empreinte environnementale et écoconception",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Le cycle de vie d'un objet technique",
            content: "Le cycle de vie d'un objet technique décrit toutes les étapes de son existence, depuis l'extraction des matières premières jusqu'à sa fin de vie.\n\nLes 5 grandes étapes du cycle de vie :\n1. Extraction des matières premières : minerais, pétrole, bois, eau... prélevés dans la nature.\n2. Fabrication : transformation des matières premières en composants, puis assemblage du produit.\n3. Transport et distribution : acheminement du produit depuis l'usine vers les points de vente, puis jusqu'au consommateur.\n4. Utilisation : phase durant laquelle le produit remplit sa fonction (peut durer de quelques mois à plusieurs décennies).\n5. Fin de vie : le produit est mis au rebut. Différentes options : réutilisation, réparation, recyclage des matériaux, valorisation énergétique (incinération), mise en décharge.\n\nChaque étape a un impact sur l'environnement : consommation d'énergie, émissions de gaz à effet de serre, consommation d'eau, production de déchets, pollution des sols et de l'air.\n\nL'Analyse du Cycle de Vie (ACV) est la méthode scientifique qui permet de quantifier et comparer ces impacts."
          },
          {
            type: 'keypoint',
            title: "L'empreinte carbone et l'empreinte écologique",
            content: "L'empreinte carbone mesure la quantité totale de gaz à effet de serre (GES) émis directement ou indirectement par une activité, un produit ou une personne. Elle s'exprime en kilogrammes ou tonnes équivalent CO₂ (kg CO₂ éq.).\n\nExemples d'empreinte carbone d'objets numériques :\n- Smartphone : environ 60 à 80 kg CO₂ éq. (dont 80 % lors de la fabrication)\n- Ordinateur portable : environ 300 à 400 kg CO₂ éq.\n- 1 heure de streaming vidéo : environ 36 g CO₂ éq.\n- 1 e-mail avec pièce jointe : environ 50 g CO₂ éq.\n\nL'empreinte écologique est une mesure plus large qui quantifie la surface de terre et de mer biologiquement productive nécessaire pour produire les ressources qu'une population consomme et pour absorber les déchets qu'elle génère. Elle s'exprime en hectares globaux (hag).\n\nBiocapacité mondiale disponible : environ 1,7 hag par personne.\nEmpreinte écologique moyenne d'un Français : environ 4,5 hag par personne.\n→ Il faudrait environ 2,7 planètes Terre si tout le monde vivait comme un Français."
          },
          {
            type: 'definition',
            title: "Les matières premières critiques et les ressources rares",
            content: "De nombreux objets techniques modernes contiennent des matières premières dont les réserves sont limitées ou dont l'extraction pose des problèmes éthiques et environnementaux.\n\nLes métaux rares dans les objets numériques :\n- Lithium (batteries de smartphones et voitures électriques) : principalement extrait en Amérique du Sud (triangle du lithium : Bolivie, Argentine, Chili).\n- Cobalt (batteries) : 60 % de la production mondiale vient de République démocratique du Congo.\n- Néodyme et dysprosium (aimants permanents des moteurs et haut-parleurs).\n- Tantale (condensateurs des téléphones).\n- Indium (écrans tactiles).\n- Terres rares : groupe de 17 éléments chimiques aux propriétés spéciales, dont la Chine contrôle 85 % de la production.\n\nProblèmes liés à l'extraction :\n- Pollution des sols et des nappes phréatiques.\n- Déforestation.\n- Conflits armés (minerais de guerre en Afrique centrale).\n- Travail des enfants dans certaines mines.\n- Émissions de CO₂ liées à l'exploitation.\n\nUn smartphone contient en moyenne plus de 50 éléments chimiques différents du tableau périodique."
          },
          {
            type: 'keypoint',
            title: "L'écoconception : concevoir en pensant à l'environnement",
            content: "L'écoconception est une démarche qui intègre les préoccupations environnementales dès la phase de conception d'un produit, en cherchant à réduire ses impacts sur tout son cycle de vie.\n\nPrincipes de l'écoconception :\n1. Réduire la quantité de matière utilisée (allègement des structures).\n2. Choisir des matériaux à faible impact : recyclés, recyclables, renouvelables, locaux.\n3. Optimiser la consommation d'énergie en phase d'utilisation.\n4. Faciliter la réparation et la maintenance (accès aux pièces, disponibilité des pièces détachées).\n5. Faciliter le démontage et le tri en fin de vie.\n6. Allonger la durée de vie du produit (robustesse, modularité, évolutivité).\n7. Limiter les emballages ou les rendre recyclables.\n\nExemples d'écoconception :\n- Smartphones modulaires et réparables (Fairphone).\n- Bouteilles en verre consignées (lavables et réutilisables).\n- Vêtements fabriqués à partir de bouteilles plastiques recyclées.\n- Ordinateurs conçus pour faciliter le remplacement de la batterie et des composants.\n- Mobilier en bois certifié FSC (gestion forestière durable)."
          },
          {
            type: 'definition',
            title: "Les déchets électroniques (DEEE) et le recyclage",
            content: "Les Déchets d'Équipements Électriques et Électroniques (DEEE ou e-déchets) sont l'une des catégories de déchets qui croît le plus rapidement dans le monde.\n\nChiffres clés :\n- 57,4 millions de tonnes de DEEE produits en 2021 dans le monde.\n- Seulement 17 % sont officiellement collectés et recyclés.\n- Le reste finit souvent dans des décharges sauvages, principalement en Afrique et en Asie.\n\nPourquoi recycler les DEEE ?\n- Récupérer des matières précieuses : une tonne de téléphones contient 100 fois plus d'or qu'une tonne de minerai.\n- Éviter la pollution : les DEEE contiennent des substances toxiques (plomb, mercure, cadmium, retardateurs de flamme bromés).\n- Réduire la pression sur les ressources naturelles.\n\nEn France, les DEEE doivent être déposés :\n- Dans les déchetteries (points de collecte).\n- En magasin lors de l'achat d'un nouvel appareil (reprise 1 pour 1).\n- Via les organismes agréés comme Ecologic, Ecosystem, Récylum.\n\nLa filière REP (Responsabilité Élargie du Producteur) oblige les fabricants à financer la collecte et le recyclage de leurs produits."
          },
          {
            type: 'warning',
            title: "L'obsolescence : programmée ou non ?",
            content: "L'obsolescence désigne le fait qu'un objet technique cesse d'être utilisé, même s'il fonctionne encore, car il est devenu inadapté ou moins performant par rapport aux nouveaux produits.\n\nDifférents types d'obsolescence :\n- Obsolescence technique : la panne naturelle en fin de vie.\n- Obsolescence fonctionnelle : l'objet est dépassé par les nouvelles technologies (ex. : lecteur de cassettes).\n- Obsolescence logicielle : les mises à jour logicielles ralentissent ou bloquent les anciens appareils (ex. : smartphones qui ne reçoivent plus les mises à jour iOS/Android).\n- Obsolescence esthétique : le produit passe de mode, même s'il fonctionne.\n- Obsolescence programmée : la durée de vie est délibérément limitée par le fabricant pour inciter au remplacement (pratique illégale en France depuis la loi de 2015).\n\nContre l'obsolescence :\n- La loi française oblige depuis 2021 les fabricants à afficher un indice de réparabilité (de 0 à 10) sur certains produits.\n- Le droit à la réparation est désormais encouragé au niveau européen.\n- Des services de réparation (Repair Café, ateliers de réparation) se développent."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'tech-3e-ch3-q1',
        title: "Quiz : L'impact environnemental des objets techniques",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle étape du cycle de vie d'un smartphone représente généralement la plus grande part de son empreinte carbone ?",
            options: [
              "L'utilisation quotidienne (recharge de la batterie).",
              "Le transport depuis l'usine jusqu'au magasin.",
              "La fabrication (extraction des matériaux, assemblage).",
              "La fin de vie et le recyclage."
            ],
            correctAnswer: 2,
            explanation: "Pour un smartphone, environ 70 à 80 % de l'empreinte carbone totale est générée lors de la phase de fabrication : extraction des matières premières rares, production des composants électroniques (puces, écran, batterie) et assemblage. C'est pourquoi allonger la durée de vie de son smartphone (en le réparant plutôt qu'en le remplaçant) est l'action la plus efficace pour réduire son impact."
          },
          {
            id: 'q2',
            question: "Que signifie l'acronyme DEEE ?",
            options: [
              "Déchets Écologiques et Environnementaux Étiquetés",
              "Déchets d'Équipements Électriques et Électroniques",
              "Directive Européenne sur l'Économie de l'Énergie",
              "Données sur l'Empreinte Écologique des Entreprises"
            ],
            correctAnswer: 1,
            explanation: "DEEE signifie Déchets d'Équipements Électriques et Électroniques (appelés aussi e-déchets). Cette catégorie comprend tous les appareils électriques ou électroniques en fin de vie : téléphones, ordinateurs, télévisions, électroménager... Ils doivent être déposés dans des points de collecte spéciaux (déchetteries, magasins) et non jetés dans les poubelles ordinaires."
          },
          {
            id: 'q3',
            question: "Qu'est-ce que l'écoconception d'un produit ?",
            options: [
              "Concevoir un produit uniquement à partir de matériaux naturels.",
              "Intégrer les préoccupations environnementales dès la phase de conception pour réduire l'impact sur tout le cycle de vie.",
              "Calculer le prix de revient d'un produit en tenant compte du coût de son recyclage.",
              "Concevoir un produit qui ne consomme pas d'électricité pendant son utilisation."
            ],
            correctAnswer: 1,
            explanation: "L'écoconception est une démarche globale qui intègre les considérations environnementales dès les premières phases de conception d'un produit. Elle vise à réduire les impacts sur l'ensemble du cycle de vie : choix des matériaux, procédés de fabrication, consommation d'énergie, facilité de réparation et de recyclage. C'est une approche préventive plutôt que corrective."
          },
          {
            id: 'q4',
            question: "Pourquoi le cobalt utilisé dans les batteries est-il considéré comme une ressource problématique ?",
            options: [
              "Il est extrêmement abondant et peu coûteux, ce qui crée une dépendance économique.",
              "Il est principalement extrait en République démocratique du Congo, dans des conditions souvent dangereuses, dont par des enfants.",
              "Son extraction génère uniquement du CO₂, sans autres pollutions.",
              "Il est produit exclusivement dans les pays développés, créant des inégalités commerciales."
            ],
            correctAnswer: 1,
            explanation: "Le cobalt, indispensable aux batteries lithium-ion des smartphones et des voitures électriques, est extrait à 60 % en République démocratique du Congo. Les conditions d'extraction sont souvent précaires et dangereuses, et certaines mines emploient des enfants. Cette dépendance géographique crée aussi des risques d'approvisionnement pour l'industrie technologique mondiale."
          },
          {
            id: 'q5',
            question: "Qu'est-ce que l'indice de réparabilité affiché en France sur certains produits électroniques depuis 2021 ?",
            options: [
              "Un score de 0 à 10 indiquant la facilité avec laquelle un produit peut être réparé.",
              "Le nombre d'années de garantie légale offertes par le fabricant.",
              "Le pourcentage de matériaux recyclés utilisés dans la fabrication du produit.",
              "La note de consommation énergétique du produit (de A à G)."
            ],
            correctAnswer: 0,
            explanation: "L'indice de réparabilité est une note de 0 à 10 que les fabricants doivent afficher sur certains produits électroniques (smartphones, ordinateurs, télévisions, lave-linge...) vendus en France depuis le 1er janvier 2021. Plus la note est élevée, plus le produit est facile à réparer (accès aux pièces détachées, disponibilité des informations techniques, démontabilité). Cela aide les consommateurs à choisir des produits durables."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'tech-3e-ch3-e1',
        title: "Vrai ou Faux : L'impact environnemental des objets techniques",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le cycle de vie d'un objet technique commence à sa fabrication et se termine à son achat par le consommateur.",
            isTrue: false,
            explanation: "Faux. Le cycle de vie commence bien avant la fabrication, dès l'extraction des matières premières (minerais, pétrole, bois...), et se prolonge bien après la vente, en incluant les phases d'utilisation (qui peut durer des années) et de fin de vie (réutilisation, réparation, recyclage, mise en décharge). Prendre en compte l'intégralité du cycle de vie est essentiel pour évaluer l'impact environnemental réel d'un produit."
          },
          {
            type: 'true-false',
            statement: "L'obsolescence programmée est une pratique illégale en France depuis la loi du 17 août 2015 sur la transition énergétique.",
            isTrue: true,
            explanation: "Vrai. La France a été l'un des premiers pays à interdire légalement l'obsolescence programmée. La loi du 17 août 2015 relative à la transition énergétique pour la croissance verte l'a définie comme un délit passible de 2 ans d'emprisonnement et 300 000 euros d'amende (pouvant aller jusqu'à 5 % du chiffre d'affaires). Cependant, prouver qu'une panne est délibérément programmée reste difficile en pratique."
          },
          {
            type: 'true-false',
            statement: "Recycler un téléphone usagé n'est pas intéressant car les matériaux récupérés ont peu de valeur.",
            isTrue: false,
            explanation: "Faux. Le recyclage des téléphones est très intéressant car ils contiennent des métaux précieux à haute concentration : or, argent, palladium, cobalt, cuivre... Une tonne de téléphones recyclés contient environ 100 fois plus d'or qu'une tonne de minerai. De plus, le recyclage évite l'extraction de nouvelles ressources et réduit la pollution liée aux déchets électroniques toxiques."
          },
          {
            type: 'true-false',
            statement: "L'écoconception vise uniquement à réduire la consommation d'énergie d'un produit pendant son utilisation.",
            isTrue: false,
            explanation: "Faux. L'écoconception a une approche globale sur l'ensemble du cycle de vie : elle porte sur le choix des matériaux, les procédés de fabrication, la réduction des emballages, la facilité de réparation et de démontage, la durée de vie, et la recyclabilité en fin de vie. Réduire la consommation d'énergie en phase d'utilisation est seulement l'un de ses nombreux objectifs."
          }
        ]
      }
    ]
  }
];
