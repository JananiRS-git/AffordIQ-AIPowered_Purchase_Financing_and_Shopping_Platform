# AffordIQ

AffordIQ is an AI-powered purchase intelligence platform that combines product search, EMI planning, affordability analysis, price forecasting, and bank-manager review workflows.

## Stack

- Next.js 15 App Router
- TypeScript
- PostgreSQL via Prisma
- Responsive glassmorphism UI

## Structure

- `app` - routes, layouts, and API handlers
- `components` - reusable UI blocks
- `lib` - scoring logic and demo data
- `prisma/schema.prisma` - database schema
- `docs/architecture.md` - architecture, route map, schema, roadmap

## Local Development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`.
3. Run `npx prisma generate`.
4. Start the app with `npm run dev`.