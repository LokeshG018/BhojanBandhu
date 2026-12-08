package com.bhojanbandhu.platform.meal.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MealAvailabilityRequest {

    @NotNull(message = "Availability status is required")
    private Boolean isAvailable;
}
