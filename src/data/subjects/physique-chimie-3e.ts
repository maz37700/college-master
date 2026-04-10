import type { Chapter } from '../../types';

export const physiqueChimie3e: Chapter[] = [
  {
    id: 'pc-3e-ch1',
    subjectId: 'physique-chimie',
    grade: '3e',
    title: "L'énergie et ses conversions",
    description: "Comprendre les formes d'énergie, le principe de conservation de l'énergie et la notion de puissance",
    order: 1,
    lessons: [
      {
        id: 'pc-3e-ch1-l1',
        title: "Formes d'énergie, conservation et puissance",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Les différentes formes d'énergie",
            content: "L'énergie est la capacité d'un système à produire un travail, une chaleur ou un rayonnement. Elle se présente sous de nombreuses formes :\n\n- Énergie cinétique : énergie liée au mouvement d'un objet. Ec = ½ × m × v²\n- Énergie potentielle de pesanteur : énergie liée à la position d'un objet dans un champ de pesanteur. Ep = m × g × h\n- Énergie chimique : énergie stockée dans les liaisons chimiques (aliments, combustibles, batteries).\n- Énergie électrique : énergie transportée par le courant électrique.\n- Énergie thermique (chaleur) : énergie liée à l'agitation des particules d'un corps.\n- Énergie lumineuse (rayonnante) : énergie transportée par les ondes électromagnétiques (lumière, infrarouge).\n- Énergie nucléaire : énergie libérée lors des réactions nucléaires (fission, fusion).\n- Énergie mécanique : somme de l'énergie cinétique et de l'énergie potentielle."
          },
          {
            type: 'keypoint',
            title: "Le principe de conservation de l'énergie",
            content: "Le principe de conservation de l'énergie est l'un des grands principes fondamentaux de la physique :\n\n« L'énergie ne se crée pas et ne se détruit pas ; elle se transforme d'une forme en une autre ou se transfère d'un système à un autre. »\n\nConséquences importantes :\n- La quantité totale d'énergie d'un système isolé reste constante.\n- Toute conversion d'énergie s'accompagne d'une dégradation partielle en énergie thermique (chaleur), qui est difficile à réutiliser.\n- Le rendement d'une conversion est toujours inférieur à 1 (ou à 100 %) : on ne peut pas convertir 100 % de l'énergie de départ en énergie utile.\n\nExemple : une ampoule à filament convertit l'énergie électrique en énergie lumineuse (utile) et en énergie thermique (perdue sous forme de chaleur)."
          },
          {
            type: 'definition',
            title: "Les conversions d'énergie : exemples du quotidien",
            content: "Une conversion (ou transformation) d'énergie désigne le passage d'une forme d'énergie à une autre. Voici des exemples courants :\n\n- Centrale thermique : énergie chimique (combustible) → énergie thermique → énergie mécanique → énergie électrique.\n- Panneau solaire photovoltaïque : énergie lumineuse → énergie électrique.\n- Moteur électrique : énergie électrique → énergie mécanique (+ énergie thermique perdue).\n- Freinage d'un véhicule : énergie cinétique → énergie thermique (les freins chauffent).\n- Chute d'un objet : énergie potentielle de pesanteur → énergie cinétique.\n- Muscle humain : énergie chimique (glucose) → énergie mécanique (+ énergie thermique).\n- Haut-parleur : énergie électrique → énergie sonore.\n- Pile : énergie chimique → énergie électrique."
          },
          {
            type: 'definition',
            title: "La puissance : définition et unité",
            content: "La puissance caractérise la rapidité avec laquelle une énergie est transférée ou convertie.\n\nDéfinition : P = E / t\n\nOù :\n- P est la puissance, en watts (W)\n- E est l'énergie transférée ou convertie, en joules (J)\n- t est la durée du transfert, en secondes (s)\n\nMultiples courants de la puissance :\n- 1 kilowatt (kW) = 1 000 W\n- 1 mégawatt (MW) = 1 000 000 W\n- 1 mégawatt = puissance typique d'une petite centrale électrique\n\nOrdres de grandeur :\n- Ampoule LED : 5 à 15 W\n- Aspirateur : 1 000 à 2 000 W\n- Voiture électrique : 50 à 300 kW\n- Centrale nucléaire : 900 à 1 600 MW"
          },
          {
            type: 'keypoint',
            title: "L'énergie et ses unités : joule et kilowattheure",
            content: "L'unité SI de l'énergie est le joule (J).\n\nRelation entre joule et kilowattheure :\n1 kWh = 3 600 000 J = 3,6 × 10⁶ J\n\nLe kilowattheure (kWh) est utilisé pour mesurer l'énergie électrique consommée (factures EDF).\n\nFormule : E = P × t\n- Si P est en watts (W) et t en secondes (s), alors E est en joules (J).\n- Si P est en kilowatts (kW) et t en heures (h), alors E est en kilowattheures (kWh).\n\nExemple : un radiateur électrique de 1 500 W fonctionnant 2 heures consomme :\nE = 1,5 kW × 2 h = 3 kWh"
          },
          {
            type: 'keypoint',
            title: "Le rendement d'un convertisseur d'énergie",
            content: "Le rendement η (êta) d'un convertisseur d'énergie mesure l'efficacité de la conversion :\n\nη = Énergie utile produite / Énergie totale reçue\n\nOu en puissance : η = Puissance utile / Puissance totale reçue\n\nLe rendement est toujours compris entre 0 et 1. Il peut s'exprimer en pourcentage.\n\nExemples de rendements :\n- Moteur à explosion (voiture thermique) : η ≈ 0,25 à 0,35 (25 à 35 %)\n- Moteur électrique : η ≈ 0,85 à 0,95 (85 à 95 %)\n- Panneau solaire photovoltaïque standard : η ≈ 0,15 à 0,22 (15 à 22 %)\n- Ampoule à filament : η ≈ 0,05 (5 %) en énergie lumineuse\n- Ampoule LED : η ≈ 0,25 à 0,40 (25 à 40 %)\n\nL'énergie « perdue » n'est pas détruite : elle est dégradée en énergie thermique inutilisable."
          },
          {
            type: 'warning',
            title: "Attention à ne pas confondre énergie et puissance",
            content: "- La PUISSANCE (en watts, W) mesure la quantité d'énergie transférée par unité de temps : c'est un débit d'énergie.\n- L'ÉNERGIE (en joules, J ou en kilowattheures, kWh) mesure la quantité totale d'énergie transférée ou stockée.\n\nAnalogie : si l'énergie est l'eau dans un réservoir (en litres), la puissance est le débit du robinet (en litres par seconde).\n\nUne ampoule de 100 W consomme 100 joules d'énergie chaque seconde. Si elle fonctionne 1 heure, elle consomme 100 × 3 600 = 360 000 J = 0,1 kWh."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-3e-ch1-q1',
        title: "Quiz : L'énergie et ses conversions",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est l'unité SI de l'énergie ?",
            options: ["Le watt (W)", "Le joule (J)", "Le kilowattheure (kWh)", "Le newton (N)"],
            correctAnswer: 1,
            explanation: "L'unité SI de l'énergie est le joule (J). Le watt est l'unité de la puissance, le kilowattheure est une unité pratique d'énergie utilisée pour la facturation électrique. 1 kWh = 3 600 000 J."
          },
          {
            id: 'q2',
            question: "Que dit le principe de conservation de l'énergie ?",
            options: [
              "L'énergie se détruit progressivement dans tout système.",
              "L'énergie se crée lors de chaque réaction chimique.",
              "L'énergie ne se crée pas et ne se détruit pas, elle se transforme.",
              "Toute l'énergie reçue par un convertisseur est transformée en énergie utile."
            ],
            correctAnswer: 2,
            explanation: "Le principe de conservation de l'énergie stipule que l'énergie ne se crée pas et ne se détruit pas : elle se transforme d'une forme en une autre ou se transfère d'un système à un autre. La quantité totale d'énergie reste constante."
          },
          {
            id: 'q3',
            question: "Un radiateur électrique de 2 000 W fonctionne pendant 3 heures. Quelle énergie a-t-il consommée ?",
            options: ["6 000 J", "6 000 kJ", "6 kWh", "2 kWh"],
            correctAnswer: 2,
            explanation: "E = P × t = 2 kW × 3 h = 6 kWh. On convertit d'abord la puissance en kilowatts (2 000 W = 2 kW), puis on multiplie par la durée en heures. En joules : 6 kWh = 6 × 3 600 000 = 21 600 000 J."
          },
          {
            id: 'q4',
            question: "Un moteur électrique reçoit 500 J d'énergie électrique et fournit 425 J d'énergie mécanique utile. Quel est son rendement ?",
            options: ["0,25 (25 %)", "0,75 (75 %)", "0,85 (85 %)", "1,18 (118 %)"],
            correctAnswer: 2,
            explanation: "η = Énergie utile / Énergie reçue = 425 / 500 = 0,85, soit 85 %. Les 75 J restants sont dégradés en énergie thermique (chaleur). Un rendement supérieur à 1 est impossible car cela violerait le principe de conservation de l'énergie."
          },
          {
            id: 'q5',
            question: "Lors du freinage d'un véhicule, quelle conversion d'énergie se produit principalement ?",
            options: [
              "Énergie électrique → énergie cinétique",
              "Énergie cinétique → énergie thermique",
              "Énergie potentielle → énergie chimique",
              "Énergie lumineuse → énergie mécanique"
            ],
            correctAnswer: 1,
            explanation: "Lors du freinage, l'énergie cinétique du véhicule (liée à son mouvement) est convertie en énergie thermique par frottement entre les plaquettes et les disques de frein. C'est pourquoi les freins chauffent fortement lors de freinages intenses."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-3e-ch1-e1',
        title: "Vrai ou Faux : L'énergie et ses conversions",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le rendement d'un convertisseur d'énergie peut être supérieur à 1 si la technologie est suffisamment avancée.",
            isTrue: false,
            explanation: "Faux. Le rendement est toujours strictement inférieur à 1 (ou 100 %). Un rendement de 1 signifierait que toute l'énergie reçue est convertie en énergie utile, sans aucune perte, ce qui est impossible car toute conversion dégrade une partie de l'énergie en chaleur."
          },
          {
            type: 'true-false',
            statement: "La puissance s'exprime en watts (W) et mesure la quantité d'énergie transférée par unité de temps.",
            isTrue: true,
            explanation: "Vrai. La puissance P = E / t se mesure en watts (W = J/s). Elle indique la rapidité à laquelle l'énergie est transférée ou convertie. Un appareil de 1 000 W transfère 1 000 joules d'énergie chaque seconde."
          },
          {
            type: 'true-false',
            statement: "Un panneau solaire photovoltaïque convertit l'énergie lumineuse en énergie électrique.",
            isTrue: true,
            explanation: "Vrai. Le panneau solaire photovoltaïque réalise la conversion : énergie lumineuse (rayonnante) → énergie électrique. Ce processus utilise l'effet photoélectrique dans les cellules semi-conductrices en silicium. Son rendement est typiquement de 15 à 22 %."
          },
          {
            type: 'true-false',
            statement: "1 kilowattheure (kWh) est égal à 1 000 joules.",
            isTrue: false,
            explanation: "Faux. 1 kWh = 1 000 W × 3 600 s = 3 600 000 J = 3,6 × 10⁶ J. Le kilowattheure est une unité d'énergie beaucoup plus grande que le joule, utilisée pour exprimer des quantités d'énergie à l'échelle des appareils électroménagers et des factures d'électricité."
          }
        ]
      }
    ]
  }
];
