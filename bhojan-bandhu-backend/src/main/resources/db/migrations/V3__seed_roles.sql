-- =============================================
-- V3 - Seed Default Application Roles
-- =============================================

INSERT INTO roles (name, description)
SELECT 'ROLE_ADMIN', 'Platform administrator with full system access'
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name = 'ROLE_ADMIN');

INSERT INTO roles (name, description)
SELECT 'ROLE_VENDOR', 'Tiffin kitchen or meal provider'
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name = 'ROLE_VENDOR');

INSERT INTO roles (name, description)
SELECT 'ROLE_CUSTOMER', 'Customer subscribing to or ordering meals'
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name = 'ROLE_CUSTOMER');
