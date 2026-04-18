import { buildCategoryQuestions } from './helpers'

export const geographieQuestions = buildCategoryQuestions(
  'geographie',
  [
    {
      prompts: [
        'Quelle est la capitale de la France ?',
        'La capitale francaise est :',
        'Quelle ville est le centre politique de la France ?'
      ],
      options: ['Paris', 'Lyon', 'Marseille', 'Strasbourg'],
      correctAnswer: 0,
      explanation: 'Paris est la capitale de la France.'
    },
    {
      prompts: [
        'Combien la France metropolitaine compte-t-elle de regions depuis la reforme de 2016 ?',
        'Le nombre de regions en France metropolitaine et ultramarine est souvent presente comme :',
        'La France compte actuellement combien de regions administratives ?'
      ],
      options: ['13 en metropole, 18 au total avec l outre-mer', '22 en metropole', '8 seulement', '30 au total'],
      correctAnswer: 0,
      explanation: 'Depuis 2016, la France compte 13 regions en metropole et 18 au total avec l outre-mer.'
    },
    {
      prompts: [
        'Combien y a-t-il de departements en France metropolitaine ?',
        'La France metropolitaine compte :',
        'Quel nombre correspond aux departements metropolitains ?'
      ],
      options: ['96', '13', '101', '577'],
      correctAnswer: 0,
      explanation: 'Il y a 96 departements en France metropolitaine.'
    },
    {
      prompts: [
        'Combien de departements et regions d outre-mer (DROM) la France compte-t-elle ?',
        'Le nombre de DROM est de :',
        'Parmi les collectivites ultramarines, combien sont des DROM ?'
      ],
      options: ['5', '2', '7', '10'],
      correctAnswer: 0,
      explanation: 'La France compte 5 DROM: Guadeloupe, Martinique, Guyane, La Reunion et Mayotte.'
    },
    {
      prompts: [
        'Quel est le plus long fleuve de France ?',
        'Parmi ces fleuves, lequel est le plus long en France ?',
        'Quel cours d eau est le plus long de France ?'
      ],
      options: ['La Loire', 'La Seine', 'Le Rhone', 'La Garonne'],
      correctAnswer: 0,
      explanation: 'La Loire est le plus long fleuve de France.'
    },
    {
      prompts: [
        'Quel sommet est le plus haut de France et d Europe occidentale ?',
        'Le point culminant de la France est :',
        'Quel sommet faut-il retenir comme plus haut sommet de France ?'
      ],
      options: ['Le mont Blanc', 'Le puy de Dome', 'Le Canigou', 'Le pic du Midi'],
      correctAnswer: 0,
      explanation: 'Le mont Blanc est le plus haut sommet de France.'
    },
    {
      prompts: [
        'Combien de pays frontaliers terrestres la France metropolitaine compte-t-elle ?',
        'La France metropolitaine partage une frontiere avec combien de pays ?',
        'Le nombre de voisins terrestres de la France metropolitaine est de :'
      ],
      options: ['8', '5', '10', '12'],
      correctAnswer: 0,
      explanation: 'La France metropolitaine a 8 voisins terrestres.'
    },
    {
      prompts: [
        'Quelle mer borde le sud-est de la France ?',
        'Le littoral de la Cote d Azur donne sur :',
        'Au sud-est, la France est bordee par :'
      ],
      options: ['La mer Mediterranee', 'La mer Baltique', 'La mer Noire', 'La mer Caspienne'],
      correctAnswer: 0,
      explanation: 'Le sud-est de la France est borde par la mer Mediterranee.'
    },
    {
      prompts: [
        'Quelle est la plus grande ville de France en population ?',
        'Parmi ces villes, laquelle est la plus peuplee ?',
        'La ville la plus peuplee de France est :'
      ],
      options: ['Paris', 'Marseille', 'Toulouse', 'Nice'],
      correctAnswer: 0,
      explanation: 'Paris est la ville la plus peuplee de France.'
    },
    {
      prompts: [
        'Quel territoire ultramarin se situe en Amerique du Sud ?',
        'Quel territoire francais d outre-mer est situe sur le continent sud-americain ?',
        'Parmi ces territoires, lequel se trouve en Amerique du Sud ?'
      ],
      options: ['La Guyane', 'La Reunion', 'Mayotte', 'La Corse'],
      correctAnswer: 0,
      explanation: 'La Guyane francaise se situe en Amerique du Sud.'
    },
    {
      prompts: [
        'Quel grand massif occupe une large partie du centre-sud de la France ?',
        'Le Massif central se trouve principalement :',
        'Quel relief important faut-il connaitre au centre de la France ?'
      ],
      options: ['Le Massif central', 'Les Ardennes belges', 'Les Apennins', 'Les Carpates'],
      correctAnswer: 0,
      explanation: 'Le Massif central est un vaste ensemble montagneux du centre-sud de la France.'
    },
    {
      prompts: [
        'Quelle region est reputee pour ses falaises blanches sur la Manche et son debarquement de 1944 ?',
        'Quel territoire francais de la facade Manche est associe aux plages du debarquement ?',
        'Parmi ces regions, laquelle est liee aux plages du debarquement ?'
      ],
      options: ['La Normandie', 'La Provence', 'L Occitanie', 'La Bourgogne'],
      correctAnswer: 0,
      explanation: 'La Normandie est connue pour son littoral sur la Manche et les plages du debarquement.'
    }
  ],
  [
    {
      question: 'Un touriste veut visiter la capitale de la France. Quelle ville faut-il lui indiquer ?',
      options: ['Paris', 'Marseille', 'Lille', 'Nantes'],
      correctAnswer: 0,
      explanation: 'Paris est la capitale francaise.'
    },
    {
      question: 'Une famille cherche un territoire francais situe en Amerique du Sud. La bonne reponse est :',
      options: ['La Guyane', 'La Guadeloupe', 'La Corse', 'La Bretagne'],
      correctAnswer: 0,
      explanation: 'La Guyane est situee en Amerique du Sud.'
    },
    {
      question: 'Pour voir la mer Mediterranee en France, quelle facade faut-il viser ?',
      options: ['Le sud-est', 'Le nord-est', 'Le centre', 'Le bassin parisien'],
      correctAnswer: 0,
      explanation: 'La Mediterranee borde le sud-est du pays.'
    },
    {
      question: 'Un eleve prepare une carte des voisins de la France metropolitaine. Combien doit-il en compter ?',
      options: ['8', '3', '5', '11'],
      correctAnswer: 0,
      explanation: 'La France metropolitaine a 8 voisins terrestres.'
    },
    {
      question: 'Quel fleuve un guide peut-il presenter comme le plus long de France ?',
      options: ['La Loire', 'Le Rhone', 'La Seine', 'Le Rhin'],
      correctAnswer: 0,
      explanation: 'La Loire est le plus long fleuve de France.'
    },
    {
      question: 'Une personne souhaite gravir le point culminant de la France. Quel sommet faut-il citer ?',
      options: ['Le mont Blanc', 'Le mont Ventoux', 'Le pic du Midi', 'Le ballon d Alsace'],
      correctAnswer: 0,
      explanation: 'Le mont Blanc est le plus haut sommet de France.'
    },
    {
      question: 'Un habitant demande combien il existe de departements metropolitains. La bonne reponse est :',
      options: ['96', '101', '13', '22'],
      correctAnswer: 0,
      explanation: 'La France metropolitaine compte 96 departements.'
    },
    {
      question: 'Une personne cherche les plages du debarquement. Dans quelle region doit-elle aller ?',
      options: ['Normandie', 'Bretagne', 'Grand Est', 'Auvergne-Rhone-Alpes'],
      correctAnswer: 0,
      explanation: 'Les plages du debarquement se trouvent en Normandie.'
    },
    {
      question: 'Quel territoire est un DROM parmi ces choix ?',
      options: ['La Martinique', 'La Polynesie francaise', 'La Corse', 'La Nouvelle-Aquitaine'],
      correctAnswer: 0,
      explanation: 'La Martinique est un DROM.'
    },
    {
      question: 'Quel relief majeur un professeur peut-il placer au centre-sud de la France ?',
      options: ['Le Massif central', 'Les Carpates', 'Les Andes', 'Le Jura suisse'],
      correctAnswer: 0,
      explanation: 'Le Massif central occupe une large partie du centre-sud de la France.'
    }
  ]
)
