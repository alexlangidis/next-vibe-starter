export default function DashboardLoading() {
  return (
    <main className="container-shell section-space">
      <div className="space-y-4">
        <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
        <div className="h-12 w-full max-w-lg animate-pulse rounded-2xl bg-muted" />
        <div className="h-72 w-full animate-pulse rounded-2xl bg-muted" />
      </div>
    </main>
  );
}
