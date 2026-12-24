import type { GlossaireEntry } from '../types';

export const glossaire: GlossaireEntry[] = [
  {
    id: 'coiffe',
    terme: 'Coiffe',
    definition: 'Couvre-chef en tissu ou en une autre matière souple, ajusté ou non à la tête. Le terme recouvre des formes et des usages très différents selon les époques et les territoires.',
    coiffeIds: ['coiffe-medievale', 'bonnet-nuit', 'bigoudene', 'coiffe-bretonne', 'coiffe-alsacienne', 'toque', 'giz-fouen', 'bonnet-bec-ried', 'bonnet-bord-droit', 'bonnet-nuit-chatellerault', 'toque-jean-paul-cartal', 'chaperon-dijon', 'kapenn-cap-sizun', 'chikolodenn-leon', 'coiffe-ploeuc-sur-lie', 'bonnet-bec-andolsheim', 'bonnet-bec-pfaffenhoffen', 'coiffe-poitevine', 'cayon-saint-pierre-de-maille', 'cayon-buxeuil', 'cayon-vienne-saint-pierre-saint-savin', 'coiffe-normande', 'coiffe-type-normande', 'coiffe-mousseline-tulle', 'bonnet-rond-eure', 'representations-coiffes', 'portrait-femme-corse', 'creole-de-cayenne', 'deux-antillaises', 'coiffe-macon', 'coiffe-macon-type-a', 'coiffe-macon-type-b', 'coiffe-macon-type-c', 'coiffe-ain', 'coiffe-pont-de-vaux-satin', 'coiffe-pont-de-vaux-mariee', 'coiffe-ain-ruche', 'coiffe-vendeenne', 'coiffe-lucon', 'coiffe-fontenay-le-comte', 'coiffe-claque-chataigneraie', 'coiffe-limousine', 'coiffe-barbichet-brive', 'coiffe-brive-grand-devant', 'element-barbichet-limoges'],
    articleIds: ['histoire-couvre-chefs', 'materiaux-et-techniques', 'traditions-bretonnes', 'alsace-traditions', 'traditions-poitevines', 'traditions-normandes', 'representations-iconographiques', 'traditions-bourguignonnes', 'traditions-ain', 'traditions-vendeennes', 'traditions-limousines']
  },
  {
    id: 'chaperon',
    terme: 'Chaperon',
    definition: 'Capuchon médiéval dont les formes et les modes de port ont évolué. Le mot ne suffit pas à dater ou localiser un exemplaire.',
    coiffeIds: ['chaperon', 'chaperon-saumur', 'chaperon-dijon'],
    articleIds: ['histoire-couvre-chefs']
  },
  {
    id: 'bigoudene',
    terme: 'Bigoudène',
    definition: 'Coiffe traditionnelle associée au pays bigouden, dans le Finistère. Les formes et les parures doivent être documentées localement.',
    coiffeIds: ['bigoudene', 'coiffe-bretonne'],
    articleIds: ['traditions-bretonnes']
  },
  {
    id: 'dentelle',
    terme: 'Dentelle',
    definition: 'Ouvrage ajouré réalisé avec des fils et des techniques diverses. Sur une coiffe, elle peut être un élément de parure ou de finition.',
    coiffeIds: ['bigoudene', 'coiffe-bretonne', 'coiffe-alsacienne', 'bonnet-bord-droit', 'bonnet-bec-andolsheim', 'bonnet-bec-pfaffenhoffen', 'coiffe-poitevine', 'cayon-saint-pierre-de-maille', 'cayon-buxeuil', 'coiffe-normande', 'bonnet-rond-eure', 'coiffe-macon', 'coiffe-macon-type-a', 'coiffe-macon-type-b', 'coiffe-macon-type-c', 'coiffe-ain', 'coiffe-pont-de-vaux-satin', 'coiffe-pont-de-vaux-mariee', 'coiffe-ain-ruche', 'coiffe-vendeenne', 'coiffe-lucon', 'coiffe-fontenay-le-comte', 'coiffe-limousine', 'coiffe-barbichet-brive', 'element-barbichet-limoges'],
    articleIds: ['materiaux-et-techniques', 'traditions-bretonnes', 'alsace-traditions', 'traditions-poitevines', 'traditions-normandes', 'traditions-bourguignonnes', 'traditions-ain', 'traditions-vendeennes', 'traditions-limousines']
  },
  {
    id: 'lin',
    terme: 'Lin',
    definition: 'Fibre textile utilisée pour fabriquer des tissus. Son emploi dans une coiffe doit être confirmé par la notice de l’objet ou une analyse de matière.',
    coiffeIds: ['coiffe-medievale', 'bonnet-nuit', 'bigoudene', 'coiffe-bretonne', 'coiffe-alsacienne'],
    articleIds: ['materiaux-et-techniques']
  },
  {
    id: 'feutre',
    terme: 'Feutre',
    definition: 'Matière obtenue par l’entrelacement et le compactage de fibres, notamment de laine ou de poils. Il se façonne notamment pour les bérets.',
    coiffeIds: ['beret', 'kepi'],
    articleIds: ['materiaux-et-techniques', 'metiers-et-symboles']
  },
  {
    id: 'faconnage',
    terme: 'Façonnage',
    definition: 'Ensemble des gestes qui donnent une forme définitive à une matière, par modelage, pressage ou travail sur une forme.',
    coiffeIds: ['chaperon', 'coiffe-bretonne', 'beret'],
    articleIds: ['materiaux-et-techniques']
  },
  {
    id: 'coupe',
    terme: 'Coupe',
    definition: 'Traçage et découpe des pièces d’un vêtement ou d’un accessoire selon un patron ou une forme. La coupe conditionne le volume et l’ajustage.',
    coiffeIds: ['chaperon', 'coiffe-medievale', 'bonnet-nuit', 'coiffe-alsacienne', 'kepi', 'toque', 'kepi-modele-1867'],
    articleIds: ['materiaux-et-techniques', 'metiers-et-symboles', 'alsace-traditions']
  },
  {
    id: 'beret',
    terme: 'Béret',
    definition: 'Bonnet souple généralement fabriqué à partir de feutre. Son histoire et sa diffusion ne se résument pas à une seule région.',
    coiffeIds: ['beret', 'beret-conscrit'],
    articleIds: ['materiaux-et-techniques', 'metiers-et-symboles']
  },
  {
    id: 'kepi',
    terme: 'Képi',
    definition: 'Coiffe militaire à visière. Les modèles, les insignes et les règles de port varient selon les périodes et les armées.',
    coiffeIds: ['kepi', 'kepi-modele-1867'],
    articleIds: ['metiers-et-symboles', 'histoire-couvre-chefs']
  },
  {
    id: 'cayon',
    terme: 'Cayon / caillon',
    definition: 'Appellation locale attestée dans les notices Joconde pour des coiffes du Poitou. Les notices distinguent le dessus d’origine des parties reconstituées ; le terme ne définit pas un modèle unique.',
    coiffeIds: ['coiffe-poitevine', 'cayon-saint-pierre-de-maille', 'cayon-buxeuil', 'cayon-vienne-saint-pierre-saint-savin'],
    articleIds: ['traditions-poitevines', 'materiaux-et-techniques']
  },
  {
    id: 'coiffe-normande',
    terme: 'Coiffe normande / bonnet rond',
    definition: 'Ensemble de formes normandes documentées par objets, notamment une coiffe de type normande et un bonnet rond. Les notices permettent de comparer les matières et les ornements sans définir un modèle unique.',
    coiffeIds: ['coiffe-normande', 'coiffe-type-normande', 'coiffe-mousseline-tulle', 'bonnet-rond-eure'],
    articleIds: ['traditions-normandes', 'materiaux-et-techniques']
  },
  {
    id: 'coiffe-macon',
    terme: 'Coiffe mâconnaise',
    definition: 'Ensemble de coiffes mâconnaises documentées par objets, avec des types A, B atypique et C atypique, des broderies blanches et des dentelles.',
    coiffeIds: ['coiffe-macon', 'coiffe-macon-type-a', 'coiffe-macon-type-b', 'coiffe-macon-type-c'],
    articleIds: ['traditions-bourguignonnes', 'materiaux-et-techniques']
  },
  {
    id: 'coiffe-ain',
    terme: 'Coiffe de l’Ain',
    definition: 'Ensemble de coiffes de l’Ain documentées par objets, avec des formes de ruche, de mentonnière, de satin, de mousseline et de dentelle.',
    coiffeIds: ['coiffe-ain', 'coiffe-pont-de-vaux-satin', 'coiffe-pont-de-vaux-mariee', 'coiffe-ain-ruche'],
    articleIds: ['traditions-ain', 'materiaux-et-techniques']
  },
  {
    id: 'coiffe-vendeenne',
    terme: 'Coiffe vendéenne / claque',
    definition: 'Ensemble de coiffes et d’éléments de coiffes vendéens documentés par objets. Les notices distinguent les coiffes complètes, les parties et les éléments reconstitués.',
    coiffeIds: ['coiffe-vendeenne', 'coiffe-lucon', 'coiffe-fontenay-le-comte', 'coiffe-claque-chataigneraie'],
    articleIds: ['traditions-vendeennes', 'materiaux-et-techniques']
  },
  {
    id: 'coiffe-limousine',
    terme: 'Coiffe limousine / barbichet',
    definition: 'Ensemble de coiffes et d’éléments de coiffes limousins documentés par objets. Les notices distinguent les coiffes complètes, les parties et les éléments.',
    coiffeIds: ['coiffe-limousine', 'coiffe-barbichet-brive', 'coiffe-brive-grand-devant', 'element-barbichet-limoges'],
    articleIds: ['traditions-limousines', 'materiaux-et-techniques']
  },
  {
    id: 'toque',
    terme: 'Toque',
    definition: 'Couvre-chef haut de cuisine, généralement en tissu. Ses usages et les codes associés de hauteur sont à documenter localement.',
    coiffeIds: ['toque', 'toque-jean-paul-cartal'],
    articleIds: ['metiers-et-symboles']
  }
];

export const getGlossaireEntry = (id: string) => glossaire.find((entry) => entry.id === id);
