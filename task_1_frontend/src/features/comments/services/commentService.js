import api from "../../../api/axios";

/**
 * Comment service — assumed DRF endpoints, nested under tasks:
 *   GET    /tasks/:taskId/comments/
 *   POST   /tasks/:taskId/comments/       { content }
 *   PATCH  /tasks/:taskId/comments/:id/    { content }
 *   DELETE /tasks/:taskId/comments/:id/
 */
export const commentService = {
  list: async (taskId) => {
    const { data } = await api.get(`/tasks/${taskId}/comments/`);
    return data;
  },

  create: async ({ taskId, comment }) => {
    const { data } = await api.post(`/tasks/${taskId}/comments/create/`, {
      comment,
    });
    return data;
  },
  update: async ({ taskId, commentId, comment }) => {
    const { data } = await api.patch(
      `/tasks/${taskId}/comments/${commentId}/`,
      { comment },
    );
    return data;
  },
  remove: async ({ taskId, commentId }) => {
    await api.delete(`/tasks/${taskId}/comments/${commentId}/`);
    return commentId;
  },
};
