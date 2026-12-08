package com.bhojanbandhu.platform.provider.dto.response;

import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.UUID;

@Getter
@Setter
public class ProviderResponse {

    private UUID id;
    private UUID ownerId;
    private String ownerName;
    private String kitchenName;
    private String description;
    private String contactPhone;
    private String contactEmail;
    private String address;
    private String city;
    private String pincode;
    private String serviceAreas;
    private LocalTime openingTime;
    private LocalTime closingTime;
    private LocalTime lunchCutoffTime;
    private LocalTime dinnerCutoffTime;
    private ApprovalStatus approvalStatus;
    private String rejectionReason;
    private Boolean active;
    private BigDecimal rating;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
