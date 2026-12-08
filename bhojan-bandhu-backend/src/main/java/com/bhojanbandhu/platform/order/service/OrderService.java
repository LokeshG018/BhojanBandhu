package com.bhojanbandhu.platform.order.service;

import com.bhojanbandhu.platform.order.dto.request.CreateOrderRequest;
import com.bhojanbandhu.platform.order.dto.response.OrderResponse;
import com.bhojanbandhu.platform.order.enums.OrderStatus;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface OrderService {

    OrderResponse createOrder(String customerEmail, CreateOrderRequest request);

    OrderResponse getOrderById(UUID orderId, String requesterEmail, boolean isAdmin);

    List<OrderResponse> getCustomerOrders(UUID customerId, String requesterEmail, boolean isAdmin);

    List<OrderResponse> getProviderOrders(UUID providerId, LocalDate orderDate, String requesterEmail, boolean isAdmin);

    OrderResponse updateOrderStatus(UUID orderId, String requesterEmail, boolean isAdmin, OrderStatus newStatus);
}
