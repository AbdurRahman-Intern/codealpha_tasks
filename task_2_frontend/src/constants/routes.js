// Route path constants — import these instead of hardcoding strings
// so renames only ever happen in one place.
export const ROUTES = {
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",

  DASHBOARD: "/",
  MEETINGS: "/meetings",
  MEETING_DETAILS: "/meetings/:meetingId",
  CREATE_MEETING: "/meetings/new",
  VIDEO_CALL: "/meetings/:meetingId/room",

  CHAT: "/chat",
  WHITEBOARD: "/whiteboard",
  FILES: "/files",

  PROFILE: "/profile",
  SETTINGS: "/settings",

  NOT_FOUND: "*",
};

export const buildRoute = (pattern, params = {}) =>
  Object.entries(params).reduce((path, [key, value]) => path.replace(`:${key}`, value), pattern);
