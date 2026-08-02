/**
 * Centralized JWT storage.
 *
 * Tradeoff note: the most secure place for refresh tokens is an httpOnly
 * cookie set by the backend (invisible to JS, immune to XSS). Since this is
 * a pure SPA talking to a separate DRF API (no shared domain/cookie setup
 * assumed), we fall back to the next-best pattern:
 *   - access token  -> localStorage (short-lived, ~5-15min)
 *   - refresh token -> localStorage (longer-lived, used only by axios.js)
 * All reads/writes go through this single module so swapping the strategy
 * later (e.g. to httpOnly cookies once the backend supports it) only
 * requires editing this file.
 */

const ACCESS_TOKEN_KEY = 'pms_access_token';
const REFRESH_TOKEN_KEY = 'pms_refresh_token';

export const getAccessToken = () => localStorage.getItem(ACCESS_TOKEN_KEY);

export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN_KEY);

export const setTokens = ({ access, refresh }) => {
  if (access) localStorage.setItem(ACCESS_TOKEN_KEY, access);
  if (refresh) localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
};

export const clearTokens = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

export const hasValidSession = () => Boolean(getAccessToken() && getRefreshToken());
