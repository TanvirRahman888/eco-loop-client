
"use client";

import type {
  ReactNode,
} from "react";

import {
  QueryClientProvider,
} from "@tanstack/react-query";

import {
  ReactQueryDevtools,
} from "@tanstack/react-query-devtools";

import {
  getQueryClient,
} from "@/lib/query/query-client";

import {
  ENV,
} from "@/config/env";

// =====================================
// Provider Properties
// =====================================

interface QueryProviderProps {
  children: ReactNode;
}

// =====================================
// Query Provider
// =====================================

export function QueryProvider({
  children,
}: QueryProviderProps) {
  const queryClient =
    getQueryClient();

  return (
    <QueryClientProvider
      client={queryClient}
    >
      {children}

      {ENV.isDevelopment && (
        <ReactQueryDevtools
          initialIsOpen={false}
          buttonPosition="bottom-right"
        />
      )}
    </QueryClientProvider>
  );
}
