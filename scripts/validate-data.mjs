import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const root = resolve(import.meta.dirname, '..');
const server = await createServer({
  root,
  configFile: false,
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, watch: null }
});

try {
  const { coiffes } = await server.ssrLoadModule('/src/data/coiffes.ts');
  const { glossaire } = await server.ssrLoadModule('/src/data/glossaire.ts');
  const { articles } = await server.ssrLoadModule('/src/data/encyclopedie.ts');
  const errors = [];
  const coiffeIds = new Set(coiffes.map((item) => item.id));
  const glossaireIds = new Set(glossaire.map((item) => item.id));
  const articleIds = new Set(articles.map((item) => item.id));
  const slugs = new Set();

  for (const coiffe of coiffes) {
    if (slugs.has(coiffe.slug)) errors.push(`Slug dupliqué : ${coiffe.slug}`);
    slugs.add(coiffe.slug);
    if (coiffe.familleId === coiffe.id) errors.push(`Famille auto-référencée : ${coiffe.slug}`);
    if (coiffe.familleId && !coiffeIds.has(coiffe.familleId)) errors.push(`Famille inconnue (${coiffe.slug}) : ${coiffe.familleId}`);
    if (coiffe.familleId && !coiffe.varianteLocale) errors.push(`Variante locale non précisée : ${coiffe.slug}`);
    if (!coiffe.image?.src || !existsSync(resolve(root, 'public', coiffe.image.src.replace(/^\/+/, '')))) errors.push(`Image manquante : ${coiffe.slug}`);
    if (!coiffe.image?.alt || !coiffe.image?.legende || !coiffe.image?.credit || !coiffe.image?.statutUtilisation) errors.push(`Métadonnées image incomplètes : ${coiffe.slug}`);
    if (coiffe.image?.licence === null && !/licence/i.test(coiffe.image.statutUtilisation)) errors.push(`Licence implicite dans le statut d’utilisation : ${coiffe.slug}`);
    for (const id of coiffe.glossaireIds) if (!glossaireIds.has(id)) errors.push(`Glossaire inconnu (${coiffe.slug}) : ${id}`);
    for (const id of coiffe.encyclopedieIds) if (!articleIds.has(id)) errors.push(`Article inconnu (${coiffe.slug}) : ${id}`);
    for (const source of coiffe.sources) {
      try { new URL(source.url); } catch { errors.push(`URL source invalide (${coiffe.slug}) : ${source.url}`); }
      if ((source.reference || source.inventaire) && !source.date) errors.push(`Datation manquante pour une source identifiée (${coiffe.slug}) : ${source.titre}`);
    }
  }

  for (const entry of glossaire) {
    for (const id of entry.coiffeIds) if (!coiffeIds.has(id)) errors.push(`Coiffe inconnue (${entry.id}) : ${id}`);
    for (const id of entry.articleIds) if (!articleIds.has(id)) errors.push(`Article inconnu (${entry.id}) : ${id}`);
  }

  for (const article of articles) {
    for (const id of article.coiffeIds) if (!coiffeIds.has(id)) errors.push(`Coiffe inconnue (${article.id}) : ${id}`);
    for (const id of article.glossaireIds) if (!glossaireIds.has(id)) errors.push(`Glossaire inconnu (${article.id}) : ${id}`);
  }

  if (errors.length > 0) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`Données valides : ${coiffes.length} coiffes, ${glossaire.length} termes, ${articles.length} articles.`);
  }
} finally {
  await server.close();
}
