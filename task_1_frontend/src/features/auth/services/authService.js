import api from "../../../api/axios";

/**
 * Auth service — thin wrapper around the DRF auth endpoints.
 * Assumed backend contract (adjust paths to match your DRF urls.py):
 *   POST /accounts/register/       { email, username, password, ... } -> user
 *   POST /accounts/login/          { email, password } -> { access, refresh, user }
 *   POST /accounts/token/refresh/  { refresh } -> { access }
 *   POST /accounts/logout/         { refresh } -> 205
 *   GET  /accounts/profile/             -> user
 *   PATCH /accounts/profile/update/            -> user
 *   POST /accounts/change-password/ { old_password, new_password }
 */
export const authService = {
  login: async (credentials) => {
    const { data } = await api.post("/accounts/login/", credentials);
    return data;
  },

  register: async (payload) => {
    const { data } = await api.post("/accounts/register/", payload);
    return data;
  },

  logout: async (refreshToken) => {
    const { data } = await api.post("/accounts/logout/", {
      refresh: refreshToken,
    });
    return data;
  },

  getCurrentUser: async () => {
    const { data } = await api.get("/accounts/profile/");
    return data;
  },

  updateProfile: async (payload) => {
    // multipart if payload contains a File (avatar upload), else JSON
    const isMultipart = payload instanceof FormData;
    const { data } = await api.put("/accounts/profile/update/", payload, {
      headers: isMultipart
        ? { "Content-Type": "multipart/form-data" }
        : undefined,
    });
    return data;
  },

  changePassword: async (payload) => {
    const { data } = await api.post("/accounts/change-password/", payload);
    return data;
  },
};
