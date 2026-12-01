import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ email: z.string().email() });

/** Password reset email — Phase 8 when SMTP is configured. */
export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  return NextResponse.json({
    message:
      "If an account exists and email is configured, you will receive reset instructions. Transactional email is not yet enabled — contact support meanwhile.",
  });
}