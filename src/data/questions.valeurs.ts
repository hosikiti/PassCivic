import { buildCategoryQuestions } from './helpers'

export const valeursQuestions = buildCategoryQuestions(
  'valeurs',
  [
    {
      prompts: [
        'Quelle est la devise de la Republique francaise ?',
        'Parmi ces formules, laquelle correspond a la devise officielle de la France ?',
        'La devise inscrite sur les batiments publics francais est :'
      ],
      options: ['Liberte, Egalite, Fraternite', 'Travail, Famille, Patrie', 'Ordre et Progres', 'Union et Discipline'],
      correctAnswer: 0,
      explanation: 'La devise republicaine est "Liberte, Egalite, Fraternite".'
    },
    {
      prompts: [
        'Quelles sont les couleurs du drapeau francais ?',
        'Le drapeau tricolore de la France est compose de quelles couleurs ?',
        'Quel ensemble de couleurs correspond au drapeau national francais ?'
      ],
      options: ['Bleu, blanc, rouge', 'Rouge, jaune, vert', 'Bleu, noir, blanc', 'Blanc, rouge, or'],
      correctAnswer: 0,
      explanation: 'Le drapeau francais est bleu, blanc, rouge.'
    },
    {
      prompts: [
        'Quel chant est l hymne national francais ?',
        'Quel est l hymne officiel de la Republique francaise ?',
        'Lors des ceremonies nationales, quel chant represente la France ?'
      ],
      options: ['La Marseillaise', 'Le Chant du depart', 'L Ode a la joie', 'Le Temps des cerises'],
      correctAnswer: 0,
      explanation: 'La Marseillaise est l hymne national de la France.'
    },
    {
      prompts: [
        'Que represente Marianne en France ?',
        'Marianne symbolise principalement :',
        'Dans les mairies francaises, le buste de Marianne incarne :'
      ],
      options: ['La Republique', 'La monarchie', 'L Union europeenne', 'La justice militaire'],
      correctAnswer: 0,
      explanation: 'Marianne est l allegorie de la Republique francaise.'
    },
    {
      prompts: [
        'Que signifie la laicite en France ?',
        'La laicite repose d abord sur quelle idee ?',
        'Dans la Republique francaise, la laicite garantit surtout :'
      ],
      options: ['La neutralite de l Etat vis-a-vis des religions', 'La priorite d une religion officielle', 'L interdiction de toute conviction personnelle', 'Le financement public des cultes'],
      correctAnswer: 0,
      explanation: 'La laicite signifie que l Etat est neutre vis-a-vis des religions et garantit la liberte de conscience.'
    },
    {
      prompts: [
        'Quelle loi a separe les Eglises et l Etat en France ?',
        'La grande loi de separation des Eglises et de l Etat date de :',
        'Quel texte fondateur de la laicite moderne a ete adopte en 1905 ?'
      ],
      options: ['La loi du 9 decembre 1905', 'La loi Ferry de 1882', 'La Constitution de 1958', 'Le traite de Maastricht'],
      correctAnswer: 0,
      explanation: 'La loi du 9 decembre 1905 consacre la separation des Eglises et de l Etat.'
    },
    {
      prompts: [
        'En quelle annee la Declaration des droits de l homme et du citoyen a-t-elle ete adoptee ?',
        'La DDHC a ete adoptee en :',
        'A quelle date remonte la Declaration des droits de l homme et du citoyen ?'
      ],
      options: ['1789', '1804', '1848', '1958'],
      correctAnswer: 0,
      explanation: 'La Declaration des droits de l homme et du citoyen a ete adoptee en 1789.'
    },
    {
      prompts: [
        'Dans une ecole publique francaise, les agents de l Etat doivent etre :',
        'Dans le service public, la neutralite des agents signifie qu ils doivent :',
        'Un fonctionnaire dans l exercice de ses fonctions doit respecter :'
      ],
      options: ['La neutralite religieuse et politique', 'La promotion de ses convictions', 'Le privilege donne a sa religion', 'Le refus de servir certains usagers'],
      correctAnswer: 0,
      explanation: 'Les agents publics doivent rester neutres et traiter tous les usagers de facon egale.'
    },
    {
      prompts: [
        'Que garantit la liberte de conscience ?',
        'La liberte de conscience permet a chacun :',
        'Dans la Republique, la liberte de conscience signifie que l on peut :'
      ],
      options: ['Croire, ne pas croire ou changer de religion', 'Suivre uniquement la religion majoritaire', 'Imposer ses convictions a autrui', 'Refuser les lois communes au nom de ses convictions'],
      correctAnswer: 0,
      explanation: 'La liberte de conscience permet de croire, de ne pas croire et de changer de conviction.'
    },
    {
      prompts: [
        'Que signifie le principe d egalite devant la loi ?',
        'L egalite republicaine implique que :',
        'En France, l egalite devant la loi veut dire que :'
      ],
      options: ['La loi s applique a tous sans distinction', 'Certaines categories sont au-dessus des lois', 'Les habitants d une region ont plus de droits', 'La nationalite determine la peine'],
      correctAnswer: 0,
      explanation: 'L egalite devant la loi signifie que la meme loi s applique a tous.'
    },
    {
      prompts: [
        'Que signifie la fraternite dans la devise republicaine ?',
        'Le principe de fraternite invite notamment a :',
        'Dans la devise republicaine, la fraternite renvoie a :'
      ],
      options: ['La solidarite et l entraide entre les personnes', 'L obeissance a un chef religieux', 'La priorite donnee a une origine', 'La suppression des libertes individuelles'],
      correctAnswer: 0,
      explanation: 'La fraternite exprime la solidarite, l entraide et le respect mutuel.'
    },
    {
      prompts: [
        'Quel texte de 1789 affirme les droits et libertes fondamentaux ?',
        'La Republique se refere notamment a quel texte de 1789 pour les droits fondamentaux ?',
        'Parmi ces textes, lequel est un grand repere des droits fondamentaux ?'
      ],
      options: ['La Declaration des droits de l homme et du citoyen', 'Le Code civil uniquement', 'Le Code du commerce', 'Le traite de Versailles'],
      correctAnswer: 0,
      explanation: 'La Declaration des droits de l homme et du citoyen de 1789 est un texte fondamental pour les droits et libertes.'
    }
  ],
  [
    {
      question: 'Dans une mairie, un agent d accueil refuse de traiter une demande parce qu il desapprouve la religion de l usager. Quel principe est viole ?',
      options: ['L egalite et la neutralite du service public', 'Le droit de greve', 'La souverainete du Parlement', 'La liberte contractuelle'],
      correctAnswer: 0,
      explanation: 'Le service public doit traiter tous les usagers de facon egale et neutre.'
    },
    {
      question: 'Une personne souhaite porter un signe religieux dans la rue. En principe, en France, elle en a le droit car :',
      options: ['La liberte de conscience et la liberte religieuse sont garanties', 'La rue depend des cultes', 'La police autorise les croyances au cas par cas', 'La laicite interdit seulement les opinions non religieuses'],
      correctAnswer: 0,
      explanation: 'La laicite protege la liberte religieuse dans l espace public, sous reserve du respect de l ordre public.'
    },
    {
      question: 'Dans une classe publique, un enseignant tente de convaincre les eleves d adopter sa religion. Quelle reponse est correcte ?',
      options: ['Ce comportement n est pas conforme a la neutralite du service public', 'C est permis si les eleves sont d accord', 'C est un droit reserve aux enseignants titulaires', 'C est obligatoire pendant les cours d histoire'],
      correctAnswer: 0,
      explanation: 'L enseignant, agent public, doit respecter la neutralite.'
    },
    {
      question: 'Un voisin se moque d une personne parce qu elle ne croit pas en Dieu. Quelle valeur republicaine doit primer ?',
      options: ['Le respect de la liberte de conscience', 'La preference pour la majorite religieuse', 'Le droit d humilier autrui', 'L autorite du maire sur les convictions'],
      correctAnswer: 0,
      explanation: 'Chacun est libre de croire ou de ne pas croire et doit etre respecte.'
    },
    {
      question: 'Une association demande que seuls ses membres aient acces a un service public municipal. Quelle reponse est conforme aux principes republicains ?',
      options: ['Le service public doit rester accessible selon des regles egales pour tous', 'La mairie doit privilegier cette association', 'Le service public peut exclure librement', 'La religion de l association prime sur les regles communes'],
      correctAnswer: 0,
      explanation: 'Le service public repose sur l egalite des usagers.'
    },
    {
      question: 'Lors d une ceremonie du 14 Juillet, un enfant demande pourquoi on chante La Marseillaise. La meilleure reponse est :',
      options: ['Parce que c est l hymne national de la France', 'Parce que c est l hymne de l Union europeenne', 'Parce que c est l hymne de la monarchie', 'Parce que c est une chanson scolaire obligatoire'],
      correctAnswer: 0,
      explanation: 'La Marseillaise est l hymne national francais.'
    },
    {
      question: 'Un usager affirme qu une religion devrait devenir la religion officielle de la France. Quelle affirmation est correcte ?',
      options: ['La France n a pas de religion officielle car la Republique est laique', 'La religion majoritaire devient automatiquement officielle', 'Chaque departement choisit sa religion d Etat', 'Le President nomme la religion officielle'],
      correctAnswer: 0,
      explanation: 'La Republique francaise est laique et ne reconnait pas de culte officiel.'
    },
    {
      question: 'Une personne veut savoir si elle peut changer de religion apres son arrivee en France. La bonne reponse est :',
      options: ['Oui, la liberte de conscience protege ce choix', 'Non, ce choix depend de la prefecture', 'Non, la religion choisie a la naissance est definitive', 'Oui, mais seulement a 25 ans'],
      correctAnswer: 0,
      explanation: 'La liberte de conscience inclut le droit de changer de religion.'
    },
    {
      question: 'Dans un debat public, quelqu un affirme que certains citoyens devraient avoir plus de droits a cause de leur origine. Quel principe republicain contredit cette idee ?',
      options: ['L egalite devant la loi', 'La separation des pouvoirs', 'La subsidiarite europeenne', 'La reserve parlementaire'],
      correctAnswer: 0,
      explanation: 'L egalite devant la loi exclut les privileges fondes sur l origine.'
    },
    {
      question: 'Une campagne locale encourage les habitants a aider une famille sinistree. Cette initiative illustre surtout :',
      options: ['La fraternite', 'La dissolution', 'La cohabitation', 'La navette parlementaire'],
      correctAnswer: 0,
      explanation: 'La fraternite s exprime dans la solidarite et l entraide.'
    }
  ]
)
