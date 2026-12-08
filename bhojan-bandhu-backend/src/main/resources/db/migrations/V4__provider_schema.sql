-- =============================================
-- V4 - Provider / Kitchen Management Schema
-- =============================================

CREATE TABLE providers (
    id UUID PRIMARY KEY,

    owner_id UUID NOT NULL UNIQUE,

    kitchen_name VARCHAR(150) NOT NULL,
    description VARCHAR(1000),

    contact_phone VARCHAR(20) NOT NULL,
    contact_email VARCHAR(255),

    address VARCHAR(300) NOT NULL,
    city VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    service_areas VARCHAR(500),

    opening_time TIME NOT NULL DEFAULT '08:00:00',
    closing_time TIME NOT NULL DEFAULT '22:00:00',
    lunch_cutoff_time TIME NOT NULL DEFAULT '10:30:00',
    dinner_cutoff_time TIME NOT NULL DEFAULT '16:00:00',

    approval_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    rejection_reason VARCHAR(500),
    active BOOLEAN NOT NULL DEFAULT TRUE,

    rating NUMERIC(3, 2) NOT NULL DEFAULT 0.00,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_providers_owner
        FOREIGN KEY (owner_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_providers_approval_status
        CHECK (approval_status IN ('PENDING', 'APPROVED', 'REJECTED'))
);

CREATE INDEX idx_providers_owner_id ON providers(owner_id);
CREATE INDEX idx_providers_city ON providers(city);
CREATE INDEX idx_providers_approval_active ON providers(approval_status, active);
