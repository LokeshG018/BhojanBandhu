package com.bhojanbandhu.platform.order.dto.response;

import com.bhojanbandhu.platform.order.enums.MealSession;
import com.bhojanbandhu.platform.order.enums.OrderStatus;
import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import com.bhojanbandhu.platform.payment.enums.PaymentStatus;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
public class OrderResponse {

    private UUID id;
    private String orderNumber;
    private UUID customerId;
    private String customerName;
    private UUID providerId;
    private String kitchenName;
    private UUID mealId;
    private String mealName;
    private BigDecimal unitPrice;
    private Integer quantity;
    private BigDecimal totalAmount;
    private LocalDate orderDate;
    private MealSession mealSession;
    private String deliveryAddress;
    private String specialInstructions;
    private OrderStatus status;
    private PaymentStatus paymentStatus;
    private PaymentMethod paymentMethod;
    private String paymentReference;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
