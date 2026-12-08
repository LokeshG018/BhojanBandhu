package com.bhojanbandhu.platform.subscription.dto.response;

import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import com.bhojanbandhu.platform.payment.enums.PaymentStatus;
import com.bhojanbandhu.platform.subscription.enums.SubscriptionStatus;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
public class SubscriptionResponse {

    private UUID id;
    private UUID customerId;
    private String customerName;
    private UUID providerId;
    private String kitchenName;
    private UUID planId;
    private String planName;
    private BigDecimal planPrice;
    private MealType mealType;
    private Integer durationDays;
    private Integer mealsPerDay;
    private LocalDate startDate;
    private LocalDate endDate;
    private String deliveryAddress;
    private String dietaryNotes;
    private SubscriptionStatus status;
    private PaymentStatus paymentStatus;
    private PaymentMethod paymentMethod;
    private String paymentReference;
    private Integer totalMealDays;
    private Integer pausedDays;
    private Integer remainingMealDays;
    private List<SubscriptionPauseResponse> pauses;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
