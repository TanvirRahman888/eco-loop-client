import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  EmptyState,
} from "@/components/shared/empty-state";

import {
  formatCurrency,
  formatDate,
  formatWeight,
} from "@/lib/formatters";

import type {
  RecentDashboardRequest,
} from "@/types/dashboard";

// =====================================
// Recent Requests Table Properties
// =====================================

interface RecentRequestsTableProps {
  requests: readonly RecentDashboardRequest[];

  viewAllHref: string;

  getDetailHref: (id: string) => string;

  createRequestHref?: string;
}

// =====================================
// Recent Requests Table
// =====================================

export function RecentRequestsTable({
  requests,
  viewAllHref,
  getDetailHref,
  createRequestHref,
}: RecentRequestsTableProps) {
  return (
    <section
      aria-labelledby="recent-requests-heading"
      className="
        min-w-0 overflow-hidden
        rounded-2xl border bg-card
        shadow-sm
      "
    >
      {/* Section Heading */}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b p-5 sm:p-6">
        <div className="space-y-1">
          <h2
            id="recent-requests-heading"
            className="text-xl font-bold tracking-tight"
          >
            Recent collection requests
          </h2>

          <p className="text-sm text-muted-foreground">
            Your latest collection activity
          </p>
        </div>

        <Button
          asChild
          variant="outline"
          size="sm"
          className="rounded-xl"
        >
          <Link href={viewAllHref}>
            View All Requests

            <ArrowRight
              className="size-4"
              aria-hidden="true"
            />
          </Link>
        </Button>
      </div>

      {/* Empty State */}

      {requests.length === 0 ? (
        <div className="p-5 sm:p-6">
          <EmptyState
            title="No collection requests yet"
            description={
              createRequestHref
                ? "Submit your first collection request to start managing your waste responsibly."
                : "Recent collection requests will appear here when they become available."
            }
            icon={
              <ClipboardList className="size-7" />
            }
            action={
              createRequestHref ? (
                <Button asChild>
                  <Link href={createRequestHref}>
                    Create Collection Request

                    <ArrowRight
                      className="size-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              ) : undefined
            }
          />
        </div>
      ) : (
        <>
          {/* Desktop Table */}

          <div className="hidden lg:block">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/30">

                  <TableHead className="pl-6">
                    Request
                  </TableHead>

                  <TableHead>
                    Status
                  </TableHead>

                  <TableHead>
                    Payment
                  </TableHead>

                  <TableHead>
                    Weight
                  </TableHead>

                  <TableHead>
                    Collection Fee
                  </TableHead>

                  <TableHead>
                    Created
                  </TableHead>

                  <TableHead className="pr-6 text-right">
                    Action
                  </TableHead>

                </TableRow>
              </TableHeader>

              <TableBody>
                {requests.map((request) => (
                  <TableRow key={request._id}>

                    {/* Request Number */}

                    <TableCell className="py-4 pl-6">
                      <Link
                        href={getDetailHref(request._id)}
                        className="font-semibold hover:text-primary hover:underline"
                      >
                        {request.requestNumber}
                      </Link>
                    </TableCell>

                    {/* Request Status */}

                    <TableCell>
                      <StatusBadge
                        kind="request"
                        status={request.status}
                      />
                    </TableCell>

                    {/* Payment Status */}

                    <TableCell>
                      <StatusBadge
                        kind="payment"
                        status={request.paymentStatus}
                      />
                    </TableCell>

                    {/* Weight */}

                    <TableCell>
                      <div className="space-y-1">
                        <p className="text-sm font-medium tabular-nums">
                          {formatWeight(
                            request.actualWeight ??
                              request.estimatedWeight
                          )}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {request.actualWeight !== null
                            ? "Actual"
                            : "Estimated"}
                        </p>
                      </div>
                    </TableCell>

                    {/* Collection Fee */}

                    <TableCell>
                      <div className="space-y-1">
                        <p className="text-sm font-medium tabular-nums">
                          {formatCurrency(
                            request.finalFee ??
                              request.estimatedFee
                          )}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {request.finalFee !== null
                            ? "Final"
                            : "Estimated"}
                        </p>
                      </div>
                    </TableCell>

                    {/* Created Date */}

                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(
                        request.createdAt
                      )}
                    </TableCell>

                    {/* Action */}

                    <TableCell className="pr-6 text-right">
                      <Button
                        asChild
                        variant="ghost"
                        size="icon"
                      >
                        <Link
                          href={getDetailHref(request._id)}
                          aria-label={`View request ${request.requestNumber}`}
                        >
                          <ArrowUpRight
                            className="size-4"
                            aria-hidden="true"
                          />
                        </Link>
                      </Button>
                    </TableCell>

                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Request Cards */}

          <div className="space-y-4 p-4 lg:hidden">
            {requests.map((request) => (
              <article
                key={request._id}
                className="space-y-4 rounded-xl border bg-background p-4"
              >
                <div className="flex items-start justify-between gap-3">

                  <div className="min-w-0 space-y-1">
                    <Link
                      href={getDetailHref(request._id)}
                      className="wrap-break-word font-semibold hover:text-primary"
                    >
                      {request.requestNumber}
                    </Link>

                    <p className="text-xs text-muted-foreground">
                      {formatDate(
                        request.createdAt
                      )}
                    </p>
                  </div>

                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                  >
                    <Link
                      href={getDetailHref(request._id)}
                      aria-label={`View request ${request.requestNumber}`}
                    >
                      <ArrowUpRight
                        className="size-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>

                {/* Status Badges */}

                <div className="flex flex-wrap gap-2">
                  <StatusBadge
                    kind="request"
                    status={request.status}
                  />

                  <StatusBadge
                    kind="payment"
                    status={request.paymentStatus}
                  />
                </div>

                {/* Request Metrics */}

                <div className="grid grid-cols-2 gap-4 border-t pt-4">

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      {request.actualWeight !== null
                        ? "Actual weight"
                        : "Estimated weight"}
                    </p>

                    <p className="wrap-break-word text-sm font-semibold tabular-nums">
                      {formatWeight(
                        request.actualWeight ??
                          request.estimatedWeight
                      )}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      {request.finalFee !== null
                        ? "Final fee"
                        : "Estimated fee"}
                    </p>

                    <p className="wrap-break-word text-sm font-semibold tabular-nums">
                      {formatCurrency(
                        request.finalFee ??
                          request.estimatedFee
                      )}
                    </p>
                  </div>

                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}