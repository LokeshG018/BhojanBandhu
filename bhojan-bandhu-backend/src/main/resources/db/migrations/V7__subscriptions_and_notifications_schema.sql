-- =============================================
-- V7 - Subscriptions, Pause History & Notifications Schema
-- =============================================

CREATE TABLE subscriptions (
    id UUID PRIMARY KEY,

    customer_id UUID NOT NULL,
    provider_id UUID NOT NULL,
    plan_id UUID NOT NULL,

    plan_name_snapshot VARCHAR(150) NOT NULL,
    plan_price_snapshot NUMERIC(10, 2) NOT NULL,
    meal_type_snapshot VARCHAR(20) NOT NULL,
    duration_days_snapshot INTEGER NOT NULL,
    meals_per_day_snapshot INTEGER NOT NULL,

    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    delivery_address VARCHAR(400) NOT NULL,
    dietary_notes VARCHAR(500),

    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    payment_status VARCHAR(20) NOT NULL DEFAULT 'PAID',
    payment_method VARCHAR(30) NOT NULL,
    payment_reference VARCHAR(100),

    total_meal_days INTEGER NOT NULL,
    paused_days INTEGER NOT NULL DEFAULT 0,
    remaining_meal_days INTEGER NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_subscriptions_customer
        FOREIGN KEY (customer_id)
        REFERENCES users(id),

    CONSTRAINT fk_subscriptions_provider
        FOREIGN KEY (provider_id)
        REFERENCES providers(id),

    CONSTRAINT fk_subscriptions_plan
        FOREIGN KEY (plan_id)
        REFERENCES subscription_plans(id),

    CONSTRAINT chk_subscriptions_status
        CHECK (status IN ('PENDING', 'ACTIVE', 'PAUSED', 'COMPLETED', 'CANCELLED', 'EXPIRED')),

    CONSTRAINT chk_subscriptions_payment_status
        CHECK (payment_status IN ('PENDING', 'PAID', 'FAILED', 'REFUNDED'))
);

CREATE TABLE subscription_pauses (
    id UUID PRIMARY KEY,
    subscription_id UUID NOT NULL,

    pause_date DATE NOT NULL,
    resume_date DATE,
    meal_session VARCHAR(20) NOT NULL,
    reason VARCHAR(300),
    active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_pause_subscription
        FOREIGN KEY (subscription_id)
        REFERENCES subscriptions(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_pause_session
        CHECK (meal_session IN ('LUNCH', 'DINNER', 'BOTH'))
);

CREATE TABLE notifications (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,

    title VARCHAR(150) NOT NULL,
    message VARCHAR(500) NOT NULL,
    type VARCHAR(40) NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_notifications_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_subscriptions_customer_id ON subscriptions(customer_id);
CREATE INDEX idx_subscriptions_provider_id ON subscriptions(provider_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_pauses_subscription_id ON subscription_pauses(subscription_id);
CREATE INDEX idx_notifications_user_read ON notifications(user_id, is_read);
