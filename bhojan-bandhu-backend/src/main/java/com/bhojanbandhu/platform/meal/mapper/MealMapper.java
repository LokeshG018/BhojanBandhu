package com.bhojanbandhu.platform.meal.mapper;

import com.bhojanbandhu.platform.meal.dto.request.MealRequest;
import com.bhojanbandhu.platform.meal.dto.response.MealResponse;
import com.bhojanbandhu.platform.meal.entity.Meal;
import com.bhojanbandhu.platform.meal.enums.DietaryType;
import com.bhojanbandhu.platform.provider.entity.Provider;
import org.springframework.stereotype.Component;

@Component
public class MealMapper {

    public Meal toEntity(MealRequest request, Provider provider) {
        Meal meal = new Meal();
        meal.setProvider(provider);
        applyFields(meal, request);
        return meal;
    }

    public void updateEntity(Meal meal, MealRequest request) {
        applyFields(meal, request);
    }

    private void applyFields(Meal meal, MealRequest request) {
        meal.setName(request.getName().trim());
        meal.setDescription(trimOrNull(request.getDescription()));
        meal.setCategory(request.getCategory().trim());
        meal.setMealType(request.getMealType());
        meal.setDietaryType(request.getDietaryType() != null ? request.getDietaryType() : DietaryType.VEG);
        meal.setPrice(request.getPrice());
        meal.setCalories(request.getCalories());
        meal.setImageUrl(trimOrNull(request.getImageUrl()));
        meal.setIsAvailable(request.getIsAvailable() != null ? request.getIsAvailable() : true);
    }

    public MealResponse toResponse(Meal meal) {
        MealResponse response = new MealResponse();
        response.setId(meal.getId());
        response.setProviderId(meal.getProvider().getId());
        response.setKitchenName(meal.getProvider().getKitchenName());
        response.setName(meal.getName());
        response.setDescription(meal.getDescription());
        response.setCategory(meal.getCategory());
        response.setMealType(meal.getMealType());
        response.setDietaryType(meal.getDietaryType());
        response.setPrice(meal.getPrice());
        response.setCalories(meal.getCalories());
        response.setImageUrl(meal.getImageUrl());
        response.setIsAvailable(meal.getIsAvailable());
        response.setCreatedAt(meal.getCreatedAt());
        response.setUpdatedAt(meal.getUpdatedAt());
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
