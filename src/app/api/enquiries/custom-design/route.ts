import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  customerName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  weddingDate: z.string().optional(),
  weddingLocation: z.string().optional(),
  preferredStyle: z.string().optional(),
  budget: z.string().optional(),
  requirements: z.string().min(1),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Validation failed" }, { status: 400 });
  }

  const data = parsed.data;
  const weddingDate = data.weddingDate ? new Date(data.weddingDate) : null;
  const budgetInPaise =
    data.budget && !Number.isNaN(Number(data.budget))
      ? Math.round(Number(data.budget) * 100)
      : null;

  try {
    await prisma.customDesignEnquiry.create({
      data: {
        customerName: data.customerName,
        email: data.email,
        phone: data.phone || null,
        weddingDate,
        weddingLocation: data.weddingLocation || null,
        preferredStyle: data.preferredStyle || null,
        budgetInPaise,
        requirements: data.requirements,
      },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("custom-design enquiry", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Database unavailable. Set DATABASE_URL, run `npx prisma migrate dev`, and retry.",
      },
      { status: 503 },
    );
  }
}