# Todo App

Portfolio Todo app. Next.js (App Router, SSR) frontend + NestJS/Prisma/PostgreSQL backend, monorepo (yarn workspaces).

## Tech stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript strict, MUI + Emotion, Recharts
- **Backend:** NestJS 11, Prisma 6, PostgreSQL (Docker locally, Neon in prod)
- **Testing:** Jest + RTL + jest-axe (frontend), Jest (backend). No e2e.
- **Lint/format:** one root `eslint.config.mjs` for both workspaces. Prettier owns formatting; ESLint owns correctness only.
- Package manager: **yarn** (workspaces root)

## Verifying changes

- Never run typecheck, lint, tests, the dev server, or a browser/screenshot yourself — the user runs all verification.
- After changes, walk the user through them one at a time: one change, wait for confirmation, then the next.

## Planning

- Plans must carry enough detail to implement without re-scanning already-read files: exact file paths, relevant code/line numbers, function signatures.

## Structure

```
frontend/src/
├── app/          routes (Server Components, thin — delegate to views/)
├── views/        real component logic, 'use client'
├── hooks/        client-side state
├── lib/api/      server-only fetch functions
└── testing/      typed mock builders

backend/src/
├── common/       shared filters/interceptors/pipes
├── config/       env/config setup
├── prisma/       PrismaModule + PrismaService
├── todos/        feature module: controller, service, dto/
└── reports/      feature module
```

Scaffolded with TODO-marked stubs — see each module/view folder for what's left to build.

## Conventions

- No custom sibling-folder ESLint rule — layering is a soft convention, not enforced.
- Circular imports caught by `import/no-cycle` (eslint-plugin-import).
- No e2e tests — unit tests only, mocking `PrismaService` on the backend.
