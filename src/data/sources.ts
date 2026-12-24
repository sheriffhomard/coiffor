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
  },
  bonnetNuitChatellerault: {
    titre: 'bonnet de nuit — notice Joconde M0846000865',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846000865',
    date: 'XIXe siècle ; utilisation : seconde moitié du XIXe siècle',
    inventaire: '1999.0.449 ; J.150 ; MC.1999.449',
    reference: 'Joconde M0846000865',
    note: 'Bonnet de nuit pour garçon en jersey blanc, coton/jersey. Crédit photographique : © musées de Châtellerault, Laetitia Briand. Cet exemplaire ne documente pas à lui seul une datation XVIe–XIXe siècle.'
  },
  beretConscrit: {
    titre: 'Béret de conscrit',
    institution: 'Atelier-Musée du Chapeau – La Chapellerie',
    url: 'https://www.ateliermuseeduchapeau.com/collection/beret-de-conscrit/',
    date: '1928',
    inventaire: '97.11.292',
    note: 'Béret rond et plat en velours noir, avec ruban tricolore et inscriptions « Honneur aux Conscrits » et « Classe 1928 ». Crédit photographique : Daniel Ulmer, Atelier-Musée du Chapeau. Cet exemplaire documente un béret de conscrit, pas spécifiquement un béret béarnais.'
  },
  kepiNuits: {
    titre: 'képi (élément d’ensemble) ; uniforme — notice Joconde M0144005156',
    institution: 'musée municipal de Nuits-Saint-Georges — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0144005156',
    date: '1867–1871 ; deuxième moitié du XIXe siècle',
    inventaire: '96.2.194',
    reference: 'Joconde M0144005156',
    note: 'Képi modèle 1867 de sous-lieutenant de la Garde nationale mobile. Crédit photographique : © Jean-Louis Bernuy. Cet exemplaire précis ne suffit pas à dater tous les képis.'
  },
  toqueCuisinier: {
    titre: 'Toque de cuisinier',
    institution: 'Atelier-Musée du Chapeau – La Chapellerie',
    url: 'https://www.ateliermuseeduchapeau.com/collection/toque-de-cuisinier/',
    date: '1976',
    inventaire: '2007.1.1',
    note: 'Toque de Jean-Paul Cartal, cuisinier à Firminy, en coton blanc plissé à la main. Crédit photographique : Daniel Ulmer, Atelier-Musée du Chapeau. Cet exemplaire n’établit pas une règle universelle de hauteur ou de grade.'
  },
  chaperonSaumur: {
    titre: 'chape ; chaperon — notice Joconde M0759003208',
    institution: 'château-musée de Saumur — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0759003208',
    date: '4e quart du XVe siècle',
    inventaire: '919.13.3.149 ; Lair 591 E ; Lair 652 E',
    reference: 'Joconde M0759003208',
    note: 'Chaperon liturgique en satin avec galon et frange en fils d’or. Crédit photographique : © Annie Tallier, Françoise Hau-Balignac. Objet textile liturgique ; ne documente pas nécessairement le capuchon médiéval séculier.'
  },
  chaperonDijon: {
    titre: 'Relief funéraire orné de personnage — notice iconographique Joconde 01380007058',
    institution: 'musée archéologique de Dijon — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/01380007058',
    date: 'XIVe siècle ; second tiers du XIVe siècle',
    inventaire: 'Arb.1182',
    reference: 'Joconde 01380007058',
    note: 'Sculpture représentant une coiffe et un chaperon prolongé par une visagière. Crédit photographique : © François Perrodin. Notice iconographique, pas une coiffe textile conservée.'
  },
  coiffePsautier: {
    titre: 'Psautier à l’usage de l’abbaye Saint-Josse-sur-Mer — Femme ajustant sa coiffe devant un miroir',
    institution: 'Abbeville, Bibliothèque municipale — base Enluminures / POP',
    url: 'https://pop.culture.gouv.fr/notice/enluminures/INI-D-76652',
    date: 'XIIIe–XIVe siècles',
    inventaire: 'Abbeville, Bibliothèque municipale, 003',
    reference: 'Enluminures INI-D-76652 ; manuscrit INI-CM-40',
    note: 'Enluminure représentant une femme ajustant sa coiffe. Mentions légales : © Institut de recherche et d’histoire des textes - CNRS. Notice non illustrée ; source iconographique, pas un objet textile autonome.'
  },
  coiffeUnterlindenRied: {
    titre: 'coiffe — bonnet à bec du Ried ou de la Hardt (Joconde M0028002129)',
    institution: 'musée d’Unterlinden, Colmar — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0028002129',
    date: '1er quart du XIXe siècle',
    inventaire: '2009.8.1',
    reference: 'Joconde M0028002129',
    note: 'Bonnet à bec en soie et parures métalliques, réalisé en Alsace. Crédit photographique : © Musée Unterlinden Colmar / Frantisek Zvardon. Cet objet alsacien précis ne documente pas toutes les coiffes alsaciennes.'
  },
  coiffeUnterlindenBordDroit: {
    titre: 'coiffe ; bonnet — bonnet à bord droit (Joconde M0028001498)',
    institution: 'musée d’Unterlinden, Colmar — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0028001498',
    date: '4e quart du XVIIIe siècle ; 1er quart du XIXe siècle',
    inventaire: 'R.90.70',
    reference: 'Joconde M0028001498',
    note: 'Bonnet à bord droit en soie, coton, verre et métal, associé à la région de Colmar. Crédit photographique : © Frantisek Zvardon. Cet exemplaire ne documente pas toutes les variantes alsaciennes.'
  },
  bigoudenPalissy: {
    titre: 'LA BIGOUDENN — notice Palissy IM29005540',
    institution: 'Inventaire du patrimoine mobilier — Région Bretagne / POP',
    url: 'https://www.pop.culture.gouv.fr/notice/palissy/IM29005540',
    date: '1ère moitié du XXe siècle ; enquête de 2014',
    reference: 'Palissy IM29005540',
    note: 'Coiffe du Pays bigouden, localisée à Pont-l’Abbé. Mentions légales : © Association Ijin ha spered ar vro ; © Région Bretagne. Notice d’inventaire Palissy ; aucun numéro d’inventaire muséal distinct n’est affiché.'
  },
  bigoudenDessin: {
    titre: 'Bigoudène — dessin de Pierre Cavellat (Joconde M0205001087)',
    institution: 'musée de Pont-Aven — base Joconde / POP',
    url: 'https://www.pop.culture.gouv.fr/notice/joconde/M0205001087',
    date: '1931–1934 ; première moitié du XXe siècle',
    inventaire: '1994.5.34 ; 94.5.34',
    reference: 'Joconde M0205001087',
    note: 'Dessin à l’encre et à l’aquarelle représentant une bigoudène, et non l’objet textile lui-même. Crédit : tous droits réservés — Photo Musée de Pont-Aven ; artiste sous droits.'
  },
  coiffeBretonneChatellerault: {
    titre: 'coiffe — notice Joconde M08460036946',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://www.pop.culture.gouv.fr/notice/joconde/M08460036946',
    date: '3e quart du XIXe siècle',
    inventaire: '2017.5.7',
    reference: 'Joconde M08460036946',
    note: 'Coiffe en coton, mousseline, tulle, gaze, broderie blanche et dentelle, avec la Bretagne comme lieu d’exécution ou d’utilisation. Crédit photographique : © musées de Châtellerault, Laetitia Briand. Cet exemplaire ne documente pas toutes les coiffes bretonnes.'
  },
  coiffeRosporden: {
    titre: 'La GIZ FOUEN — notice Palissy IM29005580',
    institution: 'Inventaire du patrimoine mobilier — Région Bretagne / POP',
    url: 'https://www.pop.culture.gouv.fr/notice/palissy/IM29005580',
    date: '1ère moitié du XXe siècle ; enquête de 2015',
    reference: 'Palissy IM29005580',
    note: 'Coiffe « Giz Fouen » localisée à Rosporden, avec une description de ses variantes locales. Mentions légales : © Association Ijin ha spered ar vro ; © Région Bretagne. Notice d’inventaire Palissy ; aucun numéro d’inventaire muséal distinct n’est affiché.'
  },
  coiffeKapenn: {
    titre: 'La KAPENN — notice Palissy IM29005585',
    institution: 'Inventaire du patrimoine mobilier — Région Bretagne / POP',
    url: 'https://pop.culture.gouv.fr/notice/palissy/IM29005585',
    date: 'Première moitié du XXe siècle ; enquête de 2015',
    reference: 'Palissy IM29005585',
    note: 'Coiffe du Cap Sizun localisée à Plogoff, avec une mention de Plouénan comme lieu de création. La notice décrit aussi les formes anciennes et ultérieures ; il s’agit d’une notice d’inventaire Palissy et aucun numéro d’inventaire muséal distinct n’est affiché. Mentions légales : © Association Ijin ha spered ar vro ; © Région Bretagne.'
  },
  coiffeChikolodenn: {
    titre: 'La CHIKOLODENN — notice Palissy IM29005520',
    institution: 'Inventaire du patrimoine mobilier — Région Bretagne / POP',
    url: 'https://pop.culture.gouv.fr/notice/palissy/IM29005520',
    date: 'Première moitié du XXe siècle ; enquête de 2014',
    reference: 'Palissy IM29005520',
    note: 'Coiffe du Léon localisée à Plouénan, avec les cantons de Plouzévédé, Saint-Pol-de-Léon et Plouescat comme territoire de port. La notice décrit un fond froncé et des barbes ; elle ne fournit pas de numéro d’inventaire muséal distinct. Mentions légales : © Association Ijin ha spered ar vro ; © Région Bretagne.'
  },
  coiffePloeuc: {
    titre: 'La coiffe de Ploeuc-sur-Lié — notice Palissy IM22008035',
    institution: 'Inventaire du patrimoine mobilier — Région Bretagne / POP',
    url: 'https://pop.culture.gouv.fr/notice/palissy/IM22008035',
    date: 'Première moitié du XXe siècle ; enquête de 2015',
    reference: 'Palissy IM22008035',
    note: 'Coiffe localisée à Ploeuc-sur-Lié, commune fusionnée en Ploeuc-L’Hermitage en 2016. La notice décrit les modifications du début du XXe siècle et présente le rapprochement avec la coiffe de Lamballe comme une hypothèse. Notice d’inventaire Palissy, sans numéro d’inventaire muséal distinct affiché. Mentions légales : © Association Ijin ha spered ar vro ; © Région Bretagne.'
  },
  coiffeAndolsheim: {
    titre: 'coiffe — bonnet à bec d’Andolsheim (Joconde M0028001460)',
    institution: 'musée d’Unterlinden, Colmar — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0028001460',
    date: '4e quart du XVIIIe siècle',
    inventaire: 'R.90.32',
    reference: 'Joconde M0028001460',
    note: 'Bonnet à bec associé à Andolsheim comme lieu d’exécution ou d’utilisation, avec une utilisation comme accessoire de mode. Notice d’objet muséal ; elle ne précise pas la catégorie de porteur et ne documente pas toutes les coiffes alsaciennes.'
  },
  coiffePfaffenhoffen: {
    titre: 'coiffe ; bonnet — bonnet à bec de Pfaffenhoffen (Joconde M0028002126)',
    institution: 'musée d’Unterlinden, Colmar — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0028002126',
    date: '1er quart du XIXe siècle',
    inventaire: '2009.7.9',
    reference: 'Joconde M0028002126',
    note: 'Bonnet à bec associé à Pfaffenhoffen comme lieu d’exécution ou d’utilisation, avec une utilisation comme accessoire de mode. Crédit photographique : © Musée Unterlinden Colmar / Frantisek Zvardon. Cet exemplaire ne documente pas toutes les variantes alsaciennes.'
  },
  cayonSaintPierre: {
    titre: 'coiffe — cayon ou caillon de Saint-Pierre-de-Maillé (Joconde M0846000951)',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846000951',
    date: 'Seconde moitié du XIXe siècle',
    inventaire: '1999.0.581 ; K.7 ; MC.1999.581',
    reference: 'Joconde M0846000951',
    note: 'Coiffe du Poitou associée à Saint-Pierre-de-Maillé. Le dessus est d’origine, mais la caye et la cayenne ont été reconstituées par Mlle Guérin. Selon Françoise Merle, la mousseline du dessus aurait été brodée par l’atelier Dieulefils à Châtellerault : cette attribution est rapportée par la notice. Crédit photographique : © musées de Châtellerault, Laetitia Briand.'
  },
  cayonBuxeuil: {
    titre: 'coiffe — cayon ou caillon de Buxeuil (Joconde M0846000961)',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846000961',
    date: 'XIXe siècle',
    inventaire: '1999.0.591 ; K.17 ; MC.1999.591',
    reference: 'Joconde M0846000961',
    note: 'Coiffe du Poitou associée à Buxeuil. Le dessus est d’origine et la structure a été reconstituée par Augustine Guérin. Selon Françoise Merle, la broderie a été confectionnée par les ateliers Dieulefils à Châtellerault : cette attribution est rapportée par la notice. Crédit photographique : © musées de Châtellerault, Laetitia Briand.'
  },
  cayonVienne: {
    titre: 'coiffe — cayon ou caillon de la Vienne (Joconde M0846000958)',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846000958',
    date: '4e quart du XVIIIe siècle ; première moitié du XIXe siècle',
    inventaire: '1999.0.588 ; K.14 ; MC.1999.588',
    reference: 'Joconde M0846000958',
    note: 'Coiffe du Poitou portée dans la zone entre Saint-Pierre-de-Maillé et Saint-Savin, dans la Vienne. Le dessus est d’origine, tandis que la cayenne et la doublure ont été reconstituées. Crédit photographique : © musées de Châtellerault, Laetitia Briand. La notice ne précise pas la catégorie de porteur.'
  },
  normandeLinen: {
    titre: 'coiffe — coiffe de type normande (Joconde M0710000104)',
    institution: 'maison des Templiers, Caudebec-en-Caux — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0710000104',
    date: 'Première moitié du XIXe siècle',
    inventaire: '2011.0.0021',
    reference: 'Joconde M0710000104',
    note: 'Coiffe de type normande en lin bordé de petits plis, associée à la France et à la Normandie. Utilisation : vêtement. Crédit : © Caudebec-en-Caux, maison des Templiers, © Service des musées de France, 2011 ; photo © E. Marelle. La notice ne précise pas la catégorie de porteur.'
  },
  normandeMousseline: {
    titre: 'coiffe en mousseline et tulle — notice Joconde 07250007363',
    institution: 'musée des traditions et arts normands, Martainville-Epreville — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/07250007363',
    date: 'Première moitié du XIXe siècle',
    inventaire: '81.12 / MTAN',
    reference: 'Joconde 07250007363',
    note: 'Coiffe en mousseline et tulle, avec sous-coiffe en toile et tête de présentation en carton bouilli et peau. Lieu d’exécution : Normandie. Utilisation : vêtement, couvre-chef. Crédit : © Martainville-Epreville, musée de la Haute-Normandie, © Direction des musées de France, 2003.'
  },
  bonnetRondEure: {
    titre: 'coiffe — bonnet rond (Joconde 07250007295)',
    institution: 'musée des traditions et arts normands, Martainville-Epreville — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/07250007295',
    date: 'Première moitié du XIXe siècle',
    inventaire: '69.45 / MTAN',
    reference: 'Joconde 07250007295',
    note: 'Coiffe du type dit « bonnet rond » en tulle, avec fond et passe brodés et volants brodés de dentelle de Valenciennes. Lieu d’exécution : Eure. Utilisation : vêtement, couvre-chef. Crédit : © Martainville-Epreville, musée de la Haute-Normandie, © Direction des musées de France, 2003.'
  },
  portraitCorse: {
    titre: 'Portrait de femme corse — notice Joconde 04500031826',
    institution: 'musée Léon-Alègre, Bagnols-sur-Cèze — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/04500031826',
    date: 'XIXe siècle',
    inventaire: 'LA 009.0.287',
    reference: 'Joconde 04500031826',
    note: 'Dessin représentant une femme corse en buste avec une coiffe, au fusain, au crayon et à la craie blanche sur papier coloré. Le lieu de réalisation n’est pas précisé ; la localisation du musée en Occitanie ne localise pas le sujet. Crédit : © Bagnols-sur-Cèze, musée Léon-Alègre, © Service des musées de France, 2014 ; photo © musées de Bagnols-sur-Cèze.'
  },
  creoleCayenne: {
    titre: 'La Créole de Cayenne — notice Joconde 00640035311',
    institution: 'musée d’Aquitaine, Bordeaux — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/00640035311',
    date: '2e quart du XIXe siècle',
    inventaire: '2003.4.208 ; L 492 (Collection Chatillon)',
    reference: 'Joconde 00640035311',
    note: 'Chromolithographie représentant une femme de Cayenne en costume traditionnel avec une coiffe. L’estampe appartient à un ouvrage paru à Paris à partir de 1841 ; le sujet Cayenne ne permet pas de déduire le lieu de réalisation de chaque exemplaire. Crédit : © Bordeaux, musée d’Aquitaine, © Service des musées de France, 2015 ; photo © musée d’Aquitaine.'
  },
  deuxAntillaises: {
    titre: 'Deux Antillaises — notice Joconde 00640030975',
    institution: 'musée d’Aquitaine, Bordeaux — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/00640030975',
    date: 'XVIIIe siècle',
    inventaire: '2003.4.32 ; L29 (Collection Chatillon)',
    reference: 'Joconde 00640030975',
    note: 'Peinture à l’huile sur toile représentant un groupe de figures antillaises, dont des femmes avec collier et coiffe. Le sujet ne permet pas d’identifier une île précise. Crédit : © Bordeaux, musée d’Aquitaine, © Service des musées de France, 2015 ; photo © musée d’Aquitaine.'
  },
  maconTypeA: {
    titre: 'coiffe mâconnaise type A — notice Joconde 01390017815',
    institution: 'musée de la vie bourguignonne, Dijon — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/01390017815',
    date: '1er quart du XXe siècle',
    inventaire: '84.78.4',
    reference: 'Joconde 01390017815',
    note: 'Coiffe mâconnaise type A à passe plate, couverte de broderie blanche de bouquets stylisés, avec dentelle, tulle et tuyautage. Création et utilisation en Saône-et-Loire. Crédit : © Dijon, musée de la vie bourguignonne, © Service des musées de France, 2011 ; photo © Perrodin François, utilisation soumise à autorisation.'
  },
  maconTypeB: {
    titre: 'coiffe mâconnaise type B atypique — notice Joconde 01390019553',
    institution: 'musée de la vie bourguignonne, Dijon — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/01390019553',
    date: '4e quart du XIXe siècle',
    inventaire: '89.70.329',
    reference: 'Joconde 01390019553',
    note: 'Coiffe mâconnaise type B atypique à passe plate, avec broderie blanche de fleurs ajourées, fond plissé et trois brides. Création en Saône-et-Loire et utilisation à Tournus. Crédit : © Dijon, musée de la vie bourguignonne, © Service des musées de France, 2011 ; photo © Perrodin François, utilisation soumise à autorisation.'
  },
  maconTypeC: {
    titre: 'coiffe mâconnaise type C atypique — notice Joconde 01390019229',
    institution: 'musée de la vie bourguignonne, Dijon — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/01390019229',
    date: '4e quart du XIXe siècle',
    inventaire: '89.70.251',
    reference: 'Joconde 01390019229',
    note: 'Coiffe mâconnaise type C atypique à passe plate, avec broderie blanche de bouquets ajourés, dentelle, fond plissé et deux brides. Association à la Saône-et-Loire et utilisation à Tournus. Crédit : © Dijon, musée de la vie bourguignonne, © Service des musées de France, 2011 ; photo © Anonyme.'
  },
  ainSatin: {
    titre: 'coiffe — notice Joconde 0964-003803',
    institution: 'musées des Pays de l’Ain, Bourg-en-Bresse — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/0964-003803',
    date: 'XIXe siècle',
    inventaire: 'D 86.840',
    reference: 'Joconde 0964-003803',
    note: 'Coiffe en satin avec dentelle aux fuseaux, associée à l’Ain et à une utilisation à Pont-de-Vaux. Utilisation : vêtement, couvre-chef. Crédit : © Musées des Pays de l’Ain, © Direction des Musées de France, 1999 ; photo © Georges Alves, reproduction soumise à autorisation.'
  },
  ainMariee: {
    titre: 'coiffe de femme mariée — notice Joconde 0964-003802',
    institution: 'musées des Pays de l’Ain, Bourg-en-Bresse — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/0964-003802',
    date: 'XIXe siècle',
    inventaire: 'D 86.867',
    reference: 'Joconde 0964-003802',
    note: 'Coiffe de femme mariée dont la ruche se prolonge en mentonnière sous le cou, avec broderie, dentelle et mousseline. Exécution à Pont-de-Vaux, dans l’Ain. Utilisation : vêtement, couvre-chef. Crédit : © Musées des Pays de l’Ain, © Direction des Musées de France, 1999.'
  },
  ainRuche: {
    titre: 'coiffe à ruche et mentonnière — notice Joconde 0964-003783',
    institution: 'musées des Pays de l’Ain, Bourg-en-Bresse — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/0964-003783',
    date: 'XIXe siècle',
    inventaire: 'D 86.841',
    reference: 'Joconde 0964-003783',
    note: 'Coiffe avec rangs de ruche tuyautés formant une mentonnière boutonnée, en batiste de lin, avec broderie et dentelle. Utilisation dans l’Ain. Crédit : © Musées des Pays de l’Ain, © Direction des Musées de France, 1999 ; photo © Georges Alves, reproduction soumise à autorisation.'
  },
  vendeeLucon: {
    titre: 'coiffe de Luçon — notice Joconde M0846000933',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846000933',
    date: '4e quart du XIXe siècle et 1er quart du XXe siècle',
    inventaire: '1999.0.563 ; m.102 ; MC.1999.563',
    reference: 'Joconde M0846000933',
    note: 'Coiffe avec cayenne en carton, caye (doublure) en coton bleu et coton fantaisie blanc, bordure visage en dentelle type guipure et dessus. Lieu d’exécution : Luçon ; lieu d’utilisation : Le Boupère et Sainte-Hermine. Crédit : © Alienor.org, Musées de Châtellerault, 2026 ; photo © musées de Châtellerault, Laetitia Briand.'
  },
  vendeeFontenay: {
    titre: 'coiffe de Fontenay-le-Comte — notice Joconde M0846000939',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846000939',
    date: '1er quart du XIXe siècle',
    inventaire: '1999.0.569 ; m.108 ; MC.1999.569',
    reference: 'Joconde M0846000939',
    note: 'Coiffe avec cayenne matelassée reconstituée avec des matériaux modernes, mousseline et dessus ; dos plissé en cœur. Lieu d’exécution : Fontenay-le-Comte ; utilisation en Vendée. Crédit : © Alienor.org, Musées de Châtellerault, 2026 ; photo © musées de Châtellerault, Laetitia Briand.'
  },
  vendeeClaque: {
    titre: 'élément de coiffe claque — notice Joconde M0846001370',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846001370',
    date: '2e moitié du XIXe siècle',
    inventaire: '1999.0.1001 ; T.110 ; MC.1999.1001',
    reference: 'Joconde M0846001370',
    note: 'Élément de coiffe (partie dos et passe), dessus de la coiffe nommée claque portée à La Châtaigneraie en Vendée ; 14 motifs brodés. Lieu d’exécution : La Châtaigneraie ; utilisation en Vendée. Crédit : © Alienor.org, Musées de Châtellerault, 2026 ; photo © musées de Châtellerault, Laetitia Briand.'
  },
  limousinBarbichet: {
    titre: 'coiffe barbichet de Brive-la-Gaillarde — notice Joconde M0846001437',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846001437',
    date: '2e moitié du XIXe siècle',
    inventaire: '1999.0.1068 ; T.177 ; MC.1999.1068',
    reference: 'Joconde M0846001437',
    note: 'Coiffe en mousseline brodée d’un motif floral sur la partie arrière, nommée barbichet. Lieu d’exécution : Brive-la-Gaillarde ; utilisation dans le Limousin et la Corrèze. La notice cite des modèles de jours à l’aiguille. Crédit : © Alienor.org, Musées de Châtellerault, 2026 ; photo © musées de Châtellerault, Laetitia Briand.'
  },
  limousinBrive: {
    titre: 'coiffe de Brive-la-Gaillarde — notice Joconde M0846000935',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846000935',
    date: 'XIXe siècle',
    inventaire: '1999.0.565 ; m.104 ; MC.1999.565',
    reference: 'Joconde M0846000935',
    note: 'Coiffe composée d’un grand devant avec une partie dos brodé ; la notice indique qu’elle est d’origine. Lieu d’exécution : Brive-la-Gaillarde ; utilisation dans le Limousin et la Corrèze. Crédit : © Alienor.org, Musées de Châtellerault, 2026 ; photo © musées de Châtellerault, Laetitia Briand.'
  },
  limousinElement: {
    titre: 'élément de barbichet de Limoges — notice Joconde M0846001438',
    institution: 'musée municipal de l’hôtel de Sully, Châtellerault — base Joconde / POP',
    url: 'https://pop.culture.gouv.fr/notice/joconde/M0846001438',
    date: '2e moitié du XIXe siècle',
    inventaire: '1999.0.1069 ; T.178 ; MC.1999.1069',
    reference: 'Joconde M0846001438',
    note: 'Élément de coiffe correspondant à la partie avant de la coiffe nommée barbichet, en mousseline brodée bordée d’une dentelle. Lieu d’exécution : Limoges ; utilisation dans le Limousin et la Haute-Vienne. Crédit : © Alienor.org, Musées de Châtellerault, 2026 ; photo © musées de Châtellerault, Laetitia Briand.'
  }
} satisfies Record<string, Source>;
