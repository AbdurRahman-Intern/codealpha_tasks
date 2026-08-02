import api from "../../../api/axios";

/**
 * Task service — assumed DRF endpoints:
 *   GET    /tasks/?search=&status=&priority=&project=&assignee=&ordering=&page=
 *   POST   /tasks/                       -> create
 *   GET    /tasks/:id/                    -> retrieve
 *   PATCH  /tasks/:id/                    -> update (also used for status/priority/assignee)
 *   DELETE /tasks/:id/                    -> delete
 *   GET    /tasks/:id/activity/           -> optional activity log
 */
export const taskService = {
  list: async (params) => {
    const { data } = await api.get("/tasks/list/", { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/tasks/${id}/`);
    return data;
  },

  create: async (payload) => {
    const { data } = await api.post("/tasks/", payload);
    return data;
  },

  update: async ({ id, payload }) => {
    const { data } = await api.put(`/tasks/${id}/update/`, payload);
    return data;
  },

  remove: async (id) => {
    await api.delete(`/tasks/${id}/delete/`);
    return id;
  },

  changeStatus: async ({ id, status }) => {
    const { data } = await api.put(`/tasks/${id}/status/`, { status });
    return data;
  },
  changePriority: async ({ id, priority }) => {
    const { data } = await api.put(`/tasks/${id}/priority/`, { priority });
    return data;
  },

  assign: async ({ id, assignee }) => {
    const { data } = await api.patch(`/tasks/${id}/`, { assignee });
    return data;
  },
};
