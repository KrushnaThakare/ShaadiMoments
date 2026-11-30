import { AuthFormShell } from "@/components/auth/auth-form-shell";
import Link from "next/link";

export const metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <AuthFormShell
      title="Welcome back"
      subtitle="Sign in to manage invitations, RSVPs, and your media library."
      actionLabel="Log in"
      alternate={
        <p className="text-center text-sm text-muted">
          New here?{" "}
          <Link href="/register" className="text-burgundy hover:underline">
            Create an account
          </Link>
        </p>
      }
    >
      <p className="rounded-lg border border-champagne bg-champagne/20 p-4 text-sm text-charcoal/80">
        Authentication (Auth.js + secure sessions) lands in Phase 2. This form is styled and ready for wiring.
      </p>
      <Link href="/forgot-password" className="text-sm text-burgundy hover:underline">
        Forgot password?
      </Link>
    </AuthFormShell>
  );
}