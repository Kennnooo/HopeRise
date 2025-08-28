# HopeRise - AI-Driven Motivation and Life Guidance Platform

## Overview

HopeRise is a full-stack web application that provides AI-powered motivation and life guidance through personalized conversations and daily inspiration. The platform features an intuitive interface where users can share their feelings, receive tailored motivational responses, and engage in ongoing chat conversations with Hope, a compassionate AI companion. The application combines modern web technologies with OpenAI's GPT-5 to deliver empathetic, practical, and uplifting support for users seeking motivation and personal growth.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built with React 18 using TypeScript, leveraging Vite as the build tool for fast development and optimized production builds. The application uses a component-based architecture with:
- **UI Framework**: Radix UI primitives with shadcn/ui components for accessible, customizable design system
- **Styling**: Tailwind CSS with custom CSS variables for theming, supporting both light and dark modes
- **State Management**: TanStack React Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
The server is built on Express.js with TypeScript, following a RESTful API design pattern:
- **Server Framework**: Express.js with middleware for JSON parsing, CORS handling, and request logging
- **API Structure**: Modular route handlers for motivation requests, chat sessions, and daily quotes
- **Error Handling**: Centralized error middleware with consistent JSON responses
- **Development Setup**: Vite middleware integration for hot module replacement in development

### Data Storage Solutions
The application uses a hybrid storage approach:
- **Production Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Development Storage**: In-memory storage implementation for rapid development and testing
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **Data Validation**: Zod schemas for runtime type checking and validation

### Authentication and Authorization
Currently implements a simplified authentication model:
- **Session Management**: Express sessions with PostgreSQL session store
- **User Identification**: Anonymous user support with optional user ID tracking
- **Security**: Basic request validation and sanitization

### External Service Integrations
- **OpenAI Integration**: GPT-5 model for generating motivational responses, chat conversations, and daily inspiration quotes
- **Neon Database**: Serverless PostgreSQL database hosting for production deployment
- **Replit Platform**: Development environment integration with custom error overlay and cartographer plugins

### Key Design Patterns
- **Repository Pattern**: Storage interface abstraction allowing seamless switching between in-memory and database storage
- **Factory Pattern**: Modular service creation for AI response generation
- **Middleware Pattern**: Request/response processing pipeline for logging, error handling, and authentication
- **Component Composition**: React component architecture with prop drilling and context for state sharing
- **Type Safety**: End-to-end TypeScript implementation with shared types between client and server

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend framework with hooks and concurrent features
- **Express.js**: Node.js web framework for REST API development
- **TypeScript**: Type safety across the entire application stack
- **Vite**: Build tool and development server with hot module replacement

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **@neondatabase/serverless**: Serverless PostgreSQL driver for production
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### AI and External APIs
- **OpenAI**: GPT-5 integration for conversational AI and content generation
- **TanStack React Query**: Data fetching, caching, and synchronization

### UI and Styling
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library with consistent styling
- **class-variance-authority**: Type-safe CSS class composition utility

### Development and Build Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution engine for development server
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay integration