import { Link } from 'react-router-dom';
import { paths } from '@/routes/paths';
import type { Company } from '@/types';
import styles from './CompanyList.module.css';

interface CompanyListProps {
  companies: ReadonlyArray<Company>;
  linkToPublisher?: boolean; // si vrai, lien vers la page éditeur
}

export const CompanyList = ({
  companies,
  linkToPublisher = false,
}: CompanyListProps) => (
  <ul className={styles.list}>
    {companies.map((company) => (
      <li key={company.id}>
        {linkToPublisher ? (
          <Link to={paths.publisher(company.id)} className={styles.chip}>
            {company.name}
          </Link>
        ) : (
          <span className={styles.chip}>{company.name}</span>
        )}
      </li>
    ))}
  </ul>
);
