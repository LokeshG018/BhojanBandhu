package com.bhojanbandhu.platform.plan.dto.request;

import com.bhojanbandhu.platform.meal.enums.MealType;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class SubscriptionPlanRequest {

    @NotBlank(message = "Plan name is required")
    @Size(max = 150)
    private String name;

    @Size(max = 1000)
    private String description;

    @NotNull(message = "Meal type is required")
    private MealType mealType;

    @NotNull(message = "Duration in days is required")
    @Min(value = 1, message = "Duration must be at least 1 day")
    @Max(value = 365, message = "Duration cannot exceed 365 days")
    private Integer durationDays;

    @NotNull(message = "Meals per day is required")
    @Min(value = 1, message = "Meals per day must be 1 or 2")
    @Max(value = 2, message = "Meals per day must be 1 or 2")
    private Integer mealsPerDay;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "1.00", message = "Price must be at least 1.00")
    @Digits(integer = 8, fraction = 2)
    private BigDecimal price;

    private Boolean isActive = true;
}
