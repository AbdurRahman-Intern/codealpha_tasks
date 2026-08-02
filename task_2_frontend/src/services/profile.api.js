import axiosClient from "./axiosClient";
import { ENDPOINTS } from "../constants/api";

export const getProfile = () => axiosClient.get(ENDPOINTS.profile.me).then((res) => res.data);

export const updateProfile = (payload) => axiosClient.patch(ENDPOINTS.profile.update, payload).then((res) => res.data);

export const uploadAvatar = (formData) =>
  axiosClient
    .post(ENDPOINTS.profile.avatar, formData, { headers: { "Content-Type": "multipart/form-data" } })
    .then((res) => res.data);

export const changePassword = (payload) =>
  axiosClient.post(ENDPOINTS.profile.changePassword, payload).then((res) => res.data);
