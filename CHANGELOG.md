# 📼 Changelog

Toutes les modifications notables du projet sont documentées ici.

## [Non publié]

### Release `v0.2.0` et permissions

- Préparation de la version `0.2.0` dans `package.json` et `package-lock.json`, puis fusion de la PR #3 dans `main`.
- Création et push du tag annoté `v0.2.0` sur le commit de fusion `a216c92aa2d7385330e0b06ea393f3d4300f5d35`.
- Création de la release GitHub refusée avec le message exact : `Creating GitHub releases is not allowed.` La release n’a pas été créée par cette session.
- Vérifications en lecture seule : API utilisateur `sheriffhomard`, dépôt public, permissions `admin`, `maintain` et `push` à `true`, lecture des releases possible. Les scopes OAuth n’ont pas été exposés et la permission d’écriture des releases reste à confirmer.
- Mise à jour de `CONTEXT.md` pour conserver la trace de ces événements et de leurs limites.

## [0.2.0] - 2026-12-22

### Ajout

- Ajout de la notice « Bonnet de nuit » pour représenter la période des Temps modernes.
- Ajout d’une illustration vectorielle locale avec ses métadonnées.
- Ajout d’une CI GitHub Actions pour le typecheck, la validation des données et le build de production.

### Documentation

- Refonte visuelle du README avec badges, émojis, tableaux et sommaire.
- Création de `CONTEXT.md` pour documenter l’architecture, les règles et les limites du projet.
- Création de `CHANGELOG.md`.

## [0.1.0] - 2026-12-22

### Ajout

- Initialisation de la PWA React, TypeScript, Vite et React Router.
- Catalogue avec recherche, filtres, tris et fiches détaillées.
- Chronologie, parcours par territoire, glossaire et encyclopédie.
- Favoris locaux et fonctionnement hors ligne après le premier chargement.
- Jeu initial de 8 notices représentatives avec illustrations et métadonnées.
- Guide d’enrichissement dans le README.
