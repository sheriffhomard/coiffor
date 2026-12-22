import type { Source } from '../types';

const recherche = 'Portail de recherche documentaire ; la notice précise de l’objet reste à relier.';

export const sources = {
  cluny: {
    titre: 'Musée de Cluny — collections et ressources documentaires',
    institution: 'Musée de Cluny, musée national du Moyen Âge',
    url: 'https://www.musee-moyenage.fr/',
    note: recherche
  },
  gallica: {
    titre: 'Gallica — fonds numérisés de la BnF',
    institution: 'Bibliothèque nationale de France',
    url: 'https://gallica.bnf.fr/',
    note: recherche
  },
  bretagne: {
    titre: 'Musée de Bretagne — collections et ressources',
    institution: 'Musée de Bretagne',
    url: 'https://www.musee-bretagne.fr/',
    note: recherche
  },
  alsace: {
    titre: 'Musées de Strasbourg — Corps et apparence',
    institution: 'Musée alsacien, collections en ligne',
    url: 'https://collections.musees.strasbourg.eu/fr/page/corps-et-apparence/60e866acf52f492b5fc5bb14',
    note: 'Thématique de collection avec une entrée « Coiffe alsacienne » ; sélectionner une notice d’objet précise.'
  },
  patrimoine: {
    titre: 'Plateforme ouverte du patrimoine — recherche dans les collections',
    institution: 'Ministère de la Culture',
    url: 'https://www.pop.culture.gouv.fr/',
    note: recherche
  },
  arme: {
    titre: 'Musée de l’Armée — collections et ressources',
    institution: 'Musée de l’Armée, Hôtel national des Invalides',
    url: 'https://www.musee-armee.fr/',
    note: recherche
  },
  quaiBranly: {
    titre: 'Musée du quai Branly — Jacques Chirac, ressources documentaires',
    institution: 'Musée du quai Branly — Jacques Chirac',
    url: 'https://www.quaibranly.fr/',
    note: recherche
  },
  artsMetiers: {
    titre: 'Conservatoire national des arts et métiers — collections',
    institution: 'Conservatoire national des arts et métiers',
    url: 'https://www.arts-et-metiers.net/',
    note: recherche
  }
} satisfies Record<string, Source>;
