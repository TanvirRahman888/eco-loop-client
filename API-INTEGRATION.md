
# EcoLoop API Integration

## Overview

EcoLoop uses a centralized, typed API integration
architecture built with:

- Native Fetch API
- TypeScript
- Better Auth
- JWT authorization
- TanStack Query
- AbortController
- Zod environment validation

## Environment Configuration

Required environment variables:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
```

NEXT_PUBLIC_API_URL must contain the backend origin,
without the /api or /api/auth path.

The environment configuration derives the complete
application and authentication API URLs.

Never expose backend secrets through NEXT_PUBLIC
environment variables.

## Directory Structure

```text
src/
├── config/
│   ├── api-endpoints.ts
│   └── env.ts
├── types/
├── lib/
│   ├── api/
│   │   ├── client.ts
│   │   ├── errors.ts
│   │   ├── error-message.ts
│   │   ├── query-params.ts
│   │   └── response.ts
│   ├── auth/
│   │   ├── auth-client.ts
│   │   ├── auth-session.ts
│   │   └── token-manager.ts
│   └── query/
│       ├── query-client.ts
│       ├── query-keys.ts
│       └── query-state.ts
├── services/
├── hooks/
│   ├── queries/
│   └── mutations/
└── providers/
```

## API Endpoint Registry

Application endpoints are centralized in:

src/config/api-endpoints.ts

The registry represents 57 application API operations.

Better Auth endpoints are managed separately.

Payment gateway callback endpoints are backend-only
operations.

## Authentication

Better Auth uses cookie-based sessions.

Application API requests use Bearer JWT authorization.

JWTs are stored exclusively in memory.

The token manager coordinates concurrent token
requests and refreshes tokens before expiration.

The backend current-user endpoint provides the
authoritative application identity, role and account
status.

Protected pages must receive their query scope from
the authenticated application user.

Frontend role checks do not replace backend
authorization.

Authentication context, session-transition coordination
and route protection are implemented during the
authentication and layout milestone.

## API Client

The centralized API client supports:

- HTTP request methods
- Query serialization
- JSON request bodies
- FormData request bodies
- Authentication
- Request cancellation
- Request timeout
- JSON response parsing
- Standardized API errors
- Retry-After header parsing

Protected requests always use no-store caching.

Application API requests do not automatically follow
redirects or retry mutations.

The backend health endpoint uses a dedicated service
to preserve valid HTTP 503 health responses.

## Response Normalization

Standard paginated responses and nested user
management pagination are normalized into:

```typescript
{
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

Domain services return normalized data to query hooks.

TypeScript contracts describe expected response
structures but do not guarantee complete runtime
schema validation.

## Query Cache

Public query keys use:

```text
public / domain / operation
```

Protected query keys use:

```text
protected / userId / role / domain / operation
```

Protected query caches must be cleared during
authentication transitions.

Query key isolation is not an authorization mechanism.

Persistent query cache storage is not configured.

## Query Policies

- Default stale time: 60 seconds
- Public resource stale time: 300 seconds
- Dashboard stale time: 30 seconds
- Notification stale time: 15 seconds
- Unread notification polling: 30 seconds
- Garbage collection time: 300 seconds
- Transient query retries: maximum one
- Mutation retries: disabled

Unread notification polling does not run in the
background.

## Mutations

Successful mutations invalidate related query caches.

Payment initiation and operator creation also
invalidate related queries after uncertain outcomes.

Critical business operations are not updated
optimistically.

A failed or interrupted request does not always mean
that a backend mutation failed.

Check the latest resource state before resubmitting
an uncertain operation.

## Payments

Payment amounts are calculated by the backend.

The frontend initiates payment using the collection
request identifier.

The backend returns the payment gateway checkout URL.

Browser redirect status is not proof of successful
payment.

Payment result pages must verify the current payment
state through the backend.

Gateway URL validation, checkout navigation and
payment recovery are handled during payment UI
implementation.

## Error Handling

The API client converts request failures into ApiError.

Shared error utilities provide:

- User-friendly error messages
- Field-level validation errors
- Uncertain mutation outcome messages

Query state utilities distinguish between:

- Pending queries
- Initial loading
- Errors
- Empty results
- Successful data
- Background refresh errors

Existing data can be preserved during background
refresh failures.

## Verification

Run the following commands:

```powershell
npm run typecheck
npm run lint
npm run build
git status --short
```

## Remaining Integration Work

The API integration foundation is implemented.

The following work remains:

- Authoritative authentication context
- Safe authentication transitions
- Protected route guards
- Protected cache cleanup integration
- Customer registration and login pages
- Google authentication runtime testing
- Role-specific application layouts
- Public pages and dashboards
- Form validation
- Payment gateway UI and recovery
- Complete live backend API verification
- Domain response contract verification
- End-to-end application testing

Static verification does not replace live API,
authentication or business workflow testing.
