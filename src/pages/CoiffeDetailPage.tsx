import { Link, useParams } from 'react-router-dom';
import { FavoriteButton } from '../components/FavoriteButton';
import { ImageFigure } from '../components/ImageFigure';
import { SourceList } from '../components/SourceList';
import { coiffes, getCoiffe } from '../data/coiffes';
import { articles } from '../data/encyclopedie';
import { getGlossaireEntry } from '../data/glossaire';
import { periodeLabel, regionLabel, typeLabel, usageLabel } from '../data/references';

export function CoiffeDetailPage() {
  const { slug = '' } = useParams();
  const coiffe = getCoiffe(slug);

  if (!coiffe) {
    return <section className="not-found"><p className="eyebrow">Notice introuvable</p><h1>Cette coiffe n’est pas au catalogue.</h1><Link className="button button--primary" to="/">Retour au catalogue</Link></section>;
  }

  const famille = coiffe.familleId ? coiffes.find((item) => item.id === coiffe.familleId) : undefined;
  const variantes = coiffes.filter((item) => item.familleId === coiffe.id);
  const linkedArticles = articles.filter((article) => coiffe.encyclopedieIds.includes(article.id));
  const linkedTerms = coiffe.glossaireIds.map((id) => getGlossaireEntry(id)).filter((entry) => entry !== undefined);
  const related = coiffes.filter((item) => item.slug !== coiffe.slug && (item.regions.some((region) => coiffe.regions.includes(region)) || item.periodes.some((periode) => coiffe.periodes.includes(periode)))).slice(0, 3);

  return (
    <article className="detail-page">
      <nav className="breadcrumb" aria-label="Fil d’Ariane"><Link to="/">Catalogue</Link><span aria-hidden="true">/</span><span>{coiffe.nom}</span></nav>
      <header className="detail-header">
        <div>
          <p className="eyebrow">Notice de coiffe · {typeLabel(coiffe.type)}</p>
          <h1>{coiffe.nom}</h1>
          {coiffe.variantes.length > 0 && <p className="variants">Aussi connu sous : {coiffe.variantes.join(' · ')}</p>}
          {famille && <p className="variants">Variante de <Link to={`/coiffes/${famille.slug}`}>{famille.nom}</Link>{coiffe.varianteLocale ? ` — ${coiffe.varianteLocale}` : ''}</p>}
          <p className="detail-header__description">{coiffe.description}</p>
        </div>
        <FavoriteButton slug={coiffe.slug} nom={coiffe.nom} />
      </header>
      {variantes.length > 0 && (
        <section className="content-section"><h2>Variantes locales documentées</h2><div className="link-cards">{variantes.map((variante) => <Link key={variante.id} to={`/coiffes/${variante.slug}`}><strong>{variante.nom}</strong><span>{variante.varianteLocale ?? variante.datation}</span></Link>)}</div></section>
      )}
      <div className="detail-layout">
        <div className="detail-visual">
          <ImageFigure image={coiffe.image} title={coiffe.nom} detailed />
          <p className="documentation-alert"><strong>Statut de l’image</strong>{coiffe.image.statutUtilisation}</p>
        </div>
        <div className="detail-main">
          <dl className="fact-grid">
            <div><dt>Période et datation</dt><dd>{coiffe.datation}</dd></div>
            <div><dt>Territoires</dt><dd>{coiffe.regions.length > 0 ? coiffe.regions.map(regionLabel).join(', ') : 'Non précisé dans la source'}</dd></div>
            <div><dt>Publics</dt><dd>{coiffe.publics.length > 0 ? coiffe.publics.join(', ') : 'Non précisé dans la source'}</dd></div>
            <div><dt>Usages</dt><dd>{coiffe.usages.length > 0 ? coiffe.usages.map(usageLabel).join(', ') : 'Non précisé dans la source'}</dd></div>
          </dl>
          <section className="content-section"><h2>Description historique et culturelle</h2><p>{coiffe.descriptionHistorique}</p></section>
          <section className="content-section"><h2>Fabrication et savoir-faire</h2><p>{coiffe.fabrication}</p><div className="tag-list">{coiffe.techniques.map((technique) => <span className="tag" key={technique}>{technique}</span>)}</div></section>
          <div className="detail-columns">
            <section className="content-section"><h2>Matériaux</h2><ul className="simple-list">{coiffe.materiaux.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section className="content-section"><h2>Outils</h2><ul className="simple-list">{coiffe.outils.length > 0 ? coiffe.outils.map((item) => <li key={item}>{item}</li>) : <li>Non précisé dans la source</li>}</ul></section>
          </div>
          <section className="content-section"><h2>Pratiques associés</h2><ul className="simple-list">{coiffe.pratiques.length > 0 ? coiffe.pratiques.map((item) => <li key={item}>{item}</li>) : <li>Non précisé dans la source</li>}</ul></section>
          <aside className="uncertainty-note"><strong>Points à vérifier</strong><p>{coiffe.incertitudes}</p></aside>
          <section className="content-section"><h2>Périodes représentées</h2><div className="tag-list">{coiffe.periodes.map((periode) => <span className="tag" key={periode}>{periodeLabel(periode)}</span>)}</div></section>
        </div>
      </div>
      <div className="detail-lower">
        <section className="content-section"><h2>Termes du glossaire</h2>{linkedTerms.length > 0 ? <div className="link-cards">{linkedTerms.map((entry) => <Link key={entry.id} to={`/glossaire#${entry.id}`}><strong>{entry.terme}</strong><span>{entry.definition}</span></Link>)}</div> : <p>Aucun terme relié pour le moment.</p>}</section>
        <section className="content-section"><h2>Articles de l’encyclopédie</h2>{linkedArticles.length > 0 ? <div className="link-cards">{linkedArticles.map((article) => <Link key={article.id} to={`/encyclopedie/${article.slug}`}><strong>{article.titre}</strong><span>{article.resume}</span></Link>)}</div> : <p>Aucun article relié pour le moment.</p>}</section>
      </div>
      <section className="content-section sources-section"><h2>Sources et bibliographie</h2><p>Les notices d’objets individualisées indiquent leur date, leur inventaire et leur référence lorsqu’ils sont disponibles. Les portails sans notice précise restent des points d’entrée de recherche.</p><SourceList sources={coiffe.sources} /></section>
      {related.length > 0 && <section className="related-section"><h2>Dans le même esprit</h2><div className="related-links">{related.map((item) => <Link key={item.slug} to={`/coiffes/${item.slug}`}><img src={item.image.src} alt="" loading="lazy" /><span><strong>{item.nom}</strong><small>{item.datation.split(',')[0]}</small></span><span aria-hidden="true">→</span></Link>)}</div></section>}
    </article>
  );
}
