import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return <section className="not-found"><p className="eyebrow">Erreur 404</p><h1>Cette page a quitté la coiffe.</h1><p>Le lien est peut-être ancien ou incomplet.</p><Link className="button button--primary" to="/">Revenir au catalogue</Link></section>;
}
