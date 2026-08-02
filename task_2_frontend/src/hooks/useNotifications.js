import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getNotifications, markAllRead, markRead } from "../services/notification.api";

const KEY = ["notifications"];

export const useNotificationsQuery = () => useQuery({ queryKey: KEY, queryFn: getNotifications });

export const useMarkAllReadMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markAllRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useMarkReadMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
