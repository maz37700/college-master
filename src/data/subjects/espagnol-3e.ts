import type { Chapter } from '../../types';

export const espagnol3e: Chapter[] = [
  {
    id: 'esp-3e-ch1',
    subjectId: 'espagnol',
    grade: '3e',
    title: "El subjuntivo presente",
    description: "Comprendre la formation et les principaux emplois du subjonctif présent en espagnol",
    order: 1,
    lessons: [
      {
        id: 'esp-3e-ch1-l1',
        title: "Le subjonctif présent : formation et emplois",
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: "Qu'est-ce que le subjonctif présent (subjuntivo presente) ?",
            content: "Le subjonctif présent (subjuntivo presente) est un mode verbal exprimant non pas un fait réel et objectif, mais une subjectivité : un souhait, un doute, une émotion, une nécessité ou une hypothèse.\n\nContrairement à l'indicatif qui présente les faits comme réels, le subjonctif présente les choses du point de vue du locuteur : ce qu'il désire, craint, doute ou juge nécessaire.\n\nComparaison :\n- Indicatif (fait réel) : Sé que Juan viene. → Je sais que Juan vient. (certitude)\n- Subjonctif (souhait/doute) : Quiero que Juan venga. → Je veux que Juan vienne. (désir)\n\nLe subjonctif est beaucoup plus fréquent en espagnol qu'en français. Il apparaît presque toujours dans une proposition subordonnée introduite par « que »."
          },
          {
            type: 'keypoint',
            title: "Formation du subjonctif présent : verbes réguliers",
            content: "La formation du subjonctif présent repose sur un principe simple : on part de la 1re personne du singulier du présent de l'indicatif, on retire le -o final, et on ajoute les terminaisons du subjonctif.\n\nRègle : radical de « yo » au présent indicatif + terminaisons du subjonctif\n\nTerminaisons pour les verbes en -AR :\n- (yo) habl-e\n- (tú) habl-es\n- (él/ella/Ud.) habl-e\n- (nosotros) habl-emos\n- (vosotros) habl-éis\n- (ellos/Uds.) habl-en\n\nTerminaisons pour les verbes en -ER et -IR :\n- (yo) com-a\n- (tú) com-as\n- (él/ella/Ud.) com-a\n- (nosotros) com-amos\n- (vosotros) com-áis\n- (ellos/Uds.) com-an\n\nAstuce mémorisation : les verbes en -AR prennent les terminaisons en -E, et les verbes en -ER/-IR prennent les terminaisons en -A. C'est le phénomène d'inversion des voyelles thématiques."
          },
          {
            type: 'keypoint',
            title: "Subjonctif des verbes à diphtongue et à alternance vocalique",
            content: "Les verbes à alternance vocalique au présent de l'indicatif conservent cette alternance au subjonctif, selon le même schéma.\n\nVerbes à diphtongue (e→ie, o→ue) — changement aux mêmes personnes qu'à l'indicatif (toutes sauf nosotros et vosotros) :\n\nquerer (vouloir) : quiera, quieras, quiera, queramos, queráis, quieran\npoder (pouvoir) : pueda, puedas, pueda, podamos, podáis, puedan\nvolver (revenir) : vuelva, vuelvas, vuelva, volvamos, volváis, vuelvan\n\nVerbes à alternance e→i (verbes en -IR uniquement) — changement à TOUTES les personnes :\n\npedir (demander) : pida, pidas, pida, pidamos, pidáis, pidan\nsentir (sentir/regretter) : sienta, sientas, sienta, sintamos, sintáis, sientan\ndormir (dormir) : duerma, duermas, duerma, durmamos, durmáis, duerman"
          },
          {
            type: 'definition',
            title: "Les subjonctifs irréguliers à mémoriser absolument",
            content: "Six verbes fondamentaux ont un subjonctif entièrement irrégulier :\n\n- ser (être) : sea, seas, sea, seamos, seáis, sean\n- estar (être/se trouver) : esté, estés, esté, estemos, estéis, estén\n- haber (avoir — auxiliaire) : haya, hayas, haya, hayamos, hayáis, hayan\n- ir (aller) : vaya, vayas, vaya, vayamos, vayáis, vayan\n- saber (savoir) : sepa, sepas, sepa, sepamos, sepáis, sepan\n- dar (donner) : dé, des, dé, demos, deis, den\n\nAttention à ne pas confondre :\n- sea (subjonctif de ser) ≠ esté (subjonctif de estar)\n- vaya (subjonctif de ir) ≠ vaya au sens de « allez ! » (exclamatif)\n\nCes verbes sont très fréquents : il est indispensable de les mémoriser."
          },
          {
            type: 'keypoint',
            title: "Les principaux emplois du subjonctif",
            content: "Le subjonctif présent s'emploie dans plusieurs contextes. Les plus courants en 3e :\n\n1. Après les verbes de volonté, de souhait, de demande (querer que, desear que, pedir que, esperar que, necesitar que) :\n« Quiero que vengas a mi fiesta. » → Je veux que tu viennes à ma fête.\n« Te pido que seas honesto. » → Je te demande d'être honnête.\n\n2. Après les verbes d'émotion (alegrarse de que, tener miedo de que, sentir que, sorprender que) :\n« Me alegra que estés bien. » → Je suis content(e) que tu ailles bien.\n« Es una lástima que no puedas venir. » → C'est dommage que tu ne puisses pas venir.\n\n3. Après les expressions de doute ou de possibilité (dudar que, no creer que, quizás, tal vez, es posible que) :\n« No creo que tenga razón. » → Je ne crois pas qu'il ait raison.\n« Quizás llueva mañana. » → Peut-être qu'il pleuvra demain.\n\n4. Après les expressions d'obligation ou de nécessité impersonnelles (es necesario que, es importante que, hace falta que) :\n« Es necesario que estudies para el examen. » → Il est nécessaire que tu étudies pour l'examen.\n\n5. Pour exprimer un souhait (introduit par « ojalá ») :\n« ¡Ojalá apruebe el Brevet! » → Pourvu que je réussisse le Brevet !"
          },
          {
            type: 'warning',
            title: "Quand NE PAS utiliser le subjonctif",
            content: "Le subjonctif n'est pas utilisé dans tous les cas où le français emploie le subjonctif.\n\nRègle principale : le subjonctif n'apparaît QUE si les deux propositions ont des sujets différents.\n\n- Deux sujets différents → subjonctif : « Quiero que tú estudies. » (Je veux que TU étudies.)\n- Même sujet → infinitif : « Quiero estudiar. » (Je veux étudier. = moi)\n\nApres les verbes de certitude à la forme affirmative, on utilise l'indicatif :\n- « Creo que viene. » (forme affirmative) → indicatif (certitude relative)\n- « No creo que venga. » (forme négative) → subjonctif (doute)\n\nPièges fréquents pour les francophones :\n- « Je suis sûr(e) que... » → Estoy seguro/a de que + indicatif (PAS subjonctif)\n- « Je sais que... » → Sé que + indicatif (PAS subjonctif)\n- « Il est évident que... » → Es evidente que + indicatif (PAS subjonctif)"
          },
          {
            type: 'example',
            title: "Mise en pratique : El futuro de Carmen",
            content: "Contexte : Carmen parle de ses projets et de ses souhaits pour son avenir.\n\n— Quiero que mis padres sepan que trabajo duro. (Je veux que mes parents sachent que je travaille dur.)\n— Espero que sea posible ir a la universidad. (J'espère qu'il sera possible d'aller à l'université.)\n— Mis profesores me piden que estudie más matemáticas. (Mes professeurs me demandent d'étudier davantage les maths.)\n— Es importante que todos tengamos las mismas oportunidades. (Il est important que nous ayons tous les mêmes opportunités.)\n— ¡Ojalá encuentre un trabajo que me guste! (Pourvu que je trouve un travail qui me plaise !)\n\nAnalyse : dans chaque phrase, le subjonctif est déclenché par un verbe principal exprimant un désir (quiero, espero), une demande (piden), une nécessité (es importante) ou un souhait fort (ojalá)."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'esp-3e-ch1-q1',
        title: "Quiz : El subjuntivo presente",
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Quelle est la terminaison du subjonctif présent pour « tú » avec un verbe régulier en -AR (comme hablar) ?",
            options: ["-as", "-es", "-ás", "-és"],
            correctAnswer: 1,
            explanation: "Au subjonctif présent, les verbes réguliers en -AR prennent les terminaisons en -E. Pour la 2e personne du singulier (tú), la terminaison est -es. Exemple : hablar → que tú hables. Les terminaisons en -E pour les -AR sont l'inverse des terminaisons de l'indicatif (inversion des voyelles thématiques)."
          },
          {
            id: 'q2',
            question: "Quelle phrase utilise correctement le subjonctif présent ?",
            options: [
              "Creo que tiene razón.",
              "Sé que ella viene mañana.",
              "Quiero que mis amigos vengan a la fiesta.",
              "Es evidente que hay un problema."
            ],
            correctAnswer: 2,
            explanation: "« Quiero que mis amigos vengan » est correct : le verbe querer (vouloir) exprime un désir, ce qui déclenche le subjonctif (vengan). Les autres phrases utilisent des verbes de certitude (creer affirmatif, saber, ser evidente) qui sont suivis de l'indicatif."
          },
          {
            id: 'q3',
            question: "Quelle est la forme correcte du subjonctif présent du verbe « ser » (être) pour « nosotros » ?",
            options: ["somos", "seamos", "estemos", "éramos"],
            correctAnswer: 1,
            explanation: "Le subjonctif présent de ser est entièrement irrégulier : sea, seas, sea, seamos, seáis, sean. Pour nosotros, la forme est seamos. Ne pas confondre avec estemos, qui est le subjonctif de estar (autre verbe signifiant « être »)."
          },
          {
            id: 'q4',
            question: "Dans quelle situation utilise-t-on l'infinitif plutôt que le subjonctif en espagnol ?",
            options: [
              "Quand on exprime un doute.",
              "Quand les deux propositions ont le même sujet.",
              "Quand le verbe principal est un verbe de volonté.",
              "Quand la phrase est à la forme négative."
            ],
            correctAnswer: 1,
            explanation: "En espagnol, si les deux propositions partagent le même sujet, on utilise l'infinitif et non le subjonctif. Exemple : « Quiero estudiar » (je veux étudier — même sujet) vs « Quiero que tú estudies » (je veux que tu étudies — sujets différents → subjonctif)."
          },
          {
            id: 'q5',
            question: "Laquelle de ces expressions déclenche systématiquement le subjonctif ?",
            options: [
              "Creo que...",
              "Es evidente que...",
              "Sé que...",
              "Es posible que..."
            ],
            correctAnswer: 3,
            explanation: "« Es posible que » (il est possible que) exprime une possibilité et déclenche le subjonctif : « Es posible que llueva mañana. » Les expressions de certitude comme « creo que » (affirmatif), « es evidente que » et « sé que » sont suivies de l'indicatif."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'esp-3e-ch1-e1',
        title: "Complète avec le subjonctif présent",
        type: 'fill-blank',
        xpReward: 15,
        items: [
          {
            type: 'fill-blank',
            sentence: "Quiero que tú {{blank}} (venir) a mi cumpleaños este sábado.",
            answer: "vengas"
          },
          {
            type: 'fill-blank',
            sentence: "Es necesario que todos {{blank}} (estudiar) para el examen del Brevet.",
            answer: "estudien"
          },
          {
            type: 'fill-blank',
            sentence: "Me alegra mucho que vosotros {{blank}} (ser) mis amigos.",
            answer: "seáis"
          },
          {
            type: 'fill-blank',
            sentence: "¡Ojalá nosotros {{blank}} (tener) más tiempo libre este verano!",
            answer: "tengamos"
          }
        ]
      }
    ]
  }
];
