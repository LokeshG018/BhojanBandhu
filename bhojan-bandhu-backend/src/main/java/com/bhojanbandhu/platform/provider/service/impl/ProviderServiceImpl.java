package com.bhojanbandhu.platform.provider.service.impl;

import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.enums.RoleName;
import com.bhojanbandhu.platform.authentication.repository.UserRepository;
import com.bhojanbandhu.platform.exception.BadRequestException;
import com.bhojanbandhu.platform.exception.ConflictException;
import com.bhojanbandhu.platform.exception.ResourceNotFoundException;
import com.bhojanbandhu.platform.provider.dto.request.CreateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.request.ProviderApprovalRequest;
import com.bhojanbandhu.platform.provider.dto.request.UpdateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.response.ProviderResponse;
import com.bhojanbandhu.platform.provider.entity.Provider;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import com.bhojanbandhu.platform.provider.mapper.ProviderMapper;
import com.bhojanbandhu.platform.provider.repository.ProviderRepository;
import com.bhojanbandhu.platform.provider.service.ProviderService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProviderServiceImpl implements ProviderService {

    private final ProviderRepository providerRepository;
    private final UserRepository userRepository;
    private final ProviderMapper providerMapper;

    @Override
    @Transactional
    public ProviderResponse createProvider(String ownerEmail, CreateProviderRequest request) {
        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        if (owner.getRole().getName() != RoleName.ROLE_VENDOR) {
            throw new AccessDeniedException("Only vendor accounts can register a kitchen.");
        }

        if (providerRepository.existsByOwnerId(owner.getId())) {
            throw new ConflictException("A kitchen profile already exists for this vendor account.");
        }

        Provider provider = providerMapper.toEntity(request, owner);
        validateOperatingAndCutoffTimes(provider);
        provider.setApprovalStatus(ApprovalStatus.PENDING);
        provider.setActive(true);

        provider = providerRepository.save(provider);
        log.info("Created provider id={} ownerId={} status=PENDING", provider.getId(), owner.getId());

        return providerMapper.toResponse(provider);
    }

    @Override
    @Transactional(readOnly = true)
    public ProviderResponse getMyProvider(String ownerEmail) {
        Provider provider = providerRepository.findByOwnerEmail(ownerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Kitchen profile not found for current vendor."));
        return providerMapper.toResponse(provider);
    }

    @Override
    @Transactional
    public ProviderResponse updateProvider(UUID providerId, String requesterEmail, UpdateProviderRequest request) {
        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));

        if (!provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail)) {
            throw new AccessDeniedException("You do not have permission to update this kitchen.");
        }

        providerMapper.updateEntity(provider, request);
        validateOperatingAndCutoffTimes(provider);

        provider = providerRepository.save(provider);
        log.info("Updated provider id={} by owner={}", provider.getId(), requesterEmail);

        return providerMapper.toResponse(provider);
    }

    @Override
    @Transactional
    public ProviderResponse updateProviderActiveStatus(
            UUID providerId,
            String requesterEmail,
            boolean isAdmin,
            boolean active) {

        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));

        boolean isOwner = provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail);
        if (!isAdmin && !isOwner) {
            throw new AccessDeniedException("You do not have permission to change this kitchen's status.");
        }

        provider.setActive(active);
        provider = providerRepository.save(provider);
        log.info("Updated provider id={} active={} by requester={}", provider.getId(), active, requesterEmail);

        return providerMapper.toResponse(provider);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ProviderResponse> getPublicProviders(String city, String search, Pageable pageable) {
        String normalizedCity = StringUtils.hasText(city) ? city.trim() : null;
        String normalizedSearch = StringUtils.hasText(search) ? search.trim() : null;

        return providerRepository.findPublicProviders(
                ApprovalStatus.APPROVED,
                normalizedCity,
                normalizedSearch,
                pageable
        ).map(providerMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public ProviderResponse getProviderDetails(UUID providerId, String requesterEmail, boolean isAdmin) {
        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));

        boolean isPubliclyVisible = provider.getApprovalStatus() == ApprovalStatus.APPROVED
                && Boolean.TRUE.equals(provider.getActive());
        boolean isOwner = requesterEmail != null
                && provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail);

        if (!isPubliclyVisible && !isOwner && !isAdmin) {
            throw new ResourceNotFoundException("Provider not found.");
        }

        return providerMapper.toResponse(provider);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ProviderResponse> getAllProvidersForAdmin(ApprovalStatus status, Pageable pageable) {
        return providerRepository.findAllForAdmin(status, pageable)
                .map(providerMapper::toResponse);
    }

    @Override
    @Transactional
    public ProviderResponse reviewProviderApproval(UUID providerId, ProviderApprovalRequest request) {
        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));

        if (request.getApprovalStatus() == ApprovalStatus.REJECTED
                && !StringUtils.hasText(request.getRejectionReason())) {
            throw new BadRequestException("Rejection reason is required when rejecting a provider.");
        }

        provider.setApprovalStatus(request.getApprovalStatus());
        if (request.getApprovalStatus() == ApprovalStatus.REJECTED) {
            provider.setRejectionReason(request.getRejectionReason().trim());
        } else {
            provider.setRejectionReason(null);
        }

        provider = providerRepository.save(provider);
        log.info("Admin reviewed provider id={} status={}", provider.getId(), provider.getApprovalStatus());

        return providerMapper.toResponse(provider);
    }

    private void validateOperatingAndCutoffTimes(Provider provider) {
        if (!provider.getOpeningTime().isBefore(provider.getClosingTime())) {
            throw new BadRequestException("Opening time must be before closing time.");
        }
        if (!provider.getLunchCutoffTime().isBefore(provider.getDinnerCutoffTime())) {
            throw new BadRequestException("Lunch cutoff time must be before dinner cutoff time.");
        }
    }
}
