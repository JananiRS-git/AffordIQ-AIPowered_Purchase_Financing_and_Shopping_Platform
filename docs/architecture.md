# AffordIQ Architecture

## Product Summary

AffordIQ is a polished purchase-intelligence platform that helps users compare product prices, estimate EMI, predict loan eligibility, evaluate affordability, forecast near-term prices, and route qualified applications to a bank-manager review workflow.

## Recommended Stack

- Frontend: Next.js 15 with React 19 and TypeScript
- Styling: Global CSS with a custom design system and responsive glass panels
- Database: PostgreSQL with Prisma ORM
- Validation: Zod for request and form schemas
- Deployment: Vercel for the app, managed PostgreSQL for production

## Folder Structure

```text
AffordIQ/
  app/
    api/
      affordability/
      forecast/
      insights/
      loan/
      products/
    affordability/
    calculator/
    dashboard/
    forecast/
    manager/
    search/
    layout.tsx
    page.tsx
    globals.css
  components/
    chrome.tsx
  docs/
    architecture.md
  lib/
    scoring.ts
    site-data.ts
  prisma/
    schema.prisma
  package.json
  next.config.mjs
  tsconfig.json
  next-env.d.ts
```

## Route Structure

- `/` - Marketing home and product overview
- `/search` - Product comparison and marketplace offers
- `/calculator` - EMI calculator and loan inputs
- `/affordability` - Risk analysis and financial health view
- `/forecast` - Price trend forecast and buy-or-wait recommendation
- `/dashboard` - Combined product, score, and application snapshot
- `/manager` - Bank-manager review dashboard
- `/api/insights` - Combined platform metrics and module summary
- `/api/products` - Product search results and offers
- `/api/loan` - Loan probability and affordability analysis
- `/api/forecast` - Forecast series for selected product horizons

## Database Schema

### `User`

- Core account record for consumers and managers
- Stores email, role, password hash, timestamps

### `Profile`

- One-to-one extension of `User`
- Stores full name, phone, city, employment type, income, expenses, credit score, dependents, and open loans

### `Marketplace`

- Represents a source like Amazon, Flipkart, or Meesho
- Stores name, slug, logo URL, and base URL

### `Product`

- Canonical product record used across search, forecast, and recommendation modules
- Stores category, brand, model, min price, ratings, and review counts

### `ProductOffer`

- Marketplace-specific offer tied to a product
- Stores listing price, rating, review count, best-price flag, and URL

### `SearchSession`

- Captures a search query, result count, and click-through behavior

### `LoanApplication`

- Main financing application record
- Stores applicant info, EMI values, prediction outputs, risk band, and workflow status

### `LoanDocument`

- Uploaded verification documents for an application
- Tracks file name, URL, size, verification state, and type

### `AffordabilitySnapshot`

- Stores a computed affordability score with explanatory breakdown data

### `ForecastSnapshot`

- Stores forecast horizons, predicted prices, confidence, and chart payloads

### `BuyNowRecommendation`

- Stores the final buy-now score, verdict, and reasons for a product decision

### `ManagerReview`

- Records review decisions and notes from a bank manager

### `AuditLog`

- Generic activity log for traceability and compliance

## Development Roadmap

### Phase 1: Professional UI scaffold

- Deliver the polished landing page, module pages, and navigation shell
- Add reusable cards, tables, pills, and responsive glass panels

### Phase 2: Data and persistence

- Wire Prisma to PostgreSQL
- Seed marketplace, product, and application examples
- Persist search sessions, forecasts, and recommendation snapshots

### Phase 3: Intelligence workflows

- Replace static scoring helpers with model-backed services
- Add explainable AI payloads for loan probability and affordability
- Expose API routes for product, loan, forecast, and insights modules

### Phase 4: Operational review flow

- Add authentication, role-based access, and document upload
- Build manager decision workflows and audit logging
- Add status transitions for submitted, approved, rejected, and needs-info states

### Phase 5: Production hardening

- Add tests, observability, and rate limiting
- Add OCR and fraud checks for uploaded documents
- Introduce alerts, notifications, and mobile-first refinements