package com.bhojanbandhu.platform.meal.dto.response;

import com.bhojanbandhu.platform.meal.enums.DietaryType;
import com.bhojanbandhu.platform.meal.enums.MealType;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
public class MealResponse {

    private UUID id;
    private UUID providerId;
    private String kitchenName;
    private String name;
    private String description;
    private String category;
    private MealType mealType;
    private DietaryType dietaryType;
    private BigDecimal price;
    private Integer calories;
    private String imageUrl;
    private Boolean isAvailable;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
