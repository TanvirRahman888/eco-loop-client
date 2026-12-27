
"use client";

import {
  AdminUserDetailDialog,
} from "@/components/dashboard/admin/users/admin-user-detail-dialog";

import {
  AdminUserStatusDialog,
} from "@/components/dashboard/admin/users/admin-user-status-dialog";

import {
  canManageAccountStatus,
  type ManagedAccountRole,
} from "@/lib/users/admin-user-management";

import type {
  ManagedUser,
} from "@/types/user-management";

import type {
  AccountStatus,
} from "@/types/status";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Administrator User Actions Properties
// =====================================

export interface AdminUserActionsProps {
  user: ManagedUser;

  role: ManagedAccountRole;

  scope: ProtectedQueryScope;

  disabled?: boolean;

  onUpdateStatus: (
    user: ManagedUser,

    status: AccountStatus
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Administrator User Actions
// =====================================

export function AdminUserActions({
  user,

  role,

  scope,

  disabled = false,

  onUpdateStatus,

  onFailure,
}: AdminUserActionsProps) {
  const canManage =
    user.role === role &&
    canManageAccountStatus(
      user,
      scope.userId
    );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <AdminUserDetailDialog
        userId={user.userId}
        role={role}
        scope={scope}
        disabled={disabled}
      />

      {canManage && (
        <AdminUserStatusDialog
          key={`${user.userId}:${user.accountStatus}`}
          user={user}
          disabled={disabled}
          onUpdate={onUpdateStatus}
          onFailure={onFailure}
        />
      )}
    </div>
  );
}
