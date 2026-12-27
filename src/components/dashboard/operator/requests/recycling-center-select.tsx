"use client";

import { useState } from "react";

import {
  Building2,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  useOperatorRecyclingCenters,
} from "@/hooks/queries/use-operator-recycling-centers";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Recycling Center Select Properties
// =====================================

interface RecyclingCenterSelectProps {
  id: string;

  scope: ProtectedQueryScope;

  categoryId: string;

  value: string;

  required: boolean;

  disabled?: boolean;

  error?: string;

  onChange: (
    centerId: string
  ) => void;
}

// =====================================
// Recycling Center Selection
// =====================================

export function RecyclingCenterSelect({
  id,
  scope,
  categoryId,
  value,
  required,
  disabled = false,
  error,
  onChange,
}: RecyclingCenterSelectProps) {
  const [page, setPage] =
    useState(1);

  const [
    selectedCenterName,
    setSelectedCenterName,
  ] = useState("");

  const query =
    useOperatorRecyclingCenters(
      scope,

      {
        categoryId,

        page,

        limit: 20,

        sortBy: "name",

        sortOrder: "asc",
      },

      required
    );

  const centers =
    (query.data?.items ?? []).filter(
      (center) =>
        center.isActive &&
        center.acceptedCategories.includes(
          categoryId
        )
    );

  const selectedCenter =
    centers.find(
      (center) =>
        center._id === value
    );

  const pagination =
    query.data?.pagination;

  if (!required) {
    return (
      <div className="rounded-lg bg-muted/40 p-3">
        <p className="text-xs leading-relaxed text-muted-foreground">
          A recycling center is not
          required when recyclable
          weight is zero.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">

      <Label htmlFor={id}>
        Recycling center *
      </Label>

      <Select
        value={value}
        disabled={
          disabled ||
          query.isFetching ||
          query.isError
        }
        onValueChange={(centerId) => {
          const center =
            centers.find(
              (item) =>
                item._id === centerId
            );

          if (!center) {
            return;
          }

          setSelectedCenterName(
            center.name
          );

          onChange(centerId);
        }}
      >
        <SelectTrigger
          id={id}
          className="w-full"
          aria-invalid={
            Boolean(error)
          }
          aria-describedby={
            `${id}-help`
          }
        >
          <SelectValue
            placeholder={
              query.isFetching
                ? "Loading recycling centers..."
                : "Select a recycling center"
            }
          >
            {value
              ? selectedCenter?.name ||
                selectedCenterName ||
                "Selected recycling center"
              : undefined}
          </SelectValue>
        </SelectTrigger>

        <SelectContent>
          {centers.map((center) => (
            <SelectItem
              key={center._id}
              value={center._id}
            >
              {center.name} — {center.city}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {selectedCenter && (
        <div className="flex items-start gap-2 rounded-lg border p-3">
          <Building2
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />

          <div className="min-w-0 space-y-1">
            <p className="text-sm font-medium">
              {selectedCenter.name}
            </p>

            <p className="wrap-break-word text-xs text-muted-foreground">
              {selectedCenter.address},
              {" "}
              {selectedCenter.city}
            </p>
          </div>
        </div>
      )}

      {query.isError && (
        <div
          role="alert"
          className="space-y-2 rounded-lg bg-danger-muted p-3"
        >
          <p className="text-xs text-destructive">
            Unable to load eligible
            recycling centers.
          </p>

          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={
              disabled ||
              query.isFetching
            }
            onClick={() => {
              void query.refetch();
            }}
          >
            <RefreshCw className="size-3.5" />

            Retry
          </Button>
        </div>
      )}

      {!query.isFetching &&
        !query.isError &&
        query.isSuccess &&
        centers.length === 0 && (
          <p className="text-xs text-warning">
            No active recycling centers
            are available on this page
            for the selected category.
          </p>
        )}

      {pagination &&
        pagination.totalPages > 1 && (
          <div className="flex items-center justify-between gap-2">
            <Button
              type="button"
              size="icon"
              variant="outline"
              disabled={
                disabled ||
                query.isFetching ||
                page <= 1
              }
              aria-label="Previous recycling center page"
              onClick={() =>
                setPage(
                  (previous) =>
                    previous - 1
                )
              }
            >
              <ChevronLeft className="size-4" />
            </Button>

            <span className="text-xs text-muted-foreground">
              Page {page} of{" "}
              {pagination.totalPages}
            </span>

            <Button
              type="button"
              size="icon"
              variant="outline"
              disabled={
                disabled ||
                query.isFetching ||
                page >= pagination.totalPages
              }
              aria-label="Next recycling center page"
              onClick={() =>
                setPage(
                  (previous) =>
                    previous + 1
                )
              }
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}

      <p
        id={`${id}-help`}
        className={
          error
            ? "text-xs text-destructive"
            : "text-xs text-muted-foreground"
        }
      >
        {error ||
          "Only active centers accepting this waste category are listed."}
      </p>

    </div>
  );
}