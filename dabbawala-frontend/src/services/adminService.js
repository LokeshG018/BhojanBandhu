import api from "./api";

export const adminService = {
  dashboard: () => api.get("/admin/dashboard"),
  list: (resource, params) => api.get(`/admin/${resource}`, { params }),
  detail: (resource, id) => api.get(`/admin/${resource}/${id}`),
  create: (resource, payload) => api.post(`/admin/${resource}`, payload),
  update: (resource, id, payload) => api.put(`/admin/${resource}/${id}`, payload),
  remove: (resource, id) => api.delete(`/admin/${resource}/${id}`),
};
