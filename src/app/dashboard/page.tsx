import { LockKeyhole, ShieldCheck } from "lucide-react";

import { DashboardEmptyState } from "@/components/shared/dashboard-empty-state";
import { SiteHeader } from "@/components/shared/site-header";
import { requireServerSession } from "@/features/auth/services/server-session";

const nextSteps = [
  "Add your first feature folder under src/features.",
  "Keep fetch and mutation logic inside services and hooks.",
  "Use middleware-backed sessions for protected routes and actions.",
];

export default async function DashboardPage() {
  const session = await requireServerSession({ next: "/dashboard" });
  const email = session.user.email ?? "Unknown user";

  return (
    <main>
      <SiteHeader />
      <section className="section-space">
        <div className="container-shell grid gap-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm text-muted-foreground shadow-sm">
                <LockKeyhole className="size-4 text-primary" />
                Protected dashboard example
              </div>
              <h1 className="text-4xl font-bold tracking-tight">
                Authenticated routes are ready for real app work.
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground">
                This route is guarded on the server using the Supabase session
                established by middleware. Use it as the starting point for your
                actual product surface.
              </p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary/12 p-2 text-primary">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Authenticated as</p>
                  <p className="text-sm text-muted-foreground">{email}</p>
                </div>
              </div>
            </div>
          </div>

          <DashboardEmptyState email={email} />

          <section className="grid gap-4 md:grid-cols-3" id="next-steps">
            {nextSteps.map((step) => (
              <div
                className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm"
                key={step}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Next
                </p>
                <p className="mt-3 text-base text-foreground">{step}</p>
              </div>
            ))}
          </section>
        </div>
      </section>
    </main>
  );
}
