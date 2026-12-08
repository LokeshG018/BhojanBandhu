package com.bhojanbandhu.platform.meal.service.impl;

import com.bhojanbandhu.platform.exception.ResourceNotFoundException;
import com.bhojanbandhu.platform.meal.dto.request.MealRequest;
import com.bhojanbandhu.platform.meal.dto.response.MealResponse;
import com.bhojanbandhu.platform.meal.entity.Meal;
import com.bhojanbandhu.platform.meal.enums.DietaryType;
import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.meal.mapper.MealMapper;
import com.bhojanbandhu.platform.meal.repository.MealRepository;
import com.bhojanbandhu.platform.meal.service.MealService;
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
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class MealServiceImpl implements MealService {

    private final MealRepository mealRepository;
    private final ProviderRepository providerRepository;
    private final MealMapper mealMapper;

    @Override
    @Transactional
    public MealResponse createMeal(UUID providerId, String requesterEmail, MealRequest request) {
        Provider provider = getOwnedProvider(providerId, requesterEmail);
        Meal meal = mealMapper.toEntity(request, provider);
        meal = mealRepository.save(meal);
        log.info("Created meal id={} providerId={}", meal.getId(), providerId);
        return mealMapper.toResponse(meal);
    }

    @Override
    @Transactional
    public MealResponse updateMeal(UUID providerId, UUID mealId, String requesterEmail, MealRequest request) {
        getOwnedProvider(providerId, requesterEmail);
        Meal meal = getProviderMeal(providerId, mealId);
        mealMapper.updateEntity(meal, request);
        meal = mealRepository.save(meal);
        log.info("Updated meal id={} providerId={}", mealId, providerId);
        return mealMapper.toResponse(meal);
    }

    @Override
    @Transactional
    public MealResponse updateMealAvailability(UUID providerId, UUID mealId, String requesterEmail, boolean isAvailable) {
        getOwnedProvider(providerId, requesterEmail);
        Meal meal = getProviderMeal(providerId, mealId);
        meal.setIsAvailable(isAvailable);
        meal = mealRepository.save(meal);
        log.info("Updated meal availability id={} isAvailable={}", mealId, isAvailable);
        return mealMapper.toResponse(meal);
    }

    @Override
    @Transactional
    public void deleteMeal(UUID providerId, UUID mealId, String requesterEmail) {
        getOwnedProvider(providerId, requesterEmail);
        Meal meal = getProviderMeal(providerId, mealId);
        mealRepository.delete(meal);
        log.info("Deleted meal id={} providerId={}", mealId, providerId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MealResponse> getProviderMeals(UUID providerId, String requesterEmail, boolean isAdmin) {
        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));

        boolean isOwner = requesterEmail != null
                && provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isPublic = provider.getApprovalStatus() == ApprovalStatus.APPROVED
                && Boolean.TRUE.equals(provider.getActive());

        if (!isPublic && !isOwner && !isAdmin) {
            throw new ResourceNotFoundException("Provider not found.");
        }

        boolean onlyAvailable = !(isOwner || isAdmin);
        return mealRepository.findByProviderId(providerId, onlyAvailable).stream()
                .map(mealMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public Page<MealResponse> getPublicMeals(
            UUID providerId,
            MealType mealType,
            DietaryType dietaryType,
            String category,
            String search,
            Pageable pageable) {

        String normalizedCategory = StringUtils.hasText(category) ? category.trim() : null;
        String normalizedSearch = StringUtils.hasText(search) ? search.trim() : null;

        return mealRepository.findPublicMeals(
                ApprovalStatus.APPROVED,
                providerId,
                mealType,
                dietaryType,
                normalizedCategory,
                normalizedSearch,
                pageable
        ).map(mealMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public MealResponse getMealById(UUID mealId, String requesterEmail, boolean isAdmin) {
        Meal meal = mealRepository.findByIdWithProvider(mealId)
                .orElseThrow(() -> new ResourceNotFoundException("Meal not found."));

        Provider provider = meal.getProvider();
        boolean isOwner = requesterEmail != null
                && provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isPublic = provider.getApprovalStatus() == ApprovalStatus.APPROVED
                && Boolean.TRUE.equals(provider.getActive())
                && Boolean.TRUE.equals(meal.getIsAvailable());

        if (!isPublic && !isOwner && !isAdmin) {
            throw new ResourceNotFoundException("Meal not found.");
        }

        return mealMapper.toResponse(meal);
    }

    private Provider getOwnedProvider(UUID providerId, String requesterEmail) {
        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));
        if (!provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail)) {
            throw new AccessDeniedException("You do not have permission to manage meals for this kitchen.");
        }
        return provider;
    }

    private Meal getProviderMeal(UUID providerId, UUID mealId) {
        Meal meal = mealRepository.findByIdWithProvider(mealId)
                .orElseThrow(() -> new ResourceNotFoundException("Meal not found."));
        if (!meal.getProvider().getId().equals(providerId)) {
            throw new ResourceNotFoundException("Meal not found for this provider.");
        }
        return meal;
    }
}
