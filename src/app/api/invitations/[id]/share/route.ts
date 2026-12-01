import { auth } from "@/auth";
import { getSiteUrl } from "@/lib/site-url";
import { prisma } from "@/lib/prisma";
import QRCode from "qrcode";
import { NextResponse } from "next/server";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const invitation = await prisma.invitation.findFirst({
    where: { id, userId: session.user.id },
    select: { slug: true, couple: true, settings: true },
  });

  if (!invitation) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const publicUrl = `${getSiteUrl()}/invite/${invitation.slug}`;
  const couple = invitation.couple as { brideName?: string; groomName?: string };
  const settings = invitation.settings as { shareWhatsappMessage?: string };
  const defaultMessage =
    settings.shareWhatsappMessage?.trim() ||
    `You're invited! ${couple.brideName ?? ""} & ${couple.groomName ?? ""} — ${publicUrl}`;

  const qrDataUrl = await QRCode.toDataURL(publicUrl, { margin: 2, width: 280 });

  return NextResponse.json({
    publicUrl,
    whatsappUrl: `https://wa.me/?text=${encodeURIComponent(defaultMessage)}`,
    defaultMessage,
    qrDataUrl,
  });
}