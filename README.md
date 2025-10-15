# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TraceIt is a package tracking system built with Next.js 15, TypeScript, Prisma, and PostgreSQL. It provides APIs for managing package delivery routes between post offices with authentication.

## Key Commands

### Development
```bash
npm run dev          # Start development server with Turbopack on localhost:3000
npm run build        # Build for production (Note: Fix import errors in app/api/layout.tsx first)
npm start            # Start production server
```

### Code Quality
```bash
npm run lint         # Run ESLint (has warnings/errors that need fixing)
npx tsc --noEmit     # Type check without building
```

### Database
```bash
npx prisma generate  # Generate Prisma client
npx prisma migrate dev  # Create and apply migrations
npx prisma studio    # Open database GUI
```

## Architecture

### Tech Stack
- **Framework**: Next.js 15.5.4 with App Router and Turbopack
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens with bcrypt password hashing
- **Styling**: Tailwind CSS v4

### Database Schema
Main entities:
- **User**: Stores user accounts (id, name, email, password, userType)
- **Package**: Core tracking entity (ETA, weight, fragile, dispatchDate, notes)
- **PackageStatus**: Tracks package state (arrived, canceled, transit)
- **Location**: Post office locations (name)
- **Address**: Delivery destinations

### API Structure
All APIs are in `app/api/`:

**Authentication** (`/api/auth/`)
- `POST /login` - User login, returns JWT token
- `POST /register` - User registration
- `GET /users` - List all users

**Package Management** (`/api/package/`)
- `POST /package` - Create new package
- `GET/PUT /package/[packageId]` - Get/update specific package

**Route Management** (`/api/route/`)
- `GET /route/[locationId]` - Get packages at location and available destinations
- `PUT /route/package/[packageId]` - Update package location/status

### Key Files
- `lib/prisma.ts` - Prisma client singleton
- `lib/utils.ts` - TypeScript interfaces for API data structures
- `prisma/schema.prisma` - Database schema definition

## Development Guidelines

### API Response Patterns
- Success: Return data with appropriate status code (200, 201)
- Error: Return `{ error: "message" }` with status code
- Always wrap database operations in try-catch blocks

### Authentication
- JWT secret stored in `JWT_SECRET` environment variable
- Tokens expire after 7 days
- Include token in request headers for protected routes

### Common Issues to Fix
1. **Build Error**: `app/api/layout.tsx` has incorrect CSS import path
2. **Lint Warnings**: Unused variables in error handlers need cleanup
3. **Type Errors**: Replace `Boolean` with `boolean` in interfaces (lib/utils.ts)
4. **No Migrations**: Run `npx prisma migrate dev` to initialize database

## Environment Setup
Required `.env` variables:
```
DATABASE_URL="postgresql://..."
JWT_SECRET="your-secret-key"
```