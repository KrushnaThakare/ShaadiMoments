import { RegisterForm } from "@/components/auth/register-form";
import { Suspense } from "react";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-muted">Loading…</p>}>
      <RegisterForm />
    </Suspense>
  );
}