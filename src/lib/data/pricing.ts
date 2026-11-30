export interface PricingPlanSeed {
  slug: string;
  name: string;
  priceInPaise: number;
  description: string;
  highlight?: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlanSeed[] = [
  {
    slug: "essential",
    name: "Essential",
    priceInPaise: 59900,
    description: "Beautiful digital invitations for intimate celebrations.",
    features: [
      "One invitation",
      "Standard templates",
      "Basic customization",
      "Wedding events",
      "Public invitation URL",
      "Basic RSVP",
    ],
  },
  {
    slug: "premium",
    name: "Premium",
    priceInPaise: 99900,
    description: "Rich media, gallery sections, and enhanced guest experiences.",
    highlight: true,
    features: [
      "Premium templates",
      "Advanced customization",
      "Photo gallery & countdown",
      "Multiple events",
      "Enhanced RSVP",
      "Design presets & palettes",
    ],
  },
  {
    slug: "luxury",
    name: "Luxury",
    priceInPaise: 199900,
    description: "Animations, AI allowance, and priority support for grand celebrations.",
    features: [
      "Luxury templates",
      "Opening animations",
      "Premium media sections",
      "AI Concierge allowance",
      "Priority support",
      "Unlisted & password privacy",
    ],
  },
];