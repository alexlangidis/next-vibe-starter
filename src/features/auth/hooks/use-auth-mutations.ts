"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authSessionQueryKey } from "@/features/auth/hooks/use-auth-session";
import { authenticate, signOut } from "@/features/auth/services/auth-service";
import type {
  AuthCredentials,
  AuthMode,
} from "@/features/auth/types/auth-types";

export function useAuthMutation(mode: AuthMode) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: AuthCredentials) => authenticate(mode, credentials),
    onSuccess: (result) => {
      void queryClient.setQueryData(authSessionQueryKey, result.session);
    },
  });
}

export function useSignOutMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      void queryClient.setQueryData(authSessionQueryKey, null);
    },
  });
}
