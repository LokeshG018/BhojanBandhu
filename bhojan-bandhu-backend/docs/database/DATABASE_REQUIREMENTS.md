# BhojanBandhu Database Requirements

# Purpose

This document defines all business data required by the BhojanBandhu platform before designing PostgreSQL tables.

The objective is to understand WHAT data the business needs before deciding HOW it will be stored.

---

# Database Design Principles

- Normalize data where appropriate.
- Avoid duplicate information.
- Use foreign keys to maintain integrity.
- Keep tables focused on one responsibility.
- Never store calculated values unless necessary.
- Every table should belong to exactly one business module.

---

# Core Business Domains

The platform consists of the following business domains:

1. Authentication
2. User Management
3. Vendor Management
4. Customer Management
5. Menu Management
6. Subscription Management
7. Order Management
8. Payment Management
9. Notification Management
10. Review Management

---

# Authentication Domain

Purpose

Identify and authenticate users.

Required Data

- Email
- Password
- Account Status
- Last Login
- Refresh Token
- Email Verification

Primary Owner

Authentication Module

---

# User Domain

Purpose

Store common information for every user.

Required Data

- Full Name
- Mobile Number
- Email
- Profile Photo
- Gender
- Date of Birth
- Address
- Role
- Status
- Created Date

Owner

User Module

---

# Vendor Domain

Purpose

Store business information about food providers.

Required Data

- Business Name
- Owner Name
- GST Number
- FSSAI Number
- Description
- Logo
- Gallery Images
- Business Address
- Working Hours
- Delivery Radius
- Verification Status

Owner

Vendor Module

---

# Customer Domain

Purpose

Store customer profile information.

Required Data

- Customer Profile
- Saved Addresses
- Favorite Vendors
- Subscription Status

Owner

Customer Module

---

# Menu Domain

Purpose

Manage meals offered by vendors.

Required Data

- Meal Name
- Description
- Category
- Price
- Meal Type
- Availability
- Images
- Nutrition Information

Owner

Menu Module

---

# Subscription Domain

Purpose

Manage recurring meal plans.

Required Data

- Plan Name
- Duration
- Price
- Start Date
- End Date
- Pause Dates
- Active Status

Owner

Subscription Module

---

# Order Domain

Purpose

Manage one-time meal orders.

Required Data

- Order Number
- Customer
- Vendor
- Ordered Meals
- Quantity
- Total Price
- Order Status
- Delivery Date
- Payment Status

Owner

Order Module

---

# Payment Domain

Purpose

Store payment information.

Required Data

- Transaction ID
- Order
- Amount
- Payment Method
- Payment Gateway
- Status
- Invoice Number

Owner

Payment Module

---

# Notification Domain

Purpose

Store system notifications.

Required Data

- Recipient
- Message
- Notification Type
- Read Status
- Created Time

Owner

Notification Module

---

# Review Domain

Purpose

Store customer feedback.

Required Data

- Customer
- Vendor
- Order
- Rating
- Review
- Review Date

Owner

Review Module

---

# Relationships

Authentication
        │
        ▼
User
        │
 ┌──────┴──────┐
 ▼             ▼
Customer    Vendor
     │         │
     └────┬────┘
          ▼
         Menu
          │
          ▼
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

---

# Estimated Tables (MVP)

Authentication

- users
- roles
- refresh_tokens

Customer

- customers
- customer_addresses

Vendor

- vendors
- vendor_gallery

Menu

- meal_categories
- meals
- meal_images

Subscription

- subscription_plans
- subscriptions
- paused_meals

Orders

- orders
- order_items

Payment

- payments
- invoices

Notification

- notifications

Review

- reviews

Common

- audit_logs

Expected Total

Approximately 18–22 tables.

---

# Future Tables

- coupons
- wallets
- wallet_transactions
- loyalty_points
- delivery_agents
- AI_recommendations
- analytics
- support_tickets

These tables are intentionally excluded from the MVP.
