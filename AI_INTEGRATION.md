# AI Integration — SHAADI MOMENTS AI CONCIERGE

## Principles

- All requests go through `/api/ai/chat` (and future routes).
- **Never** embed API keys in client code.
- Suggestions require customer approval before applying to `Invitation` JSON.
- Usage recorded in `AiUsageRecord`; limits tied to `PricingPlan` (Phase 6).

## Configuration

Set `OPENAI_API_KEY` and optionally `AI_PROVIDER`. Without credentials, the API returns `503` with code `AI_NOT_CONFIGURED`.

## Features (planned)

1. Invitation content generator  
2. Design assistant (structured config output)  
3. Writing improvement / translation  
4. Wedding planning copy (no invented facts)  
5. Visual asset generation (when image provider configured)  
6. Chat UI in editor and dashboard  