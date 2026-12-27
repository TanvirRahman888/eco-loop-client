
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
  AdminDashboardHeader,
} from "@/components/dashboard/admin/admin-dashboard-header";

import {
  AdminDashboardStats,
} from "@/components/dashboard/admin/admin-dashboard-stats";

import {
  AdminQuickActions,
} from "@/components/dashboard/admin/admin-quick-actions";

import {
  AdminDashboardSkeleton,
} from "@/components/dashboard/admin/admin-dashboard-skeleton";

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
  useAdminDashboard,
} from "@/hooks/queries/use-dashboard";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  AdminDashboardData,
} from "@/types/dashboard";

import { ROUTES } from "@/config/routes";

// =====================================
// Administrator Dashboard Content Props
// =====================================

interface AdminDashboardContentProps {
  scope: ProtectedQueryScope;

  name: string;
}

// =====================================
// Basic Dashboard Response Validation
// =====================================

function isValidAdminDashboard(
  data: AdminDashboardData | null | undefined
): data is AdminDashboardData {
  return Boolean(
    data &&
      data.role === "admin" &&
      data.requests &&
      data.requests.statusBreakdown &&
      data.users &&
      data.users.roleBreakdown &&
      data.users.accountStatusBreakdown &&
      data.financial &&
      data.financial.currency === "BDT" &&
      data.resources &&
      data.resources.wasteCategories &&
      data.resources.serviceAreas &&
      data.resources.recyclingCenters &&
      data.environmentalImpact &&
      Array.isArray(data.recentRequests)
  );
}

// =====================================
// Administrator Dashboard Content
// =====================================

function AdminDashboardContent({
  scope,
  name,
}: AdminDashboardContentProps) {
  const query =
    useAdminDashboard(scope, 5);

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
    return <AdminDashboardSkeleton />;
  }

  // ===================================
  // Pending Connection
  // ===================================

  if (state.status === "pending") {
    return (
      <ErrorState
        title="Waiting for connection"
        description="The administrator dashboard will load when a connection becomes available."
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
        title="Unable to load administrator dashboard"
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
        description="No administrator dashboard information was returned."
        action={
          <Button
            type="button"
            disabled={query.isFetching}
            onClick={refreshDashboard}
          >
            Refresh Dashboard
          </Button>
        }
      />
    );
  }

  const data = state.data;

  // ===================================
  // Dashboard Response Validation
  // ===================================

  if (!isValidAdminDashboard(data)) {
    return (
      <ErrorState
        title="Invalid administrator dashboard response"
        description="The information returned by the server could not be displayed."
        action={
          <Button
            type="button"
            disabled={query.isFetching}
            onClick={refreshDashboard}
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

      {/* Administrator Welcome Header */}

      <AdminDashboardHeader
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
              className="
                mt-0.5 size-5 shrink-0
                text-warning
              "
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">
                Dashboard refresh unsuccessful
              </p>

              <p
                className="
                  text-xs leading-relaxed
                  text-muted-foreground
                "
              >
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

      {/* Administrative Quick Navigation */}

      <AdminQuickActions />

      {/* Administrative Statistics */}

      <AdminDashboardStats
        users={data.users}
        requests={data.requests}
        financial={data.financial}
        resources={data.resources}
      />

      {/* Collection Request Status Distribution */}

      <RequestStatusOverview
        requests={data.requests}
      />

      {/* System-Wide Environmental Impact */}

      <EnvironmentalImpact
        impact={data.environmentalImpact}
      />

      {/* Recent Collection Requests */}

      <RecentRequestsTable
        requests={data.recentRequests}
        viewAllHref={ROUTES.admin.requests}
        getDetailHref={
          ROUTES.admin.requestDetail
        }
      />
    </div>
  );
}

// =====================================
// Authenticated Administrator Dashboard
// =====================================

export function AdminDashboard() {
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
    return <AdminDashboardSkeleton />;
  }

  // ===================================
  // Validate Protected Admin Scope
  // ===================================

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "admin" ||
    scope.role !== "admin" ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Administrator account required"
        description="A verified administrator session is required to access this dashboard."
      />
    );
  }

  // ===================================
  // Authenticated Dashboard
  // ===================================

  return (
    <AdminDashboardContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
      name={user.name}
    />
  );
}
