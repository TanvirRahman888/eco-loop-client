
// =====================================
// HTTP Methods
// =====================================

export type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"
  | "HEAD"
  | "OPTIONS";

// =====================================
// Sorting
// =====================================

export type SortOrder = "asc" | "desc";

// =====================================
// Query Parameter Types
// =====================================

export type QueryPrimitive =
  | string
  | number
  | boolean;

export type QueryValue =
  | QueryPrimitive
  | readonly QueryPrimitive[]
  | null
  | undefined;

export type QueryParams = Record<
  string,
  QueryValue
>;

// =====================================
// Pagination Query
// =====================================

export interface PaginationQuery {
  page?: number;

  limit?: number;
}

// =====================================
// Sorting Query
// =====================================

export interface SortingQuery<
  TSortField extends string = string
> {
  sortBy?: TSortField;

  sortOrder?: SortOrder;
}

// =====================================
// Search Query
// =====================================

export interface SearchQuery {
  search?: string;
}

// =====================================
// Pagination Metadata
// =====================================

export interface PaginationMeta {
  page: number;

  limit: number;

  total: number;

  totalPages: number;
}

// =====================================
// Message-Only Success Response
// =====================================

export interface ApiMessageSuccess {
  success: true;

  message: string;
}

// =====================================
// Standard Success Response
// =====================================

export interface ApiSuccess<T>
  extends ApiMessageSuccess {
  data: T;
}

// =====================================
// Paginated Success Response
// =====================================

export interface PaginatedApiSuccess<T>
  extends ApiSuccess<T[]> {
  meta: PaginationMeta;
}

// =====================================
// API Validation Error Source
// =====================================

export interface ApiErrorSource {
  path: string;

  message: string;
}

// =====================================
// API Failure Response
// =====================================

export interface ApiFailure {
  success: false;

  message: string;

  errorSources?: ApiErrorSource[];
}

// =====================================
// Standard API Response
// =====================================

export type ApiResponse<T> =
  | ApiSuccess<T>
  | ApiFailure;

// =====================================
// Message API Response
// =====================================

export type ApiMessageResponse =
  | ApiMessageSuccess
  | ApiFailure;

// =====================================
// Paginated API Response
// =====================================

export type PaginatedApiResponse<T> =
  | PaginatedApiSuccess<T>
  | ApiFailure;

// =====================================
// Normalized Paginated Result
// =====================================

export interface PaginatedResult<T> {
  items: T[];

  pagination: PaginationMeta;
}

// =====================================
// API Authentication Mode
// =====================================

export type ApiAuthMode =
  | "none"
  | "required";

// =====================================
// API Error Classification
// =====================================

export type ApiErrorKind =
  | "HTTP"
  | "NETWORK"
  | "TIMEOUT"
  | "ABORTED"
  | "INVALID_RESPONSE"
  | "AUTHENTICATION"
  | "UNKNOWN";

// =====================================
// API Error Details
// =====================================

export interface ApiErrorDetails {
  kind: ApiErrorKind;

  message: string;

  status?: number;

  errorSources?: ApiErrorSource[];

  retryAfter?: number;
}

// =====================================
// API Request Options
// =====================================

export interface ApiRequestOptions<
  TBody = unknown
> {
  method?: HttpMethod;

  auth?: ApiAuthMode;

  query?: QueryParams;

  body?: TBody;

  headers?: HeadersInit;

  signal?: AbortSignal;

  timeoutMs?: number;

  cache?: RequestCache;
}

// =====================================
// Backend Server Status
// =====================================

export type BackendServerStatus =
  | "starting"
  | "running"
  | "shutting-down";

// =====================================
// Backend Database Status
// =====================================

export type BackendDatabaseStatus =
  | "connected"
  | "disconnected";

// =====================================
// Backend Health Data
// =====================================

export interface BackendHealthData {
  server: BackendServerStatus;

  database: BackendDatabaseStatus;

  authenticationDatabase:
    BackendDatabaseStatus;

  ready: boolean;

  uptime: number;

  timestamp: string;
}

// =====================================
// Backend Health Response
// =====================================

export interface BackendHealthResponse {
  success: boolean;

  message: string;

  data: BackendHealthData;
}

// =====================================
// Resource Removal Action
// =====================================

export type ResourceRemovalAction =
  | "deleted"
  | "deactivated";
