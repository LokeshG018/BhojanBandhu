import api from "./api";

export const mealService = {
  getPublicMeals: (params) => api.get("/meals", { params }),
  getMealById: (id) => api.get(`/meals/${id}`),
  getProviderMeals: (providerId) => api.get(`/providers/${providerId}/meals`),
  createMeal: (providerId, payload) => api.post(`/providers/${providerId}/meals`, payload),
  updateMeal: (providerId, mealId, payload) => api.put(`/providers/${providerId}/meals/${mealId}`, payload),
  updateMealAvailability: (providerId, mealId, isAvailable) =>
    api.patch(`/providers/${providerId}/meals/${mealId}/availability`, { isAvailable }),
  deleteMeal: (providerId, mealId) => api.delete(`/providers/${providerId}/meals/${mealId}`),
};
