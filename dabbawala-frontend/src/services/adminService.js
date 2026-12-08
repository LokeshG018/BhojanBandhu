import api from "./api";

export const adminService = {
  dashboard: () => api.get("/admin/dashboard"),
  getUsers: (params) => api.get("/admin/users", { params }),
  updateUserStatus: (id, payload) => api.patch(`/admin/users/${id}/status`, payload),
  getProviders: (params) => api.get("/admin/providers", { params }),
  reviewProviderApproval: (id, payload) => api.patch(`/admin/providers/${id}/approval`, payload),
  getOrders: (params) => api.get("/admin/orders", { params }),
  getSubscriptions: (params) => api.get("/admin/subscriptions", { params }),
};
