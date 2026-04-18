import { buildCategoryQuestions } from './helpers'

export const europeQuestions = buildCategoryQuestions(
  'europe',
  [
    {
      prompts: [
        'Quel traite de 1957 est un texte fondateur de la construction europeenne ?',
        'Le traite de Rome date de :',
        'Quel texte fondateur de l integration europeenne a ete signe en 1957 ?'
      ],
      options: ['Le traite de Rome', 'Le traite de Lisbonne', 'Le traite de Nice', 'Le traite de Verdun'],
      correctAnswer: 0,
      explanation: 'Le traite de Rome de 1957 est un texte fondateur de la construction europeenne.'
    },
    {
      prompts: [
        'Combien de pays ont fonde la CEE en 1957 ?',
        'La Communaute economique europeenne est creee par combien d Etats fondateurs ?',
        'Le nombre de pays fondateurs de la CEE est de :'
      ],
      options: ['6', '12', '27', '3'],
      correctAnswer: 0,
      explanation: 'La CEE a ete fondee par 6 Etats.'
    },
    {
      prompts: [
        'Quel traite de 1992 cree l Union europeenne ?',
        'Le traite de Maastricht date de :',
        'Quel traite faut-il retenir pour la naissance de l Union europeenne ?'
      ],
      options: ['Le traite de Maastricht', 'Le traite de Rome', 'Le traite de Versailles', 'Le traite de Schengen'],
      correctAnswer: 0,
      explanation: 'Le traite de Maastricht de 1992 cree l Union europeenne.'
    },
    {
      prompts: [
        'Depuis quelle annee les billets et pieces en euro circulent-ils dans plusieurs pays europeens ?',
        'La mise en circulation fiduciaire de l euro date de :',
        'Les billets et pieces en euro sont arrives en :'
      ],
      options: ['2002', '1992', '1989', '2012'],
      correctAnswer: 0,
      explanation: 'Les billets et pieces en euro circulent depuis 2002.'
    },
    {
      prompts: [
        'Combien l Union europeenne compte-t-elle de membres aujourd hui ?',
        'Le nombre d Etats membres de l Union europeenne est de :',
        'L Union europeenne rassemble actuellement :'
      ],
      options: ['27 Etats membres', '12 Etats membres', '31 Etats membres', '18 Etats membres'],
      correctAnswer: 0,
      explanation: 'L Union europeenne compte 27 Etats membres.'
    },
    {
      prompts: [
        'Quelle institution europeenne represente directement les citoyens de l Union ?',
        'Les citoyens de l Union elisent directement :',
        'Parmi les institutions europeennes, laquelle est elue au suffrage universel ?'
      ],
      options: ['Le Parlement europeen', 'La Commission europeenne', 'Le Conseil europeen', 'La Cour des comptes francaise'],
      correctAnswer: 0,
      explanation: 'Le Parlement europeen est elu directement par les citoyens.'
    },
    {
      prompts: [
        'Quelle institution propose notamment des textes et veille a l interet general de l Union ?',
        'Quel organe de l Union europeenne exerce un role d impulsion et de proposition ?',
        'La Commission europeenne est surtout chargee de :'
      ],
      options: ['Proposer et mettre en oeuvre les politiques europeennes', 'Rendre la justice penale francaise', 'Commander l armee francaise', 'Nommer les maires'],
      correctAnswer: 0,
      explanation: 'La Commission europeenne propose des textes et veille a l application du droit de l Union.'
    },
    {
      prompts: [
        'Que permet principalement l espace Schengen ?',
        'L espace Schengen facilite surtout :',
        'Parmi ces propositions, laquelle correspond a l espace Schengen ?'
      ],
      options: ['La libre circulation sans controles systematiques aux frontieres interieures', 'Une monnaie unique mondiale', 'La suppression des elections europeennes', 'Une Constitution unique des Etats membres'],
      correctAnswer: 0,
      explanation: 'Schengen facilite la libre circulation entre plusieurs Etats europeens.'
    },
    {
      prompts: [
        'La devise de l Union europeenne est :',
        'Quelle phrase symbolise l Union europeenne ?',
        'Quel est le motto de l Union europeenne ?'
      ],
      options: ['Unie dans la diversite', 'Liberte, Egalite, Fraternite', 'Travail, Paix, Securite', 'Paix et ordre'],
      correctAnswer: 0,
      explanation: 'La devise de l Union europeenne est "Unie dans la diversite".'
    },
    {
      prompts: [
        'Le Conseil de l Europe fait-il partie de l Union europeenne ?',
        'Quelle affirmation est correcte a propos du Conseil de l Europe ?',
        'Le Conseil de l Europe est :'
      ],
      options: ['Une organisation distincte de l Union europeenne', 'Une chambre du Parlement europeen', 'Le gouvernement de l Union europeenne', 'Le nom officiel du Senat europeen'],
      correctAnswer: 0,
      explanation: 'Le Conseil de l Europe est une organisation distincte de l Union europeenne.'
    },
    {
      prompts: [
        'Que garantit notamment la citoyennete europeenne a un Francais ?',
        'La citoyennete de l Union permet entre autres :',
        'Parmi ces droits, lequel est lie a la citoyennete europeenne ?'
      ],
      options: ['Circuler et voter aux elections municipales et europeennes dans un autre Etat membre selon les regles applicables', 'Nommer les commissaires europeens', 'Supprimer les lois nationales', 'Eviter toute piece d identite'],
      correctAnswer: 0,
      explanation: 'La citoyennete europeenne donne des droits, notamment de circulation et de participation a certaines elections.'
    },
    {
      prompts: [
        'Quelle juridiction de l Union europeenne interprete le droit de l Union ?',
        'Quel organe judiciaire europeen veille a l interpretation du droit de l Union ?',
        'A Luxembourg, quelle cour est chargee du droit de l Union europeenne ?'
      ],
      options: ['La Cour de justice de l Union europeenne', 'La Cour de cassation', 'Le Conseil constitutionnel', 'La CEDH'],
      correctAnswer: 0,
      explanation: 'La Cour de justice de l Union europeenne interprete le droit de l Union.'
    }
  ],
  [
    {
      question: 'Une personne demande si le Conseil de l Europe et l Union europeenne sont la meme chose. Quelle reponse faut-il donner ?',
      options: ['Non, ce sont deux organisations distinctes', 'Oui, ce sont exactement les memes institutions', 'Oui, mais seulement depuis l euro', 'Non, car le Conseil de l Europe est une region francaise'],
      correctAnswer: 0,
      explanation: 'Le Conseil de l Europe est distinct de l Union europeenne.'
    },
    {
      question: 'Pour payer dans plusieurs pays de l Union utilisant la meme monnaie, quelle devise faut-il connaitre ?',
      options: ['L euro', 'Le franc-or', 'La livre tournois', 'Le dollar europeen'],
      correctAnswer: 0,
      explanation: 'L euro circule sous forme de billets et pieces depuis 2002.'
    },
    {
      question: 'Un citoyen francais veut comprendre quelle assemblee europeenne il elira directement. Il s agit :',
      options: ['Du Parlement europeen', 'De la Commission europeenne', 'Du Conseil de l Europe', 'De la BCE nationale'],
      correctAnswer: 0,
      explanation: 'Le Parlement europeen est elu directement par les citoyens.'
    },
    {
      question: 'Une famille voyage d un pays Schengen a un autre. Quel avantage principal cela peut-il illustrer ?',
      options: ['La libre circulation sans controles systematiques aux frontieres interieures', 'La suppression de toutes les lois nationales', 'Le vote automatique aux elections presidentielles', 'La disparition de tous les passeports dans le monde'],
      correctAnswer: 0,
      explanation: 'Schengen facilite la libre circulation entre Etats participants.'
    },
    {
      question: 'Quel traite faut-il citer pour la creation de l Union europeenne en 1992 ?',
      options: ['Le traite de Maastricht', 'Le traite de Rome', 'Le traite de Washington', 'Le traite de Yalta'],
      correctAnswer: 0,
      explanation: 'Le traite de Maastricht cree l Union europeenne.'
    },
    {
      question: 'Une personne pense que l Union europeenne compte 6 membres aujourd hui. Quelle correction faut-il apporter ?',
      options: ['Elle compte 27 Etats membres', 'Elle compte toujours 6 Etats', 'Elle en compte 40', 'Elle en compte 13'],
      correctAnswer: 0,
      explanation: 'L Union europeenne compte 27 Etats membres.'
    },
    {
      question: 'Quel texte de 1957 un manuel d education civique presente comme fondateur de la construction europeenne ?',
      options: ['Le traite de Rome', 'La DDHC', 'La Constitution de 1958', 'La loi de 1905'],
      correctAnswer: 0,
      explanation: 'Le traite de Rome de 1957 est un texte fondateur de la construction europeenne.'
    },
    {
      question: 'Dans un debate, quelqu un cite "Unie dans la diversite". A quoi cette devise correspond-elle ?',
      options: ['A l Union europeenne', 'A la Republique francaise', 'A l ONU', 'A l OTAN'],
      correctAnswer: 0,
      explanation: 'Il s agit de la devise de l Union europeenne.'
    },
    {
      question: 'Un resident francais installe dans un autre pays de l Union demande s il peut voter aux elections municipales de son pays de residence selon les regles en vigueur. La bonne reponse est :',
      options: ['Oui, c est un droit lie a la citoyennete europeenne', 'Non, jamais', 'Oui, mais seulement pour les elections presidentielles de ce pays', 'Non, sauf s il devient ministre'],
      correctAnswer: 0,
      explanation: 'La citoyennete europeenne ouvre le droit de voter et d etre candidat a certaines elections dans l Etat de residence.'
    },
    {
      question: 'Quel organe europeen interprete le droit de l Union et tranche certains litiges a Luxembourg ?',
      options: ['La Cour de justice de l Union europeenne', 'La Cour de cassation', 'Le Conseil d Etat', 'Le Conseil europeen'],
      correctAnswer: 0,
      explanation: 'La CJUE interprete le droit de l Union europeenne.'
    }
  ]
)
