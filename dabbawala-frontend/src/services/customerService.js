import api from "./api";

export const customerService = {
  getProviders: (params) => api.get("/providers", { params }),
  getProviderById: (providerId) => api.get(`/providers/${providerId}`),
  getProviderMeals: (providerId) => api.get(`/catalog/providers/${providerId}/meals`),
  getProviderPlans: (providerId) => api.get(`/catalog/providers/${providerId}/plans`),
  placeOrder: (payload) => api.post("/orders", payload),
  getCustomerOrders: (customerId) => api.get(`/orders/customer/${customerId}`),
  cancelOrder: (orderId) => api.patch(`/orders/${orderId}/status`, { status: "CANCELLED" }),
  createSubscription: (payload) => api.post("/subscriptions", payload),
  getCustomerSubscriptions: (customerId) => api.get(`/subscriptions/customer/${customerId}`),
  pauseSubscription: (id, payload) => api.post(`/subscriptions/${id}/pause`, payload),
  resumeSubscription: (id) => api.post(`/subscriptions/${id}/resume`),
  cancelSubscription: (id) => api.post(`/subscriptions/${id}/cancel`),
};
