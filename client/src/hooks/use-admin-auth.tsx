import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface AdminAuthState {
  isAdmin: boolean;
}

export function useAdminAuth() {
  const queryClient = useQueryClient();
  
  const { data: authState, isLoading } = useQuery<AdminAuthState>({
    queryKey: ["/api/admin/check"],
    retry: false,
  });

  const loginMutation = useMutation({
    mutationFn: async (password: string) => {
      await apiRequest("POST", "/api/admin/login", { password });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/check"] });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/admin/logout", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/check"] });
    },
  });

  return {
    isAdmin: authState?.isAdmin || false,
    isLoading,
    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    loginError: loginMutation.error,
    isLoggingIn: loginMutation.isPending,
  };
}