
# EcoLoop — Smart Waste Collection & Recycling

EcoLoop is a role-based waste collection and recycling
management platform connecting customers, waste collection
operators, recycling centers, and administrators through
a centralized digital system.

The application supports the complete collection workflow,
from customer requests and operator assignment to waste
collection, payment verification, recycling, and request
completion.

## Project Status

The major frontend and backend application modules have
been implemented.

The frontend includes a responsive public website,
authentication, three role-specific dashboards,
collection request management, payment integration,
notification management, and account profiles.

Comprehensive runtime testing, assignment compliance
verification, and production deployment verification
remain outstanding.

## Core Features

### Public Website

- Responsive homepage
- About EcoLoop
- Contact information
- Dynamic waste category browsing
- Available service area browsing
- Responsive navigation
- Light and dark themes
- Search engine metadata
- Public sitemap
- Custom not-found page
- Application error boundaries

### Authentication and Authorization

- Email and password registration
- Email and password authentication
- Google authentication
- Better Auth session management
- JWT-based protected API access
- Role-based dashboard access
- Protected route handling
- Safe authentication redirects
- Account status validation
- Authenticated password changes
- Protected query cache isolation

Public registration creates customer accounts.

Operator accounts are provisioned through authorized
administrator operations.

Administrator initialization is controlled by the backend.

### Customer Dashboard

- Personal dashboard statistics
- Create waste collection requests
- Browse waste categories and service areas
- Review collection request history
- View detailed collection information
- Track collection request progress
- Cancel eligible collection requests
- Review confirmed collection fees
- Initiate SSLCOMMERZ payments
- Review personal payment history
- View transaction verification information
- Recover payment results
- Manage personal notifications
- Update supported profile information
- Change account password

### Operator Dashboard

- Operator dashboard statistics
- View assigned collection requests
- Schedule waste collection
- Record collected waste information
- Confirm final collection fees
- Browse active recycling centers
- Record recycling and processing information
- Complete eligible collection requests
- Manage personal notifications
- Manage account profile information
- Change account password

### Administrator Dashboard

- Platform dashboard statistics
- Manage collection requests
- Approve or reject eligible requests
- Assign and reassign operators
- Cancel eligible collection requests
- Manage customer accounts
- Provision operator accounts
- Manage eligible account statuses
- Manage waste categories
- Manage service areas
- Manage recycling centers
- Review payment transactions
- Review recorded payment verification information
- Manage personal notifications
- Manage administrator profile information
- Change account password

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React application framework |
| React 19 | User interface development |
| TypeScript | Type-safe application development |
| Tailwind CSS 4 | Responsive styling |
| Shadcn UI | Reusable interface components |
| Radix UI | Accessible interface primitives |
| Better Auth | Authentication and session management |
| TanStack Query | Server state and protected query caching |
| Zod | Form and application data validation |
| Motion | Interface transitions and animations |
| Lucide React | Application icons |
| Sonner | Toast notifications |
| Next Themes | Light and dark theme management |
| Turbopack | Development and build tooling |
| ESLint | Static code analysis |

## Application Roles

| Role | Responsibilities |
|---|---|
| Customer | Request waste collection, track progress, and complete payments |
| Operator | Schedule collection, record waste, confirm fees, and process recycling |
| Administrator | Manage users, resources, requests, payments, and platform operations |

## Collection Request Lifecycle

```mermaid
flowchart TD
    A[REQUESTED] --> B[APPROVED]
    A --> C[REJECTED]
    B --> D[SCHEDULED]
    D --> E[COLLECTED]
    E --> F[AWAITING_PAYMENT]
    F --> G[PAID]
    G --> H[Recycling Processing]
    H --> I[COMPLETED]
```

Cancellation is available for eligible collection requests
according to backend business rules.

Recycling processing is tracked independently from the
collection request status.

All collection status transitions and authorization
requirements are enforced by the backend.

## Application Routes

### Public and Authentication

| Route | Description |
|---|---|
| `/` | Homepage |
| `/about` | About EcoLoop |
| `/contact` | Contact information |
| `/service-areas` | Available service areas |
| `/waste-categories` | Waste category browsing |
| `/login` | Account login |
| `/register` | Customer registration |

### Customer Dashboard

| Route | Description |
|---|---|
| `/dashboard` | Customer overview |
| `/dashboard/requests` | Personal collection requests |
| `/dashboard/requests/create` | Create collection request |
| `/dashboard/requests/[id]` | Collection request details |
| `/dashboard/payments` | Personal payment history |
| `/dashboard/notifications` | Customer notifications |
| `/dashboard/profile` | Customer account profile |

### Operator Dashboard

| Route | Description |
|---|---|
| `/operator/dashboard` | Operator overview |
| `/operator/requests` | Assigned collection requests |
| `/operator/requests/[id]` | Collection operations |
| `/operator/recycling-centers` | Active recycling centers |
| `/operator/notifications` | Operator notifications |
| `/operator/profile` | Operator account profile |

### Administrator Dashboard

| Route | Description |
|---|---|
| `/admin/dashboard` | Platform overview |
| `/admin/requests` | Collection request management |
| `/admin/requests/[id]` | Collection request administration |
| `/admin/users` | Customer account management |
| `/admin/operators` | Operator account management |
| `/admin/waste-categories` | Waste category management |
| `/admin/service-areas` | Service area management |
| `/admin/recycling-centers` | Recycling center management |
| `/admin/payments` | Payment transaction management |
| `/admin/notifications` | Administrator notifications |
| `/admin/profile` | Administrator account profile |

### Payment Result

| Route | Description |
|---|---|
| `/payment/result` | Authenticated payment result recovery |

Dashboard routes require the corresponding authenticated
application role.

## Getting Started

### Prerequisites

- Node.js 24.x
- npm
- Git
- Running EcoLoop backend application
- Configured backend database and authentication services

### Install Dependencies

```bash
npm ci
```

### Environment Configuration

Create `.env.local` from the provided environment template.

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Linux or macOS:

```bash
cp .env.example .env.local
```

Configure the following public environment variables:

```dotenv
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_APP_URL` | Frontend application origin |
| `NEXT_PUBLIC_API_URL` | Backend application origin |

The backend origin should match the URL of the running
EcoLoop API.

Do not expose database credentials, authentication secrets,
Google OAuth client secrets, gateway passwords, or other
private configuration through frontend environment variables.

Variables prefixed with `NEXT_PUBLIC_` are intended for
public frontend configuration.

### Start Backend

Start the EcoLoop backend from its repository:

```bash
npm run dev
```

Default backend origin:

```text
http://localhost:5000
```

Default custom API base URL:

```text
http://localhost:5000/api
```

### Start Frontend

From the frontend repository:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate route types and validate TypeScript |

## Production Build

Validate TypeScript:

```bash
npm run typecheck
```

Validate source code:

```bash
npm run lint
```

Create the production build:

```bash
npm run build
```

Start the production application locally:

```bash
npm start
```

Successful static verification does not replace
end-to-end runtime testing.

## Project Architecture

The frontend uses a modular application architecture.

```text
ecoloop-client/
|-- public/
|-- docs/
|-- src/
|   |-- app/
|   |-- components/
|   |-- config/
|   |-- hooks/
|   |-- lib/
|   |-- providers/
|   |-- services/
|   `-- types/
|-- .env.example
|-- .gitignore
|-- next.config.ts
|-- package.json
|-- package-lock.json
`-- README.md
```

### Application Layers

- App Router manages application routes and layouts.
- Components provide reusable interface functionality.
- Services communicate with the backend API.
- Query hooks manage server state and data retrieval.
- Mutation hooks manage supported backend operations.
- Providers manage authentication, themes, and query state.
- Validation utilities enforce frontend input constraints.
- Shared types describe backend request and response contracts.

Backend business services remain authoritative for
authorization, financial calculations, and state transitions.

## Payment Integration

EcoLoop uses SSLCOMMERZ hosted checkout for collection
payments.

The frontend payment workflow includes:

1. Review the confirmed collection fee.
2. Evaluate preliminary payment eligibility.
3. Confirm the payment amount.
4. Submit the collection request identifier.
5. Validate the backend checkout response.
6. Recover the temporary payment reference.
7. Redirect to the approved payment gateway.
8. Retrieve the server-recorded payment outcome.
9. Display payment verification information.

Payment initiation does not allow the frontend to determine
the final payable amount.

The backend controls the payment amount, eligibility,
duplicate-payment prevention, gateway callbacks, transaction
verification, and final payment status.

Browser redirect parameters are not proof of successful
payment.

The payment result page retrieves an authenticated backend
payment record before displaying its recorded outcome.

### Payment Recovery Limitations

The current gateway return URL contains a status hint but
does not contain a transaction-specific identifier.

Payment result recovery therefore uses a temporary,
user-bound browser session storage reference.

If the reference is unavailable, expired, or belongs to a
different account, the customer can locate the transaction
through personal payment history.

The recovered record is not guaranteed to identify the
specific gateway callback without additional backend
correlation information.

Manual payment status refresh is supported. Automatic
payment polling and automatic payment initiation retries
are not enabled.

SSLCOMMERZ sandbox mode should be used during development
and initial deployment verification.

Live payment processing must remain disabled until
gateway callbacks and payment integrity have been verified.

## Security Considerations

- Authentication is managed by Better Auth.
- Protected custom API requests require JWT access tokens.
- Dashboard access is restricted by application role.
- Protected query caches are scoped to authenticated users.
- Collection and payment records require backend ownership checks.
- Payment verification is performed by the backend.
- Checkout destinations require approved HTTPS gateway origins.
- Payment result parameters are treated as untrusted hints.
- Temporary payment references are bound to a user.
- Sensitive environment files must not be committed.
- Protected dashboard pages are excluded from search indexing.
- Internal application errors are not displayed directly to users.

Frontend validation and route guards supplement, but do not
replace, backend authorization.

## Deployment

The frontend is designed for deployment as a Next.js
application.

Before production deployment:

- Configure the deployed frontend origin.
- Configure the deployed backend origin.
- Verify backend CORS and trusted origins.
- Verify HTTPS and authentication cookie compatibility.
- Configure Google OAuth callback destinations.
- Verify MongoDB transaction support and database indexes.
- Configure publicly reachable payment callback endpoints.
- Complete SSLCOMMERZ sandbox testing.
- Verify protected application routes.
- Complete frontend and backend integration testing.

Production deployment and live application URLs have not
been verified in this README.

## Testing Status

Development has included TypeScript checks, ESLint
verification, production builds, and selected backend API
and payment regression tests.

The following checks remain necessary:

- Complete customer workflow testing
- Complete operator workflow testing
- Complete administrator workflow testing
- Cross-role authorization testing
- Session expiration and authentication recovery
- Google authentication runtime testing
- SSLCOMMERZ sandbox checkout
- Payment success, failure, and cancellation callbacks
- Payment consistency and duplicate-payment protection
- Notification operations
- Responsive layout verification
- Error boundary runtime verification
- Production deployment verification

Standalone email-based password recovery remains deferred
until a working recovery email delivery service is
established.

Additional assignment-required integrations must be
verified against the original assignment specification.

## Documentation

- [Design System](docs/DESIGN-SYSTEM.md)

## Backend Repository

https://github.com/TanvirRahman888/eco-loop-server

The backend repository provides detailed API,
authentication, payment, deployment, and testing
documentation.

## Project

EcoLoop — Smart Waste Collection and Recycling
Management Platform.
