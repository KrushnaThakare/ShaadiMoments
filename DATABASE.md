# Database — Shaadi Moments

## Engine

PostgreSQL via Prisma 6. Schema: `prisma/schema.prisma`.

## Key entities

- **User / CustomerProfile** — accounts and profile fields
- **InvitationTemplate / TemplateCategory** — gallery and engine defaults (`config` JSON)
- **Invitation** — slug, status, visibility; couple/family/wedding/design/sections/opening/settings as JSON where flexible
- **InvitationEvent / InvitationMedia / InvitationLanguage**
- **RsvpResponse / RsvpEventResponse / GuestListEntry**
- **PricingPlan / PlanFeature / Order / Payment / Coupon**
- **CustomDesignEnquiry**
- **AiConversation / AiMessage / AiUsageRecord**
- **WebsiteContent / Notification / AuditLog**

## Migrations

```bash
export DATABASE_URL="postgresql://USER:PASS@HOST:5432/shaadimoments"
npx prisma migrate dev --name init
npx prisma db seed   # when seed script is added
```

Never run destructive migrations on production without review.

## Indexes and constraints

- Unique: `User.email`, `Invitation.slug`, `InvitationTemplate.slug`, `Coupon.code`
- RSVP indexed by `invitationId`
- AI usage indexed by `userId, createdAt`