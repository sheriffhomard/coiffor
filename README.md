# 👒 Coiffes de France

> 🧭 **Explorer les coiffes et couvre-chefs portés en France, du Moyen Âge à aujourd’hui.**
>
> 🏛️ Une application web progressive patrimoniale, historique, culturelle et éducative — pas un service de coiffure commerciale.

![CI](https://github.com/sheriffhomard/coiffor/actions/workflows/ci.yml/badge.svg)

> ⚠️ **Prototype documentaire non exhaustif.** Les notices sont des amorces à enrichir avec des notices d’objets précises. Les illustrations sont des reconstitutions originales, clairement identifiées comme telles.

## 📖 Sommaire

- [🚀 Démarrage](#demarrage)
- [✨ Fonctionnalités](#fonctionnalites)
- [🗂️ Structure du projet](#structure)
- [🛠️ Enrichir le catalogue](#enrichissement)
- [💾 Favoris et hors ligne](#favoris)
- [⚠️ Règles documentaires](#regles)
- [✅ Vérifications](#verification)
- [📄 Documents associés](#documents)

<a id="presentation"></a>
## 🏛️ Pourquoi ce projet ?

Coiffes de France documente les coiffes féminines, masculines et portées par tous les genres : coiffes régionales, quotidien, fêtes, cérémonies, rituels, usages professionnels, militaires, religieux ou symboliques.

Le catalogue couvre aussi, lorsque les sources le permettent, les variantes de noms, les matériaux, les techniques de coupe, de modelage et de façonnage, les outils, les gestes et les pratiques d’entretien.

| 📚 Contenu initial | Volume |
| --- | ---: |
| 🗂️ Notices de coiffes illustrées | 9 |
| 🔤 Entrées de glossaire | 11 |
| 📖 Articles de petite encyclopédie | 5 |
| 🖼️ Illustrations vectorielles locales | 9 |

## 🚀 Démarrage

<a id="demarrage"></a>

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
| `npm run validate:data` | Contrôler les notices, les images et les liens entre données |
| `npm run build` | Compiler la PWA de production dans `dist/` |
| `npm run preview` | Prévisualiser le build de production |

## ✨ Fonctionnalités

<a id="fonctionnalites"></a>

| Icône | Fonctionnalité |
| --- | --- |
| 🗂️ | Catalogue en cartes avec image obligatoire |
| 🔍 | Recherche insensible aux accents sur les noms, variantes, régions, périodes, matériaux, techniques et descriptions |
| 🎛️ | Filtres par période, région, usage, type, matériau et technique |
| ↕️ | Tri alphabétique ou chronologique |
| 📄 | Fiches détaillées avec datation, territoires, publics, usages, fabrication, outils, pratiques, incertitudes, sources et liens |
| ⏳ | Frise chronologique du Moyen Âge à aujourd’hui |
| 🗺️ | Parcours par territoire |
| 🔤 | Glossaire relié aux coiffes et aux articles |
| 📖 | Encyclopédie reliée aux coiffes, au glossaire et aux sources |
| ❤️ | Favoris persistants sur l’appareil |
| 📱 | Installation PWA et utilisation hors ligne après le premier chargement |

## 🗂️ Structure du projet

<a id="structure"></a>

```text
src/
  components/       composants d’interface réutilisables
  context/          favoris et stockage local
  data/             notices, glossaire, articles, références et sources
  pages/            catalogue, fiches et pages thématiques
  types.ts          modèles TypeScript partagés
  styles.css        direction visuelle et responsive
public/
  images/           illustrations locales
  icons/            icônes de l’application installable
scripts/
  validate-data.mjs contrôle automatique des données
.github/workflows/
  ci.yml            typecheck, validation des données et build CI
```

## 🛠️ Enrichir le catalogue

<a id="enrichissement"></a>

L’enrichissement se fait progressivement, sans simuler une exhaustivité.

### 🖼️ Ajouter une coiffe

1. Créer une image locale dans `public/images/`, par exemple `public/images/ma-coiffe.svg`.
2. Optimiser le fichier pour le web et prévoir un texte alternatif descriptif.
3. Ajouter une entrée typée dans `src/data/coiffes.ts` en respectant l’interface `Coiffe` de `src/types.ts`.
4. Renseigner au minimum :
   - `id`, `slug`, `nom` et `variantes` ;
   - `type`, `periodes`, `datation`, `datationDebut` et `datationFin` ;
   - `regions`, `publics` et `usages` ;
   - `description` et `descriptionHistorique` ;
   - `materiaux`, `fabrication`, `techniques`, `outils` et `pratiques` ;
   - `incertitudes` pour signaler ce qui n’est pas attesté ;
   - `image` avec `src`, `alt`, `legende`, `credit`, `licence` et `statutUtilisation` ;
   - `sources`, `glossaireIds` et `encyclopedieIds`.
5. Vérifier que chaque identifiant de glossaire et d’encyclopédie existe.
6. Lancer `npm run typecheck`, `npm run validate:data` puis `npm run build`.

Exemple de métadonnées d’image :

```ts
image: {
  src: '/images/ma-coiffe.svg',
  alt: 'Description visuelle précise de la coiffe et de son illustration.',
  legende: 'Nom de la coiffe — reconstitution illustrative.',
  credit: 'Nom de l’auteur ou de l’institution, si connu.',
  sourceUrl: undefined,
  licence: null,
  statutUtilisation: 'Reconstitution illustrative, ne constitue pas un document historique. Licence non renseignée.'
}
```

`sourceUrl` est facultatif. Ne copier jamais une licence ou une source d’exemple sans vérifier la notice réelle.

> 🚨 **Reconstitution illustrative, ne constitue pas un document historique.**
>
> Ne jamais présenter une image générée ou une reconstitution comme une preuve historique. Ne pas publier de fiche sans image, sans alt, sans crédit connu et sans statut d’utilisation clair.

### 🔗 Ajouter une source

Les sources sont centralisées dans `src/data/sources.ts` pour les portails communs, ou déclarées directement dans la propriété `sources` d’une notice.

Une source doit contenir :

- `titre` : titre exact de la page ou de la notice ;
- `institution` : musée, bibliothèque, archive ou organisme ;
- `url` : adresse stable et vérifiable ;
- `note` : précision utile, notamment le numéro d’inventaire ou la limite de la référence.

Privilégier les musées, bibliothèques, archives, collections numérisées et publications spécialisées. Ne pas inventer une référence. Si seule une page générale est connue, l’indiquer explicitement comme point d’entrée de recherche et compléter avec la notice précise lors de l’enrichissement.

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

Relier ensuite l’identifiant de l’article dans les notices concernées avec `encyclopedieIds`.

## 💾 Favoris et hors ligne

<a id="favoris"></a>

Les favoris sont enregistrés sous la clé `coiffes-de-france:favoris` dans le stockage local du navigateur. Ils ne sont pas synchronisés entre appareils.

Pour tester le mode hors ligne :

1. Lancer `npm run build` et `npm run preview`.
2. Ouvrir l’application une première fois en ligne.
3. Attendre l’enregistrement du service worker.
4. Couper le réseau puis recharger une page déjà visitée ou naviguer dans l’application.

Le service worker précharge les fichiers de l’application et les images locales. Les liens externes vers les sources nécessitent une connexion.

## ⚠️ Règles documentaires

<a id="regles"></a>

- 🤝 Distinguer les faits attestés, les hypothèses et les reconstitutions.
- 🕵️ Signaler les incertitudes dans le contenu.
- 🏛️ Privilégier les sources institutionnelles et identifiables.
- 🚫 Ne pas inventer les informations historiques, les dates, les régions, les techniques ou les sources.
- 🖼️ Ne pas laisser d’image cassée, générique ou de placeholder à la place de l’image d’une coiffe.
- 📜 Rendre les crédits, les sources et les statuts d’utilisation visibles.

## ✅ Vérifications

<a id="verification"></a>

Avant de publier :

- `npm run typecheck` et `npm run build` passent ;
- `npm run validate:data` ne signale aucune image manquante ou référence orpheline ;
- toutes les images locales existent et ont un texte alternatif ;
- aucune reconstitution n’est présentée comme un document historique ;
- les crédits, sources et statuts d’utilisation sont visibles ;
- la recherche, les filtres, les fiches, la frise, les territoires, le glossaire et l’encyclopédie sont navigables au clavier ;
- les favoris persistent après rechargement ;
- le manifeste, les icônes et le service worker sont présents dans `dist/` ;
- le parcours hors ligne a été testé sur le serveur de prévisualisation.

La CI GitHub Actions exécute le typecheck, la validation des données et le build de production.

## 🤝 Enrichissement recommandé

- Relier chaque notice à une ou plusieurs notices d’objets avec inventaire, date et institution.
- Remplacer progressivement les reconstitutions par des documents authentiques lorsque leurs droits le permettent.
- Documenter les variantes locales sans les fusionner dans un modèle générique.
- Ajouter les sources bibliographiques précises et les dates de consultation.
- Faire relire les notices par des spécialistes avant de revendiquer une exhaustivité.

## 📄 Documents associés

<a id="documents"></a>

- [🧭 CONTEXT.md](CONTEXT.md) — contexte technique, architecture et conventions du projet.
- [📼 CHANGELOG.md](CHANGELOG.md) — historique des versions et des évolutions.
