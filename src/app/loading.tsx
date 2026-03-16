export default function Loading() {
  return (
    <main className="container-shell section-space">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="h-6 w-24 animate-pulse rounded-full bg-muted" />
          <div className="h-16 w-full max-w-xl animate-pulse rounded-2xl bg-muted" />
          <div className="h-24 w-full max-w-2xl animate-pulse rounded-2xl bg-muted" />
        </div>
        <div className="h-[420px] animate-pulse rounded-2xl bg-muted" />
      </div>
    </main>
  );
}
