import { NextResponse } from "next/server";

/** Razorpay order creation — Phase 8. Paid features unlock only after server verification. */
export async function POST() {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return NextResponse.json(
      {
        ok: false,
        code: "PAYMENTS_NOT_CONFIGURED",
        message: "Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET. See PAYMENT_INTEGRATION.md.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    { ok: false, message: "Order creation not yet implemented." },
    { status: 501 },
  );
}