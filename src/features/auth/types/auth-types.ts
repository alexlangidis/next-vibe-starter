import type { Session } from "@supabase/supabase-js";

import type { AuthSchema } from "@/features/auth/schemas/auth-schema";

export type AuthMode = "sign-in" | "sign-up";

export type AuthCredentials = AuthSchema;

export type AuthMutationResult = {
  message: string;
  session: Session | null;
};
