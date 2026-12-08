package com.bhojanbandhu.platform.subscription.controller;

import com.bhojanbandhu.platform.subscription.dto.request.CreateSubscriptionRequest;
import com.bhojanbandhu.platform.subscription.dto.request.PauseSubscriptionRequest;
import com.bhojanbandhu.platform.subscription.dto.response.SubscriptionResponse;
import com.bhojanbandhu.platform.subscription.service.SubscriptionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/subscriptions")
@RequiredArgsConstructor
public class SubscriptionController {

    private final SubscriptionService subscriptionService;

    @PostMapping
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<SubscriptionResponse> createSubscription(
            @Valid @RequestBody CreateSubscriptionRequest request,
            Authentication authentication) {

        SubscriptionResponse created = subscriptionService.createSubscription(authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'VENDOR', 'ADMIN')")
    public ResponseEntity<SubscriptionResponse> getSubscriptionById(
            @PathVariable UUID id,
            Authentication authentication) {

        return ResponseEntity.ok(
                subscriptionService.getSubscriptionById(id, authentication.getName(), hasAdminRole(authentication)));
    }

    @GetMapping("/customer/{customerId}")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'ADMIN')")
    public ResponseEntity<List<SubscriptionResponse>> getCustomerSubscriptions(
            @PathVariable UUID customerId,
            Authentication authentication) {

        return ResponseEntity.ok(
                subscriptionService.getCustomerSubscriptions(customerId, authentication.getName(), hasAdminRole(authentication)));
    }

    @GetMapping("/provider/{providerId}")
    @PreAuthorize("hasAnyRole('VENDOR', 'ADMIN')")
    public ResponseEntity<List<SubscriptionResponse>> getProviderSubscriptions(
            @PathVariable UUID providerId,
            Authentication authentication) {

        return ResponseEntity.ok(
                subscriptionService.getProviderSubscriptions(providerId, authentication.getName(), hasAdminRole(authentication)));
    }

    @PostMapping("/{id}/pause")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'VENDOR', 'ADMIN')")
    public ResponseEntity<SubscriptionResponse> pauseSubscription(
            @PathVariable UUID id,
            @Valid @RequestBody(required = false) PauseSubscriptionRequest request,
            Authentication authentication) {

        PauseSubscriptionRequest effectiveRequest = request != null ? request : new PauseSubscriptionRequest();
        return ResponseEntity.ok(
                subscriptionService.pauseSubscription(
                        id, authentication.getName(), hasAdminRole(authentication), effectiveRequest));
    }

    @PostMapping("/{id}/resume")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'VENDOR', 'ADMIN')")
    public ResponseEntity<SubscriptionResponse> resumeSubscription(
            @PathVariable UUID id,
            Authentication authentication) {

        return ResponseEntity.ok(
                subscriptionService.resumeSubscription(id, authentication.getName(), hasAdminRole(authentication)));
    }

    @PostMapping("/{id}/cancel")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'ADMIN')")
    public ResponseEntity<SubscriptionResponse> cancelSubscription(
            @PathVariable UUID id,
            Authentication authentication) {

        return ResponseEntity.ok(
                subscriptionService.cancelSubscription(id, authentication.getName(), hasAdminRole(authentication)));
    }

    private boolean hasAdminRole(Authentication authentication) {
        if (authentication == null) {
            return false;
        }
        return authentication.getAuthorities().stream()
                .anyMatch(a -> "ROLE_ADMIN".equals(a.getAuthority()));
    }
}
