import { buildCategoryQuestions } from './helpers'

export const histoireQuestions = buildCategoryQuestions(
  'histoire',
  [
    {
      prompts: [
        'Quel evenement marque le debut symbolique de la Revolution francaise ?',
        'Quel fait du 14 juillet 1789 est devenu un symbole fondateur ?',
        'La prise de quel lieu symbolise le debut de la Revolution francaise ?'
      ],
      options: ['La Bastille', 'Le Louvre', 'Versailles', 'Les Tuileries'],
      correctAnswer: 0,
      explanation: 'La prise de la Bastille le 14 juillet 1789 est un symbole majeur de la Revolution francaise.'
    },
    {
      prompts: [
        'La Declaration des droits de l homme et du citoyen a ete adoptee pendant quelle periode ?',
        'La DDHC est un texte majeur de :',
        'A quel grand moment de l histoire francaise rattache-t-on la DDHC ?'
      ],
      options: ['La Revolution francaise', 'Le Second Empire', 'La Lib eration', 'La guerre d Algerie'],
      correctAnswer: 0,
      explanation: 'La DDHC est un texte phare de la Revolution francaise.'
    },
    {
      prompts: [
        'Qui etait le roi de France pendant la Revolution de 1789 ?',
        'En 1789, le roi de France etait :',
        'Quel souverain est associe a la fin de l Ancien Regime ?'
      ],
      options: ['Louis XVI', 'Louis XIV', 'Napoleon III', 'Henri IV'],
      correctAnswer: 0,
      explanation: 'Louis XVI etait le roi de France en 1789.'
    },
    {
      prompts: [
        'Quel personnage a fonde le Code civil et marque durablement l histoire francaise apres la Revolution ?',
        'Quel dirigeant est associe au Code civil de 1804 ?',
        'Qui devient empereur apres la periode revolutionnaire ?'
      ],
      options: ['Napoleon Bonaparte', 'Jules Ferry', 'Georges Clemenceau', 'Jean Moulin'],
      correctAnswer: 0,
      explanation: 'Napoleon Bonaparte est associe au Code civil et au Premier Empire.'
    },
    {
      prompts: [
        'Quelle Republique est actuellement en vigueur en France ?',
        'Le regime politique actuel de la France est la :',
        'Depuis 1958, la France vit sous :'
      ],
      options: ['Ve Republique', 'IIIe Republique', 'IVe Republique', 'Ire Republique'],
      correctAnswer: 0,
      explanation: 'La France est aujourd hui sous la Ve Republique.'
    },
    {
      prompts: [
        'Quels textes de Jules Ferry ont rendu l ecole primaire gratuite, laique et obligatoire ?',
        'Les lois de 1881-1882 associees a Jules Ferry concernent surtout :',
        'Jules Ferry est notamment connu pour des lois sur :'
      ],
      options: ['L ecole primaire', 'La monnaie unique europeenne', 'La separation des Eglises et de l Etat', 'Le droit de vote des femmes'],
      correctAnswer: 0,
      explanation: 'Les lois Ferry concernent l ecole primaire gratuite, laique et obligatoire.'
    },
    {
      prompts: [
        'Quel evenement met fin a la Premiere Guerre mondiale sur le front occidental ?',
        'La date du 11 novembre 1918 correspond a :',
        'Que commemore-t-on le 11 novembre en France ?'
      ],
      options: ['L armistice de 1918', 'La Lib eration de Paris', 'La fin de la guerre d Algerie', 'La declaration Schuman'],
      correctAnswer: 0,
      explanation: 'Le 11 novembre 1918 marque l armistice mettant fin aux combats de la Premiere Guerre mondiale.'
    },
    {
      prompts: [
        'Qui lance l appel du 18 juin 1940 ?',
        'Quel homme politique et militaire est associe a l appel du 18 juin 1940 ?',
        'L appel du 18 juin 1940 a ete lance par :'
      ],
      options: ['Charles de Gaulle', 'Philippe Petain', 'Georges Pompidou', 'Robert Schuman'],
      correctAnswer: 0,
      explanation: 'Le general de Gaulle lance l appel du 18 juin 1940.'
    },
    {
      prompts: [
        'Comment appelle-t-on les personnes qui ont combattu l occupation nazie et le regime de Vichy ?',
        'Pendant la Seconde Guerre mondiale, les combattants clandestins etaient :',
        'Le mouvement oppose a l occupation durant la Seconde Guerre mondiale est :'
      ],
      options: ['La Resistance', 'Le Directoire', 'La Convention', 'Le Front populaire'],
      correctAnswer: 0,
      explanation: 'La Resistance regroupe ceux qui ont lutte contre l occupation et Vichy.'
    },
    {
      prompts: [
        'En quelle annee Paris est-elle liberee pendant la Seconde Guerre mondiale ?',
        'La Liberation de Paris a lieu en :',
        'Quelle annee marque la liberation de Paris ?'
      ],
      options: ['1944', '1940', '1918', '1958'],
      correctAnswer: 0,
      explanation: 'Paris est liberee en aout 1944.'
    },
    {
      prompts: [
        'Qui est associe a l abolition definitive de l esclavage en 1848 dans les colonies francaises ?',
        'L abolition de l esclavage en 1848 est notamment liee a :',
        'Quel nom faut-il retenir pour l abolition de l esclavage en 1848 ?'
      ],
      options: ['Victor Schoelcher', 'Jean Jaures', 'Jules Ferry', 'Louis XVI'],
      correctAnswer: 0,
      explanation: 'Victor Schoelcher joue un role majeur dans l abolition de l esclavage en 1848.'
    },
    {
      prompts: [
        'Quel mouvement social et culturel important marque la France en 1968 ?',
        'Quand on parle de "Mai 68", on evoque :',
        'Quel episode de contestation et de revendication a marque 1968 en France ?'
      ],
      options: ['Un vaste mouvement de protestation sociale et etudiante', 'La creation de la Ve Republique', 'La prise de la Bastille', 'La signature du traite de Rome'],
      correctAnswer: 0,
      explanation: 'Mai 68 renvoie a un vaste mouvement social, etudiant et ouvrier.'
    }
  ],
  [
    {
      question: 'Lors d une ceremonie du 14 Juillet, un enfant demande pourquoi cette date est celebre. La meilleure reponse est :',
      options: ['Elle rappelle la prise de la Bastille en 1789', 'Elle marque l adoption de l euro', 'Elle correspond a la fin de la Seconde Guerre mondiale', 'Elle celebre la Constitution de 1958'],
      correctAnswer: 0,
      explanation: 'Le 14 Juillet est lie symboliquement a la prise de la Bastille et a la Fete de la Federation.'
    },
    {
      question: 'Quel texte peut-on citer a une personne qui demande un grand document de la Revolution sur les libertes et l egalite ?',
      options: ['La Declaration des droits de l homme et du citoyen', 'La loi de 1905', 'Le traite de Maastricht', 'Le Code de l environnement'],
      correctAnswer: 0,
      explanation: 'La DDHC est le texte majeur sur les droits issu de la Revolution.'
    },
    {
      question: 'Un musee consacre une exposition a l appel du 18 juin 1940. Quel nom faut-il associer a cet appel ?',
      options: ['Charles de Gaulle', 'Napoleon Bonaparte', 'Jules Ferry', 'Victor Hugo'],
      correctAnswer: 0,
      explanation: 'L appel du 18 juin 1940 est associe au general de Gaulle.'
    },
    {
      question: 'En visitant un monument aux morts, quelle date rappelle l armistice de la Premiere Guerre mondiale ?',
      options: ['11 novembre 1918', '8 mai 1945', '14 juillet 1789', '4 octobre 1958'],
      correctAnswer: 0,
      explanation: 'Le 11 novembre 1918 marque l armistice de la Premiere Guerre mondiale.'
    },
    {
      question: 'Quel terme designe les Francais qui ont lutte clandestinement contre l occupation pendant la Seconde Guerre mondiale ?',
      options: ['Les resistants', 'Les conventionnels', 'Les girondins', 'Les sans-culottes'],
      correctAnswer: 0,
      explanation: 'Les resistants ont lutte contre l occupation et le regime de Vichy.'
    },
    {
      question: 'Une personne demande pourquoi Paris celebre 1944. Quelle reponse convient ?',
      options: ['Parce que Paris a ete liberee en 1944', 'Parce que le droit de vote des femmes date de 1944 a Paris seulement', 'Parce que la Constitution a ete adoptee en 1944', 'Parce que l euro a ete cree en 1944'],
      correctAnswer: 0,
      explanation: 'La liberation de Paris intervient en 1944.'
    },
    {
      question: 'Dans un cours d histoire, on cite Jules Ferry. Quel domaine faut-il relier a son nom ?',
      options: ['L ecole primaire gratuite, laique et obligatoire', 'La creation du Senat', 'La loi de 1905', 'Le traite de Rome'],
      correctAnswer: 0,
      explanation: 'Jules Ferry est associe aux grandes lois scolaires des annees 1880.'
    },
    {
      question: 'Une commemoration rappelle l abolition de l esclavage de 1848. Quel nom peut etre mis en avant ?',
      options: ['Victor Schoelcher', 'Charles de Gaulle', 'Napoleon III', 'Georges Clemenceau'],
      correctAnswer: 0,
      explanation: 'Victor Schoelcher a joue un role central dans l abolition de 1848.'
    },
    {
      question: 'Quel regime politique actuel un guide peut-il citer en parlant de la France contemporaine ?',
      options: ['La Ve Republique', 'La monarchie absolue', 'Le Premier Empire', 'La IIIe Republique'],
      correctAnswer: 0,
      explanation: 'La France est aujourd hui sous la Ve Republique.'
    },
    {
      question: 'Un visiteur entend parler de Mai 68. De quoi s agit-il principalement ?',
      options: ['D un mouvement de contestation sociale et etudiante', 'D une bataille de la Premiere Guerre mondiale', 'D un traite europeen', 'D une election presidentielle'],
      correctAnswer: 0,
      explanation: 'Mai 68 renvoie a un important mouvement social et etudiant.'
    }
  ]
)
