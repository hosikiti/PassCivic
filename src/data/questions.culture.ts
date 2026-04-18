import { buildCategoryQuestions } from './helpers'

export const cultureQuestions = buildCategoryQuestions(
  'culture',
  [
    {
      prompts: [
        'Quel ecrivain est l auteur de "Les Miserables" ?',
        'Qui a ecrit "Les Miserables" ?',
        'Parmi ces auteurs, lequel est associe a "Les Miserables" ?'
      ],
      options: ['Victor Hugo', 'Moliere', 'Marcel Proust', 'Albert Camus'],
      correctAnswer: 0,
      explanation: 'Victor Hugo est l auteur de "Les Miserables".'
    },
    {
      prompts: [
        'Quel dramaturge francais est l auteur du "Malade imaginaire" ?',
        'Qui a ecrit "Le Malade imaginaire" ?',
        'Quel grand auteur de theatre faut-il associer au "Malade imaginaire" ?'
      ],
      options: ['Moliere', 'Voltaire', 'Racine', 'Balzac'],
      correctAnswer: 0,
      explanation: 'Moliere est l auteur du "Malade imaginaire".'
    },
    {
      prompts: [
        'Quel philosophe francais est celebre pour la formule "Je pense, donc je suis" ?',
        'A qui associe-t-on la formule "Je pense, donc je suis" ?',
        'Quel philosophe francais faut-il retenir pour "Cogito ergo sum" ?'
      ],
      options: ['Rene Descartes', 'Jean-Jacques Rousseau', 'Voltaire', 'Simone de Beauvoir'],
      correctAnswer: 0,
      explanation: 'Rene Descartes est celebre pour la formule "Je pense, donc je suis".'
    },
    {
      prompts: [
        'Quelle scientifique francaise a recu deux prix Nobel ?',
        'Qui est la celebre scientifique associee a la radioactivite et a deux prix Nobel ?',
        'Parmi ces personnalites, laquelle a obtenu deux prix Nobel ?'
      ],
      options: ['Marie Curie', 'Sophie Germain', 'George Sand', 'Louise Michel'],
      correctAnswer: 0,
      explanation: 'Marie Curie a recu deux prix Nobel.'
    },
    {
      prompts: [
        'Quel savant francais est associe au vaccin contre la rage et a la pasteurisation ?',
        'Qui faut-il citer pour la pasteurisation ?',
        'Quel scientifique francais a marque l histoire de la microbiologie ?'
      ],
      options: ['Louis Pasteur', 'Auguste Lumiere', 'Gustave Eiffel', 'Claude Monet'],
      correctAnswer: 0,
      explanation: 'Louis Pasteur est un scientifique majeur de la microbiologie.'
    },
    {
      prompts: [
        'Quel peintre est associe au mouvement impressionniste et aux "Nympheas" ?',
        'Qui a peint les "Nympheas" ?',
        'Quel artiste faut-il relier a l impressionnisme et aux jardins de Giverny ?'
      ],
      options: ['Claude Monet', 'Paul Cezanne', 'Auguste Renoir', 'Edgar Degas'],
      correctAnswer: 0,
      explanation: 'Claude Monet est une figure centrale de l impressionnisme.'
    },
    {
      prompts: [
        'Quel monument parisien a ete construit pour l Exposition universelle de 1889 ?',
        'Quel symbole de Paris date de l Exposition universelle de 1889 ?',
        'Parmi ces monuments, lequel a ete concu par Gustave Eiffel ?'
      ],
      options: ['La tour Eiffel', 'Notre-Dame de Paris', 'Le Louvre', 'Le Pantheon'],
      correctAnswer: 0,
      explanation: 'La tour Eiffel a ete construite pour l Exposition universelle de 1889.'
    },
    {
      prompts: [
        'Quel palais est un grand musee national parisien ?',
        'Le Louvre est :',
        'Quel lieu parisien est a la fois un ancien palais et un musee majeur ?'
      ],
      options: ['Le Louvre', 'Le palais Bourbon', 'Matignon', 'Le palais du Luxembourg'],
      correctAnswer: 0,
      explanation: 'Le Louvre est l un des plus grands musees du monde.'
    },
    {
      prompts: [
        'Quel site royal est situe pres de Paris et illustre la monarchie francaise ?',
        'Le chateau de Versailles est surtout connu comme :',
        'Quel lieu faut-il associer a Louis XIV et a la monarchie francaise ?'
      ],
      options: ['Versailles', 'Le Centre Pompidou', 'Le Mont-Saint-Michel', 'Le Stade de France'],
      correctAnswer: 0,
      explanation: 'Le chateau de Versailles symbolise la monarchie francaise, notamment sous Louis XIV.'
    },
    {
      prompts: [
        'Quel prix litteraire francais est parmi les plus prestigieux ?',
        'Le prix Goncourt recompense principalement :',
        'Quel prix faut-il connaitre dans la vie litteraire francaise ?'
      ],
      options: ['Le prix Goncourt', 'Le Ballon d or', 'Le Cesar de la meilleure musique', 'Le prix du Senat'],
      correctAnswer: 0,
      explanation: 'Le prix Goncourt est l un des plus prestigieux prix litteraires francais.'
    },
    {
      prompts: [
        'Quelle institution veille notamment sur la langue francaise ?',
        'L Academie francaise est connue pour :',
        'Quel organisme est traditionnellement associe a la langue francaise ?'
      ],
      options: ['L Academie francaise', 'Le Conseil constitutionnel', 'Le CESE', 'La Banque de France'],
      correctAnswer: 0,
      explanation: 'L Academie francaise est une institution historique liee a la langue francaise.'
    },
    {
      prompts: [
        'Qui sont les pionniers du cinema francais et mondial a la fin du XIXe siecle ?',
        'Les freres Lumiere sont connus pour :',
        'Parmi ces noms, lesquels sont associes aux debuts du cinema ?'
      ],
      options: ['Les freres Lumiere', 'Les freres Montgolfier', 'Les freres Pereire', 'Les freres Curie'],
      correctAnswer: 0,
      explanation: 'Les freres Lumiere sont des pionniers du cinema.'
    }
  ],
  [
    {
      question: 'Un touriste souhaite voir un monument parisien associe a 1889 et a Gustave Eiffel. Que faut-il lui conseiller ?',
      options: ['La tour Eiffel', 'Le palais Bourbon', 'Le Sacre-Coeur de Montmartre comme symbole officiel', 'Le Centre Pompidou'],
      correctAnswer: 0,
      explanation: 'La tour Eiffel a ete construite pour l Exposition universelle de 1889.'
    },
    {
      question: 'Dans une bibliotheque, quel auteur faut-il chercher pour lire "Les Miserables" ?',
      options: ['Victor Hugo', 'Moliere', 'Rousseau', 'Marcel Pagnol'],
      correctAnswer: 0,
      explanation: 'Victor Hugo est l auteur des "Miserables".'
    },
    {
      question: 'Un eleve cherche le nom du philosophe du "Je pense, donc je suis". Quelle reponse faut-il donner ?',
      options: ['Rene Descartes', 'Denis Diderot', 'Emile Zola', 'Jean de La Fontaine'],
      correctAnswer: 0,
      explanation: 'La formule est associee a Rene Descartes.'
    },
    {
      question: 'Quel grand musee parisien un visiteur peut-il choisir pour voir la Joconde ?',
      options: ['Le Louvre', 'L Assemblee nationale', 'Le Senat', 'La Sorbonne'],
      correctAnswer: 0,
      explanation: 'Le Louvre abrite notamment la Joconde.'
    },
    {
      question: 'Une personne veut visiter un grand symbole de la monarchie francaise. Quel site faut-il citer ?',
      options: ['Le chateau de Versailles', 'La tour Eiffel', 'Le palais Bourbon', 'Le Stade de France'],
      correctAnswer: 0,
      explanation: 'Versailles est fortement associe a la monarchie francaise.'
    },
    {
      question: 'Quel prix un amateur de litterature francaise doit-il connaitre ?',
      options: ['Le prix Goncourt', 'Le prix Nobel de physique', 'La Legion d honneur sportive', 'Le prix du Conseil d Etat'],
      correctAnswer: 0,
      explanation: 'Le prix Goncourt est un prix litteraire majeur.'
    },
    {
      question: 'Un lyceen prepare un expose sur les debuts du cinema. Quels noms peut-il citer ?',
      options: ['Les freres Lumiere', 'Les freres Jacob', 'Les freres Pereire', 'Les freres Michelin'],
      correctAnswer: 0,
      explanation: 'Les freres Lumiere sont des pionniers du cinema.'
    },
    {
      question: 'Dans un cours de sciences, quelle figure francaise faut-il citer pour la radioactivite et deux prix Nobel ?',
      options: ['Marie Curie', 'George Sand', 'Camille Claudel', 'Colette'],
      correctAnswer: 0,
      explanation: 'Marie Curie a obtenu deux prix Nobel.'
    },
    {
      question: 'Une personne veut connaitre l institution symboliquement liee a la langue francaise. Il s agit de :',
      options: ['L Academie francaise', 'L OTAN', 'L ONU', 'Le Conseil de l Europe'],
      correctAnswer: 0,
      explanation: 'L Academie francaise est une institution emblematique de la langue francaise.'
    },
    {
      question: 'Pour un expose sur l impressionnisme, quel peintre des Nympheas faut-il retenir ?',
      options: ['Claude Monet', 'Victor Hugo', 'Eugene Delacroix', 'Auguste Rodin'],
      correctAnswer: 0,
      explanation: 'Claude Monet est l auteur des Nympheas.'
    }
  ]
)
