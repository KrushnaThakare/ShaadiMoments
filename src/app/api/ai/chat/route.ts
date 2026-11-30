import { NextResponse } from "next/server";

/**
 * SHAADI MOMENTS AI CONCIERGE — secure server proxy (Phase 6).
 * Never expose API keys to the client.
 */
export async function POST() {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      {
        ok: false,
        code: "AI_NOT_CONFIGURED",
        message:
          "AI Concierge requires OPENAI_API_KEY (or configured AI_PROVIDER). See AI_INTEGRATION.md.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    { ok: false, message: "AI handler not yet implemented." },
    { status: 501 },
  );
}