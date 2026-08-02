import axiosClient from "./axiosClient";
import { ENDPOINTS } from "../constants/api";

export const getConversations = () => axiosClient.get(ENDPOINTS.chat.conversations).then((res) => res.data);

export const getMessages = (conversationId, params) =>
  axiosClient.get(ENDPOINTS.chat.messages(conversationId), { params }).then((res) => res.data);

export const sendMessage = (conversationId, payload) =>
  axiosClient.post(ENDPOINTS.chat.send(conversationId), payload).then((res) => res.data);
