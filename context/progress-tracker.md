# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Prisma schema and data layer (feature spec `05-prisma.md`) complete; project-dialog verification is next.

## Current Goal

- Verify project-dialog actions and slug preview; continue the project data layer only as later feature specs define it.

## Completed

- Scaffolded Next.js 16.5.3 with pnpm and cleaned the starter page/assets.
- Configured the Nova shadcn preset, added all seven UI primitives, mapped the dark-only UI palette, and verified `cn()` merging; lint and production build pass.
- Added the three-section editor navbar, floating project sidebar with My Projects and Shared empty states, and reusable token-styled dialog composition.
- Integrated the editor chrome through the root layout and rendered route content inside its canvas; the root layout and page remain Server Components.
- Verified the editor chrome with a successful ESLint run and Next.js production build, including TypeScript checks.
- Implemented NextAuth Google OAuth, public sign-in/sign-up pages, protected editor routing, root redirects, and a profile/logout menu; lint and production build pass.
- Added route-local Suspense boundaries around request-time session checks to support Next.js prerendering and instant navigation.
- Redesigned sign-in and sign-up as centered, token-styled single-panel pages, keeping the responsive form-only mobile layout and Google OAuth behavior.
- Refined the auth panel with a narrower desktop width, viewport-aware height cap, subtle surface elevation, and tighter form spacing.
- Generated the Prisma 8 PostgreSQL starter contract/runtime and artifacts under `app/generated/prisma`; these are retained but unused by the active Prisma 7 data layer.
- Added the Prisma 7 multi-file PostgreSQL schema, Project and ProjectCollaborator models, cached server-only client, and the initial migration; generated the client and applied the migration successfully.

## In Progress

- Implementing the project-dialog feature with local mock data only; no API calls or persistence.
- Live Google OAuth sign-in and logout remain unverified until valid provider credentials and `NEXTAUTH_SECRET` are configured.

## Next Up

- Verify project dialog actions, slug preview, TypeScript, and lint; then configure Google OAuth in `.env.local` and verify its session lifecycle.

## Open Questions

- Navbar center-section content is not specified; reserve the section without adding product behavior.
- Additional PostgreSQL models for specs and task runs have not yet been specified; the generated Prisma 8 `User` and `Post` models are starter examples and are not part of this feature.
- Prisma's current docs say standalone Accelerate retired on 2026-12-08; hosted Prisma Postgres `prisma+postgres://` URLs remain temporarily supported, so revisit that branch before its announced cutoff.

## Architecture Decisions

- Use shadcn's Nova preset with the dark-only CSS-variable palette defined in `context/ui-context.md`.
- Use NextAuth v4 with Google OAuth, encrypted JWT sessions, and no database adapter for the initial auth feature; first-time sign-in through Google is the sign-up path.

## Session Notes

- `lib/utils.ts` re-exports the Nova preset's Tailwind-merging `cn` helper; generated files in `components/ui/` were left unmodified.
- Feature spec `02-editor-chrome.md` is complete; the shared editor frame is mounted by the root layout, app-level components use existing UI primitives, and the right navbar section remains empty.
- `pnpm lint` and `pnpm build` both pass for the editor chrome implementation.
- Feature spec `03-auth.md` documents the Google OAuth provider, required environment variables, and app-owned alternatives to NextAuth v4's unavailable built-in sign-up and profile-button components. `pnpm lint`, `pnpm build`, and the production route smoke check pass; the smoke check verified missing-credential redirects and the auth-page setup notice. Live OAuth awaits Google credentials.
- Updated the auth header to use a grid container for `gap-7`, so the gap separates the brand row from the auth heading.
- Prisma feature checks passed: schema validation, client generation, TypeScript, focused ESLint, production build, and `prisma migrate status`. Repository-wide `pnpm lint` still reports unrelated errors in pre-existing generated Prisma 8 and skill-upgrade files.
