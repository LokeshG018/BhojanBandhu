package com.bhojanbandhu.platform.plan.mapper;

import com.bhojanbandhu.platform.plan.dto.request.SubscriptionPlanRequest;
import com.bhojanbandhu.platform.plan.dto.response.SubscriptionPlanResponse;
import com.bhojanbandhu.platform.plan.entity.SubscriptionPlan;
import com.bhojanbandhu.platform.provider.entity.Provider;
import org.springframework.stereotype.Component;

@Component
public class SubscriptionPlanMapper {

    public SubscriptionPlan toEntity(SubscriptionPlanRequest request, Provider provider) {
        SubscriptionPlan plan = new SubscriptionPlan();
        plan.setProvider(provider);
        applyFields(plan, request);
        return plan;
    }

    public void updateEntity(SubscriptionPlan plan, SubscriptionPlanRequest request) {
        applyFields(plan, request);
    }

    private void applyFields(SubscriptionPlan plan, SubscriptionPlanRequest request) {
        plan.setName(request.getName().trim());
        plan.setDescription(trimOrNull(request.getDescription()));
        plan.setMealType(request.getMealType());
        plan.setDurationDays(request.getDurationDays());
        plan.setMealsPerDay(request.getMealsPerDay());
        plan.setPrice(request.getPrice());
        plan.setIsActive(request.getIsActive() != null ? request.getIsActive() : true);
    }

    public SubscriptionPlanResponse toResponse(SubscriptionPlan plan) {
        SubscriptionPlanResponse response = new SubscriptionPlanResponse();
        response.setId(plan.getId());
        response.setProviderId(plan.getProvider().getId());
        response.setKitchenName(plan.getProvider().getKitchenName());
        response.setName(plan.getName());
        response.setDescription(plan.getDescription());
        response.setMealType(plan.getMealType());
        response.setDurationDays(plan.getDurationDays());
        response.setMealsPerDay(plan.getMealsPerDay());
        response.setPrice(plan.getPrice());
        response.setIsActive(plan.getIsActive());
        response.setCreatedAt(plan.getCreatedAt());
        response.setUpdatedAt(plan.getUpdatedAt());
        return response;
    }

    private String trimOrNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
