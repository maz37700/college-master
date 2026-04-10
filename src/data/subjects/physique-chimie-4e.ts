import type { Chapter } from '../../types';

export const physiqueChimie4e: Chapter[] = [
  {
    id: 'pc-4e-ch1',
    subjectId: 'physique-chimie',
    grade: '4e',
    title: "Les lois de l'électricité",
    description: "Comprendre la tension, l'intensité et la loi d'Ohm dans les circuits électriques",
    order: 1,
    lessons: [
      {
        id: 'pc-4e-ch1-l1',
        title: "Tension, intensité et loi d'Ohm",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "La tension électrique (U)",
            content: "La tension électrique, notée U, est la différence de potentiel entre deux points d'un circuit. Elle se mesure en volts (V) à l'aide d'un voltmètre, branché en dérivation (en parallèle) aux bornes du dipôle étudié.\n\nExemples de tensions courantes :\n- Pile plate : 4,5 V\n- Pile ronde : 1,5 V\n- Secteur en France : 230 V\n- Batterie de voiture : 12 V"
          },
          {
            type: 'definition',
            title: "L'intensité du courant électrique (I)",
            content: "L'intensité du courant électrique, notée I, mesure la quantité de charges électriques qui traversent une section du circuit par unité de temps. Elle se mesure en ampères (A) à l'aide d'un ampèremètre, branché en série dans le circuit.\n\nSous-multiples courants :\n- 1 milliampère (mA) = 0,001 A\n- 1 microampère (µA) = 0,000 001 A"
          },
          {
            type: 'keypoint',
            title: "Les lois des circuits en série et en dérivation",
            content: "Circuit en série (les dipôles sont branchés les uns à la suite des autres) :\n- La tension totale est égale à la somme des tensions aux bornes de chaque dipôle : U = U₁ + U₂ + ...\n- L'intensité est la même en tout point du circuit : I = I₁ = I₂\n\nCircuit en dérivation (les dipôles sont branchés entre les mêmes points) :\n- La tension est la même aux bornes de chaque branche : U = U₁ = U₂\n- L'intensité totale est égale à la somme des intensités dans chaque branche : I = I₁ + I₂ + ..."
          },
          {
            type: 'definition',
            title: "La résistance électrique (R)",
            content: "La résistance électrique, notée R, est la grandeur qui caractérise la capacité d'un dipôle à s'opposer au passage du courant électrique. Elle se mesure en ohms (Ω).\n\nUn conducteur idéal a une résistance nulle. Plus la résistance est grande, plus le dipôle freine le passage du courant."
          },
          {
            type: 'keypoint',
            title: "La loi d'Ohm",
            content: "La loi d'Ohm relie la tension U aux bornes d'un résistor, l'intensité I qui le traverse et sa résistance R :\n\nU = R × I\n\nOù :\n- U est en volts (V)\n- R est en ohms (Ω)\n- I est en ampères (A)\n\nOn peut aussi écrire :\n- I = U / R (pour calculer l'intensité)\n- R = U / I (pour calculer la résistance)\n\nExemple : un résistor de 100 Ω est traversé par un courant de 0,05 A. La tension à ses bornes est :\nU = 100 × 0,05 = 5 V"
          },
          {
            type: 'warning',
            title: "Attention aux branchements des appareils de mesure",
            content: "- Le voltmètre se branche TOUJOURS en dérivation (en parallèle) aux bornes du dipôle à mesurer. Sa résistance interne est très grande.\n- L'ampèremètre se branche TOUJOURS en série dans le circuit. Sa résistance interne est très faible.\n\nUn ampèremètre branché en dérivation ou un voltmètre branché en série risque d'endommager le circuit ou l'appareil de mesure !"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-4e-ch1-q1',
        title: "Quiz : Les lois de l'électricité",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est l'unité de mesure de la tension électrique ?",
            options: ["L'ampère (A)", "L'ohm (Ω)", "Le volt (V)", "Le watt (W)"],
            correctAnswer: 2,
            explanation: "La tension électrique se mesure en volts (V). L'ampère est l'unité de l'intensité, l'ohm celle de la résistance et le watt celle de la puissance."
          },
          {
            id: 'q2',
            question: "Dans un circuit en série, que peut-on dire de l'intensité du courant ?",
            options: [
              "Elle est différente en chaque point du circuit.",
              "Elle est nulle aux bornes du générateur.",
              "Elle est la même en tout point du circuit.",
              "Elle est égale à la somme des tensions."
            ],
            correctAnswer: 2,
            explanation: "Dans un circuit en série, l'intensité du courant est la même en tout point : I = I₁ = I₂. C'est la tension qui se partage entre les différents dipôles."
          },
          {
            id: 'q3',
            question: "Un résistor de 50 Ω est soumis à une tension de 10 V. Quelle est l'intensité qui le traverse ?",
            options: ["500 A", "5 A", "0,2 A", "0,02 A"],
            correctAnswer: 2,
            explanation: "D'après la loi d'Ohm : I = U / R = 10 / 50 = 0,2 A. La loi d'Ohm s'écrit U = R × I, donc I = U / R."
          },
          {
            id: 'q4',
            question: "Comment branche-t-on un voltmètre pour mesurer la tension aux bornes d'un dipôle ?",
            options: [
              "En série, dans le circuit.",
              "En dérivation, aux bornes du dipôle.",
              "Entre le générateur et le premier dipôle uniquement.",
              "N'importe comment, le résultat est identique."
            ],
            correctAnswer: 1,
            explanation: "Un voltmètre se branche toujours en dérivation (en parallèle) aux bornes du dipôle dont on veut mesurer la tension. Branché en série, il perturberait le circuit."
          },
          {
            id: 'q5',
            question: "Dans un circuit en dérivation, que peut-on dire de la tension aux bornes de chaque branche ?",
            options: [
              "Elle est nulle dans chaque branche.",
              "Elle est différente dans chaque branche.",
              "Elle est la même dans chaque branche.",
              "Elle est égale à la somme des intensités."
            ],
            correctAnswer: 2,
            explanation: "Dans un circuit en dérivation, la tension est la même aux bornes de chaque branche : U = U₁ = U₂. C'est l'intensité qui se partage entre les branches."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-4e-ch1-e1',
        title: "Vrai ou Faux : Les lois de l'électricité",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Dans un circuit en série, la tension aux bornes du générateur est égale à la somme des tensions aux bornes de chaque dipôle.",
            isTrue: true,
            explanation: "Vrai. La loi des tensions en série stipule que U_générateur = U₁ + U₂ + ... La tension se partage entre les différents dipôles en série."
          },
          {
            type: 'true-false',
            statement: "L'ampèremètre doit être branché en dérivation pour mesurer l'intensité dans un circuit.",
            isTrue: false,
            explanation: "Faux. L'ampèremètre se branche en série dans le circuit pour mesurer l'intensité. C'est le voltmètre qui se branche en dérivation."
          },
          {
            type: 'true-false',
            statement: "La loi d'Ohm établit que la tension aux bornes d'un résistor est proportionnelle à l'intensité du courant qui le traverse.",
            isTrue: true,
            explanation: "Vrai. La loi d'Ohm s'écrit U = R × I : la tension U est proportionnelle à l'intensité I, le coefficient de proportionnalité étant la résistance R."
          },
          {
            type: 'true-false',
            statement: "Dans un circuit en dérivation, si l'on ajoute une nouvelle branche, l'intensité totale délivrée par le générateur diminue.",
            isTrue: false,
            explanation: "Faux. En ajoutant une branche en dérivation, on crée un nouveau chemin pour le courant. L'intensité totale augmente car elle est égale à la somme des intensités de chaque branche : I = I₁ + I₂ + ..."
          }
        ]
      }
    ]
  },
  {
    id: 'pc-4e-ch2',
    subjectId: 'physique-chimie',
    grade: '4e',
    title: "La lumière et les couleurs",
    description: "Comprendre la propagation de la lumière, la dispersion et la synthèse des couleurs",
    order: 2,
    lessons: [
      {
        id: 'pc-4e-ch2-l1',
        title: "Propagation de la lumière, dispersion et couleurs",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "La lumière et sa propagation",
            content: "La lumière est une onde électromagnétique qui se propage en ligne droite dans un milieu homogène et transparent. C'est le principe de la propagation rectiligne de la lumière.\n\nVitesse de la lumière :\n- Dans le vide : c = 3 × 10⁸ m/s (300 000 km/s)\n- Dans l'eau ou le verre : la lumière ralentit\n\nSources de lumière :\n- Sources primaires (émettent leur propre lumière) : Soleil, étoiles, bougie, lampe\n- Sources secondaires (réfléchissent la lumière) : Lune, objets éclairés\n\nLa lumière blanche du Soleil est une lumière polychromatique (composée de plusieurs couleurs)."
          },
          {
            type: 'keypoint',
            title: "La dispersion de la lumière par un prisme",
            content: "Lorsqu'un faisceau de lumière blanche traverse un prisme en verre, il se décompose en un spectre de couleurs : c'est la dispersion de la lumière.\n\nLe spectre de la lumière blanche contient les 7 couleurs fondamentales, toujours dans le même ordre :\n\nViolet – Indigo – Bleu – Vert – Jaune – Orangé – Rouge\n(mémo : « Voici Incroyablement Bien Vue Yonder l'Orangé Rouge »)\n\nPourquoi ce phénomène ? Le prisme dévie chaque couleur d'un angle différent :\n- Le violet est le plus dévié\n- Le rouge est le moins dévié\n\nC'est aussi ce phénomène qui produit les arcs-en-ciel : les gouttes d'eau jouent le rôle de prismes et dispersent la lumière solaire."
          },
          {
            type: 'definition',
            title: "La synthèse additive des couleurs",
            content: "La synthèse additive consiste à mélanger des lumières colorées. Elle est utilisée dans les écrans (télévision, smartphone, ordinateur).\n\nLes trois couleurs primaires de la lumière (synthèse additive) sont :\n- Rouge (R)\n- Vert (V)\n- Bleu (B)\n— d'où l'abréviation RVB (ou RGB en anglais)\n\nMélanges principaux :\n- Rouge + Vert = Jaune\n- Rouge + Bleu = Magenta\n- Vert + Bleu = Cyan\n- Rouge + Vert + Bleu = Blanc\n- Absence de lumière = Noir\n\nSur un écran, chaque pixel est composé de trois sous-pixels (rouge, vert, bleu) dont l'intensité varie pour produire n'importe quelle couleur."
          },
          {
            type: 'definition',
            title: "La synthèse soustractive des couleurs",
            content: "La synthèse soustractive consiste à mélanger des pigments (peintures, encres). Elle est utilisée en imprimerie et en peinture.\n\nLes trois couleurs primaires des pigments (synthèse soustractive) sont :\n- Cyan (C)\n- Magenta (M)\n- Jaune (J ou Y)\n— d'où l'abréviation CMJ (ou CMYK en imprimerie, avec le K pour le noir)\n\nMélanges principaux :\n- Cyan + Magenta = Bleu\n- Cyan + Jaune = Vert\n- Magenta + Jaune = Rouge\n- Cyan + Magenta + Jaune = Noir (en théorie ; en pratique, on obtient un brun foncé)\n\nLes pigments soustraient (absorbent) certaines couleurs de la lumière blanche et réfléchissent les autres."
          },
          {
            type: 'keypoint',
            title: "La couleur des objets",
            content: "Un objet opaque nous apparaît de la couleur de la lumière qu'il réfléchit.\n\nExemples :\n- Un objet rouge éclairé en lumière blanche absorbe toutes les couleurs sauf le rouge, qu'il réfléchit.\n- Un objet blanc réfléchit toutes les couleurs de la lumière blanche.\n- Un objet noir absorbe toutes les couleurs.\n\nInfluence de la lumière colorée :\n- Un objet rouge éclairé par une lumière verte apparaît noir (le rouge absorbe le vert et ne peut pas réfléchir le rouge absent).\n- Un objet vert éclairé par une lumière rouge apparaît noir.\n\nRègle pratique : si la couleur de la lumière incidente est absente dans les couleurs réfléchies par l'objet, celui-ci apparaît noir sous cette lumière."
          },
          {
            type: 'warning',
            title: "Ne pas confondre synthèse additive et soustractive",
            content: "Une erreur fréquente est de confondre les deux types de synthèse :\n\nSynthèse ADDITIVE (lumières) :\n- Primaires : Rouge, Vert, Bleu\n- Mélange total → Blanc\n- Utilisée : écrans, projecteurs\n\nSynthèse SOUSTRACTIVE (pigments) :\n- Primaires : Cyan, Magenta, Jaune\n- Mélange total → Noir\n- Utilisée : peinture, impression\n\nAstuce : « additive » car on ajoute de la lumière → on tend vers le blanc. « Soustractive » car les pigments soustraient (absorbent) de la lumière → on tend vers le noir."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-4e-ch2-q1',
        title: "Quiz : La lumière et les couleurs",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelles sont les trois couleurs primaires utilisées en synthèse additive (lumières) ?",
            options: [
              "Cyan, Magenta, Jaune",
              "Rouge, Vert, Bleu",
              "Rouge, Bleu, Jaune",
              "Vert, Orange, Violet"
            ],
            correctAnswer: 1,
            explanation: "En synthèse additive (mélange de lumières, utilisée dans les écrans), les trois couleurs primaires sont le Rouge, le Vert et le Bleu (RVB). Leur mélange total donne du blanc. Le cyan, le magenta et le jaune sont les couleurs primaires de la synthèse soustractive."
          },
          {
            id: 'q2',
            question: "Qu'obtient-on lorsqu'on mélange les lumières rouge et verte en synthèse additive ?",
            options: ["Du violet", "Du blanc", "Du jaune", "Du cyan"],
            correctAnswer: 2,
            explanation: "En synthèse additive, le mélange de lumière rouge et de lumière verte donne du jaune. Les mélanges complémentaires : rouge + bleu = magenta, vert + bleu = cyan, rouge + vert + bleu = blanc."
          },
          {
            id: 'q3',
            question: "Qu'est-ce que la dispersion de la lumière ?",
            options: [
              "L'absorption de la lumière blanche par un objet opaque.",
              "La décomposition de la lumière blanche en ses différentes couleurs par un prisme.",
              "La réflexion de la lumière sur un miroir.",
              "Le ralentissement de la lumière dans l'eau."
            ],
            correctAnswer: 1,
            explanation: "La dispersion est le phénomène par lequel un prisme décompose la lumière blanche en un spectre de couleurs allant du violet au rouge. C'est aussi ce qui produit les arcs-en-ciel, les gouttes d'eau jouant le rôle de prismes."
          },
          {
            id: 'q4',
            question: "Un objet vert est éclairé uniquement par une lumière rouge. De quelle couleur apparaît-il ?",
            options: ["Vert", "Jaune", "Noir", "Rouge"],
            correctAnswer: 2,
            explanation: "Un objet vert réfléchit uniquement la lumière verte et absorbe les autres. Éclairé par une lumière rouge (qui ne contient pas de vert), il n'a rien à réfléchir : il apparaît donc noir."
          },
          {
            id: 'q5',
            question: "Quelle couleur est la plus déviée lors de la traversée d'un prisme ?",
            options: ["Le rouge", "Le jaune", "Le vert", "Le violet"],
            correctAnswer: 3,
            explanation: "Lors de la dispersion par un prisme, le violet est la couleur la plus déviée et le rouge la moins déviée. C'est pourquoi dans un arc-en-ciel, le rouge apparaît à l'extérieur et le violet à l'intérieur de l'arc."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-4e-ch2-e1',
        title: "Vrai ou Faux : La lumière et les couleurs",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La lumière blanche est une lumière monochromatique (composée d'une seule couleur).",
            isTrue: false,
            explanation: "Faux. La lumière blanche est une lumière polychromatique : elle est composée de toutes les couleurs du spectre visible (du violet au rouge). La dispersion par un prisme permet de le vérifier en révélant ses différentes composantes."
          },
          {
            type: 'true-false',
            statement: "En synthèse soustractive, le mélange de cyan, de magenta et de jaune donne du noir.",
            isTrue: true,
            explanation: "Vrai (en théorie). En synthèse soustractive, chaque pigment absorbe une partie de la lumière blanche. Le mélange des trois primaires (cyan + magenta + jaune) absorbe théoriquement toutes les couleurs, donnant du noir. En pratique, on obtient un brun très foncé, c'est pourquoi les imprimantes ajoutent une cartouche noire (K)."
          },
          {
            type: 'true-false',
            statement: "Un objet blanc réfléchit toutes les couleurs de la lumière blanche qui l'éclaire.",
            isTrue: true,
            explanation: "Vrai. Un objet blanc réfléchit toutes les longueurs d'onde de la lumière visible sans en absorber aucune, ce qui lui donne son apparence blanche sous une lumière blanche. À l'inverse, un objet noir absorbe toutes les longueurs d'onde."
          },
          {
            type: 'true-false',
            statement: "Les écrans de télévision utilisent la synthèse soustractive pour produire les couleurs.",
            isTrue: false,
            explanation: "Faux. Les écrans (télévision, smartphone, ordinateur) utilisent la synthèse additive : chaque pixel est composé de sous-pixels rouge, vert et bleu dont l'intensité varie pour produire toutes les couleurs. La synthèse soustractive est utilisée en impression et en peinture."
          },
          {
            type: 'true-false',
            statement: "Les arcs-en-ciel sont dus à la dispersion de la lumière solaire par les gouttes d'eau en suspension dans l'air.",
            isTrue: true,
            explanation: "Vrai. Les gouttes d'eau jouent le rôle de prismes : elles réfractent et dispersent la lumière blanche du Soleil en ses différentes couleurs. C'est pourquoi on observe un arc-en-ciel lorsqu'il y a des gouttes d'eau en suspension et que le Soleil brille."
          }
        ]
      }
    ]
  },
  {
    id: 'pc-4e-ch3',
    subjectId: 'physique-chimie',
    grade: '4e',
    title: "La masse volumique et la combustion",
    description: "Comprendre la masse volumique des corps et les réactions de combustion",
    order: 3,
    lessons: [
      {
        id: 'pc-4e-ch3-l1',
        title: "Masse volumique et réactions de combustion",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "La masse volumique",
            content: "La masse volumique d'un corps, notée ρ (rho), est la masse par unité de volume de ce corps. Elle caractérise la « densité » d'un matériau.\n\nFormule :\nρ = m / V\n\nOù :\n- ρ est la masse volumique en kilogrammes par mètre cube (kg/m³) ou en g/mL\n- m est la masse en kilogrammes (kg) ou grammes (g)\n- V est le volume en mètres cubes (m³) ou millilitres (mL)\n\nValeurs courantes :\n- Eau liquide : 1 000 kg/m³ = 1 g/mL\n- Glace : 917 kg/m³ (moins dense que l'eau → flotte)\n- Fer : 7 874 kg/m³\n- Aluminium : 2 700 kg/m³\n- Huile : ≈ 900 kg/m³ (moins dense que l'eau → flotte)\n- Air : ≈ 1,2 kg/m³"
          },
          {
            type: 'keypoint',
            title: "Flottaison et masse volumique",
            content: "Un corps flotte dans un liquide si sa masse volumique est inférieure à celle du liquide. Il coule si sa masse volumique est supérieure.\n\nRègle :\n- ρ_objet < ρ_liquide → l'objet flotte\n- ρ_objet > ρ_liquide → l'objet coule\n- ρ_objet = ρ_liquide → l'objet est en équilibre (ni au fond, ni à la surface)\n\nExemples :\n- La glace (917 kg/m³) flotte sur l'eau (1 000 kg/m³) : c'est pourquoi les icebergs flottent.\n- L'huile (≈ 900 kg/m³) flotte sur l'eau : c'est pourquoi l'huile surnage dans une bouteille d'eau.\n- Le fer (7 874 kg/m³) coule dans l'eau : sa masse volumique est bien supérieure à 1 000 kg/m³.\n\nApplication : un bateau en acier flotte car sa forme creuse lui donne une masse volumique moyenne inférieure à celle de l'eau (il emprisonne de l'air)."
          },
          {
            type: 'definition',
            title: "Qu'est-ce qu'une réaction de combustion ?",
            content: "Une combustion est une réaction chimique entre un combustible et un comburant (généralement le dioxygène O₂ de l'air), qui libère de l'énergie sous forme de chaleur et de lumière.\n\nConditions nécessaires à une combustion :\n1. Un combustible (ce qui brûle) : bois, gaz, pétrole, charbon, méthane...\n2. Un comburant (ce qui permet la combustion) : le dioxygène (O₂)\n3. Une température d'inflammation suffisante (énergie d'activation)\n\nSi l'une de ces trois conditions manque, la combustion ne peut pas se produire ou s'arrête. C'est le « triangle du feu ».\n\nExtinction d'un incendie : on peut agir sur l'une des trois conditions (étouffer le feu → enlever O₂, refroidir → abaisser la température, retirer le combustible)."
          },
          {
            type: 'keypoint',
            title: "La combustion du méthane (gaz naturel)",
            content: "Le méthane (CH₄) est le principal composant du gaz naturel utilisé pour le chauffage et la cuisine.\n\nÉquation de la combustion complète du méthane :\nCH₄ + 2 O₂ → CO₂ + 2 H₂O\n\nLecture : une molécule de méthane réagit avec deux molécules de dioxygène pour produire une molécule de dioxyde de carbone (CO₂) et deux molécules d'eau (H₂O).\n\nProduits de la combustion complète :\n- Dioxyde de carbone (CO₂) : gaz à effet de serre, responsable du réchauffement climatique\n- Eau (H₂O) : sous forme de vapeur\n\nCombustion incomplète (manque d'O₂) :\nElle produit du monoxyde de carbone (CO), gaz inodore et très toxique qui peut être mortel. C'est pourquoi il est essentiel de ventiler les pièces avec des appareils à combustion."
          },
          {
            type: 'keypoint',
            title: "La combustion du carbone et conservation de la masse",
            content: "Le carbone (C) est présent dans le charbon, le graphite, les matières organiques.\n\nÉquation de la combustion complète du carbone :\nC + O₂ → CO₂\n\nLoi de conservation de la masse (loi de Lavoisier) :\nAu cours d'une réaction chimique, la masse totale des réactifs est égale à la masse totale des produits.\nRien ne se crée, rien ne se perd, tout se transforme.\n\nApplication :\nSi 12 g de carbone brûlent avec 32 g de dioxygène, on obtient 44 g de dioxyde de carbone.\n12 + 32 = 44 g ✓\n\nConséquence environnementale : la combustion des combustibles fossiles (charbon, pétrole, gaz) libère du CO₂ dans l'atmosphère, contribuant à l'effet de serre et au réchauffement climatique."
          },
          {
            type: 'warning',
            title: "Dangers liés à la combustion",
            content: "Les réactions de combustion présentent plusieurs dangers :\n\n1. Monoxyde de carbone (CO) : produit lors des combustions incomplètes. Incolore et inodore, il est mortel même en faible concentration. Il se fixe sur l'hémoglobine du sang à la place du dioxygène.\n   → Aérer les pièces, faire entretenir les chaudières, installer un détecteur de CO.\n\n2. Dioxyde de carbone (CO₂) : non toxique à faible dose, mais contribue à l'effet de serre.\n   → Réduire sa consommation d'énergie fossile.\n\n3. Risque d'incendie et d'explosion : ne jamais stocker des combustibles à proximité d'une flamme.\n\n4. Particules fines : la combustion de bois ou de fioul produit des particules nocives pour les voies respiratoires."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-4e-ch3-q1',
        title: "Quiz : La masse volumique et la combustion",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la formule permettant de calculer la masse volumique d'un corps ?",
            options: ["ρ = m × V", "ρ = V / m", "ρ = m / V", "ρ = m + V"],
            correctAnswer: 2,
            explanation: "La masse volumique ρ se calcule en divisant la masse m par le volume V : ρ = m / V. Elle s'exprime en kg/m³ ou en g/mL. L'eau a une masse volumique de 1 000 kg/m³ (ou 1 g/mL), ce qui en fait souvent la référence."
          },
          {
            id: 'q2',
            question: "Un objet de masse volumique égale à 800 kg/m³ est plongé dans l'eau (1 000 kg/m³). Que se passe-t-il ?",
            options: [
              "Il coule car il est moins dense que l'eau.",
              "Il flotte car il est moins dense que l'eau.",
              "Il coule car il est plus dense que l'eau.",
              "Il reste en suspension au milieu de l'eau."
            ],
            correctAnswer: 1,
            explanation: "Lorsque la masse volumique d'un objet (800 kg/m³) est inférieure à celle du liquide dans lequel il est plongé (1 000 kg/m³ pour l'eau), l'objet flotte. C'est pourquoi l'huile (≈ 900 kg/m³) et la glace (917 kg/m³) flottent sur l'eau."
          },
          {
            id: 'q3',
            question: "Quels sont les trois éléments indispensables à une réaction de combustion ?",
            options: [
              "Un combustible, de l'azote et une source de froid",
              "Un combustible, un comburant et une température suffisante",
              "Du carbone, de l'hydrogène et du dioxyde de carbone",
              "Un combustible, de l'eau et de la chaleur"
            ],
            correctAnswer: 1,
            explanation: "La combustion nécessite trois éléments formant le « triangle du feu » : un combustible (ce qui brûle), un comburant (généralement le dioxygène de l'air) et une température d'inflammation suffisante. Supprimer l'un de ces trois éléments éteint le feu."
          },
          {
            id: 'q4',
            question: "Quels sont les produits de la combustion complète du méthane (CH₄) ?",
            options: [
              "Monoxyde de carbone (CO) et eau (H₂O)",
              "Dioxyde de carbone (CO₂) et monoxyde de carbone (CO)",
              "Dioxyde de carbone (CO₂) et eau (H₂O)",
              "Carbone (C) et eau (H₂O)"
            ],
            correctAnswer: 2,
            explanation: "La combustion complète du méthane suit l'équation : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Les produits sont le dioxyde de carbone (CO₂) et l'eau (H₂O). Lors d'une combustion incomplète (manque de dioxygène), du monoxyde de carbone (CO), très toxique, est produit."
          },
          {
            id: 'q5',
            question: "Que stipule la loi de conservation de la masse lors d'une réaction chimique ?",
            options: [
              "La masse des produits est toujours supérieure à la masse des réactifs.",
              "La masse des réactifs est toujours supérieure à la masse des produits.",
              "La masse totale des réactifs est égale à la masse totale des produits.",
              "La masse se transforme en énergie lors de toute réaction chimique."
            ],
            correctAnswer: 2,
            explanation: "La loi de conservation de la masse (loi de Lavoisier) stipule que lors d'une réaction chimique, la masse totale des réactifs est égale à la masse totale des produits : rien ne se crée, rien ne se perd, tout se transforme. Exemple : 12 g de C + 32 g d'O₂ → 44 g de CO₂."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-4e-ch3-e1',
        title: "Vrai ou Faux : Masse volumique et combustion",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "La glace flotte sur l'eau car sa masse volumique (917 kg/m³) est inférieure à celle de l'eau (1 000 kg/m³).",
            isTrue: true,
            explanation: "Vrai. La glace a une masse volumique de 917 kg/m³, inférieure à celle de l'eau liquide (1 000 kg/m³). C'est pourquoi la glace flotte : les icebergs ont environ 10 % de leur volume hors de l'eau. Cette propriété exceptionnelle de l'eau est essentielle à la vie aquatique."
          },
          {
            type: 'true-false',
            statement: "Le monoxyde de carbone (CO) est un gaz facilement détectable car il possède une odeur forte et caractéristique.",
            isTrue: false,
            explanation: "Faux. Le monoxyde de carbone (CO) est un gaz incolore ET inodore, ce qui le rend extrêmement dangereux : on ne peut pas le détecter sans appareil. Il est produit lors de combustions incomplètes et se fixe sur l'hémoglobine, empêchant le transport de l'oxygène. C'est pourquoi l'installation d'un détecteur de CO est recommandée."
          },
          {
            type: 'true-false',
            statement: "Lors d'une réaction de combustion, on peut créer de la matière à partir de rien grâce à l'énergie dégagée.",
            isTrue: false,
            explanation: "Faux. La loi de conservation de la masse (Lavoisier) établit qu'au cours d'une réaction chimique, rien ne se crée, rien ne se perd, tout se transforme. La masse totale des produits est toujours égale à la masse totale des réactifs."
          },
          {
            type: 'true-false',
            statement: "Pour éteindre un feu, il suffit de supprimer l'un des trois éléments du triangle du feu.",
            isTrue: true,
            explanation: "Vrai. Le triangle du feu nécessite trois éléments : combustible, comburant (O₂) et température suffisante. Supprimer l'un suffit à éteindre le feu. L'eau refroidit et supprime la chaleur ; un extincteur CO₂ chasse le dioxygène ; étouffer une flamme avec un couvercle supprime le comburant."
          }
        ]
      }
    ]
  }
];
