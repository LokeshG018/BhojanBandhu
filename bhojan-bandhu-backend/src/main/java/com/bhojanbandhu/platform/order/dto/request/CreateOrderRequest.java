package com.bhojanbandhu.platform.order.dto.request;

import com.bhojanbandhu.platform.order.enums.MealSession;
import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Setter
public class CreateOrderRequest {

    @NotNull(message = "Meal ID is required")
    private UUID mealId;

    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1")
    @Max(value = 20, message = "Quantity cannot exceed 20")
    private Integer quantity;

    @NotNull(message = "Order date is required")
    private LocalDate orderDate;

    @NotNull(message = "Meal session is required")
    private MealSession mealSession;

    @NotBlank(message = "Delivery address is required")
    @Size(max = 400)
    private String deliveryAddress;

    @Size(max = 500)
    private String specialInstructions;

    private PaymentMethod paymentMethod = PaymentMethod.UPI;
}
