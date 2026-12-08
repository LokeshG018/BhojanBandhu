# BhojanBandhu (Smart Dabbawala)

A full-stack B2B2C homemade food & tiffin subscription marketplace built with **Java 21 + Spring Boot 3.5.4** and **React 19 + Vite + Tailwind CSS 4**.

---

## Key Features

- **Authentication & RBAC**: JWT access/refresh token authentication (`BCrypt`, `ROLE_CUSTOMER`, `ROLE_VENDOR`, `ROLE_ADMIN`), public `ROLE_ADMIN` registration blocked, CORS & validation error handling.
- **Providers & Kitchens**: Vendor kitchen onboarding, admin approval/rejection workflow, operating hours, and configurable lunch/dinner cutoff times (`Asia/Kolkata`).
- **Meals & Subscription Plans**: Vendor menu CRUD, availability toggles, dietary classification (`VEG`, `JAIN`, `VEGAN`, `NON_VEG`), and subscription plans with historical price snapshots.
- **Orders & Mock Payments**: Server-side `BigDecimal` pricing, order lifecycle (`PENDING → CONFIRMED → PREPARING → OUT_FOR_DELIVERY → DELIVERED` / `CANCELLED`), and a pluggable `PaymentGateway` (`MockPaymentGateway` for local demo).
- **Subscriptions & Pause/Resume**: Purchase plans, pause `LUNCH`/`DINNER`/`BOTH` with provider cutoff-time validation, resume with automatic end-date & remaining-days recalculation, and in-app notifications.
- **Admin Portal**: Platform KPIs, user enable/disable, kitchen approval queue, and order/subscription monitoring.

---

## Technology Stack

- **Backend**: Java 21, Spring Boot 3.5.4, Spring Security 6, Spring Data JPA, PostgreSQL, Flyway (`V1`–`V7`), Redis, JJWT 0.11.5, Lombok, Maven
- **Frontend**: React 19.2.7, Vite 8.1.1, Tailwind CSS 4.3.2, React Router 7.11.0, Axios 1.18.1, Recharts, React Hot Toast

---

## Architecture

```mermaid
flowchart LR
  FE[React + Vite Frontend :5173] -->|JWT / REST JSON| API[Spring Boot API :8080]
  API -->|JPA + Flyway| PG[(PostgreSQL :5432)]
  API -->|Session / Cache| RD[(Redis :6379)]
```

---

## Database Migrations (`bhojan-bandhu-backend/src/main/resources/db/migrations`)

- `V1__initial_schema.sql` — Initial placeholder
- `V2__authentication_schema.sql` — `roles`, `users`, `refresh_tokens`
- `V3__seed_roles.sql` — Idempotent role seeding (`ROLE_ADMIN`, `ROLE_VENDOR`, `ROLE_CUSTOMER`)
- `V4__provider_schema.sql` — `providers` (kitchens, approval status, cutoff times)
- `V5__meals_and_plans_schema.sql` — `meals`, `subscription_plans`
- `V6__orders_and_payments_schema.sql` — `orders` (snapshots, order/payment status)
- `V7__subscriptions_and_notifications_schema.sql` — `subscriptions`, `subscription_pauses`, `notifications`

---

## Environment Setup

Copy `.env.example` and configure your local environment variables (never commit real secrets):

```powershell
Copy-Item .env.example .env
```

---

## Running Locally (Windows PowerShell)

### 1. Backend
```powershell
cd d:\BhojanBandhu__\bhojan-bandhu-backend
mvn.cmd spring-boot:run
```
Backend URL: `http://localhost:8080` (Health: `http://localhost:8080/actuator/health`)

### 2. Backend Automated Tests (H2 Test Profile)
```powershell
cd d:\BhojanBandhu__\bhojan-bandhu-backend
mvn.cmd test
```

### 3. Frontend
```powershell
cd d:\BhojanBandhu__\dabbawala-frontend
npm.cmd ci
npm.cmd run dev
```
Frontend URL: `http://localhost:5173`

### 4. Docker Compose (PostgreSQL + Redis + Backend + Frontend)
```powershell
cd d:\BhojanBandhu__\bhojan-bandhu-backend
docker compose up --build
```
