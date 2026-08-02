import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Button from '../components/ui/Button';
import { ROUTES } from '../constants/routes';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface px-4 text-center">
      <div className="w-14 h-14 rounded-full bg-surface-elevated flex items-center justify-center mb-5">
        <Compass className="w-6 h-6 text-accent-400" />
      </div>
      <h1 className="font-display text-3xl font-bold text-ink mb-2">Page not found</h1>
      <p className="text-sm text-ink-muted max-w-sm mb-6">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link to={ROUTES.DASHBOARD}>
        <Button>Back to dashboard</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
