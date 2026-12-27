
import {
  ClipboardList,
  Clock,
  CalendarDays,
  Truck,
  Wallet,
  Recycle,
  ClipboardCheck,
  CircleCheck,
  BellRing,
} from "lucide-react";

import {
  StatCard,
} from "@/components/shared/stat-card";

import {
  formatNumber,
} from "@/lib/formatters";

import type {
  OperatorAssignmentStats,
} from "@/types/dashboard";

// =====================================
// Operator Dashboard Statistics Props
// =====================================

interface OperatorDashboardStatsProps {
  assignments: OperatorAssignmentStats;

  unreadNotifications: number;
}

// =====================================
// Operator Dashboard Statistics
// =====================================

export function OperatorDashboardStats({
  assignments,
  unreadNotifications,
}: OperatorDashboardStatsProps) {
  return (
    <section
      aria-labelledby="operator-stats-heading"
      className="space-y-4"
    >
      <div className="space-y-1">
        <h2
          id="operator-stats-heading"
          className="text-xl font-bold tracking-tight"
        >
          Assignment overview
        </h2>

        <p className="text-sm text-muted-foreground">
          Monitor your assigned collections
          and operational responsibilities.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {/* Total Assigned Requests */}

        <StatCard
          title="Total Assigned Requests"
          value={formatNumber(
            assignments.totalAssignedRequests
          )}
          description="All requests assigned to you"
          icon={<ClipboardList />}
          tone="default"
        />

        {/* Pending Pickups */}

        <StatCard
          title="Pending Pickups"
          value={formatNumber(
            assignments.pendingPickups
          )}
          description="Approved requests awaiting scheduling"
          icon={<Clock />}
          tone="warning"
        />

        {/* Scheduled Pickups */}

        <StatCard
          title="Scheduled Pickups"
          value={formatNumber(
            assignments.scheduledPickups
          )}
          description="Collections scheduled for pickup"
          icon={<CalendarDays />}
          tone="info"
        />

        {/* Collected Requests */}

        <StatCard
          title="Collected Requests"
          value={formatNumber(
            assignments.collectedRequests
          )}
          description="Requests currently in collected status"
          icon={<Truck />}
          tone="info"
        />

        {/* Pending Payments */}

        <StatCard
          title="Pending Payments"
          value={formatNumber(
            assignments.pendingPayments
          )}
          description="Requests awaiting customer payment"
          icon={<Wallet />}
          tone="warning"
        />

        {/* Pending Recycling */}

        <StatCard
          title="Pending Recycling"
          value={formatNumber(
            assignments.pendingRecycling
          )}
          description="Requests awaiting recycling processing"
          icon={<Recycle />}
          tone="info"
        />

        {/* Pending Completion */}

        <StatCard
          title="Pending Completion"
          value={formatNumber(
            assignments.pendingCompletion
          )}
          description="Requests awaiting final completion"
          icon={<ClipboardCheck />}
          tone="warning"
        />

        {/* Completed Requests */}

        <StatCard
          title="Completed Requests"
          value={formatNumber(
            assignments.completedRequests
          )}
          description="Successfully completed collections"
          icon={<CircleCheck />}
          tone="success"
        />

        {/* Unread Notifications */}

        <StatCard
          title="Unread Notifications"
          value={formatNumber(
            unreadNotifications
          )}
          description="New updates about your assignments"
          icon={<BellRing />}
          tone="default"
        />

      </div>
    </section>
  );
}
