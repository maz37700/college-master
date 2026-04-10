import type { Chapter } from '../../types';

export const maths4e: Chapter[] = [
  {
    id: 'ma-4e-ch1',
    subjectId: 'maths',
    grade: '4e',
    title: 'Le théorème de Pythagore',
    description: 'Comprendre et appliquer le théorème de Pythagore dans les triangles rectangles',
    order: 1,
    lessons: [
      {
        id: 'ma-4e-ch1-l1',
        title: 'Le théorème de Pythagore et sa réciproque',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Théorème de Pythagore',
            content: "Dans un triangle rectangle, le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés (les cathètes).\n\nSi ABC est un triangle rectangle en A, alors : BC² = AB² + AC²"
          },
          {
            type: 'keypoint',
            title: "Vocabulaire essentiel",
            content: "- L'hypoténuse est le côté opposé à l'angle droit. C'est TOUJOURS le plus long côté.\n- Les deux autres côtés s'appellent les cathètes.\n- L'angle droit est souvent repéré par un petit carré sur le schéma."
          },
          {
            type: 'example',
            title: 'Calcul de l\'hypoténuse',
            content: "Triangle rectangle en A avec AB = 3 cm et AC = 4 cm.\n\nOn cherche BC (hypoténuse) :\nBC² = AB² + AC²\nBC² = 3² + 4²\nBC² = 9 + 16\nBC² = 25\nBC = √25 = 5 cm"
          },
          {
            type: 'example',
            title: "Calcul d'une cathète",
            content: "Triangle rectangle en A avec BC = 10 cm et AB = 6 cm.\n\nOn cherche AC :\nBC² = AB² + AC²\n10² = 6² + AC²\n100 = 36 + AC²\nAC² = 100 - 36 = 64\nAC = √64 = 8 cm"
          },
          {
            type: 'keypoint',
            title: 'Réciproque du théorème de Pythagore',
            content: "Si dans un triangle on a : (grand côté)² = (côté 1)² + (côté 2)², alors ce triangle est rectangle.\n\nExemple : Triangle avec des côtés 5 cm, 12 cm, 13 cm.\n13² = 169 et 5² + 12² = 25 + 144 = 169.\nDonc 13² = 5² + 12², le triangle est rectangle."
          },
          {
            type: 'warning',
            title: 'Erreurs fréquentes',
            content: "- L'hypoténuse est TOUJOURS en face de l'angle droit, c'est le plus grand côté.\n- On ne peut pas appliquer le théorème sans vérifier d'abord qu'il y a un angle droit.\n- Ne pas oublier de prendre la racine carrée à la fin : BC² = 25, donc BC = 5 (et non 25)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-4e-ch1-q1',
        title: 'Quiz : Le théorème de Pythagore',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans un triangle rectangle en B avec AB = 6 cm et BC = 8 cm, quelle est la longueur de AC (hypoténuse) ?",
            options: ['14 cm', '10 cm', '100 cm', '√14 cm'],
            correctAnswer: 1,
            explanation: "AC² = AB² + BC² = 6² + 8² = 36 + 64 = 100. Donc AC = √100 = 10 cm."
          },
          {
            id: 'q2',
            question: "Dans un triangle rectangle en C, si AB = 13 cm et BC = 5 cm, quelle est la longueur de AC ?",
            options: ['12 cm', '8 cm', '18 cm', '√194 cm'],
            correctAnswer: 0,
            explanation: "AB est l'hypoténuse (côté opposé à l'angle droit en C). AB² = AC² + BC² → 13² = AC² + 5² → 169 = AC² + 25 → AC² = 144 → AC = 12 cm."
          },
          {
            id: 'q3',
            question: "Un triangle a des côtés mesurant 7 cm, 24 cm et 25 cm. Est-il rectangle ?",
            options: ['Oui, car 7 + 24 = 25 + 6', 'Non, car les côtés ne conviennent pas', 'Oui, car 25² = 7² + 24²', 'On ne peut pas savoir'],
            correctAnswer: 2,
            explanation: "25² = 625 et 7² + 24² = 49 + 576 = 625. Comme 25² = 7² + 24², par la réciproque du théorème de Pythagore, le triangle est rectangle."
          },
          {
            id: 'q4',
            question: "Dans un triangle rectangle, quel est toujours le côté le plus long ?",
            options: ['La cathète opposée', "L'hypoténuse", 'La médiane', "L'altitude"],
            correctAnswer: 1,
            explanation: "L'hypoténuse est le côté opposé à l'angle droit. Elle est toujours le côté le plus long dans un triangle rectangle."
          },
          {
            id: 'q5',
            question: "Si AC² = 9 + 16, quelle est la valeur de AC ?",
            options: ['25 cm', '5 cm', '√7 cm', '7 cm'],
            correctAnswer: 1,
            explanation: "AC² = 9 + 16 = 25. Donc AC = √25 = 5 cm. Il ne faut pas oublier de prendre la racine carrée."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-4e-ch1-e1',
        title: 'Vrai ou Faux : Le théorème de Pythagore',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Dans un triangle rectangle en A, on a toujours BC² = AB² + AC².",
            isTrue: true,
            explanation: "Oui, BC est l'hypoténuse (côté opposé à l'angle droit en A). Le théorème de Pythagore donne : BC² = AB² + AC²."
          },
          {
            type: 'true-false',
            statement: "L'hypoténuse est l'un des deux côtés qui forment l'angle droit.",
            isTrue: false,
            explanation: "L'hypoténuse est le côté OPPOSÉ à l'angle droit, pas un de ceux qui le forment. Les côtés formant l'angle droit s'appellent les cathètes."
          },
          {
            type: 'true-false',
            statement: "Un triangle dont les côtés mesurent 3 cm, 4 cm et 5 cm est rectangle.",
            isTrue: true,
            explanation: "5² = 25 et 3² + 4² = 9 + 16 = 25. Comme 5² = 3² + 4², par la réciproque de Pythagore, ce triangle est bien rectangle."
          },
          {
            type: 'true-false',
            statement: "On peut appliquer le théorème de Pythagore à n'importe quel triangle.",
            isTrue: false,
            explanation: "Le théorème de Pythagore ne s'applique qu'aux triangles rectangles. Il faut toujours vérifier la présence d'un angle droit avant de l'utiliser."
          }
        ]
      }
    ]
  }
,
  {
    id: 'ma-4e-ch2',
    subjectId: 'maths',
    grade: '4e',
    title: 'Le théorème de Thalès',
    description: 'Comprendre et appliquer le théorème de Thalès pour calculer des longueurs et démontrer des parallélismes',
    order: 2,
    lessons: [
      {
        id: 'ma-4e-ch2-l1',
        title: 'Le théorème de Thalès et sa réciproque',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Théorème de Thalès',
            content: "Si deux droites sont coupées par deux droites parallèles, alors les rapports des longueurs des segments correspondants sont égaux.\n\nCadre classique : Dans un triangle OAB, si une droite parallèle à (AB) coupe [OA] en M et [OB] en N, alors :\nOM/OA = ON/OB = MN/AB"
          },
          {
            type: 'keypoint',
            title: 'Configuration de Thalès (triangle)',
            content: "Configuration typique :\n- O est le sommet du triangle.\n- M est sur [OA] et N est sur [OB].\n- (MN) est parallèle à (AB).\n\nOn obtient alors les égalités de rapports :\nOM/OA = ON/OB = MN/AB\n\nOn peut aussi écrire : OM/MA = ON/NB (rapports entre les segments complémentaires)."
          },
          {
            type: 'example',
            title: 'Calcul de longueur avec Thalès',
            content: "Dans un triangle OAB, (MN) est parallèle à (AB) avec M sur [OA] et N sur [OB].\nDonnées : OA = 8 cm, OM = 6 cm, OB = 12 cm.\n\nOn cherche ON :\nOM/OA = ON/OB\n6/8 = ON/12\nON = (6 × 12) / 8\nON = 72 / 8\nON = 9 cm"
          },
          {
            type: 'keypoint',
            title: 'Réciproque du théorème de Thalès',
            content: "Si M est sur [OA] et N est sur [OB] tels que :\nOM/OA = ON/OB\nalors la droite (MN) est parallèle à la droite (AB).\n\nLa réciproque permet de DÉMONTRER qu'une droite est parallèle à une autre en vérifiant l'égalité des rapports."
          },
          {
            type: 'keypoint',
            title: 'Configuration de Thalès (papillon)',
            content: "Dans la configuration dite « en papillon » (ou sablier), deux droites sécantes se coupent en O, avec A et A' d'un côté, B et B' de l'autre.\nSi (AB) ∥ (A'B'), alors :\nOA/OA' = OB/OB' = AB/A'B'\n\nAttention : les segments sont pris dans le même sens (A et A' du même côté de O)."
          },
          {
            type: 'warning',
            title: 'Erreurs fréquentes',
            content: "1. Ne pas confondre Thalès avec Pythagore : Thalès s'applique dans une configuration de parallèles, Pythagore dans un triangle rectangle.\n2. Vérifier que les droites sont bien parallèles avant d'appliquer le théorème.\n3. Ne pas inverser les rapports : OM/OA = ON/OB (et non OM/ON = OA/OB).\n4. Dans la configuration en papillon, veiller à bien identifier quels points sont homologues."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-4e-ch2-q1',
        title: 'Quiz : Le théorème de Thalès',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans un triangle OAB, (MN) ∥ (AB) avec M sur [OA] et N sur [OB]. Si OM = 4 cm, OA = 10 cm et OB = 15 cm, quelle est la longueur ON ?",
            options: ['6 cm', '8 cm', '37,5 cm', '5 cm'],
            correctAnswer: 0,
            explanation: "Par le théorème de Thalès : OM/OA = ON/OB → 4/10 = ON/15 → ON = (4 × 15)/10 = 60/10 = 6 cm."
          },
          {
            id: 'q2',
            question: "Dans un triangle OAB avec (MN) ∥ (AB), M sur [OA] et N sur [OB], quelle égalité est correcte ?",
            options: [
              'OM/MN = OA/AB',
              'OM/OA = ON/OB',
              'OM/OB = ON/OA',
              'OM + ON = OA + OB'
            ],
            correctAnswer: 1,
            explanation: "Le théorème de Thalès donne l'égalité des rapports : OM/OA = ON/OB = MN/AB. Le rapport OM/OA = ON/OB est la formulation correcte."
          },
          {
            id: 'q3',
            question: "À quoi sert la réciproque du théorème de Thalès ?",
            options: [
              "À calculer une hypoténuse",
              "À démontrer qu'une droite est parallèle à une autre",
              "À trouver l'aire d'un triangle",
              "À calculer un angle"
            ],
            correctAnswer: 1,
            explanation: "La réciproque du théorème de Thalès permet de démontrer le parallélisme de deux droites. Si OM/OA = ON/OB, alors (MN) est parallèle à (AB)."
          },
          {
            id: 'q4',
            question: "Dans un triangle OAB avec (MN) ∥ (AB), on a OM = 3, MA = 2 et OB = 10. Quelle est la longueur ON ?",
            options: ['4 cm', '6 cm', '3 cm', '5 cm'],
            correctAnswer: 1,
            explanation: "OA = OM + MA = 3 + 2 = 5. Par Thalès : OM/OA = ON/OB → 3/5 = ON/10 → ON = (3 × 10)/5 = 6 cm."
          },
          {
            id: 'q5',
            question: "Le théorème de Thalès s'applique-t-il à n'importe quelle figure géométrique ?",
            options: [
              "Oui, à toutes les figures",
              "Non, seulement aux triangles rectangles",
              "Non, il faut une configuration avec des droites parallèles",
              "Oui, mais uniquement avec des cercles"
            ],
            correctAnswer: 2,
            explanation: "Le théorème de Thalès s'applique dans une configuration spécifique : deux droites sécantes coupées par deux droites parallèles. Il n'est pas limité aux triangles rectangles, mais requiert impérativement des parallèles."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-4e-ch2-e1',
        title: 'Vrai ou Faux : Le théorème de Thalès',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Dans la configuration de Thalès, si (MN) ∥ (AB), alors OM/OA = ON/OB.",
            isTrue: true,
            explanation: "C'est exactement l'énoncé du théorème de Thalès. L'égalité des rapports OM/OA = ON/OB = MN/AB est garantie dès que (MN) est parallèle à (AB)."
          },
          {
            type: 'true-false',
            statement: "Le théorème de Thalès et le théorème de Pythagore s'appliquent dans les mêmes situations.",
            isTrue: false,
            explanation: "Non, ce sont deux théorèmes différents. Pythagore s'applique dans les triangles rectangles pour relier les longueurs des côtés. Thalès s'applique dans une configuration de droites parallèles pour établir des rapports de longueurs."
          },
          {
            type: 'true-false',
            statement: "La réciproque du théorème de Thalès permet de démontrer qu'une droite est parallèle à une autre.",
            isTrue: true,
            explanation: "Oui, si on vérifie l'égalité des rapports OM/OA = ON/OB, alors on peut conclure, par la réciproque de Thalès, que (MN) est parallèle à (AB)."
          },
          {
            type: 'true-false',
            statement: "Dans un triangle OAB, si (MN) ∥ (AB) et OM = OA, alors ON = OB.",
            isTrue: true,
            explanation: "Si OM = OA, le rapport OM/OA = 1. Par Thalès, ON/OB = 1 aussi, donc ON = OB. Cela signifie que M coïncide avec A et N avec B."
          }
        ]
      }
    ]
  },
  {
    id: 'ma-4e-ch3',
    subjectId: 'maths',
    grade: '4e',
    title: 'Les puissances et l\'écriture scientifique',
    description: "Maîtriser les puissances d'un nombre, leurs propriétés et l'écriture scientifique",
    order: 3,
    lessons: [
      {
        id: 'ma-4e-ch3-l1',
        title: "Les puissances d'un nombre et la notation scientifique",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Puissance d'un nombre",
            content: "Pour tout nombre a et tout entier naturel n ≥ 2 :\naⁿ = a × a × a × ... × a (n facteurs)\n\nExemples :\n- 3⁴ = 3 × 3 × 3 × 3 = 81\n- 10³ = 10 × 10 × 10 = 1 000\n- 2⁵ = 32\n\nConventions : a¹ = a et a⁰ = 1 (pour a ≠ 0)."
          },
          {
            type: 'keypoint',
            title: 'Les puissances négatives',
            content: "Pour tout nombre a ≠ 0 et tout entier n :\na⁻ⁿ = 1/aⁿ\n\nExemples :\n- 10⁻³ = 1/10³ = 1/1 000 = 0,001\n- 2⁻¹ = 1/2 = 0,5\n- 10⁻⁶ = 0,000 001 (un millionième)\n\nLes puissances négatives de 10 permettent d'écrire de très petits nombres."
          },
          {
            type: 'keypoint',
            title: 'Propriétés des puissances (même base)',
            content: "Pour tout a ≠ 0 et tous entiers m et n :\n1. Produit : aᵐ × aⁿ = aᵐ⁺ⁿ\n   Ex : 10³ × 10⁴ = 10⁷\n\n2. Quotient : aᵐ ÷ aⁿ = aᵐ⁻ⁿ\n   Ex : 10⁵ ÷ 10² = 10³\n\n3. Puissance d'une puissance : (aᵐ)ⁿ = aᵐˣⁿ\n   Ex : (10²)³ = 10⁶\n\n4. Puissance d'un produit : (a × b)ⁿ = aⁿ × bⁿ\n   Ex : (2 × 3)⁴ = 2⁴ × 3⁴ = 16 × 81 = 1 296"
          },
          {
            type: 'keypoint',
            title: "L'écriture scientifique",
            content: "Un nombre est en écriture scientifique (ou notation scientifique) quand il est de la forme :\na × 10ⁿ\noù 1 ≤ a < 10 et n est un entier relatif.\n\nExemples :\n- 3 400 000 = 3,4 × 10⁶\n- 0,000 52 = 5,2 × 10⁻⁴\n- 299 792 458 ≈ 3 × 10⁸ (vitesse de la lumière en m/s)\n\nL'écriture scientifique est très utile en sciences pour manipuler des très grands ou très petits nombres."
          },
          {
            type: 'example',
            title: "Passer en écriture scientifique",
            content: "Écrire 0,000 045 6 en notation scientifique :\n→ On déplace la virgule pour obtenir un nombre entre 1 et 10 : 4,56\n→ On a déplacé la virgule de 5 rangs vers la droite, donc on multiplie par 10⁻⁵.\n→ 0,000 045 6 = 4,56 × 10⁻⁵\n\nÉcrire 78 500 en notation scientifique :\n→ 7,85 (entre 1 et 10)\n→ On a déplacé la virgule de 4 rangs vers la gauche, donc on multiplie par 10⁴.\n→ 78 500 = 7,85 × 10⁴"
          },
          {
            type: 'warning',
            title: 'Erreurs à éviter',
            content: "1. Ne pas confondre la base et l'exposant : dans 2⁵, la base est 2 et l'exposant est 5. On calcule 2 × 2 × 2 × 2 × 2 = 32, et non 2 × 5 = 10.\n2. aⁿ × aᵐ = aⁿ⁺ᵐ (on additionne les exposants), on ne les multiplie pas.\n3. En notation scientifique, la partie décimale doit être entre 1 et 10 : 13 × 10⁴ est incorrect (il faut écrire 1,3 × 10⁵)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-4e-ch3-q1',
        title: "Quiz : Les puissances et l'écriture scientifique",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la valeur de 2⁵ ?",
            options: ['10', '25', '32', '16'],
            correctAnswer: 2,
            explanation: "2⁵ = 2 × 2 × 2 × 2 × 2 = 32. Il ne faut pas confondre avec 2 × 5 = 10, ce qui serait une erreur classique."
          },
          {
            id: 'q2',
            question: "Quelle est l'écriture scientifique de 0,000 34 ?",
            options: ['34 × 10⁻⁵', '3,4 × 10⁻⁴', '0,34 × 10⁻³', '3,4 × 10⁴'],
            correctAnswer: 1,
            explanation: "0,000 34 = 3,4 × 10⁻⁴. On déplace la virgule de 4 rangs vers la droite pour obtenir 3,4 (entre 1 et 10), d'où l'exposant -4."
          },
          {
            id: 'q3',
            question: "En utilisant les propriétés des puissances, quelle est la simplification de 10³ × 10⁴ ?",
            options: ['10¹²', '10⁷', '10¹', '100⁷'],
            correctAnswer: 1,
            explanation: "Lorsqu'on multiplie des puissances de même base, on additionne les exposants : 10³ × 10⁴ = 10³⁺⁴ = 10⁷."
          },
          {
            id: 'q4',
            question: "Que vaut 5⁻² ?",
            options: ['-25', '-10', '1/25', '25'],
            correctAnswer: 2,
            explanation: "5⁻² = 1/5² = 1/25. Un exposant négatif indique l'inverse de la puissance positive correspondante."
          },
          {
            id: 'q5',
            question: "Lequel de ces nombres est correctement écrit en notation scientifique ?",
            options: ['15 × 10³', '0,7 × 10⁵', '1,4 × 10⁻³', '23,5 × 10²'],
            correctAnswer: 2,
            explanation: "En notation scientifique, la partie décimale doit être entre 1 et 10. Seul 1,4 × 10⁻³ respecte cette condition (1 ≤ 1,4 < 10). Les autres ont des parties décimales hors de cet intervalle."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-4e-ch3-e1',
        title: "Vrai ou Faux : Les puissances et l'écriture scientifique",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "10⁻³ = 0,001",
            isTrue: true,
            explanation: "10⁻³ = 1/10³ = 1/1 000 = 0,001. Les puissances négatives de 10 permettent d'exprimer des fractions décimales."
          },
          {
            type: 'true-false',
            statement: "Pour multiplier deux puissances de même base, on multiplie les exposants.",
            isTrue: false,
            explanation: "Non, on ADDITIONNE les exposants : aᵐ × aⁿ = aᵐ⁺ⁿ. Multiplier les exposants serait la règle pour la puissance d'une puissance : (aᵐ)ⁿ = aᵐˣⁿ."
          },
          {
            type: 'true-false',
            statement: "6,02 × 10²³ est un nombre en écriture scientifique correcte.",
            isTrue: true,
            explanation: "Oui, car 6,02 est bien compris entre 1 et 10. C'est d'ailleurs le nombre d'Avogadro, très utilisé en chimie, qui représente le nombre de particules dans une mole de matière."
          },
          {
            type: 'true-false',
            statement: "a⁰ = 0 pour tout nombre a.",
            isTrue: false,
            explanation: "Non, a⁰ = 1 pour tout nombre a différent de 0 (par convention). Par exemple : 5⁰ = 1, 100⁰ = 1, (-3)⁰ = 1."
          },
          {
            type: 'true-false',
            statement: "L'écriture scientifique est utile pour représenter de très grands ou de très petits nombres de façon compacte.",
            isTrue: true,
            explanation: "Exactement. La notation scientifique permet d'écrire des nombres comme la vitesse de la lumière (≈ 3 × 10⁸ m/s) ou le diamètre d'un atome (≈ 10⁻¹⁰ m) de façon lisible et manipulable."
          }
        ]
      }
    ]
  },
  {
    id: 'ma-4e-ch4',
    subjectId: 'maths',
    grade: '4e',
    title: 'Les équations du 1er degré',
    description: "Résoudre des équations du premier degré à une inconnue et les appliquer à des problèmes concrets",
    order: 4,
    lessons: [
      {
        id: 'ma-4e-ch4-l1',
        title: 'Résoudre des équations du premier degré à une inconnue',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Équation du premier degré',
            content: "Une équation du premier degré à une inconnue est une égalité de la forme :\nax + b = c\noù a, b et c sont des nombres réels et a ≠ 0, et x est l'inconnue.\n\nExemples : 3x + 5 = 14 ; 2x - 7 = x + 1 ; 5(x - 3) = 20"
          },
          {
            type: 'keypoint',
            title: 'Règles de résolution',
            content: "Principe fondamental : on peut effectuer la même opération des deux côtés de l'égalité sans la modifier.\n\nRègles :\n1. On peut ajouter ou soustraire un même nombre des deux membres.\n2. On peut multiplier ou diviser les deux membres par un même nombre non nul.\n\nObjectif : isoler l'inconnue x d'un côté de l'égalité."
          },
          {
            type: 'example',
            title: 'Exemple 1 : équation simple',
            content: "Résoudre : 3x + 5 = 14\n\nÉtape 1 : Soustraire 5 des deux membres\n3x + 5 - 5 = 14 - 5\n3x = 9\n\nÉtape 2 : Diviser les deux membres par 3\n3x ÷ 3 = 9 ÷ 3\nx = 3\n\nVérification : 3 × 3 + 5 = 9 + 5 = 14 ✓"
          },
          {
            type: 'example',
            title: 'Exemple 2 : équation avec x des deux côtés',
            content: "Résoudre : 5x - 3 = 2x + 9\n\nÉtape 1 : Regrouper les termes en x à gauche\n5x - 2x - 3 = 9\n3x - 3 = 9\n\nÉtape 2 : Ajouter 3 des deux côtés\n3x = 12\n\nÉtape 3 : Diviser par 3\nx = 4\n\nVérification : 5 × 4 - 3 = 17 et 2 × 4 + 9 = 17 ✓"
          },
          {
            type: 'keypoint',
            title: "Mise en équation d'un problème",
            content: "Pour résoudre un problème par une équation :\n1. Choisir une inconnue et la nommer (ex : x = le nombre cherché).\n2. Traduire la situation par une équation.\n3. Résoudre l'équation.\n4. Vérifier que la solution est cohérente avec le problème.\n5. Rédiger la conclusion.\n\nExemple : « Le double d'un nombre augmenté de 7 vaut 23. »\n→ 2x + 7 = 23 → 2x = 16 → x = 8"
          },
          {
            type: 'warning',
            title: 'Erreurs fréquentes',
            content: "1. Oublier d'effectuer la même opération des DEUX côtés de l'égalité.\n2. Signe négatif : -3x = 12 → x = 12 ÷ (-3) = -4 (et non +4).\n3. Ne pas développer les parenthèses avant de résoudre : 3(x + 2) = 3x + 6 (et non 3x + 2).\n4. Toujours vérifier la solution en la remplaçant dans l'équation de départ."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'ma-4e-ch4-q1',
        title: "Quiz : Les équations du 1er degré",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la solution de l'équation 2x + 3 = 11 ?",
            options: ['x = 7', 'x = 4', 'x = 8', 'x = 2'],
            correctAnswer: 1,
            explanation: "2x + 3 = 11 → 2x = 11 - 3 = 8 → x = 8 ÷ 2 = 4. Vérification : 2 × 4 + 3 = 11 ✓"
          },
          {
            id: 'q2',
            question: "Quelle est la solution de l'équation 5x - 2 = 3x + 8 ?",
            options: ['x = 3', 'x = 5', 'x = 6', 'x = 2'],
            correctAnswer: 1,
            explanation: "5x - 3x = 8 + 2 → 2x = 10 → x = 5. Vérification : 5 × 5 - 2 = 23 et 3 × 5 + 8 = 23 ✓"
          },
          {
            id: 'q3',
            question: "Quel est le premier principe à respecter pour résoudre une équation ?",
            options: [
              "On peut effectuer une opération uniquement sur le membre gauche",
              "On effectue la même opération sur les deux membres de l'égalité",
              "On divise toujours par le coefficient de x",
              "On doit toujours commencer par multiplier"
            ],
            correctAnswer: 1,
            explanation: "Le principe fondamental de résolution est d'effectuer la même opération (addition, soustraction, multiplication, division) sur les DEUX membres de l'égalité pour ne pas la modifier."
          },
          {
            id: 'q4',
            question: "Quelle équation traduit la phrase : « Le triple d'un nombre diminué de 4 vaut 20 » ?",
            options: ['3x + 4 = 20', '3(x - 4) = 20', '3x - 4 = 20', 'x - 4 = 20/3'],
            correctAnswer: 2,
            explanation: "« Le triple d'un nombre » = 3x ; « diminué de 4 » = on soustrait 4 ; « vaut 20 » = = 20. L'équation est donc 3x - 4 = 20."
          },
          {
            id: 'q5',
            question: "Quelle est la solution de l'équation 4(x - 1) = 2x + 6 ?",
            options: ['x = 4', 'x = 5', 'x = 3', 'x = 6'],
            correctAnswer: 1,
            explanation: "On développe : 4x - 4 = 2x + 6 → 4x - 2x = 6 + 4 → 2x = 10 → x = 5. Vérification : 4(5-1) = 16 et 2×5+6 = 16 ✓"
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ma-4e-ch4-e1',
        title: "Vrai ou Faux : Les équations du 1er degré",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La solution de l'équation x + 9 = 15 est x = 6.",
            isTrue: true,
            explanation: "x + 9 = 15 → x = 15 - 9 = 6. Vérification : 6 + 9 = 15 ✓"
          },
          {
            type: 'true-false',
            statement: "Pour résoudre une équation, on peut effectuer une opération sur un seul membre de l'égalité.",
            isTrue: false,
            explanation: "Non, on doit impérativement effectuer la même opération sur les DEUX membres de l'égalité pour conserver l'équilibre. Si on ajoute ou soustrait quelque chose d'un côté, on doit faire de même de l'autre côté."
          },
          {
            type: 'true-false',
            statement: "L'équation 3x - 5 = 10 a pour solution x = 5.",
            isTrue: true,
            explanation: "3x - 5 = 10 → 3x = 15 → x = 5. Vérification : 3 × 5 - 5 = 15 - 5 = 10 ✓"
          },
          {
            type: 'true-false',
            statement: "Dans l'équation 2(x + 3) = 10, après avoir développé, on obtient 2x + 3 = 10.",
            isTrue: false,
            explanation: "Il faut distribuer le facteur 2 sur TOUTE la parenthèse : 2(x + 3) = 2 × x + 2 × 3 = 2x + 6. L'équation devient donc 2x + 6 = 10."
          },
          {
            type: 'true-false',
            statement: "Il est toujours conseillé de vérifier la solution d'une équation en la substituant dans l'équation de départ.",
            isTrue: true,
            explanation: "Oui, la vérification est une bonne pratique : on remplace x par la valeur trouvée dans l'équation de départ et on vérifie que les deux membres sont bien égaux. Cela permet de détecter les erreurs de calcul."
          }
        ]
      }
    ]
  }
];
