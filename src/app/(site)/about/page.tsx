import { ContentPage } from "@/components/site/content-page";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <ContentPage
      title="About Shaadi Moments"
      subtitle="Your Wedding. Your Story. Your Moments."
    >
      <p>
        Shaadi Moments combines the craft of a luxury wedding design studio with a modern no-code builder.
        We serve Indian, NRI, destination, and international couples who want emotional storytelling — not
        generic templates.
      </p>
      <p>
        Our platform supports self-service creation and assisted design by our team, with RSVP management,
        multilingual invitations, and AI Concierge guidance when configured.
      </p>
    </ContentPage>
  );
}