package com.bhojanbandhu.platform.provider.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProviderStatusRequest {

    @NotNull(message = "Active status is required")
    private Boolean active;
}
