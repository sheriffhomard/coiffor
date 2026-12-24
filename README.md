# 👒 Coiffes de France

> 🧭 **Explorer les coiffes et couvre-chefs portés en France, du Moyen Âge à aujourd’hui.**
>
> 🏛️ Une application web progressive patrimoniale, historique, culturelle et éducative — pas un service de coiffure à vocation commerciale.

![CI](https://github.com/sheriffhomard/coiffor/actions/workflows/ci.yml/badge.svg)

> ⚠️ **Prototype documentaire non exhaustif à l’échelle de toute la France.** Les notices sont des amorces sourcées, pas un inventaire complet de toutes les coiffes, régions, périodes, variantes ou pratiques.
>
> 🖼️ **Illustrations :** les images locales sont des reconstitutions ou reconstitutions schématiques originales. Leur licence n’est pas renseignée pour le moment ; leur statut d’utilisation est affiché dans les fiches.

## 📖 Sommaire

- [🚀 Démarrage](#demarrage)
- [📊 État actuel](#etat-actuel)
- [✨ Fonctionnalités](#fonctionnalites)
- [🗂️ Structure du projet](#structure)
- [🧱 Modèle de données](#modele-de-donnees)
- [🛠️ Enrichir le catalogue](#enrichissement)
- [🗺️ Feuille de route](#feuille-de-route)
- [💾 Favoris et hors ligne](#favoris)
- [⚠️ Règles documentaires](#regles)
- [✅ Vérifications](#verification)
- [📄 Documents associés](#documents)

<a id="presentation"></a>
## 🏛️ Pourquoi ce projet ?

Coiffes de France documente les coiffes féminines, masculines et portées par tous les genres : coiffes régionales, quotidien, fêtes, cérémonies, rituels, usages professionnels, militaires, religieux ou symboliques.

Le catalogue couvre aussi, lorsque les sources le permettent, les variantes de noms, les matériaux, les techniques de coupe, de modelage et de façonnage, les outils, les gestes et les pratiques d’entretien.

<a id="etat-actuel"></a>
## 📊 État actuel

| 📚 Contenu | Volume / état |
| --- | --- |
| 🗂️ Notices de coiffes | **51** : 16 familles et 35 notices rattachées à une famille |
| 🔤 Entrées de glossaire | **17** |
| 📖 Articles de petite encyclopédie | **12** |
| 🖼️ Illustrations vectorielles locales | **51** |
| 🔗 Définitions de sources | **47**, dont **39 notices précises** avec datation et inventaire/cote ou référence |
| 🗺️ Régions renseignées | Île-de-France, Europe, France, Bretagne, Alsace, Béarn, Poitou, Normandie, Corse, Guyane, Antilles, Bourgogne, Ain / Pays de l’Ain, Vendée, Limousin — **couverture non exhaustive** |
| ⏳ Périodes représentées | Moyen Âge, Temps modernes, XIXe siècle, XXe siècle, période contemporaine — couverture inégale |
| 📦 Release GitHub | `v0.2.0` publiée ; les changements postérieurs ne constituent pas une nouvelle release |

### 🆕 Variantes et notices ajoutées

- 🧵 **Giz Fouen** — notice Palissy `IM29005580`, groupe de Rosporden ;
- 🧵 **Bonnet à bec du Ried** — notice Joconde `M0028002129` ;
- 🧵 **Bonnet à bord droit** — notice Joconde `M0028001498` ;
- 🎩 **Béret de conscrit (1928)** — inventaire `97.11.292` ;
- 🎖️ **Képi modèle 1867** — notice Joconde `M0144005156`, inventaire `96.2.194` ;
- 👨‍🍳 **Toque de Jean-Paul Cartal (1976)** — inventaire `2007.1.1` ;
- 🌙 **Bonnet de nuit pour garçon** — notice Joconde `M0846000865` ;
- ⛪ **Chaperon liturgique de Saumur** — notice Joconde `M0759003208` ;
- 🪨 **Chaperon sur le relief de Dijon** — notice Joconde `01380007058`, source iconographique ;
- 🧵 **Kapenn du Cap Sizun** — notice Palissy `IM29005585`, première moitié du XXe siècle ;
- 🧵 **Chikolodenn du Léon** — notice Palissy `IM29005520`, première moitié du XXe siècle ;
- 🧵 **Coiffe de Ploeuc-sur-Lié** — notice Palissy `IM22008035`, première moitié du XXe siècle ;
- 🎀 **Bonnet à bec d’Andolsheim** — notice Joconde `M0028001460`, 4e quart du XVIIIe siècle ;
- 🎀 **Bonnet à bec de Pfaffenhoffen** — notice Joconde `M0028002126`, 1er quart du XIXe siècle ;
- 🧵 **Coiffe poitevine (cayon)** — famille documentaire reliée aux notices Joconde `M0846000951`, `M0846000961` et `M0846000958` ;
- 🧵 **Cayon de Saint-Pierre-de-Maillé** — seconde moitié du XIXe siècle ;
- 🧵 **Cayon de Buxeuil** — XIXe siècle ;
- 🧵 **Cayon de la Vienne** — 4e quart du XVIIIe siècle et première moitié du XIXe siècle ;
- 🧵 **Coiffe normande** — famille documentaire reliée aux notices Joconde `M0710000104`, `07250007363` et `07250007295` ;
- 🧵 **Coiffe de type normande** — première moitié du XIXe siècle ;
- 🧵 **Coiffe en mousseline et tulle** — première moitié du XIXe siècle ;
- 🧵 **Bonnet rond de l’Eure** — première moitié du XIXe siècle ;
- 🖼️ **Coiffes représentées (sources iconographiques)** — famille distincte des objets textiles ;
- 🖼️ **Portrait de femme corse** — Joconde `04500031826`, XIXe siècle ;
- 🖼️ **La Créole de Cayenne** — Joconde `00640035311`, 2e quart du XIXe siècle ;
- 🖼️ **Deux Antillaises** — Joconde `00640030975`, XVIIIe siècle ;
- 🧵 **Coiffe mâconnaise** — famille documentaire reliée aux notices Joconde `01390017815`, `01390019553` et `01390019229` ;
- 🧵 **Coiffe mâconnaise type A** — 1er quart du XXe siècle ;
- 🧵 **Coiffe mâconnaise type B atypique** — 4e quart du XIXe siècle ;
- 🧵 **Coiffe mâconnaise type C atypique** — 4e quart du XIXe siècle.
- 🧵 **Coiffe de l’Ain** — famille documentaire reliée aux notices Joconde `0964-003803`, `0964-003802` et `0964-003783` ;
- 🧵 **Coiffe en satin de Pont-de-Vaux** — XIXe siècle, inventaire `D 86.840` ;
- 🧵 **Coiffe de femme mariée de Pont-de-Vaux** — XIXe siècle, inventaire `D 86.867` ;
- 🧵 **Coiffe à ruche et mentonnière de l’Ain** — XIXe siècle, inventaire `D 86.841` ;
- 🧵 **Coiffe vendéenne** — famille documentaire reliée aux notices Joconde `M0846000933`, `M0846000939` et `M0846001370` ;
- 🧵 **Coiffe de Luçon** — 4e quart du XIXe siècle et 1er quart du XXe siècle, inventaire `1999.0.563` ;
- 🧵 **Coiffe de Fontenay-le-Comte** — 1er quart du XIXe siècle, inventaire `1999.0.569`, cayenne reconstituée signalée ;
- 🧵 **Élément de claque de La Châtaigneraie** — 2e moitié du XIXe siècle, inventaire `1999.0.1001`, élément et non coiffe complète ;
- 🧵 **Coiffe limousine** — famille documentaire reliée aux notices Joconde `M0846001437`, `M0846000935` et `M0846001438` ;
- 🧵 **Coiffe barbichet de Brive-la-Gaillarde** — 2e moitié du XIXe siècle, inventaire `1999.0.1068` ;
- 🧵 **Coiffe de Brive-la-Gaillarde** — XIXe siècle, inventaire `1999.0.565`, notice d’origine ;
- 🧵 **Élément de barbichet de Limoges** — 2e moitié du XIXe siècle, inventaire `1999.0.1069`, élément et non coiffe complète.

Les notices ont été reliées à des sources datées et identifiables, avec leurs limites. Certaines sources sont des objets textiles, d’autres des notices d’inventaire, des sculptures, des dessins ou des enluminures : elles ne sont pas interchangeables.

<a id="demarrage"></a>
## 🚀 Démarrage

La stack privilégie la simplicité et la maintenabilité :

- ⚛️ React 19 et TypeScript strict
- ⚡ Vite
- 🧭 React Router
- 📱 `vite-plugin-pwa` et Workbox
- 💅 CSS responsive, navigation clavier et styles de focus visibles
- 🖼️ Images SVG locales avec lazy loading
- 💾 Favoris dans `localStorage`, sans compte ni backend

### Installation

```bash
npm ci
npm run dev
```

Ouvrir l’URL indiquée par Vite, généralement `http://localhost:5173`.

### Commandes utiles

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Lancer le serveur de développement |
| `npm run typecheck` | Vérifier les types TypeScript |
| `npm run validate:data` | Contrôler les notices, les images, les familles et les liens entre données |
| `npm run build` | Compiler la PWA de production dans `dist/` |
| `npm run preview` | Prévisualiser le build de production |

<a id="fonctionnalites"></a>
## ✨ Fonctionnalités

| Icône | Fonctionnalité |
| --- | --- |
| 🗂️ | Catalogue en cartes avec image obligatoire |
| 🔍 | Recherche insensible aux accents sur les noms, variantes, régions, périodes, publics, usages, matériaux, techniques et descriptions |
| 🎛️ | Filtres par période, région, usage, catégorie de porteurs, type, matériau et technique |
| 🔗 | Relations famille ↔ variantes locales visibles dans les fiches |
| ↕️ | Tri alphabétique ou chronologique |
| 📄 | Fiches détaillées avec datation, territoires, publics, usages, fabrication, outils, pratiques, incertitudes, sources et liens |
| ⏳ | Frise chronologique du Moyen Âge à aujourd’hui |
| 🗺️ | Parcours par territoire |
| 🔤 | Glossaire relié aux coiffes et aux articles |
| 📖 | Encyclopédie reliée aux coiffes, au glossaire et aux sources |
| ❤️ | Favoris persistants sur l’appareil |
| 📱 | Installation PWA et utilisation hors ligne après le premier chargement |

<a id="structure"></a>
## 🗂️ Structure du projet

```text
src/
  components/       composants d’interface réutilisables
  context/          favoris et stockage local
  data/             notices, glossaire, articles, références et sources
  pages/            catalogue, fiches et pages thématiques
  types.ts          modèles TypeScript partagés
  styles.css        direction visuelle et responsive
public/
  images/           51 illustrations SVG locales
  icons/            icônes de l’application installable
scripts/
  validate-data.mjs contrôle automatique des données
.github/workflows/
  ci.yml            typecheck, validation des données et build CI
```

<a id="modele-de-donnees"></a>
## 🧱 Modèle de données

### 🗂️ Notices et familles

L’interface `Coiffe` de `src/types.ts` permet de distinguer :

- une **famille** ou une notice générale, sans `familleId` ;
- une **variante locale**, avec `familleId` et `varianteLocale` ;
- les périodes, territoires, publics et usages attestés, sans les déduire lorsque la source ne les donne pas.

### 🔗 Sources

Une source peut contenir :

- `titre` : titre exact de la page ou de la notice ;
- `institution` : musée, bibliothèque, archive ou organisme ;
- `url` : adresse stable et vérifiable ;
- `note` : nature de la source et limite documentaire ;
- `date` : datation de l’objet ou date de publication ;
- `inventaire` : numéro d’inventaire ou cote de collection ;
- `reference` : identifiant de notice Joconde, Enluminures, Palissy, etc.

### 🖼️ Images

Exemple de métadonnées d’image :

```ts
image: {
  src: '/images/ma-coiffe.svg',
  alt: 'Description visuelle précise de la coiffe et de son illustration.',
  legende: 'Nom de la coiffe — reconstitution illustrative.',
  credit: 'Nom de l’auteur ou de l’institution, si connu.',
  sourceUrl: undefined,
  licence: null,
  statutUtilisation: 'Reconstitution originale sans licence renseignée pour le moment. Statut d’utilisation : usage illustratif uniquement ; ne constitue pas un document historique.'
}
```

`sourceUrl` est facultatif. Ne copier jamais une licence ou une source d’exemple sans vérifier la notice réelle.

> 🚨 **Reconstitution illustrative, ne constitue pas un document historique.**
>
> Ne jamais présenter une image générée ou une reconstitution comme une preuve historique. Ne pas publier de fiche sans image, sans alt, sans crédit connu et sans statut d’utilisation clair.

<a id="enrichissement"></a>
## 🛠️ Enrichir le catalogue

L’enrichissement se fait progressivement, sans simuler une exhaustivité.

### 🖼️ Ajouter une coiffe ou une variante

1. Créer ou choisir une image locale dans `public/images/`, avec un texte alternatif descriptif.
2. Ajouter une entrée typée dans `src/data/coiffes.ts` en respectant `src/types.ts`.
3. Renseigner au minimum :
   - `id`, `slug`, `nom` et `variantes` ;
   - pour une variante locale : `familleId` et `varianteLocale` ;
   - `type`, `periodes`, `datation`, `datationDebut` et `datationFin` ;
   - `regions`, `publics` et `usages` ;
   - `description` et `descriptionHistorique` ;
   - `materiaux`, `fabrication`, `techniques`, `outils` et `pratiques` ;
   - `incertitudes` pour signaler ce qui n’est pas attesté ;
   - `image` avec `src`, `alt`, `legende`, `credit`, `licence` et `statutUtilisation` ;
   - `sources`, `glossaireIds` et `encyclopedieIds`.
4. Vérifier que chaque identifiant de glossaire et d’encyclopédie existe.
5. Lancer `npm run typecheck`, `npm run validate:data` puis `npm run build`.

### 🔗 Ajouter une source

Les sources sont centralisées dans `src/data/sources.ts` pour les portails communs, ou déclarées directement dans la propriété `sources` d’une notice.

Privilégier les musées, bibliothèques, archives, collections numérisées et publications spécialisées. Ne pas inventer une référence. Si seule une page générale est connue, l’indiquer explicitement comme point d’entrée de recherche. Une notice iconographique doit être distinguée d’un objet textile conservé.

### 🔤 Ajouter une entrée de glossaire

Ajouter un objet à `src/data/glossaire.ts` en respectant `GlossaireEntry` :

```ts
{
  id: 'identifiant-stable',
  terme: 'Terme affiché',
  definition: 'Définition sourcée et prudente.',
  coiffeIds: ['identifiant-de-coiffe'],
  articleIds: ['identifiant-de-l-article']
}
```

Puis relier la coiffe dans son tableau `glossaireIds`. Les liens sont générés automatiquement. Prévoir une définition qui distingue les faits attestés des hypothèses.

### 📖 Ajouter un article de l’encyclopédie

Ajouter une entrée à `src/data/encyclopedie.ts` en respectant `ArticleEncyclopedie` : `id`, `slug`, `titre`, `resume`, `paragraphs`, `coiffeIds`, `glossaireIds` et `sources`.

Relier ensuite l’identifiant de l’article dans les notices concernées avec `encyclopedieIds`, et mettre à jour les liens inverses.

<a id="feuille-de-route"></a>
## 🗺️ Feuille de route

1. **Définir la couverture visée** : matrice régions × périodes, en incluant les outre-mer et en distinguant les territoires réellement documentés des cases encore vides.
2. **Continuer région par région** : les vagues régionales et iconographiques ont enrichi le catalogue ; poursuivre ces pilotes, puis couvrir les autres régions métropolitaines et les outre-mer.
3. **Dans chaque région, avancer par périodes** : Moyen Âge, Temps modernes, XIXe, XXe et contemporain, sans supposer qu’une case vide signifie une absence historique.
4. **Ajouter les variantes locales** avec `familleId`, `varianteLocale`, une source précise et des liens glossaire/encyclopédie cohérents.
5. **Documenter les pratiques et les catégories de porteurs** uniquement lorsque la source les atteste ; conserver les formulations sources et les incertitudes.
6. **Traiter les illustrations** : obtenir des images authentiques avec droits, crédit et licence vérifiés, ou conserver des reconstitutions explicitement signalées sans les présenter comme des documents historiques.
7. **Renforcer les contrôles** : couverture région × période, images, familles, sources, liens inverses et tests de navigation.
8. **Faire relire le catalogue par des spécialistes** avant toute revendication d’exhaustivité, puis préparer une nouvelle version, un tag et une release si nécessaire.

<a id="favoris"></a>
## 💾 Favoris et hors ligne

Les favoris sont enregistrés sous la clé `coiffes-de-france:favoris` dans le stockage local du navigateur. Ils ne sont pas synchronisés entre appareils.

Pour tester le mode hors ligne :

1. Lancer `npm run build` et `npm run preview`.
2. Ouvrir l’application une première fois en ligne.
3. Attendre l’enregistrement du service worker.
4. Couper le réseau puis recharger une page déjà visitée ou naviguer dans l’application.

Le service worker précharge les fichiers de l’application et les images locales. Les liens externes vers les sources nécessitent une connexion.

<a id="regles"></a>
## ⚠️ Règles documentaires

- 🤝 Distinguer les faits attestés, les hypothèses et les reconstitutions.
- 🕵️ Signaler les incertitudes dans le contenu.
- 🏛️ Privilégier les sources institutionnelles et identifiables.
- 🚫 Ne pas inventer les informations historiques, les dates, les régions, les techniques, les sources, les auteurs ou les licences.
- 🖼️ Ne pas laisser d’image cassée, générique ou de placeholder à la place de l’image d’une coiffe.
- 📜 Rendre les crédits, les sources et les statuts d’utilisation visibles.
- 🔒 Ne copier une image de collection que si ses droits et son utilisation sont vérifiés.

<a id="verification"></a>
## ✅ Vérifications

Commandes de vérification :

```bash
npm ci
npm run typecheck
npm run validate:data
npm run build
npm run preview
```

Avant de publier :

- `npm run typecheck` et `npm run build` passent ;
- `npm run validate:data` ne signale aucune image manquante, famille inconnue ou référence orpheline ;
- toutes les images locales existent et ont un texte alternatif ;
- aucune reconstitution n’est présentée comme un document historique ;
- les crédits, sources et statuts d’utilisation sont visibles ;
- toute source identifiée par une référence ou un inventaire a une datation, et toute licence non renseignée est explicitée dans le statut d’utilisation ;
- la recherche, les filtres, les fiches, la frise, les territoires, le glossaire et l’encyclopédie sont navigables au clavier ;
- les favoris persistent après rechargement ;
- le manifeste, les icônes et le service worker sont présents dans `dist/` ;
- le parcours hors ligne est testé sur le serveur de prévisualisation.

La CI GitHub Actions exécute le typecheck, la validation des données et le build de production. Les tests manuels de clavier, de favoris et de hors ligne restent à vérifier dans le navigateur.

<a id="documents"></a>
## 📄 Documents associés

- [🧭 CONTEXT.md](CONTEXT.md) — état détaillé, architecture, sources, limites et prochaines étapes.
- [📼 CHANGELOG.md](CHANGELOG.md) — historique des versions et des évolutions.
