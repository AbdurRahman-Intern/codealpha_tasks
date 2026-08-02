import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { commentService } from "../services/commentService";
import { queryKeys } from "../../../constants/queryKeys";

/**
 * "Real-time UI updates" for comments are achieved via React Query
 * invalidation rather than websockets: every mutation invalidates the
 * comments list for that task, so the UI re-fetches and re-renders
 * immediately after add/edit/delete without any manual state syncing.
 */
export const useCommentsQuery = (taskId) =>
  useQuery({
    queryKey: queryKeys.comments.byTask(taskId),
    queryFn: () => commentService.list(taskId),
    enabled: Boolean(taskId),
  });

export const useAddCommentMutation = (taskId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (comment) => commentService.create({ taskId, comment }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.comments.byTask(taskId),
      });
    },
    onError: () => toast.error("Failed to post comment"),
  });
};

export const useUpdateCommentMutation = (taskId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ commentId, comment }) =>
      commentService.update({ taskId, commentId, comment }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.comments.byTask(taskId),
      });
      toast.success("Comment updated");
    },
    onError: () => toast.error("Failed to update comment"),
  });
};

export const useDeleteCommentMutation = (taskId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (commentId) => commentService.remove({ taskId, commentId }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.comments.byTask(taskId),
      });
      toast.success("Comment deleted");
    },
    onError: () => toast.error("Failed to delete comment"),
  });
};
