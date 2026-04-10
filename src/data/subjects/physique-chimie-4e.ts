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
  }
];
