# Fintech Frontend Monorepo – React, TypeScript, PNPM & Turborepo

A scalable **React and TypeScript monorepo architecture** for building and managing multiple fintech web applications using **PNPM Workspaces, Turborepo, Vite, and React**.

This project demonstrates how multiple independent frontend applications can share a common design system, reusable UI component library, utilities, and development configurations within a unified repository.

## Key Features

- **Multi-Application Architecture:** Four independent fintech portals (Corporate, Customer, Admin, and Branch).
- **Monorepo Management:** Centralized dependency and workspace management using PNPM.
- **Build Orchestration:** Efficient task execution and caching with Turborepo.
- **Shared UI Component Library:** Reusable React components built with TypeScript.
- **Centralized Design System:** Shared design tokens and SVG icon library.
- **Shared Utility Package:** Common date, currency, number formatting, and application utilities.
- **Independent Applications:** Individual Vite development servers and production builds.
- **Testing Infrastructure:** Vitest and React Testing Library for unit and component testing.
- **Code Quality:** Shared ESLint and TypeScript configurations.

## 1. Project Objectives

The primary objectives of this monorepo are:

- Maintain multiple frontend applications in a single repository.
- Reuse common UI components across applications.
- Maintain a centralized design system.
- Share common utilities and business-independent logic.
- Standardize development configurations.
- Simplify dependency management.
- Orchestrate application builds and development tasks.
- Improve code consistency and maintainability.

## 2. Applications

This repository contains four independent web applications.

| Application | Responsibility | Development Port |
|---|---|---|
| Corporate Portal | Corporate banking and business operations | 3001 |
| Customer Portal | Customer banking and account services | 3002 |
| Admin Portal | Platform administration and management | 3003 |
| Branch Portal | Branch operations and employee services | 3004 |

Each application has:

- Its own source code.
- Its own application configuration.
- Its own dependencies.
- Its own development server.
- Its own production build.
- Its own deployment lifecycle.

Applications can consume shared workspace packages without duplicating their implementations.

## 3. Architecture Overview

```text
                  FINTECH MONOREPO
                         |
                  PNPM WORKSPACE
                         |
                    TURBOREPO
                         |
          +--------------+--------------+
          |              |              |
         Apps          Packages         Tools
          |              |              |
     +----+----+      +---+----+      +--+------+
     |    |    |      |        |      |         |
   Corp Cust Admin  Branch   UI     Utils   Configs
   Portal Portal Portal Portal  |      |       |
                                |      |     ESLint
                           Components API    TSConfig
                           Button    Currency
                           Input     Dates
                           Modal     Numbers
                           Table
                           Card
                                |
                          Design System
                                |
                       +--------+--------+
                       |                 |
                     Tokens            Icons
```

### Architectural Approach

The architecture separates applications, shared packages, design-system resources, and development tools.

- **Applications:** Independent fintech portals containing application-specific functionality.
- **Packages:** Reusable UI components and common utilities.
- **Design System:** Centralized design tokens and reusable SVG icons.
- **Tools:** Shared development configurations for ESLint and TypeScript.
- **Turborepo:** Coordinates builds, tests, type checking, and other development tasks.

## 4. Repository Structure

```text
fintech-monorepo/
│
├── apps/
│   ├── corporate-portal/
│   ├── customer-portal/
│   ├── admin-portal/
│   └── branch-portal/
│
├── design-system/
│   ├── tokens/
│   └── icons/
│
├── packages/
│   ├── ui/
│   └── utils/
│
├── tools/
│   ├── eslint-config/
│   └── tsconfig/
│
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── turbo.json
├── tsconfig.base.json
├── vitest.config.ts
├── vitest.setup.ts
├── eslint.config.js
├── .npmrc
├── .gitignore
└── README.md
```

## 5. Shared Packages

### 5.1 Design System

Location: `design-system/`

The design system provides consistent visual foundations across all applications.

#### Tokens

Location: `design-system/tokens/`

Responsibilities:

- Color palettes.
- Spacing.
- Typography.
- Theme definitions.
- CSS custom properties.

#### Icons

Location: `design-system/icons/`

Responsibilities:

- Reusable SVG icons.
- Individual icon components.
- Consistent icon styling.

### 5.2 UI Component Library

Location: `packages/ui/`

Provides reusable React components consumed by all four applications.

Implemented components:

- Button
- Input
- Modal
- Table
- Card

Responsibilities:

- Consistent component behavior.
- Reusable component styling.
- Accessibility.
- Component-level testing.
- Consistent user experience.

### 5.3 Utility Library

Location: `packages/utils/`

Provides common application-independent utilities.

Implemented utilities:

- Currency formatting.
- Date formatting.
- Number formatting.
- API response helpers.
- Common error handling.

Business-specific logic should remain inside the respective application.

## 6. Development Tools

### PNPM

PNPM manages dependencies and workspace packages.

Benefits:

- Efficient dependency installation.
- Workspace dependency linking.
- Reduced dependency duplication.
- Centralized package management.

### Turborepo

Turborepo orchestrates development tasks across the monorepo.

Responsibilities:

- Build orchestration.
- Task dependency management.
- Build caching.
- Parallel task execution.
- Task output management.

### TypeScript

All applications and shared packages use TypeScript.

A shared TypeScript configuration standardizes compiler settings.

### ESLint

A shared ESLint configuration enforces consistent coding standards.

### Vite

Each portal uses an independent Vite configuration.

Responsibilities:

- Development server.
- Fast development builds.
- Production bundling.
- Independent application configuration.

### Vitest and React Testing Library

Testing infrastructure provides:

- Unit testing.
- React component testing.
- DOM assertions.
- User interaction testing.
- Test coverage reporting.

## 7. Workspace Dependency Strategy

Internal packages use PNPM workspace dependencies.

Example:

```json
{
  "dependencies": {
    "@fintech/ui": "workspace:*",
    "@fintech/utils": "workspace:*",
    "@fintech/tokens": "workspace:*",
    "@fintech/icons": "workspace:*"
  }
}
```

This allows applications to consume shared packages directly from the monorepo.

Each shared package maintains its own package manifest and dependency definitions.

### Workspace Configuration

The `pnpm-workspace.yaml` file defines the workspace packages.

```yaml
packages:
  - "apps/*"
  - "design-system/*"
  - "packages/*"
  - "tools/*"
```

## 8. Application Independence

Each portal can be executed independently.

### Development URLs

| Application | Local URL |
|---|---|
| Corporate Portal | http://localhost:3001 |
| Customer Portal | http://localhost:3002 |
| Admin Portal | http://localhost:3003 |
| Branch Portal | http://localhost:3004 |

### Start All Applications

```bash
pnpm dev
```

### Start Individual Applications

```bash
pnpm dev:corporate
pnpm dev:customer
pnpm dev:admin
pnpm dev:branch
```

Each application maintains its own development server and configuration.

## 9. Build Strategy

Each application supports independent production builds.

### Build Individual Applications

```bash
pnpm build:corporate
pnpm build:customer
pnpm build:admin
pnpm build:branch
```

### Build All Applications

```bash
pnpm build
```

Turborepo determines task execution order based on declared package dependencies and configured task pipelines.

## 10. Testing Strategy

The project uses Vitest and React Testing Library.

### Run All Tests

```bash
pnpm test
```

### Run Tests in Watch Mode

```bash
pnpm test:watch
```

### Generate Test Coverage

```bash
pnpm test:coverage
```

### Run Tests Through Turborepo

```bash
pnpm turbo run test
```

Testing currently covers:

**Utility Package**

- Currency formatting.
- Number formatting.
- Date formatting.

**UI Component Package**

- Button.
- Input.
- Modal.
- Card.
- Table.

Shared packages can execute their tests independently.

## 11. Type Checking and Code Quality

### Type Checking

```bash
pnpm typecheck
```

### Linting

```bash
pnpm lint
```

### Automatically Fix Lint Issues

```bash
pnpm lint:fix
```

These commands help maintain consistent code quality across applications and shared packages.

## 12. Turborepo Task Orchestration

Turborepo coordinates development tasks using `turbo.json`.

Configured tasks include:

| Task | Purpose |
|---|---|
| build | Production builds with dependency ordering and caching |
| dev | Parallel development servers |
| lint | Code quality checks |
| typecheck | TypeScript validation |
| test | Unit and component testing |
| test:watch | Continuous test execution |

### Useful Turborepo Commands

```bash
# Run all production builds
pnpm turbo run build

# Run all tests
pnpm turbo run test

# Run type checking
pnpm turbo run typecheck

# Run linting
pnpm turbo run lint

# Run development servers
pnpm turbo run dev --parallel
```

Turborepo provides local caching to avoid unnecessary task execution when inputs have not changed.

## 13. Installation and Setup

### Prerequisites

Ensure the following tools are installed:

- Node.js
- PNPM
- Git

### Clone the Repository

```bash
git clone <repository-url>
```

### Navigate to the Project

```bash
cd fintech-monorepo
```

### Install Dependencies

```bash
pnpm install
```

### Start Development

```bash
pnpm dev
```

### Build Applications

```bash
pnpm build
```

### Run Tests

```bash
pnpm test
```

## 14. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend framework |
| TypeScript | Static typing |
| Vite | Development server and bundler |
| PNPM | Package management |
| Turborepo | Monorepo task orchestration |
| Vitest | Unit testing |
| React Testing Library | Component testing |
| ESLint | Code quality |
| CSS | Component styling and design tokens |

## 15. Architectural Principles

The following principles guide development:

1. **Code Reusability:** Common functionality should be implemented in shared packages.
2. **Application Independence:** Each portal should maintain its own business logic and application lifecycle.
3. **Separation of Concerns:** Shared UI, utilities, design tokens, and application logic should remain separated.
4. **Consistency:** Applications should follow common coding standards and design guidelines.
5. **Maintainability:** Shared configurations should minimize duplication.
6. **Scalability:** New applications and shared packages should be easy to introduce.
7. **Quality:** Changes should be validated through testing, linting, and type checking.

## 16. Why a Monorepo for Fintech Applications?

A monorepo provides several architectural advantages when managing multiple fintech applications.

- **Shared Development:** Multiple teams can work within a unified repository.
- **Consistent User Experience:** Shared components and design tokens help maintain visual consistency.
- **Code Reusability:** Common functionality is implemented once and consumed by multiple applications.
- **Centralized Dependency Management:** PNPM simplifies workspace dependency management.
- **Build Optimization:** Turborepo provides task orchestration and caching.
- **Independent Applications:** Each portal maintains its own development and production lifecycle.
- **Maintainability:** Shared configurations reduce duplication and simplify maintenance.

## 17. Scope of This POC

This POC focuses exclusively on monorepo architecture and workspace management.

The following are outside the scope of this POC:

- Micro-Frontend architecture.
- Module Federation.
- Runtime remote application loading.
- Distributed frontend deployment.
- Production authentication integration.
- Backend service implementation.

These topics can be evaluated through separate POCs.

---

**Project:** Fintech Monorepo  
**Architecture:** Monorepo  
**Package Manager:** PNPM  
**Build Orchestration:** Turborepo  
**Frontend:** React + TypeScript  
**Build Tool:** Vite  
**Testing:** Vitest + React Testing Library
