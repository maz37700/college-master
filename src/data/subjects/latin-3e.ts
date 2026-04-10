import type { Chapter } from '../../types';

export const latin3e: Chapter[] = [
  {
    id: 'lat-3e-ch1',
    subjectId: 'latin',
    grade: '3e',
    title: "La 3e déclinaison",
    description: "Maîtriser la 3e déclinaison latine : noms consonantiques et thèmes en -i",
    order: 1,
    lessons: [
      {
        id: 'lat-3e-ch1-l1',
        title: "La 3e déclinaison : consonantiques et thèmes en -i",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Présentation générale de la 3e déclinaison",
            content: "La 3e déclinaison est la plus riche et la plus variée des déclinaisons latines. Elle regroupe des noms de tous les genres (masculin, féminin, neutre) dont le génitif singulier se termine en -is.\n\nC'est la terminaison du génitif singulier (-is) qui permet d'identifier un nom de la 3e déclinaison dans le dictionnaire.\n\nLa difficulté principale : le nominatif singulier est très variable et n'a pas de terminaison standard prévisible.\n\nOn distingue deux grands groupes :\n- Les noms consonantiques (ou imparisyllabiques) : au nominatif, ils ont une syllabe de moins qu'au génitif. Exemple : rex (1 syllabe) / regis (2 syllabes).\n- Les noms à thème en -i (ou parisyllabiques) : au nominatif, ils ont autant de syllabes qu'au génitif. Exemple : civis (2 syllabes) / civis (2 syllabes).\n\nMéthode : pour trouver le radical d'un nom de la 3e déclinaison, on retire la terminaison -is du génitif singulier."
          },
          {
            type: 'keypoint',
            title: "Les noms consonantiques masculins et féminins (modèle : rex)",
            content: "Le mot-modèle consonantique masculin/féminin est rex, regis (le roi).\n\nSingulier :\n- Nominatif : rex        (le roi — sujet)\n- Vocatif :    rex        (ô roi)\n- Accusatif :  reg-em     (le roi — COD)\n- Génitif :    reg-is     (du roi)\n- Datif :      reg-i      (au roi)\n- Ablatif :    reg-e      (par/avec le roi)\n\nPluriel :\n- Nominatif : reg-es     (les rois — sujet)\n- Vocatif :    reg-es     (ô rois)\n- Accusatif :  reg-es     (les rois — COD)\n- Génitif :    reg-um     (des rois)\n- Datif :      reg-ibus   (aux rois)\n- Ablatif :    reg-ibus   (par/avec les rois)\n\nVocabulaire essentiel (noms consonantiques) :\n- rex, regis (m.) : le roi\n- homo, hominis (m.) : l'homme (l'être humain)\n- consul, consulis (m.) : le consul\n- miles, militis (m.) : le soldat\n- pater, patris (m.) : le père\n- mater, matris (f.) : la mère\n- vox, vocis (f.) : la voix\n- pax, pacis (f.) : la paix\n- lux, lucis (f.) : la lumière\n- virtus, virtutis (f.) : la vertu, la bravoure\n- tempus, temporis (n.) : le temps\n- corpus, corporis (n.) : le corps\n- nomen, nominis (n.) : le nom"
          },
          {
            type: 'keypoint',
            title: "Les noms neutres consonantiques (modèle : corpus)",
            content: "Pour les noms neutres de la 3e déclinaison, la règle fondamentale du neutre s'applique : nominatif = vocatif = accusatif.\n\nLe mot-modèle neutre est corpus, corporis (le corps).\n\nSingulier :\n- Nominatif / Vocatif / Accusatif : corpus\n- Génitif :    corpor-is\n- Datif :      corpor-i\n- Ablatif :    corpor-e\n\nPluriel :\n- Nominatif / Vocatif / Accusatif : corpor-a\n- Génitif :    corpor-um\n- Datif :      corpor-ibus\n- Ablatif :    corpor-ibus\n\nAttention : au nominatif/accusatif pluriel des neutres consonantiques, la terminaison est -a (comme corpus → corpora, tempus → tempora, nomen → nomina).\n\nExemples supplémentaires :\n- caput, capitis (n.) : la tête (capitis → radical capit-)\n- genus, generis (n.) : la race, l'espèce (generis → radical gener-)\n- opus, operis (n.) : l'œuvre (operis → radical oper-)"
          },
          {
            type: 'definition',
            title: "Les noms à thème en -i (parisyllabiques) : modèle civis",
            content: "Les noms à thème en -i ont un radical qui se termine par -i. Leur singulier ressemble aux consonantiques, mais le génitif pluriel est en -ium (et non -um), et l'accusatif pluriel peut être en -is ou -es.\n\nLe mot-modèle est civis, civis (le citoyen, la citoyenne).\n\nSingulier :\n- Nominatif : civis\n- Vocatif :    civis\n- Accusatif :  civ-em\n- Génitif :    civ-is\n- Datif :      civ-i\n- Ablatif :    civ-e\n\nPluriel :\n- Nominatif / Vocatif : civ-es\n- Accusatif :  civ-es (ou civ-is)\n- Génitif :    civ-ium   ← particularité du thème en -i\n- Datif :      civ-ibus\n- Ablatif :    civ-ibus\n\nAutres noms à thème en -i fréquents :\n- navis, navis (f.) : le bateau\n- ignis, ignis (m.) : le feu\n- finis, finis (m.) : la fin, la frontière\n- mons, montis (m.) : la montagne (génitif pluriel montium)\n- pons, pontis (m.) : le pont (génitif pluriel pontium)\n- urbs, urbis (f.) : la ville (génitif pluriel urbium)"
          },
          {
            type: 'keypoint',
            title: "Les noms neutres à thème en -i (modèle : mare)",
            content: "Les neutres à thème en -i ont des particularités supplémentaires.\n\nLe mot-modèle neutre est mare, maris (la mer).\n\nSingulier :\n- Nominatif / Vocatif / Accusatif : mare\n- Génitif :    mar-is\n- Datif :      mar-i\n- Ablatif :    mar-i   ← ablatif en -i (≠ consonantiques qui ont -e)\n\nPluriel :\n- Nominatif / Vocatif / Accusatif : mar-ia   ← terminaison -ia (≠ -a des consonantiques)\n- Génitif :    mar-ium\n- Datif :      mar-ibus\n- Ablatif :    mar-ibus\n\nDifférences clés entre neutres consonantiques et neutres en -i :\n- Ablatif singulier : -e (consonantique) vs -i (thème en -i)\n- Nominatif/Accusatif pluriel : -a (consonantique) vs -ia (thème en -i)\n- Génitif pluriel : -um (consonantique) vs -ium (thème en -i)\n\nAutres neutres à thème en -i : animal, animalis (l'animal) ; cubile, cubilis (le lit, le repaire)."
          },
          {
            type: 'warning',
            title: "Points de vigilance pour la 3e déclinaison",
            content: "La 3e déclinaison est source d'erreurs fréquentes. Voici les pièges principaux :\n\n1. Le nominatif singulier ne prédit pas le radical : il faut toujours apprendre le génitif singulier.\n   Exemple : rex → regis (radical : reg-), homo → hominis (radical : homin-)\n\n2. Certaines terminaisons sont communes à plusieurs cas et genres :\n   - -es peut être nominatif OU accusatif pluriel (masc./fém.)\n   - -i peut être datif singulier OU ablatif singulier (thème en -i)\n\n3. La distinction entre génitif pluriel en -um (consonantiques) et -ium (thèmes en -i) est importante pour la compréhension des textes.\n\n4. Les neutres : toujours vérifier si un nom neutre est consonantique ou à thème en -i, car l'ablatif singulier diffère (-e vs -i) ainsi que le nominatif/accusatif pluriel (-a vs -ia).\n\n5. Ne pas confondre -is de génitif singulier et -is de nominatif singulier (pour civis, navis, etc.)."
          },
          {
            type: 'example',
            title: "Analyser et traduire des phrases avec la 3e déclinaison",
            content: "Méthode : identifier le cas et le genre de chaque nom de la 3e déclinaison, puis traduire la phrase.\n\nPhrase 1 : Rex milites in hostes ducit.\n- Rex → nominatif singulier (rex, regis, m.) → sujet : le roi\n- milites → accusatif pluriel (miles, militis, m.) → COD : les soldats\n- in hostes → préposition in + accusatif → vers les ennemis\n- ducit → 3e pers. sing. de ducere → conduit\n→ « Le roi conduit les soldats vers les ennemis. »\n\nPhrase 2 : Pax civibus grata est.\n- Pax → nominatif sing. (pax, pacis, f.) → sujet : la paix\n- civibus → datif pluriel (civis, civis) → aux citoyens\n- grata → nominatif fém. sing. → attribut : agréable, bienvenue\n- est → 3e pers. sing. de esse → est\n→ « La paix est bienvenue pour les citoyens. »\n\nPhrase 3 : Corpora militum in campo iacent.\n- Corpora → nominatif/accusatif pluriel neutre (corpus, corporis) → sujet : les corps\n- militum → génitif pluriel (miles, militis) → des soldats\n- in campo → ablatif de lieu → dans la plaine\n- iacent → 3e pers. plur. de iacere → gisent\n→ « Les corps des soldats gisent dans la plaine. »"
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'lat-3e-ch1-q1',
        title: "Quiz : La 3e déclinaison latine",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle terminaison du génitif singulier permet d'identifier un nom de la 3e déclinaison ?",
            options: ["-ae", "-i", "-is", "-us"],
            correctAnswer: 2,
            explanation: "Les noms de la 3e déclinaison se reconnaissent à leur génitif singulier en -is. C'est pour cette raison que le dictionnaire latin donne toujours le nominatif et le génitif : par exemple rex, regis ou civis, civis. La terminaison -ae est celle du génitif de la 1re déclinaison, -i celle de la 2e déclinaison."
          },
          {
            id: 'q2',
            question: "Quelle est la terminaison du génitif pluriel des noms à thème en -i de la 3e déclinaison ?",
            options: ["-um", "-orum", "-ium", "-arum"],
            correctAnswer: 2,
            explanation: "Les noms à thème en -i de la 3e déclinaison ont un génitif pluriel en -ium, ce qui les distingue des noms consonantiques dont le génitif pluriel est -um. Exemple : civis → civium (des citoyens) ; mons → montium (des montagnes)."
          },
          {
            id: 'q3',
            question: "Dans la phrase « Pax civibus grata est », quel est le cas du mot « civibus » ?",
            options: [
              "Nominatif pluriel",
              "Accusatif pluriel",
              "Datif pluriel",
              "Ablatif singulier"
            ],
            correctAnswer: 2,
            explanation: "Civibus est le datif (ou ablatif) pluriel de civis, civis (le citoyen). Dans cette phrase, il s'agit d'un datif d'intérêt ou d'attribution : « La paix est agréable pour les citoyens ». Les formes du datif et de l'ablatif pluriel sont identiques (-ibus) pour tous les noms de la 3e déclinaison."
          },
          {
            id: 'q4',
            question: "Pour les neutres à thème en -i (comme mare, maris), quelle est la terminaison du nominatif/accusatif pluriel ?",
            options: ["-a", "-ia", "-es", "-ium"],
            correctAnswer: 1,
            explanation: "Les neutres à thème en -i de la 3e déclinaison ont un nominatif/accusatif pluriel en -ia. Exemple : mare (la mer) → maria (les mers). Cette terminaison -ia les distingue des neutres consonantiques qui ont -a au pluriel (ex. : corpus → corpora)."
          },
          {
            id: 'q5',
            question: "Lequel de ces mots français vient du latin « pax, pacis » (la paix) ?",
            options: ["Pays", "Pacifique", "Paisible", "Les deux réponses b et c sont correctes"],
            correctAnswer: 3,
            explanation: "Les mots « pacifique » (qui aime la paix) et « paisible » viennent tous deux du latin pax, pacis. On retrouve aussi « pacifier », « pacte » et même le prénom Pascal. L'océan Pacifique doit son nom à l'explorateur Magellan qui le trouva calme (pacifique) lors de sa traversée en 1520."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'lat-3e-ch1-e1',
        title: "Vrai ou Faux : La 3e déclinaison",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Le nominatif singulier d'un nom de la 3e déclinaison permet toujours de prévoir son radical.",
            isTrue: false,
            explanation: "Faux. Le nominatif singulier de la 3e déclinaison est très irrégulier et ne permet pas de prévoir le radical. Il faut toujours apprendre le couple nominatif/génitif. Exemple : rex (nominatif) → regis (génitif), radical reg-. Le radical se trouve en retirant -is du génitif singulier."
          },
          {
            type: 'true-false',
            statement: "Le datif et l'ablatif pluriel de tous les noms de la 3e déclinaison se terminent en -ibus.",
            isTrue: true,
            explanation: "Vrai. Quelle que soit la sous-catégorie (consonantiques, thèmes en -i, masculins, féminins ou neutres), le datif et l'ablatif pluriel de la 3e déclinaison se terminent toujours en -ibus. Exemples : militibus (aux soldats / par les soldats), civibus (aux citoyens / par les citoyens)."
          },
          {
            type: 'true-false',
            statement: "Les noms parisyllabiques de la 3e déclinaison ont autant de syllabes au nominatif singulier qu'au génitif singulier.",
            isTrue: true,
            explanation: "Vrai. Les noms parisyllabiques (à thème en -i) ont le même nombre de syllabes au nominatif et au génitif singulier. Exemple : civis (2 syllabes) / civis (2 syllabes). En revanche, les imparisyllabiques (consonantiques) ont une syllabe de moins au nominatif : rex (1 syllabe) / regis (2 syllabes)."
          },
          {
            type: 'true-false',
            statement: "Pour les noms neutres de la 3e déclinaison à thème en -i, l'ablatif singulier se termine en -e, comme pour les consonantiques.",
            isTrue: false,
            explanation: "Faux. Pour les neutres à thème en -i (comme mare, maris), l'ablatif singulier se termine en -i (exemple : mari), et non en -e comme pour les consonantiques (exemple : corpore). C'est l'une des différences caractéristiques entre les deux sous-groupes de la 3e déclinaison."
          }
        ]
      }
    ]
  }
];
