-- =============================================
-- V5 - Meals & Subscription Plans Schema
-- =============================================

CREATE TABLE meals (
    id UUID PRIMARY KEY,
    provider_id UUID NOT NULL,

    name VARCHAR(150) NOT NULL,
    description VARCHAR(1000),
    category VARCHAR(80) NOT NULL,
    meal_type VARCHAR(20) NOT NULL,
    dietary_type VARCHAR(20) NOT NULL DEFAULT 'VEG',

    price NUMERIC(10, 2) NOT NULL,
    calories INTEGER,
    image_url VARCHAR(500),
    is_available BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_meals_provider
        FOREIGN KEY (provider_id)
        REFERENCES providers(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_meals_type
        CHECK (meal_type IN ('LUNCH', 'DINNER', 'BOTH')),

    CONSTRAINT chk_meals_dietary
        CHECK (dietary_type IN ('VEG', 'NON_VEG', 'VEGAN', 'JAIN')),

    CONSTRAINT chk_meals_price
        CHECK (price > 0)
);

CREATE TABLE subscription_plans (
    id UUID PRIMARY KEY,
    provider_id UUID NOT NULL,

    name VARCHAR(150) NOT NULL,
    description VARCHAR(1000),
    meal_type VARCHAR(20) NOT NULL,
    duration_days INTEGER NOT NULL,
    meals_per_day INTEGER NOT NULL DEFAULT 1,
    price NUMERIC(10, 2) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_plans_provider
        FOREIGN KEY (provider_id)
        REFERENCES providers(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_plans_meal_type
        CHECK (meal_type IN ('LUNCH', 'DINNER', 'BOTH')),

    CONSTRAINT chk_plans_duration
        CHECK (duration_days > 0),

    CONSTRAINT chk_plans_meals_per_day
        CHECK (meals_per_day IN (1, 2)),

    CONSTRAINT chk_plans_price
        CHECK (price > 0)
);

CREATE INDEX idx_meals_provider_id ON meals(provider_id);
CREATE INDEX idx_meals_available_type ON meals(is_available, meal_type);
CREATE INDEX idx_plans_provider_id ON subscription_plans(provider_id);
CREATE INDEX idx_plans_active ON subscription_plans(is_active);
