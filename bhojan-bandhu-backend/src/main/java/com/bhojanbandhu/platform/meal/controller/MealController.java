package com.bhojanbandhu.platform.meal.controller;

import com.bhojanbandhu.platform.meal.dto.request.MealAvailabilityRequest;
import com.bhojanbandhu.platform.meal.dto.request.MealRequest;
import com.bhojanbandhu.platform.meal.dto.response.MealResponse;
import com.bhojanbandhu.platform.meal.enums.DietaryType;
import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.meal.service.MealService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class MealController {

    private final MealService mealService;

    @GetMapping("/meals")
    public ResponseEntity<Page<MealResponse>> getPublicMeals(
            @RequestParam(required = false) UUID providerId,
            @RequestParam(required = false) MealType mealType,
            @RequestParam(required = false) DietaryType dietaryType,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search,
            @PageableDefault(size = 12, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

        return ResponseEntity.ok(
                mealService.getPublicMeals(providerId, mealType, dietaryType, category, search, pageable));
    }

    @GetMapping("/meals/{id}")
    public ResponseEntity<MealResponse> getMealById(
            @PathVariable UUID id,
            Authentication authentication) {

        String requesterEmail = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(mealService.getMealById(id, requesterEmail, hasAdminRole(authentication)));
    }

    @GetMapping({"/providers/{id}/meals", "/catalog/providers/{id}/meals"})
    public ResponseEntity<List<MealResponse>> getProviderMeals(
            @PathVariable UUID id,
            Authentication authentication) {

        String requesterEmail = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(mealService.getProviderMeals(id, requesterEmail, hasAdminRole(authentication)));
    }

    @PostMapping("/providers/{id}/meals")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<MealResponse> createMeal(
            @PathVariable UUID id,
            @Valid @RequestBody MealRequest request,
            Authentication authentication) {

        MealResponse created = mealService.createMeal(id, authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/providers/{id}/meals/{mealId}")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<MealResponse> updateMeal(
            @PathVariable UUID id,
            @PathVariable UUID mealId,
            @Valid @RequestBody MealRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(mealService.updateMeal(id, mealId, authentication.getName(), request));
    }

    @PatchMapping("/providers/{id}/meals/{mealId}/availability")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<MealResponse> updateMealAvailability(
            @PathVariable UUID id,
            @PathVariable UUID mealId,
            @Valid @RequestBody MealAvailabilityRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                mealService.updateMealAvailability(id, mealId, authentication.getName(), request.getIsAvailable()));
    }

    @DeleteMapping("/providers/{id}/meals/{mealId}")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<Void> deleteMeal(
            @PathVariable UUID id,
            @PathVariable UUID mealId,
            Authentication authentication) {

        mealService.deleteMeal(id, mealId, authentication.getName());
        return ResponseEntity.noContent().build();
    }

    private boolean hasAdminRole(Authentication authentication) {
        if (authentication == null) {
            return false;
        }
        return authentication.getAuthorities().stream()
                .anyMatch(a -> "ROLE_ADMIN".equals(a.getAuthority()));
    }
}
