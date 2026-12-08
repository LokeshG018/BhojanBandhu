package com.bhojanbandhu.platform.subscription.dto.request;

import com.bhojanbandhu.platform.meal.enums.MealType;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class PauseSubscriptionRequest {

    private LocalDate pauseDate;

    private MealType mealSession;

    @Size(max = 300)
    private String reason;
}
