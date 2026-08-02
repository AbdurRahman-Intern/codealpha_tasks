# Connectly — Real-Time Communication Platform (Frontend)

Frontend-only React app for a Google Meet / Teams / Zoom–style platform. Built to plug straight into a **Django REST Framework** backend — no backend logic, no hardcoded URLs, no API calls inside components.

## Stack
React 18 (Vite) · React Router v7 · Tailwind CSS · Context API · TanStack React Query · Axios · React Hook Form + Zod · React Hot Toast · Lucide React · Socket.io-client · WebRTC

## Getting started

```bash
npm install
cp .env.example .env   # point at your DRF backend
npm run dev
```

## Connecting your backend

1. Set `VITE_API_BASE_URL` and `VITE_SOCKET_URL` in `.env`.
2. Update the endpoint paths in `src/constants/api.js` (`ENDPOINTS`) to match your DRF URL config.
3. All HTTP calls live in `src/services/*.api.js` — nothing else in the app touches axios directly.
4. Real-time events go through `src/services/socket.js`. Your backend (Django Channels or similar) needs to emit/consume: `chat:message`, `chat:typing`, `meeting:participant-joined`, `meeting:participant-left`, `notification:new`, `webrtc:offer`, `webrtc:answer`, `webrtc:ice-candidate`.
5. `src/services/webrtc.js` implements the peer connection / signaling client. It expects your backend to relay the `webrtc:*` socket events between participants in the same meeting room — no media ever passes through your server.

## Folder structure

```
src/
  app/            # ErrorBoundary and app-level wiring
  components/     # ui/ (Button, Input, Modal, ...) and layout/ (Sidebar, Navbar, ...)
  layouts/        # DashboardLayout, AuthLayout
  pages/          # NotFound, ErrorPage
  features/       # auth, dashboard, meetings, chat, whiteboard, files, profile
  hooks/          # React Query hooks (useMeetings, useProfile, useChat, ...)
  services/       # axiosClient + *.api.js + socket.js + webrtc.js
  contexts/       # AuthContext, ThemeContext, SocketContext
  routes/         # ProtectedRoute, PublicRoute, AppRoutes
  utils/          # formatters etc.
  constants/      # api.js (endpoints), routes.js (paths)
```

## Notes

- Video call UI (`features/meetings/pages/VideoCallPage.jsx`) renders a mock participant roster so the room looks right before signaling is wired up — swap in live data from your socket connection.
- Dark mode is class-based (`darkMode: "class"` in `tailwind.config.js`) and persisted to `localStorage`.
- JWT access/refresh tokens are stored in `localStorage` and auto-refreshed by the axios interceptor in `services/axiosClient.js`.
