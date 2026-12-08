package com.bhojanbandhu.platform.subscription.repository;

import com.bhojanbandhu.platform.subscription.entity.SubscriptionPause;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SubscriptionPauseRepository extends JpaRepository<SubscriptionPause, UUID> {

    List<SubscriptionPause> findBySubscriptionIdOrderByCreatedAtDesc(UUID subscriptionId);

    Optional<SubscriptionPause> findFirstBySubscriptionIdAndActiveTrueOrderByCreatedAtDesc(UUID subscriptionId);
}
