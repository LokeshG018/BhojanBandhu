package com.bhojanbandhu.platform.meal.repository;

import com.bhojanbandhu.platform.meal.entity.Meal;
import com.bhojanbandhu.platform.meal.enums.DietaryType;
import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface MealRepository extends JpaRepository<Meal, UUID> {

    @Query("""
        SELECT m
        FROM Meal m
        JOIN FETCH m.provider p
        JOIN FETCH p.owner
        WHERE m.id = :id
    """)
    Optional<Meal> findByIdWithProvider(@Param("id") UUID id);

    @Query("""
        SELECT m
        FROM Meal m
        JOIN FETCH m.provider p
        WHERE p.id = :providerId
          AND (:onlyAvailable = false OR m.isAvailable = true)
        ORDER BY m.createdAt DESC
    """)
    List<Meal> findByProviderId(
            @Param("providerId") UUID providerId,
            @Param("onlyAvailable") boolean onlyAvailable);

    @Query(
        value = """
            SELECT m
            FROM Meal m
            JOIN FETCH m.provider p
            WHERE p.approvalStatus = :approvalStatus
              AND p.active = true
              AND m.isAvailable = true
              AND (:providerId IS NULL OR p.id = :providerId)
              AND (:mealType IS NULL OR m.mealType = :mealType OR m.mealType = com.bhojanbandhu.platform.meal.enums.MealType.BOTH)
              AND (:dietaryType IS NULL OR m.dietaryType = :dietaryType)
              AND (:category IS NULL OR LOWER(m.category) = LOWER(:category))
              AND (:search IS NULL
                   OR LOWER(m.name) LIKE LOWER(CONCAT('%', :search, '%'))
                   OR LOWER(COALESCE(m.description, '')) LIKE LOWER(CONCAT('%', :search, '%')))
        """,
        countQuery = """
            SELECT COUNT(m)
            FROM Meal m
            JOIN m.provider p
            WHERE p.approvalStatus = :approvalStatus
              AND p.active = true
              AND m.isAvailable = true
              AND (:providerId IS NULL OR p.id = :providerId)
              AND (:mealType IS NULL OR m.mealType = :mealType OR m.mealType = com.bhojanbandhu.platform.meal.enums.MealType.BOTH)
              AND (:dietaryType IS NULL OR m.dietaryType = :dietaryType)
              AND (:category IS NULL OR LOWER(m.category) = LOWER(:category))
              AND (:search IS NULL
                   OR LOWER(m.name) LIKE LOWER(CONCAT('%', :search, '%'))
                   OR LOWER(COALESCE(m.description, '')) LIKE LOWER(CONCAT('%', :search, '%')))
        """
    )
    Page<Meal> findPublicMeals(
            @Param("approvalStatus") ApprovalStatus approvalStatus,
            @Param("providerId") UUID providerId,
            @Param("mealType") MealType mealType,
            @Param("dietaryType") DietaryType dietaryType,
            @Param("category") String category,
            @Param("search") String search,
            Pageable pageable);
}
