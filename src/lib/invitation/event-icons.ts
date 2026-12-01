import type { LucideIcon } from "lucide-react";
import { CircleDot, Heart, MapPin, Music2, PartyPopper, Sparkles, Sun } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  mehendi: Sparkles,
  haldi: Sun,
  sangeet: Music2,
  engagement: Heart,
  wedding: CircleDot,
  reception: PartyPopper,
};

export function eventCategoryIcon(category: string | null | undefined): LucideIcon {
  if (!category) return MapPin;
  const key = category.toLowerCase();
  if (key.includes("mehendi") || key.includes("mehndi")) return ICONS.mehendi;
  if (key.includes("haldi")) return ICONS.haldi;
  if (key.includes("sangeet")) return ICONS.sangeet;
  if (key.includes("engagement") || key.includes("ring")) return ICONS.engagement;
  if (key.includes("reception")) return ICONS.reception;
  if (key.includes("wedding") || key.includes("ceremony")) return ICONS.wedding;
  return MapPin;
}

export function googleMapsSearchUrl(venue: string, address?: string | null): string {
  const q = [venue, address].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}