import type { OptionIndex, Question, QuestionCategory } from '../types'

function padId(value: number) {
  return value.toString().padStart(3, '0')
}

function q(
  index: number,
  category: QuestionCategory,
  question: string,
  options: [string, string, string, string],
  correctAnswer: OptionIndex,
  explanation: string
): Question {
  return {
    id: `official-${padId(index)}`,
    question,
    options,
    correctAnswer,
    category,
    kind: 'knowledge',
    explanation
  }
}

export const officialQuizQuestions: Question[] = [
  // 1. Principes et valeurs de la Republique
  q(
    1,
    'valeurs',
    `Completez les paroles de la Marseillaise "Allons enfants de la patrie..."`,
    [`Le jour de gloire est arrive`, `Marchons vers la liberte`, `Debout pour l unite`, `Le peuple de France est reuni`],
    0,
    `La suite exacte du premier vers de la Marseillaise est "Le jour de gloire est arrive".`
  ),
  q(
    2,
    'valeurs',
    `Dans le cadre d'un entretien d'embauche, que peut-on demander au candidat ?`,
    [`Ses competences et son experience`, `Sa religion`, `Ses opinions politiques`, `Sa situation familiale en detail`],
    0,
    `Les questions d'embauche doivent porter sur l'emploi et les aptitudes professionnelles du candidat.`
  ),
  q(
    3,
    'valeurs',
    `Declarer ses revenus aux services fiscaux est :`,
    [`Une obligation legale`, `Un choix reserve aux proprietaires`, `Une formalite facultative`, `Une demarche reservee aux retraites`],
    0,
    `La declaration des revenus fait partie des obligations fiscales en France.`
  ),
  q(
    4,
    'valeurs',
    `En France, les impots permettent de financer les depenses publiques. Quelle proposition est correcte ?`,
    [`Ils financent notamment l'ecole, la sante et la securite`, `Ils servent seulement a payer les elus`, `Ils sont reserves aux grandes villes`, `Ils financent uniquement l'armee`],
    0,
    `Les impots financent les services publics et les politiques publiques.`
  ),
  q(
    5,
    'valeurs',
    `La liberte d'association est :`,
    [`Une liberte fondamentale`, `Une autorisation reservee aux partis politiques`, `Un privilege pour les fonctionnaires`, `Une pratique interdite sans referendum`],
    0,
    `La liberte d'association est une liberte fondamentale reconnue en France.`
  ),
  q(
    6,
    'valeurs',
    `La liberte d'expression sur les reseaux sociaux en France est :`,
    [`Libre dans le respect de la loi`, `Absolue en toutes circonstances`, `Interdite aux mineurs`, `Reservee aux journalistes`],
    0,
    `La liberte d'expression existe en ligne, mais elle reste encadree par la loi.`
  ),
  q(
    7,
    'valeurs',
    `Lequel de ces prenoms evoque un symbole de la Republique ?`,
    [`Marianne`, `Justine`, `Madeleine`, `Helene`],
    0,
    `Marianne est l'allegorie de la Republique francaise.`
  ),
  q(
    8,
    'valeurs',
    `Lequel de ces symboles represente la Republique francaise ?`,
    [`Marianne`, `La couronne royale`, `Le sceptre`, `Le lys`],
    0,
    `Marianne represente la Republique francaise.`
  ),
  q(
    9,
    'valeurs',
    `Ou peut-on voir la devise de la Republique ?`,
    [`Sur des batiments publics comme les mairies et les ecoles`, `Uniquement sur les billets de banque`, `Seulement au Parlement europeen`, `Exclusivement dans les prefectures`],
    0,
    `La devise republicaine apparait notamment sur des edifices publics.`
  ),
  q(
    10,
    'valeurs',
    `Lesquels sont des symboles officiels de la Republique francaise ?`,
    [`Le drapeau tricolore, la Marseillaise et la devise`, `La Tour Eiffel, le coq et le Mont-Blanc`, `Le Louvre, le Senat et Marianne`, `Le Code civil, la Seine et le 1er mai`],
    0,
    `La Constitution cite le drapeau tricolore, la Marseillaise et la devise republicaine.`
  ),
  q(
    11,
    'valeurs',
    `Peut-on bruler publiquement un drapeau francais ?`,
    [`Non, cet acte peut etre puni par la loi`, `Oui, c'est toujours un droit absolu`, `Oui, seulement les jours feries`, `Non, sauf avec l'accord du maire`],
    0,
    `L'outrage public au drapeau francais peut etre sanctionne.`
  ),
  q(
    12,
    'valeurs',
    `Quand la securite sociale a-t-elle ete etablie en France ?`,
    [`1945`, `1789`, `1905`, `1958`],
    0,
    `La securite sociale a ete creee en 1945.`
  ),
  q(
    13,
    'valeurs',
    `Que commemore la fete nationale ?`,
    [`La prise de la Bastille et la Revolution francaise`, `La fin de la Seconde Guerre mondiale`, `La signature du traite de Maastricht`, `Le debut de la Ve Republique`],
    0,
    `Le 14 juillet renvoie a la prise de la Bastille et a l'heritage de la Revolution francaise.`
  ),
  q(
    14,
    'valeurs',
    `Que porte Marianne sur la tete ?`,
    [`Un bonnet phrygien`, `Une couronne`, `Un casque militaire`, `Un voile`],
    0,
    `Marianne est traditionnellement representee avec un bonnet phrygien.`
  ),
  q(
    15,
    'valeurs',
    `Que signifie le mot "fraternite" dans la devise francaise ?`,
    [`La solidarite et l'entraide`, `L'obeissance a une religion`, `La superiority d'un groupe`, `La suppression des differences d'opinion`],
    0,
    `La fraternite exprime la solidarite entre les personnes.`
  ),
  q(
    16,
    'valeurs',
    `Quel symbole de la Republique peut-on voir sur les maillots de l'equipe de France de football ?`,
    [`Le coq gaulois`, `Le sceptre royal`, `La couronne imperiale`, `Le faisceau consulaire`],
    0,
    `Le coq gaulois est un symbole traditionnellement associe a la France.`
  ),
  q(
    17,
    'valeurs',
    `Quelle est la devise de la Republique francaise ?`,
    [`Liberte, Egalite, Fraternite`, `Travail, Famille, Patrie`, `Union, Ordre, Discipline`, `Paix, Justice, Nation`],
    0,
    `La devise de la Republique francaise est "Liberte, Egalite, Fraternite".`
  ),
  q(
    18,
    'valeurs',
    `Qu'est-ce que la liberte d'association ?`,
    [`Le droit de creer ou rejoindre une association`, `L'obligation d'adhesion a une association`, `Le droit de diriger une mairie`, `Une autorisation reservee aux syndicats`],
    0,
    `La liberte d'association permet de creer une association ou d'y adherer librement.`
  ),
  q(
    19,
    'valeurs',
    `Qu'est-ce qu'une liberte ?`,
    [`Un droit qui s'exerce dans le respect de la loi et d'autrui`, `L'absence totale de regles`, `Le droit de desobeir a toute autorite`, `Un avantage reserve aux citoyens elus`],
    0,
    `Une liberte n'est pas absolue : elle s'exerce dans le cadre de la loi.`
  ),
  q(
    20,
    'valeurs',
    `Selon la Constitution, la France est une Republique ...`,
    [`Indivisible, laique, democratique et sociale`, `Federale, confessionnelle et monarchique`, `Imperiale, sociale et religieuse`, `Regionale, hierarchique et confessionnelle`],
    0,
    `L'article 1er de la Constitution definit la France comme une Republique indivisible, laique, democratique et sociale.`
  ),
  q(
    21,
    'valeurs',
    `Sur quel document peut-on voir Marianne ?`,
    [`Sur des timbres et certaines pieces de monnaie`, `Sur un passeport etranger uniquement`, `Sur les contrats de travail`, `Sur les permis de conduire de toute l'Union europeenne`],
    0,
    `Marianne figure notamment sur des timbres et sur certaines pieces et monnaies francaises.`
  ),
  q(
    22,
    'valeurs',
    `Une des valeurs de la devise republicaine est l'Egalite. Qu'est-ce que cela signifie ?`,
    [`La loi s'applique a tous de la meme facon`, `Tout le monde doit avoir le meme metier`, `Les citoyens doivent penser de la meme maniere`, `Certaines personnes ont plus de droits que d'autres`],
    0,
    `L'egalite signifie notamment l'egalite devant la loi.`
  ),
  q(
    23,
    'valeurs',
    `Une personne peut-elle changer librement de religion en France ?`,
    [`Oui, la liberte de conscience le permet`, `Non, la religion de naissance est definitive`, `Oui, mais uniquement avec l'accord du prefet`, `Non, sauf decision de justice`],
    0,
    `La liberte de conscience garantit la possibilite de changer de religion.`
  ),
  q(
    24,
    'valeurs',
    `Selon le principe de laicite, que signifie la neutralite de l'Etat ?`,
    [`L'Etat ne favorise aucune religion`, `L'Etat finance une religion officielle`, `L'Etat interdit toute croyance personnelle`, `L'Etat oblige les citoyens a etre sans religion`],
    0,
    `La neutralite de l'Etat signifie qu'il ne privilegie aucun culte.`
  ),
  q(
    25,
    'valeurs',
    `Que peut faire un usager du service public dans une mairie ?`,
    [`Porter un signe religieux dans le respect de l'ordre public`, `Exiger un traitement preferentiel pour sa religion`, `Refuser toute regle commune`, `Imposer ses convictions a l'agent d'accueil`],
    0,
    `Les usagers ne sont pas soumis a la meme obligation de neutralite que les agents publics.`
  ),
  q(
    26,
    'valeurs',
    `En France, il est possible pour l'Etat de financer :`,
    [`L'entretien d'un edifice religieux public ancien`, `Le salaire courant des ministres du culte`, `La promotion d'une religion officielle`, `La conversion religieuse des usagers du service public`],
    0,
    `La loi de 1905 n'interdit pas tout financement public lie aux edifices cultuels, notamment pour l'entretien du patrimoine public.`
  ),
  q(
    27,
    'valeurs',
    `En quelle annee la loi de separation des Eglises et de l'Etat a-t-elle ete votee ?`,
    [`1905`, `1789`, `1945`, `1958`],
    0,
    `La loi de separation des Eglises et de l'Etat a ete votee en 1905.`
  ),
  q(
    28,
    'valeurs',
    `Que dit la loi de 1905 ?`,
    [`Elle separe les Eglises et l'Etat et garantit la liberte de conscience`, `Elle cree une religion d'Etat`, `Elle interdit toute pratique religieuse`, `Elle reserve le culte a l'ecole`],
    0,
    `La loi de 1905 pose la separation des Eglises et de l'Etat et protege la liberte de conscience.`
  ),
  q(
    29,
    'valeurs',
    `Que garantit le principe de laicite ?`,
    [`La liberte de conscience et l'egalite de tous`, `La priorite d'un culte`, `L'interdiction des convictions personnelles`, `Le controle religieux de l'Etat`],
    0,
    `La laicite garantit la liberte de conscience et l'egalite devant la loi.`
  ),
  q(
    30,
    'valeurs',
    `Quel jour celebre-t-on officiellement la laicite ?`,
    [`Le 9 decembre`, `Le 14 juillet`, `Le 8 mai`, `Le 11 novembre`],
    0,
    `La journee de la laicite est celebree le 9 decembre.`
  ),
  q(
    31,
    'valeurs',
    `Quel symbole religieux peut etre porte dans une ecole publique dans le respect de la laicite ?`,
    [`Un signe discret`, `Un voile integral`, `Un signe ostensiblement visible`, `Une tenue imposant une appartenance religieuse`],
    0,
    `A l'ecole publique, les signes religieux ostensibles sont interdits, pas les signes discrets.`
  ),
  q(
    32,
    'valeurs',
    `Quel terme designe precisement la haine ou les prejuges contre les Juifs ?`,
    [`L'antisemitisme`, `L'agnosticisme`, `Le secularisme`, `L'integration`],
    0,
    `La haine ou les prejuges contre les Juifs s'appellent l'antisemitisme.`
  ),
  q(
    33,
    'valeurs',
    `Quel texte est considere comme le texte fondateur de la laicite ?`,
    [`La loi du 9 decembre 1905`, `Le Code civil`, `Le traite de Rome`, `L'ordonnance de 1945 sur la securite sociale`],
    0,
    `Le texte fondateur de la laicite en France est la loi du 9 decembre 1905.`
  ),
  q(
    34,
    'valeurs',
    `Quelle institution francaise doit rester neutre en matiere de religion ?`,
    [`L'Etat`, `La famille`, `Les associations privees`, `Les entreprises familiales`],
    0,
    `L'Etat doit rester neutre en matiere de religion.`
  ),
  q(
    35,
    'valeurs',
    `Qu'est-ce que la laicite ?`,
    [`Le principe de neutralite de l'Etat qui garantit la liberte de conscience`, `L'obligation d'avoir une religion`, `Le refus de toute diversite culturelle`, `La domination d'un culte sur la loi`],
    0,
    `La laicite repose sur la neutralite de l'Etat et la liberte de conscience.`
  ),
  q(
    36,
    'valeurs',
    `A l'ecole, la charte de la laicite permet de :`,
    [`Comprendre les droits et les devoirs lies a la laicite`, `Choisir la religion officielle de l'etablissement`, `Supprimer toutes les matieres culturelles`, `Donner plus de droits a certains eleves`],
    0,
    `La charte de la laicite explique les regles communes a l'ecole publique.`
  ),
  q(
    37,
    'valeurs',
    `Qui doit respecter et veiller a la neutralite religieuse dans les services publics ?`,
    [`Les agents publics`, `Les seuls maires`, `Les seuls usagers`, `Les seules associations cultuelles`],
    0,
    `Les agents publics ont une obligation de neutralite religieuse.`
  ),
  q(
    38,
    'valeurs',
    `Une personne declare ne croire en aucun dieu. On peut dire :`,
    [`Qu'elle est athee`, `Qu'elle est juive`, `Qu'elle est laique`, `Qu'elle est pratiquante`],
    0,
    `Une personne qui ne croit en aucun dieu est dite athee.`
  ),

  // 2. Systeme institutionnel et politique
  q(
    39,
    'institutions',
    `Comment est designe le Premier ministre ?`,
    [`Il est nomme par le President de la Republique`, `Il est elu au suffrage universel direct`, `Il est tire au sort parmi les deputes`, `Il est designe par le Conseil constitutionnel`],
    0,
    `Le Premier ministre est nomme par le President de la Republique.`
  ),
  q(
    40,
    'institutions',
    `Qui peut se presenter aux elections presidentielles ?`,
    [`Un citoyen francais majeur remplissant les conditions legales`, `Tout resident etranger majeur`, `Tout maire en exercice`, `Toute personne de plus de 16 ans`],
    0,
    `Il faut etre citoyen francais majeur et remplir les conditions prevues par la loi.`
  ),
  q(
    41,
    'institutions',
    `A qui appartient la souverainete nationale ?`,
    [`Au peuple`, `Au President de la Republique`, `Au Parlement europeen`, `Aux prefectures`],
    0,
    `La souverainete nationale appartient au peuple.`
  ),
  q(
    42,
    'institutions',
    `Qui est elu lors des elections municipales ?`,
    [`Les conseillers municipaux`, `Le prefet`, `Les deputes`, `Le Premier ministre`],
    0,
    `Les elections municipales servent a elire les conseillers municipaux.`
  ),
  q(
    43,
    'institutions',
    `L'inscription sur les listes electorales est :`,
    [`Necessaire pour voter`, `Reservee aux seuls elus`, `Interdite avant 25 ans`, `Facultative uniquement pour les retraites`],
    0,
    `Pour voter, il faut etre inscrit sur les listes electorales.`
  ),
  q(
    44,
    'institutions',
    `Quelle condition est necessaire pour voter aux elections presidentielles ?`,
    [`Etre francais, majeur et inscrit sur les listes electorales`, `Etre resident en France depuis un an`, `Etre contribuable local`, `Avoir un emploi stable`],
    0,
    `Le vote presidentiel est reserve aux citoyens francais majeurs inscrits sur les listes electorales.`
  ),
  q(
    45,
    'institutions',
    `Quelle condition faut-il remplir pour etre candidat aux elections municipales ?`,
    [`Etre majeur et eligible`, `Avoir deja ete maire`, `Etre proprietaire dans la commune`, `Avoir 25 ans au minimum`],
    0,
    `Pour etre candidat, il faut remplir les conditions d'eligibilite prevues par la loi.`
  ),
  q(
    46,
    'institutions',
    `Parmi ces autorites, laquelle est elue ?`,
    [`Le maire`, `Le prefet`, `Le Premier ministre`, `Le sous-prefet`],
    0,
    `Le maire est une autorite elue.`
  ),
  q(
    47,
    'institutions',
    `Quelles sont les fonctions du maire ?`,
    [`Diriger la commune et executer les decisions municipales`, `Voter les lois nationales`, `Rendre la justice penale`, `Diriger l'armee`],
    0,
    `Le maire dirige l'administration communale et met en oeuvre les decisions du conseil municipal.`
  ),
  q(
    48,
    'institutions',
    `Qui peut se presenter aux elections presidentielles ?`,
    [`Un citoyen francais remplissant les conditions legales`, `Tout citoyen europeen residant en France`, `Tout ministre en exercice`, `Toute personne inscrite a l'universite`],
    0,
    `La candidature a l'election presidentielle est reservee aux citoyens francais remplissant les conditions legales.`
  ),
  q(
    49,
    'institutions',
    `Une personne, n'ayant pas d'acces a internet, veut s'inscrire sur les listes electorales pour pouvoir voter aux prochaines elections politiques. Ou peut-elle s'inscrire ?`,
    [`A la mairie`, `A la banque`, `Au tribunal judiciaire`, `Au commissariat`],
    0,
    `L'inscription sur les listes electorales peut se faire en mairie.`
  ),
  q(
    50,
    'institutions',
    `A quel age peut-on devenir electeur ?`,
    [`18 ans`, `16 ans`, `17 ans`, `21 ans`],
    0,
    `On devient electeur a 18 ans.`
  ),
  q(
    51,
    'institutions',
    `En France, est-ce obligatoire de voter ?`,
    [`Non, le vote est un droit et non une obligation`, `Oui, pour toutes les elections`, `Oui, seulement aux presidentielles`, `Non, sauf pour les elections municipales`],
    0,
    `En France, voter est un droit. Ce n'est pas obligatoire.`
  ),
  q(
    52,
    'institutions',
    `A-t-on le droit de ne pas respecter une loi ?`,
    [`Non, la loi s'impose a tous`, `Oui, si l'on n'est pas d'accord`, `Oui, en periode electorale`, `Non, sauf en mairie`],
    0,
    `Dans l'Etat de droit, la loi doit etre respectee par tous.`
  ),
  q(
    53,
    'institutions',
    `Comment sont designes les deputes ?`,
    [`Ils sont elus au suffrage universel direct`, `Ils sont nommes par le President`, `Ils sont tires au sort`, `Ils sont designes par les senateurs`],
    0,
    `Les deputes sont elus par les citoyens au suffrage universel direct.`
  ),
  q(
    54,
    'institutions',
    `Qui vote les lois ?`,
    [`Le Parlement`, `Le Conseil d'Etat`, `Le President de la Republique seul`, `Le prefet`],
    0,
    `Le Parlement vote la loi.`
  ),
  q(
    55,
    'institutions',
    `La separation des pouvoirs est un principe fondamental. Quels sont les trois pouvoirs concernes ?`,
    [`Executif, legislatif et judiciaire`, `Municipal, regional et departemental`, `Presidentiel, syndical et administratif`, `Civil, religieux et militaire`],
    0,
    `La separation des pouvoirs distingue les pouvoirs executif, legislatif et judiciaire.`
  ),
  q(
    56,
    'institutions',
    `Qu'est-ce que l'Etat de droit ?`,
    [`Un Etat dans lequel tous, y compris les pouvoirs publics, respectent la loi`, `Un Etat dirige uniquement par les juges`, `Un Etat sans elections`, `Un Etat dans lequel la religion decide des lois`],
    0,
    `Dans un Etat de droit, la loi s'impose a tous, y compris a l'Etat.`
  ),
  q(
    57,
    'institutions',
    `Quelles sont les durees du mandat du conseil municipal et du maire ?`,
    [`6 ans pour les deux`, `5 ans pour le conseil et 7 ans pour le maire`, `4 ans pour les deux`, `6 ans pour le conseil et 5 ans pour le maire`],
    0,
    `Les conseillers municipaux et le maire exercent en principe un mandat de 6 ans.`
  ),
  q(
    58,
    'institutions',
    `Qui est elu lors des elections legislatives ?`,
    [`Les deputes`, `Les senateurs`, `Les maires`, `Les conseillers regionaux`],
    0,
    `Les elections legislatives servent a elire les deputes.`
  ),
  q(
    59,
    'institutions',
    `Quelle est la duree du mandat du President de la Republique francaise ?`,
    [`5 ans`, `4 ans`, `6 ans`, `7 ans`],
    0,
    `Le mandat presidentiel dure 5 ans.`
  ),
  q(
    60,
    'institutions',
    `Quelle est la duree du mandat des deputes ?`,
    [`5 ans`, `4 ans`, `6 ans`, `7 ans`],
    0,
    `Le mandat des deputes dure 5 ans.`
  ),
  q(
    61,
    'institutions',
    `Quelle est la duree du mandat des senateurs ?`,
    [`6 ans`, `4 ans`, `5 ans`, `9 ans`],
    0,
    `Le mandat des senateurs dure 6 ans.`
  ),
  q(
    62,
    'institutions',
    `Qui dirige l'action du gouvernement ?`,
    [`Le Premier ministre`, `Le President de l'Assemblee nationale`, `Le prefet de region`, `Le Conseil constitutionnel`],
    0,
    `Le Premier ministre dirige l'action du gouvernement.`
  ),
  q(
    63,
    'institutions',
    `En France, est-ce possible d'adherer a un parti politique ?`,
    [`Oui`, `Non`, `Oui, seulement pour les elus`, `Non, sauf pendant une campagne`],
    0,
    `La liberte politique permet d'adherer a un parti politique.`
  ),
  q(
    64,
    'institutions',
    `Qui sanctionne l'auteur d'un vol ?`,
    [`La justice`, `Le maire`, `L'employeur`, `Le Parlement`],
    0,
    `Les infractions penales sont sanctionnees par la justice.`
  ),
  q(
    65,
    'institutions',
    `Qui gere les colleges publics ?`,
    [`Le departement`, `La commune`, `La region`, `L'Union europeenne`],
    0,
    `Les colleges publics relevent du departement.`
  ),
  q(
    66,
    'institutions',
    `Qui gere les ecoles primaires et maternelles publiques ?`,
    [`La commune`, `Le departement`, `La region`, `Le Senat`],
    0,
    `Les communes gerent les ecoles maternelles et elementaires publiques.`
  ),
  q(
    67,
    'institutions',
    `Comment sont designes les maires ?`,
    [`Ils sont elus par le conseil municipal`, `Ils sont nommes par le prefet`, `Ils sont elus directement par le President`, `Ils sont tires au sort parmi les habitants`],
    0,
    `Le maire est elu par les conseillers municipaux.`
  ),
  q(
    68,
    'institutions',
    `Quelle collectivite territoriale est responsable des transports regionaux ?`,
    [`La region`, `La commune`, `Le departement`, `Le Senat`],
    0,
    `La region est competente pour les transports regionaux.`
  ),
  q(
    69,
    'institutions',
    `Quelle est l'une des voies possibles pour modifier la Constitution ?`,
    [`Le referendum`, `Une decision du maire`, `Un decret prefectoral`, `Un vote des seules regions`],
    0,
    `La Constitution peut notamment etre revisee par referendum.`
  ),
  q(
    70,
    'institutions',
    `Qui assure l'interim du president de la Republique en cas de deces ?`,
    [`Le President du Senat`, `Le Premier ministre`, `Le President de l'Assemblee nationale`, `Le ministre de l'Interieur`],
    0,
    `L'interim de la presidence est assure par le President du Senat.`
  ),
  q(
    71,
    'institutions',
    `Quel est le role du Conseil constitutionnel ?`,
    [`Verifier la conformite des lois a la Constitution`, `Diriger le gouvernement`, `Voter le budget de l'Etat`, `Nommer les maires`],
    0,
    `Le Conseil constitutionnel veille au respect de la Constitution.`
  ),
  q(
    72,
    'institutions',
    `Quelle condition est obligatoire pour se presenter a l'election presidentielle ?`,
    [`Obtenir les parrainages requis`, `Avoir deja ete ministre`, `Etre maire d'une grande ville`, `Avoir au moins 25 ans`],
    0,
    `La candidature a la presidentielle suppose notamment d'obtenir les parrainages requis.`
  ),
  q(
    73,
    'institutions',
    `Combien y a-t-il de departements en France ?`,
    [`101`, `95`, `110`, `27`],
    0,
    `La France compte 101 departements.`
  ),
  q(
    74,
    'institutions',
    `Comment est organise le decoupage administratif de la France ?`,
    [`En regions, departements et communes`, `En cantons, dioceses et prefets`, `En provinces et royaumes`, `En arrondissements et empires`],
    0,
    `Le decoupage administratif principal repose sur les regions, les departements et les communes.`
  ),
  q(
    75,
    'institutions',
    `Qui represente l'Etat dans un departement ?`,
    [`Le prefet`, `Le maire`, `Le president du conseil departemental`, `Le senateur`],
    0,
    `Le prefet represente l'Etat dans le departement.`
  ),
  q(
    76,
    'institutions',
    `Quel est le role du President de la Republique ?`,
    [`Garantir le fonctionnement des institutions et etre chef des armees`, `Voter seul les lois`, `Diriger les communes`, `Rendre les jugements en appel`],
    0,
    `Le President veille au fonctionnement des institutions et est chef des armees.`
  ),
  q(
    77,
    'institutions',
    `Quel est le role du Premier ministre ?`,
    [`Diriger l'action du gouvernement et assurer l'execution des lois`, `Presider le Senat`, `Nommer les deputes`, `Controler les communes au quotidien`],
    0,
    `Le Premier ministre dirige le gouvernement et veille a l'execution des lois.`
  ),
  q(
    78,
    'institutions',
    `Quel est le role du Defenseur des droits ?`,
    [`Defendre les droits et libertes et lutter contre les discriminations`, `Commander la police nationale`, `Voter les lois europeennes`, `Gerer les prefets`],
    0,
    `Le Defenseur des droits protege les droits et libertes et peut intervenir en cas de discrimination.`
  ),
  q(
    79,
    'europe',
    `En quelle annee la citoyennete europeenne a-t-elle ete creee ?`,
    [`1992`, `1958`, `2002`, `2013`],
    0,
    `La citoyennete europeenne a ete creee par le traite de Maastricht en 1992.`
  ),
  q(
    80,
    'europe',
    `Quel est le dernier Etat a avoir integre l'Union europeenne en 2013 ?`,
    [`La Croatie`, `La Bulgarie`, `La Roumanie`, `La Slovanie`],
    0,
    `La Croatie est le dernier Etat a avoir rejoint l'Union europeenne, en 2013.`
  ),
  q(
    81,
    'europe',
    `Quelle est la devise de l'Union europeenne ?`,
    [`Unie dans la diversite`, `Liberte, Egalite, Fraternite`, `Paix et prosperite`, `Toujours plus loin`],
    0,
    `La devise de l'Union europeenne est "Unie dans la diversite".`
  ),
  q(
    82,
    'europe',
    `Qui a compose l'hymne de l'Union europeenne ?`,
    [`Beethoven`, `Mozart`, `Berlioz`, `Bach`],
    0,
    `L'hymne europeen reprend l'Ode a la joie de Beethoven.`
  ),
  q(
    83,
    'europe',
    `Quand est celebree la journee de l'Europe ?`,
    [`Le 9 mai`, `Le 8 mai`, `Le 14 juillet`, `Le 11 novembre`],
    0,
    `La journee de l'Europe est celebree le 9 mai.`
  ),
  q(
    84,
    'europe',
    `Ou est le siege de la Banque centrale europeenne ?`,
    [`A Francfort`, `A Bruxelles`, `A Strasbourg`, `A Luxembourg`],
    0,
    `Le siege de la Banque centrale europeenne se trouve a Francfort.`
  ),
  q(
    85,
    'europe',
    `Ou est le siege de la Commission europeenne ?`,
    [`A Bruxelles`, `A Strasbourg`, `A Francfort`, `A Rome`],
    0,
    `La Commission europeenne siege a Bruxelles.`
  ),
  q(
    86,
    'europe',
    `Qui siege au Parlement europeen ?`,
    [`Les deputes europeens elus par les citoyens`, `Les prefets des Etats membres`, `Les seuls chefs d'Etat`, `Les maires des capitales europeennes`],
    0,
    `Le Parlement europeen est compose de deputes europeens elus.`
  ),
  q(
    87,
    'europe',
    `Combien d'Etats font partie de l'Union europeenne au 1er janvier 2025 ?`,
    [`27`, `26`, `28`, `30`],
    0,
    `Au 1er janvier 2025, l'Union europeenne compte 27 Etats membres.`
  ),
  q(
    88,
    'europe',
    `En quelle annee le traite de Maastricht, qui marque la fondation de l'Union europeenne, a-t-il ete signe ?`,
    [`1992`, `1989`, `1995`, `2002`],
    0,
    `Le traite de Maastricht a ete signe en 1992.`
  ),
  q(
    89,
    'europe',
    `Quel traite concerne la construction de l'Union europeenne ?`,
    [`Le traite de Maastricht`, `Le traite de Versailles`, `Le traite de l'Elysee`, `Le traite de Tordesillas`],
    0,
    `Le traite de Maastricht est un texte majeur de la construction de l'Union europeenne.`
  ),
  q(
    90,
    'europe',
    `Quel Etat a quitte l'Union Europeenne en 2020 ?`,
    [`Le Royaume-Uni`, `La Norvege`, `La Suisse`, `La Serbie`],
    0,
    `Le Royaume-Uni a quitte l'Union europeenne en 2020.`
  ),
  q(
    91,
    'europe',
    `Quel est l'hymne de l'Union Europeenne ?`,
    [`L'Ode a la joie`, `La Marseillaise`, `God Save the King`, `Le Bolero`],
    0,
    `L'hymne de l'Union europeenne est l'Ode a la joie.`
  ),
  q(
    92,
    'europe',
    `De quoi est compose le drapeau europeen ?`,
    [`De douze etoiles jaunes sur fond bleu`, `De vingt-sept etoiles rouges sur fond blanc`, `D'un cercle vert sur fond bleu`, `De bandes bleues et jaunes verticales`],
    0,
    `Le drapeau europeen montre douze etoiles jaunes sur fond bleu.`
  ),
  q(
    93,
    'europe',
    `Qui elit les deputes europeens ?`,
    [`Les citoyens des Etats membres`, `Les chefs d'Etat uniquement`, `Les prefets des regions`, `Les gouvernements nationaux`],
    0,
    `Les deputes europeens sont elus par les citoyens.`
  ),
  q(
    94,
    'europe',
    `Ou est le siege du Parlement europeen ?`,
    [`A Strasbourg`, `A Bruxelles`, `A Francfort`, `A Madrid`],
    0,
    `Le siege du Parlement europeen est a Strasbourg.`
  ),

  // 3. Droits et devoirs
  q(
    95,
    'droits',
    `A quoi sert le droit de greve ?`,
    [`A defendre des revendications professionnelles`, `A annuler les lois votees`, `A remplacer le tribunal`, `A choisir le maire`],
    0,
    `Le droit de greve permet aux salaries de defendre leurs interets professionnels.`
  ),
  q(
    96,
    'droits',
    `Au nom de quoi l'Etat justifie-t-il la restriction des droits ?`,
    [`De l'ordre public`, `D'une religion officielle`, `Du pouvoir du maire`, `Des traditions familiales`],
    0,
    `Certaines libertes peuvent etre limitees pour proteger l'ordre public.`
  ),
  q(
    97,
    'droits',
    `Laquelle de ces citations est inscrite dans la Declaration des Droits de l'Homme et du Citoyen de 1789 ?`,
    [`Les hommes naissent et demeurent libres et egaux en droits`, `La loi du plus fort est la meilleure`, `Le travail prime toutes les libertes`, `La Nation appartient au roi`],
    0,
    `La DDHC de 1789 affirme que les hommes naissent et demeurent libres et egaux en droits.`
  ),
  q(
    98,
    'droits',
    `L'article 4 de la Declaration des droits de l'homme et du citoyen affirme que "la liberte consiste a pouvoir faire tout ce qui ne nuit pas a autrui". Qu'est-ce que cela signifie ?`,
    [`Ma liberte s'arrete la ou commence celle des autres`, `Je peux tout faire sans limite`, `La loi n'a aucun role`, `Les droits sont reserves aux majeurs`],
    0,
    `La liberte s'exerce dans le respect d'autrui.`
  ),
  q(
    99,
    'droits',
    `Que dit l'article 1er de la Constitution francaise ?`,
    [`La France est une Republique indivisible, laique, democratique et sociale`, `La France est une monarchie parlementaire`, `La France a une religion officielle`, `La France reserve le vote aux proprietaires`],
    0,
    `L'article 1er de la Constitution definit les principes fondamentaux de la Republique.`
  ),
  q(
    100,
    'droits',
    `Que garantit la liberte de la presse ?`,
    [`La possibilite d'informer et de publier dans le respect de la loi`, `Le droit d'ecrire sans aucune responsabilite`, `L'interdiction de critiquer le pouvoir`, `Le monopole des journaux d'Etat`],
    0,
    `La liberte de la presse permet d'informer et de publier, sous le controle de la loi.`
  ),
  q(
    101,
    'droits',
    `Que permet la liberte de circulation ?`,
    [`Se deplacer librement et choisir son lieu de residence`, `Passer les frontieres sans document dans tous les cas`, `Conduire sans permis`, `Voyager sans respecter aucune regle`],
    0,
    `La liberte de circulation permet de se deplacer et de resider librement dans le cadre de la loi.`
  ),
  q(
    102,
    'droits',
    `Que signifie etre citoyen d'un Etat ?`,
    [`Avoir des droits et des devoirs dans cet Etat`, `Avoir automatiquement tous les pouvoirs`, `Etre fonctionnaire`, `Payer des impots a vie sans droit politique`],
    0,
    `La citoyennete donne des droits et implique des devoirs.`
  ),
  q(
    103,
    'droits',
    `Que sont les droits fondamentaux ?`,
    [`Des droits essentiels garantis a toute personne`, `Des avantages reserves aux elus`, `Des regles propres aux entreprises`, `Des droits accordes seulement en temps de guerre`],
    0,
    `Les droits fondamentaux protegent les libertes et la dignite des personnes.`
  ),
  q(
    104,
    'droits',
    `Quel droit protege une personne contre une arrestation arbitraire ?`,
    [`Le droit a la surete`, `Le droit de greve`, `Le droit de propriete`, `Le droit d'association`],
    0,
    `Le droit a la surete protege contre les arrestations arbitraires.`
  ),
  q(
    105,
    'droits',
    `Quel est le texte fondateur etablissant les droits et les devoirs de chaque citoyen ?`,
    [`La Constitution`, `Le reglement interieur de l'entreprise`, `Le code de la route`, `Le programme scolaire`],
    0,
    `La Constitution fixe l'organisation des pouvoirs et les grands principes des droits et devoirs.`
  ),
  q(
    106,
    'droits',
    `Quel texte affirme que tous les hommes naissent libres et egaux en droits ?`,
    [`La Declaration des droits de l'homme et du citoyen`, `Le Code du travail`, `Le traite de Maastricht`, `Le code electoral`],
    0,
    `La DDHC de 1789 affirme que tous les hommes naissent libres et egaux en droits.`
  ),
  q(
    107,
    'droits',
    `Quelle situation est une atteinte a la dignite humaine ?`,
    [`Des traitements inhumains ou degradants`, `Un debat politique contradictoire`, `Le vote a bulletin secret`, `La liberte de conscience`],
    0,
    `La dignite humaine interdit les traitements inhumains ou degradants.`
  ),
  q(
    108,
    'droits',
    `Qu'est-ce que la liberte d'expression ?`,
    [`Le droit d'exprimer ses opinions dans le respect de la loi`, `Le droit d'insulter sans limite`, `L'obligation de penser comme la majorite`, `Le monopole de parole des elus`],
    0,
    `La liberte d'expression permet d'exprimer ses opinions dans le cadre legal.`
  ),
  q(
    109,
    'droits',
    `Suite a une interpellation par la police, il est possible de :`,
    [`Demander l'assistance d'un avocat`, `Refuser toute verification d'identite`, `Quitter librement les lieux sans autorisation`, `Annuler immediatement la procedure soi-meme`],
    0,
    `Une personne interpellee peut, selon la situation, beneficier de garanties comme l'assistance d'un avocat.`
  ),
  q(
    110,
    'droits',
    `Tous les citoyens francais ont-ils une religion ?`,
    [`Non`, `Oui`, `Oui, depuis 1905`, `Oui, sauf les fonctionnaires`],
    0,
    `La France garantit la liberte de conscience : chacun peut croire, ne pas croire ou changer de religion.`
  ),
  q(
    111,
    'droits',
    `A quel age est la majorite numerique en France ?`,
    [`15 ans`, `13 ans`, `16 ans`, `18 ans`],
    0,
    `La majorite numerique est fixee a 15 ans en France.`
  ),
  q(
    112,
    'droits',
    `Dans lequel de ces endroits est-on autorise a fumer ?`,
    [`Dans la rue`, `Dans une ecole publique`, `Dans un train`, `Dans un hopital`],
    0,
    `Il est interdit de fumer dans de nombreux lieux publics fermes, mais pas dans la rue en principe.`
  ),
  q(
    113,
    'droits',
    `En France, la conduite sans permis d'une moto est :`,
    [`Interdite et sanctionnee`, `Autorisee si l'on roule lentement`, `Permise le week-end`, `Reservee aux majeurs`],
    0,
    `Conduire une moto sans permis est interdit.`
  ),
  q(
    114,
    'droits',
    `En quoi consiste le devoir de solidarite ?`,
    [`A aider les personnes en difficultes et a contribuer a la vie collective`, `A choisir la religion d'autrui`, `A voter pour les autres`, `A remplacer la justice`],
    0,
    `La solidarite implique l'entraide et la participation a l'interet general.`
  ),
  q(
    115,
    'droits',
    `Est-ce legal d'etre marie a plusieurs personnes en meme temps ?`,
    [`Non`, `Oui`, `Oui, si les personnes sont d'accord`, `Oui, avec autorisation de la mairie`],
    0,
    `La polygamie n'est pas legale en France.`
  ),
  q(
    116,
    'droits',
    `Est-ce obligatoire de declarer ses impots chaque annee en France ?`,
    [`Oui`, `Non`, `Oui, uniquement pour les employes`, `Non, sauf les annees electorales`],
    0,
    `La declaration des revenus fait partie des obligations fiscales.`
  ),
  q(
    117,
    'droits',
    `Est-il obligatoire de porter secours a une personne en danger ?`,
    [`Oui`, `Non`, `Oui, seulement pour les medecins`, `Non, sauf si l'on est en uniforme`],
    0,
    `La non-assistance a personne en danger est sanctionnee.`
  ),
  q(
    118,
    'droits',
    `Etre jure d'assises est :`,
    [`Un devoir civique`, `Un emploi reserve aux magistrats`, `Une simple activite benevole facultative`, `Une fonction religieuse`],
    0,
    `Le role de jure d'assises releve d'un devoir civique.`
  ),
  q(
    119,
    'droits',
    `La vente d'alcool en France est interdite aux personnes de moins de :`,
    [`18 ans`, `16 ans`, `15 ans`, `21 ans`],
    0,
    `La vente d'alcool est interdite aux mineurs de moins de 18 ans.`
  ),
  q(
    120,
    'droits',
    `Le non-respect du code de la route est :`,
    [`Sanctionne par la loi`, `Sans consequence`, `Autorise la nuit`, `Reserve aux tribunaux civils uniquement`],
    0,
    `Le code de la route est obligatoire et son non-respect est sanctionne.`
  ),
  q(
    121,
    'droits',
    `Lequel de ces crimes ou delits peut entrainer la privation des droits civils et politiques par un juge ?`,
    [`La fraude electorale`, `Le stationnement autorise`, `L'inscription a une bibliotheque`, `La participation a une association sportive`],
    0,
    `Un juge peut prononcer une privation de droits civils et politiques pour certaines infractions comme la fraude electorale.`
  ),
  q(
    122,
    'droits',
    `Pour obtenir une carte d'identite, il faut :`,
    [`Etre de nationalite francaise`, `Avoir plus de 21 ans`, `Etre proprietaire de son logement`, `Avoir vote a une election`],
    0,
    `La carte nationale d'identite est delivree aux citoyens francais.`
  ),
  q(
    123,
    'droits',
    `Pour quel motif peut-on limiter la liberte d'expression ?`,
    [`Pour proteger l'ordre public et les droits d'autrui`, `Pour interdire toute critique politique`, `Pour favoriser une religion`, `Pour empecher les reseaux sociaux d'exister`],
    0,
    `La liberte d'expression peut etre limitee pour proteger l'ordre public et les droits d'autrui.`
  ),
  q(
    124,
    'droits',
    `Que doit faire un citoyen s'il est appele a etre jure dans un proces d'assises ?`,
    [`Se presenter, sauf motif legitime`, `Refuser automatiquement`, `Choisir lui-meme un remplacant`, `Demander a voter a sa place`],
    0,
    `Lorsqu'il est designe jure, un citoyen doit en principe se presenter.`
  ),
  q(
    125,
    'droits',
    `Quel est l'age de la majorite civile en France ?`,
    [`18 ans`, `16 ans`, `17 ans`, `21 ans`],
    0,
    `La majorite civile est fixee a 18 ans.`
  ),
  q(
    126,
    'droits',
    `Quel est l'un des devoirs principaux d'un citoyen francais ?`,
    [`Respecter la loi`, `Choisir les juges`, `Diriger une mairie`, `Avoir une opinion politique unique`],
    0,
    `Le respect de la loi est un devoir civique essentiel.`
  ),
  q(
    127,
    'droits',
    `Quelle est l'infraction la plus grave ?`,
    [`Le crime`, `Le delit`, `La contravention`, `L'avertissement`],
    0,
    `En droit penal francais, le crime est l'infraction la plus grave.`
  ),
  q(
    128,
    'droits',
    `Qu'est-ce que la citoyennete numerique ?`,
    [`L'usage responsable de ses droits et devoirs en ligne`, `Le droit de tout publier sans limite`, `Une carte d'identite electronique obligatoire`, `Le vote uniquement par internet`],
    0,
    `La citoyennete numerique consiste a agir de facon responsable dans l'espace numerique.`
  ),
  q(
    129,
    'droits',
    `Qui peut etre appele a faire partie d'un jury d'assises en France ?`,
    [`Des citoyens francais tires au sort sur les listes electorales`, `Uniquement des magistrats`, `Les maires de grandes villes`, `Tous les fonctionnaires d'Etat`],
    0,
    `Les jures d'assises sont des citoyens francais tires au sort sur les listes electorales.`
  ),
  q(
    130,
    'droits',
    `Qu'est-ce que le devoir de memoire ?`,
    [`Se souvenir des drames du passe pour transmettre et prevenir leur repetition`, `Oublier les conflits anciens`, `Celebrer uniquement les victoires militaires`, `Refuser toute commemoration publique`],
    0,
    `Le devoir de memoire consiste a transmettre le souvenir d'evenements graves du passe.`
  ),
  q(
    131,
    'droits',
    `Une personne est privee de ses droits civils et politiques pendant 5 ans suite a une condamnation. Parmi ces propositions laquelle est correcte ? Pendant 5 ans,...`,
    [`Elle ne peut ni voter ni se presenter a une election`, `Elle conserve tous ses droits electoraux`, `Elle peut voter mais pas travailler`, `Elle perd automatiquement sa nationalite`],
    0,
    `La privation de droits civils et politiques empeche notamment de voter et d'etre candidat.`
  ),

  // 4. Histoire, geographie et culture
  q(
    132,
    'histoire',
    `Parmi ces textes, lequel a ete adopte sous Napoleon Ier ?`,
    [`Le Code civil`, `La loi de 1905`, `La Constitution de 1958`, `Le traite de Maastricht`],
    0,
    `Le Code civil a ete adopte sous Napoleon Ier.`
  ),
  q(
    133,
    'histoire',
    `Qui a ete president de la Ve Republique ?`,
    [`Charles de Gaulle`, `Louis XIV`, `Napoleon Ier`, `Victor Hugo`],
    0,
    `Charles de Gaulle a ete le premier President de la Ve Republique.`
  ),
  q(
    134,
    'histoire',
    `Que signifie la date du 14 juillet pour les Francais ?`,
    [`La fete nationale liee a la Revolution francaise`, `La fin de la Premiere Guerre mondiale`, `L'abolition de l'esclavage`, `Le traite de Rome`],
    0,
    `Le 14 juillet est la fete nationale francaise, liee a la Revolution.`
  ),
  q(
    135,
    'histoire',
    `Quel est l'objectif des lois scolaires de la IIIe Republique ?`,
    [`Rendre l'ecole gratuite, laique et obligatoire`, `Confier l'ecole aux communes religieuses`, `Supprimer l'ecole publique`, `Reserver l'ecole aux garcons`],
    0,
    `Les lois scolaires de la IIIe Republique ont rendu l'ecole gratuite, laique et obligatoire.`
  ),
  q(
    136,
    'histoire',
    `Pourquoi l'annee 1958 est-elle importante pour la France ?`,
    [`Parce qu'elle marque le debut de la Ve Republique`, `Parce que la France entre dans l'euro`, `Parce que la loi de 1905 est votee`, `Parce que la Revolution francaise commence`],
    0,
    `1958 correspond a l'adoption de la Constitution de la Ve Republique.`
  ),
  q(
    137,
    'histoire',
    `Simone Veil est une figure importante de l'histoire francaise. Elle a notamment :`,
    [`Porte la loi depenalisant l'IVG`, `Ecrit la Marseillaise`, `Aboli l'esclavage`, `Fonde la Ve Republique`],
    0,
    `Simone Veil a notamment porte la loi depenalisant l'IVG en 1975.`
  ),
  q(
    138,
    'europe',
    `Lequel de ces pays est un pays fondateur de l'Union Europeenne ?`,
    [`La France`, `La Croatie`, `La Pologne`, `La Bulgarie`],
    0,
    `La France fait partie des Etats fondateurs de la construction europeenne.`
  ),
  q(
    139,
    'geographie',
    `Dans quelle region est situee une partie des plages du debarquement ayant permis d'engager la liberation de la France ?`,
    [`En Normandie`, `En Bretagne`, `En Corse`, `En Alsace`],
    0,
    `Les plages du debarquement se trouvent en Normandie.`
  ),
  q(
    140,
    'histoire',
    `Dans quelle ville les rois de France etaient-ils couronnes ?`,
    [`A Reims`, `A Lyon`, `A Bordeaux`, `A Nantes`],
    0,
    `Les rois de France etaient traditionnellement couronnes a Reims.`
  ),
  q(
    141,
    'histoire',
    `Qui a rendu l'ecole gratuite, laique et obligatoire ?`,
    [`Jules Ferry`, `Jean Moulin`, `Victor Hugo`, `Charles de Gaulle`],
    0,
    `Jules Ferry a porte les grandes lois scolaires de la IIIe Republique.`
  ),
  q(
    142,
    'histoire',
    `Quel roi de France a ete guillotine pendant la Revolution francaise ?`,
    [`Louis XVI`, `Louis XIV`, `Henri IV`, `Francois Ier`],
    0,
    `Louis XVI a ete guillotine pendant la Revolution francaise.`
  ),
  q(
    143,
    'histoire',
    `En quelle annee a debute la Revolution francaise ?`,
    [`1789`, `1792`, `1804`, `1848`],
    0,
    `La Revolution francaise a commence en 1789.`
  ),
  q(
    144,
    'histoire',
    `En quelle annee Napoleon Ier est-il devenu empereur ?`,
    [`1804`, `1789`, `1815`, `1848`],
    0,
    `Napoleon Ier est devenu empereur en 1804.`
  ),
  q(
    145,
    'histoire',
    `Lequel de ces personnages a un lien avec la Republique francaise ?`,
    [`Marianne`, `Jeanne d'Arc comme reine`, `Louis XIV`, `Napoleon III comme empereur`],
    0,
    `Marianne est l'allegorie de la Republique francaise.`
  ),
  q(
    146,
    'histoire',
    `De quand date l'appel a la resistance du general de Gaulle ?`,
    [`Du 18 juin 1940`, `Du 8 mai 1945`, `Du 11 novembre 1918`, `Du 14 juillet 1789`],
    0,
    `L'appel du general de Gaulle date du 18 juin 1940.`
  ),
  q(
    147,
    'histoire',
    `Qu'est-ce que la Shoah ?`,
    [`L'extermination des Juifs d'Europe par les nazis`, `La Revolution russe`, `La guerre d'Algerie`, `L'abolition de l'esclavage`],
    0,
    `La Shoah designe l'extermination des Juifs par l'Allemagne nazie.`
  ),
  q(
    148,
    'culture',
    `Quelle oeuvre a ete ecrite par Victor Hugo ?`,
    [`Les Miserables`, `Madame Bovary`, `L'Etranger`, `Le Petit Prince`],
    0,
    `Victor Hugo a ecrit Les Miserables.`
  ),
  q(
    149,
    'histoire',
    `Quel pays a ete une colonie francaise ?`,
    [`L'Algerie`, `Le Portugal`, `La Norvege`, `La Suede`],
    0,
    `L'Algerie a ete une colonie francaise.`
  ),
  q(
    150,
    'histoire',
    `Depuis quand les Francais elisent-ils le president de la Republique au suffrage universel direct ?`,
    [`Depuis 1962`, `Depuis 1945`, `Depuis 1958`, `Depuis 1981`],
    0,
    `Le President est elu au suffrage universel direct depuis 1962.`
  ),
  q(
    151,
    'europe',
    `En quelle annee l'Union europeenne a-t-elle ete fondee ?`,
    [`1993`, `1992`, `2002`, `1951`],
    0,
    `L'Union europeenne entre en vigueur en 1993 avec le traite de Maastricht.`
  ),
  q(
    152,
    'histoire',
    `Quand a eu lieu la Seconde guerre mondiale ?`,
    [`De 1939 a 1945`, `De 1914 a 1918`, `De 1945 a 1958`, `De 1870 a 1871`],
    0,
    `La Seconde Guerre mondiale s'est deroulee de 1939 a 1945.`
  ),
  q(
    153,
    'histoire',
    `Quand a eu lieu la Premiere guerre mondiale ?`,
    [`De 1914 a 1918`, `De 1939 a 1945`, `De 1870 a 1871`, `De 1954 a 1962`],
    0,
    `La Premiere Guerre mondiale s'est deroulee de 1914 a 1918.`
  ),
  q(
    154,
    'histoire',
    `Sous quel president a ete abolie la peine de mort en France ?`,
    [`Francois Mitterrand`, `Charles de Gaulle`, `Georges Pompidou`, `Valery Giscard d'Estaing`],
    0,
    `La peine de mort a ete abolie en 1981 sous la presidence de Francois Mitterrand.`
  ),
  q(
    155,
    'histoire',
    `Que celebre-t-on le 8 mai ?`,
    [`La victoire de 1945 et la fin de la guerre en Europe`, `La fete nationale`, `L'armistice de 1918`, `La naissance de la Ve Republique`],
    0,
    `Le 8 mai commemore la victoire de 1945 en Europe.`
  ),
  q(
    156,
    'europe',
    `Quelle est la premiere etape de la construction europeenne en 1951 ?`,
    [`La CECA`, `L'euro`, `Le Brexit`, `L'espace Schengen`],
    0,
    `En 1951, la CECA constitue une premiere etape de la construction europeenne.`
  ),
  q(
    157,
    'histoire',
    `Qui etait une figure de la Resistance francaise pendant la Seconde Guerre mondiale ?`,
    [`Jean Moulin`, `Jules Ferry`, `Napoleon Ier`, `Claude Monet`],
    0,
    `Jean Moulin est une grande figure de la Resistance francaise.`
  ),
  q(
    158,
    'geographie',
    `Quelle mer se situe entre la France et l'Angleterre ?`,
    [`La Manche`, `La mer Baltique`, `La mer Noire`, `La mer Adriatique`],
    0,
    `La Manche separe la France et l'Angleterre.`
  ),
  q(
    159,
    'histoire',
    `Le 11 novembre est un jour ferie. A quoi correspond cette date ?`,
    [`A l'armistice de 1918`, `A la liberation de Paris`, `A la fete du Travail`, `A l'appel du 18 juin`],
    0,
    `Le 11 novembre commemore l'armistice de 1918.`
  ),
  q(
    160,
    'histoire',
    `Depuis quand l'esclavage a-t-il ete aboli en France ?`,
    [`Depuis 1848`, `Depuis 1789`, `Depuis 1905`, `Depuis 1945`],
    0,
    `L'esclavage a ete aboli en France en 1848.`
  ),
  q(
    161,
    'histoire',
    `Qui a aboli l'esclavage en France ?`,
    [`Victor Schoelcher`, `Jules Ferry`, `Jean Jaures`, `Albert Camus`],
    0,
    `Victor Schoelcher est une grande figure de l'abolition de l'esclavage en 1848.`
  ),
  q(
    162,
    'histoire',
    `Depuis quelle annee l'ecole publique est-elle gratuite ?`,
    [`1881`, `1789`, `1905`, `1958`],
    0,
    `L'ecole publique est gratuite depuis 1881.`
  ),
  q(
    163,
    'geographie',
    `Quelle chaine de montagnes est situee entre la France et l'Espagne ?`,
    [`Les Pyrenees`, `Les Alpes`, `Le Jura`, `Les Vosges`],
    0,
    `Les Pyrenees se trouvent entre la France et l'Espagne.`
  ),
  q(
    164,
    'histoire',
    `En 1944, qu'est-ce qui a change pour les femmes ?`,
    [`Elles ont obtenu le droit de vote`, `Elles ont perdu l'acces a l'ecole`, `Elles ont cesse de travailler`, `Elles ont obtenu la majorite a 16 ans`],
    0,
    `Les femmes ont obtenu le droit de vote en 1944.`
  ),
  q(
    165,
    'histoire',
    `Quelle organisation a ete creee en 1945 apres la Seconde Guerre mondiale ?`,
    [`L'ONU`, `L'Union europeenne`, `La CECA`, `Le Conseil constitutionnel`],
    0,
    `L'Organisation des Nations unies a ete creee en 1945.`
  ),
  q(
    166,
    'europe',
    `En quelle annee l'euro est-il devenu la monnaie officielle de la France ?`,
    [`2002`, `1992`, `1999`, `2005`],
    0,
    `L'euro est devenu la monnaie en circulation en France en 2002.`
  ),
  q(
    167,
    'histoire',
    `Lors de la seconde guerre mondiale, a quelle date la ville de Paris a-t-elle ete liberee ?`,
    [`Le 25 aout 1944`, `Le 18 juin 1940`, `Le 8 mai 1945`, `Le 11 novembre 1918`],
    0,
    `Paris a ete liberee le 25 aout 1944.`
  ),
  q(
    168,
    'histoire',
    `Quel etait le principal port francais implique dans la traite negriere au XVIIIe siecle ?`,
    [`Nantes`, `Lille`, `Grenoble`, `Strasbourg`],
    0,
    `Nantes a ete le principal port francais implique dans la traite negriere.`
  ),
  q(
    169,
    'histoire',
    `Quel celebre philosophe des Lumieres a denonce l'esclavage ?`,
    [`Montesquieu`, `Richelieu`, `Pasteur`, `Rodin`],
    0,
    `Montesquieu fait partie des philosophes des Lumieres ayant critique l'esclavage.`
  ),
  q(
    170,
    'culture',
    `Quel peintre est francais ?`,
    [`Claude Monet`, `Pablo Picasso`, `Salvador Dali`, `Vincent van Gogh`],
    0,
    `Claude Monet est un peintre francais.`
  ),
  q(
    171,
    'culture',
    `Quel plat est une specialite de la cuisine francaise ?`,
    [`Le boeuf bourguignon`, `La paella`, `Les sushis`, `Le couscous japonais`],
    0,
    `Le boeuf bourguignon est une specialite de la cuisine francaise.`
  ),
  q(
    172,
    'culture',
    `Qui etait Marie Curie ?`,
    [`Une scientifique`, `Une chanteuse`, `Une reine de France`, `Une navigatrice`],
    0,
    `Marie Curie etait une scientifique de premier plan.`
  ),
  q(
    173,
    'culture',
    `Qui a peint "La liberte guidant le peuple" ?`,
    [`Eugene Delacroix`, `Claude Monet`, `Auguste Renoir`, `Paul Cezanne`],
    0,
    `La Liberte guidant le peuple est un tableau d'Eugene Delacroix.`
  ),
  q(
    174,
    'culture',
    `Dans quel grand musee parisien est exposee la Joconde ?`,
    [`Au Louvre`, `Au Musee d'Orsay`, `Au Centre Pompidou`, `Au Quai Branly`],
    0,
    `La Joconde est exposee au musee du Louvre.`
  ),
  q(
    175,
    'histoire',
    `Quel chateau celebre se trouve pres de Paris et symbolise le pouvoir royal de Louis XIV ?`,
    [`Le chateau de Versailles`, `Le chateau d'If`, `Le chateau de Chambord`, `Le palais des Papes`],
    0,
    `Le chateau de Versailles symbolise le pouvoir royal de Louis XIV.`
  ),
  q(
    176,
    'culture',
    `Ou peut-on voir des peintures prehistoriques en France ?`,
    [`A Lascaux`, `A Versailles`, `Au Louvre`, `A Strasbourg`],
    0,
    `Lascaux est celebre pour ses peintures prehistoriques.`
  ),
  q(
    177,
    'culture',
    `Quel peintre celebre a peint les Nympheas ?`,
    [`Claude Monet`, `Auguste Rodin`, `Moliere`, `Delacroix`],
    0,
    `Les Nympheas sont une oeuvre majeure de Claude Monet.`
  ),
  q(
    178,
    'culture',
    `Pendant quelles journees peut-on visiter gratuitement des lieux culturels en France ?`,
    [`Pendant les Journees europeennes du patrimoine`, `Pendant les elections municipales`, `Pendant la rentree scolaire`, `Pendant les conseils de classe`],
    0,
    `Les Journees europeennes du patrimoine ouvrent gratuitement de nombreux lieux au public.`
  ),
  q(
    179,
    'histoire',
    `Que symbolise le 1er mai ?`,
    [`La fete du Travail`, `La fete nationale`, `La journee de l'Europe`, `La liberation de Paris`],
    0,
    `Le 1er mai correspond a la fete du Travail.`
  ),
  q(
    180,
    'histoire',
    `Qui etait Monsieur Rouget de Lisle ?`,
    [`L'auteur de la Marseillaise`, `Le createur de l'euro`, `Un roi de France`, `Un astronaute`],
    0,
    `Rouget de Lisle est l'auteur de la Marseillaise.`
  ),
  q(
    181,
    'histoire',
    `A quelle occasion a ete construite la Tour Eiffel ?`,
    [`Pour l'Exposition universelle de 1889`, `Pour la liberation de Paris`, `Pour la Coupe du monde 1998`, `Pour la loi de 1905`],
    0,
    `La Tour Eiffel a ete construite pour l'Exposition universelle de 1889.`
  ),
  q(
    182,
    'geographie',
    `Quelle chaine de montagnes est situee entre la France et l'Italie ?`,
    [`Les Alpes`, `Les Pyrenees`, `Le Massif central`, `Les Ardennes`],
    0,
    `Les Alpes se situent entre la France et l'Italie.`
  ),
  q(
    183,
    'culture',
    `Qui etait Moliere ?`,
    [`Un dramaturge`, `Un peintre`, `Un mathematicien`, `Un navigateur`],
    0,
    `Moliere etait un dramaturge majeur de la litterature francaise.`
  ),
  q(
    184,
    'culture',
    `Qui etait Charles Baudelaire ?`,
    [`Un poete`, `Un architecte`, `Un marechal`, `Un empereur`],
    0,
    `Charles Baudelaire etait un poete francais.`
  ),
  q(
    185,
    'culture',
    `Qui etait George Sand ?`,
    [`Une ecrivaine`, `Une aviatrice`, `Une sculptrice`, `Une reine`],
    0,
    `George Sand etait une ecrivaine francaise.`
  ),
  q(
    186,
    'culture',
    `Qui etait Simone de Beauvoir ?`,
    [`Une philosophe et ecrivaine`, `Une chanteuse`, `Une peintre impressionniste`, `Une reine medievale`],
    0,
    `Simone de Beauvoir etait une philosophe et ecrivaine francaise.`
  ),
  q(
    187,
    'culture',
    `Qui etait Albert Camus ?`,
    [`Un ecrivain et philosophe`, `Un architecte`, `Un ministre de la Ve Republique`, `Un compositeur d'opera`],
    0,
    `Albert Camus etait un ecrivain et philosophe.`
  ),
  q(
    188,
    'culture',
    `Qui etait Marguerite Yourcenar ?`,
    [`Une ecrivaine`, `Une scientifique`, `Une navigatrice`, `Une imperatrice`],
    0,
    `Marguerite Yourcenar etait une ecrivaine francaise.`
  ),
  q(
    189,
    'culture',
    `Qui etait Paul Cezanne ?`,
    [`Un peintre`, `Un sculpteur`, `Un compositeur`, `Un sportif`],
    0,
    `Paul Cezanne etait un peintre.`
  ),
  q(
    190,
    'culture',
    `Qui etait Auguste Rodin ?`,
    [`Un sculpteur`, `Un romancier`, `Un president`, `Un astronome`],
    0,
    `Auguste Rodin etait un sculpteur francais.`
  ),
  q(
    191,
    'culture',
    `Qui etait un celebre compositeur francais ?`,
    [`Claude Debussy`, `William Shakespeare`, `Ludwig van Beethoven`, `Miguel de Cervantes`],
    0,
    `Claude Debussy est un celebre compositeur francais.`
  ),
  q(
    192,
    'culture',
    `Qui etait Auguste Renoir ?`,
    [`Un peintre`, `Un philosophe`, `Un homme politique`, `Un navigateur`],
    0,
    `Auguste Renoir etait un peintre francais.`
  ),
  q(
    193,
    'culture',
    `Quel musee est situe a Paris ?`,
    [`Le Musee d'Orsay`, `Le Prado`, `Le Rijksmuseum`, `La National Gallery`],
    0,
    `Le Musee d'Orsay se situe a Paris.`
  ),
  q(
    194,
    'geographie',
    `Quel monument historique se trouve sur une ile en Normandie ?`,
    [`Le Mont-Saint-Michel`, `La cite de Carcassonne`, `Le pont du Gard`, `Le chateau d'If`],
    0,
    `Le Mont-Saint-Michel se trouve sur un ilot en Normandie.`
  ),
  q(
    195,
    'geographie',
    `Quelle ville francaise fait partie des 10 plus grandes metropoles du pays ?`,
    [`Lyon`, `Amiens`, `Tours`, `Limoges`],
    0,
    `Lyon fait partie des principales metropoles francaises.`
  ),
  q(
    196,
    'geographie',
    `Quelle ile fait partie des Antilles francaises ?`,
    [`La Martinique`, `La Corse`, `La Reunion`, `Mayotte`],
    0,
    `La Martinique fait partie des Antilles francaises.`
  ),
  q(
    197,
    'geographie',
    `Quelle ile est francaise ?`,
    [`La Corse`, `La Sicile`, `La Sardaigne`, `Majorque`],
    0,
    `La Corse est une ile francaise.`
  ),
  q(
    198,
    'geographie',
    `Quelle est la plus haute montagne de France ?`,
    [`Le Mont Blanc`, `Le puy de Dome`, `Le Canigou`, `Le Ventoux`],
    0,
    `Le Mont Blanc est la plus haute montagne de France.`
  ),
  q(
    199,
    'geographie',
    `Quelle ile francaise est situee dans l'ocean indien ?`,
    [`La Reunion`, `La Corse`, `Belle-Ile`, `Ouessant`],
    0,
    `La Reunion est une ile francaise situee dans l'ocean Indien.`
  ),
  q(
    200,
    'geographie',
    `Quel departement francais a une frontiere avec le Bresil ?`,
    [`La Guyane`, `La Martinique`, `La Moselle`, `Le Bas-Rhin`],
    0,
    `La Guyane francaise a une frontiere avec le Bresil.`
  ),
  q(
    201,
    'geographie',
    `De quelle ville francaise decolle la fusee Ariane ?`,
    [`Kourou`, `Toulouse`, `Marseille`, `Bordeaux`],
    0,
    `Les fusees Ariane decollent depuis Kourou, en Guyane.`
  ),
  q(
    202,
    'geographie',
    `Quelle mer ou ocean borde la France metropolitaine ?`,
    [`L'ocean Atlantique`, `L'ocean Pacifique`, `La mer Caspienne`, `La mer Rouge`],
    0,
    `La France metropolitaine est bordee notamment par l'ocean Atlantique.`
  ),
  q(
    203,
    'geographie',
    `Quelle ile est un departement d'outre-mer francais ?`,
    [`La Guadeloupe`, `La Sardaigne`, `La Sicile`, `Chypre`],
    0,
    `La Guadeloupe est un departement et region d'outre-mer.`
  ),
  q(
    204,
    'geographie',
    `Qu'est-ce que la France d'outre-mer ?`,
    [`L'ensemble des territoires francais situes hors de l'Europe`, `Les seules villes portuaires`, `La France rurale`, `Les anciennes provinces royales`],
    0,
    `La France d'outre-mer rassemble les territoires francais situes hors de l'Europe.`
  ),
  q(
    205,
    'geographie',
    `Quelle est la population approximative de la France en 2025 ?`,
    [`Environ 68,6 millions d'habitants`, `Environ 45 millions d'habitants`, `Environ 82 millions d'habitants`, `Environ 25 millions d'habitants`],
    0,
    `La population de la France se situe autour de 68,6 millions d'habitants en 2025.`
  ),
  q(
    206,
    'geographie',
    `Quel est le principal port maritime de France ?`,
    [`Marseille`, `Dijon`, `Clermont-Ferrand`, `Nancy`],
    0,
    `Le principal port maritime francais est celui de Marseille.`
  ),
  q(
    207,
    'geographie',
    `Combien y a-t-il de regions en France metropolitaine ?`,
    [`13`, `12`, `18`, `22`],
    0,
    `La France metropolitaine compte 13 regions.`
  ),
  q(
    208,
    'geographie',
    `Quelle ile francaise se trouve au sud-est du continent africain ?`,
    [`La Reunion`, `La Corse`, `Noirmoutier`, `Porquerolles`],
    0,
    `La Reunion se situe au sud-est du continent africain, dans l'ocean Indien.`
  ),
  q(
    209,
    'geographie',
    `Quel est le chef-lieu de la region Auvergne-Rhone-Alpes ?`,
    [`Lyon`, `Grenoble`, `Saint-Etienne`, `Annecy`],
    0,
    `Le chef-lieu de la region Auvergne-Rhone-Alpes est Lyon.`
  ),
  q(
    210,
    'geographie',
    `Quel est le chef-lieu de la region Bretagne ?`,
    [`Rennes`, `Brest`, `Quimper`, `Lorient`],
    0,
    `Rennes est le chef-lieu de la Bretagne.`
  ),
  q(
    211,
    'geographie',
    `Quel est le chef-lieu de la region Provence-Alpes-Cote d'Azur ?`,
    [`Marseille`, `Nice`, `Toulon`, `Avignon`],
    0,
    `Marseille est le chef-lieu de la region Provence-Alpes-Cote d'Azur.`
  ),
  q(
    212,
    'geographie',
    `Quel est le 101eme departement francais depuis 2011 ?`,
    [`Mayotte`, `La Reunion`, `La Martinique`, `La Guadeloupe`],
    0,
    `Mayotte est devenue le 101e departement francais en 2011.`
  ),
  q(
    213,
    'geographie',
    `Quelle region francaise est reputee pour ses stations de ski ?`,
    [`Auvergne-Rhone-Alpes`, `Normandie`, `Bretagne`, `Centre-Val de Loire`],
    0,
    `La region Auvergne-Rhone-Alpes est particulierement connue pour ses stations de ski.`
  ),
  q(
    214,
    'geographie',
    `Quel fleuve traverse Paris ?`,
    [`La Seine`, `La Loire`, `Le Rhone`, `La Garonne`],
    0,
    `La Seine traverse Paris.`
  ),

  // 5. Vivre dans la societe francaise
  q(
    215,
    'societe',
    `Ou faut-il declarer la naissance d'un enfant ?`,
    [`A la mairie du lieu de naissance`, `A la banque`, `Au commissariat`, `A la CAF`],
    0,
    `La naissance doit etre declaree a l'etat civil de la mairie du lieu de naissance.`
  ),
  q(
    216,
    'societe',
    `Quelle action peut realiser le locataire d'un logement sans l'autorisation du proprietaire ?`,
    [`Repeindre les murs`, `Abattre un mur porteur`, `Transformer le garage en chambre`, `Vendre le logement`],
    0,
    `Le locataire peut faire certains amenagements simples comme repeindre les murs, sans accord prealable.`
  ),
  q(
    217,
    'societe',
    `Quel mariage est reconnu legalement ?`,
    [`Le mariage civil celebre en mairie`, `Le mariage religieux seul`, `Le mariage coutumier sans mairie`, `Le mariage conclu uniquement en ligne`],
    0,
    `En France, seul le mariage civil celebre en mairie a une valeur legale.`
  ),
  q(
    218,
    'societe',
    `Le stationnement sur une place reservee aux personnes handicapees :`,
    [`Est interdit et sanctionne`, `Est autorise le dimanche`, `Est libre pour les riverains`, `Depend de la religion du conducteur`],
    0,
    `Le stationnement sur une place reservee sans autorisation est interdit.`
  ),
  q(
    219,
    'societe',
    `Si une machine a laver est cassee, il est possible de :`,
    [`Faire intervenir un reparateur`, `La jeter sur la voie publique`, `L'abandonner dans les parties communes`, `Attendre automatiquement l'intervention de la mairie`],
    0,
    `Un appareil menager casse peut etre repare par un professionnel.`
  ),
  q(
    220,
    'societe',
    `Dans quel cas faut-il declarer son enfant au service d'etat civil ?`,
    [`A chaque naissance`, `Seulement si l'enfant nait a l'etranger`, `Seulement si les parents sont maries`, `Uniquement apres un mois`],
    0,
    `Chaque naissance doit etre declaree au service d'etat civil.`
  ),
  q(
    221,
    'societe',
    `Quand faut-il declarer son enfant au service d'etat civil ?`,
    [`Dans les 5 jours suivant la naissance`, `Dans le mois suivant la naissance`, `Avant la naissance`, `A la majorite de l'enfant`],
    0,
    `La declaration de naissance doit etre faite dans les 5 jours.`
  ),
  q(
    222,
    'societe',
    `Quel numero d'urgence permet d'appeler la police ?`,
    [`17`, `15`, `18`, `1125`],
    0,
    `Le 17 permet d'appeler la police ou la gendarmerie.`
  ),
  q(
    223,
    'societe',
    `Quel numero d'urgence permet d'appeler le SAMU ?`,
    [`15`, `17`, `18`, `114`],
    0,
    `Le 15 permet d'appeler le SAMU.`
  ),
  q(
    224,
    'societe',
    `Aupres de quelle institution les parents peuvent inscrire leurs enfants a l'ecole publique ?`,
    [`La mairie`, `La banque`, `Le commissariat`, `Le Conseil constitutionnel`],
    0,
    `L'inscription a l'ecole publique commence en mairie.`
  ),
  q(
    225,
    'societe',
    `En cas de divorce, qui exerce l'autorite parentale ?`,
    [`Les deux parents en principe`, `Le pere seulement`, `La mere seulement`, `Le maire`],
    0,
    `En principe, le divorce ne retire pas l'autorite parentale aux parents.`
  ),
  q(
    226,
    'societe',
    `Quelle aide permet aux personnes qui ont des difficultes financieres d'avoir un avocat ?`,
    [`L'aide juridictionnelle`, `Le SMIC`, `La mutuelle sante`, `Le RSA jeune`],
    0,
    `L'aide juridictionnelle permet la prise en charge de tout ou partie des frais d'avocat.`
  ),
  q(
    227,
    'societe',
    `Qui peut demander le divorce de personnes mariees ?`,
    [`L'un des epoux ou les deux`, `Le maire seul`, `Un voisin`, `L'employeur`],
    0,
    `Le divorce est demande par l'un des epoux ou par les deux selon la procedure choisie.`
  ),
  q(
    228,
    'societe',
    `Aupres de quel organisme faut-il demander le remboursement des frais de sante ?`,
    [`L'Assurance maladie`, `Le tribunal judiciaire`, `La prefecture`, `Le Senat`],
    0,
    `Les remboursements de base sont assures par l'Assurance maladie.`
  ),
  q(
    229,
    'societe',
    `La contraception :`,
    [`Est un droit et un choix personnel`, `Est interdite en France`, `Est reservee aux hommes`, `Est decidee par l'employeur`],
    0,
    `La contraception releve d'un choix personnel et est accessible en France.`
  ),
  q(
    230,
    'societe',
    `Qu'est-ce que le principe de confidentialite dans le domaine de la sante ?`,
    [`Le secret medical`, `L'affichage public des dossiers`, `Le vote obligatoire des medecins`, `Le transfert libre des donnees a l'employeur`],
    0,
    `Les informations medicales sont protegees par le secret medical.`
  ),
  q(
    231,
    'societe',
    `A quoi sert la carte Vitale ?`,
    [`A faciliter la prise en charge et le remboursement des soins`, `A voter aux elections`, `A ouvrir un compte bancaire`, `A payer ses impots`],
    0,
    `La carte Vitale sert a l'Assurance maladie pour les soins et remboursements.`
  ),
  q(
    232,
    'societe',
    `A quoi sert une mutuelle sante ?`,
    [`A completer les remboursements de l'Assurance maladie`, `A remplacer la carte d'identite`, `A payer les impots locaux`, `A inscrire un enfant a l'ecole`],
    0,
    `Une mutuelle complete les remboursements de l'Assurance maladie.`
  ),
  q(
    233,
    'societe',
    `Qu'est-ce que le tiers payant ?`,
    [`Le fait de ne pas avancer la part prise en charge`, `Un impot local`, `Une sanction disciplinaire`, `Une allocation de logement`],
    0,
    `Avec le tiers payant, le patient n'avance pas tout ou partie des frais couverts.`
  ),
  q(
    234,
    'societe',
    `L'inscription a l'Assurance maladie est :`,
    [`Necessaire pour beneficier de la prise en charge des soins`, `Reservee aux retraites`, `Facultative pour tous`, `Interdite aux salaries`],
    0,
    `L'inscription a l'Assurance maladie permet d'ouvrir ses droits a la sante.`
  ),
  q(
    235,
    'societe',
    `L'avortement est-il possible en France ?`,
    [`Oui, dans le cadre prevu par la loi`, `Non, jamais`, `Oui, seulement avec l'accord du maire`, `Non, sauf a l'etranger`],
    0,
    `L'IVG est possible en France dans les conditions prevues par la loi.`
  ),
  q(
    236,
    'societe',
    `Travailler sans etre declare est :`,
    [`Illegal`, `Toujours autorise`, `Une formalite sans importance`, `Reserve aux etudiants`],
    0,
    `Le travail non declare est illegal.`
  ),
  q(
    237,
    'societe',
    `Qu'est-ce que le SMIC ?`,
    [`Le salaire minimum legal`, `Une allocation de logement`, `Un impot sur le revenu`, `Une prime de retraite`],
    0,
    `Le SMIC est le salaire minimum interprofessionnel de croissance.`
  ),
  q(
    238,
    'societe',
    `Quelle est la premiere demarche a realiser pour chercher un emploi ?`,
    [`Preparer un CV`, `Demander une carte d'electeur`, `Ouvrir un commerce`, `S'inscrire au cadastre`],
    0,
    `La recherche d'emploi commence notamment par la preparation d'un CV.`
  ),
  q(
    239,
    'societe',
    `Quelle est la duree legale du temps de travail par semaine ?`,
    [`35 heures`, `32 heures`, `39 heures`, `40 heures`],
    0,
    `La duree legale hebdomadaire du travail est de 35 heures.`
  ),
  q(
    240,
    'societe',
    `Qui peut demander un conge parental d'education ?`,
    [`Le pere ou la mere qui remplit les conditions`, `Le maire`, `Le voisin`, `Le professeur des ecoles`],
    0,
    `Le conge parental d'education peut etre demande par le pere ou la mere salariee selon les conditions legales.`
  ),
  q(
    241,
    'societe',
    `Une personne etrangere, en situation reguliere, peut creer son entreprise :`,
    [`Oui, si elle remplit les conditions legales`, `Non, jamais`, `Oui, seulement si elle est deja elue`, `Non, sauf a Paris`],
    0,
    `Une personne etrangere en situation reguliere peut creer une entreprise si elle remplit les conditions prevues.`
  ),
  q(
    242,
    'societe',
    `Une femme peut-elle creer son entreprise ?`,
    [`Oui`, `Non`, `Oui, seulement si elle est mariee`, `Non, sauf apres 40 ans`],
    0,
    `Une femme peut creer son entreprise en France.`
  ),
  q(
    243,
    'societe',
    `Quels sont les textes qui definissent les regles au travail ?`,
    [`Le Code du travail, le contrat de travail et les accords applicables`, `Le code de la route et le code civil uniquement`, `Les seules decisions du maire`, `Les seules regles religieuses`],
    0,
    `Les regles du travail viennent notamment du Code du travail, du contrat et des accords applicables.`
  ),
  q(
    244,
    'societe',
    `Quelles sont les affaires traitees par le conseil de prud'hommes ?`,
    [`Les conflits individuels entre salarie et employeur`, `Les divorces`, `Les elections municipales`, `Les litiges entre Etats`],
    0,
    `Le conseil de prud'hommes regle les conflits individuels du travail.`
  ),
  q(
    245,
    'societe',
    `Qui a le droit de se syndiquer ?`,
    [`Tous les salaries`, `Seulement les fonctionnaires`, `Seulement les cadres`, `Seulement les elus`],
    0,
    `La liberte syndicale beneficie aux salaries.`
  ),
  q(
    246,
    'societe',
    `Est-il possible de licencier une femme enceinte ou en conge maternite, en raison de sa grossesse ?`,
    [`Non`, `Oui`, `Oui, avec l'accord du maire`, `Oui, si l'entreprise est privee`],
    0,
    `Il est interdit de licencier une salariee en raison de sa grossesse.`
  ),
  q(
    247,
    'societe',
    `L'instruction des enfants est obligatoire de :`,
    [`3 ans a 16 ans`, `6 ans a 18 ans`, `2 ans a 14 ans`, `5 ans a 17 ans`],
    0,
    `L'instruction est obligatoire pour chaque enfant de 3 ans a 16 ans.`
  ),
  q(
    248,
    'societe',
    `Des parents ne respectent pas l'obligation d'instruction pour leurs enfants. Quelle sanction maximale risquent-ils ?`,
    [`6 mois d'emprisonnement et 7 500 euros d'amende`, `Un simple avertissement sans sanction`, `La perte automatique du logement`, `Une interdiction definitive de travailler`],
    0,
    `Le non-respect de l'obligation d'instruction peut etre sanctionne penalement.`
  ),
  q(
    249,
    'societe',
    `Quelle est la definition de l'autorite parentale ?`,
    [`Un ensemble de droits et de devoirs exerces dans l'interet de l'enfant`, `Le pouvoir exclusif du pere`, `Un droit reserve au juge`, `Une sanction scolaire`],
    0,
    `L'autorite parentale est un ensemble de droits et de devoirs visant l'interet de l'enfant.`
  ),
  q(
    250,
    'societe',
    `Quel motif d'absence est accepte par l'ecole ?`,
    [`La maladie de l'enfant`, `Une simple envie de rester chez soi`, `Un achat en magasin`, `Un voyage sans information`],
    0,
    `La maladie fait partie des motifs legitimes d'absence scolaire.`
  ),
  q(
    251,
    'societe',
    `Jusqu'a quel age l'ecole est-elle obligatoire ?`,
    [`Jusqu'a 16 ans`, `Jusqu'a 14 ans`, `Jusqu'a 18 ans`, `Jusqu'a 21 ans`],
    0,
    `L'instruction est obligatoire jusqu'a 16 ans.`
  ),
  q(
    252,
    'societe',
    `A quel age commence l'instruction obligatoire des enfants ?`,
    [`A 3 ans`, `A 2 ans`, `A 5 ans`, `A 6 ans`],
    0,
    `L'instruction obligatoire commence a 3 ans.`
  ),
  q(
    253,
    'societe',
    `Comment s'appellent les etablissements scolaires que les eleves integrent apres l'ecole elementaire ?`,
    [`Les colleges`, `Les lycees`, `Les universites`, `Les creches`],
    0,
    `Apres l'ecole elementaire, les eleves entrent au college.`
  ),
  q(
    254,
    'societe',
    `En tant que parent d'eleve, il est possible de :`,
    [`Se presenter aux elections des representants de parents d'eleves`, `Noter les enseignants`, `Annuler les programmes scolaires`, `Choisir seul les examens nationaux`],
    0,
    `Les parents peuvent se presenter aux elections de leurs representants.`
  ),
  q(
    255,
    'societe',
    `Quelle instruction est prevue pour les enfants qui ne parlent pas francais ?`,
    [`Un enseignement adapte du francais`, `Aucune scolarisation`, `Une exclusion temporaire`, `Une scolarisation reservee au prive`],
    0,
    `Les enfants allophones beneficient d'un accompagnement adapte pour apprendre le francais.`
  ),
  q(
    256,
    'societe',
    `S'agissant de l'accueil des enfants en situation de handicap a l'ecole, laquelle des propositions est vraie ?`,
    [`Ils ont droit a une scolarisation avec les adaptations necessaires`, `Ils ne peuvent etre scolarises qu'en etablissement specialise`, `Ils ne peuvent aller a l'ecole publique`, `Leur admission depend du vote de la classe`],
    0,
    `L'ecole doit permettre la scolarisation des enfants en situation de handicap avec les adaptations utiles.`
  ),
  q(
    257,
    'societe',
    `Depuis le 1er juillet 2021, quelle est la duree du conge paternite ?`,
    [`25 jours`, `11 jours`, `14 jours`, `28 jours`],
    0,
    `Depuis le 1er juillet 2021, le conge de paternite et d'accueil de l'enfant est de 25 jours dans le cas general.`
  ),
  q(
    258,
    'societe',
    `Est-ce possible de punir physiquement ses enfants ?`,
    [`Non`, `Oui`, `Oui, si cela ne laisse pas de trace`, `Oui, jusqu'a 10 ans`],
    0,
    `Les violences educatives ordinaires ne sont pas admises.`
  )
]

export const officialQuizQuestionCount = officialQuizQuestions.length
