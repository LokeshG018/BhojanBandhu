import api from "./api";

export const subscriptionService = {
  getPublicPlans: (params) => api.get("/plans", { params }),
  getProviderPlans: (providerId) => api.get(`/providers/${providerId}/plans`),
  createPlan: (providerId, payload) => api.post(`/providers/${providerId}/plans`, payload),
  updatePlan: (providerId, planId, payload) => api.put(`/providers/${providerId}/plans/${planId}`, payload),
  updatePlanStatus: (providerId, planId, isActive) =>
    api.patch(`/providers/${providerId}/plans/${planId}/status`, { isActive }),

  createSubscription: (payload) => api.post("/subscriptions", payload),
  getSubscriptionById: (id) => api.get(`/subscriptions/${id}`),
  getCustomerSubscriptions: (customerId) => api.get(`/subscriptions/customer/${customerId}`),
  getProviderSubscriptions: (providerId) => api.get(`/subscriptions/provider/${providerId}`),
  pauseSubscription: (id, payload) => api.post(`/subscriptions/${id}/pause`, payload),
  resumeSubscription: (id) => api.post(`/subscriptions/${id}/resume`),
  cancelSubscription: (id) => api.post(`/subscriptions/${id}/cancel`),
};
