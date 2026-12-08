package com.bhojanbandhu.platform.subscription.dto.request;

import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Setter
public class CreateSubscriptionRequest {

    @NotNull(message = "Plan ID is required")
    private UUID planId;

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    @NotBlank(message = "Delivery address is required")
    @Size(max = 400)
    private String deliveryAddress;

    @Size(max = 500)
    private String dietaryNotes;

    private PaymentMethod paymentMethod = PaymentMethod.UPI;
}
