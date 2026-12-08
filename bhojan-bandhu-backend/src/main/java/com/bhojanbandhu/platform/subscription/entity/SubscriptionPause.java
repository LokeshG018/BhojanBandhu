package com.bhojanbandhu.platform.subscription.entity;

import com.bhojanbandhu.platform.meal.enums.MealType;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "subscription_pauses")
@Getter
@Setter
@NoArgsConstructor
public class SubscriptionPause {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(nullable = false, updatable = false)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subscription_id", nullable = false)
    private Subscription subscription;

    @Column(name = "pause_date", nullable = false)
    private LocalDate pauseDate;

    @Column(name = "resume_date")
    private LocalDate resumeDate;

    @Enumerated(EnumType.STRING)
    @Column(name = "meal_session", nullable = false, length = 20)
    private MealType mealSession;

    @Column(length = 300)
    private String reason;

    @Column(nullable = false)
    private Boolean active = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
