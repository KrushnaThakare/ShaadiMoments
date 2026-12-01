export function isLocalInviteImageUrl(url: string): boolean {
  return url.startsWith("/invites/");
}