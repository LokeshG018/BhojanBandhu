package com.bhojanbandhu.platform.plan.repository;

import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.plan.entity.SubscriptionPlan;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SubscriptionPlanRepository extends JpaRepository<SubscriptionPlan, UUID> {

    @Query("""
        SELECT sp
        FROM SubscriptionPlan sp
        JOIN FETCH sp.provider p
        JOIN FETCH p.owner
        WHERE sp.id = :id
    """)
    Optional<SubscriptionPlan> findByIdWithProvider(@Param("id") UUID id);

    @Query("""
        SELECT sp
        FROM SubscriptionPlan sp
        JOIN FETCH sp.provider p
        WHERE p.id = :providerId
          AND (:onlyActive = false OR sp.isActive = true)
        ORDER BY sp.price ASC
    """)
    List<SubscriptionPlan> findByProviderId(
            @Param("providerId") UUID providerId,
            @Param("onlyActive") boolean onlyActive);

    @Query(
        value = """
            SELECT sp
            FROM SubscriptionPlan sp
            JOIN FETCH sp.provider p
            WHERE p.approvalStatus = :approvalStatus
              AND p.active = true
              AND sp.isActive = true
              AND (:providerId IS NULL OR p.id = :providerId)
              AND (:mealType IS NULL OR sp.mealType = :mealType)
        """,
        countQuery = """
            SELECT COUNT(sp)
            FROM SubscriptionPlan sp
            JOIN sp.provider p
            WHERE p.approvalStatus = :approvalStatus
              AND p.active = true
              AND sp.isActive = true
              AND (:providerId IS NULL OR p.id = :providerId)
              AND (:mealType IS NULL OR sp.mealType = :mealType)
        """
    )
    Page<SubscriptionPlan> findPublicPlans(
            @Param("approvalStatus") ApprovalStatus approvalStatus,
            @Param("providerId") UUID providerId,
            @Param("mealType") MealType mealType,
            Pageable pageable);
}
