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
  CustomerDashboardHeader,
} from "@/components/dashboard/customer/customer-dashboard-header";

import {
  CustomerDashboardStats,
} from "@/components/dashboard/customer/customer-dashboard-stats";

import {
  CustomerQuickActions,
} from "@/components/dashboard/customer/customer-quick-actions";

import {
  CustomerPaymentSummary,
} from "@/components/dashboard/customer/customer-payment-summary";

import {
  CustomerDashboardSkeleton,
} from "@/components/dashboard/customer/customer-dashboard-skeleton";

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
  useCustomerDashboard,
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
// Customer Dashboard Content Props
// =====================================

interface CustomerDashboardContentProps {
  scope: ProtectedQueryScope;

  name: string;
}

// =====================================
// Customer Dashboard Content
// =====================================

function CustomerDashboardContent({
  scope,
  name,
}: CustomerDashboardContentProps) {
  const query =
    useCustomerDashboard(scope, 5);

  const state =
    resolveQueryState(query);

  function refreshDashboard() {
    if (!query.isFetching) {
      void query.refetch();
    }
  }

  // ===================================
  // Initial Loading
  // ===================================

  if (state.status === "loading") {
    return <CustomerDashboardSkeleton />;
  }

  // ===================================
  // Pending Connection
  // ===================================

  if (state.status === "pending") {
    return (
      <ErrorState
        title="Waiting for connection"
        description="Your dashboard will load when a connection becomes available."
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching}
            onClick={refreshDashboard}
          >
            <RefreshCw className="size-4" />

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
            disabled={!state.canRetry}
            onClick={refreshDashboard}
          >
            <RefreshCw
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
        description="No dashboard information was returned."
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
    data.role !== "customer" ||
    !data.requests ||
    !data.requests.statusBreakdown ||
    !data.environmentalImpact ||
    !data.financial ||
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

      <CustomerDashboardHeader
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

      {/* Collection Statistics */}

      <CustomerDashboardStats
        requests={data.requests}
        unreadNotifications={
          data.unreadNotifications
        }
      />

      {/* Quick Navigation */}

      <CustomerQuickActions />

      {/* Request Distribution And Payments */}

      <div className="grid items-start gap-5 xl:grid-cols-2">

        <RequestStatusOverview
          requests={data.requests}
        />

        <CustomerPaymentSummary
          financial={data.financial}
        />

      </div>

      {/* Environmental Impact */}

      <EnvironmentalImpact
        impact={data.environmentalImpact}
      />

      {/* Recent Requests */}

      <RecentRequestsTable
        requests={data.recentRequests}
        viewAllHref={ROUTES.customer.requests}
        getDetailHref={
          ROUTES.customer.requestDetail
        }
        createRequestHref={
          ROUTES.customer.createRequest
        }
      />

    </div>
  );
}

// =====================================
// Authenticated Customer Dashboard
// =====================================

export function CustomerDashboard() {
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
    return <CustomerDashboardSkeleton />;
  }

  // ===================================
  // Validate Protected Customer Scope
  // ===================================

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "customer" ||
    scope.role !== "customer" ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Customer account required"
        description="A verified customer session is required to access this dashboard."
      />
    );
  }

  return (
    <CustomerDashboardContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
      name={user.name}
    />
  );
}