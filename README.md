# Gujarat Tourism Full-Stack Web Application

A production-quality, enterprise-grade tourism and travel booking platform dedicated to the heritage, culture, wildlife, and natural wonders of Gujarat, India. Built with Angular 21, Node.js/Express REST APIs, and MongoDB with Mongoose ODM.

---

## 🏛️ Key Highlights & Features

- **Public Tourism Experience**:
  - **Dynamic Home**: Hero search widget, stats ticker, featured destinations, popular packages, theme categories, cuisine preview, and interactive testimonials.
  - **About Gujarat**: Historical background from the Indus Valley Civilization to modern Gujarat, cultural pillars, and marquee festivals (Navratri, Rann Utsav, International Kite Festival).
  - **Destinations Portal**: 12 authentic destinations with category filtering (UNESCO Heritage, Wildlife & Sanctuaries, Religious & Pilgrimage, Coastal & Beaches, Cultural & Architectural), search, region filters, sort, and pagination.
  - **Destination Detail**: Multi-photo gallery with active preview, historical depth, key highlights, local transit guide, and quick facts sidebar.
  - **Tour Packages**: 5 comprehensive packages with multi-day itineraries, inclusions/exclusions, cancellation policy, and 3-tier dynamic accommodation pricing (**Budget**, **3-Star**, **4-Star**).
  - **Interactive Trip Planner**: Custom month, duration, and thematic preference wizard connecting visitors to matching tour packages.
  - **Gujarati Cuisine Showcase**: Exploration of Kathiyawadi, Surati, Kutchi, and Amdavadi culinary traditions, Thali philosophy, and farsan specialties.
  - **Contact & Enquiry System**: Validated reactive forms with real-time feedback and MongoDB persistence.

- **User Authentication & Customer Dashboard**:
  - Native RFC-7519 HMAC-SHA256 JWT tokens & NIST-compliant PBKDF2 password hashing.
  - Role-based authorization (`customer` vs `admin`).
  - Customer Profile with view/edit personal details and address.
  - **My Bookings Dashboard**: Real-time status badges, printable travel vouchers, passenger manifest, and interactive booking cancellation modal with **guaranteed 20% deduction calculation**.

- **Administrative Management Suite**:
  - Protected admin routes with `adminGuard` and backend role verification.
  - **Live KPI Dashboard**: Total bookings, gross revenue, active packages, registered users, and recent bookings table.
  - **Package Management**: Real CRUD operations, availability toggling, price editing, and category classification.
  - **Booking Operations**: Admin status updater (`pending`, `confirmed`, `cancelled`, `completed`), payment status adjustments, and full customer details inspection.
  - **Customer Directory**: Registered travellers list with search, contact information, and role indicators.
  - **Enquiry Center**: Real-time message inbox with status marking (`new`, `in-progress`, `resolved`) and response tracking.

---

## 🏗️ Technology Architecture

```
f:\Tour
├── backend/
│   ├── scripts/
│   │   └── seed.js               # Comprehensive authentic database seeder
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js             # Resilient connection: Local MongoDB or In-Memory Binary
│   │   ├── controllers/          # Business logic (auth, dest, package, booking, admin, enquiry, payment)
│   │   ├── middleware/           # auth, role, validation, errorHandler
│   │   ├── models/               # User, Destination, Package, Booking, Review, Enquiry
│   │   ├── routes/               # Modular Express routers mounted under /api/v1/
│   │   ├── utils/                # Zero-dependency cryptoUtil (JWT/PBKDF2) & envLoader
│   │   ├── app.js                # Centralized Express application with CORS & logging
│   │   └── server.js             # HTTP server listener
│   └── tests/
│       └── api.test.js           # 6-suite automated integration test runner
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   │   ├── guards/       # auth.guard.ts, admin.guard.ts
│   │   │   │   ├── interceptors/ # auth.interceptor.ts (Bearer token injection)
│   │   │   │   ├── models/       # TypeScript interfaces for API models
│   │   │   │   └── services/     # Angular Injectable HttpClient API services
│   │   │   ├── features/         # Standalone feature components
│   │   │   │   ├── admin/        # Dashboard, Packages, Bookings, Customers, Enquiries
│   │   │   │   ├── auth/         # Login, Register, Forgot Password
│   │   │   │   ├── booking/      # Booking Create, Booking Confirmation
│   │   │   │   ├── destinations/ # Destinations List, Destination Detail
│   │   │   │   ├── packages/     # Packages List, Package Detail
│   │   │   │   ├── profile/      # User Profile, My Bookings
│   │   │   │   ├── about.component.ts
│   │   │   │   ├── contact.component.ts
│   │   │   │   ├── cuisine.component.ts
│   │   │   │   ├── home.component.ts
│   │   │   │   └── plan-trip.component.ts
│   │   │   ├── shared/components/# Navbar, Footer, Toast Notification
│   │   │   └── app.routes.ts     # Declarative lazy-loaded route tree
│   │   ├── environments/         # API base URLs (http://localhost:5000/api/v1)
│   │   └── styles.css            # Luxury editorial design system (Midnight Navy, Gold, Sandstone)
│   ├── angular.json
│   └── tsconfig.json
└── package.json                  # Root runner scripts
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (v26 LTS recommended)
- **npm**: v9.0.0 or higher
- **MongoDB**: (Optional) MongoDB Community Server on port 27017, OR use the built-in embedded MongoDB engine which launches automatically without any external database installed.

### 2. Database Seeding
To populate MongoDB with authentic destinations, tour packages, admin credentials, demo travellers, bookings, and customer enquiries:
```bash
npm run seed
```

### 3. Running the Backend Server
```bash
npm run start:backend
```
The server will start at `http://localhost:5000`. Test the health status at `http://localhost:5000/api/v1/health`.

### 4. Running the Frontend Application
In a separate terminal:
```bash
npm run start:frontend
```
Open `http://localhost:4200` in your browser.

---

## 🔐 Demo Credentials

The database seeder provisions two ready-to-use accounts:

| Role | Email | Password | Access Capabilities |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@gujarattourism.gov.in` | `Admin@Gujarat2025!` | Full dashboard metrics, CRUD packages, manage bookings, review enquiries |
| **Verified Customer** | `priya.patel@example.com` | `Travel@Gujarat2025!` | Personal profile, booking history, voucher downloads, cancellation access |

> **Convenience Feature**: The Login page features 1-click **Quick Fill** buttons for both Admin and Customer roles to allow instant testing without typing.

---

## 🧪 Automated Testing & Verification

Run the full end-to-end integration test suite:
```bash
npm run test:backend
```
This tests:
1. Health check endpoint status and database connectivity.
2. Destinations query, category filtering, search, and detail endpoints.
3. Package listings and 3-tier dynamic accommodation pricing validation.
4. User registration, profile retrieval, booking creation, ownership isolation, and 20% cancellation deduction check.
5. Administrative authorization, dashboard metrics calculation, bookings, and customer management.
6. Public contact enquiry submission and admin retrieval.

To build the Angular frontend production bundle:
```bash
npm run build:frontend
```
Output bundle is generated into `frontend/dist/frontend` with zero errors.

---

## 💳 Payment Gateway Integration Notice

- **Payment Architecture**: Abstraction layer implemented in `backend/src/controllers/paymentController.js` and `frontend/src/app/core/services/booking.service.ts`.
- **Status**: Live external payment keys (e.g. Razorpay `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET`) require registered merchant credentials. In the absence of live production keys, the application supports instant confirmed test bookings with mock transaction reference tracking.
- **To Enable Live Razorpay Payments**:
  1. Add your keys to `backend/.env`:
     ```env
     RAZORPAY_KEY_ID=rzp_live_your_actual_key
     RAZORPAY_KEY_SECRET=your_actual_secret
     ```
  2. The backend controller will automatically verify live Razorpay HMAC signatures.

---

## 📜 Booking Cancellation Policy

Per Gujarat Tourism guidelines:
- **Deduction Policy**: Cancellations incur a standard **20% administrative deduction** on the total booking amount.
- **Refund Policy**: The remaining **80%** is refunded to the original payment method within 5–7 business days.
- **Enforcement**: Calculation is enforced mathematically both server-side (`Booking.js` model & `bookingController.js`) and displayed transparently on the customer's cancellation confirmation dialog.
