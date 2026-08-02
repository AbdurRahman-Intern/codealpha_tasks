/**
 * Single source of truth for every route path in the app.
 * Import ROUTES instead of hardcoding path strings so refactors (e.g.
 * renaming /projects to /workspaces) only require editing this file.
 */
export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',

  DASHBOARD: '/',
  PROFILE: '/profile',

  PROJECTS: '/projects',
  PROJECT_DETAIL: '/projects/:projectId',
  projectDetail: (id) => `/projects/${id}`,

  TASKS: '/tasks',
  TASK_DETAIL: '/tasks/:taskId',
  taskDetail: (id) => `/tasks/${id}`,

  NOT_FOUND: '*',
};
