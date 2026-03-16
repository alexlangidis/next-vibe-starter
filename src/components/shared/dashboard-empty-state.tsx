import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type DashboardEmptyStateProps = {
  email: string;
};

export function DashboardEmptyState({ email }: DashboardEmptyStateProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Protected route confirmed</CardTitle>
        <CardDescription>
          You are signed in as {email}. This starter route is ready for your
          first authenticated feature.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-2xl border border-dashed border-border/80 bg-muted/40 p-6 text-sm text-muted-foreground">
          No dashboard data yet. Add projects, billing, profile, or onboarding
          features using the same service and hook patterns shown in auth.
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/">Back to homepage</Link>
          </Button>
          <Button asChild variant="outline">
            <a href="#next-steps">View next steps</a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
