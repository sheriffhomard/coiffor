import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const navigation = [
  { to: '/', label: 'Catalogue', end: true },
  { to: '/chronologie', label: 'Chronologie' },
  { to: '/territoires', label: 'Territoires' },
  { to: '/glossaire', label: 'Glossaire' },
  { to: '/encyclopedie', label: 'Encyclopédie' }
];

export function Layout({ children }: { children: ReactNode }) {
  const { favorites } = useFavorites();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="brand" to="/" aria-label="Coiffes de France, accueil">
            <span className="brand__mark" aria-hidden="true">Cf</span>
            <span><strong>Coiffes de France</strong><small>Catalogue patrimonial</small></span>
          </Link>
          <nav className="main-nav" aria-label="Navigation principale">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => isActive ? 'active' : undefined}>
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/favoris" className={({ isActive }) => `favoris-link${isActive ? ' active' : ''}`}>
              Favoris <span className="count-badge" aria-label={`${favorites.length} favoris`}>{favorites.length}</span>
            </NavLink>
          </nav>
        </div>
      </header>
      <main id="contenu">{children}</main>
      <footer className="site-footer">
        <div>
          <Link className="brand brand--footer" to="/"><span className="brand__mark" aria-hidden="true">Cf</span><strong>Coiffes de France</strong></Link>
          <p>Un catalogue de travail pour explorer les couverts de la tête et les savoir-faire qui les accompagnent.</p>
        </div>
        <div className="site-footer__note">
          <strong>Prototype documentaire</strong>
          <p>Les illustrations sont des reconstitutions originales. Les notices sont à enrichir avec des références d’objets précises.</p>
        </div>
      </footer>
    </div>
  );
}
