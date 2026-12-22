import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CataloguePage } from './pages/CataloguePage';
import { CoiffeDetailPage } from './pages/CoiffeDetailPage';
import { ChronologiePage } from './pages/ChronologiePage';
import { TerritoiresPage } from './pages/TerritoiresPage';
import { GlossairePage } from './pages/GlossairePage';
import { ArticleDetailPage, EncyclopediePage } from './pages/EncyclopediePage';
import { FavorisPage } from './pages/FavorisPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<CataloguePage />} />
        <Route path="/coiffes/:slug" element={<CoiffeDetailPage />} />
        <Route path="/chronologie" element={<ChronologiePage />} />
        <Route path="/territoires" element={<TerritoiresPage />} />
        <Route path="/glossaire" element={<GlossairePage />} />
        <Route path="/encyclopedie" element={<EncyclopediePage />} />
        <Route path="/encyclopedie/:slug" element={<ArticleDetailPage />} />
        <Route path="/favoris" element={<FavorisPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
