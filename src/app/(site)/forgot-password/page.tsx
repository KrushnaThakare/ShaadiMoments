import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="heading-display text-center text-3xl">Reset your password</h1>
      <p className="mt-3 text-center text-sm text-muted">
        We will send a secure reset link when email is configured (Phase 8).
      </p>
      <ForgotPasswordForm />
    </div>
  );
}