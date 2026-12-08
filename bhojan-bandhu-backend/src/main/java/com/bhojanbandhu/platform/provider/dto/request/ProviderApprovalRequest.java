package com.bhojanbandhu.platform.provider.dto.request;

import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProviderApprovalRequest {

    @NotNull(message = "Approval status is required")
    private ApprovalStatus approvalStatus;

    @Size(max = 500, message = "Rejection reason must be at most 500 characters")
    private String rejectionReason;
}
