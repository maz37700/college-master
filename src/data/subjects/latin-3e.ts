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
  },
  {
    id: 'lat-3e-ch2',
    subjectId: 'latin',
    grade: '3e',
    title: "La société romaine",
    description: "Comprendre l'organisation sociale de Rome antique : les ordres, les classes sociales et l'esclavage",
    order: 2,
    lessons: [
      {
        id: 'lat-3e-ch2-l1',
        title: "L'organisation sociale de Rome : ordres, classes et esclavage",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Les grands ordres de la société romaine",
            content: "La société romaine est hiérarchisée en ordres (ordines) clairement définis par la naissance, la richesse et les fonctions exercées.\n\nLes deux ordres supérieurs (les honestiores) :\n\n1. L'ordre sénatorial (ordo senatorius) :\n- Les sénateurs forment l'élite suprême de Rome.\n- Ils doivent posséder au minimum 1 million de sesterces.\n- Ils portent la toga praetexta (bordée de pourpre) et la latus clavus (large bande de pourpre sur la tunique).\n- Ils ont accès aux plus hautes magistratures (consul, préteur, censeur, dictateur).\n- Leur rang est héréditaire : les fils de sénateurs naissent dans l'ordre sénatorial.\n\n2. L'ordre équestre (ordo equester) :\n- Origine militaire : ces cavaliers (equites) formaient initialement la cavalerie romaine.\n- Ils doivent posséder au minimum 400 000 sesterces.\n- Ils portent l'angustus clavus (bande de pourpre étroite) et un anneau d'or.\n- Ils exercent des fonctions financières et administratives importantes (chevaliers d'affaires, publicains, gouverneurs de provinces).\n- Le préfet du prétoire (commandant de la garde impériale) est souvent un chevalier.\n\n3. L'ordre décurional (ordo decurionum) :\n- Les notables des cités et municipes de l'Empire.\n- Ils siègent dans les curies locales (équivalent des sénat municipaux).\n- Ils gèrent les affaires des cités."
          },
          {
            type: 'keypoint',
            title: "Les citoyens romains (cives romani) : le populus",
            content: "La citoyenneté romaine (civitas romana) est l'un des statuts les plus enviés du monde antique. Elle confère des droits et des devoirs précis.\n\nDroits du citoyen romain (ius civile) :\n- Ius suffragii : droit de vote aux comices (assemblées populaires).\n- Ius honorum : droit d'exercer les magistratures (charges politiques).\n- Ius commercii : droit de contracter des actes juridiques et des transactions commerciales.\n- Ius connubii : droit de contracter un mariage romain légal.\n- Ius provocandi : droit d'appel face à une condamnation (nul ne peut être condamné à mort sans appel au peuple).\n- Droit à la toga virilis (toge blanche du citoyen adulte).\n\nDevoirs du citoyen :\n- Service militaire (militia) obligatoire.\n- Paiement du tributum (impôt direct sur les citoyens des provinces).\n- Participation aux cultes civiques.\n\nExtension de la citoyenneté :\n- En 212 ap. J.-C., l'édit de Caracalla (Constitutio Antoniniana) accorde la citoyenneté romaine à tous les hommes libres de l'Empire.\n- Avant cela, la citoyenneté s'obtenait par naissance, par service militaire (vétérans) ou par affranchissement (pour les esclaves libérés).\n\nLatin essentiel :\n- civis, civis (m./f.) : le/la citoyen(ne)\n- civitas, civitatis (f.) : la cité, la citoyenneté\n- populus, populi (m.) : le peuple\n- libertas, libertatis (f.) : la liberté\n- lex, legis (f.) : la loi"
          },
          {
            type: 'definition',
            title: "Les non-citoyens : étrangers, affranchis et pérégrins",
            content: "La société romaine comprend de nombreuses catégories de personnes qui ne sont pas citoyens romains.\n\nLes pérégrins (peregrini) :\n- Ce sont les habitants libres de l'Empire qui ne sont pas citoyens romains.\n- Ils vivent sous leur propre droit (ius gentium) et non sous le droit romain.\n- Ils peuvent exercer un commerce, mais n'ont pas les droits politiques des citoyens.\n- Avant 212 ap. J.-C., la grande majorité des provinciaux sont des pérégrins.\n\nLes étrangers (barbari ou hostes) :\n- Les barbari sont les peuples vivant hors des frontières de l'Empire (Germains, Gaulois avant la conquête, Parthes...). Le mot « barbare » vient du grec et désigne ceux qui « baragouinent » (ne parlent pas le grec ou le latin).\n- Les hostes (ennemis) sont ceux qui sont en guerre contre Rome.\n\nLes affranchis (liberti) :\n- Un affranchi est un ancien esclave qui a reçu ou obtenu sa liberté.\n- Il doit la liberté à son ancien maître (patronus) envers qui il conserve des obligations (operae : services dus, hereditas : héritage).\n- Il obtient un statut intermédiaire : il est libre mais ne peut pas accéder aux magistratures.\n- Ses fils nés libres peuvent être pleinement citoyens.\n- Des affranchis impériaux ont parfois exercé une influence considérable (Narcissus et Pallas sous Claude).\n\nLatin essentiel :\n- peregrinus, -i (m.) : l'étranger, le pérégrin\n- libertus, -i (m.) : l'affranchi\n- patronus, -i (m.) : le patron (ancien maître d'un affranchi)\n- hospes, hospitis (m.) : l'hôte, l'étranger (sens amical)"
          },
          {
            type: 'keypoint',
            title: "L'esclavage à Rome : servi et condition servile",
            content: "L'esclavage (servitus) est une institution fondamentale de la société romaine. On estime que les esclaves représentaient entre 25 et 35 % de la population d'Italie au Ier siècle av. J.-C.\n\nLes origines de l'esclavage :\n- La guerre : la principale source d'esclaves. Les prisonniers de guerre sont vendus comme esclaves. César fait vendre 53 000 Gaulois à la suite de la bataille d'Alesia (52 av. J.-C.).\n- La naissance : l'enfant d'une esclave naît esclave (verna = esclave né dans la maison).\n- La piraterie et la traite : des marchands d'esclaves (mangones) approvisionnent les marchés.\n- La condamnation : certains crimes pouvaient entraîner la réduction en esclavage.\n- L'abandon d'enfants (exposition) : un enfant exposé pouvait être recueilli et réduit en esclavage.\n\nLes conditions de vie des esclaves :\n- Très variables selon les maîtres et les fonctions exercées.\n- Esclaves agricoles (dans les latifundia) : conditions très dures, travail aux chaînes, mortalité élevée.\n- Esclaves domestiques (servi domestici) : conditions souvent meilleures, vie dans la domus (maison du maître).\n- Esclaves éduqués et spécialisés (paedagogi, secrétaires, médecins, comptables, artisans) : certains jouissent d'une relative aisance.\n- L'esclave peut avoir un pécule (pecunium) : économies personnelles accumulées avec l'accord du maître.\n\nLes révoltes serviles :\n- Plusieurs grandes révoltes d'esclaves ont secoué Rome.\n- La plus célèbre : la révolte de Spartacus (73-71 av. J.-C.) en Italie. Spartacus, gladiateur thrace, leva une armée de plus de 100 000 esclaves. La révolte fut finalement écrasée par Crassus et Pompée.\n\nLatin essentiel :\n- servus, -i (m.) / serva, -ae (f.) : l'esclave\n- dominus, -i (m.) / domina, -ae (f.) : le maître / la maîtresse\n- servitus, servitutis (f.) : l'esclavage\n- manumissio, manumissionis (f.) : l'affranchissement\n- peculium, -i (n.) : le pécule"
          },
          {
            type: 'definition',
            title: "La domus et le pater familias : la cellule familiale romaine",
            content: "La famille romaine (familia) est une structure sociale fondamentale dont le pater familias (père de famille) est le chef absolu.\n\nLa familia au sens romain :\n- Elle comprend non seulement les parents et enfants, mais aussi les esclaves, les affranchis et les clients dépendant du chef de famille.\n- C'est une unité économique, religieuse et juridique.\n\nL'autorité du pater familias (patria potestas) :\n- Il a droit de vie et de mort (ius vitae necisque) sur ses enfants et ses esclaves (théoriquement, cette pratique extrême est rare à l'époque classique).\n- Il peut reconnaître ou abandonner (exposer) un nouveau-né.\n- Il gère tous les biens de la famille (aucun membre de la famille ne peut posséder de biens propres tant que le père vit).\n- Il choisit les conjoints de ses enfants.\n- Il préside aux cultes familiaux des lares et pénates (dieux protecteurs du foyer).\n\nLa condition des femmes (matronae) :\n- La femme libre et citoyenne est respectée mais sous tutelle juridique (tutela).\n- Elle gère le foyer (domus) et veille à l'éducation des enfants.\n- Les matrones illustres (Cornelia, mère des Gracques) jouissent d'un grand prestige social.\n- Elle ne peut pas voter ni exercer de magistrature.\n\nLatin essentiel :\n- familia, -ae (f.) : la famille / le ménage\n- pater, patris (m.) : le père\n- mater, matris (f.) : la mère\n- filius, -i (m.) / filia, -ae (f.) : le fils / la fille\n- domus, -us (f.) : la maison, le foyer"
          },
          {
            type: 'warning',
            title: "Ne pas anachroniser : Rome n'est pas notre époque",
            content: "L'étude de la société romaine exige de ne pas projeter nos valeurs contemporaines sur le passé (ce que les historiens appellent l'anachronisme).\n\nPrincipes méthodologiques importants :\n- L'esclavage à Rome est une institution légale, normale et universellement acceptée dans l'Antiquité. La critiquer au nom des droits de l'homme n'aurait pas de sens dans ce contexte historique.\n- La hiérarchie sociale rigide de Rome est considérée comme naturelle et juste par les Romains eux-mêmes (philosophie stoïcienne, religion).\n- La condition des femmes, très différente de l'égalité contemporaine, s'explique par le contexte culturel et juridique romain.\n\nCela ne signifie pas qu'il ne faut pas porter un regard critique : l'historien analyse, comprend et contextualise, mais il évalue aussi à l'aune des valeurs humanistes.\n\nCertains Romains ont critiqué l'esclavage :\n- Sénèque (Ier s. ap. J.-C.) écrit dans ses Lettres à Lucilius : « Servi sunt. Immo homines. » (Ce sont des esclaves. Mais ce sont aussi des hommes.) — Epistulae, 47.\n- Mais cette critique ne remet pas en cause l'institution elle-même."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'lat-3e-ch2-q1',
        title: "Quiz : La société romaine",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quel est le terme latin désignant un esclave affranchi (libéré par son maître) ?",
            options: ["servus", "peregrinus", "libertus", "civis"],
            correctAnswer: 2,
            explanation: "Un libertus (ou libertinus) est un ancien esclave qui a été affranchi (libéré) par son maître. Il reste lié à son ancien maître (patronus) par des obligations d'assistance et de services (operae). Ses enfants nés après son affranchissement peuvent être pleinement citoyens romains. Le servus est l'esclave, le peregrinus est l'étranger libre non citoyen, le civis est le citoyen."
          },
          {
            id: 'q2',
            question: "Quelle est la principale source d'esclaves à Rome à l'époque républicaine ?",
            options: [
              "La naissance d'enfants d'esclaves.",
              "La condamnation de criminels romains.",
              "La capture de prisonniers de guerre.",
              "L'achat d'esclaves aux marchands orientaux."
            ],
            correctAnswer: 2,
            explanation: "La guerre est la principale source d'esclaves à Rome, surtout à l'époque des grandes conquêtes (IIIe-Ier s. av. J.-C.). Les prisonniers de guerre sont vendus aux enchères après les batailles. César, par exemple, aurait vendu 53 000 Gaulois comme esclaves après la chute d'Alésia en 52 av. J.-C. La naissance d'enfants d'esclaves est aussi une source importante, mais secondaire."
          },
          {
            id: 'q3',
            question: "Qu'est-ce que la patria potestas dans la famille romaine ?",
            options: [
              "L'autorité absolue du pater familias sur l'ensemble de sa familia (femme, enfants, esclaves).",
              "Le droit de vote réservé aux pères de famille dans les assemblées populaires.",
              "L'obligation pour les fils de succéder à leur père dans sa fonction politique.",
              "La transmission héréditaire des propriétés foncières dans la famille romaine."
            ],
            correctAnswer: 0,
            explanation: "La patria potestas désigne l'autorité juridique absolue qu'exerce le pater familias sur tous les membres de sa familia : ses enfants (même adultes), sa femme (dans certains types de mariage), ses petits-enfants, ses esclaves. Elle comprend théoriquement le droit de vie et de mort (ius vitae necisque), bien que ce droit extrême soit rarement exercé à l'époque classique."
          },
          {
            id: 'q4',
            question: "Quel édit de 212 ap. J.-C. accorde la citoyenneté romaine à tous les hommes libres de l'Empire ?",
            options: [
              "La loi Hortensia (287 av. J.-C.)",
              "L'édit de Caracalla (Constitutio Antoniniana)",
              "L'édit de Milan (313 ap. J.-C.)",
              "La loi des Douze Tables (451-450 av. J.-C.)"
            ],
            correctAnswer: 1,
            explanation: "L'édit de Caracalla, ou Constitutio Antoniniana, promulgué en 212 ap. J.-C. par l'empereur Caracalla, accorde la citoyenneté romaine à tous les hommes libres de l'Empire (à l'exception des dediticii, une catégorie de soumis). Avant cet édit, la grande majorité des provinciaux étaient des pérégrins. L'édit de Milan (313) concerne la liberté religieuse et la tolérance du christianisme."
          },
          {
            id: 'q5',
            question: "Qui était Spartacus et pourquoi est-il célèbre dans l'histoire romaine ?",
            options: [
              "Un général romain qui a conquis la Gaule au Ier siècle av. J.-C.",
              "Un philosophe stoïcien qui a critiqué l'esclavage dans ses écrits.",
              "Un gladiateur thrace qui a dirigé une grande révolte d'esclaves (73-71 av. J.-C.).",
              "Un consul romain qui a accordé la liberté à des milliers d'esclaves."
            ],
            correctAnswer: 2,
            explanation: "Spartacus était un gladiateur d'origine thrace qui déclencha en 73 av. J.-C. la troisième guerre servile, la plus importante révolte d'esclaves de l'histoire romaine. Il réunit une armée de plus de 100 000 esclaves et tint en échec les légions romaines pendant deux ans. La révolte fut finalement écrasée en 71 av. J.-C. par Marcus Licinius Crassus. Les 6 000 survivants furent crucifiés le long de la Via Appia."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'lat-3e-ch2-e1',
        title: "Vrai ou Faux : La société romaine",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "À Rome, tous les habitants de l'Empire étaient automatiquement citoyens romains dès le début de la République.",
            isTrue: false,
            explanation: "Faux. La citoyenneté romaine était un statut juridique précis, accordé par la naissance (de parents citoyens), par affranchissement ou par décision politique. La grande majorité des habitants de l'Empire étaient des pérégrins (hommes libres non citoyens). C'est seulement en 212 ap. J.-C. que l'édit de Caracalla accorde la citoyenneté à tous les hommes libres de l'Empire."
          },
          {
            type: 'true-false',
            statement: "Dans la société romaine, les conditions de vie des esclaves étaient identiques quelle que soit leur fonction.",
            isTrue: false,
            explanation: "Faux. Les conditions de vie des esclaves variaient considérablement selon leur fonction et la personnalité de leur maître. Les esclaves agricoles (dans les latifundia) vivaient dans des conditions très dures. Les esclaves domestiques, notamment ceux chargés de l'éducation des enfants (paedagogi), de la comptabilité ou de la médecine, pouvaient vivre dans un relatif confort et même accumuler un pécule."
          },
          {
            type: 'true-false',
            statement: "Le terme latin 'servus' désigne un esclave, et 'dominus' désigne son maître.",
            isTrue: true,
            explanation: "Vrai. Servus, -i (masculin) est le mot latin courant pour désigner l'esclave, et serva, -ae pour l'esclave féminine. Dominus, -i désigne le maître (ou le seigneur) et domina, -ae la maîtresse. Ces mots appartiennent respectivement à la 2e déclinaison. On retrouve leurs traces en français dans des mots comme « servilité » (de servus) et « domination » (de dominus)."
          },
          {
            type: 'true-false',
            statement: "L'ordre équestre (ordo equester) à Rome était composé des cavaliers ayant un cens d'au moins 400 000 sesterces.",
            isTrue: true,
            explanation: "Vrai. L'ordre équestre (chevaliers romains) exigeait un cens (fortune minimale déclarée) de 400 000 sesterces. Ils portent l'angustus clavus (bande de pourpre étroite sur la tunique) et un anneau d'or. Initialement liés à la cavalerie, ils exercent à l'époque classique des fonctions financières, commerciales et administratives importantes. L'ordre sénatorial, supérieur, exigeait lui 1 million de sesterces."
          }
        ]
      }
    ]
  },
  {
    id: 'lat-3e-ch3',
    subjectId: 'latin',
    grade: '3e',
    title: "La littérature latine : Cicéron et Virgile",
    description: "Découvrir les deux plus grands auteurs latins, leurs œuvres majeures et leur importance dans la culture occidentale",
    order: 3,
    lessons: [
      {
        id: 'lat-3e-ch3-l1',
        title: "Cicéron et Virgile : chefs-d'œuvre de la littérature latine",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "La littérature latine : périodes et contexte",
            content: "La littérature latine s'étend sur plusieurs siècles et peut être divisée en grandes périodes :\n\n1. La période archaïque (IIIe-IIe s. av. J.-C.) :\n- Premiers textes littéraires latins : Livius Andronicus (traduction de l'Odyssée), Plaute (comédies), Térence.\n- Caton l'Ancien (234-149 av. J.-C.) : premiers écrits en prose latine (De Agricultura).\n\n2. L'âge d'or ou période classique (Ier s. av. J.-C. - début du Ier s. ap. J.-C.) :\n- C'est la période la plus brillante de la littérature latine.\n- Cicéron (106-43 av. J.-C.) : maître de la prose latine.\n- César (100-44 av. J.-C.) : De bello gallico, Commentarii de bello civili.\n- Lucrèce : De rerum natura (poème philosophique épicurien).\n- Catulle : poésies lyriques.\n- Virgile (70-19 av. J.-C.) : L'Énéide, Les Géorgiques, Les Bucoliques.\n- Horace (65-8 av. J.-C.) : Odes, Épîtres (carpe diem).\n- Ovide (43 av. J.-C. - 17 ap. J.-C.) : Les Métamorphoses, L'Art d'aimer.\n- Tite-Live (59 av. J.-C. - 17 ap. J.-C.) : Ab urbe condita (Histoire de Rome).\n\n3. L'âge d'argent (Ier-IIe s. ap. J.-C.) :\n- Sénèque (philosophe stoïcien), Tacite (historien), Pline le Jeune, Juvénal (satiriste), Martial (épigrammes), Suétone (Vies des douze Césars).\n\nLa littérature latine a profondément influencé toute la culture occidentale, notamment la littérature française (Rabelais, Montaigne, Racine, Voltaire)."
          },
          {
            type: 'keypoint',
            title: "Cicéron (106-43 av. J.-C.) : le maître de l'éloquence",
            content: "Marcus Tullius Cicero (106-43 av. J.-C.) est considéré comme le plus grand orateur et prosateur de la langue latine. Homme politique majeur de la fin de la République romaine, il est à la fois avocat, philosophe, homme d'État et épistolier.\n\nSa vie :\n- Né à Arpinum (Italie centrale) dans une famille équestre.\n- Cursus honorum complet : questeur, édile, préteur, consul en 63 av. J.-C.\n- Son consulat est marqué par l'affaire Catilina : il déjoue la conjuration de Catilina qui voulait renverser la République.\n- Exilé puis rappelé, il s'oppose à Marc Antoine après l'assassinat de César.\n- Assassiné sur ordre de Marc Antoine en 43 av. J.-C. ; ses mains et sa tête sont exposées aux Rostres.\n\nSes œuvres principales :\n- Les Catilinaires (In Catilinam) : 4 discours prononcés au Sénat contre Catilina en 63 av. J.-C. La première Catilinaire commence par : « Quousque tandem abutere, Catilina, patientia nostra ? » (Jusqu'à quand, Catilina, abuseras-tu de notre patience ?)\n- Les Philippiques : 14 discours contre Marc Antoine.\n- De Republica et De Legibus : traités politiques.\n- De Amicitia : traité sur l'amitié.\n- De Senectute : traité sur la vieillesse.\n- Les Lettres (Epistulae) : riche correspondance personnelle, source historique précieuse.\n- De Oratore : traité sur l'art oratoire.\n\nL'influence de Cicéron :\n- Sa prose est devenue le modèle du « latin classique ».\n- Les humanistes de la Renaissance l'ont redécouvert et imité (Pétrarque, Érasme).\n- Ses traductions de la philosophie grecque ont créé une grande partie du vocabulaire philosophique latin et, par là, occidental."
          },
          {
            type: 'keypoint',
            title: "Virgile (70-19 av. J.-C.) : le prince des poètes latins",
            content: "Publius Vergilius Maro (70-19 av. J.-C.) est le plus grand poète latin, surnommé « le prince des poètes » (princeps poetarum). Protégé par Mécène et Auguste, il célèbre les valeurs romaines et la grandeur de l'Empire naissant.\n\nSa vie :\n- Né à Andes, près de Mantoue (Italie du nord), dans une famille de propriétaires terriens.\n- Il connaît la confiscation de ses terres lors des distributions aux vétérans d'Octave (futur Auguste).\n- Protégé par Mécène (conseiller d'Auguste), il compose ses grandes œuvres dans un cadre privilégié.\n- Il meurt à Brindes, en revenant d'un voyage en Grèce, sans avoir pu réviser l'Énéide, qu'il voulait brûler.\n\nSes trois grandes œuvres :\n\n1. Les Bucoliques (42-39 av. J.-C.) :\n- 10 courts poèmes pastoraux (sur la vie des bergers et la nature).\n- Célèbres pour la IVe Bucolique, qui annonce une ère d'or et la naissance d'un enfant sauveur (interprétée au Moyen Âge comme une prophétie du Christ).\n\n2. Les Géorgiques (37-29 av. J.-C.) :\n- 4 livres sur l'agriculture et l'élevage.\n- Chef-d'œuvre de la poésie didactique latine.\n- Célèbrent le travail de la terre et les vertus paysannes romaines.\n\n3. L'Énéide (29-19 av. J.-C.) :\n- L'œuvre maîtresse de la littérature latine, en 12 livres.\n- Raconte le voyage d'Énée, prince troyen, depuis la chute de Troie jusqu'à son arrivée en Italie, où ses descendants fonderont Rome.\n- Imite et rivalise avec Homère (l'Iliade pour les livres 1-6, l'Odyssée pour les livres 7-12).\n- Incipit : « Arma virumque cano... » (Je chante les armes et l'homme...)\n- Glorifie Auguste et la mission divine de Rome : « Tu regere imperio populos, Romane, memento. » (Souviens-toi, Romain, de gouverner les peuples par ta puissance.)"
          },
          {
            type: 'definition',
            title: "L'Énéide : résumé et signification",
            content: "L'Énéide est la grande épopée nationale de Rome, commanditée par Auguste pour donner à Rome un récit fondateur comparable à l'Iliade et l'Odyssée d'Homère.\n\nRésumé de l'Énéide (12 livres) :\n\nLivres 1-6 (le voyage, à l'image de l'Odyssée) :\n- Livre 1 : Tempête envoyée par Junon. Énée échoue à Carthage et rencontre Didon, reine de Carthage.\n- Livre 2 : Récit de la chute de Troie par Énée : le cheval de Troie, la mort de Priam, la fuite d'Énée avec son père Anchise et son fils Ascagne.\n- Livre 4 : Amour tragique entre Énée et Didon. Énée part sur ordre des dieux ; Didon se suicide.\n- Livre 6 : Descente aux Enfers (Catabasis) : Énée, guidé par la Sibylle de Cumes, visite les Enfers et rencontre l'ombre de son père Anchise qui lui prédit la grandeur future de Rome.\n\nLivres 7-12 (la guerre en Italie, à l'image de l'Iliade) :\n- Énée arrive en Italie (Latium) et épouse Lavinia, fille du roi Latinus.\n- Guerre contre Turnus, roi des Rutules, qui revendique Lavinia.\n- Énée tue Turnus au combat final et fonde les prémices de ce qui deviendra Rome.\n\nPersonnages principaux :\n- Énée (Aeneas) : héros, fils de Vénus et du Troyen Anchise, piété incarnée (vir pietate insignis).\n- Didon (Dido) : reine de Carthage, victime de la mission d'Énée.\n- Turnus : rival d'Énée, incarnation de la vaillance guerrière mais aussi de l'obstination.\n- Junon (Iuno) : ennemie des Troyens, obstacle constant à Énée.\n- Vénus : mère d'Énée, protectrice."
          },
          {
            type: 'keypoint',
            title: "L'éloquence romaine et l'art du discours",
            content: "La rhétorique (rhetorica) — l'art de bien parler pour convaincre — est au cœur de la formation intellectuelle romaine. Tout homme politique et avocat romain devait maîtriser l'art oratoire.\n\nLes cinq parties de la rhétorique (selon Cicéron) :\n1. Inventio : trouver les arguments (les preuves, les exemples).\n2. Dispositio : organiser le discours de manière logique et efficace.\n3. Elocutio : choisir les mots et les figures de style pour embellir le discours.\n4. Memoria : mémoriser le discours (pas de notes à l'époque !).\n5. Actio (ou Pronuntiatio) : délivrer le discours avec la voix, le geste et le regard appropriés.\n\nLes trois types de discours :\n- Le discours judiciaire (genus iudiciale) : plaidoirie devant un tribunal.\n- Le discours délibératif (genus deliberativum) : discours politique au Sénat ou devant le peuple.\n- Le discours épidictique (genus demonstrativum) : éloge ou blâme d'une personne (panégyrique).\n\nFigures de style maîtrisées par Cicéron :\n- L'anaphore (répétition en début de phrase) : « Quousque tandem... » (Jusqu'à quand...)\n- La gradation (montée en intensité).\n- L'interrogation rhétorique : poser une question sans attendre de réponse.\n- La personnification : donner vie à des abstractions.\n- Le chiasme : construction en miroir (ABBA).\n\nHéritage : la rhétorique cicéronienne a influencé l'enseignement de la dissertation et de l'argumentation en France jusqu'à aujourd'hui."
          },
          {
            type: 'example',
            title: "Textes latins à commenter : Cicéron et Virgile",
            content: "Voici deux courts extraits fondamentaux, avec analyse :\n\nExtrait 1 — Cicéron, In Catilinam, I, 1 (63 av. J.-C.) :\n« Quousque tandem abutere, Catilina, patientia nostra ? Quam diu etiam furor iste tuus nos eludet ? » \nTraduction : « Jusqu'à quand, Catilina, abuseras-tu de notre patience ? Combien de temps encore ta folie nous échappera-t-elle ? »\n\nAnalyse :\n- Début in medias res : Cicéron attaque sans préambule.\n- Double anaphore (Quousque tandem... / Quam diu...) : insistance oratoire.\n- Interpellation directe (Catilina au vocatif) : effet de mise en accusation publique.\n- furor iste tuus : « cette folie qui est la tienne » — accumulation démonstrative et possessive qui rejette Catilina.\n\nExtrait 2 — Virgile, Énéide, I, 1-3 :\n« Arma virumque cano, Troiae qui primus ab oris / Italiam, fato profugus, Lavinaque venit / litora... »\nTraduction : « Je chante les armes et l'homme qui, le premier, fuyant les rivages de Troie sous la conduite du destin, arriva aux rives laviniennes d'Italie... »\n\nAnalyse :\n- Premier mot : Arma (les armes) → référence à l'Iliade.\n- Deuxième mot : virum (l'homme) → référence à l'Odyssée (« Muse, dis-moi l'aventure de l'homme... »).\n- Cano (je chante) : le poète s'identifie au chantre épique.\n- fato profugus : « exilé par le destin » — le voyage d'Énée est voulu par les dieux, donc inévitable."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'lat-3e-ch3-q1',
        title: "Quiz : La littérature latine — Cicéron et Virgile",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Par quel célèbre incipit commence l'Énéide de Virgile ?",
            options: [
              "« Gallia est omnis divisa in partes tres... »",
              "« Arma virumque cano... »",
              "« Quousque tandem abutere, Catilina... »",
              "« Carpe diem, quam minimum credula postero... »"
            ],
            correctAnswer: 1,
            explanation: "L'Énéide de Virgile commence par « Arma virumque cano... » (Je chante les armes et l'homme...). Ces premiers mots résument le double programme de l'épopée : les guerres (arma, référence à l'Iliade d'Homère) et le voyage d'un homme (virum, référence à l'Odyssée). « Gallia est omnis divisa in partes tres » ouvre la Guerre des Gaules de César ; « Quousque tandem... » est le début de la première Catilinaire de Cicéron."
          },
          {
            id: 'q2',
            question: "Quel événement politique majeur Cicéron affronte-t-il lors de son consulat en 63 av. J.-C. ?",
            options: [
              "L'invasion de Rome par les Gaulois.",
              "La conjuration de Catilina contre la République romaine.",
              "L'assassinat de Jules César aux ides de mars.",
              "La guerre civile entre César et Pompée."
            ],
            correctAnswer: 1,
            explanation: "En 63 av. J.-C., alors que Cicéron est consul, il déjoue la conjuration de Catilina (Lucius Sergius Catilina), un aristocrate endetté qui voulait renverser la République par un coup d'État. Cicéron fit arrêter et exécuter les conjurés sans procès — décision qui lui valut plus tard l'exil. C'est à cette occasion qu'il prononça ses 4 célèbres discours des Catilinaires devant le Sénat."
          },
          {
            id: 'q3',
            question: "Qu'est-ce que la « catabasis » dans l'Énéide de Virgile ?",
            options: [
              "La tempête qui jette Énée sur les côtes de Carthage au début du récit.",
              "Le combat final entre Énée et Turnus au dernier livre.",
              "La descente d'Énée aux Enfers au livre 6, guidé par la Sibylle de Cumes.",
              "Le récit de la chute de Troie et du cheval de bois au livre 2."
            ],
            correctAnswer: 2,
            explanation: "La catabasis (du grec : « descente ») désigne la descente d'Énée aux Enfers au livre 6 de l'Énéide. Guidé par la Sibylle de Cumes, Énée visite les royaumes des morts et y rencontre l'ombre de son père Anchise. Celui-ci lui dévoile la grandeur future de Rome et la ligne des empereurs. C'est l'un des épisodes les plus célèbres de la littérature latine, inspiré de la Nekuia (descente aux Enfers) de l'Odyssée."
          },
          {
            id: 'q4',
            question: "Parmi ces œuvres, laquelle est un traité philosophique de Cicéron (et non un discours) ?",
            options: [
              "Les Catilinaires",
              "Les Philippiques",
              "De Amicitia (Sur l'amitié)",
              "Pro Milone"
            ],
            correctAnswer: 2,
            explanation: "De Amicitia est un traité philosophique de Cicéron qui réfléchit sur la nature de l'amitié véritable. Les Catilinaires et les Philippiques sont des discours politiques. Pro Milone est une plaidoirie judiciaire. Cicéron est l'auteur de nombreux traités philosophiques (De Amicitia, De Senectute, De Republica, De Legibus) qui diffusèrent la philosophie grecque (notamment stoïcisme et académisme) dans le monde romain."
          },
          {
            id: 'q5',
            question: "Quelle est la signification littérale du début de l'Énéide « Arma virumque cano » ?",
            options: [
              "« Je souviens les armes et je chante la gloire de Rome. »",
              "« Je chante les armes et l'homme. »",
              "« Les armes et l'homme parlent d'eux-mêmes. »",
              "« Je rappelle les armes et la vaillance du guerrier. »"
            ],
            correctAnswer: 1,
            explanation: "« Arma virumque cano » se traduit littéralement par « je chante les armes et l'homme ». Arma = les armes (accusatif pluriel neutre), virum = l'homme (accusatif singulier de vir), -que = et (enclitique), cano = je chante (1re personne du singulier de canere, chanter). Ces trois mots annoncent les deux grandes parties de l'épopée : le voyage (comme l'Odyssée) et la guerre en Italie (comme l'Iliade)."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'lat-3e-ch3-e1',
        title: "Vrai ou Faux : La littérature latine",
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Virgile a terminé et corrigé l'Énéide avant sa mort en 19 av. J.-C.",
            isTrue: false,
            explanation: "Faux. Virgile est mort en 19 av. J.-C. à Brindes (Brindisi), de retour d'un voyage en Grèce, sans avoir pu achever la révision finale de l'Énéide. Il avait même exprimé le souhait que l'œuvre soit brûlée si elle n'était pas terminée. C'est Auguste qui, apprenant ce souhait, ordonna à ses exécuteurs testamentaires Varius et Tucca de publier l'Énéide telle quelle. L'œuvre comporte encore quelques vers inachevés."
          },
          {
            type: 'true-false',
            statement: "Dans l'Énéide, le personnage de Didon est la reine de Carthage, qui tombe amoureuse d'Énée avant d'être abandonnée par lui.",
            isTrue: true,
            explanation: "Vrai. Didon (Dido en latin) est la reine fondatrice de Carthage (en Afrique du nord). Énée, rejeté par la tempête sur les côtes africaines, est accueilli par Didon. Sous l'influence de Vénus et Cupidon, Didon tombe éperdument amoureuse d'Énée. Quand Mercure, envoyé par Jupiter, ordonne à Énée de reprendre son voyage vers l'Italie, Didon, désespérée, se donne la mort sur un bûcher. Cet épisode (livres 1 et 4) est parmi les plus dramatiques et émouvants de la littérature latine."
          },
          {
            type: 'true-false',
            statement: "La première Catilinaire de Cicéron est prononcée devant le peuple romain (comices) réuni sur le Forum.",
            isTrue: false,
            explanation: "Faux. La première Catilinaire (In Catilinam I) est prononcée au Sénat romain, dans le temple de Jupiter Stator, en présence de Catilina lui-même. C'est la troisième Catilinaire qui est prononcée devant le peuple romain réuni au Comitium. Cette distinction est importante : Cicéron adapte son discours à son auditoire, selon les règles de la rhétorique."
          },
          {
            type: 'true-false',
            statement: "Le mot latin « cano » dans « Arma virumque cano » est la première personne du singulier du présent de l'indicatif du verbe canere (chanter).",
            isTrue: true,
            explanation: "Vrai. Cano est bien la première personne du singulier du présent de l'indicatif actif de canere (chanter) : je chante. C'est une forme du présent de la 3e conjugaison latine. Le verbe canere (radical can-) donne en français le mot « cantatrice », « cantique » ou encore « incantation ». Ce verbe place d'emblée Virgile dans la tradition des aèdes grecs (chantres de l'épopée)."
          }
        ]
      }
    ]
  }
];
