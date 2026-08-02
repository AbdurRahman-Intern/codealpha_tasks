import axios from 'axios';
import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
} from '../utils/tokenStorage';

/**
 * Base URL is read from the environment so the same build can be pointed
 * at local / staging / production Django REST Framework backends.
 * Configure VITE_API_BASE_URL in your .env files, e.g.
 *   VITE_API_BASE_URL=http://localhost:8000/api
 */
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

/**
 * Main Axios instance used by every service/feature in the app.
 * Do NOT import raw `axios` anywhere else in the codebase — always import
 * this configured instance so auth headers + refresh logic stay centralized.
 */
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

/**
 * A second, "bare" instance is required for the token refresh call itself.
 * If we reused `api`, the refresh request would be intercepted by its own
 * response interceptor and could recurse infinitely on failure.
 */
const refreshClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * AuthContext registers a logout callback here on mount. This lets the
 * interceptor force a full logout (clear tokens + redirect) when the
 * refresh token itself is invalid/expired, without axios.js importing
 * AuthContext directly (which would create a circular dependency between
 * the context and the api layer).
 */
let onForceLogout = () => {
  window.location.href = '/login';
};
export const registerForceLogout = (handler) => {
  onForceLogout = handler;
};

/* ------------------------------------------------------------------ */
/* Request interceptor: attach the current access token to every call */
/* ------------------------------------------------------------------ */
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ------------------------------------------------------------------ */
/* Response interceptor: on 401, silently refresh the access token and */
/* retry the original request. Concurrent 401s are queued so only one */
/* refresh request is ever in flight at a time.                        */
/* ------------------------------------------------------------------ */
let isRefreshing = false;
let pendingQueue = [];

const processQueue = (error, token = null) => {
  pendingQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  pendingQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { response, config: originalRequest } = error;

    // Network error / no response at all — nothing we can do here.
    if (!response) {
      return Promise.reject(error);
    }

    const isAuthEndpoint =
      originalRequest?.url?.includes('/accounts/login/') ||
      originalRequest?.url?.includes('/accounts/register/') ||
      originalRequest?.url?.includes('/accounts/refresh/');

    if (response.status === 401 && !originalRequest._retry && !isAuthEndpoint) {
      const refreshToken = getRefreshToken();

      // No refresh token available at all — force logout immediately.
      if (!refreshToken) {
        clearTokens();
        onForceLogout();
        return Promise.reject(error);
      }

      if (isRefreshing) {
        // A refresh is already in progress; queue this request until it
        // resolves, then retry with the new token.
        return new Promise((resolve, reject) => {
          pendingQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await refreshClient.post('/accounts/refresh/', {
          refresh: refreshToken,
        });

        // DRF SimpleJWT returns { access } by default, or { access, refresh }
        // if ROTATE_REFRESH_TOKENS is enabled on the backend.
        const newAccessToken = data.access;
        const newRefreshToken = data.refresh || refreshToken;

        setTokens({ access: newAccessToken, refresh: newRefreshToken });
        processQueue(null, newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        clearTokens();
        onForceLogout();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
