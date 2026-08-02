# Flowspace — Project Management System (Frontend)

A production-ready React frontend for a Project Management System (Asana/Trello/ClickUp-style),
built with Vite, Tailwind CSS, React Query, React Router, React Hook Form, and JWT auth against a
Django REST Framework backend.

## Getting started

```bash
npm install
cp .env.example .env   # then set VITE_API_BASE_URL to your DRF backend
npm run dev
```

## Architecture

```
src/
  api/            axios.js — the one Axios instance, with JWT attach + refresh interceptors
  constants/      routes.js, queryKeys.js, options.js — single source of truth for paths/keys/enums
  contexts/       AuthContext.jsx — current user, login/register/logout, session bootstrap
  hooks/          useAuth, useDebounce, usePagination — cross-cutting hooks
  components/
    ui/           Button, Input, Textarea, Modal, Dropdown, Card, Table, Pagination, Loader,
                   EmptyState, Avatar, Badge, ConfirmationModal — the reusable design system
    layout/       Sidebar, Navbar, SearchBar
  layouts/        DashboardLayout (sidebar+navbar shell), AuthLayout (centered auth card)
  routes/         ProtectedRoute, GuestRoute
  features/
    auth/         services, hooks, pages (Login, Register, Profile)
    projects/     services, hooks, components, pages (CRUD, members, roles)
    tasks/         services, hooks, components, pages (CRUD, status/priority/assignee, filters)
    comments/      services, hooks, components (list/add/edit/delete, query-invalidation "real-time")
    dashboard/     services, hooks, components, pages (stat cards, charts, task widgets)
  pages/          NotFoundPage
  utils/          tokenStorage, formatters, badgeHelpers
```

Every feature follows the same internal shape: `services/` (Axios calls) → `hooks/` (React Query
useQuery/useMutation, query keys from `constants/queryKeys.js`) → `components/` (presentational,
feature-specific) → `pages/` (route-level composition).

## Backend contract

This frontend assumes conventional DRF REST endpoints (see comments at the top of each
`*Service.js` file for the exact expected shape) plus SimpleJWT-style auth:

- `POST /auth/login/`, `/auth/register/`, `/auth/token/refresh/`, `/auth/logout/`
- `GET/PATCH /auth/me/`, `POST /auth/change-password/`
- `GET/POST /projects/`, `GET/PATCH/DELETE /projects/:id/`
- `GET/POST /projects/:id/members/`, `PATCH/DELETE /projects/:id/members/:memberId/`
- `GET/POST /tasks/`, `GET/PATCH/DELETE /tasks/:id/`
- `GET/POST /tasks/:id/comments/`, `PATCH/DELETE /tasks/:id/comments/:id/`
- `GET /dashboard/summary/`

Adjust paths in the relevant service file if your DRF `urls.py` differs — nothing else in the
app needs to change since components only ever talk to services, never to Axios directly.
