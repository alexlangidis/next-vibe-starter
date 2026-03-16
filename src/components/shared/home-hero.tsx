import { ArrowRight, Layers3, Sparkles } from "lucide-react";
import Link from "next/link";

import { AuthCard } from "@/features/auth/components/auth-card";

const pillars = [
  {
    title: "Fast foundations",
    description:
      "App Router, TypeScript, feature slices, and responsive defaults tuned for shipping quickly.",
  },
  {
    title: "Clean state boundaries",
    description:
      "TanStack Query handles server state, while feature logic stays outside route files.",
  },
  {
    title: "Low-friction UX",
    description:
      "Every flow ships with explicit loading, signed-out, error, and signed-in states.",
  },
];

export function HomeHero() {
  return (
    <section className="section-space relative overflow-hidden">
      <div className="surface-grid absolute inset-0" />
      <div className="container-shell relative">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm text-muted-foreground shadow-sm">
              <Sparkles className="size-4 text-primary" />
              Production-style starter for fast app builds
            </div>
            <div className="space-y-6">
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Build the first real slice of your app without wrestling the
                starter.
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                This scaffold keeps the architecture lean: server-first routes,
                typed feature folders, polished shadcn UI, and a complete
                Supabase auth flow ready for extension.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
                href="#auth-starter"
              >
                Open auth starter
                <ArrowRight className="size-4" />
              </a>
              <Link
                className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card/85 px-5 py-3 text-sm text-muted-foreground transition hover:bg-card"
                href="/dashboard"
              >
                <Layers3 className="size-4 text-primary" />
                Open protected dashboard
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {pillars.map((pillar) => (
                <div
                  className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm"
                  key={pillar.title}
                >
                  <h2 className="text-2xl font-semibold">{pillar.title}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:pt-6" id="auth-starter">
            <AuthCard />
          </div>
        </div>
      </div>
    </section>
  );
}
