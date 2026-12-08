package com.bhojanbandhu.platform.subscription.repository;

import com.bhojanbandhu.platform.subscription.entity.Subscription;
import com.bhojanbandhu.platform.subscription.enums.SubscriptionStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SubscriptionRepository extends JpaRepository<Subscription, UUID> {

    boolean existsByCustomerIdAndProviderIdAndStatusIn(
            UUID customerId,
            UUID providerId,
            Collection<SubscriptionStatus> statuses);

    @Query("""
        SELECT s
        FROM Subscription s
        JOIN FETCH s.customer c
        JOIN FETCH s.provider p
        JOIN FETCH p.owner
        JOIN FETCH s.plan pl
        WHERE s.id = :id
    """)
    Optional<Subscription> findByIdWithDetails(@Param("id") UUID id);

    @Query("""
        SELECT s
        FROM Subscription s
        JOIN FETCH s.customer c
        JOIN FETCH s.provider p
        JOIN FETCH s.plan pl
        WHERE c.id = :customerId
        ORDER BY s.createdAt DESC
    """)
    List<Subscription> findByCustomerIdWithDetails(@Param("customerId") UUID customerId);

    @Query("""
        SELECT s
        FROM Subscription s
        JOIN FETCH s.customer c
        JOIN FETCH s.provider p
        JOIN FETCH s.plan pl
        WHERE p.id = :providerId
        ORDER BY s.createdAt DESC
    """)
    List<Subscription> findByProviderIdWithDetails(@Param("providerId") UUID providerId);

    @Query(
        value = """
            SELECT s
            FROM Subscription s
            JOIN FETCH s.customer c
            JOIN FETCH s.provider p
            JOIN FETCH s.plan pl
            WHERE (:status IS NULL OR s.status = :status)
        """,
        countQuery = """
            SELECT COUNT(s)
            FROM Subscription s
            WHERE (:status IS NULL OR s.status = :status)
        """
    )
    Page<Subscription> findAllForAdmin(@Param("status") SubscriptionStatus status, Pageable pageable);

    @Query("""
        SELECT COALESCE(SUM(s.planPriceSnapshot), 0)
        FROM Subscription s
        WHERE s.status <> com.bhojanbandhu.platform.subscription.enums.SubscriptionStatus.CANCELLED
    """)
    BigDecimal sumNonCancelledSubscriptionRevenue();

    long countByStatus(SubscriptionStatus status);
}
