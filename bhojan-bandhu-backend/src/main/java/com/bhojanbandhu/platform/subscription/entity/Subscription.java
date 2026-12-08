package com.bhojanbandhu.platform.subscription.entity;

import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.meal.enums.MealType;
import com.bhojanbandhu.platform.payment.enums.PaymentMethod;
import com.bhojanbandhu.platform.payment.enums.PaymentStatus;
import com.bhojanbandhu.platform.plan.entity.SubscriptionPlan;
import com.bhojanbandhu.platform.provider.entity.Provider;
import com.bhojanbandhu.platform.subscription.enums.SubscriptionStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "subscriptions")
@Getter
@Setter
@NoArgsConstructor
public class Subscription {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(nullable = false, updatable = false)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private User customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "provider_id", nullable = false)
    private Provider provider;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plan_id", nullable = false)
    private SubscriptionPlan plan;

    @Column(name = "plan_name_snapshot", nullable = false, length = 150)
    private String planNameSnapshot;

    @Column(name = "plan_price_snapshot", nullable = false, precision = 10, scale = 2)
    private BigDecimal planPriceSnapshot;

    @Enumerated(EnumType.STRING)
    @Column(name = "meal_type_snapshot", nullable = false, length = 20)
    private MealType mealTypeSnapshot;

    @Column(name = "duration_days_snapshot", nullable = false)
    private Integer durationDaysSnapshot;

    @Column(name = "meals_per_day_snapshot", nullable = false)
    private Integer mealsPerDaySnapshot;

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "end_date", nullable = false)
    private LocalDate endDate;

    @Column(name = "delivery_address", nullable = false, length = 400)
    private String deliveryAddress;

    @Column(name = "dietary_notes", length = 500)
    private String dietaryNotes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private SubscriptionStatus status = SubscriptionStatus.ACTIVE;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status", nullable = false, length = 20)
    private PaymentStatus paymentStatus = PaymentStatus.PAID;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method", nullable = false, length = 30)
    private PaymentMethod paymentMethod;

    @Column(name = "payment_reference", length = 100)
    private String paymentReference;

    @Column(name = "total_meal_days", nullable = false)
    private Integer totalMealDays;

    @Column(name = "paused_days", nullable = false)
    private Integer pausedDays = 0;

    @Column(name = "remaining_meal_days", nullable = false)
    private Integer remainingMealDays;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
