import { useFavorites } from '../context/FavoritesContext';

interface FavoriteButtonProps {
  slug: string;
  nom: string;
  compact?: boolean;
}

export function FavoriteButton({ slug, nom, compact = false }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(slug);

  return (
    <button
      type="button"
      className={`favorite-button${active ? ' is-active' : ''}${compact ? ' favorite-button--compact' : ''}`}
      aria-pressed={active}
      aria-label={active ? `Retirer ${nom} des favoris` : `Ajouter ${nom} aux favoris`}
      title={active ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      onClick={() => toggleFavorite(slug)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      </svg>
      {!compact && <span>{active ? 'Dans vos favoris' : 'Ajouter aux favoris'}</span>}
    </button>
  );
}
