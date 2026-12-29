
// =====================================
// API Endpoint Types
// =====================================

export type ApiEndpoint = `/${string}`;

// =====================================
// Identifier Validation
// =====================================

const OBJECT_ID_PATTERN =
  /^[a-fA-F0-9]{24}$/;

const USER_ID_PATTERN =
  /^[A-Za-z0-9_-]{1,128}$/;

// =====================================
// Resource Identifier Encoder
// =====================================

function encodeResourceId(
  id: string
): string {
  if (!OBJECT_ID_PATTERN.test(id)) {
    throw new Error(
      "Invalid resource identifier"
    );
  }

  return encodeURIComponent(id);
}

// =====================================
// Authentication Identifier Encoder
// =====================================

function encodeUserId(
  id: string
): string {
  if (!USER_ID_PATTERN.test(id)) {
    throw new Error(
      "Invalid user identifier"
    );
  }

  return encodeURIComponent(id);
}

// =====================================
// Resource Endpoint Builder
// =====================================

function createResourceDetailEndpoint(
  basePath: ApiEndpoint,

  id: string
): ApiEndpoint {
  return `${basePath}/${encodeResourceId(id)}`;
}

// =====================================
// Resource Action Endpoint Builder
// =====================================

function createResourceActionEndpoint(
  basePath: ApiEndpoint,

  id: string,

  action: string
): ApiEndpoint {
  return `${createResourceDetailEndpoint(
    basePath,
    id
  )}/${action}`;
}

// =====================================
// User Endpoint Builder
// =====================================

function createUserDetailEndpoint(
  basePath: ApiEndpoint,

  id: string
): ApiEndpoint {
  return `${basePath}/${encodeUserId(id)}`;
}

// =====================================
// Public Resource Endpoint Factory
// =====================================

function createPublicResourceEndpoints(
  basePath: ApiEndpoint
) {
  return Object.freeze({
    list: basePath,

    detail: (id: string) =>
      createResourceDetailEndpoint(
        basePath,
        id
      ),
  });
}

// =====================================
// Administrator Resource Endpoint Factory
// =====================================

function createAdminResourceEndpoints(
  basePath: ApiEndpoint
) {
  return Object.freeze({
    list: basePath,

    detail: (id: string) =>
      createResourceDetailEndpoint(
        basePath,
        id
      ),

    create: basePath,

    update: (id: string) =>
      createResourceDetailEndpoint(
        basePath,
        id
      ),

    remove: (id: string) =>
      createResourceDetailEndpoint(
        basePath,
        id
      ),
  });
}

// =====================================
// Public API Endpoints
// =====================================

const PUBLIC_ENDPOINTS = Object.freeze({
  health: "/health",

  wasteCategories:
    createPublicResourceEndpoints(
      "/waste-categories"
    ),

  serviceAreas:
    createPublicResourceEndpoints(
      "/service-areas"
    ),
} as const);

// =====================================
// Current User Endpoints
// =====================================

const AUTH_ENDPOINTS = Object.freeze({
  me: "/users/me",
} as const);

// =====================================
// Shared Management Endpoints
// =====================================

const MANAGEMENT_ENDPOINTS = Object.freeze({
  recyclingCenters:
    createPublicResourceEndpoints(
      "/recycling-centers"
    ),
});

// =====================================
// Customer Collection Request Base Path
// =====================================

const CUSTOMER_REQUESTS_BASE =
  "/collection-requests";

// =====================================
// Customer Collection Request Endpoints
// =====================================

const CUSTOMER_REQUEST_ENDPOINTS =
  Object.freeze({
    list: CUSTOMER_REQUESTS_BASE,

    create: CUSTOMER_REQUESTS_BASE,

    detail: (id: string) =>
      createResourceDetailEndpoint(
        CUSTOMER_REQUESTS_BASE,
        id
      ),

    cancel: (id: string) =>
      createResourceActionEndpoint(
        CUSTOMER_REQUESTS_BASE,
        id,
        "cancel"
      ),
  });

// =====================================
// Administrator Collection Request Base Path
// =====================================

const ADMIN_REQUESTS_BASE =
  "/admin/collection-requests";

// =====================================
// Administrator Collection Request Endpoints
// =====================================

const ADMIN_REQUEST_ENDPOINTS =
  Object.freeze({
    list: ADMIN_REQUESTS_BASE,

    detail: (id: string) =>
      createResourceDetailEndpoint(
        ADMIN_REQUESTS_BASE,
        id
      ),

    approve: (id: string) =>
      createResourceActionEndpoint(
        ADMIN_REQUESTS_BASE,
        id,
        "approve"
      ),

    reject: (id: string) =>
      createResourceActionEndpoint(
        ADMIN_REQUESTS_BASE,
        id,
        "reject"
      ),

    reassign: (id: string) =>
      createResourceActionEndpoint(
        ADMIN_REQUESTS_BASE,
        id,
        "reassign"
      ),

    cancel: (id: string) =>
      createResourceActionEndpoint(
        ADMIN_REQUESTS_BASE,
        id,
        "cancel"
      ),
  });

// =====================================
// Operator Collection Request Base Path
// =====================================

const OPERATOR_REQUESTS_BASE =
  "/operator/collection-requests";

// =====================================
// Operator Collection Request Endpoints
// =====================================

const OPERATOR_REQUEST_ENDPOINTS =
  Object.freeze({
    list: OPERATOR_REQUESTS_BASE,

    detail: (id: string) =>
      createResourceDetailEndpoint(
        OPERATOR_REQUESTS_BASE,
        id
      ),

    schedule: (id: string) =>
      createResourceActionEndpoint(
        OPERATOR_REQUESTS_BASE,
        id,
        "schedule"
      ),

    collect: (id: string) =>
      createResourceActionEndpoint(
        OPERATOR_REQUESTS_BASE,
        id,
        "collect"
      ),

    confirmFee: (id: string) =>
      createResourceActionEndpoint(
        OPERATOR_REQUESTS_BASE,
        id,
        "confirm-fee"
      ),

    processRecycling: (id: string) =>
      createResourceActionEndpoint(
        OPERATOR_REQUESTS_BASE,
        id,
        "process-recycling"
      ),

    complete: (id: string) =>
      createResourceActionEndpoint(
        OPERATOR_REQUESTS_BASE,
        id,
        "complete"
      ),
  });

// =====================================
// Customer Payment Base Path
// =====================================

const CUSTOMER_PAYMENTS_BASE =
  "/payments";

// =====================================
// Customer Payment Endpoints
// =====================================

const CUSTOMER_PAYMENT_ENDPOINTS =
  Object.freeze({
    list: CUSTOMER_PAYMENTS_BASE,

    detail: (id: string) =>
      createResourceDetailEndpoint(
        CUSTOMER_PAYMENTS_BASE,
        id
      ),

    initiate:
      `${CUSTOMER_PAYMENTS_BASE}/initiate`,
  } as const);

// =====================================
// Administrator Payment Endpoints
// =====================================

const ADMIN_PAYMENT_ENDPOINTS =
  createPublicResourceEndpoints(
    "/admin/payments"
  );

// =====================================
// Notification Base Path
// =====================================

const NOTIFICATIONS_BASE =
  "/notifications";

// =====================================
// Notification Endpoints
// =====================================

const NOTIFICATION_ENDPOINTS =
  Object.freeze({
    list: NOTIFICATIONS_BASE,

    unreadCount:
      `${NOTIFICATIONS_BASE}/unread-count`,

    markAsRead: (id: string) =>
      createResourceActionEndpoint(
        NOTIFICATIONS_BASE,
        id,
        "read"
      ),

    markAllAsRead:
      `${NOTIFICATIONS_BASE}/read-all`,
  } as const);

// =====================================
// Administrator User Base Path
// =====================================

const ADMIN_USERS_BASE =
  "/admin/users";

// =====================================
// Administrator User Management Endpoints
// =====================================

const ADMIN_USER_ENDPOINTS =
  Object.freeze({
    list: ADMIN_USERS_BASE,

    detail: (id: string) =>
      createUserDetailEndpoint(
        ADMIN_USERS_BASE,
        id
      ),

    updateStatus: (
      id: string
    ): ApiEndpoint =>
      `${createUserDetailEndpoint(
        ADMIN_USERS_BASE,
        id
      )}/status`,
  });

// =====================================
// Administrator Operator Base Path
// =====================================

const ADMIN_OPERATORS_BASE =
  "/admin/operators";

// =====================================
// Administrator Operator Endpoints
// =====================================

const ADMIN_OPERATOR_ENDPOINTS =
  Object.freeze({
    list: ADMIN_OPERATORS_BASE,

    create: ADMIN_OPERATORS_BASE,
  });

// =====================================
// Customer Endpoints
// =====================================


const CUSTOMER_ENDPOINTS = Object.freeze({
  dashboard: "/customer/dashboard",

  requests: CUSTOMER_REQUEST_ENDPOINTS,

  payments: CUSTOMER_PAYMENT_ENDPOINTS,

  ai: Object.freeze({
    chat: "/customer/ai/chat",
  }),
} as const);


// =====================================
// Operator Endpoints
// =====================================

const OPERATOR_ENDPOINTS = Object.freeze({
  dashboard: "/operator/dashboard",

  requests: OPERATOR_REQUEST_ENDPOINTS,
} as const);

// =====================================
// Administrator Endpoints
// =====================================

const ADMIN_ENDPOINTS = Object.freeze({
  dashboard: "/admin/dashboard",

  wasteCategories:
    createAdminResourceEndpoints(
      "/admin/waste-categories"
    ),

  serviceAreas:
    createAdminResourceEndpoints(
      "/admin/service-areas"
    ),

  recyclingCenters:
    createAdminResourceEndpoints(
      "/admin/recycling-centers"
    ),

  requests: ADMIN_REQUEST_ENDPOINTS,

  payments: ADMIN_PAYMENT_ENDPOINTS,

  users: ADMIN_USER_ENDPOINTS,

  operators: ADMIN_OPERATOR_ENDPOINTS,
} as const);

// =====================================
// Centralized API Endpoint Registry
// =====================================

export const API_ENDPOINTS = Object.freeze({
  public: PUBLIC_ENDPOINTS,

  auth: AUTH_ENDPOINTS,

  management: MANAGEMENT_ENDPOINTS,

  notifications: NOTIFICATION_ENDPOINTS,

  customer: CUSTOMER_ENDPOINTS,

  operator: OPERATOR_ENDPOINTS,

  admin: ADMIN_ENDPOINTS,
});

// =====================================
// API Endpoint Registry Type
// =====================================

export type ApiEndpointRegistry =
  typeof API_ENDPOINTS;
