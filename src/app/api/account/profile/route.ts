import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

const updateSchema = z.object({
  fullName: z.string().min(1).max(120),
  phone: z.string().max(20).optional().nullable(),
  country: z.string().max(80).optional().nullable(),
  preferredLanguage: z.string().max(10).optional(),
  profileImageUrl: z.string().url().optional().nullable(),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await prisma.customerProfile.findUnique({
    where: { userId: session.user.id },
  });

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  return NextResponse.json({
    email: session.user.email,
    ...profile,
  });
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = updateSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const data = parsed.data;

  const profile = await prisma.customerProfile.update({
    where: { userId: session.user.id },
    data: {
      fullName: data.fullName,
      phone: data.phone ?? null,
      country: data.country ?? null,
      preferredLanguage: data.preferredLanguage ?? "en",
      profileImageUrl: data.profileImageUrl ?? null,
    },
  });

  return NextResponse.json({ ok: true, profile });
}