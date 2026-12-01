import { auth } from "@/auth";
import { buildInitialInvitationPayload } from "@/lib/invitation-defaults";
import { slugifyInvitation } from "@/lib/slug";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";

const createSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  templateSlug: z.string().max(80).optional(),
  slug: z.string().max(80).optional(),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const invitations = await prisma.invitation.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      status: true,
      weddingDate: true,
      updatedAt: true,
      publishedAt: true,
      couple: true,
      settings: true,
    },
  });

  return NextResponse.json({ invitations });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json().catch(() => ({}));
  } catch {
    json = {};
  }

  const parsed = createSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const data = parsed.data;
  const title = data.title ?? "Our Wedding";
  const baseSlug = data.slug ?? slugifyInvitation(title);
  let slug = baseSlug;
  let attempt = 0;
  while (attempt < 5) {
    const taken = await prisma.invitation.findUnique({ where: { slug } });
    if (!taken) break;
    slug = slugifyInvitation(`${baseSlug}-${attempt}`);
    attempt++;
  }

  const payload = buildInitialInvitationPayload(data.templateSlug);

  try {
    const invitation = await prisma.invitation.create({
      data: {
        userId: session.user.id,
        slug,
        title,
        couple: JSON.parse(JSON.stringify(payload.couple)) as Prisma.InputJsonValue,
        family: JSON.parse(JSON.stringify(payload.family)) as Prisma.InputJsonValue,
        wedding: JSON.parse(JSON.stringify(payload.wedding)) as Prisma.InputJsonValue,
        design: JSON.parse(JSON.stringify(payload.design)) as Prisma.InputJsonValue,
        sections: JSON.parse(JSON.stringify(payload.sections)) as Prisma.InputJsonValue,
        opening: JSON.parse(JSON.stringify(payload.opening)) as Prisma.InputJsonValue,
        settings: JSON.parse(JSON.stringify(payload.settings)) as Prisma.InputJsonValue,
      },
    });

    return NextResponse.json({ ok: true, invitation });
  } catch (error) {
    console.error("create invitation", error);
    return NextResponse.json({ error: "Could not create invitation" }, { status: 500 });
  }
}