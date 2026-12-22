import type { ImageMetadata } from '../types';

interface ImageFigureProps {
  image: ImageMetadata;
  title: string;
  detailed?: boolean;
}

export function ImageFigure({ image, title, detailed = false }: ImageFigureProps) {
  return (
    <figure className={`coiffe-figure${detailed ? ' coiffe-figure--detailed' : ''}`}>
      <div className="coiffe-figure__image-wrap">
        <img src={image.src} alt={image.alt} loading={detailed ? 'eager' : 'lazy'} width="800" height="600" />
        <span className="reconstitution-badge">Reconstitution</span>
      </div>
      <figcaption>
        <strong>{title}</strong>
        <span>{image.legende}</span>
        {detailed && (
          <dl className="image-credits">
            <div><dt>Crédit</dt><dd>{image.credit}</dd></div>
            <div><dt>Source</dt><dd>{image.sourceUrl ? <a href={image.sourceUrl} target="_blank" rel="noreferrer">Consulter la source</a> : 'Fichier image local du projet'}</dd></div>
            <div><dt>Licence / statut</dt><dd>{image.licence ?? image.statutUtilisation}</dd></div>
          </dl>
        )}
      </figcaption>
    </figure>
  );
}
