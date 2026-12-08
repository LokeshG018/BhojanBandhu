-- =============================================
-- V6 - Orders & Payment Tracking Schema
-- =============================================

CREATE TABLE orders (
    id UUID PRIMARY KEY,
    order_number VARCHAR(30) NOT NULL UNIQUE,

    customer_id UUID NOT NULL,
    provider_id UUID NOT NULL,
    meal_id UUID NOT NULL,

    meal_name_snapshot VARCHAR(150) NOT NULL,
    unit_price_snapshot NUMERIC(10, 2) NOT NULL,
    quantity INTEGER NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL,

    order_date DATE NOT NULL,
    meal_session VARCHAR(20) NOT NULL,
    delivery_address VARCHAR(400) NOT NULL,
    special_instructions VARCHAR(500),

    order_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    payment_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    payment_method VARCHAR(30) NOT NULL,
    payment_reference VARCHAR(100),

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id)
        REFERENCES users(id),

    CONSTRAINT fk_orders_provider
        FOREIGN KEY (provider_id)
        REFERENCES providers(id),

    CONSTRAINT fk_orders_meal
        FOREIGN KEY (meal_id)
        REFERENCES meals(id),

    CONSTRAINT chk_orders_quantity
        CHECK (quantity >= 1 AND quantity <= 20),

    CONSTRAINT chk_orders_session
        CHECK (meal_session IN ('LUNCH', 'DINNER')),

    CONSTRAINT chk_orders_status
        CHECK (order_status IN ('PENDING', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED')),

    CONSTRAINT chk_orders_payment_status
        CHECK (payment_status IN ('PENDING', 'PAID', 'FAILED', 'REFUNDED')),

    CONSTRAINT chk_orders_payment_method
        CHECK (payment_method IN ('UPI', 'CARD', 'NET_BANKING', 'CASH_ON_DELIVERY'))
);

CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_provider_id ON orders(provider_id);
CREATE INDEX idx_orders_date_status ON orders(order_date, order_status);
