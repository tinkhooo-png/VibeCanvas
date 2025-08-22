# Overview

Vibe Canvas (바이브 캔버스) is a React-based web application that helps users create UI design systems through an interactive selection process. Users navigate through 10 design categories, choosing from styled options cards to build their personalized design preferences. The application then generates a markdown document containing their complete design system that can be used with AI coding tools.

The application features a modern, responsive interface with motion graphics, progress tracking, and a smooth user experience focused on design system generation for creative professionals, developers, and AI-assisted coding workflows.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Build Tool**: Vite for fast development and optimized production builds  
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessibility
- **Animations**: Framer Motion for smooth transitions and interactive motion graphics
- **State Management**: Custom React hooks for selection state and progress tracking
- **Routing**: Wouter for lightweight client-side routing

## Backend Architecture
- **Server**: Express.js with TypeScript for API endpoints and static file serving
- **Development**: Vite middleware integration for hot module replacement in development
- **Database Integration**: Drizzle ORM configured for PostgreSQL with migration support
- **Session Management**: Built-in session handling with connect-pg-simple for PostgreSQL sessions
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

## Data Management
- **Schema Validation**: Zod schemas for runtime type checking and validation
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Migrations**: Drizzle Kit for database schema migrations and updates
- **Type Safety**: Full TypeScript integration from database to frontend with shared types

## Design System Integration
- **Component System**: Extensible UI components with consistent styling patterns
- **Theme Configuration**: CSS custom properties for dynamic theming and color schemes
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Motion Design**: Integrated animations that enhance user experience without overwhelming

## Development Workflow
- **Monorepo Structure**: Client, server, and shared code in unified workspace
- **Hot Reloading**: Vite development server with Express middleware integration
- **Type Checking**: Comprehensive TypeScript configuration across all packages
- **Code Quality**: ESLint and Prettier integration for consistent code formatting

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **Build Tools**: Vite, esbuild for production bundling
- **TypeScript**: Full TypeScript support across frontend and backend

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Radix UI**: Headless UI components for accessibility and customization
- **shadcn/ui**: Pre-built component library with consistent design patterns
- **Framer Motion**: Animation library for smooth transitions and interactions
- **Lucide React**: Icon library for consistent iconography

## Backend Services
- **Express.js**: Web server framework for API and static file serving
- **Database**: PostgreSQL via Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations
- **Session Storage**: connect-pg-simple for PostgreSQL-backed sessions

## Development Tools
- **Query Management**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Hookform Resolvers for validation
- **Date Utilities**: date-fns for date manipulation and formatting
- **Utility Libraries**: clsx and class-variance-authority for conditional styling

## External Services
- **Database Hosting**: Neon PostgreSQL for serverless database hosting
- **Font Loading**: Google Fonts API for Poppins and Korean font support
- **Development**: Replit-specific plugins for enhanced development experience