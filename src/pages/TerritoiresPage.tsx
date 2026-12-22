import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { coiffes } from '../data/coiffes';
import { regions } from '../data/references';

export function TerritoiresPage() {
  const [selected, setSelected] = useState('bretagne');
  const region = regions.find((item) => item.id === selected) ?? regions[0];
  const items = coiffes.filter((coiffe) => coiffe.regions.includes(region.id));

  return (
    <div className="page-container">
      <PageHeader eyebrow="Parcours géographique" title="Les traditions territoriales" intro="Choisir un territoire pour découvrir les notices qui lui sont associées. Les appartenances régionales sont des repères de recherche, pas des frontières étanches." />
      <div className="region-layout">
        <div className="region-selector" role="group" aria-label="Choisir une région">
          {regions.map((item) => <button key={item.id} type="button" className={item.id === region.id ? 'is-selected' : undefined} aria-pressed={item.id === region.id} onClick={() => setSelected(item.id)}><span>{item.label}</span><small>{coiffes.filter((coiffe) => coiffe.regions.includes(item.id)).length} notice(s)</small></button>)}
        </div>
        <section className="region-detail" aria-live="polite">
          <p className="eyebrow">Territoire sélectionné</p>
          <h2>{region.label}</h2>
          <p>{region.description}</p>
          <div className="region-coiffes">
            {items.map((coiffe) => <Link key={coiffe.id} to={`/coiffes/${coiffe.slug}`}><img src={coiffe.image.src} alt="" loading="lazy" /><span><strong>{coiffe.nom}</strong><small>{coiffe.datation.split(',')[0]}</small></span><span aria-hidden="true">→</span></Link>)}
          </div>
          {items.length === 0 && <p className="muted">Aucune notice initiale pour ce territoire.</p>}
        </section>
      </div>
      <aside className="method-note"><strong>Explorer sans fixer les identités.</strong><p>Une coiffe peut circuler, être adoptée ou transformée. Les notices indiquent les territoires documentés et les incertitudes plutôt que d’attribuer une origine unique.</p></aside>
    </div>
  );
}
