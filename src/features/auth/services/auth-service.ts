import type { AuthChangeEvent, Session } from "@supabase/supabase-js";

import type {
  AuthCredentials,
  AuthMode,
  AuthMutationResult,
} from "@/features/auth/types/auth-types";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export async function getSession(): Promise<Session | null> {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw new Error(error.message);
  }

  return data.session;
}

export async function authenticate(
  mode: AuthMode,
  credentials: AuthCredentials,
): Promise<AuthMutationResult> {
  const supabase = getSupabaseBrowserClient();

  if (mode === "sign-up") {
    const { data, error } = await supabase.auth.signUp(credentials);

    if (error) {
      throw new Error(error.message);
    }

    return {
      message: data.session
        ? "Account created. You are signed in."
        : "Account created. Check your inbox to confirm your email.",
      session: data.session,
    };
  }

  const { data, error } = await supabase.auth.signInWithPassword(credentials);

  if (error) {
    throw new Error(error.message);
  }

  return {
    message: "Signed in successfully.",
    session: data.session,
  };
}

export async function signOut(): Promise<void> {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }
}

export function subscribeToAuthChanges(
  callback: (session: Session | null) => void,
) {
  const supabase = getSupabaseBrowserClient();

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange(
    (_event: AuthChangeEvent, session: Session | null) => {
    callback(session);
    },
  );

  return () => subscription.unsubscribe();
}
