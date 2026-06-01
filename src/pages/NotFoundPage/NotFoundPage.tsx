import { Link } from 'react-router-dom';
import { Button } from '@/components/atoms';
import { StateMessage } from '@/components/molecules';
import { paths } from '@/routes/paths';

export const NotFoundPage = () => (
  <StateMessage
    title="404 - Page introuvable"
    description="La page que vous cherchez n'existe pas ou a été déplacée."
    action={
      <Link to={paths.home}>
        <Button>Retour à l'accueil</Button>
      </Link>
    }
  />
);
