package com.bhojanbandhu.platform.provider.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalTime;

@Getter
@Setter
public class CreateProviderRequest {

    @NotBlank(message = "Kitchen name is required")
    @Size(max = 150, message = "Kitchen name must be at most 150 characters")
    private String kitchenName;

    @Size(max = 1000, message = "Description must be at most 1000 characters")
    private String description;

    @NotBlank(message = "Contact phone is required")
    @Pattern(regexp = "^[6-9]\\d{9}$", message = "Contact phone must be a valid 10-digit Indian mobile number")
    private String contactPhone;

    @Email(message = "Invalid contact email")
    @Size(max = 255)
    private String contactEmail;

    @NotBlank(message = "Address is required")
    @Size(max = 300)
    private String address;

    @NotBlank(message = "City is required")
    @Size(max = 100)
    private String city;

    @NotBlank(message = "Pincode is required")
    @Pattern(regexp = "^\\d{6}$", message = "Pincode must be a valid 6-digit code")
    private String pincode;

    @Size(max = 500)
    private String serviceAreas;

    private LocalTime openingTime;
    private LocalTime closingTime;
    private LocalTime lunchCutoffTime;
    private LocalTime dinnerCutoffTime;
}
