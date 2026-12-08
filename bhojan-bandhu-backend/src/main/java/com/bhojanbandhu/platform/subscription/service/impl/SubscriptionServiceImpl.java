package com.bhojanbandhu.platform.subscription.service.impl;

import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.repository.UserRepository;
import com.bhojanbandhu.platform.exception.BadRequestException;
import com.bhojanbandhu.platform.exception.ConflictException;
import com.bhojanbandhu.platform.exception.ResourceNotFoundException;
import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.notification.service.NotificationService;
import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import com.bhojanbandhu.platform.payment.enums.PaymentStatus;
import com.bhojanbandhu.platform.payment.service.PaymentGateway;
import com.bhojanbandhu.platform.plan.entity.SubscriptionPlan;
import com.bhojanbandhu.platform.plan.repository.SubscriptionPlanRepository;
import com.bhojanbandhu.platform.provider.entity.Provider;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import com.bhojanbandhu.platform.provider.repository.ProviderRepository;
import com.bhojanbandhu.platform.subscription.dto.request.CreateSubscriptionRequest;
import com.bhojanbandhu.platform.subscription.dto.request.PauseSubscriptionRequest;
import com.bhojanbandhu.platform.subscription.dto.response.SubscriptionResponse;
import com.bhojanbandhu.platform.subscription.entity.Subscription;
import com.bhojanbandhu.platform.subscription.entity.SubscriptionPause;
import com.bhojanbandhu.platform.subscription.enums.SubscriptionStatus;
import com.bhojanbandhu.platform.subscription.mapper.SubscriptionMapper;
import com.bhojanbandhu.platform.subscription.repository.SubscriptionPauseRepository;
import com.bhojanbandhu.platform.subscription.repository.SubscriptionRepository;
import com.bhojanbandhu.platform.subscription.service.SubscriptionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class SubscriptionServiceImpl implements SubscriptionService {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Kolkata");

    private final SubscriptionRepository subscriptionRepository;
    private final SubscriptionPauseRepository pauseRepository;
    private final SubscriptionPlanRepository planRepository;
    private final UserRepository userRepository;
    private final ProviderRepository providerRepository;
    private final PaymentGateway paymentGateway;
    private final NotificationService notificationService;
    private final SubscriptionMapper subscriptionMapper;

    @Override
    @Transactional
    public SubscriptionResponse createSubscription(String customerEmail, CreateSubscriptionRequest request) {
        User customer = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found."));

        SubscriptionPlan plan = planRepository.findByIdWithProvider(request.getPlanId())
                .orElseThrow(() -> new ResourceNotFoundException("Subscription plan not found."));

        Provider provider = plan.getProvider();
        if (provider.getApprovalStatus() != ApprovalStatus.APPROVED || !Boolean.TRUE.equals(provider.getActive())) {
            throw new BadRequestException("This kitchen is currently not accepting subscriptions.");
        }

        if (!Boolean.TRUE.equals(plan.getIsActive())) {
            throw new BadRequestException("Selected subscription plan is no longer active.");
        }

        LocalDate today = LocalDate.now(BUSINESS_ZONE);
        if (request.getStartDate().isBefore(today)) {
            throw new BadRequestException("Subscription start date cannot be in the past.");
        }

        boolean hasActiveOrPaused = subscriptionRepository.existsByCustomerIdAndProviderIdAndStatusIn(
                customer.getId(),
                provider.getId(),
                List.of(SubscriptionStatus.ACTIVE, SubscriptionStatus.PAUSED)
        );
        if (hasActiveOrPaused) {
            throw new ConflictException("You already have an active or paused subscription with this kitchen.");
        }

        BigDecimal planPrice = plan.getPrice();
        PaymentMethod method = request.getPaymentMethod() != null ? request.getPaymentMethod() : PaymentMethod.UPI;
        PaymentGateway.PaymentResult paymentResult = paymentGateway.processPayment(
                planPrice, method, "SUB-" + plan.getId().toString().substring(0, 8).toUpperCase());

        LocalDate endDate = request.getStartDate().plusDays(plan.getDurationDays() - 1L);

        Subscription sub = new Subscription();
        sub.setCustomer(customer);
        sub.setProvider(provider);
        sub.setPlan(plan);
        sub.setPlanNameSnapshot(plan.getName());
        sub.setPlanPriceSnapshot(planPrice);
        sub.setMealTypeSnapshot(plan.getMealType());
        sub.setDurationDaysSnapshot(plan.getDurationDays());
        sub.setMealsPerDaySnapshot(plan.getMealsPerDay());
        sub.setStartDate(request.getStartDate());
        sub.setEndDate(endDate);
        sub.setDeliveryAddress(request.getDeliveryAddress().trim());
        sub.setDietaryNotes(request.getDietaryNotes() != null ? request.getDietaryNotes().trim() : null);
        sub.setStatus(SubscriptionStatus.ACTIVE);
        sub.setPaymentMethod(method);
        sub.setPaymentStatus(paymentResult.status());
        sub.setPaymentReference(paymentResult.transactionReference());
        sub.setTotalMealDays(plan.getDurationDays());
        sub.setPausedDays(0);
        sub.setRemainingMealDays(plan.getDurationDays());

        sub = subscriptionRepository.save(sub);
        notificationService.notifyUser(
                customer,
                "Subscription Activated",
                "Your " + plan.getName() + " plan with " + provider.getKitchenName() + " is active from " + sub.getStartDate() + ".",
                "SUBSCRIPTION");

        log.info("Created subscription id={} customer={} provider={} plan={}",
                sub.getId(), customer.getId(), provider.getId(), plan.getId());

        return subscriptionMapper.toResponse(sub, List.of());
    }

    @Override
    @Transactional(readOnly = true)
    public SubscriptionResponse getSubscriptionById(UUID subscriptionId, String requesterEmail, boolean isAdmin) {
        Subscription sub = subscriptionRepository.findByIdWithDetails(subscriptionId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription not found."));

        verifyAccess(sub, requesterEmail, isAdmin, true);
        List<SubscriptionPause> pauses = pauseRepository.findBySubscriptionIdOrderByCreatedAtDesc(subscriptionId);
        return subscriptionMapper.toResponse(sub, pauses);
    }

    @Override
    @Transactional(readOnly = true)
    public List<SubscriptionResponse> getCustomerSubscriptions(UUID customerId, String requesterEmail, boolean isAdmin) {
        User requester = userRepository.findByEmail(requesterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        if (!isAdmin && !requester.getId().equals(customerId)) {
            throw new AccessDeniedException("You can only view your own subscriptions.");
        }

        return subscriptionRepository.findByCustomerIdWithDetails(customerId).stream()
                .map(s -> subscriptionMapper.toResponse(
                        s, pauseRepository.findBySubscriptionIdOrderByCreatedAtDesc(s.getId())))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<SubscriptionResponse> getProviderSubscriptions(UUID providerId, String requesterEmail, boolean isAdmin) {
        Provider provider = providerRepository.findByIdWithOwner(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found."));

        if (!isAdmin && !provider.getOwner().getEmail().equalsIgnoreCase(requesterEmail)) {
            throw new AccessDeniedException("You can only view subscriptions for your own kitchen.");
        }

        return subscriptionRepository.findByProviderIdWithDetails(providerId).stream()
                .map(s -> subscriptionMapper.toResponse(
                        s, pauseRepository.findBySubscriptionIdOrderByCreatedAtDesc(s.getId())))
                .toList();
    }

    @Override
    @Transactional
    public SubscriptionResponse pauseSubscription(
            UUID subscriptionId,
            String requesterEmail,
            boolean isAdmin,
            PauseSubscriptionRequest request) {

        Subscription sub = subscriptionRepository.findByIdWithDetails(subscriptionId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription not found."));

        verifyAccess(sub, requesterEmail, isAdmin, true);

        if (sub.getStatus() != SubscriptionStatus.ACTIVE) {
            throw new BadRequestException("Only active subscriptions can be paused.");
        }

        LocalDate today = LocalDate.now(BUSINESS_ZONE);
        LocalTime nowTime = LocalTime.now(BUSINESS_ZONE);
        LocalDate pauseDate = request.getPauseDate() != null ? request.getPauseDate() : today;
        MealType session = request.getMealSession() != null ? request.getMealSession() : sub.getMealTypeSnapshot();

        if (pauseDate.isBefore(today) || pauseDate.isBefore(sub.getStartDate()) || pauseDate.isAfter(sub.getEndDate())) {
            throw new BadRequestException("Pause date must fall within the active subscription period and not be in the past.");
        }

        validateSessionCompatibility(sub.getMealTypeSnapshot(), session);

        if (pauseDate.equals(today)) {
            Provider provider = sub.getProvider();
            if ((session == MealType.LUNCH || session == MealType.BOTH)
                    && !nowTime.isBefore(provider.getLunchCutoffTime())) {
                throw new BadRequestException(
                        "Lunch pause cutoff time (" + provider.getLunchCutoffTime() + " IST) has already passed for today.");
            }
            if ((session == MealType.DINNER || session == MealType.BOTH)
                    && !nowTime.isBefore(provider.getDinnerCutoffTime())) {
                throw new BadRequestException(
                        "Dinner pause cutoff time (" + provider.getDinnerCutoffTime() + " IST) has already passed for today.");
            }
        }

        SubscriptionPause pause = new SubscriptionPause();
        pause.setSubscription(sub);
        pause.setPauseDate(pauseDate);
        pause.setMealSession(session);
        pause.setReason(request.getReason() != null ? request.getReason().trim() : null);
        pause.setActive(true);
        pauseRepository.save(pause);

        sub.setStatus(SubscriptionStatus.PAUSED);
        sub = subscriptionRepository.save(sub);

        notificationService.notifyUser(
                sub.getCustomer(),
                "Subscription Paused",
                "Your " + sub.getPlanNameSnapshot() + " subscription (" + session + ") is paused starting " + pauseDate + ".",
                "SUBSCRIPTION");

        log.info("Paused subscription id={} session={} date={}", subscriptionId, session, pauseDate);
        return subscriptionMapper.toResponse(sub, pauseRepository.findBySubscriptionIdOrderByCreatedAtDesc(subscriptionId));
    }

    @Override
    @Transactional
    public SubscriptionResponse resumeSubscription(UUID subscriptionId, String requesterEmail, boolean isAdmin) {
        Subscription sub = subscriptionRepository.findByIdWithDetails(subscriptionId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription not found."));

        verifyAccess(sub, requesterEmail, isAdmin, true);

        if (sub.getStatus() != SubscriptionStatus.PAUSED) {
            throw new BadRequestException("Only paused subscriptions can be resumed.");
        }

        LocalDate today = LocalDate.now(BUSINESS_ZONE);
        var activePauseOpt = pauseRepository.findFirstBySubscriptionIdAndActiveTrueOrderByCreatedAtDesc(subscriptionId);
        if (activePauseOpt.isPresent()) {
            SubscriptionPause activePause = activePauseOpt.get();
            activePause.setActive(false);
            activePause.setResumeDate(today);
            pauseRepository.save(activePause);

            long daysPausedNow = Math.max(0, ChronoUnit.DAYS.between(activePause.getPauseDate(), today));
            int updatedPausedDays = sub.getPausedDays() + (int) daysPausedNow;
            sub.setPausedDays(updatedPausedDays);
            sub.setEndDate(sub.getEndDate().plusDays(daysPausedNow));
        }

        sub.setStatus(SubscriptionStatus.ACTIVE);
        recalculateRemainingDays(sub, today);
        sub = subscriptionRepository.save(sub);

        notificationService.notifyUser(
                sub.getCustomer(),
                "Subscription Resumed",
                "Your " + sub.getPlanNameSnapshot() + " subscription has been resumed.",
                "SUBSCRIPTION");

        log.info("Resumed subscription id={}", subscriptionId);
        return subscriptionMapper.toResponse(sub, pauseRepository.findBySubscriptionIdOrderByCreatedAtDesc(subscriptionId));
    }

    @Override
    @Transactional
    public SubscriptionResponse cancelSubscription(UUID subscriptionId, String requesterEmail, boolean isAdmin) {
        Subscription sub = subscriptionRepository.findByIdWithDetails(subscriptionId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription not found."));

        verifyAccess(sub, requesterEmail, isAdmin, false);

        if (sub.getStatus() == SubscriptionStatus.CANCELLED || sub.getStatus() == SubscriptionStatus.COMPLETED) {
            throw new BadRequestException("Subscription is already " + sub.getStatus() + ".");
        }

        pauseRepository.findFirstBySubscriptionIdAndActiveTrueOrderByCreatedAtDesc(subscriptionId)
                .ifPresent(activePause -> {
                    activePause.setActive(false);
                    activePause.setResumeDate(LocalDate.now(BUSINESS_ZONE));
                    pauseRepository.save(activePause);
                });

        sub.setStatus(SubscriptionStatus.CANCELLED);
        sub.setRemainingMealDays(0);
        if (sub.getPaymentStatus() == PaymentStatus.PAID) {
            sub.setPaymentStatus(paymentGateway.refundPayment(sub.getPaymentReference(), sub.getPlanPriceSnapshot()));
        }
        sub = subscriptionRepository.save(sub);

        notificationService.notifyUser(
                sub.getCustomer(),
                "Subscription Cancelled",
                "Your " + sub.getPlanNameSnapshot() + " subscription has been cancelled.",
                "SUBSCRIPTION");

        log.info("Cancelled subscription id={} by {}", subscriptionId, requesterEmail);
        return subscriptionMapper.toResponse(sub, pauseRepository.findBySubscriptionIdOrderByCreatedAtDesc(subscriptionId));
    }

    private void verifyAccess(Subscription sub, String requesterEmail, boolean isAdmin, boolean allowVendor) {
        boolean isCustomer = sub.getCustomer().getEmail().equalsIgnoreCase(requesterEmail);
        boolean isVendor = allowVendor && sub.getProvider().getOwner().getEmail().equalsIgnoreCase(requesterEmail);
        if (!isCustomer && !isVendor && !isAdmin) {
            throw new AccessDeniedException("You do not have permission to access or modify this subscription.");
        }
    }

    private void validateSessionCompatibility(MealType planMealType, MealType requestedSession) {
        if (planMealType != MealType.BOTH && requestedSession != planMealType) {
            throw new BadRequestException("Cannot pause " + requestedSession + " on a " + planMealType + "-only plan.");
        }
    }

    private void recalculateRemainingDays(Subscription sub, LocalDate today) {
        if (today.isAfter(sub.getEndDate())) {
            sub.setRemainingMealDays(0);
            return;
        }
        LocalDate effectiveStart = today.isAfter(sub.getStartDate()) ? today : sub.getStartDate();
        int remaining = (int) ChronoUnit.DAYS.between(effectiveStart, sub.getEndDate()) + 1;
        sub.setRemainingMealDays(Math.max(0, Math.min(remaining, sub.getTotalMealDays())));
    }
}
