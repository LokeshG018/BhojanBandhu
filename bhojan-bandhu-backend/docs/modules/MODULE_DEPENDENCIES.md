# BhojanBandhu Module Dependencies

## Purpose

This document defines the dependency relationship between all backend modules.

Modules should always be developed according to this dependency order.

A module should never depend on another module that has not yet been implemented.

---

# Module Development Order

Foundation

↓

Authentication

↓

User Management

↓

Vendor Management

↓

Customer Management

↓

Menu Management

↓

Subscription Management

↓

Order Management

↓

Payment Management

↓

Notification Management

↓

Review Management

↓

Admin Management

↓

Analytics

---

# Dependency Graph

Authentication
        │
        ▼
User
        │
        ├──────────────┐
        ▼              ▼
Customer         Vendor
        │              │
        │              ▼
        │          Menu
        │              │
        └──────┐       │
               ▼       ▼
          Subscription
               │
               ▼
            Orders
               │
               ▼
            Payments
               │
               ▼
         Notifications
               │
               ▼
            Reviews

Admin
│
├── Manage Users
├── Manage Vendors
├── Manage Orders
├── Manage Payments
├── View Reports

---

# Foundation Layer

These modules have no business dependency.

- Shared
- Config
- Security
- Exception
- Infrastructure
- Integration

These are developed first.

---

# Authentication

Depends On

None

Provides

- Registration
- Login
- JWT
- Refresh Token
- Logout

Required By

- Customer
- Vendor
- Admin

---

# User

Depends On

Authentication

Provides

- User Profile
- Roles
- Address

Required By

- Customer
- Vendor
- Admin

---

# Customer

Depends On

Authentication

User

Provides

- Customer Profile
- Dashboard
- Orders
- Subscription

---

# Vendor

Depends On

Authentication

User

Provides

- Vendor Profile
- Business Details
- Menu
- Earnings

---

# Menu

Depends On

Vendor

Provides

- Categories
- Meals
- Daily Menu

---

# Subscription

Depends On

Customer

Vendor

Menu

Provides

- Monthly Plans
- Pause Meal
- Resume Meal

---

# Orders

Depends On

Customer

Vendor

Menu

Provides

- Cart
- Checkout
- Order History

---

# Payment

Depends On

Orders

Provides

- Payment Processing
- Invoice
- History

---

# Notification

Depends On

Orders

Subscription

Payment

Provides

- Push Notification
- Email
- SMS

---

# Review

Depends On

Customer

Vendor

Orders

Provides

- Rating
- Comments

---

# Admin

Depends On

All Modules

Provides

- Monitoring
- Management
- Reports

---

# Future Modules

Analytics

Wallet

Coupons

Loyalty

Delivery Partner

AI Recommendation

These modules are intentionally excluded from the MVP and will be implemented after the core platform is stable.