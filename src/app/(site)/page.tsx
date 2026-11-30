import {
  AiShowcaseSection,
  CategoriesSection,
  CultureShowcases,
  CustomDesignCta,
  CustomizationShowcase,
  FaqSection,
  FeaturedTemplatesSection,
  FinalCtaSection,
  HeroSection,
  HowItWorksSection,
  PremiumFeaturesSection,
  PricingSection,
  TestimonialsSection,
} from "@/components/home/home-sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedTemplatesSection />
      <CategoriesSection />
      <HowItWorksSection />
      <CustomizationShowcase />
      <AiShowcaseSection />
      <CultureShowcases />
      <PremiumFeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <CustomDesignCta />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}