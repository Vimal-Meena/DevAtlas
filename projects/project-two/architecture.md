# BookMyShow Clone — Architecture & Project Plan

## 1. Project Overview

**Name idea:** ShowTime / QuickSeat / CineBook (pick anything)
**Goal:** A movie & event ticket booking platform demonstrating full-stack skills — auth, complex relational data, concurrency-safe seat booking, payments simulation, and admin management.

**Why this project is a strong portfolio piece:** it forces you to solve a genuinely hard problem — preventing two users from booking the same seat at the same time — which is more impressive to interviewers than a typical CRUD app.

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Axios, TailwindCSS |
| Backend | Spring Boot 3 (Java 17+), Spring Web, Spring Security, Spring Data JPA |
| Database | MySQL 8 |
| Auth | JWT (access + refresh token) |
| Caching / Locking | Redis (for seat-lock during checkout) — optional but impressive |
| Payments | Razorpay/Stripe **test mode** (don't build a real payment gateway) |
| File storage | Local/S3-compatible (MinIO) for movie posters |
| Deployment | Frontend → Vercel/Netlify; Backend → Render/Railway; DB → PlanetScale/Aiven free tier |
| Docs | Swagger/OpenAPI (springdoc-openapi) |
| Testing | JUnit5 + Mockito (backend), React Testing Library (frontend) |

**Suggested additions beyond your list:**
- **Redis** — critical for solving the seat-locking problem cleanly (hold a seat for 5–10 min during checkout).
- **Docker + docker-compose** — spin up MySQL + Redis + backend + frontend with one command. Big plus on a resume.
- **Flyway or Liquibase** — versioned DB migrations instead of letting Hibernate auto-generate schema. Shows production maturity.
- **springdoc-openapi** — auto-generates Swagger UI from your controllers, free API docs.

---

## 3. Core Features (MVP)

1. **Auth** — signup/login (JWT), roles: `USER`, `ADMIN`, `THEATER_OWNER` (optional 3rd role for extra depth)
2. **Browse** — list movies/events, filter by city, genre, language, date
3. **Movie/Event detail page** — showtimes grouped by theater/venue
4. **Seat layout & selection** — visual seat map, real-time availability
5. **Booking flow** — select seats → hold seats temporarily → payment → confirm → generate ticket
6. **Booking history** — user's past/upcoming bookings, cancel/refund (simulated)
7. **Admin panel** — CRUD for movies, theaters, shows, screens, seat layouts; view booking analytics

## 4. Stretch Features (add after MVP works)

- Email/SMS ticket confirmation (use a free service like Resend or Twilio sandbox)
- QR code ticket for entry
- Ratings & reviews
- Coupon/discount codes
- Search with Elasticsearch (major resume booster, optional)
- Waitlist when show is full

---

## 5. Database Schema (core tables)

```
users (id, name, email, password_hash, role, created_at)

cities (id, name)

venues (id, name, city_id, address)          -- theaters/stadiums

movies (id, title, description, duration_min, language, genre, release_date, poster_url)

screens (id, venue_id, name, total_seats)

seats (id, screen_id, seat_row, seat_number, seat_type[REGULAR/PREMIUM/RECLINER])

shows (id, movie_id, screen_id, start_time, end_time, base_price)

show_seat_price (id, show_id, seat_type, price)   -- price varies by seat type

bookings (id, user_id, show_id, status[PENDING/CONFIRMED/CANCELLED], total_amount, created_at)

booking_seats (id, booking_id, seat_id)

payments (id, booking_id, provider_txn_id, status, amount, paid_at)

seat_locks (id, show_id, seat_id, locked_by_user_id, expires_at)   -- or store this in Redis instead of MySQL
```

**Key relational challenge to design carefully:** a `seat` is tied to a `screen`, not to a `show` — but availability is per `show`. So "is this seat available" = check `booking_seats` joined through `bookings` for that specific `show_id`, status `CONFIRMED` or `PENDING` (not expired).

---

## 6. The Hard Part: Concurrent Seat Booking

This is the feature that makes the project stand out. Two users click the same seat at the same time — only one should win.

**Approach (recommended):**
1. User selects seats → backend tries to acquire a **short-lived lock** per seat in Redis (`SETNX show:{id}:seat:{id} userId EX 600`).
2. If lock acquired → seat shown as "held" to that user for 10 minutes, shown as "locked" to everyone else.
3. User completes payment within the window → lock converted to a `CONFIRMED` booking row (DB transaction).
4. If window expires or user abandons → Redis key auto-expires, seat becomes available again.

**Without Redis**, you can do it with **DB-level pessimistic locking** (`SELECT ... FOR UPDATE`) inside a `@Transactional` method — works, but explaining the Redis version in an interview is more impressive.

---

## 7. High-Level Architecture

```
┌─────────────┐        REST/JSON        ┌──────────────────┐
│   React SPA  │ ──────────────────────▶ │   Spring Boot    │
│ (Vite,Tailwind)                        │   REST API       │
└─────────────┘ ◀────────────────────── │ (Controller→Service│
                                          │  →Repository)     │
                                          └──────┬───────────┘
                                                 │
                         ┌───────────────────────┼───────────────────┐
                         ▼                       ▼                   ▼
                  ┌─────────────┐        ┌──────────────┐   ┌───────────────┐
                  │   MySQL      │        │    Redis      │   │ Payment API    │
                  │ (persistent) │        │ (seat locks,  │   │ (Razorpay test)│
                  │              │        │  caching)     │   │                │
                  └─────────────┘        └──────────────┘   └───────────────┘
```

Backend internal layering (standard Spring Boot):
```
controller/   → REST endpoints, request/response DTOs
service/      → business logic (booking flow, locking, pricing)
repository/   → Spring Data JPA interfaces
entity/       → JPA entities
dto/          → request/response objects (never expose entities directly)
security/     → JWT filter, config
exception/    → global exception handler (@ControllerAdvice)
config/       → Redis config, CORS, Swagger, etc.
```

---

## 8. Key API Endpoints (sample)

```
POST   /api/auth/signup
POST   /api/auth/login
GET    /api/movies?city=&genre=&date=
GET    /api/movies/{id}/shows?city=&date=
GET    /api/shows/{id}/seats            -- returns seat map with status
POST   /api/bookings/hold               -- locks selected seats
POST   /api/bookings/{id}/confirm       -- after payment success
GET    /api/bookings/my
DELETE /api/bookings/{id}               -- cancel

-- Admin
POST   /api/admin/movies
POST   /api/admin/venues
POST   /api/admin/shows
GET    /api/admin/bookings/report
```

---

## 9. Suggested Build Order (roadmap)

**Phase 1 — Foundation (week 1)**
- Set up Spring Boot project, MySQL connection, Flyway migrations
- Set up React + Vite + Tailwind, routing skeleton
- Auth: signup/login with JWT, protected routes

**Phase 2 — Core browsing (week 2)**
- Movie/venue/show CRUD (admin)
- Public browse & detail pages
- City/date filtering

**Phase 3 — Booking flow (week 3–4, the hard part)**
- Seat map UI (render rows/columns dynamically)
- Redis seat-locking service
- Booking creation + transaction handling
- Mock payment integration (Razorpay test mode)

**Phase 4 — Polish (week 5)**
- Booking history, cancellation
- Admin analytics dashboard
- Swagger docs, error handling, validation
- Docker Compose for one-command local setup
- Deploy (frontend + backend + DB)

**Phase 5 — Stretch (optional)**
- QR tickets, email confirmation, reviews, coupons

---

## 10. What Will Impress Reviewers Most

1. **Concurrency-safe seat locking** — most clones skip this; doing it right is the differentiator.
2. **Clean DB schema** with proper normalization (seat ≠ show-seat availability).
3. **JWT auth done properly** (refresh tokens, role-based access, not just a login form).
4. **Docker Compose** so anyone can `git clone && docker-compose up` and see it running.
5. **Swagger/OpenAPI docs** — shows API design discipline.
6. A **README with an architecture diagram** and a note on the concurrency problem and how you solved it — this is what gets talked about in interviews.

---

## Next Steps

Once you're ready to start building, I can help with:
- Setting up the Spring Boot project structure and initial entities
- Writing the seat-locking service (Redis or DB-lock version)
- Building the React seat-map component
- Docker Compose file for the whole stack