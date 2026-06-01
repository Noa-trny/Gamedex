import { NavLink } from 'react-router-dom';
import { useFavorites } from '@/hooks/useFavorites';
import { paths } from '@/routes/paths';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const { count } = useFavorites();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `${styles.link} ${isActive ? styles.active : ''}`;

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <NavLink to={paths.home} className={styles.brand}>
          RAWG Explorer
        </NavLink>

        <nav aria-label="Navigation principale">
          <ul className={styles.links}>
            <li>
              <NavLink to={paths.games} className={linkClass} end>
                Jeux
              </NavLink>
            </li>
            <li>
              <NavLink
                to={paths.favorites}
                className={linkClass}
                data-testid="favorites-link"
              >
                Favoris
                {count > 0 && (
                  <span className={styles.badge} aria-hidden="true">
                    {count}
                  </span>
                )}
                <span className="sr-only">
                  {count > 0 ? `, ${count} jeu(x) en favoris` : ''}
                </span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
