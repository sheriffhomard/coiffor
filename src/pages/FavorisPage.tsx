import { Link } from 'react-router-dom';
import { CoiffeCard } from '../components/CoiffeCard';
import { PageHeader } from '../components/PageHeader';
import { useFavorites } from '../context/FavoritesContext';
import { coiffes } from '../data/coiffes';

export function FavorisPage() {
  const { favorites } = useFavorites();
  const items = coiffes.filter((coiffe) => favorites.includes(coiffe.slug));
  return (
    <div className="page-container">
      <PageHeader eyebrow="Votre sélection" title="Mes favoris" intro="Les notices enregistrées dans ce navigateur. Les favoris restent disponibles hors ligne après le premier chargement." />
      {items.length > 0 ? <div className="coiffe-grid">{items.map((coiffe) => <CoiffeCard key={coiffe.id} coiffe={coiffe} />)}</div> : <div className="empty-state favorites-empty"><span aria-hidden="true">♡</span><h2>Votre sélection est vide</h2><p>Ajoutez des coiffes avec le bouton « Ajouter aux favoris » pour les retrouver ici.</p><Link className="button button--primary" to="/">Découvrir le catalogue</Link></div>}
      <p className="local-data-note">Données enregistrées localement sur cet appareil, sans compte utilisateur.</p>
    </div>
  );
}
