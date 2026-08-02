import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './routes/ProtectedRoute';
import GuestRoute from './routes/GuestRoute';
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';
import LoginPage from './features/auth/pages/LoginPage';
import RegisterPage from './features/auth/pages/RegisterPage';
import ProfilePage from './features/auth/pages/ProfilePage';
import DashboardPage from './features/dashboard/pages/DashboardPage';
import ProjectsListPage from './features/projects/pages/ProjectsListPage';
import ProjectDetailPage from './features/projects/pages/ProjectDetailPage';
import TasksListPage from './features/tasks/pages/TasksListPage';
import TaskDetailPage from './features/tasks/pages/TaskDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import { ROUTES } from './constants/routes';

/**
 * Root route tree. Structure:
 *   /login, /register           -> AuthLayout, guarded by GuestRoute
 *   /, /projects, /tasks, ...   -> DashboardLayout, guarded by ProtectedRoute
 *   *                            -> 404
 *
 * Nesting layouts under their guard route (rather than the other way
 * around) means the guard's redirect logic runs once per layout, and every
 * child route automatically inherits both the layout chrome and the auth
 * check without repeating either.
 */
function App() {
  return (
    <Routes>
      {/* Guest-only routes */}
      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        </Route>
      </Route>

      {/* Authenticated routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />

          <Route path={ROUTES.PROJECTS} element={<ProjectsListPage />} />
          <Route path={ROUTES.PROJECT_DETAIL} element={<ProjectDetailPage />} />

          <Route path={ROUTES.TASKS} element={<TasksListPage />} />
          <Route path={ROUTES.TASK_DETAIL} element={<TaskDetailPage />} />
        </Route>
      </Route>

      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to={ROUTES.NOT_FOUND} replace />} />
    </Routes>
  );
}

export default App;
