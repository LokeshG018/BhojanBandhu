package com.bhojanbandhu.platform.admin.controller;

import com.bhojanbandhu.platform.admin.dto.AdminDashboardResponse;
import com.bhojanbandhu.platform.admin.dto.AdminUserResponse;
import com.bhojanbandhu.platform.admin.dto.UserStatusRequest;
import com.bhojanbandhu.platform.admin.service.AdminService;
import com.bhojanbandhu.platform.authentication.enums.RoleName;
import com.bhojanbandhu.platform.order.dto.response.OrderResponse;
import com.bhojanbandhu.platform.order.enums.OrderStatus;
import com.bhojanbandhu.platform.provider.dto.request.ProviderApprovalRequest;
import com.bhojanbandhu.platform.provider.dto.response.ProviderResponse;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import com.bhojanbandhu.platform.provider.service.ProviderService;
import com.bhojanbandhu.platform.subscription.dto.response.SubscriptionResponse;
import com.bhojanbandhu.platform.subscription.enums.SubscriptionStatus;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final ProviderService providerService;
    private final AdminService adminService;

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> dashboard() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/users")
    public ResponseEntity<Page<AdminUserResponse>> listUsers(
            @RequestParam(required = false) RoleName role,
            @RequestParam(required = false) Boolean enabled,
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

        return ResponseEntity.ok(adminService.getUsers(role, enabled, pageable));
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<AdminUserResponse> updateUserStatus(
            @PathVariable UUID id,
            @Valid @RequestBody UserStatusRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(adminService.updateUserStatus(id, authentication.getName(), request));
    }

    @GetMapping("/providers")
    public ResponseEntity<Page<ProviderResponse>> listProviders(
            @RequestParam(required = false) ApprovalStatus status,
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

        return ResponseEntity.ok(providerService.getAllProvidersForAdmin(status, pageable));
    }

    @PatchMapping("/providers/{id}/approval")
    public ResponseEntity<ProviderResponse> reviewProviderApproval(
            @PathVariable UUID id,
            @Valid @RequestBody ProviderApprovalRequest request) {

        return ResponseEntity.ok(providerService.reviewProviderApproval(id, request));
    }

    @GetMapping("/orders")
    public ResponseEntity<Page<OrderResponse>> listOrders(
            @RequestParam(required = false) OrderStatus status,
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

        return ResponseEntity.ok(adminService.getOrders(status, pageable));
    }

    @GetMapping("/subscriptions")
    public ResponseEntity<Page<SubscriptionResponse>> listSubscriptions(
            @RequestParam(required = false) SubscriptionStatus status,
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

        return ResponseEntity.ok(adminService.getSubscriptions(status, pageable));
    }
}
