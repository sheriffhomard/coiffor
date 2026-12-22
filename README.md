# Coiffes de France

Application web progressive (PWA) en français pour explorer les coiffes et couvre-chefs portés en France, du Moyen Âge à aujourd’hui. Le projet est un catalogue patrimonial et éducatif, pas un service de coiffure commerciale.

## Périmètre du prototype

La version livrée contient **8 notices représentatives**, 11 entrées de glossaire et 5 articles de petite encyclopédie. Elle ne prétend pas être exhaustive. Les notices sont des amorces documentaires : les portails institutionnels sont fournis comme points d’entrée, mais une notice d’objet précise, datée et créditée doit être ajoutée avant une publication patrimoniale définitive.

Toutes les illustrations du prototype sont des **reconstitutions vectorielles originales**. Elles sont explicitement étiquetées « Reconstitution » dans l’interface et dans les métadonnées. Elles ne constituent pas des documents historiques. Leur licence n’est pas renseignée : le statut d’utilisation est affiché à la place, sans inventer de licence ou de crédit tiers.

## Stack

- React 19 et TypeScript strict
- Vite
- React Router
- `vite-plugin-pwa` et Workbox
- CSS responsive, navigation clavier et styles de focus visibles
- Images SVG locales avec lazy loading
- Favoris dans `localStorage`, sans compte ni backend

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir l’URL indiquée par Vite, généralement `http://localhost:5173`.

Vérifications :

```bash
npm run typecheck
npm run validate:data
npm run build
npm run preview
```

Le build de production est écrit dans `dist/`. Le service worker et le manifeste sont générés pendant ce build.

## Fonctionnalités

- catalogue en cartes avec image obligatoire ;
- recherche insensible aux accents sur les noms, variantes, régions, périodes, matériaux, techniques et descriptions ;
- filtres par période, région, usage, type, matériau et technique ;
- tri alphabétique ou chronologique ;
- fiche détaillée avec datation, territoires, publics, usages, fabrication, outils, pratiques, incertitudes, sources et liens ;
- frise chronologique et parcours par territoire ;
- glossaire relié aux coiffes et articles ;
- encyclopédie reliée aux coiffes, au glossaire et aux sources ;
- favoris persistants sur l’appareil ;
- installation PWA et fonctionnement hors ligne après le premier chargement sur un serveur accessible en HTTPS ou sur `localhost`.

## Structure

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
```

## Ajouter une coiffe

1. Créer une image locale dans `public/images/`, par exemple `public/images/ma-coiffe.svg`.
2. Optimiser le fichier et conserver un format adapté au web. Pour une image existante, prévoir aussi un texte alternatif descriptif.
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
5. Vérifier que chaque identifiant de glossaire et d’encyclopédie existe. Les pages se mettent à jour automatiquement à partir des données.
6. Lancer `npm run typecheck` puis `npm run build`.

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

Ne copier jamais une licence ou une source d’exemple sans vérifier la notice réelle. Pour une reconstitution, employer une formulation du type :

> Reconstitution illustrative, ne constitue pas un document historique.

Ne jamais présenter une image générée ou une reconstitution comme une preuve historique. Ne pas publier de fiche sans image, sans alt, sans crédit connu et sans statut d’utilisation clair.

## Ajouter une source

Les sources sont centralisées dans `src/data/sources.ts` pour les portails communs, ou déclarées directement dans la propriété `sources` d’une notice.

Une source doit contenir :

- `titre` : titre exact de la page ou de la notice ;
- `institution` : musée, bibliothèque, archive ou organisme ;
- `url` : adresse stable et vérifiable ;
- `note` : précision utile, notamment le numéro d’inventaire ou la limite de la référence.

Privilégier les musées, bibliothèques, archives, collections numérisées et publications spécialisées. Ne pas inventer une référence. Si seule une page générale est connue, l’indiquer explicitement comme point d’entrée de recherche et compléter avec la notice précise lors de l’enrichissement.

## Ajouter une entrée de glossaire

Ajouter un objet à `src/data/glossaire.ts` en respectant `GlossaireEntry` :

```ts
{
  id: 'identifiant-stable',
  terme: 'Terme affiché',
  definition: 'Définition sourcée et prudente.',
  coiffeIds: ['identifiant-de-coiffe'],
  articleIds: ['identifiant-d’article']
}
```

Puis relier la coiffe dans son tableau `glossaireIds`. Les liens sont générés automatiquement. Prévoir une définition qui distingue les faits attestés des hypothèses.

## Ajouter un article de l’encyclopédie

Ajouter une entrée à `src/data/encyclopedie.ts` en respectant `ArticleEncyclopedie` : `id`, `slug`, `titre`, `resume`, `paragraphs`, `coiffeIds`, `glossaireIds` et `sources`. Relier ensuite l’identifiant de l’article dans les notices concernées avec `encyclopedieIds`.

## Favoris et hors ligne

Les favoris sont enregistrés sous la clé `coiffes-de-france:favoris` dans le stockage local du navigateur. Ils ne sont pas synchronisés entre appareils.

Pour tester le mode hors ligne :

1. lancer `npm run build` et `npm run preview` ;
2. ouvrir l’application une première fois en ligne ;
3. attendre l’enregistrement du service worker ;
4. couper le réseau puis recharger une page déjà visitée ou naviguer dans l’application.

Le service worker précharge les fichiers de l’application et les images locales. Les liens externes vers les sources nécessitent une connexion.

## Enrichissement recommandé

- Relier chaque notice à une ou plusieurs notices dobjects avec inventaire, date et institution.
- Remplacer progressivement les reconstitutions par des documents authentiques lorsque leurs droits le permettent.
- Documenter les variantes locales sans les fusionner dans un modèle générique.
- Ajouter les sources bibliographiques précises et les dates de consultation.
- Faire relire les notices par des spécialistes avant de revendiquer une exhaustivité.

## Contrôles avant publication

- `npm run typecheck` et `npm run build` passent ;
- toutes les images locales existent et ont un texte alternatif ;
- aucune reconstitution n’est présentée comme un document historique ;
- les crédits, sources et statuts d’utilisation sont visibles ;
- la recherche, les filtres, les fiches, la frise, les territoires, le glossaire et l’encyclopédie sont navigables au clavier ;
- les favoris persistent après rechargement ;
- le manifeste, les icônes et le service worker sont présents dans `dist/` ;
- le parcours hors ligne a été testé sur le serveur de prévisualisation.
