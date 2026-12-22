import { Link } from 'react-router-dom';
import type { Coiffe } from '../types';
import { periodeLabel, regionLabel, usageLabel } from '../data/references';
import { FavoriteButton } from './FavoriteButton';
import { ImageFigure } from './ImageFigure';

export function CoiffeCard({ coiffe }: { coiffe: Coiffe }) {
  return (
    <article className="coiffe-card">
      <Link className="coiffe-card__image-link" to={`/coiffes/${coiffe.slug}`} aria-label={`Voir la fiche ${coiffe.nom}`}>
        <ImageFigure image={coiffe.image} title={coiffe.nom} />
      </Link>
      <div className="coiffe-card__body">
        <div className="coiffe-card__topline">
          <span className="eyebrow">{coiffe.datation.split(',')[0]}</span>
          <FavoriteButton slug={coiffe.slug} nom={coiffe.nom} compact />
        </div>
        <h2><Link to={`/coiffes/${coiffe.slug}`}>{coiffe.nom}</Link></h2>
        <p>{coiffe.description}</p>
        <div className="tag-list" aria-label="Repères de la notice">
          <span className="tag">{periodeLabel(coiffe.periodes[0])}</span>
          <span className="tag">{regionLabel(coiffe.regions[0])}</span>
          <span className="tag">{usageLabel(coiffe.usages[0])}</span>
        </div>
        <Link className="text-link" to={`/coiffes/${coiffe.slug}`}>Explorer la notice <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
