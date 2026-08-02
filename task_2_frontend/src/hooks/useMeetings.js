import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  getMeetings,
  getMeetingDetails,
  createMeeting,
  updateMeeting,
  deleteMeeting,
  joinMeeting,
  leaveMeeting,
  getParticipants,
  getMeetingHistory,
} from "../services/meeting.api";

const KEYS = {
  all: ["meetings"],
  list: (params) => ["meetings", "list", params],
  detail: (id) => ["meetings", "detail", id],
  participants: (id) => ["meetings", "participants", id],
  history: (params) => ["meetings", "history", params],
};

export const useMeetingsQuery = (params) =>
  useQuery({ queryKey: KEYS.list(params), queryFn: () => getMeetings(params) });

export const useMeetingDetailsQuery = (meetingId) =>
  useQuery({
    queryKey: KEYS.detail(meetingId),
    queryFn: () => getMeetingDetails(meetingId),
    enabled: Boolean(meetingId),
  });

export const useMeetingParticipantsQuery = (meetingId) =>
  useQuery({
    queryKey: KEYS.participants(meetingId),
    queryFn: () => getParticipants(meetingId),
    enabled: Boolean(meetingId),
    refetchInterval: 10_000,
  });

export const useMeetingHistoryQuery = (params) =>
  useQuery({ queryKey: KEYS.history(params), queryFn: () => getMeetingHistory(params) });

export const useCreateMeetingMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createMeeting,
    onSuccess: () => {
      toast.success("Meeting created");
      queryClient.invalidateQueries({ queryKey: KEYS.all });
    },
    onError: () => toast.error("Could not create meeting"),
  });
};

export const useUpdateMeetingMutation = (meetingId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => updateMeeting(meetingId, payload),
    onSuccess: () => {
      toast.success("Meeting updated");
      queryClient.invalidateQueries({ queryKey: KEYS.detail(meetingId) });
      queryClient.invalidateQueries({ queryKey: KEYS.all });
    },
    onError: () => toast.error("Could not update meeting"),
  });
};

export const useDeleteMeetingMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteMeeting,
    onSuccess: () => {
      toast.success("Meeting deleted");
      queryClient.invalidateQueries({ queryKey: KEYS.all });
    },
    onError: () => toast.error("Could not delete meeting"),
  });
};

export const useJoinMeetingMutation = () =>
  useMutation({
    mutationFn: ({ meetingId, payload }) => joinMeeting(meetingId, payload),
    onError: () => toast.error("Could not join meeting"),
  });

export const useLeaveMeetingMutation = () =>
  useMutation({
    mutationFn: (meetingId) => leaveMeeting(meetingId),
  });
