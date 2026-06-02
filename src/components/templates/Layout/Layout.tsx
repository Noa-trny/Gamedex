import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/organisms';
import styles from './Layout.module.css';

export const Layout = () => (
  <>
    <a href="#main-content" className="skip-link">
      Aller au contenu principal
    </a>

    <Navbar />

    <main id="main-content" className={styles.main} tabIndex={-1}>
      <div className={styles.container}>
        <Outlet />
      </div>
    </main>

    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>
          Données fournies par{' '}
          <a
            href="https://rawg.io"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerLink}
          >
            RAWG
          </a>
          .
        </p>
        <p>Fait avec ❤️ par Antoine Delebecque et Noa Tournoy</p>
      </div>
    </footer>
  </>
);
