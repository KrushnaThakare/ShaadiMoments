import { verifyPassword } from "@/lib/password";
import { inviteAccessCookieName, signInviteAccess } from "@/lib/invite-access";
import { prisma } from "@/lib/prisma";
import { InvitationStatus, Visibility } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

const schema = z.object({ password: z.string().min(1) });

export async function POST(request: Request, { params }: RouteParams) {
  const { slug } = await params;
  const invitation = await prisma.invitation.findUnique({ where: { slug } });

  if (!invitation || invitation.status !== InvitationStatus.PUBLISHED) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (invitation.visibility !== Visibility.PASSWORD_PROTECTED || !invitation.passwordHash) {
    return NextResponse.json({ ok: true, unlocked: true });
  }

  const json = await request.json().catch(() => null);
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Password required" }, { status: 400 });
  }

  const valid = await verifyPassword(parsed.data.password, invitation.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true, unlocked: true });
  response.cookies.set(inviteAccessCookieName(slug), signInviteAccess(slug), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: `/invite/${slug}`,
    maxAge: 60 * 60 * 24 * 14,
  });

  return response;
}