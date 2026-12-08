package com.bhojanbandhu.platform.admin.service;

import com.bhojanbandhu.platform.admin.dto.AdminDashboardResponse;
import com.bhojanbandhu.platform.admin.dto.AdminUserResponse;
import com.bhojanbandhu.platform.admin.dto.UserStatusRequest;
import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.enums.RoleName;
import com.bhojanbandhu.platform.authentication.repository.UserRepository;
import com.bhojanbandhu.platform.exception.BadRequestException;
import com.bhojanbandhu.platform.exception.ResourceNotFoundException;
import com.bhojanbandhu.platform.order.dto.response.OrderResponse;
import com.bhojanbandhu.platform.order.enums.OrderStatus;
import com.bhojanbandhu.platform.order.mapper.OrderMapper;
import com.bhojanbandhu.platform.order.repository.OrderRepository;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import com.bhojanbandhu.platform.provider.repository.ProviderRepository;
import com.bhojanbandhu.platform.subscription.dto.response.SubscriptionResponse;
import com.bhojanbandhu.platform.subscription.enums.SubscriptionStatus;
import com.bhojanbandhu.platform.subscription.mapper.SubscriptionMapper;
import com.bhojanbandhu.platform.subscription.repository.SubscriptionPauseRepository;
import com.bhojanbandhu.platform.subscription.repository.SubscriptionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AdminService {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Kolkata");

    private final UserRepository userRepository;
    private final ProviderRepository providerRepository;
    private final OrderRepository orderRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final SubscriptionPauseRepository pauseRepository;
    private final OrderMapper orderMapper;
    private final SubscriptionMapper subscriptionMapper;

    @Transactional(readOnly = true)
    public AdminDashboardResponse getDashboardStats() {
        BigDecimal orderRev = orderRepository.sumNonCancelledOrderRevenue();
        BigDecimal subRev = subscriptionRepository.sumNonCancelledSubscriptionRevenue();

        return AdminDashboardResponse.builder()
                .totalUsers(userRepository.count())
                .totalCustomers(userRepository.countByRoleName(RoleName.ROLE_CUSTOMER))
                .totalVendors(userRepository.countByRoleName(RoleName.ROLE_VENDOR))
                .totalProviders(providerRepository.count())
                .pendingProviders(providerRepository.countByApprovalStatus(ApprovalStatus.PENDING))
                .approvedProviders(providerRepository.countByApprovalStatus(ApprovalStatus.APPROVED))
                .totalOrders(orderRepository.count())
                .todaysOrders(orderRepository.countByOrderDate(LocalDate.now(BUSINESS_ZONE)))
                .activeSubscriptions(subscriptionRepository.countByStatus(SubscriptionStatus.ACTIVE))
                .totalRevenue(orderRev.add(subRev))
                .build();
    }

    @Transactional(readOnly = true)
    public Page<AdminUserResponse> getUsers(RoleName role, Boolean enabled, Pageable pageable) {
        return userRepository.findAllForAdmin(role, enabled, pageable)
                .map(this::toAdminUserResponse);
    }

    @Transactional
    public AdminUserResponse updateUserStatus(UUID userId, String adminEmail, UserStatusRequest request) {
        User user = userRepository.findByIdWithRole(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        if (user.getEmail().equalsIgnoreCase(adminEmail) && !Boolean.TRUE.equals(request.getEnabled())) {
            throw new BadRequestException("Administrators cannot disable their own account.");
        }

        user.setEnabled(request.getEnabled());
        if (request.getAccountNonLocked() != null) {
            user.setAccountNonLocked(request.getAccountNonLocked());
        }

        user = userRepository.save(user);
        log.info("Admin {} updated user {} enabled={}", adminEmail, userId, user.getEnabled());
        return toAdminUserResponse(user);
    }

    @Transactional(readOnly = true)
    public Page<OrderResponse> getOrders(OrderStatus status, Pageable pageable) {
        return orderRepository.findAllForAdmin(status, pageable).map(orderMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<SubscriptionResponse> getSubscriptions(SubscriptionStatus status, Pageable pageable) {
        return subscriptionRepository.findAllForAdmin(status, pageable)
                .map(s -> subscriptionMapper.toResponse(
                        s, pauseRepository.findBySubscriptionIdOrderByCreatedAtDesc(s.getId())));
    }

    private AdminUserResponse toAdminUserResponse(User user) {
        return AdminUserResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole().getName().name())
                .enabled(user.getEnabled())
                .accountNonLocked(user.getAccountNonLocked())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
