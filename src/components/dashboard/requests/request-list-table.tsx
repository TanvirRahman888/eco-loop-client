import Link from "next/link";

import {
  ArrowUpRight,
  MapPin,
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
  RequestListCard,
} from "@/components/dashboard/requests/request-list-card";

import {
  formatCurrency,
  formatDate,
  formatWeight,
} from "@/lib/formatters";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Request List Table Properties
// =====================================

interface RequestListTableProps {
  requests: readonly CollectionRequest[];

  getDetailHref: (id: string) => string;

  showCustomer?: boolean;
}

// =====================================
// Request List Table
// =====================================

export function RequestListTable({
  requests,
  getDetailHref,
  showCustomer = false,
}: RequestListTableProps) {
  return (
    <div className="min-w-0">

      {/* Desktop Request Table */}

      <div className="hidden overflow-hidden rounded-2xl border bg-card shadow-sm xl:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="pl-5">
                Request
              </TableHead>

              {showCustomer && (
                <TableHead>
                  Customer
                </TableHead>
              )}

              <TableHead>
                Status
              </TableHead>

              <TableHead>
                Pickup
              </TableHead>

              <TableHead>
                Weight
              </TableHead>

              <TableHead>
                Collection Fee
              </TableHead>

              <TableHead className="pr-5 text-right">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {requests.map((request) => {
              const detailHref =
                getDetailHref(request._id);

              const weight =
                request.pricing.totalActualWeight ??
                request.pricing.totalEstimatedWeight;

              const fee =
                request.pricing.finalFee ??
                request.pricing.estimatedFee;

              return (
                <TableRow key={request._id}>

                  {/* Request Information */}

                  <TableCell className="py-5 pl-5">
                    <div className="space-y-1.5">
                      <Link
                        href={detailHref}
                        className="font-semibold hover:text-primary hover:underline"
                      >
                        {request.requestNumber}
                      </Link>

                      <p className="text-xs text-muted-foreground">
                        {formatDate(request.createdAt)}
                      </p>

                      <p className="max-w-44 truncate text-xs text-muted-foreground">
                        {request.items
                          .map(
                            (item) =>
                              item.categoryName
                          )
                          .join(", ") || "—"}
                      </p>
                    </div>
                  </TableCell>

                  {/* Optional Customer Column */}

                  {showCustomer && (
                    <TableCell>
                      <div className="max-w-44 space-y-1">
                        <p className="truncate text-sm font-medium">
                          {request.customer.name}
                        </p>

                        <p className="truncate text-xs text-muted-foreground">
                          {request.customer.email}
                        </p>
                      </div>
                    </TableCell>
                  )}

                  {/* Request Statuses */}

                  <TableCell>
                    <div className="flex flex-col items-start gap-2">
                      <StatusBadge
                        kind="request"
                        status={request.status}
                      />

                      <StatusBadge
                        kind="payment"
                        status={request.paymentStatus}
                      />

                      <StatusBadge
                        kind="processing"
                        status={request.processingStatus}
                      />
                    </div>
                  </TableCell>

                  {/* Pickup Information */}

                  <TableCell>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        <MapPin
                          className="size-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />

                        <span className="text-sm font-medium">
                          {request.pickup.areaName}
                        </span>
                      </div>

                      <p className="text-xs text-muted-foreground">
                        {request.pickup.city}
                      </p>

                      <p className="text-sm">
                        {formatDate(
                          request.schedule.confirmedDate ??
                            request.pickup.preferredDate
                        )}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {request.schedule.confirmedDate
                          ? "Confirmed"
                          : "Preferred"}
                        {" · "}
                        {request.schedule.confirmedTimeSlot ??
                          request.pickup.preferredTimeSlot}
                      </p>
                    </div>
                  </TableCell>

                  {/* Weight */}

                  <TableCell>
                    <div className="space-y-1">
                      <p className="font-medium tabular-nums">
                        {formatWeight(weight)}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {request.pricing.totalActualWeight !== null
                          ? "Actual"
                          : "Estimated"}
                      </p>
                    </div>
                  </TableCell>

                  {/* Collection Fee */}

                  <TableCell>
                    <div className="space-y-1">
                      <p className="font-semibold text-primary tabular-nums">
                        {formatCurrency(fee)}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {request.pricing.finalFee !== null
                          ? "Final"
                          : "Estimated"}
                      </p>
                    </div>
                  </TableCell>

                  {/* Request Details */}

                  <TableCell className="pr-5 text-right">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="rounded-lg"
                    >
                      <Link
                        href={detailHref}
                        aria-label={`View request ${request.requestNumber}`}
                      >
                        Details

                        <ArrowUpRight
                          className="size-3.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>
                  </TableCell>

                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Mobile And Tablet Cards */}

      <div className="grid gap-4 md:grid-cols-2 xl:hidden">
        {requests.map((request) => (
          <RequestListCard
            key={request._id}
            request={request}
            detailHref={
              getDetailHref(request._id)
            }
            showCustomer={showCustomer}
          />
        ))}
      </div>

    </div>
  );
}