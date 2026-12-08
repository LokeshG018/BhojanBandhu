import api from "./api";

export const orderService = {
  createOrder: (payload) => api.post("/orders", payload),
  getOrderById: (orderId) => api.get(`/orders/${orderId}`),
  getCustomerOrders: (customerId) => api.get(`/orders/customer/${customerId}`),
  getProviderOrders: (providerId, date) =>
    api.get(`/orders/provider/${providerId}`, { params: date ? { date } : undefined }),
  updateOrderStatus: (orderId, status) => api.patch(`/orders/${orderId}/status`, { status }),
};
