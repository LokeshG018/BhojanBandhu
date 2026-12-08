package com.bhojanbandhu.platform.subscription.service;

import com.bhojanbandhu.platform.subscription.dto.request.CreateSubscriptionRequest;
import com.bhojanbandhu.platform.subscription.dto.request.PauseSubscriptionRequest;
import com.bhojanbandhu.platform.subscription.dto.response.SubscriptionResponse;

import java.util.List;
import java.util.UUID;

public interface SubscriptionService {

    SubscriptionResponse createSubscription(String customerEmail, CreateSubscriptionRequest request);

    SubscriptionResponse getSubscriptionById(UUID subscriptionId, String requesterEmail, boolean isAdmin);

    List<SubscriptionResponse> getCustomerSubscriptions(UUID customerId, String requesterEmail, boolean isAdmin);

    List<SubscriptionResponse> getProviderSubscriptions(UUID providerId, String requesterEmail, boolean isAdmin);

    SubscriptionResponse pauseSubscription(
            UUID subscriptionId,
            String requesterEmail,
            boolean isAdmin,
            PauseSubscriptionRequest request);

    SubscriptionResponse resumeSubscription(UUID subscriptionId, String requesterEmail, boolean isAdmin);

    SubscriptionResponse cancelSubscription(UUID subscriptionId, String requesterEmail, boolean isAdmin);
}
