import { hashPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(1).max(120),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  phone: z.string().max(20).optional(),
  country: z.string().max(80).optional(),
  preferredLanguage: z.string().max(10).optional(),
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
  const email = data.email.toLowerCase();

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { ok: false, error: "An account with this email already exists." },
      { status: 409 },
    );
  }

  try {
    const passwordHash = await hashPassword(data.password);
    await prisma.user.create({
      data: {
        email,
        passwordHash,
        profile: {
          create: {
            fullName: data.fullName,
            phone: data.phone ?? null,
            country: data.country ?? null,
            preferredLanguage: data.preferredLanguage ?? "en",
          },
        },
      },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("register", error);
    return NextResponse.json(
      { ok: false, error: "Could not create account. Check DATABASE_URL." },
      { status: 503 },
    );
  }
}