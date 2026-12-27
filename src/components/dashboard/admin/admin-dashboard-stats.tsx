
import {
  Users,
  UserRound,
  Truck,
  ShieldCheck,
  ClipboardList,
  Activity,
  CircleCheck,
  CircleX,
  Ban,
  Wallet,
  Recycle,
  ClipboardCheck,
  CreditCard,
  Banknote,
  Layers,
  MapPin,
  Building2,
  TriangleAlert,
} from "lucide-react";

import { StatCard } from "@/components/shared/stat-card";

import {
  formatNumber,
  formatCurrency,
} from "@/lib/formatters";

import type {
  UserDashboardStats,
  RequestDashboardStats,
  FinancialDashboardStats,
  AdminResourceDashboardStats,
  ResourceDashboardStats,
} from "@/types/dashboard";

// =====================================
// Administrator Dashboard Stats Props
// =====================================

interface AdminDashboardStatsProps {
  users: UserDashboardStats;

  requests: RequestDashboardStats;

  financial: FinancialDashboardStats;

  resources: AdminResourceDashboardStats;
}

// =====================================
// Resource Summary Description
// =====================================

function getResourceDescription(
  resource: ResourceDashboardStats
): string {
  return `${formatNumber(
    resource.active
  )} active · ${formatNumber(
    resource.inactive
  )} inactive`;
}

// =====================================
// Administrator Dashboard Statistics
// =====================================

export function AdminDashboardStats({
  users,
  requests,
  financial,
  resources,
}: AdminDashboardStatsProps) {
  return (
    <div className="space-y-8">

      {/* Platform User Statistics */}

      <section
        aria-labelledby="admin-user-stats-heading"
        className="space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="admin-user-stats-heading"
            className="text-xl font-bold tracking-tight"
          >
            Platform overview
          </h2>

          <p className="text-sm text-muted-foreground">
            Monitor registered users and platform
            account distribution.
          </p>
        </div>

        <div
          className="
            grid gap-4 sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          <StatCard
            title="Total Users"
            value={formatNumber(
              users.totalUsers
            )}
            description="All registered platform accounts"
            icon={<Users />}
            tone="default"
          />

          <StatCard
            title="Customers"
            value={formatNumber(
              users.roleBreakdown.customer
            )}
            description="Registered customer accounts"
            icon={<UserRound />}
            tone="info"
          />

          <StatCard
            title="Operators"
            value={formatNumber(
              users.roleBreakdown.operator
            )}
            description="Registered collection operators"
            icon={<Truck />}
            tone="success"
          />

          <StatCard
            title="Administrators"
            value={formatNumber(
              users.roleBreakdown.admin
            )}
            description="Administrative platform accounts"
            icon={<ShieldCheck />}
            tone="default"
          />
        </div>

        {/* User Data Integrity Warning */}

        {(users.unknownRoleUsers > 0 ||
          users.unknownAccountStatusUsers > 0) && (
          <div
            role="alert"
            className="
              flex items-start gap-3
              rounded-xl border border-amber-500/25
              bg-warning-muted p-4
            "
          >
            <TriangleAlert
              className="
                mt-0.5 size-5 shrink-0
                text-warning
              "
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">
                Account data requires attention
              </p>

              <p
                className="
                  text-xs leading-relaxed
                  text-muted-foreground
                "
              >
                {formatNumber(
                  users.unknownRoleUsers
                )}{" "}
                accounts have unknown roles and{" "}
                {formatNumber(
                  users.unknownAccountStatusUsers
                )}{" "}
                accounts have unknown account
                statuses. These counts may overlap.
              </p>
            </div>
          </div>
        )}

        {/* Account Status Distribution */}

        <div
          className="
            space-y-4 rounded-2xl
            border bg-card p-5 sm:p-6
          "
        >
          <div className="space-y-1">
            <h3 className="font-semibold">
              Account status distribution
            </h3>

            <p className="text-sm text-muted-foreground">
              Current account status across the platform.
            </p>
          </div>

          <div
            className="
              grid gap-3 sm:grid-cols-2
              xl:grid-cols-4
            "
          >
            {Object.entries(
              users.accountStatusBreakdown
            ).map(([status, count]) => (
              <div
                key={status}
                className="
                  space-y-2 rounded-xl
                  border bg-muted/30 p-4
                "
              >
                <p
                  className="
                    text-sm capitalize
                    text-muted-foreground
                  "
                >
                  {status.replace(/_/g, " ")}
                </p>

                <p
                  className="
                    text-2xl font-bold
                    tabular-nums
                  "
                >
                  {formatNumber(count)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Request Statistics */}

      <section
        aria-labelledby="admin-request-stats-heading"
        className="space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="admin-request-stats-heading"
            className="text-xl font-bold tracking-tight"
          >
            Collection operations
          </h2>

          <p className="text-sm text-muted-foreground">
            Monitor the complete collection request
            lifecycle across the platform.
          </p>
        </div>

        <div
          className="
            grid gap-4 sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          <StatCard
            title="Total Requests"
            value={formatNumber(
              requests.totalRequests
            )}
            description="All collection requests"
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
            title="Rejected Requests"
            value={formatNumber(
              requests.rejectedRequests
            )}
            description="Requests rejected during review"
            icon={<CircleX />}
            tone="default"
          />

          <StatCard
            title="Cancelled Requests"
            value={formatNumber(
              requests.cancelledRequests
            )}
            description="Cancelled collection requests"
            icon={<Ban />}
            tone="default"
          />

          <StatCard
            title="Awaiting Payment"
            value={formatNumber(
              requests.awaitingPaymentRequests
            )}
            description="Requests awaiting customer payment"
            icon={<Wallet />}
            tone="warning"
          />

          <StatCard
            title="Pending Recycling"
            value={formatNumber(
              requests.pendingRecyclingRequests
            )}
            description="Requests awaiting recycling"
            icon={<Recycle />}
            tone="info"
          />

          <StatCard
            title="Pending Completion"
            value={formatNumber(
              requests.pendingCompletionRequests
            )}
            description="Requests awaiting final completion"
            icon={<ClipboardCheck />}
            tone="warning"
          />
        </div>
      </section>

      {/* Financial Statistics */}

      <section
        aria-labelledby="admin-financial-heading"
        className="space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="admin-financial-heading"
            className="text-xl font-bold tracking-tight"
          >
            Financial overview
          </h2>

          <p className="text-sm text-muted-foreground">
            Monitor successful payments and collected
            payment amounts.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard
            title="Total Paid Amount"
            value={formatCurrency(
              financial.totalPaidAmount
            )}
            description="Total amount from successful payments"
            icon={<Banknote />}
            tone="success"
          />

          <StatCard
            title="Successful Payments"
            value={formatNumber(
              financial.successfulPayments
            )}
            description="Successfully recorded payments"
            icon={<CreditCard />}
            tone="info"
          />
        </div>
      </section>

      {/* Platform Resource Statistics */}

      <section
        aria-labelledby="admin-resource-heading"
        className="space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="admin-resource-heading"
            className="text-xl font-bold tracking-tight"
          >
            Platform resources
          </h2>

          <p className="text-sm text-muted-foreground">
            Monitor the availability of categories,
            service areas, and recycling facilities.
          </p>
        </div>

        <div
          className="
            grid gap-4 sm:grid-cols-2
            xl:grid-cols-3
          "
        >
          <StatCard
            title="Waste Categories"
            value={formatNumber(
              resources.wasteCategories.total
            )}
            description={getResourceDescription(
              resources.wasteCategories
            )}
            icon={<Layers />}
            tone="default"
          />

          <StatCard
            title="Service Areas"
            value={formatNumber(
              resources.serviceAreas.total
            )}
            description={getResourceDescription(
              resources.serviceAreas
            )}
            icon={<MapPin />}
            tone="info"
          />

          <StatCard
            title="Recycling Centers"
            value={formatNumber(
              resources.recyclingCenters.total
            )}
            description={getResourceDescription(
              resources.recyclingCenters
            )}
            icon={<Building2 />}
            tone="success"
          />
        </div>
      </section>
    </div>
  );
}
