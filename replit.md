# WORLD RANDOM

WORLD RANDOM is a mobile-first travel discovery experience that reveals an unexpected city through a calm, immersive one-tap journey.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/world-random run dev` — run the WORLD RANDOM web app
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/world-random/src/App.tsx` — the welcome, reveal, and destination experience
- `artifacts/world-random/src/data/destinations.ts` — the local destination source of truth
- `artifacts/world-random/src/index.css` — the visual theme, responsive layout, and motion

## Architecture decisions

- The first version is intentionally frontend-only; destinations are local so the discovery loop stays instant and maintainable.
- The reveal uses a restrained timed transition rather than rapid random cycling to preserve the feeling of opening a door to somewhere new.
- Destination selection avoids repeating the current place whenever another option is available.

## Product

- A minimal welcome screen invites the user to explore without accounts or setup.
- A short reveal transitions into a visually dominant destination experience.
- Each destination includes a city, country, flag, tagline, fact, and three concise reasons to visit.
- “Discover another” returns the user to the same loop with a different destination.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
