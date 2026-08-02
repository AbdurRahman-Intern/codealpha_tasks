import api from "../../../api/axios";

/**
 * Project service — assumed DRF endpoints:
 *   GET    /projects/?search=&ordering=&page=          -> paginated list
 *   POST   /projects/                                   -> create
 *   GET    /projects/:id/                                -> retrieve
 *   PATCH  /projects/:id/                                -> update
 *   DELETE /projects/:id/                                -> delete
 *   GET    /projects/:id/members/                        -> list members
 *   POST   /projects/:id/members/                        { user, role } -> add member
 *   PATCH  /projects/:id/members/:memberId/               { role } -> change role
 *   DELETE /projects/:id/members/:memberId/               -> remove member
 */
export const projectService = {
  list: async (params) => {
    const { data } = await api.get("/projects/list/", { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/projects/${id}/`);
    return data;
  },

  create: async (payload) => {
    const { data } = await api.post("/projects/", payload);
    return data;
  },

  update: async ({ id, payload }) => {
    console.log(id);
    const { data } = await api.put(`/projects/${id}/update/`, payload);
    return data;
  },

  remove: async (id) => {
    await api.delete(`/projects/${id}/delete/`);
    return id;
  },

  listMembers: async (projectId) => {
    const { data } = await api.get(`/projects/${projectId}/members/`);
    return data;
  },

  addMember: async ({ projectId, payload }) => {
    const { data } = await api.post(
      `/projects/${projectId}/members/add/`,
      payload,
    );
    return data;
  },

  updateMemberRole: async ({ projectId, memberId, role }) => {
    const { data } = await api.patch(
      `/projects/${projectId}/members/${memberId}/`,
      { role },
    );
    return data;
  },

  removeMember: async ({ projectId, memberId }) => {
    await api.delete(`/projects/${projectId}/members/${memberId}/`);
    return memberId;
  },
};
