import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Loader from "../components/ui/Loader";
import { ROUTES } from "../constants/routes";

// Keeps already-authenticated users out of /login, /register, etc.
export default function PublicRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <Loader fullscreen />;
  if (isAuthenticated) return <Navigate to={ROUTES.DASHBOARD} replace />;

  return <Outlet />;
}
