# Baynix Backend — Project Overview

## Project Summary

This is the REST API backend for the **Baynix AI Business Communication Platform**. It handles lead capture from all website forms, powers the admin panel (blog, news, careers CRUD), and provides secure JWT-based authentication with role-based access control (RBAC).

**Frontend repo:** `D:/baynix` (Next.js, runs on port 3000)  
**Backend repo:** `D:/baynix-backend` (Node.js, runs on port 5000)

---

## Project Metadata

| Property | Value |
|----------|-------|
| **Project Name** | baynix-backend |
| **Version** | 1.0.0 |
| **Type** | Node.js REST API |
| **Runtime** | Node.js ≥ 18 |
| **Module System** | ES Modules (`"type": "module"`) |
| **Port** | 5000 |
| **Database** | MongoDB (via Mongoose) |

---

## Technology Stack

| Package | Purpose |
|---------|---------|
| **express** | HTTP server and routing |
| **mongoose** | MongoDB ODM |
| **jsonwebtoken** | Access & refresh token signing |
| **bcryptjs** | Password hashing (12 rounds) |
| **express-validator** | Request body validation |
| **helmet** | HTTP security headers |
| **cors** | Cross-origin resource sharing |
| **express-rate-limit** | Rate limiting (3-tier) |
| **morgan** | HTTP request logging |
| **dotenv** | Environment variable loading |
| **slugify** | URL slug generation for blog/news/careers |
| **nodemon** | Dev auto-restart |

---

## Project Structure

```
baynix-backend/
├── server.js                         # Entry point — connects DB, seeds admin, starts server
├── src/
│   ├── app.js                        # Express app setup (middleware, routes, error handler)
│   │
│   ├── config/
│   │   ├── env.js                    # Validated env vars (throws on missing required vars)
│   │   ├── db.js                     # MongoDB connection via Mongoose
│   │   └── seed.js                   # Seeds super_admin on first boot if none exists
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js        # Verifies JWT Bearer token, attaches req.user
│   │   ├── rbac.middleware.js        # Role checks: requireRole(), isAdmin, isEditor, isSuperAdmin
│   │   ├── validate.middleware.js    # Formats express-validator errors → 422 JSON response
│   │   ├── rateLimiter.js            # apiLimiter, authLimiter (10/15min), contactLimiter (5/hr)
│   │   └── errorHandler.js          # Global error handler — Mongoose, JWT, and generic errors
│   │
│   ├── utils/
│   │   ├── apiResponse.js            # Helpers: success(), created(), paginated(), error()
│   │   ├── asyncHandler.js           # Wraps async controllers to forward errors to Express
│   │   └── slugify.js                # toSlug() — lowercase, hyphenated URL-safe slugs
│   │
│   └── modules/                      # Feature modules (model + controller + routes per feature)
│       │
│       ├── auth/
│       │   ├── auth.service.js       # Token signing/verification logic
│       │   ├── auth.controller.js    # login, refreshToken, logout, getProfile
│       │   └── auth.routes.js        # POST /api/auth/login|refresh|logout, GET /api/auth/me
│       │
│       ├── users/
│       │   ├── user.model.js         # User schema (see User Model section below)
│       │   ├── user.controller.js    # CRUD + changePassword + getMe
│       │   └── user.routes.js        # GET|POST|PATCH|DELETE /api/users/*
│       │
│       ├── leads/
│       │   ├── lead.model.js         # Lead schema — captures all form fields + CRM fields
│       │   ├── lead.controller.js    # submitContactForm, getAllLeads, updateLead, stats
│       │   └── lead.routes.js        # POST /api/contact (public), /api/admin/leads (protected)
│       │
│       ├── blog/
│       │   ├── blog.model.js         # Blog schema with slug, status, SEO, author ref
│       │   ├── blog.controller.js    # Public list/single + admin full CRUD
│       │   └── blog.routes.js        # GET /api/blog (public), /api/admin/blog (protected)
│       │
│       ├── news/
│       │   ├── news.model.js         # News/media coverage schema with source, category
│       │   ├── news.controller.js    # Public list/single + admin full CRUD
│       │   └── news.routes.js        # GET /api/news (public), /api/admin/news (protected)
│       │
│       └── careers/
│           ├── career.model.js       # Job listing schema with workMode, type, requirements[]
│           ├── career.controller.js  # Public open listings + admin full CRUD
│           └── career.routes.js      # GET /api/careers (public), /api/admin/careers (protected)
│
├── .env.example                      # Template for required environment variables
├── .gitignore
└── package.json
```

---

## User Model

```js
{
  firstName:         String  // required
  lastName:          String  // required
  email:             String  // required, unique, lowercase
  password:          String  // bcrypt hashed, select: false (never returned in queries)
  phone:             String  // optional
  role:              enum ['super_admin', 'admin', 'editor']  // default: 'editor'
  isActive:          Boolean // default: true — soft deactivation
  lastLogin:         Date    // updated on every login
  refreshToken:      String  // select: false — stored for rotation validation
  passwordChangedAt: Date    // auto-set when password changes
  createdAt:         Date    // auto (timestamps)
  updatedAt:         Date    // auto (timestamps)
}
```

---

## RBAC — Role Hierarchy

```
super_admin  >  admin  >  editor
     3              2          1     (numeric levels used internally)
```

| Action | editor | admin | super_admin |
|--------|--------|-------|-------------|
| View leads | ✓ | ✓ | ✓ |
| Update lead status/notes | ✓ | ✓ | ✓ |
| Delete leads | — | ✓ | ✓ |
| Create/edit blog, news, careers | ✓ | ✓ | ✓ |
| Delete blog, news, careers | — | ✓ | ✓ |
| View users | — | ✓ | ✓ |
| Create/update/delete users | — | — | ✓ |

---

## API Routes Reference

### Public (no auth required)

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/contact` | Submit contact form → creates lead (rate: 5/hr) |
| `POST` | `/api/auth/login` | Login → returns access + refresh tokens (rate: 10/15min) |
| `POST` | `/api/auth/refresh` | Get new access token using refresh token |
| `GET` | `/api/blog` | List published blog posts (paginated) |
| `GET` | `/api/blog/:slug` | Single published blog post |
| `GET` | `/api/news` | List published news articles (paginated) |
| `GET` | `/api/news/:slug` | Single published news article |
| `GET` | `/api/careers` | List open job listings |
| `GET` | `/api/careers/:slug` | Single open job listing |
| `GET` | `/health` | Health check |

### Protected — Auth required (`Authorization: Bearer <token>`)

| Method | Route | Min Role | Description |
|--------|-------|----------|-------------|
| `POST` | `/api/auth/logout` | any | Revoke refresh token |
| `GET` | `/api/auth/me` | any | Current user profile |
| `GET` | `/api/users/me` | any | Current user profile |
| `PATCH` | `/api/users/me/password` | any | Change own password |
| `GET` | `/api/admin/leads` | editor | List leads (filter + paginate) |
| `GET` | `/api/admin/leads/stats` | editor | Lead count by status/source |
| `GET` | `/api/admin/leads/:id` | editor | Single lead |
| `PATCH` | `/api/admin/leads/:id` | editor | Update status, assignee, notes |
| `DELETE` | `/api/admin/leads/:id` | admin | Delete lead |
| `GET` | `/api/admin/blog` | editor | All blog posts (all statuses) |
| `GET` | `/api/admin/blog/:id` | editor | Single blog post by ID |
| `POST` | `/api/admin/blog` | editor | Create blog post |
| `PATCH` | `/api/admin/blog/:id` | editor | Update blog post |
| `DELETE` | `/api/admin/blog/:id` | admin | Delete blog post |
| `GET` | `/api/admin/news` | editor | All news articles |
| `GET` | `/api/admin/news/:id` | editor | Single news article by ID |
| `POST` | `/api/admin/news` | editor | Create news article |
| `PATCH` | `/api/admin/news/:id` | editor | Update news article |
| `DELETE` | `/api/admin/news/:id` | admin | Delete news article |
| `GET` | `/api/admin/careers` | editor | All job listings |
| `GET` | `/api/admin/careers/:id` | editor | Single job listing by ID |
| `POST` | `/api/admin/careers` | editor | Create job listing |
| `PATCH` | `/api/admin/careers/:id` | editor | Update job listing |
| `DELETE` | `/api/admin/careers/:id` | admin | Delete job listing |
| `GET` | `/api/users` | super_admin | List all users |
| `GET` | `/api/users/:id` | admin | Single user |
| `POST` | `/api/users` | super_admin | Create user |
| `PATCH` | `/api/users/:id` | super_admin | Update user |
| `DELETE` | `/api/users/:id` | super_admin | Delete user |

---

## Authentication Flow

```
Login → POST /api/auth/login
  └── Returns: { accessToken (7d), refreshToken (30d), user }

Every protected request:
  └── Header: Authorization: Bearer <accessToken>

Access token expired → POST /api/auth/refresh
  └── Body: { refreshToken }
  └── Returns: { accessToken, refreshToken }  (rotation: old token invalidated)

Logout → POST /api/auth/logout
  └── Clears refreshToken in DB
```

---

## Lead Model — Fields Captured

From all three frontend forms merged into one model:

| Field | Source Form(s) | Notes |
|-------|---------------|-------|
| `name` | CTA form, Modal form | Full name (single field) |
| `firstName` / `lastName` | Contact page form | Split name |
| `email` | All forms | Required |
| `phone` | All forms | Optional on contact page |
| `company` | Contact page form | Optional |
| `jobTitle` | Contact page form | Optional |
| `industry` | Contact page form | Enum (11 options) |
| `message` | All forms | Optional on modal |
| `source` | All forms | Auto-detected page name |
| `status` | CRM (admin) | new → contacted → qualified → converted → lost |
| `assignedTo` | CRM (admin) | Ref to User |
| `notes` | CRM (admin) | Internal notes |
| `ipAddress` | Auto | Captured from request |
| `userAgent` | Auto | Captured from request |

---

## Content Models Summary

### Blog / News
Both share the same field shape:
- `title`, `slug` (auto-generated), `excerpt`/`summary`, `content` (rich HTML/markdown)
- `coverImage`, `author` (User ref), `status` (draft/published/archived)
- `publishedAt` (auto-set when status → published), `tags[]`, `category`
- `seo` — `{ metaTitle, metaDescription, keywords[] }`

### Careers
- `title`, `slug`, `department`, `location`
- `workMode` — remote / on-site / hybrid
- `type` — full-time / part-time / contract / internship
- `experience`, `salaryRange`
- `description`, `requirements[]`, `responsibilities[]`, `perks[]`
- `status` — draft / open / closed
- `closingDate`, `postedBy` (User ref)
- `seo` — `{ metaTitle, metaDescription }`

---

## Security Measures

| Layer | Implementation |
|-------|---------------|
| Security headers | `helmet` |
| CORS | Locked to `CLIENT_URL` env var |
| Rate limiting | 3-tier: general (100/15min), auth (10/15min), contact form (5/hr) |
| JWT | Access token (7d) + refresh token (30d) with rotation |
| Passwords | bcrypt with 12 rounds, `select: false` on schema |
| RBAC | Middleware hierarchy: `super_admin > admin > editor` |
| Input validation | `express-validator` on all mutation routes |
| Error sanitization | Stack traces only shown in development |
| Proxy trust | `app.set('trust proxy', 1)` for correct IPs behind nginx |

---

## Environment Variables

Copy `.env.example` to `.env` and fill in all values.

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 5000) |
| `NODE_ENV` | No | development / production |
| `MONGO_URI` | **Yes** | MongoDB connection string |
| `JWT_SECRET` | **Yes** | Access token signing secret |
| `JWT_EXPIRES_IN` | No | Access token TTL (default: 7d) |
| `JWT_REFRESH_SECRET` | **Yes** | Refresh token signing secret |
| `JWT_REFRESH_EXPIRES_IN` | No | Refresh token TTL (default: 30d) |
| `CLIENT_URL` | No | Frontend URL for CORS (default: http://localhost:3000) |
| `RATE_LIMIT_WINDOW_MS` | No | Rate limit window in ms (default: 900000) |
| `RATE_LIMIT_MAX` | No | Max requests per window (default: 100) |
| `SEED_ADMIN_EMAIL` | No | Super admin email for first-boot seed |
| `SEED_ADMIN_PASSWORD` | No | Super admin password for first-boot seed |

---

## Scripts & Commands

```bash
npm run dev     # Start with nodemon (hot reload)
npm start       # Start production server
```

### First-time setup
```bash
cp .env.example .env    # Fill in MONGO_URI, JWT_SECRET, JWT_REFRESH_SECRET
npm install
npm run dev
# Super admin is auto-seeded on first boot using SEED_ADMIN_* env vars
# Change the default password immediately after first login
```

---

## Pagination — Standard Response Shape

All paginated list endpoints return:

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "total": 42,
    "page": 1,
    "limit": 20,
    "pages": 3
  }
}
```

Query params supported: `?page=1&limit=20`

---

## Deployment Notes

- Set `NODE_ENV=production` — disables stack traces in error responses, switches morgan to `combined` log format
- Set `CLIENT_URL` to the production frontend domain
- Use strong random strings for `JWT_SECRET` and `JWT_REFRESH_SECRET` (min 32 chars)
- Run behind nginx or a reverse proxy with SSL termination
- MongoDB: use a managed cluster (MongoDB Atlas) in production

---

**Last Updated:** April 7, 2026  
**Project Status:** In Development
