import axiosClient from "./axiosClient";
import { ENDPOINTS } from "../constants/api";

export const getMeetings = (params) =>
  axiosClient.get(ENDPOINTS.meetings.list, { params }).then((res) => res.data);

export const getMeetingDetails = (meetingId) =>
  axiosClient.get(ENDPOINTS.meetings.detail(meetingId)).then((res) => res.data);

export const createMeeting = (payload) =>
  axiosClient.post(ENDPOINTS.meetings.create, payload).then((res) => res.data);

export const updateMeeting = (meetingId, payload) =>
  axiosClient
    .patch(ENDPOINTS.meetings.update(meetingId), payload)
    .then((res) => res.data);

export const deleteMeeting = (meetingId) =>
  axiosClient
    .delete(ENDPOINTS.meetings.delete(meetingId))
    .then((res) => res.data);

export const joinMeeting = (meetingId) =>
  axiosClient.post(ENDPOINTS.meetings.join(meetingId)).then((res) => res.data);

export const leaveMeeting = (meetingId) =>
  axiosClient.post(ENDPOINTS.meetings.leave(meetingId)).then((res) => res.data);

export const getParticipants = (meetingId) =>
  axiosClient
    .get(ENDPOINTS.meetings.participants(meetingId))
    .then((res) => res.data);

export const getMeetingHistory = (params) =>
  axiosClient
    .get(ENDPOINTS.meetings.history, { params })
    .then((res) => res.data);
