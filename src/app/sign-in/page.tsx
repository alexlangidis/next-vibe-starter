import { ArrowRight, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { SiteHeader } from "@/components/shared/site-header";
import { AuthCard } from "@/features/auth/components/auth-card";
import { getServerSession } from "@/features/auth/services/server-session";

type SignInPageProps = {
  searchParams?: Promise<{
    next?: string | string[];
  }>;
};

function normalizeNextPath(next: string | undefined) {
  if (!next) {
    return "/dashboard";
  }

  if (!next.startsWith("/") || next.startsWith("//")) {
    return "/dashboard";
  }

  return next;
}

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const nextParam = Array.isArray(resolvedSearchParams.next)
    ? resolvedSearchParams.next[0]
    : resolvedSearchParams.next;
  const nextPath = normalizeNextPath(nextParam);
  const session = await getServerSession();

  if (session?.user) {
    redirect(nextPath);
  }

  return (
    <main>
      <SiteHeader />
      <section className="section-space relative overflow-hidden">
        <div className="surface-grid absolute inset-0" />
        <div className="container-shell relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm text-muted-foreground shadow-sm">
              <LockKeyhole className="size-4 text-primary" />
              Protected route handoff
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                Sign in once, then continue straight into the app shell.
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                This route is the default landing page for protected redirects.
                If Supabase is not configured yet, the auth card below will
                show the exact setup requirement instead of bouncing back to the
                homepage.
              </p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Next after sign-in
              </p>
              <p className="mt-3 flex items-center gap-2 text-base text-foreground">
                <ArrowRight className="size-4 text-primary" />
                {nextPath}
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              Need the homepage instead? {" "}
              <Link
                className="font-medium text-foreground underline underline-offset-4"
                href="/"
              >
                Return to the starter overview
              </Link>
              .
            </div>
          </div>
          <div className="lg:pt-4">
            <AuthCard redirectTo={nextPath} />
          </div>
        </div>
      </section>
    </main>
  );
}
