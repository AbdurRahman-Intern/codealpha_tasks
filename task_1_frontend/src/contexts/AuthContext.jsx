import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import toast from 'react-hot-toast';
import { registerForceLogout } from '../api/axios';
import { authService } from '../features/auth/services/authService';
import {
  clearTokens,
  getRefreshToken,
  hasValidSession,
  setTokens,
} from '../utils/tokenStorage';

export const AuthContext = createContext(null);

/**
 * Global authentication state, exposed via Context API (per spec — React
 * Query is used for *server* cache, Context is used for the cross-cutting
 * "who is logged in right now" concern that layouts/routes/navbar all need).
 *
 * Responsibilities:
 *  - Bootstraps session on app load by checking for stored tokens and
 *    fetching the current user.
 *  - Exposes login/register/logout/refreshUser to the rest of the app.
 *  - Registers a force-logout handler with axios.js so an unrecoverable
 *    401 (expired refresh token) anywhere in the app cleanly logs the user
 *    out instead of leaving the UI in a broken half-authenticated state.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = useCallback(async ({ silent = false } = {}) => {
    const refreshToken = getRefreshToken();
    try {
      if (refreshToken) await authService.logout(refreshToken);
    } catch {
      // Best-effort — the backend call may fail if the token already
      // expired. We still want to clear local state regardless.
    } finally {
      clearTokens();
      setUser(null);
      setIsAuthenticated(false);
      if (!silent) toast.success('Logged out successfully');
    }
  }, []);

  // Let axios.js force a logout on unrecoverable 401s (e.g. refresh token
  // expired/revoked) without creating a circular import between the two.
  useEffect(() => {
    registerForceLogout(() => {
      clearTokens();
      setUser(null);
      setIsAuthenticated(false);
      toast.error('Your session expired. Please log in again.');
    });
  }, []);

  const bootstrapSession = useCallback(async () => {
    if (!hasValidSession()) {
      setIsLoading(false);
      return;
    }
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      setIsAuthenticated(true);
    } catch {
      clearTokens();
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    bootstrapSession();
  }, [bootstrapSession]);

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials);
    setTokens({ access: data.access, refresh: data.refresh });
    setUser(data.user);
    setIsAuthenticated(true);
    return data.user;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await authService.register(payload);
    // Auto-login after registration if the backend returns tokens directly;
    // otherwise the caller can redirect to /login.
    if (data.access && data.refresh) {
      setTokens({ access: data.access, refresh: data.refresh });
      setUser(data.user);
      setIsAuthenticated(true);
    }
    return data;
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      return currentUser;
    } catch (error) {
      return null;
    }
  }, []);

  const updateUserLocally = useCallback((partialUser) => {
    setUser((prev) => (prev ? { ...prev, ...partialUser } : prev));
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      isLoading,
      login,
      register,
      logout,
      refreshUser,
      updateUserLocally,
    }),
    [user, isAuthenticated, isLoading, login, register, logout, refreshUser, updateUserLocally]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
