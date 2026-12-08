import api from "./api";

export const providerService = {
  getPublicProviders: (params) => api.get("/providers", { params }),
  getProviderById: (id) => api.get(`/providers/${id}`),
  getMyProvider: () => api.get("/providers/me"),
  createProvider: (payload) => api.post("/providers", payload),
  updateProvider: (id, payload) => api.put(`/providers/${id}`, payload),
  updateProviderStatus: (id, active) => api.patch(`/providers/${id}/status`, { active }),
};
