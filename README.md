# AffordIQ: AI-Powered Purchase Financing and Smart Shopping Platform

## Overview

AffordIQ is an AI-powered purchase intelligence platform that helps users discover products at the best available price, evaluate affordability, and access suitable financing options when needed. The platform combines smart product discovery, EMI planning, affordability analysis, AI-based eligibility assessment, and bank-manager review workflows into a unified experience.

## Problem Statement

Consumers often spend significant time comparing prices across multiple shopping platforms and may struggle to determine whether a purchase is financially affordable. Traditional financing processes are fragmented, requiring users to switch between shopping websites, loan providers, and verification systems.

AffordIQ addresses this problem by integrating product search, financing recommendations, eligibility analysis, and loan workflow management into a single platform.

---

## Key Features

### User Features

* User Registration and Login
* Product Search and Discovery
* Product Price Comparison
* Product Details and Specifications
* EMI Planning and Calculation
* Affordability Analysis
* AI-Based Financing Eligibility Assessment
* Document Upload and Verification
* Application Tracking
* Real-Time Notifications

### Manager Features

* Secure Manager Login
* Application Review Dashboard
* Document Verification
* Verification Scheduling
* Approval and Rejection Management
* Notification Management
* Application Analytics

---

## AI Components

### Affordability Analysis

Evaluates whether a product is financially suitable based on income, expenses, and liabilities.

### Financing Recommendation Engine

Recommends:

* EMI Financing
* Consumer Durable Loans
* Personal Loans

based on product price and user profile.

### Eligibility Prediction

Uses machine learning models to estimate financing approval probability.

### Price Forecasting

Predicts potential future price changes to help users decide the best time to purchase.

---

## Technology Stack

### Frontend

* Next.js 15 App Router
* TypeScript
* Responsive UI
* Glassmorphism Design

### Backend

* Next.js API Routes
* Prisma ORM

### Database

* PostgreSQL

### AI & Analytics

* Python
* Scikit-Learn
* Forecasting Models

---

## Project Structure

```text
app/
components/
lib/
prisma/
docs/
README.md
```

### Directory Description

* app → Routes, layouts, pages, and API handlers
* components → Reusable UI components
* lib → Business logic and utilities
* prisma → Database schema and migrations
* docs → Architecture and design documents

---

## Workflow

User Login
↓
Search Product
↓
Compare Prices
↓
View Product Details
↓
Buy Now OR Apply for Financing
↓
Eligibility Analysis
↓
Document Submission
↓
Manager Review
↓
Verification Scheduling
↓
Approval or Rejection
↓
User Notification

---

## Local Development

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

```bash
cp .env.example .env
```

Update:

```env
DATABASE_URL=
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Run Development Server

```bash
npm run dev
```

---

## Future Enhancements

* Real-Time E-Commerce Integration
* OCR-Based Document Verification
* Fraud Detection
* Personalized Product Recommendations
* Mobile Application
* Multi-Bank Financing Integration
* AI Chat Assistant

---

## Documentation

Detailed architecture, route mapping, database schema, and roadmap are available in:

```text
docs/architecture.md
```

---

## Author

Janani RS

Final Year B.Tech – Artificial Intelligence & Data Science
