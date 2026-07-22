# BhojanBandhu API Requirements

# Purpose

This document defines every REST API required by the BhojanBandhu platform.

The frontend must communicate ONLY through these APIs.

Every API follows REST standards.

Base URL

/api/v1

---

# API Design Principles

- RESTful Architecture
- JSON Request/Response
- JWT Authentication
- Versioned APIs
- Pagination Support
- Validation
- Standard Error Response
- Consistent Naming Convention

---

# Standard Response Format

Success

{
    "success": true,
    "message": "Operation Successful",
    "data": {},
    "timestamp": "2026-07-14T10:30:20"
}

Error

{
    "success": false,
    "message": "Validation Failed",
    "errors": [],
    "timestamp": "2026-07-14T10:30:20"
}

---

# Authentication APIs

POST    /api/v1/auth/register

Purpose

Create new account

Role

Public

Frontend

Register Page

---

POST    /api/v1/auth/login

Purpose

Login

Role

Public

Frontend

Login Page

---

POST    /api/v1/auth/logout

Purpose

Logout

Role

Authenticated User

Frontend

Navbar

---

POST    /api/v1/auth/refresh-token

Purpose

Generate New Access Token

Role

Authenticated User

---

GET /api/v1/auth/profile

Purpose

Current User

Role

Authenticated User

---

# Customer APIs

GET /api/v1/customers/profile

PUT /api/v1/customers/profile

GET /api/v1/customers/dashboard

GET /api/v1/customers/orders

GET /api/v1/customers/subscriptions

GET /api/v1/customers/favorites

POST /api/v1/customers/address

PUT /api/v1/customers/address/{id}

DELETE /api/v1/customers/address/{id}

---

# Vendor APIs

GET /api/v1/vendors

GET /api/v1/vendors/{id}

POST /api/v1/vendors

PUT /api/v1/vendors

DELETE /api/v1/vendors/{id}

GET /api/v1/vendors/dashboard

GET /api/v1/vendors/customers

GET /api/v1/vendors/orders

GET /api/v1/vendors/earnings

---

# Menu APIs

GET /api/v1/menus

GET /api/v1/menus/{id}

POST /api/v1/menus

PUT /api/v1/menus/{id}

DELETE /api/v1/menus/{id}

GET /api/v1/categories

---

# Subscription APIs

GET /api/v1/subscriptions

POST /api/v1/subscriptions

PUT /api/v1/subscriptions/{id}

DELETE /api/v1/subscriptions/{id}

POST /api/v1/subscriptions/pause

POST /api/v1/subscriptions/resume

---

# Order APIs

POST /api/v1/orders

GET /api/v1/orders

GET /api/v1/orders/{id}

PUT /api/v1/orders/{id}

DELETE /api/v1/orders/{id}

GET /api/v1/orders/history

---

# Payment APIs

POST /api/v1/payments

GET /api/v1/payments

GET /api/v1/payments/history

GET /api/v1/payments/invoice/{id}

---

# Notification APIs

GET /api/v1/notifications

PUT /api/v1/notifications/read/{id}

DELETE /api/v1/notifications/{id}

---

# Review APIs

POST /api/v1/reviews

GET /api/v1/reviews/{vendorId}

PUT /api/v1/reviews/{id}

DELETE /api/v1/reviews/{id}

---

# Admin APIs

GET /api/v1/admin/dashboard

GET /api/v1/admin/users

GET /api/v1/admin/vendors

PUT /api/v1/admin/vendors/approve/{id}

GET /api/v1/admin/orders

GET /api/v1/admin/payments

GET /api/v1/admin/reports

---

# HTTP Status Codes

200 OK

201 Created

204 No Content

400 Bad Request

401 Unauthorized

403 Forbidden

404 Not Found

409 Conflict

500 Internal Server Error

---

# API Versioning

Current Version

v1

Future Versions

v2

v3

The version must always be present in the URL.

Example

/api/v1/customers

---

# Security

Public APIs

- Register
- Login
- Vendor Listing
- Menu Listing

Protected APIs

Everything else requires JWT authentication.

---

# Pagination

Every list API supports

?page=0

&size=10

&sort=id

&direction=asc

Example

/api/v1/vendors?page=0&size=10

---

# Future APIs

Wallet

Coupons

Analytics

Delivery

AI Recommendation

These APIs are intentionally excluded from MVP.
