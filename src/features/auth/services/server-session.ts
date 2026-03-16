import { redirect } from "next/navigation";

import { env } from "@/lib/env";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function getServerSession() {
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw new Error(error.message);
  }

  return data.session;
}

type RequireServerSessionOptions = {
  next?: string;
};

export async function requireServerSession(
  options: RequireServerSessionOptions = {},
) {
  const redirectTarget = options.next ?? "/dashboard";

  if (!env.hasSupabase) {
    redirect(`/sign-in?next=${encodeURIComponent(redirectTarget)}`);
  }

  const session = await getServerSession();

  if (!session?.user) {
    redirect(`/sign-in?next=${encodeURIComponent(redirectTarget)}`);
  }

  return session;
}
