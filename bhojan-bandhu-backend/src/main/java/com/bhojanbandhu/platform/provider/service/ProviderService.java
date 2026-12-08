package com.bhojanbandhu.platform.provider.service;

import com.bhojanbandhu.platform.provider.dto.request.CreateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.request.ProviderApprovalRequest;
import com.bhojanbandhu.platform.provider.dto.request.UpdateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.response.ProviderResponse;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface ProviderService {

    ProviderResponse createProvider(String ownerEmail, CreateProviderRequest request);

    ProviderResponse getMyProvider(String ownerEmail);

    ProviderResponse updateProvider(UUID providerId, String requesterEmail, UpdateProviderRequest request);

    ProviderResponse updateProviderActiveStatus(UUID providerId, String requesterEmail, boolean isAdmin, boolean active);

    Page<ProviderResponse> getPublicProviders(String city, String search, Pageable pageable);

    ProviderResponse getProviderDetails(UUID providerId, String requesterEmail, boolean isAdmin);

    Page<ProviderResponse> getAllProvidersForAdmin(ApprovalStatus status, Pageable pageable);

    ProviderResponse reviewProviderApproval(UUID providerId, ProviderApprovalRequest request);
}
