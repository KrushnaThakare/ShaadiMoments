import { PricingSection } from "@/components/home/home-sections";
import { ContentPage } from "@/components/site/content-page";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <>
      <ContentPage
        title="Pricing"
        subtitle="Plans are editable from the admin panel. Custom design is quoted separately."
      >
        <p>
          Every plan includes secure hosting, shareable invitation URLs, and editorial-quality templates.
          Upgrade anytime; entitlements are verified on the server after payment.
        </p>
      </ContentPage>
      <PricingSection />
    </>
  );
}