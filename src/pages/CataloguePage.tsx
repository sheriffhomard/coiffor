import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CoiffeCard } from '../components/CoiffeCard';
import { coiffes } from '../data/coiffes';
import { articles } from '../data/encyclopedie';
import { periodes, regions, typeLabels, usageLabels, periodeLabel, regionLabel, usageLabel } from '../data/references';

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const unique = (values: string[]) => Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, 'fr'));

export function CataloguePage() {
  const [query, setQuery] = useState('');
  const [periode, setPeriode] = useState('');
  const [region, setRegion] = useState('');
  const [usage, setUsage] = useState('');
  const [porteur, setPorteur] = useState('');
  const [materiau, setMateriau] = useState('');
  const [technique, setTechnique] = useState('');
  const [type, setType] = useState('');
  const [tri, setTri] = useState('alphabetique');

  const materiaux = useMemo(() => unique(coiffes.flatMap((coiffe) => coiffe.materiaux)), []);
  const techniques = useMemo(() => unique(coiffes.flatMap((coiffe) => coiffe.techniques)), []);
  const publics = useMemo(() => unique(coiffes.flatMap((coiffe) => coiffe.publics)), []);

  const resultats = useMemo(() => {
    const searched = normalize(query.trim());
    const filtered = coiffes.filter((coiffe) => {
      const searchable = normalize([
        coiffe.nom,
        coiffe.varianteLocale ?? '',
        ...coiffe.variantes,
        ...coiffe.publics,
        ...coiffe.regions.map(regionLabel),
        ...coiffe.periodes.map(periodeLabel),
        ...coiffe.usages.map(usageLabel),
        ...coiffe.materiaux,
        ...coiffe.techniques,
        coiffe.description,
        coiffe.descriptionHistorique
      ].join(' '));
      return (!searched || searchable.includes(searched))
        && (!periode || coiffe.periodes.includes(periode))
        && (!region || coiffe.regions.includes(region))
        && (!usage || coiffe.usages.includes(usage))
        && (!porteur || coiffe.publics.includes(porteur))
        && (!materiau || coiffe.materiaux.includes(materiau))
        && (!technique || coiffe.techniques.includes(technique))
        && (!type || coiffe.type === type);
    });
    return [...filtered].sort((a, b) => tri === 'chronologique'
      ? a.datationDebut - b.datationDebut || a.nom.localeCompare(b.nom, 'fr')
      : a.nom.localeCompare(b.nom, 'fr'));
  }, [query, periode, region, usage, porteur, materiau, technique, type, tri]);

  const hasFilters = Boolean(query || periode || region || usage || porteur || materiau || technique || type);
  const reset = () => {
    setQuery('');
    setPeriode('');
    setRegion('');
    setUsage('');
    setPorteur('');
    setMateriau('');
    setTechnique('');
    setType('');
  };

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">Patrimoine · Histoire · Savoir-faire</p>
          <h1>Des couvre-chefs,<br /><em>des histoires de France.</em></h1>
          <p>Explorer les coiffes portées en France du Moyen Âge à aujourd’hui, à travers leurs formes, leurs territoires et leurs gestes de fabrication.</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#catalogue">Parcourir le catalogue <span aria-hidden="true">↓</span></a>
            <Link className="text-link" to="/encyclopedie">Lire l’encyclopédie <span aria-hidden="true">→</span></Link>
          </div>
          <dl className="hero__stats">
            <div><dt>{coiffes.length}</dt><dd>notices illustrées</dd></div>
            <div><dt>{regions.length}</dt><dd>territoires repères</dd></div>
            <div><dt>{articles.length}</dt><dd>articles thématiques</dd></div>
          </dl>
        </div>
        <div className="hero__visual">
          <img src="/images/bigoudene.svg" alt="Reconstitution vectorielle d’une bigoudène blanche ornée de dentelle" width="800" height="600" />
          <span className="reconstitution-badge">Reconstitution originale</span>
          <p>Une entrée dans la diversité des coiffes bretonnes. Usage illustratif uniquement ; licence non renseignée pour le moment, sans valeur de document historique.</p>
        </div>
      </section>

      <section className="catalogue-section" id="catalogue" aria-labelledby="catalogue-title">
        <div className="section-heading">
          <div><p className="eyebrow">Le catalogue</p><h2 id="catalogue-title">Trouver une coiffe</h2></div>
          <p>Recherche par nom, variante, région, période ou mot-clé.</p>
        </div>
        <div className="filters" aria-label="Recherche et filtres du catalogue">
          <label className="search-field">
            <span>Rechercher</span>
            <div className="input-with-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex. bigoudène, lin, Alsace…" />
            </div>
          </label>
          <div className="filters__grid">
            <label><span>Période</span><select value={periode} onChange={(event) => setPeriode(event.target.value)}><option value="">Toutes les périodes</option>{periodes.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
            <label><span>Région</span><select value={region} onChange={(event) => setRegion(event.target.value)}><option value="">Toutes les régions</option>{regions.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
            <label><span>Usage</span><select value={usage} onChange={(event) => setUsage(event.target.value)}><option value="">Tous les usages</option>{Object.entries(usageLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
            <label><span>Catégorie de porteurs</span><select value={porteur} onChange={(event) => setPorteur(event.target.value)}><option value="">Tous les porteurs</option>{publics.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            <label><span>Type de coiffe</span><select value={type} onChange={(event) => setType(event.target.value)}><option value="">Tous les types</option>{Object.entries(typeLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
            <label><span>Matériau</span><select value={materiau} onChange={(event) => setMateriau(event.target.value)}><option value="">Tous les matériaux</option>{materiaux.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            <label><span>Technique</span><select value={technique} onChange={(event) => setTechnique(event.target.value)}><option value="">Toutes les techniques</option>{techniques.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          </div>
          <div className="filters__footer">
            <p role="status" aria-live="polite"><strong>{resultats.length}</strong> notice{resultats.length > 1 ? 's' : ''} affichée{resultats.length > 1 ? 's' : ''}</p>
            <div className="filters__footer-actions">
              {hasFilters && <button type="button" className="button button--quiet" onClick={reset}>Effacer les filtres</button>}
              <label className="sort-field"><span>Trier par</span><select value={tri} onChange={(event) => setTri(event.target.value)}><option value="alphabetique">Ordre alphabétique</option><option value="chronologique">Ordre chronologique</option></select></label>
            </div>
          </div>
        </div>
        {resultats.length > 0 ? (
          <div className="coiffe-grid">{resultats.map((coiffe) => <CoiffeCard key={coiffe.id} coiffe={coiffe} />)}</div>
        ) : (
          <div className="empty-state"><h3>Aucune coiffe ne correspond</h3><p>Essayez un autre mot-clé ou élargissez les filtres.</p><button type="button" className="button button--primary" onClick={reset}>Réinitialiser la recherche</button></div>
        )}
      </section>
      <aside className="method-note"><strong>Un catalogue non exhaustif, construit avec soin.</strong><p>Ce prototype contient un jeu initial de notices. Chaque illustration est une reconstitution et chaque incertitude documentaire est signalée dans la fiche.</p><Link className="text-link" to="/encyclopedie/histoire-des-couvre-chefs">Comprendre la démarche <span aria-hidden="true">→</span></Link></aside>
    </>
  );
}
