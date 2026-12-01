import { ProfileSettingsForm } from "@/components/dashboard/profile-settings-form";
import { requireUser } from "@/lib/auth-server";

export const metadata = { title: "Account Settings" };

export default async function SettingsPage() {
  const user = await requireUser();

  if (!user.profile) {
    return <p className="text-sm text-muted">Profile not found.</p>;
  }

  return (
    <div>
      <h1 className="heading-display text-3xl">Account settings</h1>
      <p className="mt-2 text-sm text-muted">Update your profile and preferences.</p>
      <div className="mt-8">
        <ProfileSettingsForm
          initial={{
            email: user.email,
            fullName: user.profile.fullName,
            phone: user.profile.phone,
            country: user.profile.country,
            preferredLanguage: user.profile.preferredLanguage,
          }}
        />
      </div>
    </div>
  );
}