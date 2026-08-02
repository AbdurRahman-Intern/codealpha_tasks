// Central place for backend endpoint configuration.
// Nothing in this codebase should hardcode a URL — everything reads from here,
// which in turn reads from environment variables (.env). Point these at your
// Django REST Framework backend when you deploy.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "/";

export const ENDPOINTS = {
  auth: {
    login: "/account/login/",
    register: "/account/register/",
    forgotPassword: "/account/forgot-password/",
    resetPassword: "/account/reset-password/",
    refresh: "/account/refresh/",
    me: "/account/me/",
    logout: "/account/logout/",
  },
  meetings: {
    list: "/meetings/list/",
    detail: (id) => `/meetings/${id}/`,
    create: "/meetings/",
    update: (id) => `/meetings/${id}/`,
    delete: (id) => `/meetings/${id}/`,
    join: (id) => `/meetings/${id}/join/`,
    leave: (id) => `/meetings/${id}/leave/`,
    participants: (id) => `/meetings/${id}/participants/`,
    history: "/meetings/history/",
  },
  chat: {
    conversations: "/chat/conversations/",
    messages: (conversationId) =>
      `/chat/conversations/${conversationId}/messages/`,
    send: (conversationId) => `/chat/conversations/${conversationId}/messages/`,
  },
  profile: {
    me: "/profile/me/",
    update: "/profile/me/",
    avatar: "/profile/me/avatar/",
    changePassword: "/profile/me/change-password/",
  },
  files: {
    list: "/files/",
    upload: "/files/upload/",
    download: (id) => `/files/${id}/download/`,
    delete: (id) => `/files/${id}/`,
  },
  notifications: {
    list: "/notifications/",
    markAllRead: "/notifications/mark-all-read/",
    markRead: (id) => `/notifications/${id}/read/`,
  },
};
