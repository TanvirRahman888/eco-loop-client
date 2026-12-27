
import {
  Mail,
  Phone,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

import {
  UserAvatar,
} from "@/components/shared/user-avatar";

import {
  AccountStatusBadge,
  RoleBadge,
} from "@/components/shared/status-badge";

import {
  AdminUserActions,
  type AdminUserActionsProps,
} from "@/components/dashboard/admin/users/admin-user-actions";

import {
  formatDate,
} from "@/lib/formatters";

// =====================================
// Responsive Administrator User Card
// =====================================

export function AdminUserCard(
  props: AdminUserActionsProps
) {
  const { user } = props;

  return (
    <article className="min-w-0 space-y-5 rounded-2xl border bg-card p-5">

      {/* Account Identity */}

      <div className="flex min-w-0 items-start gap-3">
        <UserAvatar
          name={user.name}
          imageUrl={user.image}
          size="lg"
          decorative
        />

        <div className="min-w-0 flex-1 space-y-2">
          <h3 className="wrap-break-word font-semibold">
            {user.name}
          </h3>

          <div className="flex flex-wrap gap-2">
            <RoleBadge role={user.role} />

            <AccountStatusBadge
              status={user.accountStatus}
            />
          </div>
        </div>
      </div>

      {/* Contact Information */}

      <div className="space-y-3 text-sm">
        <div className="flex min-w-0 items-start gap-2">
          <Mail
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />

          <span className="min-w-0 wrap-break-word">
            {user.email}
          </span>
        </div>

        <div className="flex min-w-0 items-start gap-2">
          <Phone
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />

          <span className="min-w-0 wrap-break-word">
            {user.phone || "Not provided"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />

          <span>
            Joined{" "}
            {formatDate(user.createdAt)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ShieldCheck
            className={
              user.emailVerified
                ? "size-4 shrink-0 text-success"
                : "size-4 shrink-0 text-muted-foreground"
            }
            aria-hidden="true"
          />

          <span
            className={
              user.emailVerified
                ? "text-success"
                : "text-muted-foreground"
            }
          >
            {user.emailVerified
              ? "Email verified"
              : "Email not verified"}
          </span>
        </div>
      </div>

      {/* Management Actions */}

      <div className="border-t pt-4">
        <AdminUserActions {...props} />
      </div>
    </article>
  );
}
