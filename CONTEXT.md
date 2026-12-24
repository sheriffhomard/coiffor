# 🧭 Contexte du projet

## 1. Identité et objectif

- **Nom :** Coiffes de France
- **Dépôt :** `sheriffhomard/coiffor`
- **Type :** application web progressive (PWA) en français
- **Finalité :** documenter les coiffes et couvre-chefs portés en France du Moyen Âge à aujourd’hui
- **Positionnement :** patrimoine, histoire, culture et éducation ; aucun service de coiffure à vocation commerciale

Le projet explore les coiffes féminines, masculines et portées par tous les genres, ainsi que les usages quotidiens, festifs, cérémoniels, rituels, professionnels, militaires, religieux et symboliques. Les notices peuvent aussi documenter les variantes de noms, les matériaux, les techniques, les outils et les pratiques associées.

## 2. État actuel

La version actuelle est un **prototype fonctionnel non exhaustif** :

- **51 notices de coiffes** : 16 notices familles et 35 notices rattachées à une famille ;
- **17 entrées de glossaire** ;
- **12 articles de petite encyclopédie** ;
- **51 illustrations vectorielles locales**, une par notice ;
- **47 définitions de sources**, dont **39 notices précises** avec datation et inventaire/cote ou référence ;
- des pilotes documentaires en **Bretagne**, **Alsace**, **Poitou**, **Normandie**, **Bourgogne**, **Ain / Pays de l’Ain**, **Vendée** et **Limousin**, pour les **usages professionnels ou militaires**, et pour le **Moyen Âge** ;
- un ensemble de **représentations iconographiques en Corse, Guyane et Antilles**, explicitement distinct des objets textiles.

Les notices ont été enrichies avec des sources datées et identifiables, avec leurs limites explicitement indiquées. L’exhaustivité globale du catalogue n’est pas revendiquée.

### Régions et périodes actuellement renseignées

- **Régions :** `ile-de-france`, `europe`, `france`, `bretagne`, `alsace`, `bearn`, `poitou`, `normandie`, `corse`, `guyane`, `antilles`, `bourgogne`, `ain`, `vendee`, `limousin` ;
- **Périodes :** `moyen-age`, `temps-modernes`, `xixe`, `xxe`, `contemporain`.

Cette liste décrit les données actuelles, pas une couverture complète de la France ou de toutes les périodes. Certaines notices de variantes ont volontairement des tableaux `regions`, `publics`, `usages`, `outils` ou `pratiques` vides lorsque la source ne les atteste pas.

## 3. Travail déjà réalisé

### 3.1 Application et architecture

- Application React 19 avec TypeScript strict, Vite et React Router ;
- catalogue avec recherche, filtres et tris ;
- fiches détaillées, frise chronologique, parcours par territoire, glossaire, encyclopédie et favoris ;
- PWA avec `vite-plugin-pwa` et Workbox, fonctionnement hors ligne après le premier chargement ;
- favoris dans `localStorage`, sans backend ni compte utilisateur ;
- CSS responsive et accessible, avec navigation clavier et styles de focus.

### 3.2 Release `v0.2.0`

- La version `0.2.0` a été appliquée à `package.json` et `package-lock.json`, puis la PR #3 a été fusionnée dans `main` ;
- commit de fusion du tag : `a216c92aa2d7385330e0b06ea393f3d4300f5d35` ;
- la CI de `main` a réussi pour le typecheck, la validation des données et le build de production (run `51125762535`) ;
- le tag annoté `v0.2.0` a été créé et poussé sur ce commit ;
- la création initiale de la release GitHub a été refusée avec le message exact `Creating GitHub releases is not allowed.` ;
- après octroi des droits d’écriture au compte GitHub CLI, la release a été créée et vérifiée :
  [v0.2.0](https://github.com/sheriffhomard/coiffor/releases/tag/v0.2.0), non brouillon et non prérelease ;
- les changements postérieurs à `v0.2.0` ne constituent pas une nouvelle release.

### 3.3 Enrichissement documentaire

- Ajout de **13 notices sources précises** dans `src/data/sources.ts`, avec titre, institution, URL, datation, inventaire/cote ou référence, crédit et limites ;
- distinction entre objets textiles, notices d’inventaire Palissy, sculptures, dessins, enluminures, notices liturgiques et simples portails ;
- enrichissement des notices familles `chaperon`, `coiffe-medievale`, `bonnet-nuit`, `bigoudene`, `coiffe-bretonne`, `coiffe-alsacienne`, `beret`, `kepi` et `toque` ;
- ajout de neuf notices rattachées à une famille :
  - `giz-fouen` ;
  - `bonnet-bec-ried` ;
  - `bonnet-bord-droit` ;
  - `beret-conscrit` ;
  - `kepi-modele-1867` ;
  - `toque-jean-paul-cartal` ;
  - `bonnet-nuit-chatellerault` ;
  - `chaperon-saumur` ;
  - `chaperon-dijon` ;
- ajout de cinq notices supplémentaires dans les pilotes Bretagne et Alsace :
  - `kapenn-cap-sizun` — Palissy `IM29005585` ;
  - `chikolodenn-leon` — Palissy `IM29005520` ;
  - `coiffe-ploeuc-sur-lie` — Palissy `IM22008035` ;
  - `bonnet-bec-andolsheim` — Joconde `M0028001460` ;
  - `bonnet-bec-pfaffenhoffen` — Joconde `M0028002126` ;
- ajout d’une famille et de trois notices dans le pilote Poitou :
  - `coiffe-poitevine` ;
  - `cayon-saint-pierre-de-maille` — Joconde `M0846000951` ;
  - `cayon-buxeuil` — Joconde `M0846000961` ;
  - `cayon-vienne-saint-pierre-saint-savin` — Joconde `M0846000958` ;
- ajout du territoire `poitou`, de l’entrée de glossaire `cayon` et de l’article `traditions-poitevines` ;
- ajout d’une famille et de trois notices dans le pilote Normandie :
  - `coiffe-normande` ;
  - `coiffe-type-normande` — Joconde `M0710000104` ;
  - `coiffe-mousseline-tulle` — Joconde `07250007363` ;
  - `bonnet-rond-eure` — Joconde `07250007295` ;
- ajout du territoire `normandie`, de l’entrée de glossaire `coiffe-normande` et de l’article `traditions-normandes` ;
- ajout d’une famille et de trois notices iconographiques :
  - `representations-coiffes` ;
  - `portrait-femme-corse` — Joconde `04500031826` ;
  - `creole-de-cayenne` — Joconde `00640035311` ;
  - `deux-antillaises` — Joconde `00640030975` ;
- ajout des territoires `corse`, `guyane` et `antilles`, ainsi que de l’article `representations-iconographiques`, sans lien avec les techniques textiles ;
- ajout d’une famille et de trois notices textiles dans le pilote Bourgogne–Mâcon :
  - `coiffe-macon` ;
  - `coiffe-macon-type-a` — Joconde `01390017815` ;
  - `coiffe-macon-type-b` — Joconde `01390019553` ;
  - `coiffe-macon-type-c` — Joconde `01390019229` ;
- ajout du territoire `bourgogne`, de l’entrée de glossaire `coiffe-macon` et de l’article `traditions-bourguignonnes` ;
- ajout d’une famille et de trois notices textiles dans le pilote Ain / Pays de l’Ain :
  - `coiffe-ain` ;
  - `coiffe-pont-de-vaux-satin` — Joconde `0964-003803` ;
  - `coiffe-pont-de-vaux-mariee` — Joconde `0964-003802` ;
  - `coiffe-ain-ruche` — Joconde `0964-003783` ;
- ajout du territoire `ain`, de l’entrée de glossaire `coiffe-ain` et de l’article `traditions-ain` ;
- ajout de trois notices sources précises pour l’Ain, portant le registre à **41 définitions**, dont **33 notices précises** ;
- ajout d’une famille et de trois notices dans le pilote Vendée :
  - `coiffe-vendeenne` ;
  - `coiffe-lucon` — Joconde `M0846000933` ;
  - `coiffe-fontenay-le-comte` — Joconde `M0846000939`, avec cayenne reconstituée signalée ;
  - `coiffe-claque-chataigneraie` — Joconde `M0846001370`, élément de coiffe et non coiffe complète ;
- ajout du territoire `vendee`, de l’entrée de glossaire `coiffe-vendeenne` et de l’article `traditions-vendeennes` ;
- ajout de trois notices sources précises pour la Vendée, portant le registre à **44 définitions**, dont **36 notices précises** ;
- ajout d’une famille et de trois notices dans le pilote Limousin :
  - `coiffe-limousine` ;
  - `coiffe-barbichet-brive` — Joconde `M0846001437` ;
  - `coiffe-brive-grand-devant` — Joconde `M0846000935`, notice d’origine ;
  - `element-barbichet-limoges` — Joconde `M0846001438`, élément de coiffe et non coiffe complète ;
- ajout du territoire `limousin`, de l’entrée de glossaire `coiffe-limousine` et de l’article `traditions-limousines` ;
- ajout de trois notices sources précises pour le Limousin, portant le registre à **47 définitions**, dont **39 notices précises** ;
- mise à jour des liens inverses entre notices, glossaire et articles pour les nouvelles notices.

### 3.4 Modèle de données et interface

- ajout des champs facultatifs `familleId` et `varianteLocale` à `Coiffe` ;
- ajout des champs facultatifs `date`, `inventaire` et `reference` à `Source` ;
- ajout d’un filtre **Catégorie de porteurs** et de la recherche dans les variantes et les publics ;
- affichage des relations famille ↔ variantes dans les cartes et les fiches ;
- affichage de **« Non précisé dans la source »** pour les publics, usages, territoires, outils ou pratiques non attestés ;
- affichage séparé de la **licence** et du **statut d’utilisation** des images ;
- mise à jour de la page d’accueil avec le statut explicite des reconstitutions.

### 3.5 Illustrations

- les 51 images sont des fichiers SVG locaux ;
- les illustrations sont des reconstitutions ou reconstitutions schématiques originales ;
- `licence` est `null` pour le moment ;
- le statut indique un usage illustratif uniquement et l’absence de valeur de document historique ;
- aucune image de collection sous droits n’a été copiée dans le projet ;
- les nouvelles images schématiques sont fondées sur des descriptions textuelles et ne reproduisent pas les objets sources ;
- nouveaux fichiers SVG : `beret-conscrit.svg`, `bonnet-bec-ried.svg`, `bonnet-bord-droit.svg`, `bonnet-nuit-chatellerault.svg`, `chaperon-dijon.svg`, `chaperon-saumur.svg`, `giz-fouen.svg`, `kepi-modele-1867.svg` et `toque-jean-paul-cartal.svg` ;
- fichiers SVG ajoutés dans la vague Bretagne–Alsace : `kapenn-cap-sizun.svg`, `chikolodenn-leon.svg`, `coiffe-ploeuc-sur-lie.svg`, `bonnet-bec-andolsheim.svg` et `bonnet-bec-pfaffenhoffen.svg` ;
- fichiers SVG ajoutés dans la vague Poitou : `coiffe-poitevine.svg`, `cayon-saint-pierre-de-maille.svg`, `cayon-buxeuil.svg` et `cayon-vienne.svg` ;
- fichiers SVG ajoutés dans la vague Normandie : `coiffe-normande.svg`, `coiffe-type-normande.svg`, `coiffe-mousseline-tulle.svg` et `bonnet-rond-eure.svg` ;
- fichiers SVG ajoutés pour les représentations iconographiques : `representations-coiffes.svg`, `portrait-femme-corse.svg`, `creole-de-cayenne.svg` et `deux-antillaises.svg` ;
- fichiers SVG ajoutés dans la vague Bourgogne–Mâcon : `coiffe-macon.svg`, `coiffe-macon-type-a.svg`, `coiffe-macon-type-b.svg` et `coiffe-macon-type-c.svg` ;
- fichiers SVG ajoutés dans la vague Ain / Pays de l’Ain : `coiffe-ain.svg`, `coiffe-pont-de-vaux-satin.svg`, `coiffe-pont-de-vaux-mariee.svg` et `coiffe-ain-ruche.svg` ;
- fichiers SVG ajoutés dans la vague Vendée : `coiffe-vendeenne.svg`, `coiffe-lucon.svg`, `coiffe-fontenay-le-comte.svg` et `coiffe-claque-chataigneraie.svg` ;
- fichiers SVG ajoutés dans la vague Limousin : `coiffe-limousine.svg`, `coiffe-barbichet-brive.svg`, `coiffe-brive-grand-devant.svg` et `element-barbichet-limoges.svg`.

### 3.6 Validation et documentation

- `scripts/validate-data.mjs` vérifie les images, les identifiants, les URL, les familles, les variantes et les liens entre données ;
- une source avec `reference` ou `inventaire` doit avoir une `date` ;
- une licence `null` doit être mentionnée dans `statutUtilisation` ;
- les documents `README.md`, `CONTEXT.md` et `CHANGELOG.md` ont été mis à jour avec l’état actuel et les prochaines étapes.

## 4. Inventaire des notices familles initiales

| Notice | Périodes et territoires | Sources précises et limites |
| --- | --- | --- |
| **Chaperon** | Moyen Âge ; Île-de-France, Europe, France | Joconde `M0759003208` : chaperon liturgique du 4e quart du XVe siècle ; Joconde `01380007058` : relief du XIVe siècle, source iconographique. Les portails Cluny et Gallica restent des points d’entrée. |
| **Coiffe médiévale** | Moyen Âge ; France, Europe | Enluminures `INI-D-76652` : femme ajustant sa coiffe, XIIIe–XIVe siècles, notice non illustrée ; Joconde `01380007058` : représentation iconographique. Pas d’objet textile autonome attesté par ces notices. |
| **Bonnet de nuit** | Temps modernes, XIXe ; France, Europe | Joconde `M0846000865` : bonnet pour garçon en jersey blanc, XIXe siècle, utilisation au second semestre ; inventaires `1999.0.449`, `J.150`, `MC.1999.449`. Ne prouve pas une datation XVIe–XIXe siècle générale. |
| **Bigoudène** | XIXe, XXe ; Bretagne, France | Palissy `IM29005540` : coiffe du Pays bigouden, première moitié du XXe siècle, enquête 2014, sans inventaire muséal distinct ; Joconde `M0205001087` : dessin de Pierre Cavellat de 1931–1934, droits réservés. |
| **Coiffe bretonne** | XIXe, XXe ; Bretagne, France | Joconde `M08460036946` : coiffe du 3e quart du XIXe siècle, inventaire `2017.5.7` ; Palissy `IM29005580`, `IM29005585`, `IM29005520` et `IM22008035` : Giz Fouen, Kapenn, Chikolodenn et coiffe de Ploeuc-sur-Lié, avec des notices d’inventaire et des localisations précises. |
| **Coiffe alsacienne** | Temps modernes, XIXe, XXe ; Alsace, France | Joconde `M0028002129`, `M0028001498`, `M0028001460` et `M0028002126` : bonnets du Ried, de Colmar, d’Andolsheim et de Pfaffenhoffen, avec datations et inventaires. Les publics ne sont pas déduits de ces notices. |
| **Coiffe poitevine (cayon)** | Temps modernes, XIXe ; Poitou, France | Joconde `M0846000951`, `M0846000961` et `M0846000958` : trois exemplaires de la Vienne, avec des parties d’origine et des reconstructions distinguées. Les publics ne sont pas déduits. |
| **Coiffe normande** | XIXe ; Normandie, France | Joconde `M0710000104`, `07250007363` et `07250007295` : trois exemplaires de la première moitié du XIXe siècle, avec des matières et des localisations distinctes. Les publics ne sont pas déduits. |
| **Coiffes représentées (sources iconographiques)** | Temps modernes, XIXe ; Corse, Guyane et Antilles selon les variantes | Joconde `04500031826`, `00640035311` et `00640030975` : dessin, chromolithographie et peinture. La famille n’a pas de territoire unique et ne documente pas d’objet textile. |
| **Coiffe mâconnaise** | XIXe, XXe ; Bourgogne, France | Joconde `01390017815`, `01390019553` et `01390019229` : types A, B atypique et C atypique, avec broderies blanches, dentelles et plis. Les publics ne sont pas déduits. |
| **Coiffe de l’Ain** | XIXe ; Ain / Pays de l’Ain, France | Joconde `0964-003803`, `0964-003802` et `0964-003783` : satin, mousseline, batiste de lin, broderie et dentelle, avec ruche et mentonnière selon les exemplaires. Seule la notice de femme mariée précise une catégorie de porteurs. |
| **Coiffe vendéenne** | XIXe, XXe ; Vendée, France | Joconde `M0846000933`, `M0846000939` et `M0846001370` : deux coiffes et un élément de claque, avec des localisations communales attestées. La cayenne de Fontenay-le-Comte est reconstituée et le troisième objet est un élément, pas une coiffe complète. |
| **Coiffe limousine** | XIXe ; Limousin, France | Joconde `M0846001437`, `M0846000935` et `M0846001438` : deux coiffes de Brive-la-Gaillarde et un élément de barbichet de Limoges. La notice de Brive-la-Gaillarde à grand devant indique qu’elle est d’origine ; le troisième objet est un élément, pas une coiffe complète. |
| **Béret** | XIXe, XXe, contemporain ; Béarn, France, Europe | Atelier-Musée du Chapeau : béret de conscrit de 1928, inventaire `97.11.292`. Cet exemplaire n’est pas spécifiquement un béret béarnais. |
| **Képi** | XIXe, XXe ; France, Europe | Joconde `M0144005156` : képi modèle 1867 de sous-lieutenant, 1867–1871, inventaire `96.2.194`. Ne suffit pas à dater tous les képis. |
| **Toque de cuisine** | XIXe, XXe, contemporain ; France, Europe | Atelier-Musée du Chapeau : toque de Jean-Paul Cartal de 1976, inventaire `2007.1.1`. N’établit pas une règle universelle de hauteur ou de grade. |

## 5. Inventaire des notices rattachées à une famille

| Notice | Famille | Période et territoire | Source et limites |
| --- | --- | --- | --- |
| **Giz Fouen** | `coiffe-bretonne` | XXe ; Bretagne, France | Palissy `IM29005580`, première moitié du XXe siècle, enquête 2015. Usages, outils et catégories non tous précisés ; illustration schématique. |
| **Bonnet à bec du Ried** | `coiffe-alsacienne` | XIXe ; Alsace, France | Joconde `M0028002129`, inventaire `2009.8.1`. Publics et usages non précisés ; illustration schématique. |
| **Bonnet à bord droit** | `coiffe-alsacienne` | XVIIIe–XIXe ; Alsace, France | Joconde `M0028001498`, inventaire `R.90.70`. Publics et usages non précisés ; illustration schématique. |
| **Béret de conscrit** | `beret` | XXe, 1928 ; territoire non précisé | Atelier-Musée du Chapeau, inventaire `97.11.292`. Jeunes gens, usages militaire et fête ; pas spécifiquement béarnais. |
| **Képi modèle 1867** | `kepi` | XIXe ; territoire non déduit | Joconde `M0144005156`, inventaire `96.2.194`. Militaires, usages militaire et professionnel ; illustration schématique. |
| **Toque de Jean-Paul Cartal** | `toque` | XXe, 1976 ; France | Atelier-Musée du Chapeau, inventaire `2007.1.1`. Cuisiniers, usage professionnel ; ne reproduit pas les signatures. |
| **Bonnet de nuit pour garçon** | `bonnet-nuit` | XIXe ; France, Europe | Joconde `M0846000865`, inventaires `1999.0.449`, `J.150`, `MC.1999.449`. Garçons ; usages non précisés ; illustration schématique. |
| **Chaperon liturgique de Saumur** | `chaperon` | Moyen Âge ; territoire non déduit | Joconde `M0759003208`, inventaires `919.13.3.149`, `Lair 591 E`, `Lair 652 E`. Usage religieux ; ne documente pas nécessairement le chaperon séculier. |
| **Chaperon sur le relief de Dijon** | `chaperon` | Moyen Âge ; France | Joconde `01380007058`, inventaire `Arb.1182`. Source iconographique représentant hommes et femmes ; pas un objet textile. |
| **Kapenn du Cap Sizun** | `coiffe-bretonne` | XXe ; Bretagne, France | Palissy `IM29005585`, première moitié du XXe siècle, enquête 2015. Notice d’inventaire localisée à Plogoff ; publics et usages non déduits. |
| **Chikolodenn du Léon** | `coiffe-bretonne` | XXe ; Bretagne, France | Palissy `IM29005520`, première moitié du XXe siècle, enquête 2014. Notice d’inventaire ; pratiques de relevé des barbes rapportées, catégories non déduites. |
| **Coiffe de Ploeuc-sur-Lié** | `coiffe-bretonne` | XXe ; Bretagne, France | Palissy `IM22008035`, première moitié du XXe siècle, enquête 2015. Notice d’inventaire ; rapprochement avec Lamballe présenté comme une hypothèse. |
| **Bonnet à bec d’Andolsheim** | `coiffe-alsacienne` | Temps modernes ; Alsace, France | Joconde `M0028001460`, inventaire `R.90.32`, 4e quart du XVIIIe siècle. Accessoire de mode ; publics et usages des filtres non précisés. |
| **Bonnet à bec de Pfaffenhoffen** | `coiffe-alsacienne` | XIXe ; Alsace, France | Joconde `M0028002126`, inventaire `2009.7.9`, 1er quart du XIXe siècle. Accessoire de mode ; publics et usages des filtres non précisés. |
| **Cayon de Saint-Pierre-de-Maillé** | `coiffe-poitevine` | XIXe ; Poitou, France | Joconde `M0846000951`, inventaires `1999.0.581`, `K.7`, `MC.1999.581`. Dessus d’origine et parties reconstituées distinguées ; publics non déduits. |
| **Cayon de Buxeuil** | `coiffe-poitevine` | XIXe ; Poitou, France | Joconde `M0846000961`, inventaires `1999.0.591`, `K.17`, `MC.1999.591`. Structure reconstituée et attribution d’atelier rapportée. |
| **Cayon de la Vienne** | `coiffe-poitevine` | Temps modernes, XIXe ; Poitou, France | Joconde `M0846000958`, inventaires `1999.0.588`, `K.14`, `MC.1999.588`. Port entre Saint-Pierre-de-Maillé et Saint-Savin ; parties reconstituées signalées. |
| **Coiffe de type normande** | `coiffe-normande` | XIXe ; Normandie, France | Joconde `M0710000104`, inventaire `2011.0.0021`. Lin bordé de petits plis ; lieu de fabrication et publics non déduits. |
| **Coiffe en mousseline et tulle** | `coiffe-normande` | XIXe ; Normandie, France | Joconde `07250007363`, inventaire `81.12 / MTAN`. Exécution en Normandie ; tête de présentation distinguée du textile. |
| **Bonnet rond de l’Eure** | `coiffe-normande` | XIXe ; Normandie, France | Joconde `07250007295`, inventaire `69.45 / MTAN`. Exécution dans l’Eure ; broderies et dentelle de Valenciennes. |
| **Portrait de femme corse** | `representations-coiffes` | XIXe ; Corse | Joconde `04500031826`, inventaire `LA 009.0.287`. Dessin représentant une femme corse avec une coiffe ; lieu de réalisation non précisé. |
| **La Créole de Cayenne** | `representations-coiffes` | XIXe ; Guyane | Joconde `00640035311`, inventaires `2003.4.208`, `L 492`. Chromolithographie d’une femme de Cayenne avec une coiffe ; pas un objet textile. |
| **Deux Antillaises** | `representations-coiffes` | Temps modernes ; Antilles | Joconde `00640030975`, inventaires `2003.4.32`, `L29`. Peinture de figures antillaises avec coiffes ; île non précisée. |
| **Coiffe mâconnaise type A** | `coiffe-macon` | XXe ; Bourgogne, France | Joconde `01390017815`, inventaire `84.78.4`. Saône-et-Loire ; broderie blanche de bouquets stylisés et trois brides. |
| **Coiffe mâconnaise type B atypique** | `coiffe-macon` | XIXe ; Bourgogne, France | Joconde `01390019553`, inventaire `89.70.329`. Création en Saône-et-Loire et utilisation à Tournus ; fleurs ajourées. |
| **Coiffe mâconnaise type C atypique** | `coiffe-macon` | XIXe ; Bourgogne, France | Joconde `01390019229`, inventaire `89.70.251`. Saône-et-Loire et Tournus ; bouquets ajourés, dentelle et deux brides. |
| **Coiffe en satin de Pont-de-Vaux** | `coiffe-ain` | XIXe ; Ain / Pays de l’Ain, France | Joconde `0964-003803`, inventaire `D 86.840`. Utilisation à Pont-de-Vaux ; satin et dentelle aux fuseaux. Publics et usages non déduits. |
| **Coiffe de femme mariée de Pont-de-Vaux** | `coiffe-ain` | XIXe ; Ain / Pays de l’Ain, France | Joconde `0964-003802`, inventaire `D 86.867`. Exécution à Pont-de-Vaux ; ruche prolongée en mentonnière, mousseline, broderie et dentelle. Femmes mariées attestées par la notice. |
| **Coiffe à ruche et mentonnière de l’Ain** | `coiffe-ain` | XIXe ; Ain / Pays de l’Ain, France | Joconde `0964-003783`, inventaire `D 86.841`. Utilisation dans l’Ain ; batiste de lin, ruche tuyautée et mentonnière boutonnée. Publics et usages non déduits. |
| **Coiffe de Luçon** | `coiffe-vendeenne` | XIXe, XXe ; Vendée, France | Joconde `M0846000933`, inventaires `1999.0.563`, `m.102`, `MC.1999.563`. Exécution à Luçon et utilisation au Boupère et Sainte-Hermine ; cayenne, caye et dentelle type guipure. |
| **Coiffe de Fontenay-le-Comte** | `coiffe-vendeenne` | XIXe ; Vendée, France | Joconde `M0846000939`, inventaires `1999.0.569`, `m.108`, `MC.1999.569`. Exécution à Fontenay-le-Comte ; cayenne matelassée explicitement reconstituée avec des matériaux modernes. |
| **Élément de claque de La Châtaigneraie** | `coiffe-vendeenne` | XIXe ; Vendée, France | Joconde `M0846001370`, inventaires `1999.0.1001`, `T.110`, `MC.1999.1001`. Partie dos et passe d’une coiffe nommée claque ; quatorze motifs brodés. Élément non complet. |
| **Coiffe barbichet de Brive-la-Gaillarde** | `coiffe-limousine` | XIXe ; Limousin, France | Joconde `M0846001437`, inventaires `1999.0.1068`, `T.177`, `MC.1999.1068`. Exécution à Brive-la-Gaillarde et utilisation dans le Limousin et la Corrèze ; mousseline brodée et modèles de jours cités. |
| **Coiffe de Brive-la-Gaillarde** | `coiffe-limousine` | XIXe ; Limousin, France | Joconde `M0846000935`, inventaires `1999.0.565`, `m.104`, `MC.1999.565`. Grand devant et partie dos brodé ; la notice indique que la coiffe est d’origine. |
| **Élément de barbichet de Limoges** | `coiffe-limousine` | XIXe ; Limousin, France | Joconde `M0846001438`, inventaires `1999.0.1069`, `T.178`, `MC.1999.1069`. Partie avant d’une coiffe nommée barbichet, en mousseline brodée bordée de dentelle. Élément non complet. |

## 6. Registre des sources précises ajoutées

| Clé dans `sources.ts` | Référence / datation / inventaire | URL |
| --- | --- | --- |
| `bonnetNuitChatellerault` | Joconde `M0846000865` ; XIXe ; `1999.0.449`, `J.150`, `MC.1999.449` | https://pop.culture.gouv.fr/notice/joconde/M0846000865 |
| `beretConscrit` | 1928 ; inventaire `97.11.292` | https://www.ateliermuseeduchapeau.com/collection/beret-de-conscrit/ |
| `kepiNuits` | Joconde `M0144005156` ; 1867–1871 ; inventaire `96.2.194` | https://pop.culture.gouv.fr/notice/joconde/M0144005156 |
| `toqueCuisinier` | 1976 ; inventaire `2007.1.1` | https://www.ateliermuseeduchapeau.com/collection/toque-de-cuisinier/ |
| `chaperonSaumur` | Joconde `M0759003208` ; 4e quart du XVe ; `919.13.3.149`, `Lair 591 E`, `Lair 652 E` | https://pop.culture.gouv.fr/notice/joconde/M0759003208 |
| `chaperonDijon` | Joconde `01380007058` ; XIVe ; inventaire `Arb.1182` | https://pop.culture.gouv.fr/notice/joconde/01380007058 |
| `coiffePsautier` | Enluminures `INI-D-76652` ; XIIIe–XIVe ; Abbeville, BM `003` | https://pop.culture.gouv.fr/notice/enluminures/INI-D-76652 |
| `coiffeUnterlindenRied` | Joconde `M0028002129` ; 1er quart du XIXe ; inventaire `2009.8.1` | https://pop.culture.gouv.fr/notice/joconde/M0028002129 |
| `coiffeUnterlindenBordDroit` | Joconde `M0028001498` ; XVIIIe–XIXe ; inventaire `R.90.70` | https://pop.culture.gouv.fr/notice/joconde/M0028001498 |
| `bigoudenPalissy` | Palissy `IM29005540` ; première moitié du XXe ; enquête 2014 | https://www.pop.culture.gouv.fr/notice/palissy/IM29005540 |
| `bigoudenDessin` | Joconde `M0205001087` ; 1931–1934 ; inventaires `1994.5.34`, `94.5.34` | https://www.pop.culture.gouv.fr/notice/joconde/M0205001087 |
| `coiffeBretonneChatellerault` | Joconde `M08460036946` ; 3e quart du XIXe ; inventaire `2017.5.7` | https://www.pop.culture.gouv.fr/notice/joconde/M08460036946 |
| `coiffeRosporden` | Palissy `IM29005580` ; première moitié du XXe ; enquête 2015 | https://www.pop.culture.gouv.fr/notice/palissy/IM29005580 |
| `coiffeKapenn` | Palissy `IM29005585` ; première moitié du XXe ; enquête 2015 | https://pop.culture.gouv.fr/notice/palissy/IM29005585 |
| `coiffeChikolodenn` | Palissy `IM29005520` ; première moitié du XXe ; enquête 2014 | https://pop.culture.gouv.fr/notice/palissy/IM29005520 |
| `coiffePloeuc` | Palissy `IM22008035` ; première moitié du XXe ; enquête 2015 | https://pop.culture.gouv.fr/notice/palissy/IM22008035 |
| `coiffeAndolsheim` | Joconde `M0028001460` ; 4e quart du XVIIIe ; inventaire `R.90.32` | https://pop.culture.gouv.fr/notice/joconde/M0028001460 |
| `coiffePfaffenhoffen` | Joconde `M0028002126` ; 1er quart du XIXe ; inventaire `2009.7.9` | https://pop.culture.gouv.fr/notice/joconde/M0028002126 |
| `cayonSaintPierre` | Joconde `M0846000951` ; seconde moitié du XIXe ; inventaires `1999.0.581`, `K.7`, `MC.1999.581` | https://pop.culture.gouv.fr/notice/joconde/M0846000951 |
| `cayonBuxeuil` | Joconde `M0846000961` ; XIXe ; inventaires `1999.0.591`, `K.17`, `MC.1999.591` | https://pop.culture.gouv.fr/notice/joconde/M0846000961 |
| `cayonVienne` | Joconde `M0846000958` ; 4e quart du XVIIIe et première moitié du XIXe ; inventaires `1999.0.588`, `K.14`, `MC.1999.588` | https://pop.culture.gouv.fr/notice/joconde/M0846000958 |
| `normandeLinen` | Joconde `M0710000104` ; première moitié du XIXe ; inventaire `2011.0.0021` | https://pop.culture.gouv.fr/notice/joconde/M0710000104 |
| `normandeMousseline` | Joconde `07250007363` ; première moitié du XIXe ; inventaire `81.12 / MTAN` | https://pop.culture.gouv.fr/notice/joconde/07250007363 |
| `bonnetRondEure` | Joconde `07250007295` ; première moitié du XIXe ; inventaire `69.45 / MTAN` | https://pop.culture.gouv.fr/notice/joconde/07250007295 |
| `portraitCorse` | Joconde `04500031826` ; XIXe ; inventaire `LA 009.0.287` | https://pop.culture.gouv.fr/notice/joconde/04500031826 |
| `creoleCayenne` | Joconde `00640035311` ; 2e quart du XIXe ; inventaires `2003.4.208`, `L 492` | https://pop.culture.gouv.fr/notice/joconde/00640035311 |
| `deuxAntillaises` | Joconde `00640030975` ; XVIIIe ; inventaires `2003.4.32`, `L29` | https://pop.culture.gouv.fr/notice/joconde/00640030975 |
| `maconTypeA` | Joconde `01390017815` ; 1er quart du XXe ; inventaire `84.78.4` | https://pop.culture.gouv.fr/notice/joconde/01390017815 |
| `maconTypeB` | Joconde `01390019553` ; 4e quart du XIXe ; inventaire `89.70.329` | https://pop.culture.gouv.fr/notice/joconde/01390019553 |
| `maconTypeC` | Joconde `01390019229` ; 4e quart du XIXe ; inventaire `89.70.251` | https://pop.culture.gouv.fr/notice/joconde/01390019229 |
| `ainSatin` | Joconde `0964-003803` ; XIXe ; inventaire `D 86.840` | https://pop.culture.gouv.fr/notice/joconde/0964-003803 |
| `ainMariee` | Joconde `0964-003802` ; XIXe ; inventaire `D 86.867` | https://pop.culture.gouv.fr/notice/joconde/0964-003802 |
| `ainRuche` | Joconde `0964-003783` ; XIXe ; inventaire `D 86.841` | https://pop.culture.gouv.fr/notice/joconde/0964-003783 |
| `vendeeLucon` | Joconde `M0846000933` ; 4e quart du XIXe et 1er quart du XXe ; inventaires `1999.0.563`, `m.102`, `MC.1999.563` | https://pop.culture.gouv.fr/notice/joconde/M0846000933 |
| `vendeeFontenay` | Joconde `M0846000939` ; 1er quart du XIXe ; inventaires `1999.0.569`, `m.108`, `MC.1999.569` | https://pop.culture.gouv.fr/notice/joconde/M0846000939 |
| `vendeeClaque` | Joconde `M0846001370` ; 2e moitié du XIXe ; inventaires `1999.0.1001`, `T.110`, `MC.1999.1001` | https://pop.culture.gouv.fr/notice/joconde/M0846001370 |
| `limousinBarbichet` | Joconde `M0846001437` ; 2e moitié du XIXe ; inventaires `1999.0.1068`, `T.177`, `MC.1999.1068` | https://pop.culture.gouv.fr/notice/joconde/M0846001437 |
| `limousinBrive` | Joconde `M0846000935` ; XIXe ; inventaires `1999.0.565`, `m.104`, `MC.1999.565` | https://pop.culture.gouv.fr/notice/joconde/M0846000935 |
| `limousinElement` | Joconde `M0846001438` ; 2e moitié du XIXe ; inventaires `1999.0.1069`, `T.178`, `MC.1999.1069` | https://pop.culture.gouv.fr/notice/joconde/M0846001438 |

Les huit autres définitions de sources sont des portails institutionnels ou des points d’entrée de recherche : Cluny, Gallica, Musée de Bretagne, Musées de Strasbourg, POP, Musée de l’Armée, quai Branly et Arts et Métiers.

## 7. Règles documentaires non négociables

1. Une coiffe publiée doit avoir une image locale, un texte alternatif, une légende, un crédit connu et un statut d’utilisation.
2. Une illustration générée ou une reconstitution doit être explicitement présentée comme telle ; elle ne constitue jamais une preuve historique.
3. Ne pas inventer les dates, les régions, les techniques, les sources, les auteurs ou les licences.
4. Distinguer les faits attestés, les hypothèses et les reconstitutions ; signaler les incertitudes.
5. Privilégier les musées, bibliothèques, archives, collections numérisées et publications spécialisées.
6. Ne pas prétendre que le catalogue est exhaustif tant que cette exhaustivité n’est pas vérifiable.
7. Ne pas utiliser une image de collection sans vérifier ses droits, son crédit et sa licence.
8. Ne pas laisser une image générique ou un placeholder à la place d’une image de coiffe.

## 8. Commandes de vérification et CI

```bash
npm ci
npm run typecheck
npm run validate:data
npm run build
npm run preview
```

La CI GitHub Actions est définie dans `.github/workflows/ci.yml`. Elle exécute le typecheck, la validation des données et le build de production sur les pull requests et les pushes vers `main`.

Vérifications automatisées réalisées lors du dernier contrôle :

- `npm run typecheck` : réussi ;
- `npm run validate:data` : réussi, 51 coiffes, 17 termes, 12 articles ;
- `npm run build` : réussi ;
- contrôle des relations : 16 familles et 35 notices rattachées à une famille ;
- contrôle bidirectionnel notices ↔ glossaire ↔ articles : réussi, sans erreur.

Les tests manuels de clavier, de persistance des favoris et de parcours hors ligne ne sont pas documentés comme réalisés ; ils restent à effectuer dans le navigateur.

## 9. Limites connues

- le catalogue n’est pas exhaustif pour la France entière ;
- les régions et périodes renseignées sont inégales et certaines cases sont volontairement vides ;
- plusieurs notices de variantes n’ont pas de publics, usages, outils ou pratiques attestés ;
- certaines sources sont iconographiques, liturgiques ou des notices d’inventaire plutôt que des objets textiles ;
- les illustrations sont des reconstitutions originales sans licence renseignée ;
- aucune relecture experte n’a encore été réalisée ;
- le hors ligne est disponible après le premier chargement et l’enregistrement du service worker ;
- les liens externes vers les sources nécessitent une connexion ;
- les favoris sont locaux à l’appareil et ne sont pas synchronisés ;
- les changements postérieurs à `v0.2.0` ne sont pas inclus dans une nouvelle release.

## 10. Prochaines étapes

1. **Définir la matrice de couverture** régions × périodes, en incluant les outre-mer et en distinguant les données attestées des cases encore vides.
2. **Continuer région par région** : les vagues régionales et iconographiques ont enrichi le catalogue ; poursuivre ces pilotes, puis couvrir les autres régions métropolitaines et les outre-mer.
3. **Avancer dans chaque région par périodes** : Moyen Âge, Temps modernes, XIXe, XXe et contemporain, sans déduire une absence historique d’une case vide.
4. **Ajouter les variantes locales** avec `familleId`, `varianteLocale`, une source précise et des liens glossaire/encyclopédie cohérents.
5. **Documenter les pratiques et catégories de porteurs** uniquement lorsque la source les atteste, en conservant les formulations sources et les incertitudes, et en harmonisant les vocabulaires sans effacer les termes sources.
6. **Traiter les illustrations** : obtenir des images authentiques avec droits, crédit et licence vérifiés, ou conserver des reconstitutions explicitement signalées sans les présenter comme des documents historiques.
7. **Compléter les objets textile médiévaux** et les notices d’objets autonomes lorsque des sources accessibles le permettent ; ne pas transformer une enluminure non illustrée en preuve visuelle.
8. **Renforcer les contrôles** : couverture région × période, images, familles, sources, liens inverses et tests de navigation.
9. **Effectuer les tests manuels** de clavier, de favoris et de hors ligne dans le navigateur.
10. **Faire relire le catalogue par des spécialistes** avant toute revendication d’exhaustivité, puis préparer une nouvelle version, un tag et une release si nécessaire.
11. **Mettre à jour la documentation à chaque vague** : compteurs, inventaire des notices, sources, limites, `README.md`, `CONTEXT.md` et `CHANGELOG.md`.
12. **Finaliser le workflow Git** : vérifier les tests et la CI, fusionner sur `main` si nécessaire, committer et pousser les changements validés.

## 11. Documents de référence

- [README.md](README.md) : présentation, démarrage, modèle de données et guide d’enrichissement.
- [CHANGELOG.md](CHANGELOG.md) : historique des versions et des évolutions.
- `src/data/coiffes.ts` : notices et relations famille/variante.
- `src/data/sources.ts` : sources et métadonnées documentaires.
- `src/types.ts` : modèles TypeScript partagés.
- `scripts/validate-data.mjs` : contrôles automatiques.
