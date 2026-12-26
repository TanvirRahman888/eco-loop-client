
# EcoLoop Design System

## 1. Overview

EcoLoop uses a reusable, responsive and accessible
design system for its public website and role-based
dashboards.

The design system is built with:

- Next.js App Router
- TypeScript
- Tailwind CSS
- ShadCN UI (Radix Nova)
- Radix UI
- Lucide React
- next-themes
- Motion
- Sonner

## 2. Brand Identity

Application name: EcoLoop

Tagline: Together for a cleaner tomorrow.

Purpose: Smart waste collection and recycling.

Brand colors:

| Color | Hex |
| --- | --- |
| Forest Green | #14532D |
| Primary Green | #15803D |
| Fresh Green | #22C55E |
| Mint Green | #DCFCE7 |

Typography:

- Geist Sans for application content.
- Geist Mono for technical and monospace content.

Brand configuration:

- src/config/brand.ts
- src/components/brand/brand-icon.tsx
- src/components/brand/brand-logo.tsx
- src/app/icon.svg

## 3. Theme System

EcoLoop supports exactly two appearance modes:

- Light Mode
- Dark Mode

System appearance mode is disabled.

The default theme is Light Mode.

Theme preferences are persisted using the
ecoloop-theme-v2 local storage key.

The ThemeSwitcher component provides a one-click
Light/Dark toggle.

Theme definitions are centralized in:

src/app/globals.css

Theme configuration is centralized in:

src/providers/theme-provider.tsx

### Semantic Colors

Application components should use semantic
Tailwind color utilities instead of hardcoded
light or dark colors.

Examples:

- bg-background
- text-foreground
- bg-card
- text-card-foreground
- bg-primary
- text-primary-foreground
- bg-muted
- text-muted-foreground
- border-border
- bg-success-muted
- text-success
- bg-warning-muted
- text-warning
- bg-info-muted
- text-info
- bg-danger-muted
- text-destructive

## 4. UI Component Library

Reusable ShadCN UI primitives are stored in:

src/components/ui/

The foundation contains 26 UI component files.

Components should be composed and reused rather
than duplicated across feature pages.

The Progress component includes a custom correction
for value forwarding, custom maximum values,
clamping and indeterminate progress.

## 5. Shared Application Components

Shared application components are stored in:

src/components/shared/

Available components:

- AppToaster
- ConfirmDialog
- EmptyState
- ErrorState
- LoadingState
- StatCard
- StatusBadge
- RoleBadge
- AccountStatusBadge
- ThemeSwitcher
- UserAvatar

Centralized status types are stored in:

src/types/status.ts

Dashboard values and statuses must be sourced from
the backend rather than fabricated in the UI.

## 6. Responsive Layouts

Layout utilities are stored in:

src/components/layout/

Available components:

- Container
- SectionHeading
- SkipLink

Container sizes:

| Size | Maximum width |
| --- | --- |
| sm | 576px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |
| full | Unrestricted |

Horizontal container padding:

- Mobile: 16px
- Small screens and above: 24px
- Large screens and above: 32px

Each page layout must expose one main content
target with the ID main-content.

## 7. Application Providers

The root application layout uses AppProviders.

Current provider composition:

1. ThemeProvider
2. MotionConfig
3. TooltipProvider
4. Application content and AppToaster

Additional providers should be integrated centrally
when their corresponding features are implemented.

Avoid creating duplicate global providers.

## 8. Animation

Motion is used for purposeful interface animation.

The reusable MotionEnter component is stored in:

src/components/motion/motion-enter.tsx

Default entrance animation:

- Vertical movement: 8px
- Duration: 300ms
- Easing: easeOut

Motion respects the user's reduced-motion preference.

Global CSS also reduces CSS animation and transition
durations when reduced motion is requested.

Avoid unnecessary animation and content that remains
hidden when JavaScript is unavailable.

## 9. Toast Notifications

EcoLoop uses one global Sonner Toaster.

Configuration:

- Position: bottom-right
- Duration: 4000ms
- Visible toasts: 3
- Close button: enabled
- Rich colors: enabled
- Theme: synchronized with Light/Dark Mode

Supported notification types:

- Success
- Error
- Warning
- Information
- Loading

Notifications should contain clear, user-friendly
messages.

Never expose stack traces, credentials, raw database
errors or sensitive information in notifications.

Toast notifications do not replace persistent
backend notification records.

## 10. Accessibility

Application development should preserve:

- Keyboard navigation.
- Visible focus indicators.
- Accessible form labels.
- Meaningful button names.
- Dialog titles and descriptions.
- Semantic HTML.
- Reduced-motion preferences.
- Text-based status indicators.
- Responsive content layouts.

Comprehensive accessibility verification will be
performed during final application testing.

## 11. Development Guidelines

- Reuse existing components before creating new ones.
- Preserve Light and Dark Mode.
- Avoid duplicate UI implementations.
- Avoid unnecessary dependencies.
- Keep reusable components independent of API endpoints.
- Keep sensitive API operations under feature control.
- Use consistent spacing and semantic theme tokens.
- Run TypeScript and ESLint verification.
- Verify production builds before deployment.

## 12. Implementation Status

The F2 milestone establishes the frontend design
system and reusable UI infrastructure.

The homepage remains a foundation preview until
the public website milestones are implemented.

Authentication, API integration, role-based
dashboards, payment processing, image uploading
and AI functionality belong to later milestones.
