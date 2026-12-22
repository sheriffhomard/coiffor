import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

const STORAGE_KEY = 'coiffes-de-france:favoris';

interface FavoritesValue {
  favorites: string[];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
}

const FavoritesContext = createContext<FavoritesValue | null>(null);

const readFavorites = (): string[] => {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
};

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(readFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      return;
    }
  }, [favorites]);

  const value = useMemo<FavoritesValue>(() => ({
    favorites,
    isFavorite: (slug) => favorites.includes(slug),
    toggleFavorite: (slug) => setFavorites((current) => current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [...current, slug])
  }), [favorites]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error('useFavorites doit être utilisé dans FavoritesProvider');
  return value;
}
