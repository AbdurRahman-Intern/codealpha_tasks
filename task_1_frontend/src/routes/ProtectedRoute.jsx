import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/ui/Loader';
import { ROUTES } from '../constants/routes';

/**
 * Guards every authenticated route. While the AuthContext is still
 * bootstrapping (checking localStorage / fetching /auth/me), we show a
 * full-screen loader instead of flashing the login page. Once resolved,
 * unauthenticated users are redirected to /login and the attempted
 * location is preserved so login can send them back afterward.
 */
const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <Loader fullScreen label="Loading your workspace..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
