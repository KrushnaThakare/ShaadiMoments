import { prisma } from "@/lib/prisma";

export async function getOwnedInvitation(id: string, userId: string) {
  return prisma.invitation.findFirst({
    where: { id, userId },
  });
}