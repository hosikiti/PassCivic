import { buildCategoryQuestions } from './helpers'

export const droitsQuestions = buildCategoryQuestions(
  'droits',
  [
    {
      prompts: [
        'En quelle annee les femmes ont-elles obtenu le droit de vote en France ?',
        'Le droit de vote des femmes en France date de :',
        'A quelle date les femmes francaises ont-elles acquis le droit de voter ?'
      ],
      options: ['1944', '1789', '1905', '1968'],
      correctAnswer: 0,
      explanation: 'Les femmes obtiennent le droit de vote en 1944.'
    },
    {
      prompts: [
        'Le vote est-il obligatoire en France ?',
        'En France, aller voter est :',
        'Concernant le vote en France, quelle affirmation est juste ?'
      ],
      options: ['Non, le vote n est pas obligatoire', 'Oui, pour tous des 16 ans', 'Oui, seulement pour les elections nationales', 'Oui, sauf a Paris'],
      correctAnswer: 0,
      explanation: 'Le vote n est pas obligatoire en France, meme s il est encourage.'
    },
    {
      prompts: [
        'L instruction est obligatoire en France pour les enfants de quel age a quel age ?',
        'L obligation d instruction s applique aujourd hui entre :',
        'De quel age a quel age l instruction est-elle obligatoire ?'
      ],
      options: ['3 ans a 16 ans', '6 ans a 18 ans', '5 ans a 14 ans', '7 ans a 17 ans'],
      correctAnswer: 0,
      explanation: 'L instruction est obligatoire de 3 ans a 16 ans.'
    },
    {
      prompts: [
        'En quelle annee la Securite sociale a-t-elle ete creee ?',
        'La Securite sociale date de :',
        'Quel repere chronologique correspond a la creation de la Securite sociale ?'
      ],
      options: ['1945', '1918', '1958', '2002'],
      correctAnswer: 0,
      explanation: 'La Securite sociale a ete creee en 1945.'
    },
    {
      prompts: [
        'Quel est l age de la majorite legale en France ?',
        'On devient majeur en France a :',
        'La majorite civile est fixee a :'
      ],
      options: ['18 ans', '16 ans', '17 ans', '21 ans'],
      correctAnswer: 0,
      explanation: 'La majorite legale est fixee a 18 ans.'
    },
    {
      prompts: [
        'La liberte d expression en France est-elle absolue ?',
        'Quelle affirmation est correcte concernant la liberte d expression ?',
        'En France, la liberte d expression :'
      ],
      options: ['Connait des limites prevues par la loi', 'Autorise toute insulte sans limite', 'Interdit toute critique politique', 'N existe que sur internet'],
      correctAnswer: 0,
      explanation: 'La liberte d expression existe mais connait des limites legales, par exemple contre la haine ou la diffamation.'
    },
    {
      prompts: [
        'Le droit de greve est-il reconnu en France ?',
        'Concernant le droit de greve, quelle reponse est exacte ?',
        'En France, les salaries disposent :'
      ],
      options: ['D un droit de greve encadre par la loi', 'D une interdiction generale de faire greve', 'D un droit reserve aux fonctionnaires', 'D un droit reserve aux cadres'],
      correctAnswer: 0,
      explanation: 'Le droit de greve est reconnu en France et encadre par la loi.'
    },
    {
      prompts: [
        'La liberte syndicale signifie que chacun peut :',
        'En France, la liberte syndicale permet :',
        'Quel droit est protege par la liberte syndicale ?'
      ],
      options: ['Adherer ou non a un syndicat', 'Etre oblige de rejoindre un syndicat unique', 'Interdire les syndicats dans toutes les entreprises', 'Choisir seul la loi du travail'],
      correctAnswer: 0,
      explanation: 'La liberte syndicale permet d adherer ou non a un syndicat.'
    },
    {
      prompts: [
        'Quel organisme verse notamment les allocations familiales ?',
        'La CAF est surtout connue pour :',
        'Que signifie l acronyme CAF ?'
      ],
      options: ['Caisse d allocations familiales', 'Cour administrative francaise', 'Commission d aide fiscale', 'Caisse d assurance ferroviaire'],
      correctAnswer: 0,
      explanation: 'La CAF signifie Caisse d allocations familiales.'
    },
    {
      prompts: [
        'Quel organisme aide a defendre les personnes victimes de discrimination ou de non-respect de leurs droits ?',
        'Vers quelle institution peut-on se tourner en cas d atteinte a ses droits ?',
        'Qui peut etre saisi pour des discriminations ou des difficultes avec un service public ?'
      ],
      options: ['Le Defenseur des droits', 'Le Conseil de l Europe', 'Le Conseil des ministres', 'Le prefet de region seulement'],
      correctAnswer: 0,
      explanation: 'Le Defenseur des droits aide a faire respecter les droits et a lutter contre les discriminations.'
    },
    {
      prompts: [
        'Le principe "a travail egal, salaire egal" concerne notamment :',
        'L egalite salariale vise a garantir :',
        'Quel principe protege l egalite entre femmes et hommes au travail ?'
      ],
      options: ['Une remuneration egale pour un travail de valeur egale', 'Un salaire reserve aux hommes', 'Un salaire different selon l origine', 'Un salaire libre sans aucune regle'],
      correctAnswer: 0,
      explanation: 'Le droit du travail protege l egalite salariale entre femmes et hommes.'
    },
    {
      prompts: [
        'Le PACS est :',
        'Que designe le sigle PACS ?',
        'En droit francais, le PACS correspond a :'
      ],
      options: ['Un pacte civil de solidarite', 'Un permis d acces au code social', 'Une caisse de retraite privee', 'Un statut reserve aux etudiants'],
      correctAnswer: 0,
      explanation: 'Le PACS est un pacte civil de solidarite.'
    }
  ],
  [
    {
      question: 'Une salari ee constate qu elle est moins payee qu un collegue pour le meme travail a qualification egale. Quel principe peut-elle invoquer ?',
      options: ['L egalite de remuneration', 'La dissolution de l Assemblee', 'Le droit de veto du maire', 'La souverainete monetaire'],
      correctAnswer: 0,
      explanation: 'Le droit protege l egalite de remuneration pour un travail de valeur egale.'
    },
    {
      question: 'Un parent se demande si son enfant de 4 ans doit etre instruit. Quelle est la bonne reponse ?',
      options: ['Oui, l instruction est obligatoire des 3 ans', 'Non, seulement a partir de 6 ans', 'Non, seulement a partir de 7 ans', 'Oui, mais uniquement au college'],
      correctAnswer: 0,
      explanation: 'L instruction est obligatoire des 3 ans.'
    },
    {
      question: 'Une personne victime de discrimination dans un service peut chercher de l aide aupres :',
      options: ['Du Defenseur des droits', 'Du Senat uniquement', 'Du Conseil constitutionnel uniquement', 'De l Academie francaise'],
      correctAnswer: 0,
      explanation: 'Le Defenseur des droits peut etre saisi en cas de discrimination.'
    },
    {
      question: 'Un citoyen dit qu il ne veut pas voter a une election. Quelle affirmation est juste ?',
      options: ['Il en a le droit, car le vote n est pas obligatoire', 'Il commet une infraction penale', 'Il perd automatiquement sa nationalite', 'Il sera radie de la Securite sociale'],
      correctAnswer: 0,
      explanation: 'Le vote n est pas obligatoire en France.'
    },
    {
      question: 'Un employeur interdit a ses salaries d adherer a un syndicat. Cette regle est :',
      options: ['Contraire a la liberte syndicale', 'Normale dans toutes les entreprises', 'Reservee aux contrats courts', 'Permise si l employeur vote'],
      correctAnswer: 0,
      explanation: 'La liberte syndicale est protegee.'
    },
    {
      question: 'Une personne majeur e veut signer seule un contrat. A partir de quel age est-ce possible en principe ?',
      options: ['18 ans', '15 ans', '16 ans', '17 ans'],
      correctAnswer: 0,
      explanation: 'La majorite legale est fixee a 18 ans.'
    },
    {
      question: 'Sur un reseau social, quelqu un diffuse des propos haineux et dit que la liberte d expression le permet. Quelle reponse est correcte ?',
      options: ['La liberte d expression a des limites prevues par la loi', 'Il a raison dans tous les cas', 'La loi ne s applique pas en ligne', 'Seuls les journalistes ont des limites'],
      correctAnswer: 0,
      explanation: 'Les propos haineux ou diffamatoires peuvent etre sanctionnes.'
    },
    {
      question: 'Une famille cherche un organisme pour les aides familiales. Quel sigle faut-il connaitre ?',
      options: ['CAF', 'CNRS', 'INSEE', 'CESE'],
      correctAnswer: 0,
      explanation: 'La CAF verse notamment des aides et allocations familiales.'
    },
    {
      question: 'Des salaries envisagent une greve pour defendre leurs conditions de travail. Quelle affirmation est correcte ?',
      options: ['Le droit de greve existe mais il est encadre', 'La greve est toujours interdite', 'Seuls les employeurs peuvent l autoriser', 'La greve annule le contrat de travail'],
      correctAnswer: 0,
      explanation: 'Le droit de greve est reconnu par la loi.'
    },
    {
      question: 'Un couple ne souhaite pas se marier mais veut un statut juridique commun. Une possibilite est :',
      options: ['Le PACS', 'Le quorum', 'Le referendum local obligatoire', 'Le livret de famille provisoire'],
      correctAnswer: 0,
      explanation: 'Le PACS est une forme d union civile.'
    }
  ]
)
