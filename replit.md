# Sports Betting Platform

## Overview

This is a sports betting and prediction markets platform that allows users to browse matches, place bets, and track their betting history. The application features a modern, trust-focused design inspired by gaming and fintech platforms like DraftKings and Robinhood, with an emphasis on clarity, professionalism, and mobile-first responsive design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite for fast development and optimized production builds
- **Routing:** Wouter for lightweight client-side routing
- **State Management:** React Context API for betting selections and user state
- **Data Fetching:** TanStack Query (React Query) for server state management with caching
- **UI Components:** Radix UI primitives with custom shadcn/ui component library
- **Styling:** Tailwind CSS with custom design system following the New York style

**Design System:**
- Typography: Inter (primary) and JetBrains Mono (for odds display)
- Responsive breakpoints: mobile-first with md (768px) and lg (1024px) breakpoints
- Color system: CSS variables with light/dark theme support
- Spacing: Standardized Tailwind units (2, 4, 6, 8, 12, 16, 20)
- Interactive states: Custom hover and active elevation effects

**Key Frontend Patterns:**
- Component composition with separate UI primitives and business logic components
- Context providers for cross-cutting concerns (theme, betting state)
- Custom hooks for reusable logic (useToast, useIsMobile)
- Mobile-responsive navigation with sheet overlays for betting slip

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js for HTTP server
- **Database ORM:** Drizzle ORM (configured for PostgreSQL via Neon serverless)
- **Validation:** Zod schemas for runtime type safety
- **Session Management:** connect-pg-simple for PostgreSQL-backed sessions

**API Design:**
- RESTful endpoints under `/api` prefix
- JSON request/response format
- Query parameter filtering for match listings
- Structured error responses with appropriate HTTP status codes

**Storage Layer:**
- In-memory storage implementation (`MemStorage`) for development/demo with seed data
- Database-ready schema defined in Drizzle ORM
- Three main entities: Users, Matches, and Bets
- UUID-based primary keys with PostgreSQL defaults

**Data Models:**
- **Users:** Username/password authentication, decimal balance tracking
- **Matches:** Sports events with team names, odds, league info, and match statistics (form, head-to-head)
- **Bets:** User betting history with stake, odds, potential return, and status tracking

### Key Architectural Decisions

**Separation of Concerns:**
- `/client` - Frontend React application
- `/server` - Backend Express API
- `/shared` - Shared TypeScript types and schemas accessible to both
- Path aliases (`@/`, `@shared/`) for clean imports

**Type Safety:**
- End-to-end TypeScript with strict mode enabled
- Shared Zod schemas between client and server
- Drizzle schema as single source of truth for database types

**Development Experience:**
- Vite middleware integration for HMR during development
- Single build process that bundles both frontend and backend
- Replit-specific plugins for enhanced development features

**User Experience:**
- Betting slip sidebar for quick bet management
- Real-time balance updates after bet placement
- Optimistic UI updates with React Query cache invalidation
- Toast notifications for user feedback

**Mobile-First Responsive Design:**
- Breakpoint-based component variations
- Sheet components for mobile overlays
- Touch-friendly interactive elements
- Responsive grid layouts for match cards

## External Dependencies

### Third-Party UI Libraries
- **Radix UI:** Headless accessible component primitives (@radix-ui/react-*)
- **shadcn/ui:** Pre-built component library following Radix patterns
- **Lucide React:** Icon library for UI elements
- **cmdk:** Command palette component
- **Embla Carousel:** Carousel/slider component

### Data & State Management
- **TanStack Query (React Query):** Server state management, caching, and synchronization
- **React Hook Form:** Form state management with validation
- **Hookform Resolvers:** Zod schema integration for form validation

### Styling & Design
- **Tailwind CSS:** Utility-first CSS framework
- **class-variance-authority:** Type-safe component variants
- **tailwind-merge & clsx:** Conditional class name utilities
- **date-fns:** Date formatting and manipulation

### Database & Backend
- **Neon Serverless (@neondatabase/serverless):** PostgreSQL database client optimized for serverless
- **Drizzle ORM:** TypeScript ORM for database operations
- **Drizzle Kit:** Migration and schema management tool
- **connect-pg-simple:** PostgreSQL session store for Express

### Development Tools
- **Vite:** Build tool and dev server
- **esbuild:** Fast JavaScript bundler for production backend
- **tsx:** TypeScript execution for development
- **Replit Plugins:** Development banner, cartographer, and runtime error overlay

### Fonts
- **Google Fonts CDN:** Inter (400-800 weights) and JetBrains Mono (500, 700)

### Notes on Database Setup
- Configured for PostgreSQL with Neon serverless adapter
- Environment variable `DATABASE_URL` required for database connection
- Migration files generated to `./migrations` directory
- Schema defined in `./shared/schema.ts` for type sharing between client and server