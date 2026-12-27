import {
  ClipboardList,
  Activity,
  CircleCheck,
  Wallet,
  BellRing,
  Recycle,
} from "lucide-react";

import {
  StatCard,
} from "@/components/shared/stat-card";

import {
  formatNumber,
} from "@/lib/formatters";

import type {
  RequestDashboardStats,
} from "@/types/dashboard";

// =====================================
// Customer Dashboard Statistics Props
// =====================================

interface CustomerDashboardStatsProps {
  requests: RequestDashboardStats;

  unreadNotifications: number;
}

// =====================================
// Customer Dashboard Statistics
// =====================================

export function CustomerDashboardStats({
  requests,
  unreadNotifications,
}: CustomerDashboardStatsProps) {
  return (
    <section
      aria-labelledby="customer-stats-heading"
      className="space-y-4"
    >
      <div className="space-y-1">
        <h2
          id="customer-stats-heading"
          className="text-xl font-bold tracking-tight"
        >
          Collection overview
        </h2>

        <p className="text-sm text-muted-foreground">
          A summary of your waste collection
          activity and pending actions.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="Total Requests"
          value={formatNumber(
            requests.totalRequests
          )}
          description="All your collection requests"
          icon={<ClipboardList />}
          tone="default"
        />

        <StatCard
          title="Active Requests"
          value={formatNumber(
            requests.activeRequests
          )}
          description="Requests currently in progress"
          icon={<Activity />}
          tone="info"
        />

        <StatCard
          title="Completed Requests"
          value={formatNumber(
            requests.completedRequests
          )}
          description="Successfully completed collections"
          icon={<CircleCheck />}
          tone="success"
        />

        <StatCard
          title="Awaiting Payment"
          value={formatNumber(
            requests.awaitingPaymentRequests
          )}
          description="Requests awaiting collection payment"
          icon={<Wallet />}
          tone="warning"
        />

        <StatCard
          title="Pending Recycling"
          value={formatNumber(
            requests.pendingRecyclingRequests
          )}
          description="Requests awaiting recycling processing"
          icon={<Recycle />}
          tone="info"
        />

        <StatCard
          title="Unread Notifications"
          value={formatNumber(
            unreadNotifications
          )}
          description="New updates about your collections"
          icon={<BellRing />}
          tone="default"
        />

      </div>
    </section>
  );
}