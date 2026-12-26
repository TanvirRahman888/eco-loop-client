
# EcoLoop — Smart Waste Collection & Recycling

EcoLoop is a role-based waste collection and recycling
management platform designed to connect customers,
collection operators, and administrators.

## Project Status

The frontend application is currently under active
development.

The existing Express backend provides authentication,
collection request management, payment processing,
recycling operations, notifications, and dashboard APIs.

Additional assignment-required integrations will be
completed during subsequent development milestones.

## Technology Stack

### Current Frontend Foundation

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Turbopack
- ESLint

### Planned Integrations

- ShadCN UI
- Better Auth
- TanStack Query
- React Hook Form
- Zod
- Lucide React
- Motion
- Recharts
- Sonner
- Cloudinary
- AI Waste Management Assistant

## Application Roles

### Customer

- Browse waste categories
- Request waste collection
- Track collection progress
- Manage payments
- Manage profile information

### Operator

- View assigned collection requests
- Schedule waste pickups
- Record actual collected waste
- Confirm final collection fees
- Process recyclable waste

### Administrator

- Manage platform resources
- Manage customers and operators
- Approve and assign collection requests
- Review payments
- Monitor dashboard statistics

## Getting Started

### Prerequisites

- Node.js 24
- npm
- EcoLoop backend application

### Install Dependencies

    npm ci

### Environment Configuration

Create `.env.local` using `.env.example` as a template.

    NEXT_PUBLIC_APP_URL=http://localhost:3000
    NEXT_PUBLIC_API_URL=http://localhost:5000

Do not expose private backend credentials through
frontend environment variables.

### Start Development Server

    npm run dev

Frontend application:

    http://localhost:3000

Backend application:

    http://localhost:5000

## Available Scripts

| Command | Purpose |
|---|---|
| npm run dev | Start development server |
| npm run build | Create production build |
| npm start | Start production server |
| npm run lint | Check code quality |
| npm run typecheck | Generate route types and validate TypeScript |

## Backend Integration

The frontend communicates with the EcoLoop Express API.

Authentication is managed by the existing Better Auth
backend.

Protected application endpoints require JWT access
tokens.

Business rules, resource authorization, payment
verification, and final collection fees remain
server-side responsibilities.

## Backend Repository

https://github.com/TanvirRahman888/eco-loop-server

## Development Status

Frontend development is organized into incremental
milestones.

Comprehensive integration testing, production deployment,
and assignment submission verification will be completed
after the required application features are implemented.


- [Design System](docs/DESIGN-SYSTEM.md)