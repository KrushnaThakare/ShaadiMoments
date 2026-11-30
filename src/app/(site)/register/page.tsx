import { AuthFormShell } from "@/components/auth/auth-form-shell";
import Link from "next/link";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <AuthFormShell
      title="Create your account"
      subtitle="One account can host multiple invitations for your celebration."
      actionLabel="Sign up"
      alternate={
        <p className="text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="text-burgundy hover:underline">
            Log in
          </Link>
        </p>
      }
    />
  );
}