export const metadata = { title: "Dashboard" };

export default function DashboardOverviewPage() {
  const stats = [
    { label: "Total invitations", value: "—" },
    { label: "Published", value: "—" },
    { label: "Draft", value: "—" },
    { label: "RSVP responses", value: "—" },
  ];

  return (
    <div>
      <h1 className="heading-display text-3xl">Overview</h1>
      <p className="mt-2 text-sm text-muted">
        Live stats appear after authentication and database connection (Phase 2).
      </p>
      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="premium-card p-5">
            <dt className="text-xs font-medium tracking-wide text-muted uppercase">{s.label}</dt>
            <dd className="heading-display mt-2 text-2xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}