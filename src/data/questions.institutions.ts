import { buildCategoryQuestions } from './helpers'

export const institutionsQuestions = buildCategoryQuestions(
  'institutions',
  [
    {
      prompts: [
        'Qui est le chef de l Etat en France ?',
        'En France, qui exerce la fonction de chef de l Etat ?',
        'Quel responsable incarne la fonction presidentielle ?'
      ],
      options: ['Le President de la Republique', 'Le Premier ministre', 'Le President du Senat', 'Le maire de Paris'],
      correctAnswer: 0,
      explanation: 'Le President de la Republique est le chef de l Etat.'
    },
    {
      prompts: [
        'Pour combien d annees le President de la Republique est-il elu ?',
        'La duree normale du mandat presidentiel est de :',
        'Depuis le quinquennat, le President est elu pour :'
      ],
      options: ['5 ans', '4 ans', '6 ans', '7 ans'],
      correctAnswer: 0,
      explanation: 'Le mandat presidentiel dure 5 ans.'
    },
    {
      prompts: [
        'Comment le President de la Republique est-il choisi ?',
        'Le President francais est elu :',
        'Quel mode d election designe le President de la Republique ?'
      ],
      options: ['Au suffrage universel direct', 'Par les maires uniquement', 'Par les deputes seulement', 'Par tirage au sort'],
      correctAnswer: 0,
      explanation: 'Le President est elu au suffrage universel direct.'
    },
    {
      prompts: [
        'Ou reside principalement le President de la Republique ?',
        'La residence officielle du President est :',
        'Quel palais accueille la presidence de la Republique ?'
      ],
      options: ['Le palais de l Elysee', 'Matignon', 'Le palais du Luxembourg', 'Le palais Bourbon'],
      correctAnswer: 0,
      explanation: 'La residence officielle du President est le palais de l Elysee.'
    },
    {
      prompts: [
        'Qui nomme le Premier ministre ?',
        'Le Premier ministre est nomme par :',
        'Quelle autorite designe le chef du gouvernement ?'
      ],
      options: ['Le President de la Republique', 'Le Senat', 'Le Conseil constitutionnel', 'Les prefets'],
      correctAnswer: 0,
      explanation: 'Le President de la Republique nomme le Premier ministre.'
    },
    {
      prompts: [
        'Quel batiment est associe au Premier ministre ?',
        'Le chef du gouvernement travaille a :',
        'Matignon est le siege de :'
      ],
      options: ['L Hotel de Matignon', 'Le palais Bourbon', 'Le Conseil d Etat', 'Le Quai d Orsay'],
      correctAnswer: 0,
      explanation: 'L Hotel de Matignon est la residence de fonction du Premier ministre.'
    },
    {
      prompts: [
        'Quel est le role principal de l Assemblee nationale ?',
        'L Assemblee nationale participe notamment a :',
        'Les deputes ont pour mission principale de :'
      ],
      options: ['Voter la loi et controler le gouvernement', 'Nommer les prefets', 'Rendre la justice en dernier ressort', 'Diriger les communes'],
      correctAnswer: 0,
      explanation: 'L Assemblee nationale vote la loi et controle l action du gouvernement.'
    },
    {
      prompts: [
        'Ou siege l Assemblee nationale ?',
        'Quel palais accueille l Assemblee nationale ?',
        'Les deputes se reunissent principalement au :'
      ],
      options: ['Palais Bourbon', 'Palais du Luxembourg', 'Palais de l Elysee', 'Palais Garnier'],
      correctAnswer: 0,
      explanation: 'L Assemblee nationale siege au Palais Bourbon.'
    },
    {
      prompts: [
        'Quel est le role principal du Senat ?',
        'Le Senat represente notamment :',
        'Les senateurs participent a la loi et representent surtout :'
      ],
      options: ['Les collectivites territoriales de la Republique', 'Les tribunaux europeens', 'Les entreprises privees', 'Les ambassades de France'],
      correctAnswer: 0,
      explanation: 'Le Senat participe au vote de la loi et represente les collectivites territoriales.'
    },
    {
      prompts: [
        'Ou siege le Senat ?',
        'Quel palais abrite le Senat ?',
        'Les senateurs se reunissent au :'
      ],
      options: ['Palais du Luxembourg', 'Palais Bourbon', 'Elysee', 'Matignon'],
      correctAnswer: 0,
      explanation: 'Le Senat siege au palais du Luxembourg.'
    },
    {
      prompts: [
        'Quand la Constitution de la Ve Republique a-t-elle ete promulguee ?',
        'La Constitution actuelle date du :',
        'La Ve Republique est fondee par la Constitution du :'
      ],
      options: ['4 octobre 1958', '14 juillet 1789', '9 decembre 1905', '1 janvier 2002'],
      correctAnswer: 0,
      explanation: 'La Constitution de la Ve Republique a ete promulguee le 4 octobre 1958.'
    },
    {
      prompts: [
        'Quel organe verifie notamment la conformite des lois a la Constitution ?',
        'Qui controle la constitutionnalite de certaines lois ?',
        'Le respect de la Constitution est notamment surveille par :'
      ],
      options: ['Le Conseil constitutionnel', 'Le Conseil des ministres', 'Le Conseil de l Europe', 'La Banque de France'],
      correctAnswer: 0,
      explanation: 'Le Conseil constitutionnel controle la conformite de certaines lois a la Constitution.'
    }
  ],
  [
    {
      question: 'Une personne veut savoir qui organise et conduit la politique du gouvernement au quotidien. Qui faut-il citer en premier ?',
      options: ['Le Premier ministre', 'Le President du Conseil constitutionnel', 'Le President du Senat', 'Le maire'],
      correctAnswer: 0,
      explanation: 'Le Premier ministre dirige l action du gouvernement.'
    },
    {
      question: 'Un citoyen voit des deputes debattre d une loi a la television. A quelle assemblee appartient ce debat ?',
      options: ['A l Assemblee nationale', 'Au Conseil d Etat', 'Au Conseil constitutionnel', 'A la Cour de cassation'],
      correctAnswer: 0,
      explanation: 'Les deputes siegent a l Assemblee nationale.'
    },
    {
      question: 'Un habitant dit que le Senat et l Assemblee nationale sont la meme institution. Quelle correction faut-il apporter ?',
      options: ['Ce sont les deux chambres du Parlement, mais elles sont distinctes', 'Le Senat remplace l Assemblee nationale', 'Le Senat depend du President uniquement', 'L Assemblee nationale depend des maires'],
      correctAnswer: 0,
      explanation: 'Le Parlement est bicameral: Assemblee nationale et Senat.'
    },
    {
      question: 'Une loi semble contraire a la Constitution. Quelle institution est specialement chargee d un tel controle ?',
      options: ['Le Conseil constitutionnel', 'Le Conseil des ministres', 'Le CESE', 'L Academie francaise'],
      correctAnswer: 0,
      explanation: 'Le Conseil constitutionnel est specialise dans le controle de constitutionnalite.'
    },
    {
      question: 'Un etranger demande qui represente l Etat dans un departement. La bonne reponse est :',
      options: ['Le prefet', 'Le senateur', 'Le maire uniquement', 'Le president de region'],
      correctAnswer: 0,
      explanation: 'Le prefet represente l Etat dans les territoires.'
    },
    {
      question: 'Lors d une election presidentielle, qui vote en principe pour choisir le President ?',
      options: ['Les citoyens inscrits sur les listes electorales', 'Seulement les deputes', 'Seulement les maires', 'Seulement les membres du gouvernement'],
      correctAnswer: 0,
      explanation: 'Le President est elu au suffrage universel direct.'
    },
    {
      question: 'Un visiteur passe devant le palais Bourbon. Que peut-on lui expliquer ?',
      options: ['C est le siege de l Assemblee nationale', 'C est la residence du Premier ministre', 'C est le siege du Senat', 'C est la residence du President'],
      correctAnswer: 0,
      explanation: 'Le palais Bourbon accueille l Assemblee nationale.'
    },
    {
      question: 'Quel responsable peut dissoudre l Assemblee nationale dans certaines conditions ?',
      options: ['Le President de la Republique', 'Le prefet de police', 'Le president du Conseil constitutionnel', 'Le president du Senat'],
      correctAnswer: 0,
      explanation: 'Le President de la Republique dispose du pouvoir de dissolution de l Assemblee nationale.'
    },
    {
      question: 'Une famille entend parler de collectivites territoriales. Parmi ces institutions, laquelle en est une ?',
      options: ['La commune', 'Le Conseil constitutionnel', 'La Cour de cassation', 'Le Conseil des ministres'],
      correctAnswer: 0,
      explanation: 'La commune est une collectivite territoriale, comme le departement ou la region.'
    },
    {
      question: 'Une personne veut savoir ou se reunissent les senateurs. Que faut-il repondre ?',
      options: ['Au palais du Luxembourg', 'A Matignon', 'Au palais Bourbon', 'A l Elysee'],
      correctAnswer: 0,
      explanation: 'Le Senat siege au palais du Luxembourg.'
    }
  ]
)
