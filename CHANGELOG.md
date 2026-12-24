# 📼 Changelog

Toutes les modifications notables du projet sont documentées ici.

## [Non publié]

### Documentation

- Refonte du `README.md` avec Markdown, icônes, badges, tableaux, état chiffré du catalogue et feuille de route.
- Réécriture de `CONTEXT.md` avec l’inventaire des notices, les sources, les limites, les validations et toutes les prochaines étapes.
- Mise à jour du présent `CHANGELOG.md`.

### Catalogue et modèle de données

- Passage de **9 notices familles initiales à 18 notices au total** : 9 familles et 9 notices rattachées à une famille.
- Vague Bretagne–Alsace : ajout de cinq variantes locales, portant le catalogue à **23 notices** : 9 familles et 14 notices rattachées à une famille.
- Vague Poitou : ajout d’une famille et de trois variantes locales, portant le catalogue à **27 notices** : 10 familles et 17 notices rattachées à une famille.
- Vague Normandie : ajout d’une famille et de trois variantes locales, portant le catalogue à **31 notices** : 11 familles et 20 notices rattachées à une famille.
- Vague iconographique Corse–Antilles–Guyane : ajout d’une famille et de trois représentations, portant le catalogue à **35 notices** : 12 familles et 23 notices rattachées à une famille, sans confusion avec des objets textiles.
- Vague Bourgogne–Mâcon : ajout d’une famille et de trois variantes textiles, portant le catalogue à **39 notices** : 13 familles et 26 notices rattachées à une famille.
- Vague Ain / Pays de l’Ain : ajout d’une famille et de trois variantes textiles, portant le catalogue à **43 notices** : 14 familles et 29 notices rattachées à une famille.
- Vague Vendée : ajout d’une famille et de trois notices, dont deux coiffes et un élément de coiffe, portant le catalogue à **47 notices** : 15 familles et 32 notices rattachées à une famille.
- Vague Limousin : ajout d’une famille et de trois notices, dont deux coiffes et un élément de coiffe, portant le catalogue à **51 notices** : 16 familles et 35 notices rattachées à une famille.
- Ajout des champs facultatifs `familleId` et `varianteLocale` pour documenter les variantes locales sans les fusionner dans un modèle générique.
- Ajout des champs facultatifs `date`, `inventaire` et `reference` aux sources.
- Ajout des notices :
  - `giz-fouen` — Palissy `IM29005580` ;
  - `bonnet-bec-ried` — Joconde `M0028002129` ;
  - `bonnet-bord-droit` — Joconde `M0028001498` ;
  - `beret-conscrit` — inventaire `97.11.292` ;
  - `kepi-modele-1867` — Joconde `M0144005156` ;
  - `toque-jean-paul-cartal` — inventaire `2007.1.1` ;
  - `bonnet-nuit-chatellerault` — Joconde `M0846000865` ;
  - `chaperon-saumur` — Joconde `M0759003208` ;
  - `chaperon-dijon` — Joconde `01380007058`.
- Enrichissement des notices familles avec des sources datées et identifiables, en conservant leurs incertitudes.
- Ajout de **13 notices sources précises** dans `src/data/sources.ts`, soit 21 définitions de sources au total.
- Ajout de cinq notices sources précises pour la Kapenn, la Chikolodenn, la coiffe de Ploeuc-sur-Lié et les bonnets d’Andolsheim et de Pfaffenhoffen : **26 définitions de sources**, dont **18 notices précises**.
- Ajout de trois notices sources précises pour les cayon de Saint-Pierre-de-Maillé, de Buxeuil et de la Vienne : **29 définitions de sources**, dont **21 notices précises**.
- Ajout de trois notices sources précises pour la coiffe de type normande, la coiffe en mousseline et tulle et le bonnet rond de l’Eure : **32 définitions de sources**, dont **24 notices précises**.
- Ajout de trois notices sources iconographiques pour le portrait de femme corse, La Créole de Cayenne et Deux Antillaises : **35 définitions de sources**, dont **27 notices précises**.
- Ajout de trois notices sources précises pour les coiffes mâconnaises de types A, B atypique et C atypique : **38 définitions de sources**, dont **30 notices précises**.
- Ajout de trois notices sources précises pour la coiffe en satin de Pont-de-Vaux, la coiffe de femme mariée de Pont-de-Vaux et la coiffe à ruche et mentonnière de l’Ain : **41 définitions de sources**, dont **33 notices précises**.
- Ajout de trois notices sources précises pour la coiffe de Luçon, la coiffe de Fontenay-le-Comte et l’élément de claque de La Châtaigneraie : **44 définitions de sources**, dont **36 notices précises**.
- Ajout de trois notices sources précises pour la coiffe barbichet de Brive-la-Gaillarde, la coiffe de Brive-la-Gaillarde et l’élément de barbichet de Limoges : **47 définitions de sources**, dont **39 notices précises**.

### Sources et illustrations

- Distinction entre objets textiles, notices d’inventaire Palissy, sculptures, dessins, enluminures, notices liturgiques et portails de recherche.
- Ajout de neuf illustrations SVG locales pour les nouvelles notices.
- Ajout de cinq reconstitutions schématiques SVG pour la vague Bretagne–Alsace, avec le même statut illustratif et l’absence de licence renseignée.
- Ajout de quatre reconstitutions schématiques SVG pour la vague Poitou, avec le même statut illustratif.
- Ajout de quatre reconstitutions schématiques SVG pour la vague Normandie, avec le même statut illustratif.
- Ajout de quatre reconstitutions schématiques SVG pour les représentations iconographiques, avec le même statut illustratif.
- Ajout de quatre reconstitutions schématiques SVG pour la vague Bourgogne–Mâcon, avec le même statut illustratif.
- Ajout de quatre reconstitutions schématiques SVG pour la vague Ain / Pays de l’Ain, avec le même statut illustratif et l’absence de licence renseignée.
- Ajout de quatre reconstitutions schématiques SVG pour la vague Vendée, avec le même statut illustratif et l’absence de licence renseignée.
- Ajout de quatre reconstitutions schématiques SVG pour la vague Limousin, avec le même statut illustratif et l’absence de licence renseignée.
- Clarification de toutes les illustrations : reconstitutions originales ou schématiques, licence non renseignée pour le moment, usage illustratif uniquement et absence de valeur de document historique.
- Aucune image de collection sous droits n’a été copiée.

### Interface et validations

- Ajout d’un filtre **Catégorie de porteurs** et de la recherche dans les variantes et les publics.
- Affichage des relations famille ↔ variantes dans les cartes et les fiches.
- Affichage de **« Non précisé dans la source »** pour les informations non attestées.
- Affichage séparé de la licence et du statut d’utilisation des images.
- Renforcement de `scripts/validate-data.mjs` : familles inconnues, variantes sans nom local, datations des sources identifiées et mention explicite d’une licence non renseignée.
- Mise à jour des liens inverses entre notices, glossaire et articles, avec correction de liens préexistants détectés lors du contrôle de cohérence bidirectionnelle.
- Ajout du territoire **Poitou**, de l’entrée de glossaire **Cayon / caillon** et de l’article **Coiffes du Poitou**.
- Ajout du territoire **Normandie**, de l’entrée de glossaire **Coiffe normande / bonnet rond** et de l’article **Coiffes normandes**.
- Ajout des territoires **Corse**, **Guyane** et **Antilles**, ainsi que de l’article **Coiffes dans les images**, avec une distinction explicite entre sources iconographiques et objets textiles.
- Ajout du territoire **Bourgogne**, de l’entrée de glossaire **Coiffe mâconnaise** et de l’article **Coiffes bourguignonnes et mâconnaises**.
- Ajout du territoire **Ain / Pays de l’Ain**, de l’entrée de glossaire **Coiffe de l’Ain** et de l’article **Coiffes de l’Ain**.
- Ajout du territoire **Vendée**, de l’entrée de glossaire **Coiffe vendéenne / claque** et de l’article **Coiffes et éléments de coiffes vendéens**.
- Ajout du territoire **Limousin**, de l’entrée de glossaire **Coiffe limousine / barbichet** et de l’article **Coiffes et éléments de coiffes limousins**.

## [0.2.0] - 2026-12-22

### Ajout

- Ajout de la notice « Bonnet de nuit » pour représenter la période des Temps modernes.
- Ajout d’une illustration vectorielle locale avec ses métadonnées.
- Ajout d’une CI GitHub Actions pour le typecheck, la validation des données et le build de production.

### Documentation

- Refonte visuelle du README avec badges, émojis, tableaux et sommaire.
- Création de `CONTEXT.md` pour documenter l’architecture, les règles et les limites du projet.
- Création de `CHANGELOG.md`.

### Release GitHub

- Le tag annoté `v0.2.0` a été créé et poussé sur le commit de fusion `a216c92aa2d7385330e0b06ea393f3d4300f5d35`.
- La création initiale de la release a été refusée avec le message exact `Creating GitHub releases is not allowed.`.
- Après octroi des droits d’écriture au compte GitHub CLI, la release a été créée et vérifiée :
  https://github.com/sheriffhomard/coiffor/releases/tag/v0.2.0
- La release est publiée, non brouillon et non prérelease.

## [0.1.0] - 2026-12-22

### Ajout

- Initialisation de la PWA React, TypeScript, Vite et React Router.
- Catalogue avec recherche, filtres, tris et fiches détaillées.
- Chronologie, parcours par territoire, glossaire et encyclopédie.
- Favoris locaux et fonctionnement hors ligne après le premier chargement.
- Jeu initial de 8 notices représentatives avec illustrations et métadonnées.
- Guide d’enrichissement dans le README.
