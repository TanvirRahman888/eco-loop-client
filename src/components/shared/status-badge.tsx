
import { Badge } from "@/components/ui/badge";

import { cn } from "@/lib/utils";

import type {
  AccountStatus,
  PaymentStatus,
  ProcessingStatus,
  RequestStatus,
  UserRole,
} from "@/types/status";

// =====================================
// Badge Appearance Types
// =====================================

type BadgeTone =
  | "neutral"
  | "success"
  | "warning"
  | "info"
  | "danger";

interface BadgeAppearance {
  label: string;
  tone: BadgeTone;
}

// =====================================
// Semantic Badge Colors
// =====================================

const toneStyles: Record<BadgeTone, string> = {
  neutral: "bg-muted text-muted-foreground",

  success: "bg-success-muted text-success",

  warning: "bg-warning-muted text-warning",

  info: "bg-info-muted text-info",

  danger: "bg-danger-muted text-destructive",
};

// =====================================
// Collection Request Appearance
// =====================================

const requestStatuses: Record<
  RequestStatus,
  BadgeAppearance
> = {
  REQUESTED: {
    label: "Requested",
    tone: "neutral",
  },

  APPROVED: {
    label: "Approved",
    tone: "info",
  },

  REJECTED: {
    label: "Rejected",
    tone: "danger",
  },

  SCHEDULED: {
    label: "Scheduled",
    tone: "info",
  },

  COLLECTED: {
    label: "Collected",
    tone: "info",
  },

  AWAITING_PAYMENT: {
    label: "Awaiting Payment",
    tone: "warning",
  },

  PAID: {
    label: "Paid",
    tone: "success",
  },

  COMPLETED: {
    label: "Completed",
    tone: "success",
  },

  CANCELLED: {
    label: "Cancelled",
    tone: "danger",
  },
};

// =====================================
// Payment Appearance
// =====================================

const paymentStatuses: Record<
  PaymentStatus,
  BadgeAppearance
> = {
  UNPAID: {
    label: "Unpaid",
    tone: "warning",
  },

  PENDING: {
    label: "Pending",
    tone: "warning",
  },

  PAID: {
    label: "Paid",
    tone: "success",
  },

  FAILED: {
    label: "Failed",
    tone: "danger",
  },
};

// =====================================
// Processing Appearance
// =====================================

const processingStatuses: Record<
  ProcessingStatus,
  BadgeAppearance
> = {
  PENDING: {
    label: "Pending",
    tone: "warning",
  },

  PROCESSED: {
    label: "Processed",
    tone: "success",
  },
};

// =====================================
// Role Appearance
// =====================================

const roles: Record<UserRole, BadgeAppearance> = {
  admin: {
    label: "Administrator",
    tone: "info",
  },

  operator: {
    label: "Operator",
    tone: "warning",
  },

  customer: {
    label: "Customer",
    tone: "success",
  },
};

// =====================================
// Account Status Appearance
// =====================================

const accountStatuses: Record<
  AccountStatus,
  BadgeAppearance
> = {
  ACTIVE: {
    label: "Active",
    tone: "success",
  },

  INACTIVE: {
    label: "Inactive",
    tone: "neutral",
  },
};

// =====================================
// Internal Semantic Badge
// =====================================

function SemanticBadge({
  appearance,
  className,
}: {
  appearance: BadgeAppearance;
  className?: string;
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-auto rounded-full border-transparent",
        "px-2.5 py-1 text-xs font-medium",
        toneStyles[appearance.tone],
        className
      )}
    >
      {appearance.label}
    </Badge>
  );
}

// =====================================
// Status Badge Props
// =====================================

type StatusBadgeProps = {
  className?: string;
} & (
  | {
      kind: "request";
      status: RequestStatus;
    }
  | {
      kind: "payment";
      status: PaymentStatus;
    }
  | {
      kind: "processing";
      status: ProcessingStatus;
    }
);

// =====================================
// Status Badge
// =====================================

export function StatusBadge(props: StatusBadgeProps) {
  let appearance: BadgeAppearance;

  switch (props.kind) {
    case "request":
      appearance = requestStatuses[props.status];
      break;

    case "payment":
      appearance = paymentStatuses[props.status];
      break;

    case "processing":
      appearance = processingStatuses[props.status];
      break;
  }

  return (
    <SemanticBadge
      appearance={appearance}
      className={props.className}
    />
  );
}

// =====================================
// Role Badge
// =====================================

export function RoleBadge({
  role,
  className,
}: {
  role: UserRole;
  className?: string;
}) {
  return (
    <SemanticBadge
      appearance={roles[role]}
      className={className}
    />
  );
}

// =====================================
// Account Status Badge
// =====================================

export function AccountStatusBadge({
  status,
  className,
}: {
  status: AccountStatus;
  className?: string;
}) {
  return (
    <SemanticBadge
      appearance={accountStatuses[status]}
      className={className}
    />
  );
}
