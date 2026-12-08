package com.bhojanbandhu.platform.meal.dto.request;

import com.bhojanbandhu.platform.meal.enums.DietaryType;
import com.bhojanbandhu.platform.meal.enums.MealType;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class MealRequest {

    @NotBlank(message = "Meal name is required")
    @Size(max = 150)
    private String name;

    @Size(max = 1000)
    private String description;

    @NotBlank(message = "Category is required")
    @Size(max = 80)
    private String category;

    @NotNull(message = "Meal type is required")
    private MealType mealType;

    private DietaryType dietaryType = DietaryType.VEG;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "1.00", message = "Price must be at least 1.00")
    @Digits(integer = 8, fraction = 2)
    private BigDecimal price;

    @Min(value = 50, message = "Calories must be at least 50")
    @Max(value = 5000, message = "Calories must be at most 5000")
    private Integer calories;

    @Size(max = 500)
    private String imageUrl;

    private Boolean isAvailable = true;
}
