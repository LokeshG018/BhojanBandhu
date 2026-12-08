package com.bhojanbandhu.platform.plan.controller;

import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.plan.dto.request.SubscriptionPlanRequest;
import com.bhojanbandhu.platform.plan.dto.request.SubscriptionPlanStatusRequest;
import com.bhojanbandhu.platform.plan.dto.response.SubscriptionPlanResponse;
import com.bhojanbandhu.platform.plan.service.SubscriptionPlanService;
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
public class SubscriptionPlanController {

    private final SubscriptionPlanService planService;

    @GetMapping("/plans")
    public ResponseEntity<Page<SubscriptionPlanResponse>> getPublicPlans(
            @RequestParam(required = false) UUID providerId,
            @RequestParam(required = false) MealType mealType,
            @PageableDefault(size = 12, sort = "price", direction = Sort.Direction.ASC) Pageable pageable) {

        return ResponseEntity.ok(planService.getPublicPlans(providerId, mealType, pageable));
    }

    @GetMapping("/plans/{id}")
    public ResponseEntity<SubscriptionPlanResponse> getPlanById(
            @PathVariable UUID id,
            Authentication authentication) {

        String requesterEmail = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(planService.getPlanById(id, requesterEmail, hasAdminRole(authentication)));
    }

    @GetMapping({"/providers/{id}/plans", "/catalog/providers/{id}/plans"})
    public ResponseEntity<List<SubscriptionPlanResponse>> getProviderPlans(
            @PathVariable UUID id,
            Authentication authentication) {

        String requesterEmail = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(planService.getProviderPlans(id, requesterEmail, hasAdminRole(authentication)));
    }

    @PostMapping("/providers/{id}/plans")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<SubscriptionPlanResponse> createPlan(
            @PathVariable UUID id,
            @Valid @RequestBody SubscriptionPlanRequest request,
            Authentication authentication) {

        SubscriptionPlanResponse created = planService.createPlan(id, authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/providers/{id}/plans/{planId}")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<SubscriptionPlanResponse> updatePlan(
            @PathVariable UUID id,
            @PathVariable UUID planId,
            @Valid @RequestBody SubscriptionPlanRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(planService.updatePlan(id, planId, authentication.getName(), request));
    }

    @PatchMapping("/providers/{id}/plans/{planId}/status")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<SubscriptionPlanResponse> updatePlanStatus(
            @PathVariable UUID id,
            @PathVariable UUID planId,
            @Valid @RequestBody SubscriptionPlanStatusRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(planService.updatePlanStatus(id, planId, authentication.getName(), request.getIsActive()));
    }

    private boolean hasAdminRole(Authentication authentication) {
        if (authentication == null) {
            return false;
        }
        return authentication.getAuthorities().stream()
                .anyMatch(a -> "ROLE_ADMIN".equals(a.getAuthority()));
    }
}
