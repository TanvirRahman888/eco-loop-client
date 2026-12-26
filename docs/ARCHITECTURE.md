
# EcoLoop Frontend Architecture

## 1. Overview

EcoLoop uses a separate Next.js frontend and Express
backend.

The frontend is responsible for presentation,
interaction, navigation, and integration with the
existing backend APIs.

## 2. Local Development Origins

| Application | Origin |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:5000 |
| Authentication | http://localhost:5000/api/auth |

## 3. Application Roles

- admin
- operator
- customer

The backend remains authoritative for user roles,
account status, resource ownership, and permissions.

## 4. Planned Application Organization

    src/
      app/
      components/
      config/
      constants/
      features/
      hooks/
      lib/
      providers/
      services/
      types/
      utils/

Directories will be introduced when their associated
features are implemented.

## 5. Authentication Architecture

The frontend will integrate with the existing Better Auth
server.

The planned authentication workflow is:

1. Establish an authentication session.
2. Retrieve a JWT access token.
3. Retrieve the current application user.
4. Determine the appropriate application dashboard.
5. Manage token expiration and authentication recovery.
6. Clear private state during sign-out.

JWT access tokens will be stored in memory rather than
persistent browser storage.

Frontend route protection does not replace backend
authorization.

## 6. API Communication

The frontend will use a centralized native Fetch API
integration.

Feature-specific types will describe individual API
requests and responses.

Server-state management will use TanStack Query.

## 7. Data Caching

Public application data may use controlled caching.

Private application data must remain scoped to the
authenticated user.

Private caches must be cleared when signing out or
switching accounts.

Authentication tokens must never be placed inside
shared application caches.

## 8. Payment Integration

The existing backend manages SSLCOMMERZ payment
initiation and verification.

The frontend must retrieve authoritative payment
information from the backend.

Browser redirect parameters alone are not proof of
successful payment.

## 9. External Integrations

Planned external integrations include:

- Cloudinary image hosting.
- AI-powered waste management assistance.
- Google OAuth authentication.

Private service credentials must remain server-side.

## 10. Outstanding Backend Extensions

- C10: Profile and operator management.
- C11: Image upload integration.
- C12: Advanced dashboard aggregations.
- C13: AI Waste Management Assistant.
- C14: Final API compatibility and documentation.

These extensions remain pending until implemented and
verified.

## 11. Verification Strategy

Development milestones will include appropriate
TypeScript, build, and Git verification.

Comprehensive runtime testing and production integration
verification will be performed before final submission.
