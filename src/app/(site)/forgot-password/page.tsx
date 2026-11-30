import { AuthFormShell } from "@/components/auth/auth-form-shell";

export const metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <AuthFormShell
      title="Reset your password"
      subtitle="We will send a secure reset link when email is configured."
      actionLabel="Send reset link"
    />
  );
}