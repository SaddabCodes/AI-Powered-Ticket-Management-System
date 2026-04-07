# Tech Stack (V1)

## Frontend
- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui

## Backend
- NestJS (TypeScript) for REST API and business logic
- Zod (or class-validator) for request validation

## Database
- MySQL 8 for primary relational database
- Prisma ORM for schema management and DB access

## Authentication (Database-Based)
- Database-backed auth using MySQL user tables (no external auth provider required)
- JWT access + refresh token flow
- Password hashing with Argon2
- Role-based access control (RBAC): `admin`, `agent`

## AI Layer
- OpenAI Responses API for:
  - ticket classification
  - ticket summaries
  - suggested replies grounded in knowledge base

## Async Processing
- Redis + BullMQ for background jobs:
  - inbound email processing
  - AI enrichment (classify/summarize/reply draft)
  - retry and failure handling

## Email Ingestion
- SendGrid Inbound Parse or AWS SES Inbound webhook to convert emails into tickets

## Observability & Ops
- Sentry for error monitoring
- Pino for structured logging
- OpenTelemetry for tracing
- GitHub Actions for CI/CD

## Why This Fits Your Scope
- Supports strict lifecycle rules (`open -> resolved -> closed`)
- Works well for admin/agent role model
- Handles high ticket volume with async workers
- Enables AI assistance while keeping human control
