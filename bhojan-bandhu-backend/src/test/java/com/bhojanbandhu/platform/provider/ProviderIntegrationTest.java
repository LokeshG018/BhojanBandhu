package com.bhojanbandhu.platform.provider;

import com.bhojanbandhu.platform.authentication.dto.request.RegisterRequest;
import com.bhojanbandhu.platform.authentication.entity.Role;
import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.enums.RoleName;
import com.bhojanbandhu.platform.authentication.repository.RoleRepository;
import com.bhojanbandhu.platform.authentication.repository.UserRepository;
import com.bhojanbandhu.platform.authentication.security.JwtService;
import com.bhojanbandhu.platform.provider.dto.request.CreateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.request.ProviderApprovalRequest;
import com.bhojanbandhu.platform.provider.dto.request.ProviderStatusRequest;
import com.bhojanbandhu.platform.provider.dto.request.UpdateProviderRequest;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class ProviderIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    private String registerAndGetToken(String email, String phone, RoleName role) throws Exception {
        RegisterRequest request = new RegisterRequest();
        request.setFirstName("Test");
        request.setLastName("User");
        request.setEmail(email);
        request.setPhone(phone);
        request.setPassword("Password123");
        request.setRole(role);

        MvcResult result = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andReturn();

        JsonNode json = objectMapper.readTree(result.getResponse().getContentAsString());
        return json.get("accessToken").asText();
    }

    private String createAdminAndGetToken(String email, String phone) {
        Role adminRole = roleRepository.findByName(RoleName.ROLE_ADMIN).orElseThrow();
        User admin = new User();
        admin.setFirstName("Platform");
        admin.setLastName("Admin");
        admin.setEmail(email);
        admin.setPhone(phone);
        admin.setPassword(passwordEncoder.encode("AdminPass123"));
        admin.setRole(adminRole);
        admin.setEnabled(true);
        admin.setAccountNonLocked(true);
        userRepository.save(admin);
        return jwtService.generateAccessToken(admin.getEmail());
    }

    private CreateProviderRequest buildCreateProviderRequest(String kitchenName, String city) {
        CreateProviderRequest req = new CreateProviderRequest();
        req.setKitchenName(kitchenName);
        req.setDescription("Authentic homemade Maharashtrian tiffins");
        req.setContactPhone("9876543210");
        req.setContactEmail("kitchen@example.com");
        req.setAddress("123 MG Road, Baner");
        req.setCity(city);
        req.setPincode("411045");
        req.setServiceAreas("Baner, Balewadi, Aundh");
        req.setOpeningTime(LocalTime.of(8, 0));
        req.setClosingTime(LocalTime.of(22, 0));
        req.setLunchCutoffTime(LocalTime.of(10, 30));
        req.setDinnerCutoffTime(LocalTime.of(16, 0));
        return req;
    }

    @Test
    void fullProviderLifecycleAndAuthorization() throws Exception {
        String vendorToken = registerAndGetToken("vendor1@example.com", "9876500001", RoleName.ROLE_VENDOR);
        String otherVendorToken = registerAndGetToken("vendor2@example.com", "9876500002", RoleName.ROLE_VENDOR);
        String customerToken = registerAndGetToken("customer1@example.com", "9876500003", RoleName.ROLE_CUSTOMER);
        String adminToken = createAdminAndGetToken("admin@example.com", "9876500004");

        CreateProviderRequest createReq = buildCreateProviderRequest("Aai's Kitchen", "Pune");

        // Customer cannot register a kitchen
        mockMvc.perform(post("/api/providers")
                        .header("Authorization", "Bearer " + customerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createReq)))
                .andExpect(status().isForbidden());

        // Vendor creates kitchen -> 201 PENDING
        MvcResult createdRes = mockMvc.perform(post("/api/providers")
                        .header("Authorization", "Bearer " + vendorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.kitchenName").value("Aai's Kitchen"))
                .andExpect(jsonPath("$.approvalStatus").value("PENDING"))
                .andExpect(jsonPath("$.active").value(true))
                .andReturn();

        String providerId = objectMapper.readTree(createdRes.getResponse().getContentAsString()).get("id").asText();

        // Duplicate kitchen by same vendor -> 409 Conflict
        mockMvc.perform(post("/api/providers")
                        .header("Authorization", "Bearer " + vendorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createReq)))
                .andExpect(status().isConflict());

        // Pending kitchen is hidden from public discovery
        mockMvc.perform(get("/api/providers"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(0));

        mockMvc.perform(get("/api/providers/" + providerId))
                .andExpect(status().isNotFound());

        // Owner can view via /me
        mockMvc.perform(get("/api/providers/me")
                        .header("Authorization", "Bearer " + vendorToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(providerId));

        // Vendor cannot approve own kitchen
        ProviderApprovalRequest approveReq = new ProviderApprovalRequest();
        approveReq.setApprovalStatus(ApprovalStatus.APPROVED);

        mockMvc.perform(patch("/api/admin/providers/" + providerId + "/approval")
                        .header("Authorization", "Bearer " + vendorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(approveReq)))
                .andExpect(status().isForbidden());

        // Admin rejection without reason -> 400 Bad Request
        ProviderApprovalRequest invalidReject = new ProviderApprovalRequest();
        invalidReject.setApprovalStatus(ApprovalStatus.REJECTED);

        mockMvc.perform(patch("/api/admin/providers/" + providerId + "/approval")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidReject)))
                .andExpect(status().isBadRequest());

        // Admin approves kitchen -> 200 APPROVED
        mockMvc.perform(patch("/api/admin/providers/" + providerId + "/approval")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(approveReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.approvalStatus").value("APPROVED"));

        // Approved kitchen is now visible in public discovery & search
        mockMvc.perform(get("/api/providers").param("city", "Pune").param("search", "Aai"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(1))
                .andExpect(jsonPath("$.content[0].kitchenName").value("Aai's Kitchen"));

        mockMvc.perform(get("/api/providers/" + providerId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.kitchenName").value("Aai's Kitchen"));

        // Another vendor cannot update this kitchen -> 403 Forbidden
        UpdateProviderRequest updateReq = new UpdateProviderRequest();
        updateReq.setKitchenName("Hijacked Kitchen");
        updateReq.setDescription("Updated desc");
        updateReq.setContactPhone("9876543210");
        updateReq.setAddress("New Address");
        updateReq.setCity("Pune");
        updateReq.setPincode("411045");

        mockMvc.perform(put("/api/providers/" + providerId)
                        .header("Authorization", "Bearer " + otherVendorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isForbidden());

        // Owner updates kitchen -> 200 OK
        updateReq.setKitchenName("Aai's Homemade Kitchen");
        mockMvc.perform(put("/api/providers/" + providerId)
                        .header("Authorization", "Bearer " + vendorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.kitchenName").value("Aai's Homemade Kitchen"));

        // Owner deactivates kitchen -> hidden from public discovery
        ProviderStatusRequest deactivateReq = new ProviderStatusRequest();
        deactivateReq.setActive(false);

        mockMvc.perform(patch("/api/providers/" + providerId + "/status")
                        .header("Authorization", "Bearer " + vendorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(deactivateReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.active").value(false));

        mockMvc.perform(get("/api/providers"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(0));
    }
}
