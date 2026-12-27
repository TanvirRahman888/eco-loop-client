
"use client";

import {
  RefreshCw,
  CircleAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  OperatorDashboardHeader,
} from "@/components/dashboard/operator/operator-dashboard-header";

import {
  OperatorDashboardStats,
} from "@/components/dashboard/operator/operator-dashboard-stats";

import {
  OperatorQuickActions,
} from "@/components/dashboard/operator/operator-quick-actions";

import {
  OperatorDashboardSkeleton,
} from "@/components/dashboard/operator/operator-dashboard-skeleton";

import {
  RequestStatusOverview,
} from "@/components/dashboard/overview/request-status-overview";

import {
  EnvironmentalImpact,
} from "@/components/dashboard/overview/environmental-impact";

import {
  RecentRequestsTable,
} from "@/components/dashboard/overview/recent-requests-table";

import {
  useOperatorDashboard,
} from "@/hooks/queries/use-dashboard";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import { ROUTES } from "@/config/routes";

// =====================================
// Operator Dashboard Content Properties
// =====================================

interface OperatorDashboardContentProps {
  scope: ProtectedQueryScope;

  name: string;
}

// =====================================
// Operator Dashboard Content
// =====================================

function OperatorDashboardContent({
  scope,
  name,
}: OperatorDashboardContentProps) {
  const query =
    useOperatorDashboard(scope, 5);

  const state =
    resolveQueryState(query);

  // ===================================
  // Refresh Dashboard
  // ===================================

  function refreshDashboard() {
    if (!query.isFetching) {
      void query.refetch();
    }
  }

  // ===================================
  // Initial Loading
  // ===================================

  if (state.status === "loading") {
    return <OperatorDashboardSkeleton />;
  }

  // ===================================
  // Pending Connection
  // ===================================

  if (state.status === "pending") {
    return (
      <ErrorState
        title="Waiting for connection"
        description="Your operator dashboard will load when a connection becomes available."
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching}
            onClick={refreshDashboard}
          >
            <RefreshCw
              className="size-4"
              aria-hidden="true"
            />

            Try Again
          </Button>
        }
      />
    );
  }

  // ===================================
  // Initial API Error
  // ===================================

  if (state.status === "error") {
    return (
      <ErrorState
        title="Unable to load your dashboard"
        description={state.message}
        action={
          <Button
            type="button"
            disabled={
              !state.canRetry ||
              query.isFetching
            }
            onClick={refreshDashboard}
          >
            <RefreshCw
              aria-hidden="true"
              className={
                query.isFetching
                  ? "size-4 motion-safe:animate-spin"
                  : "size-4"
              }
            />

            {query.isFetching
              ? "Retrying..."
              : "Try Again"}
          </Button>
        }
      />
    );
  }

  // ===================================
  // Unexpected Empty Response
  // ===================================

  if (state.status === "empty") {
    return (
      <ErrorState
        title="Dashboard data unavailable"
        description="No operator dashboard information was returned."
        action={
          <Button
            type="button"
            onClick={refreshDashboard}
            disabled={query.isFetching}
          >
            Refresh Dashboard
          </Button>
        }
      />
    );
  }

  const data = state.data;

  // ===================================
  // Basic Response Role Validation
  // ===================================

  if (
    !data ||
    data.role !== "operator" ||
    !data.requests ||
    !data.requests.statusBreakdown ||
    !data.assignments ||
    !data.environmentalImpact ||
    !Array.isArray(data.recentRequests)
  ) {
    return (
      <ErrorState
        title="Invalid dashboard response"
        description="The information returned by the server could not be displayed."
        action={
          <Button
            type="button"
            onClick={refreshDashboard}
            disabled={query.isFetching}
          >
            Try Again
          </Button>
        }
      />
    );
  }

  // ===================================
  // Dashboard Rendering
  // ===================================

  return (
    <div className="min-w-0 space-y-8">

      {/* Dashboard Welcome Header */}

      <OperatorDashboardHeader
        name={name}
        generatedAt={data.generatedAt}
        isRefreshing={state.isRefreshing}
        onRefresh={refreshDashboard}
      />

      {/* Background Refresh Error */}

      {state.refreshError && (
        <div
          role="alert"
          className="
            flex flex-wrap items-center
            justify-between gap-3
            rounded-xl border
            border-amber-500/25
            bg-warning-muted p-4
          "
        >
          <div className="flex min-w-0 items-start gap-3">
            <CircleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">
                Dashboard refresh unsuccessful
              </p>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Previously loaded information
                is currently displayed.
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={query.isFetching}
            onClick={refreshDashboard}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Assignment Statistics */}

      <OperatorDashboardStats
        assignments={data.assignments}
        unreadNotifications={
          data.unreadNotifications
        }
      />

      {/* Quick Navigation */}

      <OperatorQuickActions />

      {/* Request Status Distribution */}

      <RequestStatusOverview
        requests={data.requests}
      />

      {/* Environmental Impact */}

      <EnvironmentalImpact
        impact={data.environmentalImpact}
      />

      {/* Recent Assigned Requests */}

      <RecentRequestsTable
        requests={data.recentRequests}
        viewAllHref={ROUTES.operator.requests}
        getDetailHref={
          ROUTES.operator.requestDetail
        }
      />

    </div>
  );
}

// =====================================
// Authenticated Operator Dashboard
// =====================================

export function OperatorDashboard() {
  const {
    user,
    scope,
    isAuthenticated,
    isLoading,
  } = useAuth();

  // ===================================
  // Authentication Loading
  // ===================================

  if (isLoading) {
    return <OperatorDashboardSkeleton />;
  }

  // ===================================
  // Validate Protected Operator Scope
  // ===================================

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "operator" ||
    scope.role !== "operator" ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Operator account required"
        description="A verified operator session is required to access this dashboard."
      />
    );
  }

  return (
    <OperatorDashboardContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
      name={user.name}
    />
  );
}
