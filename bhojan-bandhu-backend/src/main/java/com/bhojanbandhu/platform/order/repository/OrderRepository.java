package com.bhojanbandhu.platform.order.repository;

import com.bhojanbandhu.platform.order.entity.Order;
import com.bhojanbandhu.platform.order.enums.OrderStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface OrderRepository extends JpaRepository<Order, UUID> {

    @Query("""
        SELECT o
        FROM Order o
        JOIN FETCH o.customer c
        JOIN FETCH o.provider p
        JOIN FETCH p.owner
        JOIN FETCH o.meal m
        WHERE o.id = :id
    """)
    Optional<Order> findByIdWithDetails(@Param("id") UUID id);

    @Query("""
        SELECT o
        FROM Order o
        JOIN FETCH o.customer c
        JOIN FETCH o.provider p
        JOIN FETCH o.meal m
        WHERE c.id = :customerId
        ORDER BY o.createdAt DESC
    """)
    List<Order> findByCustomerIdWithDetails(@Param("customerId") UUID customerId);

    @Query("""
        SELECT o
        FROM Order o
        JOIN FETCH o.customer c
        JOIN FETCH o.provider p
        JOIN FETCH o.meal m
        WHERE p.id = :providerId
          AND (:orderDate IS NULL OR o.orderDate = :orderDate)
        ORDER BY o.createdAt DESC
    """)
    List<Order> findByProviderIdWithDetails(
            @Param("providerId") UUID providerId,
            @Param("orderDate") LocalDate orderDate);

    @Query(
        value = """
            SELECT o
            FROM Order o
            JOIN FETCH o.customer c
            JOIN FETCH o.provider p
            JOIN FETCH o.meal m
            WHERE (:status IS NULL OR o.orderStatus = :status)
        """,
        countQuery = """
            SELECT COUNT(o)
            FROM Order o
            WHERE (:status IS NULL OR o.orderStatus = :status)
        """
    )
    Page<Order> findAllForAdmin(@Param("status") OrderStatus status, Pageable pageable);

    @Query("""
        SELECT COALESCE(SUM(o.totalAmount), 0)
        FROM Order o
        WHERE o.orderStatus <> com.bhojanbandhu.platform.order.enums.OrderStatus.CANCELLED
    """)
    BigDecimal sumNonCancelledOrderRevenue();

    long countByOrderDate(LocalDate orderDate);
}
