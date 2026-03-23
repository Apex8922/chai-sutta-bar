# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.
This project is the **Chai Sutta Bar Araria** full-stack café website.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite, Tailwind CSS, shadcn/ui, Zustand, React Query, Framer Motion

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── chai-sutta-bar/     # React frontend (Chai Sutta Bar website)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # seed.ts - seeds menu items into DB
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Application Features

### Public Website (`artifacts/chai-sutta-bar`)
- **Home page**: Hero with café photos, About section, Popular Items, Contact/Location, Footer
- **Menu page**: All menu items with category filter tabs (Tea, Coffee, Snacks, Combos, Beverages), search, Add to Cart
- **Cart page**: Cart items with quantity controls, checkout form (name, phone, notes), order placement
- **Admin Login** (`/admin`): Password: `20108922`
- **Admin Dashboard** (`/admin/dashboard`): Orders tab + Menu management (add/edit/delete items)

### API (`artifacts/api-server`)
- `GET /api/menu` - Get all menu items
- `POST /api/menu` - Create menu item (admin)
- `PUT /api/menu/:id` - Update menu item (admin)
- `DELETE /api/menu/:id` - Delete menu item (admin)
- `POST /api/orders` - Place an order
- `GET /api/orders` - Get all orders (admin)
- `POST /api/admin/login` - Admin login (password: 20108922)

### Database Schema (`lib/db/src/schema/`)
- `menuItemsTable` - Menu items with name, price, description, category, imageUrl, isPopular, isAvailable
- `ordersTable` - Orders with customerName, phone, notes, items (JSONB), totalAmount, status

### Admin Authentication
- Admin password: `20108922`
- Admin token (in header `x-admin-token`): `admin-csb-20108922`
- Token can be overridden via env vars: `ADMIN_PASSWORD` and `ADMIN_TOKEN`

## Seeding Data
Run `pnpm --filter @workspace/scripts run seed` to seed 18 menu items (already done).

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts`, `menu.ts`, `orders.ts`, `admin.ts`
- Depends on: `@workspace/db`, `@workspace/api-zod`

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

- `src/schema/menuItems.ts` — menu items table with category enum
- `src/schema/orders.ts` — orders table with JSONB items and status enum
- `drizzle.config.ts` — Drizzle Kit config
