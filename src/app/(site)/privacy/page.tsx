import { ContentPage } from "@/components/site/content-page";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <ContentPage title="Privacy Policy">
      <p>
        Shaadi Moments processes account, invitation, guest RSVP, and payment data to deliver digital wedding
        services. Wedding and guest information is protected with role-based access and server-side ownership
        checks. Private invitations are excluded from public search indexes.
      </p>
      <p>Full legal copy will be managed via Website Content Management in the admin panel.</p>
    </ContentPage>
  );
}