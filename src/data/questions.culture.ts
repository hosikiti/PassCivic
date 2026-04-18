import { buildCategoryQuestions } from './helpers'

export const cultureQuestions = buildCategoryQuestions(
  'culture',
  [
    {
      prompts: [
        'En France, a qui appartient la souverainete nationale ?',
        'Qui detient la souverainete nationale dans la Republique francaise ?',
        'La souverainete nationale appartient :'
      ],
      options: ['Au peuple', 'Au gouvernement seul', 'Aux juges', 'Aux prefets'],
      correctAnswer: 0,
      explanation: 'Dans la Republique francaise, la souverainete nationale appartient au peuple.'
    },
    {
      prompts: [
        'Qu est-ce que le suffrage universel direct ?',
        'En France, le suffrage universel direct signifie que :',
        'Quelle definition correspond au suffrage universel direct ?'
      ],
      options: ['Les citoyens votent directement pour choisir leurs representants ou le President selon l election', 'Les elus choisissent toujours a la place des citoyens', 'Seuls les maires peuvent voter', 'Le vote est reserve aux administrations'],
      correctAnswer: 0,
      explanation: 'Le suffrage universel direct signifie que les citoyens votent directement pour des elections comme la presidentielle ou les legislatives.'
    },
    {
      prompts: [
        'Pour voter a une election politique en France, il faut en principe :',
        'Quelle condition generale permet de voter en France ?',
        'Pour participer au vote, un citoyen doit notamment :'
      ],
      options: ['Etre majeur, de nationalite francaise et inscrit sur les listes electorales', 'Avoir un emploi stable', 'Payer plus d impots que les autres', 'Etre proprietaire de son logement'],
      correctAnswer: 0,
      explanation: 'Pour voter en France, il faut en principe etre majeur, de nationalite francaise et inscrit sur les listes electorales.'
    },
    {
      prompts: [
        'Qu est-ce qu un referendum ?',
        'En France, un referendum est :',
        'Quelle definition correspond au referendum ?'
      ],
      options: ['Un vote direct des citoyens sur une question ou un texte', 'Une reunion de ministres', 'Un jugement rendu par un tribunal', 'Une election reservee aux maires'],
      correctAnswer: 0,
      explanation: 'Un referendum permet aux citoyens de se prononcer directement sur une question ou un texte.'
    },
    {
      prompts: [
        'Pour pouvoir voter, il faut etre inscrit sur :',
        'En France, l inscription electorale se fait sur :',
        'Quel support administratif conditionne le droit de vote ?'
      ],
      options: ['Les listes electorales', 'Le livret de famille', 'Le cadastre', 'Le registre des entreprises'],
      correctAnswer: 0,
      explanation: 'L inscription sur les listes electorales est necessaire pour voter.'
    },
    {
      prompts: [
        'Le vote secret signifie que :',
        'Dans l isoloir, le secret du vote garantit que :',
        'Quelle affirmation correspond au vote secret ?'
      ],
      options: ['Personne ne doit connaitre votre choix de vote', 'Le maire choisit pour les habitants', 'Le vote doit etre annonce publiquement', 'Le bulletin est signe par l electeur'],
      correctAnswer: 0,
      explanation: 'Le vote secret protege la liberte de choix de chaque electeur.'
    },
    {
      prompts: [
        'Dans une democratie, voter permet notamment de :',
        'Une election sert principalement a :',
        'Le vote permet aux citoyens de :'
      ],
      options: ['Choisir des representants ou se prononcer sur une question', 'Remplacer les tribunaux', 'Eviter de respecter la loi', 'Nommer directement tous les fonctionnaires'],
      correctAnswer: 0,
      explanation: 'Le vote permet aux citoyens de participer a la vie democratique.'
    },
    {
      prompts: [
        'La citoyennete francaise implique a la fois :',
        'Etre citoyen francais donne notamment :',
        'Quelle affirmation decrit le mieux la citoyennete francaise ?'
      ],
      options: ['Des droits politiques et des devoirs envers la Republique', 'Des avantages sans aucune obligation', 'Le droit de refuser toutes les lois', 'Un role reserve aux fonctionnaires'],
      correctAnswer: 0,
      explanation: 'La citoyennete francaise donne des droits politiques et implique aussi des devoirs.'
    },
    {
      prompts: [
        'En France, respecter la loi est :',
        'Quel devoir s impose a tous dans la Republique ?',
        'Dans une democratie, chacun doit :'
      ],
      options: ['Respecter les lois de la Republique', 'Choisir seulement les lois qui lui plaisent', 'Suivre uniquement les regles de sa commune', 'Ignorer les decisions de justice'],
      correctAnswer: 0,
      explanation: 'Le respect de la loi fait partie de la vie democratique et de l Etat de droit.'
    },
    {
      prompts: [
        'La liberte d association permet notamment de :',
        'En France, la liberte d association autorise :',
        'Quel droit est lie a la vie associative ?'
      ],
      options: ['Creer ou rejoindre une association dans le respect de la loi', 'Interdire toute reunion entre habitants', 'Former une milice privee', 'Remplacer les elections par des clubs prives'],
      correctAnswer: 0,
      explanation: 'La liberte d association permet de se regrouper autour d un projet commun dans le respect de la loi.'
    },
    {
      prompts: [
        'A partir de quel age vote-t-on en principe en France ?',
        'L age minimal pour voter est en principe :',
        'En regle generale, on peut voter a partir de :'
      ],
      options: ['18 ans', '16 ans', '17 ans', '21 ans'],
      correctAnswer: 0,
      explanation: 'En principe, on peut voter a partir de 18 ans.'
    },
    {
      prompts: [
        'Qu est-ce qu un service public ?',
        'En France, un service public est notamment :',
        'Quelle definition correspond au service public ?'
      ],
      options: ['Une activite d interet general assuree ou organisee par une personne publique', 'Une entreprise privee qui choisit librement ses clients', 'Une association reservee a ses seuls membres', 'Un service religieux obligatoire'],
      correctAnswer: 0,
      explanation: 'Un service public repond a un besoin d interet general et fonctionne selon des regles communes.'
    }
  ],
  [
    {
      question: 'Lors d un debat, quelqu un affirme que la souverainete appartient seulement au gouvernement. Quelle reponse est correcte ?',
      options: ['Non, la souverainete nationale appartient au peuple', 'Oui, le gouvernement decide seul', 'Oui, les juges remplacent le peuple', 'Non, elle appartient aux prefets'],
      correctAnswer: 0,
      explanation: 'Dans la Republique francaise, la souverainete nationale appartient au peuple.'
    },
    {
      question: 'Une personne veut voter mais n est pas inscrite. Quelle regle generale faut-il rappeler ?',
      options: ['Il faut etre inscrit sur les listes electorales pour voter', 'Il suffit de presenter une facture', 'Il suffit d etre salarie', 'Le vote ne demande aucune formalite'],
      correctAnswer: 0,
      explanation: 'L inscription sur les listes electorales est necessaire pour voter.'
    },
    {
      question: 'Un responsable demande a un salarie quel candidat il a choisi dans l isoloir. Quelle reponse est correcte ?',
      options: ['Le vote est secret et ce choix n a pas a etre revele', 'Le salarie doit repondre a son employeur', 'Le maire decide qui peut garder le secret', 'Le secret du vote ne vaut que pour les retraites'],
      correctAnswer: 0,
      explanation: 'Le secret du vote protege la liberte de chaque electeur.'
    },
    {
      question: 'Les citoyens sont appeles a repondre directement par oui ou non a une question nationale. De quel type de vote s agit-il ?',
      options: ['D un referendum', 'D une dissolution', 'D une investiture', 'D une nomination'],
      correctAnswer: 0,
      explanation: 'Un referendum permet aux citoyens de se prononcer directement sur une question ou un texte.'
    },
    {
      question: 'Des habitants veulent creer une association sportive dans leur quartier. Quelle affirmation est correcte ?',
      options: ['Ils le peuvent dans le respect de la loi', 'Seul le prefet peut creer une association', 'Une association remplace la mairie', 'Une association n est autorisee que pour les partis politiques'],
      correctAnswer: 0,
      explanation: 'La liberte d association permet de creer une association dans le respect de la loi.'
    },
    {
      question: 'Une personne nouvellement naturalisee demande ce que signifie etre citoyen francais. Quelle reponse convient ?',
      options: ['Avoir des droits politiques et des devoirs envers la Republique', 'Pouvoir ignorer toutes les lois', 'Etre dispense de toute contribution commune', 'Ne plus avoir besoin de voter'],
      correctAnswer: 0,
      explanation: 'La citoyennete francaise donne des droits et implique aussi des devoirs.'
    },
    {
      question: 'Un jeune de 18 ans demande a quoi sert une election. Quelle reponse est la plus juste ?',
      options: ['Elle permet de choisir des representants ou de se prononcer sur une question', 'Elle remplace les tribunaux', 'Elle sert a modifier seul la Constitution', 'Elle annule les lois en vigueur'],
      correctAnswer: 0,
      explanation: 'Le vote permet aux citoyens de participer a la vie democratique.'
    },
    {
      question: 'Quelqu un affirme qu il peut ne respecter que les lois qu il approuve. Quelle reponse est correcte ?',
      options: ['Non, chacun doit respecter les lois de la Republique', 'Oui, chacun choisit ses propres lois', 'Oui, seulement en ligne', 'Non, seules les communes font la loi'],
      correctAnswer: 0,
      explanation: 'Le respect de la loi fait partie de la vie democratique.'
    },
    {
      question: 'Une personne demande pourquoi les listes electorales sont importantes. Quelle reponse faut-il donner ?',
      options: ['Elles permettent de participer au vote', 'Elles remplacent la carte d identite', 'Elles servent a payer les impots locaux', 'Elles sont reservees aux elus'],
      correctAnswer: 0,
      explanation: 'Les listes electorales servent a organiser le droit de vote.'
    },
    {
      question: 'Un usager pense qu un service public peut choisir librement les personnes qu il accepte. Quelle affirmation est correcte ?',
      options: ['Non, un service public repond a l interet general et applique des regles communes', 'Oui, comme une entreprise privee', 'Oui, si le maire est d accord', 'Non, car seuls les tribunaux accueillent du public'],
      correctAnswer: 0,
      explanation: 'Un service public fonctionne pour l interet general selon des regles communes.'
    }
  ]
)
