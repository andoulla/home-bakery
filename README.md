# Todo App

|             |                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| :---------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **CI**      | [![CI](https://github.com/andoulla/todo-app/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/andoulla/todo-app/actions/workflows/ci.yml) [![Lighthouse CI](https://github.com/andoulla/todo-app/actions/workflows/lighthouse.yml/badge.svg?branch=main)](https://github.com/andoulla/todo-app/actions/workflows/lighthouse.yml)                                                                                   |
| **Stack**   | ![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js) ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black) ![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white) |
| **Tooling** | ![Jest](https://img.shields.io/badge/tested_with-Jest-C21325?logo=jest&logoColor=white) ![ESLint](https://img.shields.io/badge/ESLint-enabled-4B32C3?logo=eslint&logoColor=white) ![Prettier](https://img.shields.io/badge/code_style-Prettier-F7B93E?logo=prettier&logoColor=black)                                                                                                                                                 |
| **Meta**    | [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE) ![Last commit](https://img.shields.io/github/last-commit/andoulla/todo-app)                                                                                                                                                                                                                                                                            |

Portfolio Todo app. Next.js (App Router, SSR) frontend, NestJS + Prisma + PostgreSQL backend. Strict TypeScript, full test coverage, single-command monorepo tooling — built to learn the stack.

> Swap `andoulla/todo-app` in the badges above once pushed to your own GitHub repo.

## Stack

- **Frontend:** Next.js 16 (App Router, SSR), React 19, TypeScript, MUI + Emotion, Recharts
- **Backend:** NestJS 11, Prisma 6, PostgreSQL
- **Testing:** Jest, React Testing Library, jest-axe (frontend); Jest (backend). No e2e layer.
- **Tooling:** shared ESLint (flat config) + Prettier for both workspaces, Conventional Commits via commitlint + git hooks

## Getting started

```bash
yarn install
cp backend/.env.example backend/.env
cp frontend/.env.local.example frontend/.env.local
yarn db:up                                    # starts local Postgres
yarn workspace backend prisma migrate dev      # after you've defined models in schema.prisma
yarn dev                                       # backend :3001, frontend :3000
```

## Scripts (run from repo root)

| Script                         | What it does                                    |
| ------------------------------ | ----------------------------------------------- |
| `yarn start`                   | colima (if needed) + postgres + both workspaces |
| `yarn dev`                     | run both workspaces in watch mode               |
| `yarn build`                   | production build, both workspaces               |
| `yarn lint` / `lint:fix`       | ESLint, whole repo, one config                  |
| `yarn format` / `format:check` | Prettier, whole repo                            |
| `yarn typecheck`               | `tsc --noEmit`, both workspaces                 |
| `yarn test` / `test:coverage`  | Jest, both workspaces                           |
| `yarn db:up` / `db:down`       | local Postgres via Docker                       |

## CI/CD

- **[CI](.github/workflows/ci.yml)** — lint, format check, typecheck, test (with coverage), build. Runs on every PR and push to `main`. Coverage badge patched to a Gist on push to `main` (needs `GIST_TOKEN`/`GIST_ID` secrets — see the `Update coverage badges` step).
- **[Lighthouse CI](.github/workflows/lighthouse.yml)** — builds and boots both workspaces, audits `/todos` and `/reports` for Performance/Accessibility/Best Practices/SEO. Informational, doesn't block merges.

## Project structure

```
todo-app/
├── frontend/     Next.js app (App Router, SSR)
├── backend/      NestJS API
├── docker-compose.yml   local Postgres
└── eslint.config.mjs    shared lint config, both workspaces
```

See each workspace's TODO-marked stub files for what's scaffolded vs. left to build.
