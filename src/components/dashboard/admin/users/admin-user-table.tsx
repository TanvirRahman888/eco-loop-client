
"use client";

import {
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  UserAvatar,
} from "@/components/shared/user-avatar";

import {
  AccountStatusBadge,
} from "@/components/shared/status-badge";

import {
  AdminUserActions,
  type AdminUserActionsProps,
} from "@/components/dashboard/admin/users/admin-user-actions";

import {
  AdminUserCard,
} from "@/components/dashboard/admin/users/admin-user-card";

import {
  formatDate,
} from "@/lib/formatters";

import type {
  ManagedUser,
} from "@/types/user-management";

// =====================================
// Administrator User Table Properties
// =====================================

interface AdminUserTableProps
  extends Omit<
    AdminUserActionsProps,
    "user"
  > {
  users: ManagedUser[];
}

// =====================================
// Email Verification Indicator
// =====================================

function EmailVerification({
  verified,
}: {
  verified: boolean;
}) {
  const Icon =
    verified
      ? ShieldCheck
      : ShieldAlert;

  return (
    <div
      className={
        verified
          ? "flex items-center gap-2 text-xs text-success"
          : "flex items-center gap-2 text-xs text-muted-foreground"
      }
    >
      <Icon
        className="size-4 shrink-0"
        aria-hidden="true"
      />

      {verified
        ? "Verified"
        : "Not verified"}
    </div>
  );
}

// =====================================
// Responsive User Management Table
// =====================================

export function AdminUserTable({
  users,

  ...actionProps
}: AdminUserTableProps) {
  return (
    <div className="min-w-0">

      {/* Desktop Table */}

      <div className="hidden overflow-hidden rounded-2xl border bg-card lg:block">
        <div className="overflow-x-auto">
          <Table className="min-w-212.5">
            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead>
                  Account
                </TableHead>

                <TableHead>
                  Status
                </TableHead>

                <TableHead>
                  Email verification
                </TableHead>

                <TableHead>
                  Joined
                </TableHead>

                <TableHead className="text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {users.map((user) => (
                <TableRow
                  key={user.userId}
                >
                  {/* Account Identity */}

                  <TableCell className="py-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <UserAvatar
                        name={user.name}
                        imageUrl={user.image}
                        decorative
                      />

                      <div className="min-w-0 max-w-64 space-y-1">
                        <p className="truncate text-sm font-semibold">
                          {user.name}
                        </p>

                        <p
                          title={user.email}
                          className="truncate text-xs text-muted-foreground"
                        >
                          {user.email}
                        </p>

                        {user.phone && (
                          <p className="truncate text-xs text-muted-foreground">
                            {user.phone}
                          </p>
                        )}
                      </div>
                    </div>
                  </TableCell>

                  {/* Account Status */}

                  <TableCell>
                    <AccountStatusBadge
                      status={user.accountStatus}
                    />
                  </TableCell>

                  {/* Email Verification */}

                  <TableCell>
                    <EmailVerification
                      verified={user.emailVerified}
                    />
                  </TableCell>

                  {/* Account Creation Date */}

                  <TableCell className="text-xs text-muted-foreground">
                    {formatDate(
                      user.createdAt
                    )}
                  </TableCell>

                  {/* Administrator Actions */}

                  <TableCell>
                    <div className="flex justify-end">
                      <AdminUserActions
                        user={user}
                        {...actionProps}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Mobile And Tablet Account Cards */}

      <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {users.map((user) => (
          <AdminUserCard
            key={user.userId}
            user={user}
            {...actionProps}
          />
        ))}
      </div>
    </div>
  );
}
