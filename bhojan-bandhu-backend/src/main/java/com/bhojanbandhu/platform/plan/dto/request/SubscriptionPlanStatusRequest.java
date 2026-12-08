package com.bhojanbandhu.platform.plan.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SubscriptionPlanStatusRequest {

    @NotNull(message = "Active status is required")
    private Boolean isActive;
}
