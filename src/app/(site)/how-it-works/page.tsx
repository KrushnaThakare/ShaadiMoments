import { ContentPage } from "@/components/site/content-page";
import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "How It Works" };

export default function HowItWorksPage() {
  return (
    <ContentPage
      title="How it works"
      subtitle="From template to published celebration in three thoughtful steps."
    >
      <ol className="list-decimal space-y-6 pl-5">
        <li>
          <strong>Explore & choose</strong> — Filter by culture, palette, and language. Preview desktop and
          mobile layouts before you sign up.
        </li>
        <li>
          <strong>Personalize in the editor</strong> — Couple and family details, unlimited events (per plan),
          design controls, media, AI Concierge suggestions, and live preview with autosave.
        </li>
        <li>
          <strong>Publish & share</strong> — Secure checkout unlocks features on the server. Share via WhatsApp,
          QR, or email. Collect RSVPs in your dashboard.
        </li>
      </ol>
      <div className="mt-12">
        <ButtonLink href="/register">Start your invitation</ButtonLink>
      </div>
    </ContentPage>
  );
}