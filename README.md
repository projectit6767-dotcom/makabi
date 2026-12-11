# VELLIONA — International Travel & Lifestyle Platform

**Official Slogan:** *A World, Beautifully Yours.*

VELLIONA is a full-stack international hospitality and travel booking platform built with React, TypeScript, Tailwind CSS, Express, and Firebase (Authentication & Firestore).

## Architecture Overview

- **Frontend (`/src`)**: Mobile-first React + TypeScript SPA with 10 public pages, property/restaurant/destination detail routes, 8-language internationalization (`en`, `ru`, `uz`, `ar` RTL, `zh`, `de`, `fr`, `es`), 7-currency indicative display conversion (`USD`, `EUR`, `GBP`, `AED`, `UZS`, `CNY`, `JPY`), Traveler Account, Payment Architecture preview, and a protected Admin Operations Console.
- **Backend (`/server.ts`)**: Express server serving Vite in development and static `dist/` in production, providing rate-limited `/api/*` endpoints, Firebase ID token verification via `firebase-admin/auth`, payment readiness checks, `/sitemap.xml`, and `/robots.txt`.
- **Database & Security (`/firestore.rules`, `/firebase-blueprint.json`)**: Hardened Firestore security rules enforcing PII isolation, request-only booking creation, terminal state locking, temporal integrity, and verified-email admin access control.

## Pending External Integrations (Development Stage)

1. **Hotel & Restaurant Supplier APIs**: Listings currently displayed are clearly marked sample entries (`isSampleListing: true`). Submitting a booking form creates a `pending` booking request rather than live confirmed supplier inventory.
2. **Payment Processor**: Live card collection is disabled; no raw card numbers or CVV codes are collected or stored. Configure `PAYMENT_PROVIDER_NAME` and `PAYMENT_PROVIDER_SECRET` in server environment variables when connecting a payment gateway.
3. **Live FX Rates**: Currency conversion uses static reference multipliers until `EXCHANGE_RATE_API_KEY` is integrated.
4. **Telegram Concierge Bot**: Set `TELEGRAM_BOT_URL` and `VITE_TELEGRAM_BOT_URL` to your confirmed Telegram bot URL once finalized.

## Local & Production Commands

```bash
# Development (Express + Vite on port 3000)
npm run dev

# Type-check
npm run lint

# Run automated tests
npm test

# Production build & start
npm run build
npm start
```
