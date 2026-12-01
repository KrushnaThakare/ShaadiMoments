import { auth } from "@/auth";
import { documentFromInvitation, payloadFromDocument } from "@/lib/invitation/db-mapper";
import type { InvitationDocument } from "@/lib/invitation/types";
import { hashPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { Visibility } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";

interface RouteParams {
  params: Promise<{ id: string }>;
}

async function getOwnedInvitation(id: string, userId: string) {
  return prisma.invitation.findFirst({
    where: { id, userId },
    include: {
      events: { orderBy: { sortOrder: "asc" } },
    },
  });
}

const patchSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  slug: z
    .string()
    .min(3)
    .max(64)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase letters, numbers, and hyphens")
    .optional(),
  visibility: z.nativeEnum(Visibility).optional(),
  accessPassword: z.string().min(4).max(128).optional(),
  clearAccessPassword: z.boolean().optional(),
  couple: z.record(z.string(), z.unknown()).optional(),
  family: z.record(z.string(), z.unknown()).optional(),
  wedding: z.record(z.string(), z.unknown()).optional(),
  design: z.record(z.string(), z.unknown()).optional(),
  opening: z.record(z.string(), z.unknown()).optional(),
  settings: z.record(z.string(), z.unknown()).optional(),
  sections: z.array(z.unknown()).optional(),
});

function toJson(value: unknown): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const invitation = await getOwnedInvitation(id, session.user.id);
  if (!invitation) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ invitation });
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const existing = await getOwnedInvitation(id, session.user.id);
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = patchSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  const data = parsed.data;
  const base = documentFromInvitation(existing);

  const doc: InvitationDocument = {
    ...base,
    templateSlug:
      (data.settings?.templateSlug as string | undefined) ?? base.templateSlug,
    couple: { ...base.couple, ...(data.couple ?? {}) } as InvitationDocument["couple"],
    family: { ...base.family, ...(data.family ?? {}) },
    wedding: { ...base.wedding, ...(data.wedding ?? {}) },
    design: { ...base.design, ...(data.design ?? {}) },
    opening: { ...base.opening, ...(data.opening ?? {}) },
    settings: { ...base.settings, ...(data.settings ?? {}) },
  };

  const payload = payloadFromDocument(doc);

  let nextSlug = existing.slug;
  if (data.slug && data.slug !== existing.slug) {
    const taken = await prisma.invitation.findUnique({ where: { slug: data.slug } });
    if (taken && taken.id !== id) {
      return NextResponse.json({ error: "Slug is already in use" }, { status: 409 });
    }
    nextSlug = data.slug;
  }

  let passwordHash = existing.passwordHash;
  if (data.clearAccessPassword) {
    passwordHash = null;
  } else if (data.accessPassword) {
    passwordHash = await hashPassword(data.accessPassword);
  }

  const visibility = data.visibility ?? existing.visibility;

  try {
    const invitation = await prisma.invitation.update({
      where: { id },
      data: {
        title: data.title ?? existing.title,
        slug: nextSlug,
        visibility,
        passwordHash,
        couple: toJson(payload.couple),
        family: toJson(payload.family),
        wedding: toJson(payload.wedding),
        design: toJson(payload.design),
        opening: toJson(payload.opening),
        settings: toJson(payload.settings),
        ...(data.sections !== undefined ? { sections: toJson(data.sections) } : {}),
        lastSavedAt: new Date(),
      },
    });

    return NextResponse.json({ ok: true, invitation, lastSavedAt: invitation.lastSavedAt });
  } catch (error) {
    console.error("patch invitation", error);
    return NextResponse.json({ error: "Save failed" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const invitation = await getOwnedInvitation(id, session.user.id);
  if (!invitation) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.invitation.delete({ where: { id } });

  return NextResponse.json({ ok: true });
}