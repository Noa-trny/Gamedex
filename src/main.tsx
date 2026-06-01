import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { App } from './App';
import { FavoritesProvider } from '@/context/FavoritesProvider';
import 'react-toastify/dist/ReactToastify.css';
import '@/styles/global.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Élément racine #root introuvable dans index.html.');
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <App />
        <ToastContainer
          position="bottom-right"
          theme="light"
          autoClose={3000}
          newestOnTop
          aria-label="Notifications"
        />
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>,
);
