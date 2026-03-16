"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

import {
  getSession,
  subscribeToAuthChanges,
} from "@/features/auth/services/auth-service";
import { env } from "@/lib/env";

export const authSessionQueryKey = ["auth", "session"] as const;

export function useAuthSession() {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!env.hasSupabase) {
      return;
    }

    return subscribeToAuthChanges((session) => {
      void queryClient.setQueryData(authSessionQueryKey, session);
    });
  }, [queryClient]);

  return useQuery({
    queryKey: authSessionQueryKey,
    queryFn: getSession,
    enabled: env.hasSupabase,
  });
}
