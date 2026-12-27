"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import type {
  PaginationMeta,
} from "@/types/api";

// =====================================
// Resource Pagination Properties
// =====================================

interface ResourcePaginationProps {
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

// =====================================
// Resource Pagination
// =====================================

export function ResourcePagination({
  pagination,
  onPageChange,
  disabled = false,
}: ResourcePaginationProps) {
  const {
    page,
    limit,
    total,
    totalPages,
  } = pagination;

  if (total === 0) {
    return null;
  }

  const first =
    (page - 1) * limit + 1;

  const last =
    Math.min(page * limit, total);

  return (
    <nav
      aria-label="Resource pagination"
      className="
        flex flex-col items-center
        justify-between gap-4
        border-t pt-6 sm:flex-row
      "
    >
      <p
        aria-live="polite"
        className="text-sm text-muted-foreground"
      >
        Showing {first}–{last} of {total} results
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled || page <= 1}
          onClick={() =>
            onPageChange(page - 1)
          }
        >
          <ChevronLeft className="size-4" />

          Previous
        </Button>

        <span className="px-2 text-sm font-medium">
          {page} / {totalPages}
        </span>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={
            disabled ||
            page >= totalPages
          }
          onClick={() =>
            onPageChange(page + 1)
          }
        >
          Next

          <ChevronRight className="size-4" />
        </Button>
      </div>
    </nav>
  );
}