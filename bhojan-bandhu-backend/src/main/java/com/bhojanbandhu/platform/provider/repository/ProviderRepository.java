package com.bhojanbandhu.platform.provider.repository;

import com.bhojanbandhu.platform.provider.entity.Provider;
import com.bhojanbandhu.platform.provider.enums.ApprovalStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface ProviderRepository extends JpaRepository<Provider, UUID> {

    boolean existsByOwnerId(UUID ownerId);

    @Query("""
        SELECT p
        FROM Provider p
        JOIN FETCH p.owner
        WHERE p.owner.email = :email
    """)
    Optional<Provider> findByOwnerEmail(@Param("email") String email);

    @Query("""
        SELECT p
        FROM Provider p
        JOIN FETCH p.owner
        WHERE p.id = :id
    """)
    Optional<Provider> findByIdWithOwner(@Param("id") UUID id);

    @Query(
        value = """
            SELECT p
            FROM Provider p
            JOIN FETCH p.owner
            WHERE p.approvalStatus = :status
              AND p.active = true
              AND (:city IS NULL OR LOWER(p.city) = LOWER(:city))
              AND (:search IS NULL
                   OR LOWER(p.kitchenName) LIKE LOWER(CONCAT('%', :search, '%'))
                   OR LOWER(COALESCE(p.description, '')) LIKE LOWER(CONCAT('%', :search, '%'))
                   OR LOWER(COALESCE(p.serviceAreas, '')) LIKE LOWER(CONCAT('%', :search, '%')))
        """,
        countQuery = """
            SELECT COUNT(p)
            FROM Provider p
            WHERE p.approvalStatus = :status
              AND p.active = true
              AND (:city IS NULL OR LOWER(p.city) = LOWER(:city))
              AND (:search IS NULL
                   OR LOWER(p.kitchenName) LIKE LOWER(CONCAT('%', :search, '%'))
                   OR LOWER(COALESCE(p.description, '')) LIKE LOWER(CONCAT('%', :search, '%'))
                   OR LOWER(COALESCE(p.serviceAreas, '')) LIKE LOWER(CONCAT('%', :search, '%')))
        """
    )
    Page<Provider> findPublicProviders(
            @Param("status") ApprovalStatus status,
            @Param("city") String city,
            @Param("search") String search,
            Pageable pageable);

    @Query(
        value = """
            SELECT p
            FROM Provider p
            JOIN FETCH p.owner
            WHERE (:status IS NULL OR p.approvalStatus = :status)
        """,
        countQuery = """
            SELECT COUNT(p)
            FROM Provider p
            WHERE (:status IS NULL OR p.approvalStatus = :status)
        """
    )
    Page<Provider> findAllForAdmin(
            @Param("status") ApprovalStatus status,
            Pageable pageable);

    long countByApprovalStatus(ApprovalStatus approvalStatus);
}
