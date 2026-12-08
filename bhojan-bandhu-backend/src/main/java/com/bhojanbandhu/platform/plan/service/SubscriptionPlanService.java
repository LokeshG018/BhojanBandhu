package com.bhojanbandhu.platform.plan.service;

import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.plan.dto.request.SubscriptionPlanRequest;
import com.bhojanbandhu.platform.plan.dto.response.SubscriptionPlanResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.UUID;

public interface SubscriptionPlanService {

    SubscriptionPlanResponse createPlan(UUID providerId, String requesterEmail, SubscriptionPlanRequest request);

    SubscriptionPlanResponse updatePlan(UUID providerId, UUID planId, String requesterEmail, SubscriptionPlanRequest request);

    SubscriptionPlanResponse updatePlanStatus(UUID providerId, UUID planId, String requesterEmail, boolean isActive);

    List<SubscriptionPlanResponse> getProviderPlans(UUID providerId, String requesterEmail, boolean isAdmin);

    Page<SubscriptionPlanResponse> getPublicPlans(UUID providerId, MealType mealType, Pageable pageable);

    SubscriptionPlanResponse getPlanById(UUID planId, String requesterEmail, boolean isAdmin);
}
