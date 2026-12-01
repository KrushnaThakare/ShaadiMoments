import { LoginForm } from "@/components/auth/login-form";
import { Suspense } from "react";

export const metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-muted">Loading…</p>}>
      <LoginForm />
    </Suspense>
  );
}