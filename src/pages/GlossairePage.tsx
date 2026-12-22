import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { glossaire } from '../data/glossaire';
import { coiffes } from '../data/coiffes';

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function GlossairePage() {
  const [query, setQuery] = useState('');
  const location = useLocation();
  const entries = useMemo(() => glossaire.filter((entry) => normalize(`${entry.terme} ${entry.definition}`).includes(normalize(query))), [query]);

  return (
    <div className="page-container">
      <PageHeader eyebrow="Lexique patrimonial" title="Glossaire" intro="Les mots des matières, des gestes, des formes et des usages. Chaque entrée renvoie aux notices et articles concernés." />
      <label className="search-field glossary-search"><span>Rechercher un terme</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex. dentelle, coupe, feutre…" /></label>
      <div className="glossary-list">
        {entries.map((entry) => <section className="glossary-entry" id={entry.id} key={entry.id}><div><p className="eyebrow">Terme</p><h2>{entry.terme}</h2></div><div><p>{entry.definition}</p><div className="entry-links"><span>Coiffes :</span>{entry.coiffeIds.map((id) => { const coiffe = coiffes.find((item) => item.id === id); return coiffe ? <Link key={id} to={`/coiffes/${coiffe.slug}`}>{coiffe.nom}</Link> : null; })}</div>{location.hash === `#${entry.id}` && <span className="anchor-note">Entrée sélectionnée</span>}</div></section>)}
      </div>
      {entries.length === 0 && <div className="empty-state"><h2>Aucun terme trouvé</h2><p>Essayez un autre mot ou effacez la recherche.</p><button className="button button--quiet" type="button" onClick={() => setQuery('')}>Effacer la recherche</button></div>}
    </div>
  );
}
