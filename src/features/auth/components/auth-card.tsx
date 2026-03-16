"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, LogOut, RefreshCw, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useAuthMutation,
  useSignOutMutation,
} from "@/features/auth/hooks/use-auth-mutations";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import {
  authSchema,
  type AuthSchema,
} from "@/features/auth/schemas/auth-schema";
import type { AuthMode } from "@/features/auth/types/auth-types";
import { env } from "@/lib/env";

const modeCopy: Record<
  AuthMode,
  { title: string; body: string; cta: string; toggle: string }
> = {
  "sign-in": {
    title: "Sign in",
    body: "Use email and password auth backed by Supabase and TanStack Query.",
    cta: "Sign in",
    toggle: "Create account",
  },
  "sign-up": {
    title: "Create account",
    body: "Spin up a clean starter flow with schema validation and responsive UI.",
    cta: "Create account",
    toggle: "I already have an account",
  },
};

type AuthCardProps = {
  redirectTo?: string;
};

export function AuthCard({ redirectTo }: AuthCardProps) {
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const router = useRouter();
  const sessionQuery = useAuthSession();
  const authMutation = useAuthMutation(mode);
  const signOutMutation = useSignOutMutation();

  const form = useForm<AuthSchema>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const copy = modeCopy[mode];

  async function onSubmit(values: AuthSchema) {
    try {
      const result = await authMutation.mutateAsync(values);
      toast.success(result.message);
      if (result.session) {
        form.reset({ email: "", password: "" });

        if (redirectTo) {
          router.push(redirectTo);
        }
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Authentication failed.",
      );
    }
  }

  async function onSignOut() {
    try {
      await signOutMutation.mutateAsync();
      toast.success("Signed out successfully.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Sign out failed.");
    }
  }

  if (!env.hasSupabase) {
    return (
      <Card className="border-amber-300/70 bg-[linear-gradient(135deg,rgba(255,251,235,0.98),rgba(254,243,199,0.94))] text-amber-950 shadow-[0_24px_80px_-48px_rgba(180,83,9,0.45)] dark:border-amber-400/30 dark:bg-[linear-gradient(135deg,rgba(120,53,15,0.4),rgba(69,26,3,0.78))] dark:text-amber-50">
        <CardHeader className="gap-3">
          <CardTitle className="text-amber-950 dark:text-amber-50">
            Configure Supabase
          </CardTitle>
          <CardDescription className="text-amber-800 dark:text-amber-100/80">
            Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
            to start the auth flow.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (sessionQuery.isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Loading auth state</CardTitle>
          <CardDescription>
            Checking the current session before rendering the starter flow.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="h-11 animate-pulse rounded-xl bg-muted" />
          <div className="h-11 animate-pulse rounded-xl bg-muted" />
          <div className="h-11 animate-pulse rounded-xl bg-muted" />
        </CardContent>
      </Card>
    );
  }

  if (sessionQuery.isError) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Unable to load session</CardTitle>
          <CardDescription>
            {sessionQuery.error instanceof Error
              ? sessionQuery.error.message
              : "The auth service returned an unexpected error."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            className="w-full"
            onClick={() => void sessionQuery.refetch()}
            variant="outline"
          >
            <RefreshCw />
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (sessionQuery.data?.user) {
    return (
      <Card className="overflow-hidden">
        <CardHeader>
          <div className="flex items-center gap-3 text-emerald-700">
            <div className="rounded-xl bg-emerald-100 p-2">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <CardTitle className="text-foreground">Session active</CardTitle>
              <CardDescription>
                The starter auth flow is wired and responding to session changes.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-2xl bg-muted/70 p-4">
            <p className="text-sm font-medium text-foreground">Signed in as</p>
            <p className="mt-1 text-base text-foreground">
              {sessionQuery.data.user.email ?? "Unknown email"}
            </p>
          </div>
          <div className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            <div className="rounded-2xl border border-border/70 p-4">
              Query cache updates on auth events.
            </div>
            <div className="rounded-2xl border border-border/70 p-4">
              UI stays responsive with clear success and error handling.
            </div>
          </div>
          <Button
            className="w-full"
            disabled={signOutMutation.isPending}
            onClick={() => void onSignOut()}
            variant="outline"
          >
            {signOutMutation.isPending ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <LogOut />
            )}
            Sign out
          </Button>
          {redirectTo ? (
            <Button asChild className="w-full">
              <Link href={redirectTo}>Open requested page</Link>
            </Button>
          ) : null}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => setMode("sign-in")}
            size="sm"
            variant={mode === "sign-in" ? "default" : "outline"}
          >
            Sign in
          </Button>
          <Button
            onClick={() => setMode("sign-up")}
            size="sm"
            variant={mode === "sign-up" ? "default" : "outline"}
          >
            Create account
          </Button>
        </div>
        <div>
          <CardTitle>{copy.title}</CardTitle>
          <CardDescription>{copy.body}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              autoComplete="email"
              id="email"
              placeholder="founder@studio.com"
              {...form.register("email")}
            />
            {form.formState.errors.email ? (
              <p className="text-sm text-destructive">
                {form.formState.errors.email.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              autoComplete={
                mode === "sign-in" ? "current-password" : "new-password"
              }
              id="password"
              placeholder="Minimum 8 characters"
              type="password"
              {...form.register("password")}
            />
            {form.formState.errors.password ? (
              <p className="text-sm text-destructive">
                {form.formState.errors.password.message}
              </p>
            ) : null}
          </div>
          <Button
            className="w-full"
            disabled={authMutation.isPending}
            type="submit"
          >
            {authMutation.isPending ? (
              <LoaderCircle className="animate-spin" />
            ) : null}
            {copy.cta}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            <button
              className="font-medium text-foreground underline underline-offset-4"
              onClick={() =>
                setMode((current) =>
                  current === "sign-in" ? "sign-up" : "sign-in",
                )
              }
              type="button"
            >
              {copy.toggle}
            </button>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

