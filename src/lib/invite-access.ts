import { createHmac, timingSafeEqual } from "crypto";

const COOKIE_PREFIX = "sm_invite_";

export function inviteAccessCookieName(slug: string): string {
  return `${COOKIE_PREFIX}${slug}`;
}

export function signInviteAccess(slug: string): string {
  const secret = process.env.AUTH_SECRET ?? "dev-invite-access";
  return createHmac("sha256", secret).update(slug).digest("hex");
}

export function verifyInviteAccess(slug: string, token: string | undefined): boolean {
  if (!token) return false;
  const expected = signInviteAccess(slug);
  try {
    const a = Buffer.from(expected);
    const b = Buffer.from(token);
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}