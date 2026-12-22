# 🧭 Contexte du projet

## Identité et objectif

- **Nom :** Coiffes de France
- **Dépôt :** `sheriffhomard/coiffor`
- **Type :** application web progressive (PWA) en français
- **Finalité :** documenter les coiffes et couvre-chefs portés en France du Moyen Âge à aujourd’hui
- **Positionnement :** patrimoine, histoire, culture et éducation ; aucun service commercial de coiffure

Le projet explore les coiffes féminines, masculines et portées par tous les genres, ainsi que les usages quotidiens, festifs, cérémoniels, rituels, professionnels, militaires, religieux et symboliques. Les notices peuvent aussi documenter les variantes de noms, les matériaux, les techniques, les outils et les pratiques associées.

## Statut et périmètre

La version actuelle est un **prototype fonctionnel non exhaustif** :

- 9 notices de coiffes représentatives ;
- 11 entrées de glossaire ;
- 5 articles de petite encyclopédie ;
- des illustrations vectorielles locales pour chaque notice.

Les notices sont des amorces documentaires. Les portails institutionnels fournis dans les données sont des points d’entrée de recherche ; une notice d’objet précise, datée et créditée doit être ajoutée avant une publication patrimoniale définitive.

## Release `v0.2.0` — trace du 2026-12-22

- La version `0.2.0` a été appliquée à `package.json` et `package-lock.json`, puis la PR #3 a été fusionnée dans `main`.
- Commit de fusion : `a216c92aa2d7385330e0b06ea393f3d4300f5d35`.
- La CI de `main` a réussi pour le typecheck, la validation des données et le build de production (run `51125762535`).
- Le tag annoté `v0.2.0` a été créé et poussé sur ce commit de fusion.
- La création de la release GitHub a été refusée avec le message exact : `Creating GitHub releases is not allowed.` La release n’a pas été créée par cette session.
- Vérifications en lecture seule : API utilisateur `sheriffhomard`, dépôt public, permissions `admin`, `maintain` et `push` à `true`, lecture des releases possible. Les scopes OAuth n’ont pas été exposés, donc la permission d’écriture des releases n’a pas pu être confirmée.
- Le blocage peut provenir de la session ou de l’outil plutôt que des permissions visibles du dépôt. La release GitHub reste à créer dans une session autorisée.

## Architecture technique

- React 19 avec TypeScript strict ;
- Vite pour le développement et le build ;
- React Router pour la navigation ;
- `vite-plugin-pwa` et Workbox pour l’installation et le hors ligne ;
- données locales typées dans `src/data/` ;
- CSS responsive et accessible ;
- favoris dans `localStorage`, sans backend ni compte utilisateur.

### Pages principales

- catalogue avec recherche, filtres et tris ;
- fiche détaillée d’une coiffe ;
- frise chronologique ;
- parcours par territoire ;
- glossaire ;
- encyclopédie et articles ;
- favoris.

### Relations entre les données

Les notices `Coiffe` pointent vers des entrées `GlossaireEntry` et `ArticleEncyclopedie` via leurs identifiants. Les articles pointent également vers les coiffes et les termes du glossaire. Le script `scripts/validate-data.mjs` vérifie les images, les identifiants et les URL de sources.

## Règles documentaires non négociables

1. Une coiffe publiée doit avoir une image locale, un texte alternatif, une légende, un crédit connu et un statut d’utilisation.
2. Une illustration générée ou une reconstitution doit être explicitement présentée comme telle ; elle ne constitue jamais une preuve historique.
3. Ne pas inventer les dates, les régions, les techniques, les sources, les auteurs ou les licences.
4. Distinguer les faits attestés, les hypothèses et les reconstitutions ; signaler les incertitudes.
5. Privilégier les musées, bibliothèques, archives, collections numérisées et publications spécialisées.
6. Ne pas prétendre que le catalogue est exhaustif tant que cette exhaustivité n’est pas vérifiable.

## Commandes de vérification

```bash
npm ci
npm run typecheck
npm run validate:data
npm run build
npm run preview
```

La CI GitHub Actions est définie dans `.github/workflows/ci.yml`. Elle exécute le typecheck, la validation des données et le build de production sur les pull requests et les pushes vers `main`.

## Limites connues

- Les illustrations du prototype sont des reconstitutions originales ; leur licence n’est pas renseignée et leur statut d’utilisation est affiché à la place.
- Les notices initiales doivent être reliées à des notices d’objets précises.
- Le hors ligne est disponible après le premier chargement et l’enregistrement du service worker.
- Les liens externes vers les sources nécessitent une connexion.
- Les favoris sont locaux à l’appareil et ne sont pas synchronisés.

## Documents de référence

- [README.md](README.md) : présentation, démarrage et guide d’enrichissement.
- [CHANGELOG.md](CHANGELOG.md) : historique des évolutions.
