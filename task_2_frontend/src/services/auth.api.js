import axiosClient from "./axiosClient";
import { ENDPOINTS } from "../constants/api";

// Every function here returns the raw backend payload.
// Django REST Framework is expected to return { access, refresh, user } on login/register.
export const login = (payload) => axiosClient.post(ENDPOINTS.auth.login, payload).then((res) => res.data);

export const register = (payload) => axiosClient.post(ENDPOINTS.auth.register, payload).then((res) => res.data);

export const forgotPassword = (payload) =>
  axiosClient.post(ENDPOINTS.auth.forgotPassword, payload).then((res) => res.data);

export const resetPassword = (payload) =>
  axiosClient.post(ENDPOINTS.auth.resetPassword, payload).then((res) => res.data);

export const getCurrentUser = () => axiosClient.get(ENDPOINTS.auth.me).then((res) => res.data);

export const logout = () => axiosClient.post(ENDPOINTS.auth.logout).then((res) => res.data);
