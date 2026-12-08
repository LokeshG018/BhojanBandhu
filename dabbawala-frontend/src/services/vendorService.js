import api from "./api";

export const vendorService = {
  getMyProvider: () => api.get("/providers/me"),
  createProvider: (payload) => api.post("/providers", payload),
  updateProvider: (providerId, payload) => api.put(`/providers/${providerId}`, payload),
  updateProviderStatus: (providerId, active) => api.patch(`/providers/${providerId}/status`, { active }),
  createMeal: (providerId, payload) => api.post(`/providers/${providerId}/meals`, payload),
  updateMeal: (providerId, mealId, payload) => api.put(`/providers/${providerId}/meals/${mealId}`, payload),
  updateMealAvailability: (providerId, mealId, isAvailable) =>
    api.patch(`/providers/${providerId}/meals/${mealId}/availability`, { isAvailable }),
  deleteMeal: (providerId, mealId) => api.delete(`/providers/${providerId}/meals/${mealId}`),
  createPlan: (providerId, payload) => api.post(`/providers/${providerId}/plans`, payload),
  updatePlan: (providerId, planId, payload) => api.put(`/providers/${providerId}/plans/${planId}`, payload),
  updatePlanStatus: (providerId, planId, isActive) =>
    api.patch(`/providers/${providerId}/plans/${planId}/status`, { isActive }),
  getProviderOrders: (providerId, date) =>
    api.get(`/orders/provider/${providerId}`, { params: date ? { date } : undefined }),
  updateOrderStatus: (orderId, status) => api.patch(`/orders/${orderId}/status`, { status }),
  getProviderSubscriptions: (providerId) => api.get(`/subscriptions/provider/${providerId}`),
};
