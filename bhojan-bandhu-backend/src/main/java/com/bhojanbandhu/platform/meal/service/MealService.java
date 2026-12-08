package com.bhojanbandhu.platform.meal.service;

import com.bhojanbandhu.platform.meal.dto.request.MealRequest;
import com.bhojanbandhu.platform.meal.dto.response.MealResponse;
import com.bhojanbandhu.platform.meal.enums.DietaryType;
import com.bhojanbandhu.platform.meal.enums.MealType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.UUID;

public interface MealService {

    MealResponse createMeal(UUID providerId, String requesterEmail, MealRequest request);

    MealResponse updateMeal(UUID providerId, UUID mealId, String requesterEmail, MealRequest request);

    MealResponse updateMealAvailability(UUID providerId, UUID mealId, String requesterEmail, boolean isAvailable);

    void deleteMeal(UUID providerId, UUID mealId, String requesterEmail);

    List<MealResponse> getProviderMeals(UUID providerId, String requesterEmail, boolean isAdmin);

    Page<MealResponse> getPublicMeals(UUID providerId, MealType mealType, DietaryType dietaryType, String category, String search, Pageable pageable);

    MealResponse getMealById(UUID mealId, String requesterEmail, boolean isAdmin);
}
