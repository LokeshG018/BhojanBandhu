# BhojanBandhu MVP Requirements

## Project Overview

BhojanBandhu is a B2B2C food subscription and marketplace platform that connects Customers, Vendors, and Administrators through a single enterprise backend.

The backend serves as the central business engine for:

- Customer Portal
- Vendor Portal
- Admin Portal
- Future Mobile Applications
- Future AI Services

---

# Primary Business Goal

Provide a digital platform where customers can:

- Discover food providers
- Subscribe to meal plans
- Order meals
- Manage subscriptions
- Make online payments
- Review vendors

while allowing vendors to manage their complete business from one dashboard.

---

# Primary Actors

## Customer

Responsibilities

- Register/Login
- Browse Vendors
- Browse Menus
- Purchase Subscription
- Place One-Time Orders
- Pause Subscription
- Track Orders
- Make Payments
- Write Reviews
- Receive Notifications

---

## Vendor

Responsibilities

- Register/Login
- Complete Vendor Profile
- Upload Food Menu
- Manage Subscription Plans
- Accept Orders
- Manage Customers
- View Earnings
- Receive Notifications

---

## Admin

Responsibilities

- Manage Users
- Verify Vendors
- Monitor Orders
- Manage Categories
- Generate Reports
- Platform Configuration

---

# Core Modules

## Authentication

Status

Mandatory

Features

- Register
- Login
- Logout
- Refresh Token

---

## User Management

Status

Mandatory

Features

- Customer Profile
- Vendor Profile
- Admin Profile
- Role Management

---

## Vendor Management

Status

Mandatory

Features

- Vendor Details
- Vendor Gallery
- Vendor Verification
- Operating Hours

---

## Menu Management

Status

Mandatory

Features

- Categories
- Meals
- Daily Menu
- Meal Images
- Availability

---

## Subscription

Status

Mandatory

Features

- Plans
- Pause Meal
- Resume Meal
- Monthly Billing

---

## Orders

Status

Mandatory

Features

- Cart
- Checkout
- Order History
- Order Status

---

## Payments

Status

Mandatory

Features

- Online Payments
- Invoice
- Payment History

---

## Notifications

Status

Mandatory

Features

- Order Updates
- Subscription Updates
- Payment Updates

---

## Reviews

Status

Mandatory

Features

- Ratings
- Comments

---

# Future Modules (Not in MVP)

- AI Recommendation
- Loyalty Points
- Coupons
- Wallet
- Delivery Partner
- Multi-City
- Analytics Dashboard
- Chat Support

---

# Backend Principles

- REST API First
- DTO Based Communication
- Stateless Authentication
- Layered Architecture
- Modular Design
- PostgreSQL
- Spring Security
- Java 21
- Spring Boot 3

---

# Success Criteria

The MVP is considered complete when:

- Customer Portal is fully functional.
- Vendor Portal is fully functional.
- Admin Portal is fully functional.
- React Frontend communicates only through REST APIs.
- Authentication is secure.
- PostgreSQL stores all business data.
