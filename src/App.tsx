import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/templates';
import {
  FavoritesPage,
  GameDetailsPage,
  HomePage,
  NotFoundPage,
  PublisherPage,
} from '@/pages';
import { paths } from '@/routes/paths';

// routes de l'app, toutes sous le layout commun
export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path={paths.home} element={<HomePage />} />
      <Route path={paths.games} element={<HomePage />} />
      <Route path={paths.gameDetails()} element={<GameDetailsPage />} />
      <Route path={paths.publisher()} element={<PublisherPage />} />
      <Route path={paths.favorites} element={<FavoritesPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
