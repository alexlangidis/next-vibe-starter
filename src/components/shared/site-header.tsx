import Link from "next/link";

import { ThemeToggle } from "@/components/shared/theme-toggle";

export function SiteHeader() {
  return (
    <header className="container-shell pt-6">
      <div className="flex items-center justify-between rounded-2xl border border-border/70 bg-background/75 px-4 py-3 shadow-sm backdrop-blur sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Vibe Starter
          </p>
          <p className="text-sm text-foreground">
            Production-style foundation for serious app work
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            className="rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
            href="/sign-in"
          >
            Sign in
          </Link>
          <Link
            className="rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
            href="/dashboard"
          >
            Dashboard
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
