import axiosClient from "./axiosClient";
import { ENDPOINTS } from "../constants/api";

export const getNotifications = () => axiosClient.get(ENDPOINTS.notifications.list).then((res) => res.data);

export const markAllRead = () => axiosClient.post(ENDPOINTS.notifications.markAllRead).then((res) => res.data);

export const markRead = (id) => axiosClient.post(ENDPOINTS.notifications.markRead(id)).then((res) => res.data);
