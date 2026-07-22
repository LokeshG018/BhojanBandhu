# BhojanBandhu Security Requirements

# Purpose

This document defines the security architecture of the BhojanBandhu backend.

The objective is to ensure that every request is authenticated, authorized, and validated before accessing business resources.

The platform follows Stateless JWT Authentication using Spring Security.

---

# Security Goals

- Secure Authentication
- Role-Based Authorization (RBAC)
- Stateless Session Management
- JWT Access Token
- Refresh Token Support
- Password Encryption
- Secure REST APIs
- Protection against common web attacks

---

# Authentication Flow

Client

↓

Login Request

↓

Authentication Manager

↓

User Verification

↓

JWT Token Generation

↓

Return Access Token + Refresh Token

↓

Frontend stores JWT securely

↓

JWT included in every protected request

↓

Spring Security validates token

↓

Access granted

---

# User Roles

The platform supports three primary roles.

CUSTOMER

Permissions

- View Vendors
- Browse Menu
- Purchase Subscription
- Place Orders
- Make Payments
- Write Reviews

---

VENDOR

Permissions

- Manage Business Profile
- Manage Menu
- Manage Subscription Plans
- View Orders
- Manage Customers
- View Earnings

---

ADMIN

Permissions

- Full System Access
- Manage Users
- Verify Vendors
- Monitor Orders
- Monitor Payments
- Generate Reports
- Configure Platform

---

# Password Policy

Passwords must:

- Be encrypted using BCrypt
- Never be stored as plain text
- Never be returned in API responses

Minimum Requirements

- Minimum 8 characters
- Uppercase
- Lowercase
- Number
- Special Character

---

# JWT

Access Token

Purpose

Authenticate API requests

Expiration

15 Minutes

---

Refresh Token

Purpose

Generate new Access Token

Expiration

7 Days

Stored in Database

Yes

---

# Protected APIs

Require JWT

/api/v1/customers/**

/api/v1/vendors/**

/api/v1/orders/**

/api/v1/payments/**

/api/v1/subscriptions/**

/api/v1/admin/**

---

# Public APIs

No Authentication Required

/api/v1/auth/register

/api/v1/auth/login

/api/v1/vendors

/api/v1/menus

/api/v1/categories

---

# Authorization

Spring Security checks

↓

JWT Valid

↓

User Exists

↓

Role Exists

↓

Permission Granted

↓

Access Resource

---

# CORS

Allowed Origins

Development

http://localhost:5173

Production

Configured through application.yml

Allowed Methods

GET

POST

PUT

PATCH

DELETE

OPTIONS

---

# CSRF

Disabled

Reason

Stateless REST APIs using JWT

---

# Session Management

Policy

STATELESS

Spring Security must never create server-side sessions.

---

# Validation

Every request must be validated before reaching business logic.

Examples

Email

Password

Phone Number

Amount

Order Quantity

Review Rating

---

# Exception Handling

Authentication Errors

401 Unauthorized

Authorization Errors

403 Forbidden

Validation Errors

400 Bad Request

Resource Not Found

404 Not Found

Unexpected Errors

500 Internal Server Error

---

# Audit Logging

The system should record:

- Login
- Logout
- Password Change
- Payment
- Vendor Approval
- Subscription Purchase
- Failed Login Attempts

---

# Security Headers

Enable

X-Content-Type-Options

X-Frame-Options

Content-Security-Policy

Strict-Transport-Security

Referrer-Policy

---

# File Upload Security

Only allow

JPG

PNG

JPEG

PDF

Maximum Size

5 MB

Validate

Content Type

File Size

Filename

---

# Future Security Features

- Two-Factor Authentication (2FA)
- OAuth2 Login
- Google Login
- OTP Verification
- Email Verification
- Device Management
- Login History
- Rate Limiting
- IP Blocking