export function slugifyInvitation(base: string): string {
  const slug = base
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 48);
  const suffix = Math.random().toString(36).slice(2, 8);
  return `${slug || "invitation"}-${suffix}`;
}