import { CreateInvitationForm } from "@/components/dashboard/create-invitation-form";
import { Suspense } from "react";

export const metadata = { title: "Create Invitation" };

export default function NewInvitationPage() {
  return (
    <div>
      <h1 className="heading-display text-3xl">Create invitation</h1>
      <p className="mt-2 text-sm text-muted">Choose a title and template, then open the editor.</p>
      <Suspense>
        <div className="mt-8">
          <CreateInvitationForm />
        </div>
      </Suspense>
    </div>
  );
}