import api from "./api";

export const notificationService = {
  getMyNotifications: () => api.get("/notifications/me"),
  markAsRead: (id) => api.patch(`/notifications/${id}/read`),
};
