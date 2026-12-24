import type { ArticleEncyclopedie } from '../types';
import { sources } from './sources';

export const articles: ArticleEncyclopedie[] = [
  {
    id: 'histoire-couvre-chefs',
    slug: 'histoire-des-couvre-chefs',
    titre: 'Histoire des couvre-chefs en France',
    resume: 'Comment les matières, les techniques et les codes sociaux transforment les formes du Moyen Âge à aujourd’hui.',
    paragraphs: [
      'Du capuchon médiéval aux uniformes et aux coiffes régionales, les couvre-chefs racontent des histoires de protection, de statut, de foi et d’appartenance. Cette introduction ne propose pas une chronologie exhaustive : elle donne des repères pour lire les notices du catalogue.',
      'Une forme ne suffit jamais à établir une date. Il faut croiser une image, une notice de musée, une mention d’archive et, lorsque c’est possible, une analyse des matériaux. Les termes peuvent aussi changer de sens d’un territoire à l’autre.',
      'Les fiches de ce prototype distinguent les informations générales des points qui restent à vérifier. Elles invitent à consulter les collections plutôt qu’à présenter une reconstitution comme une preuve.'
    ],
    coiffeIds: ['chaperon', 'coiffe-medievale', 'bonnet-nuit', 'kepi', 'bonnet-nuit-chatellerault', 'kepi-modele-1867', 'chaperon-saumur', 'chaperon-dijon'],
    glossaireIds: ['coiffe', 'chaperon', 'kepi'],
    sources: [sources.cluny, sources.gallica, sources.arme]
  },
  {
    id: 'materiaux-et-techniques',
    slug: 'materiaux-outils-techniques',
    titre: 'Matériaux, outils et gestes',
    resume: 'Lin, feutre, dentelle, coupe et façonnage : comprendre les savoir-faire derrière les formes.',
    paragraphs: [
      'Une coiffe est aussi un objet fabriqué. Le choix d’un tissu, la préparation des fibres, la coupe des panneaux et les finitions à la main influent sur sa forme, son entretien et sa durée de vie.',
      'Le feutrage transforme des fibres en une matière compactée ; le façonnage lui donne ensuite une silhouette. La dentelle et la broderie ajoutent des valeurs esthétiques et parfois symboliques. Ces techniques ne sont pas exclusives d’une région ou d’une période.',
      'Les outils — ciseaux, aiguilles, patrons, formes de modelage ou machines à coudre — doivent être rattachés à une pratique précise. Une liste générique ne remplace pas l’inventaire d’un atelier.'
    ],
    coiffeIds: ['chaperon', 'coiffe-medievale', 'bonnet-nuit', 'bigoudene', 'coiffe-bretonne', 'coiffe-alsacienne', 'beret', 'toque', 'giz-fouen', 'bonnet-bec-ried', 'bonnet-bord-droit', 'beret-conscrit', 'kepi-modele-1867', 'toque-jean-paul-cartal', 'bonnet-nuit-chatellerault', 'bonnet-bec-andolsheim', 'bonnet-bec-pfaffenhoffen', 'coiffe-poitevine', 'cayon-saint-pierre-de-maille', 'cayon-buxeuil', 'cayon-vienne-saint-pierre-saint-savin', 'coiffe-normande', 'coiffe-type-normande', 'coiffe-mousseline-tulle', 'bonnet-rond-eure', 'coiffe-macon', 'coiffe-macon-type-a', 'coiffe-macon-type-b', 'coiffe-macon-type-c', 'coiffe-ain', 'coiffe-pont-de-vaux-satin', 'coiffe-pont-de-vaux-mariee', 'coiffe-ain-ruche', 'coiffe-vendeenne', 'coiffe-lucon', 'coiffe-fontenay-le-comte', 'coiffe-claque-chataigneraie', 'coiffe-limousine', 'coiffe-barbichet-brive', 'coiffe-brive-grand-devant', 'element-barbichet-limoges'],
    glossaireIds: ['coiffe', 'lin', 'feutre', 'dentelle', 'coupe', 'faconnage', 'beret', 'cayon', 'coiffe-normande', 'coiffe-macon', 'coiffe-ain', 'coiffe-vendeenne', 'coiffe-limousine'],
    sources: [sources.bretagne, sources.patrimoine, sources.quaiBranly]
  },
  {
    id: 'traditions-bretonnes',
    slug: 'traditions-coiffes-bretonnes',
    titre: 'Traditions des coiffes bretonnes',
    resume: 'Diversité des formes, des dentelles et des usages dans les sociétés bretonnes.',
    paragraphs: [
      'En Bretagne, la coiffe ne désigne pas un modèle unique. Les formes changent selon les localités, les occasions et les générations. La bigoudène est une entrée parmi d’autres dans cette diversité.',
      'Le port de fête, le travail quotidien et les rituels ne doivent pas être confondus. Les collections et les enquêtes de terrain permettent de documenter ces différences, plutôt que de figer une image idéalisée du costume.',
      'Les notices de ce catalogue sont des points de départ. Pour une publication patrimoniale, chaque variante devrait être reliée à une notice locale datée et créditée.'
    ],
    coiffeIds: ['bigoudene', 'coiffe-bretonne', 'giz-fouen', 'kapenn-cap-sizun', 'chikolodenn-leon', 'coiffe-ploeuc-sur-lie'],
    glossaireIds: ['bigoudene', 'coiffe', 'dentelle'],
    sources: [sources.bretagne, sources.patrimoine]
  },
  {
    id: 'alsace-traditions',
    slug: 'coiffes-traditions-alsaciennes',
    titre: 'Coiffes et traditions alsaciennes',
    resume: 'Les coiffes alsaciennes comme entrées dans l’histoire des costumes et des transmissions locales.',
    paragraphs: [
      'Les coiffes alsaciennes s’inscrivent dans des ensembles vestimentaires régionaux. Leur lecture demande d’observer les plis, les dentelles, les rubans et les manières de les porter.',
      'Les influences et les circulations entre territoires doivent être étudiées avec prudence. Une ressemblance formelle ne prouve pas, à elle seule, une origine commune.',
      'Le Musée alsacien et les archives locales sont des portes d’entrée pour identifier les variantes et leurs contextes d’usage.'
    ],
    coiffeIds: ['coiffe-alsacienne', 'bonnet-bec-ried', 'bonnet-bord-droit', 'bonnet-bec-andolsheim', 'bonnet-bec-pfaffenhoffen'],
    glossaireIds: ['coiffe', 'dentelle', 'coupe'],
    sources: [sources.alsace, sources.patrimoine]
  },
  {
    id: 'traditions-poitevines',
    slug: 'coiffes-poitevines',
    titre: 'Coiffes du Poitou',
    resume: 'Trois exemplaires de cayon ou caillon documentés dans la Vienne, avec leurs datations et leurs reconstructions.',
    paragraphs: [
      'Les notices du musée de Châtellerault documentent trois coiffes du Poitou appelées cayon ou caillon. Elles permettent de comparer des exemplaires datés du XVIIIe et du XIXe siècles et localisés dans la Vienne.',
      'Les notices distinguent le dessus d’origine des cayennes, cayes ou doublures reconstituées. Les attributions d’atelier doivent être lues comme des indications rapportées, pas comme des certifications.',
      'Les publics et les usages ne sont pas déduits de la seule mention du costume ; les fiches conservent ces limites et renvoient aux notices sources.'
    ],
    coiffeIds: ['coiffe-poitevine', 'cayon-saint-pierre-de-maille', 'cayon-buxeuil', 'cayon-vienne-saint-pierre-saint-savin'],
    glossaireIds: ['coiffe', 'cayon', 'dentelle'],
    sources: [sources.cayonSaintPierre, sources.cayonBuxeuil, sources.cayonVienne, sources.patrimoine]
  },
  {
    id: 'traditions-normandes',
    slug: 'coiffes-normandes',
    titre: 'Coiffes normandes',
    resume: 'Trois objets normands du XIXe siècle : lin plissé, mousseline, tulle et dentelle de Valenciennes.',
    paragraphs: [
      'Les notices de la maison des Templiers de Caudebec-en-Caux et du musée des traditions et arts normands de Martainville-Epreville documentent trois coiffes normandes de la première moitié du XIXe siècle.',
      'Elles décrivent le lin plissé, la mousseline, le tulle et la dentelle de Valenciennes. Une tête de présentation en carton et en peau est signalée séparément du textile.',
      'Les notices ne permettent pas de déduire les publics ni les usages au-delà de la mention vêtement ou couvre-chef ; les fiches conservent ces limites.'
    ],
    coiffeIds: ['coiffe-normande', 'coiffe-type-normande', 'coiffe-mousseline-tulle', 'bonnet-rond-eure'],
    glossaireIds: ['coiffe', 'coiffe-normande', 'dentelle'],
    sources: [sources.normandeLinen, sources.normandeMousseline, sources.bonnetRondEure, sources.patrimoine]
  },
  {
    id: 'representations-iconographiques',
    slug: 'coiffes-representees-iconographie',
    titre: 'Coiffes dans les images',
    resume: 'Dessins, estampes et peintures de coiffes en Corse et dans les Antilles, sans confusion avec des objets textiles.',
    paragraphs: [
      'Trois notices du catalogue réunissent des représentations de coiffes en Corse et dans les Antilles, dont une figure de Cayenne.',
      'Ces sources sont un dessin, une chromolithographie et une peinture. Elles documentent des sujets iconographiques, pas la fabrication ou la conservation d’une coiffe textile.',
      'La localisation du musée ne localise pas le sujet représenté ; les territoires sont donc rattachés au sujet et les incertitudes restent explicites.'
    ],
    coiffeIds: ['representations-coiffes', 'portrait-femme-corse', 'creole-de-cayenne', 'deux-antillaises'],
    glossaireIds: ['coiffe'],
    sources: [sources.portraitCorse, sources.creoleCayenne, sources.deuxAntillaises, sources.patrimoine]
  },
  {
    id: 'traditions-bourguignonnes',
    slug: 'coiffes-bourguignonnes',
    titre: 'Coiffes bourguignonnes et mâconnaises',
    resume: 'Types A, B atypique et C atypique documentés par objets, avec broderies blanches, dentelles et plis.',
    paragraphs: [
      'Les notices du musée de la vie bourguignonne de Dijon documentent trois coiffes mâconnaises de types A, B atypique et C atypique.',
      'Elles décrivent une passe plate, une broderie blanche, un fond plissé et des brides, avec des localisations en Saône-et-Loire et à Tournus.',
      'Les notices ne permettent pas de déduire les publics ou les usages au-delà des mentions de costume ; les fiches conservent ces limites et les droits des photographies sources.'
    ],
    coiffeIds: ['coiffe-macon', 'coiffe-macon-type-a', 'coiffe-macon-type-b', 'coiffe-macon-type-c'],
    glossaireIds: ['coiffe', 'coiffe-macon', 'dentelle'],
    sources: [sources.maconTypeA, sources.maconTypeB, sources.maconTypeC, sources.patrimoine]
  },
  {
    id: 'traditions-ain',
    slug: 'coiffes-ain',
    titre: 'Coiffes de l’Ain',
    resume: 'Satin, mousseline, batiste, broderie et dentelle dans trois coiffes du Pays de l’Ain.',
    paragraphs: [
      'Trois notices du musée des Pays de l’Ain documentent des coiffes du XIXe siècle, dont deux sont localisées à Pont-de-Vaux.',
      'L’une est en satin avec de la dentelle aux fuseaux ; une coiffe de femme mariée associe mousseline, broderie et dentelle, avec une ruche prolongée en mentonnière. Une troisième décrit des rangs de ruche tuyauté en mentonnière boutonnée, en batiste de lin.',
      'Ces notices ne précisent pas tous les publics, usages, outils ou pratiques. Les fiches conservent ces champs non attestés comme non précisés dans la source.'
    ],
    coiffeIds: ['coiffe-ain', 'coiffe-pont-de-vaux-satin', 'coiffe-pont-de-vaux-mariee', 'coiffe-ain-ruche'],
    glossaireIds: ['coiffe', 'coiffe-ain', 'dentelle'],
    sources: [sources.ainSatin, sources.ainMariee, sources.ainRuche, sources.patrimoine]
  },
  {
    id: 'traditions-vendeennes',
    slug: 'coiffes-vendeennes',
    titre: 'Coiffes et éléments de coiffes vendéens',
    resume: 'Coiffes de Luçon et de Fontenay-le-Comte, élément de claque de La Châtaigneraie : objets, parties et reconstructions.',
    paragraphs: [
      'Trois notices du musée municipal de l’hôtel de Sully de Châtellerault documentent des coiffes ou des éléments de coiffes associés à la Vendée.',
      'La coiffe de Luçon est datée du quatrième quart du XIXe siècle et du premier quart du XXe siècle. Celle de Fontenay-le-Comte est datée du premier quart du XIXe siècle et comporte une cayenne matelassée explicitement reconstituée avec des matériaux modernes. L’élément de La Châtaigneraie appartient à la seconde moitié du XIXe siècle et ne documente que la partie dos et la passe d’une coiffe nommée claque.',
      'Ces notices ne permettent pas de déduire les publics, les usages, les outils ou les pratiques des filtres. Les objets complets, les éléments et les parties reconstituées doivent rester distincts.'
    ],
    coiffeIds: ['coiffe-vendeenne', 'coiffe-lucon', 'coiffe-fontenay-le-comte', 'coiffe-claque-chataigneraie'],
    glossaireIds: ['coiffe', 'coiffe-vendeenne', 'dentelle'],
    sources: [sources.vendeeLucon, sources.vendeeFontenay, sources.vendeeClaque, sources.patrimoine]
  },
  {
    id: 'traditions-limousines',
    slug: 'coiffes-limousines',
    titre: 'Coiffes et éléments de coiffes limousins',
    resume: 'Barbichet de Brive-la-Gaillarde, coiffe d’origine et partie avant de Limoges : objets et parties du XIXe siècle.',
    paragraphs: [
      'Trois notices du musée municipal de l’hôtel de Sully de Châtellerault documentent des coiffes ou des éléments de coiffes associés au Limousin.',
      'La coiffe barbichet de Brive-la-Gaillarde et la coiffe à grand devant de Brive-la-Gaillarde sont datées du XIXe siècle ; la notice de cette dernière indique qu’elle est d’origine. L’élément de Limoges, daté de la seconde moitié du XIXe siècle, correspond à la partie avant d’une coiffe nommée barbichet.',
      'Les notices citent des modèles de jours et décrivent la broderie, la mousseline et, pour certains objets, la dentelle. Elles ne permettent pas de déduire les publics, les usages, les outils ou les pratiques des filtres ; les objets complets et les éléments doivent rester distincts.'
    ],
    coiffeIds: ['coiffe-limousine', 'coiffe-barbichet-brive', 'coiffe-brive-grand-devant', 'element-barbichet-limoges'],
    glossaireIds: ['coiffe', 'coiffe-limousine', 'dentelle'],
    sources: [sources.limousinBarbichet, sources.limousinBrive, sources.limousinElement, sources.patrimoine]
  },
  {
    id: 'metiers-et-symboles',
    slug: 'coiffes-metiers-symboles',
    titre: 'Coiffes de métiers et symboles',
    resume: 'Képi, béret et toque : quand le couvre-chef signale une fonction ou une appartenance.',
    paragraphs: [
      'Certains couvre-chefs dépassent leur usage pratique pour devenir des signes. Le képi renvoie à une institution militaire, la toque à un environnement de cuisine et le béret à des pratiques partagées et à des imaginaires.',
      'Ces significations ne sont pas figées. Elles dépendent des règles, des époques et des groupes qui les portent. Un insigne ou une forme doit être décrit avant d’être interprété.',
      'Les fiches associées restent des notices de travail : elles signalent les incertitudes et orientent vers des collections institutionnelles.'
    ],
    coiffeIds: ['kepi', 'beret', 'toque', 'beret-conscrit', 'kepi-modele-1867', 'toque-jean-paul-cartal'],
    glossaireIds: ['kepi', 'beret', 'toque', 'feutre', 'coupe'],
    sources: [sources.arme, sources.artsMetiers, sources.quaiBranly]
  }
];

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);
