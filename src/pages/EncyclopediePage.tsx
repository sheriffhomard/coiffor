import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { SourceList } from '../components/SourceList';
import { articles, getArticle } from '../data/encyclopedie';
import { coiffes } from '../data/coiffes';
import { getGlossaireEntry } from '../data/glossaire';
import { useParams } from 'react-router-dom';

export function EncyclopediePage() {
  return (
    <div className="page-container">
      <PageHeader eyebrow="Petite encyclopédie" title="Comprendre les couvre-chefs" intro="Des articles thématiques pour relier les formes, les matériaux, les outils, les territoires et les mutations sociales." />
      <div className="article-grid">
        {articles.map((article, index) => <article className="article-card" key={article.id}><span className="article-card__number">{String(index + 1).padStart(2, '0')}</span><p className="eyebrow">Encyclopédie</p><h2><Link to={`/encyclopedie/${article.slug}`}>{article.titre}</Link></h2><p>{article.resume}</p><div className="tag-list">{article.coiffeIds.slice(0, 3).map((id) => { const coiffe = coiffes.find((item) => item.id === id); return coiffe ? <Link className="tag" key={id} to={`/coiffes/${coiffe.slug}`}>{coiffe.nom}</Link> : null; })}</div><Link className="text-link" to={`/encyclopedie/${article.slug}`}>Lire l’article <span aria-hidden="true">→</span></Link></article>)}
      </div>
    </div>
  );
}

export function ArticleDetailPage() {
  const { slug = '' } = useParams();
  const article = getArticle(slug);
  if (!article) return <section className="not-found"><p className="eyebrow">Article introuvable</p><h1>Cet article n’existe pas.</h1><Link className="button button--primary" to="/encyclopedie">Retour à l’encyclopédie</Link></section>;
  const linkedCoiffes = coiffes.filter((coiffe) => article.coiffeIds.includes(coiffe.id));
  const linkedTerms = article.glossaireIds.map((id) => getGlossaireEntry(id)).filter((entry) => entry !== undefined);
  return (
    <article className="article-detail page-container">
      <nav className="breadcrumb" aria-label="Fil d’Ariane"><Link to="/encyclopedie">Encyclopédie</Link><span aria-hidden="true">/</span><span>{article.titre}</span></nav>
      <header className="article-detail__header"><p className="eyebrow">Petite encyclopédie</p><h1>{article.titre}</h1><p>{article.resume}</p></header>
      <div className="article-body">{article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      <section className="content-section"><h2>Coiffes associées</h2><div className="related-links">{linkedCoiffes.map((coiffe) => <Link key={coiffe.id} to={`/coiffes/${coiffe.slug}`}><img src={coiffe.image.src} alt="" loading="lazy" /><span><strong>{coiffe.nom}</strong><small>{coiffe.datation.split(',')[0]}</small></span><span aria-hidden="true">→</span></Link>)}</div></section>
      <section className="content-section"><h2>Termes du glossaire</h2><div className="tag-list">{linkedTerms.map((entry) => <Link className="tag" key={entry.id} to={`/glossaire#${entry.id}`}>{entry.terme}</Link>)}</div></section>
      <section className="content-section sources-section"><h2>Sources et bibliographie</h2><p>Portails institutionnels à consulter pour préciser les notices et les références.</p><SourceList sources={article.sources} /></section>
    </article>
  );
}
