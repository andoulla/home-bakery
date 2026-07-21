# Architecture

## Overview

Two services, one repo (yarn workspaces). Frontend renders on the server and talks to a separate backend API over HTTP — not a shared process, no shared code.

```mermaid
flowchart LR
  Browser -->|"page request"| Next["Next.js\n(SSR, App Router)"]
  Next -->|"fetch, server-only"| Nest["NestJS API\n/api/*"]
  Nest -->|"Prisma Client"| PG[("PostgreSQL")]
  Browser -.->|"Server Actions\n(mutations)"| Next
```

## Request flow

**Reads (page load):**
`Browser → Next.js Server Component → fetch(backend) → NestJS controller → service → Prisma → Postgres → data flows back down → HTML rendered on server → sent to browser`

**Writes (create/update/delete/toggle):**
`Browser → Server Action (runs on Next.js server) → fetch(backend) → NestJS → Prisma → Postgres → revalidatePath → page re-renders with fresh data`

Nothing fetches the backend directly from the browser — the backend URL is a server-only env var (`API_URL`), never shipped to the client.

## Monorepo layout

```
todo-app/
├── frontend/         Next.js — App Router pages, views, Server Actions
├── backend/          NestJS — controllers, services, Prisma
├── docker-compose.yml   local Postgres
└── eslint.config.mjs    one lint config, both workspaces
```

- `frontend/src/app/` — routes only, thin, delegate to `views/`
- `frontend/src/views/` — actual component logic (`'use client'`)
- `frontend/src/lib/api/` — server-only fetch functions
- `backend/src/todos/`, `backend/src/reports/` — feature modules (controller + service + dto)
- `backend/src/prisma/` — `PrismaService`, injected everywhere via DI

## Deploy split

- Frontend + backend deploy separately (different processes, different scaling needs)
- Local/CI: Postgres in Docker. Production: Neon (managed Postgres)

---

## Glossary

| Tool                            | What it is                                                                                       |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Next.js**                     | React framework — routing, server rendering, bundling                                            |
| **React**                       | UI library — components, state, rendering                                                        |
| **App Router**                  | Next.js's routing system (folder = route, `page.tsx` = the page)                                 |
| **Server Component**            | React component that renders on the server, can fetch data directly                              |
| **Server Action**               | Function that runs on the server, callable from a client component (used for mutations)          |
| **NestJS**                      | Node.js backend framework — controllers/services/modules, dependency injection                   |
| **Controller**                  | Nest class that defines HTTP routes                                                              |
| **Service**                     | Nest class that holds business logic, injected into controllers                                  |
| **Module**                      | Nest's unit of organization — groups a controller + service + their dependencies                 |
| **Dependency Injection (DI)**   | Pattern where a class receives what it needs (e.g. a service) instead of creating it itself      |
| **Prisma**                      | ORM — typed database client, generated from `schema.prisma`                                      |
| **Prisma Client**               | The generated, typed code you call to query the database                                         |
| **Migration**                   | A versioned, applied change to the database schema                                               |
| **PostgreSQL**                  | The relational database itself                                                                   |
| **Neon**                        | Managed/hosted PostgreSQL, used in production                                                    |
| **TypeScript**                  | Typed superset of JavaScript — catches type errors before runtime                                |
| **Yarn workspaces**             | Lets one repo hold multiple packages (`frontend`, `backend`) sharing one `node_modules`/lockfile |
| **ESLint**                      | Lints code for bugs/quality issues (not formatting)                                              |
| **Prettier**                    | Auto-formats code (quotes, spacing, wrapping)                                                    |
| **Jest**                        | Test runner — runs `.spec`/`.test` files, reports pass/fail + coverage                           |
| **React Testing Library (RTL)** | Renders React components in tests, queries them the way a user would                             |
| **jest-axe**                    | Runs accessibility checks inside Jest tests                                                      |
| **MUI**                         | Pre-built React UI components (buttons, forms, etc.)                                             |
| **Emotion**                     | CSS-in-JS library MUI uses under the hood for styling                                            |
| **Recharts**                    | React charting library (used for the reports chart)                                              |
| **class-validator**             | Decorator-based validation for Nest DTOs (e.g. `@IsString()`)                                    |
| **class-transformer**           | Converts plain JSON into typed class instances (pairs with class-validator)                      |
| **Docker**                      | Runs Postgres in an isolated container instead of installing it natively                         |
| **Colima**                      | Lightweight VM that runs the Docker engine on macOS (Docker Desktop alternative)                 |
| **docker-compose**              | Config file + CLI for defining/running multi-container setups (here: just Postgres)              |
| **commitlint**                  | Enforces Conventional Commits format on commit messages                                          |
| **git hooks**                   | Scripts that run automatically on git events (`pre-commit`, `commit-msg`)                        |
| **lint-staged**                 | Runs lint/format only on staged (about-to-be-committed) files                                    |
| **GitHub Actions**              | CI — runs lint/test/build automatically on push/PR                                               |
| **Lighthouse CI**               | Automated audit of performance/accessibility/SEO, run in CI                                      |
