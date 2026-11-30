export const metadata = { title: "Admin" };

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-charcoal p-8 text-ivory">
      <h1 className="text-2xl font-semibold">Admin dashboard</h1>
      <p className="mt-4 max-w-xl text-ivory/80">
        Secure admin APIs and role enforcement arrive in Phase 7. Access must be validated on the server, not
        hidden in the UI alone.
      </p>
    </div>
  );
}