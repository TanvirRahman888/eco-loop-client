"use client";

import {
  SlidersHorizontal,
  RotateCcw,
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
  NOTIFICATION_TYPE_OPTIONS,
  isNotificationType,
  type NotificationFiltersValue,
  type NotificationReadFilter,
} from "@/lib/notification/notification-utils";

// =====================================
// Notification Filter Properties
// =====================================

interface NotificationFiltersProps {
  filters: NotificationFiltersValue;

  onChange: (
    changes: Partial<
      NotificationFiltersValue
    >
  ) => void;

  onReset: () => void;
}

// =====================================
// Read Status Filter Options
// =====================================

const READ_FILTERS: {
  value: NotificationReadFilter;

  label: string;
}[] = [
  {
    value: "all",

    label: "All",
  },

  {
    value: "unread",

    label: "Unread",
  },

  {
    value: "read",

    label: "Read",
  },
];

// =====================================
// Notification Filters
// =====================================

export function NotificationFilters({
  filters,
  onChange,
  onReset,
}: NotificationFiltersProps) {
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-4 sm:p-5">

      {/* Header */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            className="size-5 text-primary"
            aria-hidden="true"
          />

          <h2 className="font-semibold">
            Filter Notifications
          </h2>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onReset}
        >
          <RotateCcw className="size-4" />

          Reset Filters
        </Button>
      </div>

      {/* Read Status */}

      <div
        role="group"
        aria-label="Notification read status"
        className="flex flex-wrap gap-2"
      >
        {READ_FILTERS.map((option) => (
          <Button
            key={option.value}
            type="button"
            size="sm"
            variant={
              filters.read ===
                option.value
                ? "default"
                : "outline"
            }
            aria-pressed={
              filters.read ===
              option.value
            }
            onClick={() =>
              onChange({
                read: option.value,
              })
            }
          >
            {option.label}
          </Button>
        ))}
      </div>

      {/* Additional Filters */}

      <div className="grid gap-4 sm:grid-cols-2">

        <div className="min-w-0 space-y-2">
          <Label htmlFor="notification-type">
            Notification type
          </Label>

          <Select
            value={filters.type}
            onValueChange={(value) => {
              if (
                value === "all" ||
                isNotificationType(value)
              ) {
                onChange({
                  type: value,
                });
              }
            }}
          >
            <SelectTrigger
              id="notification-type"
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All Types
              </SelectItem>

              {NOTIFICATION_TYPE_OPTIONS.map(
                (option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notification-sort">
            Sort by
          </Label>

          <Select
            value={
              filters.sortOrder
            }
            onValueChange={(value) => {
              if (
                value === "asc" ||
                value === "desc"
              ) {
                onChange({
                  sortOrder: value,
                });
              }
            }}
          >
            <SelectTrigger
              id="notification-sort"
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="desc">
                Newest First
              </SelectItem>

              <SelectItem value="asc">
                Oldest First
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

      </div>
    </section>
  );
}