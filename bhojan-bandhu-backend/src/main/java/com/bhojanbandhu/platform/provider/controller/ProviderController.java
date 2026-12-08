package com.bhojanbandhu.platform.provider.controller;

import com.bhojanbandhu.platform.provider.dto.request.CreateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.request.ProviderStatusRequest;
import com.bhojanbandhu.platform.provider.dto.request.UpdateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.response.ProviderResponse;
import com.bhojanbandhu.platform.provider.service.ProviderService;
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

import java.util.UUID;

@RestController
@RequestMapping("/api/providers")
@RequiredArgsConstructor
public class ProviderController {

    private final ProviderService providerService;

    @GetMapping
    public ResponseEntity<Page<ProviderResponse>> getPublicProviders(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String search,
            @PageableDefault(size = 12, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {

        return ResponseEntity.ok(providerService.getPublicProviders(city, search, pageable));
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<ProviderResponse> getMyProvider(Authentication authentication) {
        return ResponseEntity.ok(providerService.getMyProvider(authentication.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProviderResponse> getProviderById(
            @PathVariable UUID id,
            Authentication authentication) {

        String requesterEmail = authentication != null ? authentication.getName() : null;
        boolean isAdmin = hasAdminRole(authentication);

        return ResponseEntity.ok(providerService.getProviderDetails(id, requesterEmail, isAdmin));
    }

    @PostMapping
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<ProviderResponse> createProvider(
            @Valid @RequestBody CreateProviderRequest request,
            Authentication authentication) {

        ProviderResponse created = providerService.createProvider(authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<ProviderResponse> updateProvider(
            @PathVariable UUID id,
            @Valid @RequestBody UpdateProviderRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(providerService.updateProvider(id, authentication.getName(), request));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('VENDOR', 'ADMIN')")
    public ResponseEntity<ProviderResponse> updateProviderStatus(
            @PathVariable UUID id,
            @Valid @RequestBody ProviderStatusRequest request,
            Authentication authentication) {

        boolean isAdmin = hasAdminRole(authentication);
        return ResponseEntity.ok(
                providerService.updateProviderActiveStatus(
                        id,
                        authentication.getName(),
                        isAdmin,
                        request.getActive()));
    }

    private boolean hasAdminRole(Authentication authentication) {
        if (authentication == null) {
            return false;
        }
        return authentication.getAuthorities().stream()
                .anyMatch(a -> "ROLE_ADMIN".equals(a.getAuthority()));
    }
}
