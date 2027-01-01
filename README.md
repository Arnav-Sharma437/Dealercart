# DealerKart

A production-ready B2B dealer ordering platform.

## Architecture

- `frontend/` — React, Vite, TypeScript and Tailwind CSS. Hosts the dealer portal and admin dashboard.
- `backend/` — Next.js, TypeScript and REST API routes. Owns authentication, authorization, validation and business logic.
- MongoDB Atlas — primary database, accessed only by the backend.

## API

All mobile/web-consumable endpoints will be versioned under `/api/v1`.

## Core modules

- Dealer authentication and profile management
- Brands, dual category hierarchies and product catalogue
- Product search by name, model number and SKU
- MOQ-aware bulk cart and order submission
- Order PDF generation and WhatsApp sharing
- Dealer order history and reorder
- Admin dealer, product, import and order management
- Manual invoice uploads

## Development principles

- Keep frontend and backend independently deployable.
- Keep business rules in the backend, not in UI components.
- Use shared API contracts and validation schemas where practical so a future React Native client can consume the same API.
- Never commit secrets. Use environment variables and provide `.env.example` files.
- Outstanding balance/payment tracking is a later phase; model the data so it can be added without disrupting core ordering.

## Project status

Foundation repository initialized. Application scaffolding and implementation are next.