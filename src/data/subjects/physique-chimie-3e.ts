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
  },
  {
    id: 'pc-3e-ch2',
    subjectId: 'physique-chimie',
    grade: '3e',
    title: "Les atomes et la structure de la matière",
    description: "Découvrir le modèle de l'atome, la constitution de la matière et le tableau périodique des éléments",
    order: 2,
    lessons: [
      {
        id: 'pc-3e-ch2-l1',
        title: "L'atome, la matière et le tableau périodique",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce que la matière ? Atomes et molécules",
            content: "Toute la matière qui nous entoure est constituée de minuscules particules appelées atomes. Un atome est la plus petite unité d'un élément chimique qui conserve les propriétés de cet élément.\n\nQuelques chiffres pour apprécier l'échelle :\n- Diamètre d'un atome : environ 1 à 3 ångströms (1 Å = 10⁻¹⁰ m)\n- 1 gramme de carbone contient environ 5 × 10²² atomes\n- Les atomes sont si petits qu'un seul grain de sable en contient plus d'atomes que la Terre n'a de grains de sable.\n\nLes molécules sont des assemblages d'atomes liés entre eux par des liaisons chimiques covalentes :\n- Eau : H₂O (2 atomes d'hydrogène + 1 atome d'oxygène)\n- Dioxyde de carbone : CO₂ (1 atome de carbone + 2 atomes d'oxygène)\n- Diazote : N₂ (2 atomes d'azote)\n- Glucose : C₆H₁₂O₆ (6 C + 12 H + 6 O)\n\nUn corps pur est composé d'un seul type de molécule ou d'atome. Un mélange contient plusieurs types de particules différentes."
          },
          {
            type: 'keypoint',
            title: "Le modèle de l'atome : noyau et électrons",
            content: "Le modèle simplifié de l'atome utilisé au collège est le modèle planétaire :\n\nL'atome est constitué de deux parties :\n1. Le noyau, au centre, très petit mais très dense :\n   - Contient des protons (charge positive, notée p⁺)\n   - Contient des neutrons (sans charge électrique, notés n⁰)\n   - Le noyau concentre presque toute la masse de l'atome.\n2. Le nuage électronique, autour du noyau :\n   - Contient des électrons (charge négative, notés e⁻)\n   - Les électrons se déplacent sur des couches (niveaux d'énergie).\n   - La 1re couche peut contenir au maximum 2 électrons, la 2e et la 3e 8 électrons chacune.\n\nUn atome est électriquement neutre : le nombre de protons = le nombre d'électrons.\n\nLes caractéristiques d'un atome :\n- Z (numéro atomique) = nombre de protons = nombre d'électrons (atome neutre)\n- A (nombre de masse) = nombre de protons + nombre de neutrons\n- Nombre de neutrons = A - Z"
          },
          {
            type: 'definition',
            title: "Les éléments chimiques et le tableau périodique",
            content: "Un élément chimique est défini par son numéro atomique Z (nombre de protons dans le noyau). Tous les atomes d'un même élément ont le même nombre de protons.\n\nLe tableau périodique de Mendeleïev (1869) classe les 118 éléments connus par ordre croissant de numéro atomique Z et les regroupe par propriétés chimiques similaires.\n\nOrganisation du tableau :\n- Les lignes horizontales s'appellent des périodes (7 périodes).\n- Les colonnes verticales s'appellent des groupes ou familles (18 groupes).\n- Les éléments d'un même groupe ont des propriétés chimiques similaires car ils ont le même nombre d'électrons sur leur couche externe.\n\nFamilles importantes à connaître pour le Brevet :\n- Groupe 1 (colonne 1) : les alcalins (Li, Na, K...) — très réactifs avec l'eau\n- Groupe 17 : les halogènes (F, Cl, Br, I...) — forment des sels avec les métaux\n- Groupe 18 : les gaz nobles (He, Ne, Ar...) — très stables, peu réactifs\n- Métaux : la grande majorité du tableau (Fe, Cu, Zn, Al...)\n- Non-métaux : H, C, N, O, S, P, halogènes, gaz nobles\n\nÉléments incontournables :\n- H (Z=1) : hydrogène\n- C (Z=6) : carbone\n- N (Z=7) : azote\n- O (Z=8) : oxygène\n- Na (Z=11) : sodium\n- Fe (Z=26) : fer"
          },
          {
            type: 'keypoint',
            title: "Les ions : atomes chargés électriquement",
            content: "Un ion est un atome (ou un groupe d'atomes) qui a gagné ou perdu un ou plusieurs électrons, ce qui lui confère une charge électrique.\n\nFormation des ions :\n- Un atome qui perd des électrons → ion positif (cation)\n  Exemple : Na → Na⁺ + e⁻ (le sodium perd 1 électron → ion sodium)\n- Un atome qui gagne des électrons → ion négatif (anion)\n  Exemple : Cl + e⁻ → Cl⁻ (le chlore gagne 1 électron → ion chlorure)\n\nIons importants à connaître :\n- Na⁺ : ion sodium (dans l'eau de mer, le sel de cuisine)\n- Cl⁻ : ion chlorure (dans l'eau de mer, le sel)\n- Ca²⁺ : ion calcium (dans les os, l'eau calcaire)\n- Fe²⁺ et Fe³⁺ : ions fer II et fer III (rouille)\n- H⁺ : ion hydronium (solutions acides)\n- OH⁻ : ion hydroxyde (solutions basiques)\n- SO₄²⁻ : ion sulfate\n- NO₃⁻ : ion nitrate (engrais)\n\nLe sel de cuisine (chlorure de sodium) est formé d'ions Na⁺ et Cl⁻ : NaCl."
          },
          {
            type: 'definition',
            title: "Les isotopes : même élément, masse différente",
            content: "Des atomes du même élément chimique (même Z, même nombre de protons) mais avec un nombre différent de neutrons sont appelés des isotopes.\n\nExemples :\n- Le carbone a 3 isotopes naturels :\n  - Carbone 12 : ¹²C (Z=6, A=12, 6 neutrons) — le plus abondant (98,9 %)\n  - Carbone 13 : ¹³C (Z=6, A=13, 7 neutrons) — stable (1,1 %)\n  - Carbone 14 : ¹⁴C (Z=6, A=14, 8 neutrons) — radioactif (utilisé en datation)\n- L'hydrogène a 3 isotopes :\n  - Hydrogène : ¹H (1 proton, 0 neutron)\n  - Deutérium : ²H (1 proton, 1 neutron)\n  - Tritium : ³H (1 proton, 2 neutrons) — radioactif\n\nApplication : la datation au carbone 14 est utilisée par les archéologues pour dater des matières organiques vieilles de 300 à 50 000 ans.\n\nNotation d'un nucléide : ᴬ_Z X où A est le nombre de masse et Z le numéro atomique."
          },
          {
            type: 'warning',
            title: "À ne pas confondre : atome, ion, molécule et corps pur",
            content: "Ces quatre notions sont souvent source de confusion :\n\n- ATOME : particule élémentaire électriquement neutre. Ex : un atome de fer Fe.\n- ION : atome ou groupe d'atomes chargé électriquement (a perdu ou gagné des électrons). Ex : Fe²⁺, Cl⁻.\n- MOLÉCULE : assemblage électriquement neutre de plusieurs atomes liés par des liaisons covalentes. Ex : H₂O, CO₂, C₆H₁₂O₆.\n- CORPS PUR : substance composée d'un seul type d'entité chimique (atomes, ions ou molécules identiques). Ex : l'eau pure ne contient que des molécules H₂O.\n\nAttention : le dioxygène O₂ est une molécule (deux atomes d'oxygène liés), différente de l'atome d'oxygène O et de l'ozone O₃.\n\nDans un cristal ionique comme NaCl, il n'y a pas de molécules mais un réseau d'ions Na⁺ et Cl⁻ alternés."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-3e-ch2-q1',
        title: "Quiz : Les atomes et la structure de la matière",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans un atome neutre, quelle relation lie le nombre de protons et le nombre d'électrons ?",
            options: [
              "Le nombre de protons est toujours supérieur au nombre d'électrons.",
              "Le nombre de protons est égal au nombre d'électrons.",
              "Le nombre d'électrons est toujours le double du nombre de protons.",
              "Il n'y a aucune relation entre ces deux nombres."
            ],
            correctAnswer: 1,
            explanation: "Un atome est électriquement neutre : les charges positives des protons et les charges négatives des électrons se compensent exactement. Donc le nombre de protons (Z) est toujours égal au nombre d'électrons dans un atome neutre. Si cet équilibre est rompu, l'atome devient un ion (chargé)."
          },
          {
            id: 'q2',
            question: "Que représente le nombre de masse A d'un atome ?",
            options: [
              "Le nombre de protons uniquement.",
              "Le nombre d'électrons uniquement.",
              "La somme du nombre de protons et du nombre de neutrons.",
              "La masse de l'atome exprimée en grammes."
            ],
            correctAnswer: 2,
            explanation: "Le nombre de masse A représente le nombre total de nucléons (particules du noyau) : A = nombre de protons (Z) + nombre de neutrons. Exemple : pour le carbone 12 (¹²C), A=12, Z=6, donc il y a 12-6=6 neutrons. A n'est pas la masse en grammes, mais une valeur sans unité."
          },
          {
            id: 'q3',
            question: "Qu'est-ce qu'un ion positif (cation) ?",
            options: [
              "Un atome qui a gagné des protons.",
              "Un atome qui a perdu des électrons.",
              "Un atome qui a gagné des neutrons.",
              "Un atome qui a gagné des électrons."
            ],
            correctAnswer: 1,
            explanation: "Un ion positif (cation) est un atome qui a perdu un ou plusieurs électrons. Ayant alors plus de protons (charge +) que d'électrons (charge -), il est chargé positivement. Exemple : Na perd 1 électron → Na⁺. L'ion négatif (anion) est au contraire un atome qui a gagné des électrons."
          },
          {
            id: 'q4',
            question: "Dans le tableau périodique, que partagent les éléments d'une même colonne (groupe) ?",
            options: [
              "Le même nombre de masse A.",
              "Le même nombre de neutrons.",
              "Le même nombre d'électrons sur leur couche externe.",
              "La même masse atomique."
            ],
            correctAnswer: 2,
            explanation: "Les éléments d'un même groupe (colonne) du tableau périodique ont le même nombre d'électrons sur leur couche externe (électrons de valence). C'est ce nombre qui détermine les propriétés chimiques d'un élément. Par exemple, tous les halogènes (groupe 17) ont 7 électrons sur leur couche externe et cherchent à en gagner 1."
          },
          {
            id: 'q5',
            question: "Deux isotopes d'un même élément chimique diffèrent par :",
            options: [
              "Leur nombre de protons.",
              "Leur nombre d'électrons.",
              "Leur nombre de neutrons.",
              "Leur position dans le tableau périodique."
            ],
            correctAnswer: 2,
            explanation: "Les isotopes sont des atomes du même élément (même Z, même nombre de protons et d'électrons) qui diffèrent par leur nombre de neutrons. Exemple : ¹²C et ¹⁴C ont tous les deux Z=6 protons, mais ¹²C a 6 neutrons et ¹⁴C en a 8. Leurs propriétés chimiques sont quasi identiques, mais leurs propriétés physiques et nucléaires diffèrent."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-3e-ch2-e1',
        title: "Vrai ou Faux : Les atomes et la matière",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le noyau d'un atome est constitué de protons et d'électrons.",
            isTrue: false,
            explanation: "Faux. Le noyau est constitué de protons (chargés positivement) et de neutrons (neutres). Les électrons ne se trouvent pas dans le noyau, mais dans le nuage électronique qui entoure le noyau. Ce sont les électrons qui sont impliqués dans les réactions chimiques et les liaisons entre atomes."
          },
          {
            type: 'true-false',
            statement: "Un ion chlorure Cl⁻ est un atome de chlore qui a gagné un électron supplémentaire.",
            isTrue: true,
            explanation: "Vrai. L'atome de chlore possède 17 électrons. En gagnant 1 électron supplémentaire, il devient l'ion chlorure Cl⁻ qui possède 18 électrons mais toujours 17 protons, d'où la charge globale de -1. Les halogènes (dont le chlore) ont tendance à gagner 1 électron pour atteindre la configuration stable d'un gaz noble."
          },
          {
            type: 'true-false',
            statement: "Tous les atomes d'un même élément chimique possèdent obligatoirement le même nombre de protons.",
            isTrue: true,
            explanation: "Vrai. C'est précisément le nombre de protons (numéro atomique Z) qui définit l'élément chimique. Tous les atomes de carbone ont Z=6 protons, tous les atomes d'oxygène ont Z=8 protons, etc. Des atomes avec des nombres de protons différents sont des éléments différents. Des atomes du même élément peuvent différer par leur nombre de neutrons (isotopes)."
          },
          {
            type: 'true-false',
            statement: "La molécule de dioxygène O₂ et l'atome d'oxygène O sont identiques sur le plan chimique.",
            isTrue: false,
            explanation: "Faux. L'atome d'oxygène O est une particule isolée, très réactive, qui existe rarement seule dans la nature. La molécule de dioxygène O₂ est formée de deux atomes d'oxygène liés par une double liaison covalente. C'est sous forme de O₂ que l'oxygène existe dans l'air. L'ozone O₃ est encore une autre entité différente."
          },
          {
            type: 'true-false',
            statement: "Dans le tableau périodique, les éléments sont classés par ordre croissant de leur nombre de neutrons.",
            isTrue: false,
            explanation: "Faux. Les éléments sont classés par ordre croissant de leur numéro atomique Z (nombre de protons), et non par leur nombre de neutrons. C'est Mendeleïev qui a établi ce classement en 1869, d'abord par masse atomique croissante, avant que la notion de numéro atomique soit précisée au XXe siècle."
          }
        ]
      }
    ]
  },
  {
    id: 'pc-3e-ch3',
    subjectId: 'physique-chimie',
    grade: '3e',
    title: "Les réactions chimiques",
    description: "Comprendre ce qu'est une réaction chimique, la loi de conservation de la masse et les équations bilan",
    order: 3,
    lessons: [
      {
        id: 'pc-3e-ch3-l1',
        title: "Réactions chimiques, équations bilan et conservation de la masse",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce qu'une réaction chimique ?",
            content: "Une réaction chimique est une transformation au cours de laquelle des substances initiales (les réactifs) disparaissent pour donner naissance à de nouvelles substances (les produits), avec des liaisons chimiques qui se cassent et se forment.\n\nCaractéristiques d'une réaction chimique :\n- Les réactifs sont les substances qui disparaissent (consommées).\n- Les produits sont les nouvelles substances qui apparaissent (formées).\n- Les atomes ne disparaissent pas et ne se créent pas : ils se réarrangent.\n- Une réaction chimique s'accompagne souvent de signes observables :\n  * Changement de couleur\n  * Dégagement de gaz (bulles)\n  * Formation d'un précipité (solide dans un liquide)\n  * Dégagement ou absorption de chaleur (réaction exothermique ou endothermique)\n  * Émission de lumière\n\nExemples de réactions chimiques du quotidien :\n- La combustion du bois ou du gaz naturel\n- La rouille du fer en présence d'eau et d'oxygène\n- La digestion des aliments\n- La photosynthèse des plantes\n- L'effervescence d'un comprimé d'aspirine dans l'eau"
          },
          {
            type: 'keypoint',
            title: "La loi de conservation de la masse (loi de Lavoisier)",
            content: "La loi de conservation de la masse a été formulée par Antoine Lavoisier en 1789 :\n\n« Rien ne se perd, rien ne se crée, tout se transforme. »\n\nÉnoncé scientifique : lors d'une réaction chimique, la masse totale des réactifs est égale à la masse totale des produits.\n\nm(réactifs) = m(produits)\n\nExplication atomique : cette loi est une conséquence du fait que les atomes ne sont ni créés ni détruits lors d'une réaction chimique. Ils se réarrangent simplement pour former de nouvelles molécules. Le nombre et le type d'atomes restent constants.\n\nApplication pratique :\nSi 4 g de fer réagissent avec 3,5 g de soufre pour former du sulfure de fer, la masse de sulfure de fer formée est :\nm(produit) = 4 + 3,5 = 7,5 g\n\nImportance historique : avant Lavoisier, on croyait que les corps qui brûlaient perdaient de la masse. Il montra que c'est parce que les gaz (dioxygène, dioxyde de carbone) n'étaient pas comptabilisés."
          },
          {
            type: 'keypoint',
            title: "L'équation bilan d'une réaction chimique",
            content: "Une équation chimique est une écriture symbolique qui résume une réaction chimique en indiquant les formules des réactifs et des produits avec leurs coefficients stœchiométriques.\n\nStructure d'une équation bilan :\nRéactif 1 + Réactif 2 → Produit 1 + Produit 2\n\nLes coefficients stœchiométriques (les nombres devant les formules) indiquent les proportions dans lesquelles les réactifs réagissent et les produits se forment.\n\nÉquilibrer une équation chimique :\nUne équation est équilibrée quand le nombre d'atomes de chaque élément est identique de chaque côté de la flèche (loi de conservation de la masse).\n\nExemple : combustion du méthane (gaz naturel) :\nCH₄ + 2 O₂ → CO₂ + 2 H₂O\n- À gauche : 1 C, 4 H, 4 O\n- À droite : 1 C, 4 H, 4 O ✓ (équilibrée)\n\nExemple : combustion du carbone :\nC + O₂ → CO₂\n- À gauche : 1 C, 2 O\n- À droite : 1 C, 2 O ✓\n\nExemple : oxydation du fer (rouille) :\n4 Fe + 3 O₂ → 2 Fe₂O₃"
          },
          {
            type: 'definition',
            title: "Combustions et oxydations : réactions importantes",
            content: "La combustion est une réaction chimique exothermique (qui dégage de la chaleur et de la lumière) entre un combustible et un comburant (généralement le dioxygène de l'air).\n\nCombustion complète du carbone :\nC + O₂ → CO₂  (dioxyde de carbone)\n\nCombustion complète des hydrocarbures (ex. propane) :\nC₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O\n\nCombustion incomplète : quand le dioxygène manque, la combustion est incomplète et produit du monoxyde de carbone CO (gaz très dangereux, inodore et toxique) et de la suie (carbone).\n\nL'oxydation du fer (corrosion) :\n4 Fe + 3 O₂ → 2 Fe₂O₃  (rouille = oxyde de fer III)\nCette réaction est très lente et s'accélère en présence d'eau et de sel.\n\nLa photosynthèse (réaction biochimique) :\n6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂\nLes plantes utilisent la lumière solaire pour synthétiser du glucose à partir de dioxyde de carbone et d'eau, en libérant du dioxygène."
          },
          {
            type: 'keypoint',
            title: "Acides, bases et réactions acido-basiques",
            content: "Les acides et les bases sont des familles de substances importantes en chimie.\n\nUn acide est une espèce chimique capable de libérer des ions H⁺ (protons) en solution aqueuse.\n- HCl (acide chlorhydrique) : HCl → H⁺ + Cl⁻\n- H₂SO₄ (acide sulfurique) : solution corrosive\n- CH₃COOH (acide acétique = vinaigre) : acide faible\n\nUne base est une espèce chimique capable de capter des ions H⁺ ou de libérer des ions OH⁻.\n- NaOH (soude, hydroxyde de sodium) : NaOH → Na⁺ + OH⁻\n- NH₃ (ammoniac) : base faible\n- Ca(OH)₂ (chaux éteinte)\n\nLe pH mesure l'acidité ou la basicité d'une solution (de 0 à 14) :\n- pH < 7 : solution acide\n- pH = 7 : solution neutre (eau pure à 25°C)\n- pH > 7 : solution basique (alcaline)\n\nLa réaction de neutralisation acido-basique :\nAcide + Base → Sel + Eau\nExemple : HCl + NaOH → NaCl + H₂O\nL'acide chlorhydrique neutralise la soude pour former du chlorure de sodium (sel) et de l'eau."
          },
          {
            type: 'warning',
            title: "Réaction chimique vs changement d'état physique",
            content: "Il ne faut pas confondre une réaction chimique avec un changement d'état physique :\n\nChangement d'état physique (transformation physique) :\n- Exemple : l'eau qui gèle, qui se vaporise, qui fond.\n- Les molécules ne changent pas : H₂O reste H₂O.\n- La transformation est généralement réversible.\n- La nature chimique des substances est conservée.\n\nRéaction chimique (transformation chimique) :\n- Exemple : l'eau électrolysée qui se décompose en H₂ et O₂.\n- Les liaisons chimiques se cassent et de nouvelles se forment.\n- La nature des substances change : de nouvelles substances apparaissent.\n- La transformation est souvent irréversible (ou difficile à inverser).\n\nCritère de reconnaissance : si de nouvelles substances avec de nouvelles propriétés apparaissent, c'est une réaction chimique. Si la substance reste la même mais change de forme ou d'état, c'est un changement physique."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'pc-3e-ch3-q1',
        title: "Quiz : Les réactions chimiques",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Que dit la loi de conservation de la masse (loi de Lavoisier) ?",
            options: [
              "La masse des produits est toujours supérieure à la masse des réactifs.",
              "Lors d'une réaction chimique, la masse totale des réactifs est égale à la masse totale des produits.",
              "La masse des réactifs diminue progressivement au cours d'une réaction.",
              "Une réaction chimique crée toujours de la matière à partir d'énergie."
            ],
            correctAnswer: 1,
            explanation: "La loi de Lavoisier (1789) stipule que lors d'une réaction chimique, la masse totale des réactifs est égale à la masse totale des produits. Cela s'explique par le fait que les atomes ne sont ni créés ni détruits : ils se réarrangent simplement. La masse totale est donc conservée."
          },
          {
            id: 'q2',
            question: "Lors de la combustion complète du méthane CH₄, quels sont les produits formés ?",
            options: [
              "Monoxyde de carbone CO et eau H₂O",
              "Carbone C et vapeur d'eau H₂O",
              "Dioxyde de carbone CO₂ et eau H₂O",
              "Dioxyde de carbone CO₂ et dioxygène O₂"
            ],
            correctAnswer: 2,
            explanation: "La combustion complète du méthane (gaz naturel) produit du dioxyde de carbone CO₂ et de l'eau H₂O : CH₄ + 2 O₂ → CO₂ + 2 H₂O. La combustion est dite complète quand il y a suffisamment de dioxygène. En cas de manque de dioxygène (combustion incomplète), du monoxyde de carbone CO (toxique) et de la suie se forment."
          },
          {
            id: 'q3',
            question: "Que faut-il vérifier pour qu'une équation chimique soit correctement équilibrée ?",
            options: [
              "Que les coefficients stœchiométriques soient tous égaux.",
              "Que le nombre d'atomes de chaque élément soit le même des deux côtés de la flèche.",
              "Que la somme des indices des formules soit identique à gauche et à droite.",
              "Que les molécules de réactifs soient plus nombreuses que celles des produits."
            ],
            correctAnswer: 1,
            explanation: "Une équation chimique est équilibrée quand le nombre d'atomes de chaque élément chimique est identique de chaque côté de la flèche (à gauche pour les réactifs, à droite pour les produits). Cela traduit la loi de conservation de la masse : les atomes se réarrangent mais ne sont ni créés ni détruits."
          },
          {
            id: 'q4',
            question: "Une solution a un pH de 4. Elle est donc :",
            options: [
              "Neutre",
              "Basique",
              "Acide",
              "Radioactive"
            ],
            correctAnswer: 2,
            explanation: "Le pH mesure l'acidité d'une solution : pH < 7 = acide, pH = 7 = neutre, pH > 7 = basique. Un pH de 4 indique donc une solution acide. Plus le pH est bas, plus la solution est acide (concentrée en ions H⁺). Un jus de citron a un pH d'environ 2, le vinaigre environ 3, le lait environ 6,5."
          },
          {
            id: 'q5',
            question: "Quelle est la différence entre une réaction chimique et un changement d'état physique ?",
            options: [
              "Une réaction chimique est réversible, un changement d'état ne l'est pas.",
              "Lors d'une réaction chimique, de nouvelles substances se forment ; lors d'un changement d'état, la nature chimique est conservée.",
              "Un changement d'état dégage toujours de la chaleur, contrairement à une réaction chimique.",
              "Il n'y a aucune différence : les deux transformations sont équivalentes."
            ],
            correctAnswer: 1,
            explanation: "La différence fondamentale est que lors d'une réaction chimique, des liaisons se cassent et se forment, ce qui produit de nouvelles substances avec de nouvelles propriétés. Lors d'un changement d'état (fusion, vaporisation...), la nature chimique des molécules est conservée : de l'eau reste de l'eau, qu'elle soit solide, liquide ou gazeuse."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'pc-3e-ch3-e1',
        title: "Vrai ou Faux : Les réactions chimiques",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Lors d'une réaction chimique, les atomes des réactifs sont détruits et de nouveaux atomes sont créés pour former les produits.",
            isTrue: false,
            explanation: "Faux. Lors d'une réaction chimique, les atomes ne sont ni créés ni détruits : ils se réarrangent simplement pour former de nouvelles molécules. C'est le principe de conservation de la masse de Lavoisier. Le nombre et le type d'atomes restent identiques avant et après la réaction."
          },
          {
            type: 'true-false',
            statement: "La combustion incomplète d'un combustible peut produire du monoxyde de carbone CO, un gaz toxique et inodore.",
            isTrue: true,
            explanation: "Vrai. Lorsque la combustion est incomplète (manque de dioxygène), elle produit du monoxyde de carbone CO au lieu du dioxyde de carbone CO₂. Le CO est extrêmement dangereux car il est inodore, incolore et se fixe sur l'hémoglobine à la place du dioxygène. C'est pourquoi il faut bien ventiler les pièces chauffées par des appareils à combustion."
          },
          {
            type: 'true-false',
            statement: "L'eau qui bout (passage de l'état liquide à l'état gazeux) est un exemple de réaction chimique.",
            isTrue: false,
            explanation: "Faux. L'eau qui bout est un changement d'état physique (vaporisation), pas une réaction chimique. Les molécules d'eau H₂O restent identiques avant et après : elles passent simplement de l'état liquide à l'état gazeux. Une réaction chimique impliquerait la formation de nouvelles substances avec des liaisons chimiques différentes."
          },
          {
            type: 'true-false',
            statement: "Lors d'une réaction de neutralisation acido-basique entre HCl et NaOH, les produits formés sont du chlorure de sodium (sel) et de l'eau.",
            isTrue: true,
            explanation: "Vrai. La réaction de neutralisation entre l'acide chlorhydrique HCl et l'hydroxyde de sodium NaOH (soude) s'écrit : HCl + NaOH → NaCl + H₂O. Les ions H⁺ de l'acide réagissent avec les ions OH⁻ de la base pour former de l'eau. Les ions Na⁺ et Cl⁻ restent en solution et forment le sel NaCl (chlorure de sodium)."
          }
        ]
      }
    ]
  }
];
