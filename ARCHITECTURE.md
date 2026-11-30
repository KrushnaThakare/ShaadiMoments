# Architecture — Shaadi Moments

## Overview

Monolithic Next.js application serving:

1. **Public marketing site** (`src/app/(site)/`)
2. **Customer dashboard & editor** (`src/app/(dashboard)/`)
3. **Public invitations** (`src/app/invite/[slug]/`)
4. **Admin** (`src/app/(admin)/admin/`)
5. **API routes** (`src/app/api/`)

## Template engine

Structured invitation data (`InvitationDocument`) is rendered by `InvitationRenderer`. Templates supply default design tokens and layout configuration (JSON on `InvitationTemplate.config`). Multiple visual themes share one renderer pipeline — individual designs are not hardcoded as separate pages.

## Data flow (target)

```mermaid
flowchart LR
  Customer[Customer browser] --> Editor[Invitation editor]
  Editor --> API[Next.js API]
  API --> DB[(PostgreSQL)]
  Guest[Guest browser] --> PublicInvite[Public /invite/slug]
  PublicInvite --> API
  API --> Renderer[InvitationRenderer]
```

## Cross-cutting concerns

- **Auth:** Session validated on server for dashboard and invitation mutations (Phase 2).
- **Payments:** Order created server-side; features unlocked after webhook/signature verification (Phase 8).
- **AI:** All model calls via `/api/ai/*` with usage metering (Phase 6).
- **Media:** Upload to S3-compatible storage; DB stores URLs and metadata (Phase 4).

See also `DATABASE.md`, `AI_INTEGRATION.md`, `PAYMENT_INTEGRATION.md`.