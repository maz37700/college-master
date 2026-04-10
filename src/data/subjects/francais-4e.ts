import type { Chapter } from '../../types';

export const francais4e: Chapter[] = [
  {
    id: 'fr-4e-ch1',
    subjectId: 'francais',
    grade: '4e',
    title: 'Les figures de style',
    description: 'Identifier et analyser les principales figures de style dans les textes littéraires',
    order: 1,
    lessons: [
      {
        id: 'fr-4e-ch1-l1',
        title: 'Les figures de style : comparaison, métaphore et hyperbole',
        xpReward: 15,
        content: [
          {
            type: 'definition',
            title: 'Figure de style',
            content: "Une figure de style est un procédé d'écriture qui vise à produire un effet particulier sur le lecteur. Les auteurs les utilisent pour rendre leur texte plus expressif, plus imagé ou plus percutant."
          },
          {
            type: 'keypoint',
            title: 'La comparaison',
            content: "La comparaison rapproche deux éléments (le comparé et le comparant) à l'aide d'un outil de comparaison (comme, tel, semblable à, pareil à, ressembler à...).\n\nExemple : « Il est courageux comme un lion. »\n- Comparé : il\n- Outil de comparaison : comme\n- Comparant : un lion"
          },
          {
            type: 'keypoint',
            title: 'La métaphore',
            content: "La métaphore rapproche deux éléments SANS outil de comparaison. C'est une comparaison implicite plus forte et plus poétique.\n\nExemple : « C'est un lion sur le terrain. »\nIci, on assimile directement l'homme au lion, sans \"comme\"."
          },
          {
            type: 'keypoint',
            title: "L'hyperbole",
            content: "L'hyperbole est une exagération volontaire pour renforcer une idée ou une émotion.\n\nExemples :\n- « Je t'ai attendu une éternité ! »\n- « Il y avait un million de personnes dans la rue. »\n- « Je meurs de faim. »"
          },
          {
            type: 'keypoint',
            title: "La personnification et l'allitération",
            content: "La personnification attribue des caractéristiques humaines à un animal ou une chose.\nEx : « Le vent soupirait entre les branches. »\n\nL'allitération est la répétition d'un même son consonantique.\nEx : « Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine)"
          },
          {
            type: 'example',
            title: 'Récapitulatif en contexte',
            content: "Extrait imaginaire :\n« Ses yeux étaient deux étoiles brillantes (métaphore), sa voix douce comme le miel (comparaison). Le public, submergé par des milliers d'émotions (hyperbole), retenait son souffle. »"
          },
          {
            type: 'warning',
            title: 'Ne pas confondre',
            content: "Comparaison : avec un outil de comparaison visible (comme, tel, semblable à...).\nMétaphore : sans outil de comparaison — l'image est directe.\nAstuce : si tu peux retirer « comme » et que la phrase reste compréhensible, c'est une métaphore."
          }
        ]
      }
    ],
    quizzes: [
      {
        id: 'fr-4e-ch1-q1',
        title: 'Quiz : Les figures de style',
        xpReward: 20,
        questions: [
          {
            id: 'q1',
            question: "Dans la phrase « Elle chante comme un rossignol », quelle figure de style est utilisée ?",
            options: ['Une métaphore', 'Une comparaison', 'Une hyperbole', 'Une personnification'],
            correctAnswer: 1,
            explanation: "Il y a un outil de comparaison (« comme »), donc c'est une comparaison. La métaphore, elle, n'utilise pas de mot comparatif."
          },
          {
            id: 'q2',
            question: "« Ce garçon est un vrai requin en affaires. » Quelle est la figure de style employée ?",
            options: ['Une comparaison', 'Une hyperbole', 'Une métaphore', 'Une allitération'],
            correctAnswer: 2,
            explanation: "Il n'y a pas d'outil de comparaison visible. On assimile directement le garçon à un requin : c'est une métaphore."
          },
          {
            id: 'q3',
            question: "« J'ai un million de choses à faire ! » est un exemple de...",
            options: ['Allitération', 'Personnification', 'Comparaison', 'Hyperbole'],
            correctAnswer: 3,
            explanation: "L'hyperbole est une exagération volontaire. Dire « un million de choses » est une façon exagérée d'exprimer qu'on a beaucoup à faire."
          },
          {
            id: 'q4',
            question: "« Le soleil souriait aux promeneurs. » Quelle figure de style identifiez-vous ?",
            options: ['Métaphore', 'Personnification', 'Hyperbole', 'Comparaison'],
            correctAnswer: 1,
            explanation: "On attribue au soleil une action humaine (sourire) : c'est une personnification."
          },
          {
            id: 'q5',
            question: "Dans « Pour qui sont ces serpents qui sifflent sur vos têtes ? », quel procédé sonore est utilisé ?",
            options: ['Une hyperbole', 'Une métaphore', 'Une allitération', 'Une comparaison'],
            correctAnswer: 2,
            explanation: "La répétition du son [s] tout au long du vers constitue une allitération, qui crée un effet sonore évoquant le sifflement des serpents."
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'fr-4e-ch1-e1',
        title: 'Vrai ou Faux : Les figures de style',
        type: 'true-false',
        xpReward: 15,
        items: [
          {
            type: 'true-false',
            statement: "Une métaphore utilise toujours un mot de comparaison comme « comme » ou « tel ».",
            isTrue: false,
            explanation: "C'est la comparaison qui utilise un outil de comparaison. La métaphore, elle, rapproche deux éléments sans outil de comparaison."
          },
          {
            type: 'true-false',
            statement: "L'hyperbole est une figure d'exagération volontaire.",
            isTrue: true,
            explanation: "L'hyperbole consiste à exagérer une idée pour la renforcer, comme « Je suis mort de rire » ou « Il y avait un million de gens »."
          },
          {
            type: 'true-false',
            statement: "La personnification attribue des caractéristiques humaines à des choses ou des animaux.",
            isTrue: true,
            explanation: "Oui, la personnification prête des sentiments, des actions ou des traits humains à des éléments non humains."
          },
          {
            type: 'true-false',
            statement: "« Il court comme le vent » est une métaphore.",
            isTrue: false,
            explanation: "La présence de « comme » en fait une comparaison, pas une métaphore. La version métaphore serait : « Il est le vent sur la piste. »"
          }
        ]
      }
    ]
  }
];
