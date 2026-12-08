package com.bhojanbandhu.platform.plan.service.impl;

import com.bhojanbandhu.platform.exception.BadRequestException;
import com.bhojanbandhu.platform.exception.ResourceNotFoundException;
import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.plan.dto.request.SubscriptionPlanRequest;
import com.bhojanbandhu.platform.plan.dto.response.SubscriptionPlanResponse;
import com.bhojanbandhu.platform.plan.entity.SubscriptionPlan;
import com.bhojanbandhu.platform.plan.mapper.SubscriptionPlanMapper;
import com.bhojanbandhu.platform.plan.repository.SubscriptionPlanRepository;
import com.bhojanbandhu.platform.plan.service.SubscriptionPlanService;
import com.bhojanbandhu.platform.provider.entity.Provider;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import com.bhojanbandhu.platform.provider.repository.ProviderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class SubscriptionPlanServiceImpl implements SubscriptionPlanService {

    private final SubscriptionPlanRepository planRepository;
    private final ProviderRepository providerRepository;
    private final SubscriptionPlanMapper planMapper;

    @Override
    @Transactional
    public SubscriptionPlanResponse createPlan(UUID providerId, String requesterEmail, SubscriptionPlanRequest request) {
        Provider provider = getOwnedProvider(providerId, requesterEmail);
        validatePlanConfig(request);

        SubscriptionPlan plan = planMapper.toEntity(request, provider);
        plan = planRepository.save(plan);
        log.info("Created subscription plan id={} providerId={}", plan.getId(), providerId);
        return planMapper.toResponse(plan);
    }

    @Override
    @Transactional
    public SubscriptionPlanResponse updatePlan(
            UUID providerId,
            UUID planId,
            String requesterEmail,
            SubscriptionPlanRequest request) {

        getOwnedProvider(providerId, requesterEmail);
        validatePlanConfig(request);
        SubscriptionPlan plan = getProviderPlan(providerId, planId);
        planMapper.updateEntity(plan, request);
        plan = planRepository.save(plan);
        log.info("Updated subscription plan id={} providerId={}", planId, providerId);
        return planMapper.toResponse(plan);
    }

    @Override
    @Transactional
    public SubscriptionPlanResponse updatePlanStatus(
            UUID providerId,
            UUID planId,
            String requesterEmail,
            boolean isActive) {

        getOwnedProvider(providerId, requesterEmail);
        SubscriptionPlan plan = getProviderPlan(providerId, planId);
        plan.setIsActive(isActive);
        plan = planRepository.save(plan);
        log.info("Updated subscription plan id={} isActive={}", planId, isActive);
        return planMapper.toResponse(plan);
    }

    @Override
    @Transactional(readOnly = true)
    public List<SubscriptionPlanResponse> getProviderPlans(UUID providerId, String requesterEmail, boolean isAdmin) {
        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));

        boolean isOwner = requesterEmail != null
                && provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isPublic = provider.getApprovalStatus() == ApprovalStatus.APPROVED
                && Boolean.TRUE.equals(provider.getActive());

        if (!isPublic && !isOwner && !isAdmin) {
            throw new ResourceNotFoundException("Provider not found.");
        }

        boolean onlyActive = !(isOwner || isAdmin);
        return planRepository.findByProviderId(providerId, onlyActive).stream()
                .map(planMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public Page<SubscriptionPlanResponse> getPublicPlans(UUID providerId, MealType mealType, Pageable pageable) {
        return planRepository.findPublicPlans(ApprovalStatus.APPROVED, providerId, mealType, pageable)
                .map(planMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public SubscriptionPlanResponse getPlanById(UUID planId, String requesterEmail, boolean isAdmin) {
        SubscriptionPlan plan = planRepository.findByIdWithProvider(planId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription plan not found."));

        Provider provider = plan.getProvider();
        boolean isOwner = requesterEmail != null
                && provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isPublic = provider.getApprovalStatus() == ApprovalStatus.APPROVED
                && Boolean.TRUE.equals(provider.getActive())
                && Boolean.TRUE.equals(plan.getIsActive());

        if (!isPublic && !isOwner && !isAdmin) {
            throw new ResourceNotFoundException("Subscription plan not found.");
        }

        return planMapper.toResponse(plan);
    }

    private void validatePlanConfig(SubscriptionPlanRequest request) {
        if (request.getMealType() != MealType.BOTH && request.getMealsPerDay() != 1) {
            throw new BadRequestException("Single-session plans (LUNCH or DINNER) must have 1 meal per day.");
        }
    }

    private Provider getOwnedProvider(UUID providerId, String requesterEmail) {
        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));
        if (!provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail)) {
            throw new AccessDeniedException("You do not have permission to manage plans for this kitchen.");
        }
        return provider;
    }

    private SubscriptionPlan getProviderPlan(UUID providerId, UUID planId) {
        SubscriptionPlan plan = planRepository.findByIdWithProvider(planId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription plan not found."));
        if (!plan.getProvider().getId().equals(providerId)) {
            throw new ResourceNotFoundException("Subscription plan not found for this provider.");
        }
        return plan;
    }
}
