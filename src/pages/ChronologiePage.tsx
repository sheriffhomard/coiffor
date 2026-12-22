import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { coiffes } from '../data/coiffes';
import { periodes, regionLabel } from '../data/references';

export function ChronologiePage() {
  return (
    <div className="page-container">
      <PageHeader eyebrow="Parcours temporel" title="Une frise des couvre-chefs" intro="Parcourir les notices du Moyen Âge à aujourd’hui. Les dates sont des repères approximatifs et doivent être affinées par objet." />
      <div className="timeline-intro"><span className="timeline-intro__line" aria-hidden="true" /><p>Une coiffe peut traverser plusieurs périodes : elle apparaît dans chaque intervalle qui la concerne.</p></div>
      <div className="timeline">
        {periodes.map((periode) => {
          const items = coiffes.filter((coiffe) => coiffe.periodes.includes(periode.id)).sort((a, b) => a.datationDebut - b.datationDebut);
          return (
            <section className="timeline-period" key={periode.id} aria-labelledby={`periode-${periode.id}`}>
              <div className="timeline-period__date"><span>{periode.debut === 500 ? 'V' : periode.debut === 1500 ? 'XVI' : periode.debut === 1800 ? 'XIX' : periode.debut === 1900 ? 'XX' : 'XXI'}<small>e siècle</small></span><p>{periode.label}</p></div>
              <div className="timeline-period__content">
                <h2 id={`periode-${periode.id}`}>{periode.label}</h2>
                {items.length > 0 ? <div className="timeline-list">{items.map((coiffe) => <Link className="timeline-item" key={coiffe.id} to={`/coiffes/${coiffe.slug}`}><img src={coiffe.image.src} alt="" loading="lazy" /><span className="timeline-item__body"><strong>{coiffe.nom}</strong><span>{coiffe.datation}</span><small>{coiffe.regions.map(regionLabel).join(' · ')}</small></span><span className="timeline-item__arrow" aria-hidden="true">→</span></Link>)}</div> : <p className="muted">Aucune notice initiale pour cette période.</p>}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
