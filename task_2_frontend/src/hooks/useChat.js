import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getConversations, getMessages, sendMessage } from "../services/chat.api";

export const useConversationsQuery = () =>
  useQuery({ queryKey: ["chat", "conversations"], queryFn: getConversations });

export const useMessagesQuery = (conversationId) =>
  useQuery({
    queryKey: ["chat", "messages", conversationId],
    queryFn: () => getMessages(conversationId),
    enabled: Boolean(conversationId),
  });

export const useSendMessageMutation = (conversationId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => sendMessage(conversationId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chat", "messages", conversationId] });
    },
  });
};
