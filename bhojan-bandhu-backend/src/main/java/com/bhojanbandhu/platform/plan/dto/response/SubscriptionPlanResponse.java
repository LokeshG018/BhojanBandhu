package com.bhojanbandhu.platform.plan.dto.response;

import com.bhojanbandhu.platform.meal.enums.MealType;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
public class SubscriptionPlanResponse {

    private UUID id;
    private UUID providerId;
    private String kitchenName;
    private String name;
    private String description;
    private MealType mealType;
    private Integer durationDays;
    private Integer mealsPerDay;
    private BigDecimal price;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
