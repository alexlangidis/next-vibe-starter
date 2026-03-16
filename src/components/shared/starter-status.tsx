import { CheckCircle2 } from "lucide-react";

type StarterStatusProps = {
  activeEmail: string | null;
};

const checklist = [
  "Supabase auth wiring",
  "Zod schema validation",
  "React Hook Form integration",
  "shadcn/ui primitives",
];

export function StarterStatus({ activeEmail }: StarterStatusProps) {
  return (
    <section className="section-space pt-0" id="starter-status">
      <div className="container-shell">
        <div className="grid gap-6 rounded-[2rem] border border-border/70 bg-card/70 p-6 shadow-sm lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Starter status
            </p>
            <h2 className="mt-3 text-2xl font-semibold">
              The app is ready for the next feature.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Extend the same feature pattern for onboarding, dashboard data,
              profiles, or billing. Keep the route shell thin and move business
              logic into services and hooks.
            </p>
            <div className="mt-6 rounded-2xl bg-muted/70 p-4 text-sm text-muted-foreground">
              Server check:
              <span className="ml-2 font-medium text-foreground">
                {activeEmail ?? "No authenticated session on the server."}
              </span>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {checklist.map((item) => (
              <div
                className="flex items-start gap-3 rounded-2xl border border-border/70 bg-background/80 p-5"
                key={item}
              >
                <CheckCircle2 className="mt-0.5 size-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">{item}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Wired into the starter with implementation-ready defaults.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
