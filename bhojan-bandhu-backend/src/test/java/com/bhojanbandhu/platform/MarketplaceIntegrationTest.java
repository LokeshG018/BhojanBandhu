package com.bhojanbandhu.platform;

import com.bhojanbandhu.platform.admin.dto.UserStatusRequest;
import com.bhojanbandhu.platform.authentication.dto.request.RegisterRequest;
import com.bhojanbandhu.platform.authentication.entity.Role;
import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.enums.RoleName;
import com.bhojanbandhu.platform.authentication.repository.RoleRepository;
import com.bhojanbandhu.platform.authentication.repository.UserRepository;
import com.bhojanbandhu.platform.authentication.security.JwtService;
import com.bhojanbandhu.platform.meal.dto.request.MealRequest;
import com.bhojanbandhu.platform.meal.enums.DietaryType;
import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.order.dto.request.CreateOrderRequest;
import com.bhojanbandhu.platform.order.dto.request.UpdateOrderStatusRequest;
import com.bhojanbandhu.platform.order.enums.MealSession;
import com.bhojanbandhu.platform.order.enums.OrderStatus;
import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import com.bhojanbandhu.platform.plan.dto.request.SubscriptionPlanRequest;
import com.bhojanbandhu.platform.provider.dto.request.CreateProviderRequest;
import com.bhojanbandhu.platform.provider.dto.request.ProviderApprovalRequest;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import com.bhojanbandhu.platform.subscription.dto.request.CreateSubscriptionRequest;
import com.bhojanbandhu.platform.subscription.dto.request.PauseSubscriptionRequest;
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

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZoneId;
import java.util.UUID;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class MarketplaceIntegrationTest {

    private static final ZoneId IST = ZoneId.of("Asia/Kolkata");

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

    private record AuthInfo(String token, String userId) {}

    private AuthInfo registerUser(String email, String phone, RoleName role) throws Exception {
        RegisterRequest req = new RegisterRequest();
        req.setFirstName("Test");
        req.setLastName("User");
        req.setEmail(email);
        req.setPhone(phone);
        req.setPassword("Password123");
        req.setRole(role);

        MvcResult res = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andReturn();

        JsonNode json = objectMapper.readTree(res.getResponse().getContentAsString());
        return new AuthInfo(json.get("accessToken").asText(), json.get("user").get("id").asText());
    }

    private String createAdminToken() {
        Role adminRole = roleRepository.findByName(RoleName.ROLE_ADMIN).orElseThrow();
        User admin = new User();
        admin.setFirstName("Super");
        admin.setLastName("Admin");
        admin.setEmail("superadmin@bhojanbandhu.com");
        admin.setPhone("9999900001");
        admin.setPassword(passwordEncoder.encode("AdminPass123"));
        admin.setRole(adminRole);
        admin.setEnabled(true);
        admin.setAccountNonLocked(true);
        userRepository.save(admin);
        return jwtService.generateAccessToken(admin.getEmail());
    }

    @Test
    void fullMarketplaceWorkflows() throws Exception {
        AuthInfo vendor = registerUser("chef@example.com", "9811100001", RoleName.ROLE_VENDOR);
        AuthInfo otherVendor = registerUser("otherchef@example.com", "9811100002", RoleName.ROLE_VENDOR);
        AuthInfo customer = registerUser("foodie@example.com", "9811100003", RoleName.ROLE_CUSTOMER);
        AuthInfo otherCustomer = registerUser("otherfoodie@example.com", "9811100004", RoleName.ROLE_CUSTOMER);
        String adminToken = createAdminToken();

        // 1. Vendor creates kitchen and Admin approves it
        CreateProviderRequest providerReq = new CreateProviderRequest();
        providerReq.setKitchenName("Rasoi Express");
        providerReq.setDescription("Daily home-style tiffins");
        providerReq.setContactPhone("9811100001");
        providerReq.setAddress("FC Road");
        providerReq.setCity("Pune");
        providerReq.setPincode("411004");
        providerReq.setOpeningTime(LocalTime.of(7, 0));
        providerReq.setClosingTime(LocalTime.of(22, 0));
        providerReq.setLunchCutoffTime(LocalTime.of(23, 58));
        providerReq.setDinnerCutoffTime(LocalTime.of(23, 59));

        MvcResult providerRes = mockMvc.perform(post("/api/providers")
                        .header("Authorization", "Bearer " + vendor.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(providerReq)))
                .andExpect(status().isCreated())
                .andReturn();
        String providerId = objectMapper.readTree(providerRes.getResponse().getContentAsString()).get("id").asText();

        ProviderApprovalRequest approveReq = new ProviderApprovalRequest();
        approveReq.setApprovalStatus(ApprovalStatus.APPROVED);
        mockMvc.perform(patch("/api/admin/providers/" + providerId + "/approval")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(approveReq)))
                .andExpect(status().isOk());

        // 2. Vendor creates Meal & other vendor is blocked
        MealRequest mealReq = new MealRequest();
        mealReq.setName("Maharashtrian Veg Thali");
        mealReq.setDescription("3 rotis, dal, bhaji, rice");
        mealReq.setCategory("Thali");
        mealReq.setMealType(MealType.BOTH);
        mealReq.setDietaryType(DietaryType.VEG);
        mealReq.setPrice(new BigDecimal("140.00"));
        mealReq.setCalories(650);

        mockMvc.perform(post("/api/providers/" + providerId + "/meals")
                        .header("Authorization", "Bearer " + otherVendor.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(mealReq)))
                .andExpect(status().isForbidden());

        MvcResult mealRes = mockMvc.perform(post("/api/providers/" + providerId + "/meals")
                        .header("Authorization", "Bearer " + vendor.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(mealReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.price").value(140.00))
                .andReturn();
        String mealId = objectMapper.readTree(mealRes.getResponse().getContentAsString()).get("id").asText();

        // Public meal discovery
        mockMvc.perform(get("/api/meals").param("search", "Thali"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(1));

        // 3. Vendor creates Subscription Plan
        SubscriptionPlanRequest planReq = new SubscriptionPlanRequest();
        planReq.setName("Monthly Lunch Plan");
        planReq.setDescription("30 days homemade lunch");
        planReq.setMealType(MealType.LUNCH);
        planReq.setDurationDays(30);
        planReq.setMealsPerDay(1);
        planReq.setPrice(new BigDecimal("3000.00"));

        MvcResult planRes = mockMvc.perform(post("/api/providers/" + providerId + "/plans")
                        .header("Authorization", "Bearer " + vendor.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(planReq)))
                .andExpect(status().isCreated())
                .andReturn();
        String planId = objectMapper.readTree(planRes.getResponse().getContentAsString()).get("id").asText();

        // 4. Customer places Order (server calculates total = 2 * 140 = 280.00)
        CreateOrderRequest orderReq = new CreateOrderRequest();
        orderReq.setMealId(UUID.fromString(mealId));
        orderReq.setQuantity(2);
        orderReq.setOrderDate(LocalDate.now(IST).plusDays(1));
        orderReq.setMealSession(MealSession.LUNCH);
        orderReq.setDeliveryAddress("Flat 402, Baner, Pune");
        orderReq.setPaymentMethod(PaymentMethod.UPI);

        MvcResult orderRes = mockMvc.perform(post("/api/orders")
                        .header("Authorization", "Bearer " + customer.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(orderReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.totalAmount").value(280.00))
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andExpect(jsonPath("$.paymentStatus").value("PAID"))
                .andReturn();
        String orderId = objectMapper.readTree(orderRes.getResponse().getContentAsString()).get("id").asText();

        // IDOR check: another customer cannot view this order
        mockMvc.perform(get("/api/orders/" + orderId)
                        .header("Authorization", "Bearer " + otherCustomer.token()))
                .andExpect(status().isForbidden());

        // Vendor updates order status: PENDING -> CONFIRMED -> PREPARING
        UpdateOrderStatusRequest statusReq = new UpdateOrderStatusRequest();
        statusReq.setStatus(OrderStatus.CONFIRMED);
        mockMvc.perform(patch("/api/orders/" + orderId + "/status")
                        .header("Authorization", "Bearer " + vendor.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(statusReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CONFIRMED"));

        statusReq.setStatus(OrderStatus.PREPARING);
        mockMvc.perform(patch("/api/orders/" + orderId + "/status")
                        .header("Authorization", "Bearer " + vendor.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(statusReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PREPARING"));

        // Customer cannot cancel once PREPARING
        statusReq.setStatus(OrderStatus.CANCELLED);
        mockMvc.perform(patch("/api/orders/" + orderId + "/status")
                        .header("Authorization", "Bearer " + customer.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(statusReq)))
                .andExpect(status().isBadRequest());

        // 5. Customer purchases Subscription
        CreateSubscriptionRequest subReq = new CreateSubscriptionRequest();
        subReq.setPlanId(UUID.fromString(planId));
        subReq.setStartDate(LocalDate.now(IST));
        subReq.setDeliveryAddress("Flat 402, Baner, Pune");
        subReq.setPaymentMethod(PaymentMethod.UPI);

        MvcResult subRes = mockMvc.perform(post("/api/subscriptions")
                        .header("Authorization", "Bearer " + customer.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(subReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.planPrice").value(3000.00))
                .andExpect(jsonPath("$.status").value("ACTIVE"))
                .andReturn();
        String subId = objectMapper.readTree(subRes.getResponse().getContentAsString()).get("id").asText();

        // Duplicate active subscription for same provider -> 409 Conflict
        mockMvc.perform(post("/api/subscriptions")
                        .header("Authorization", "Bearer " + customer.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(subReq)))
                .andExpect(status().isConflict());

        // Pause tomorrow's lunch (compatible with LUNCH plan)
        PauseSubscriptionRequest pauseReq = new PauseSubscriptionRequest();
        pauseReq.setPauseDate(LocalDate.now(IST).plusDays(1));
        pauseReq.setMealSession(MealType.LUNCH);
        pauseReq.setReason("Travelling");

        mockMvc.perform(post("/api/subscriptions/" + subId + "/pause")
                        .header("Authorization", "Bearer " + customer.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(pauseReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PAUSED"))
                .andExpect(jsonPath("$.pauses.length()").value(1));

        // Resume subscription
        mockMvc.perform(post("/api/subscriptions/" + subId + "/resume")
                        .header("Authorization", "Bearer " + customer.token()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACTIVE"));

        // 6. Notifications exist for customer (Order Placed, Confirmed, Preparing, Sub Activated, Paused, Resumed)
        mockMvc.perform(get("/api/notifications/me")
                        .header("Authorization", "Bearer " + customer.token()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(6));

        // 7. Admin dashboard & user management
        mockMvc.perform(get("/api/admin/dashboard")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalOrders").value(1))
                .andExpect(jsonPath("$.activeSubscriptions").value(1))
                .andExpect(jsonPath("$.totalRevenue").value(3280.00));

        UserStatusRequest disableUser = new UserStatusRequest();
        disableUser.setEnabled(false);
        mockMvc.perform(patch("/api/admin/users/" + otherCustomer.userId() + "/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(disableUser)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.enabled").value(false));
    }
}
