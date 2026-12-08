package com.bhojanbandhu.platform.subscription.dto.response;

import com.bhojanbandhu.platform.meal.enums.MealType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
public class SubscriptionPauseResponse {

    private UUID id;
    private LocalDate pauseDate;
    private LocalDate resumeDate;
    private MealType mealSession;
    private String reason;
    private Boolean active;
    private LocalDateTime createdAt;
}
