package com.bhojanbandhu.platform.provider.mapper;

import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.provider.dto.request.CreateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.request.UpdateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.response.ProviderResponse;
import com.bhojanbandhu.platform.provider.entity.Provider;
import org.springframework.stereotype.Component;

import java.time.LocalTime;

@Component
public class ProviderMapper {

    public Provider toEntity(CreateProviderRequest request, User owner) {
        Provider provider = new Provider();
        provider.setOwner(owner);
        provider.setKitchenName(request.getKitchenName().trim());
        provider.setDescription(trimOrNull(request.getDescription()));
        provider.setContactPhone(request.getContactPhone().trim());
        provider.setContactEmail(trimOrNull(request.getContactEmail()));
        provider.setAddress(request.getAddress().trim());
        provider.setCity(request.getCity().trim());
        provider.setPincode(request.getPincode().trim());
        provider.setServiceAreas(trimOrNull(request.getServiceAreas()));
        provider.setOpeningTime(request.getOpeningTime() != null ? request.getOpeningTime() : LocalTime.of(8, 0));
        provider.setClosingTime(request.getClosingTime() != null ? request.getClosingTime() : LocalTime.of(22, 0));
        provider.setLunchCutoffTime(request.getLunchCutoffTime() != null ? request.getLunchCutoffTime() : LocalTime.of(10, 30));
        provider.setDinnerCutoffTime(request.getDinnerCutoffTime() != null ? request.getDinnerCutoffTime() : LocalTime.of(16, 0));
        return provider;
    }

    public void updateEntity(Provider provider, UpdateProviderRequest request) {
        provider.setKitchenName(request.getKitchenName().trim());
        provider.setDescription(trimOrNull(request.getDescription()));
        provider.setContactPhone(request.getContactPhone().trim());
        provider.setContactEmail(trimOrNull(request.getContactEmail()));
        provider.setAddress(request.getAddress().trim());
        provider.setCity(request.getCity().trim());
        provider.setPincode(request.getPincode().trim());
        provider.setServiceAreas(trimOrNull(request.getServiceAreas()));
        if (request.getOpeningTime() != null) {
            provider.setOpeningTime(request.getOpeningTime());
        }
        if (request.getClosingTime() != null) {
            provider.setClosingTime(request.getClosingTime());
        }
        if (request.getLunchCutoffTime() != null) {
            provider.setLunchCutoffTime(request.getLunchCutoffTime());
        }
        if (request.getDinnerCutoffTime() != null) {
            provider.setDinnerCutoffTime(request.getDinnerCutoffTime());
        }
    }

    public ProviderResponse toResponse(Provider provider) {
        ProviderResponse response = new ProviderResponse();
        response.setId(provider.getId());
        User owner = provider.getOwner();
        response.setOwnerId(owner.getId());
        response.setOwnerName(owner.getFirstName() + " " + owner.getLastName());
        response.setKitchenName(provider.getKitchenName());
        response.setDescription(provider.getDescription());
        response.setContactPhone(provider.getContactPhone());
        response.setContactEmail(provider.getContactEmail());
        response.setAddress(provider.getAddress());
        response.setCity(provider.getCity());
        response.setPincode(provider.getPincode());
        response.setServiceAreas(provider.getServiceAreas());
        response.setOpeningTime(provider.getOpeningTime());
        response.setClosingTime(provider.getClosingTime());
        response.setLunchCutoffTime(provider.getLunchCutoffTime());
        response.setDinnerCutoffTime(provider.getDinnerCutoffTime());
        response.setApprovalStatus(provider.getApprovalStatus());
        response.setRejectionReason(provider.getRejectionReason());
        response.setActive(provider.getActive());
        response.setRating(provider.getRating());
        response.setCreatedAt(provider.getCreatedAt());
        response.setUpdatedAt(provider.getUpdatedAt());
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
