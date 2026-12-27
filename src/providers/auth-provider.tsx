"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { useQueryClient } from "@tanstack/react-query";

import { authClient } from "@/lib/auth/auth-client";

import {
  restoreAuthSession,
  resetApiAuthentication,
  signOutSession,
} from "@/lib/auth/auth-session";

import { clearProtectedQueries } from "@/lib/query/query-client";

import { getApiErrorMessage } from "@/lib/api/error-message";

import { isApiError } from "@/lib/api/errors";

import type { AuthState, CurrentUser } from "@/types/auth";

import type { ProtectedQueryScope } from "@/lib/query/query-keys";

import { AUTH_EVENTS } from "@/lib/auth/auth-events";

import { clearPendingPaymentReference } from "@/lib/payments/pending-payment-storage";

// =====================================
// Authentication Context Contract
// =====================================

export interface AuthContextValue extends AuthState {
  isAuthenticated: boolean;

  isLoading: boolean;

  scope: ProtectedQueryScope | null;

  refreshSession: () => Promise<CurrentUser | null>;

  logout: () => Promise<void>;
}

// =====================================
// Authentication Context
// =====================================

export const AuthContext = createContext<AuthContextValue | null>(null);

// =====================================
// Initial Authentication State
// =====================================

const INITIAL_STATE: AuthState = {
  status: "loading",

  user: null,

  error: null,
};

// =====================================
// Provider Properties
// =====================================

interface AuthProviderProps {
  children: ReactNode;
}

// =====================================
// Authentication Provider
// =====================================

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();

  const [state, setState] = useState<AuthState>(INITIAL_STATE);

  const session = authClient.useSession();

  const generation = useRef(0);

  const signingOut = useRef(false);

  const logoutBlocked = useRef(false);

  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const unauthorizedRecovery = useRef(false);

  // ===================================
  // Restore and Verify Session
  // ===================================

  const refreshSession = useCallback((): Promise<CurrentUser | null> => {
    if (signingOut.current || logoutBlocked.current) {
      return Promise.resolve(null);
    }

    const currentGeneration = ++generation.current;

    setState(INITIAL_STATE);

    resetApiAuthentication();

    const operation = queue.current
      .catch(() => undefined)
      .then(async () => {
        if (currentGeneration !== generation.current) {
          return null;
        }

        await clearProtectedQueries(queryClient);

        if (currentGeneration !== generation.current) {
          return null;
        }

        try {
          const user = await restoreAuthSession();

          if (currentGeneration !== generation.current) {
            resetApiAuthentication();

            return null;
          }

          if (!user || user.accountStatus !== "ACTIVE") {
            resetApiAuthentication();

            setState({
              status: "unauthenticated",
              user: null,
              error: null,
            });

            return null;
          }

          logoutBlocked.current = false;

          setState({
            status: "authenticated",
            user,
            error: null,
          });

          return user;
        } catch (error: unknown) {
          if (currentGeneration !== generation.current) {
            return null;
          }

          resetApiAuthentication();

          if (
            isApiError(error) &&
            (error.status === 401 || error.status === 403)
          ) {
            setState({
              status: "unauthenticated",
              user: null,
              error: null,
            });

            return null;
          }

          setState({
            status: "error",
            user: null,
            error:
              "Your session could not be verified. Please retry authentication before continuing.",
          });

          return null;
        }
      });

    queue.current = operation;

    return operation;
  }, [queryClient]);

  // =====================================
  // Unauthorized Session Recovery
  // =====================================

  useEffect(() => {
    function handleUnauthorized() {
      if (
        signingOut.current ||
        logoutBlocked.current ||
        unauthorizedRecovery.current
      ) {
        return;
      }

      unauthorizedRecovery.current = true;

      queueMicrotask(() => {
        void refreshSession().finally(() => {
          unauthorizedRecovery.current = false;
        });
      });
    }

    window.addEventListener(AUTH_EVENTS.unauthorized, handleUnauthorized);

    return () => {
      window.removeEventListener(AUTH_EVENTS.unauthorized, handleUnauthorized);
    };
  }, [refreshSession]);

  // ===================================
  // Observe Better Auth Session
  // ===================================

  const sessionId = session.data?.session.id;

  const sessionUserId = session.data?.user.id;

  useEffect(() => {
    if (session.isPending || signingOut.current || logoutBlocked.current) {
      return;
    }

    // Defer state updates outside the
    // immediate effect execution.

    let cancelled = false;

    queueMicrotask(() => {
      if (!cancelled) {
        void refreshSession();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [session.isPending, sessionId, sessionUserId, refreshSession]);

  // ===================================
  // Logout
  // ===================================

  const logout = useCallback(async (): Promise<void> => {
    if (signingOut.current) {
      return;
    }

    const departingUserId = state.user?.userId ?? sessionUserId;

    signingOut.current = true;

    logoutBlocked.current = true;

    ++generation.current;

    resetApiAuthentication();

    setState(INITIAL_STATE);

    const operation = queue.current
      .catch(() => undefined)
      .then(async () => {
        await clearProtectedQueries(queryClient);

        try {
          await signOutSession();

          // Remove only the checkout reference
          // associated with the departing user.

          if (departingUserId) {
            clearPendingPaymentReference(departingUserId);
          }

          logoutBlocked.current = false;

          setState({
            status: "unauthenticated",
            user: null,
            error: null,
          });
        } catch (error: unknown) {
          setState({
            status: "error",
            user: null,
            error: getApiErrorMessage(error),
          });

          throw error;
        } finally {
          resetApiAuthentication();

          signingOut.current = false;
        }
      });

    queue.current = operation;

    await operation;
  }, [queryClient, state.user?.userId, sessionUserId]);

  // ===================================
  // Protected Query Scope
  // ===================================

  const scope = useMemo<ProtectedQueryScope | null>(() => {
    if (
      state.status !== "authenticated" ||
      !state.user ||
      session.isPending ||
      sessionUserId !== state.user.userId
    ) {
      return null;
    }

    return {
      userId: state.user.userId,

      role: state.user.role,
    };
  }, [state.status, state.user, session.isPending, sessionUserId]);

  // ===================================
  // Authentication Context Value
  // ===================================

  const value = useMemo<AuthContextValue>(() => {
    const isTransitioning = state.status === "authenticated" && !scope;

    const visibleState: AuthState = isTransitioning ? INITIAL_STATE : state;

    return {
      ...visibleState,

      isAuthenticated:
        visibleState.status === "authenticated" && scope !== null,

      isLoading: visibleState.status === "loading",

      scope,

      refreshSession,

      logout,
    };
  }, [state, scope, refreshSession, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
