# Architecture Context

## Stack

| Layer            | Technology                  | Role                                                           |
| ---------------- | ----------------------- | -------------------------------------------------------------- |
| Framework        | Next.js 16 + TypeScript | Full-stack app with server/client boundaries                   |
| UI               | Tailwind + shadcn/ui    | Component composition and styling                              |
| Auth             | NextAuth v4 + Google OAuth    | User identity and route protection                             |
| Database         | Prisma ORM 7 + PostgreSQL | Relational metadata: projects, collaborators, specs, task runs |
| Canvas           | Liveblocks + React Flow | Real-time collaborative canvas, presence, and cursors          |
| Background tasks | Trigger.dev             | Durable AI generation workflows                                |
| Artifact storage | Vercel Blob             | Canvas snapshots and generated Markdown specs                  |

## System Boundaries

- `app/api` — Authenticated request handlers: input validation, ownership checks, task triggering, and persistence.
- `trigger` — Long-running background jobs: AI design generation and spec generation.
- `lib` — Shared infrastructure: Prisma client, access control helpers, and utilities.
- `components` — UI composition: canvas surfaces, sidebars, dialogs, and interactive elements.
- `prisma/` — Prisma 7 schema files and database migrations.
- `prisma.config.ts` — Prisma 7 CLI schema and database connection configuration.
- `lib/prisma.ts` — cached, server-only Prisma Client singleton.
- `app/generated/prisma` — retained Prisma 8 starter artifacts; not used by the active application data layer.
- `data` — Legacy local directory. Not used for new artifacts.

## Storage Model

- **Database**: metadata, ownership, relationships, and task run records.
- **Vercel Blob**: generated artifacts — canvas snapshots at `canvas/{projectId}.json` and specs at `specs/{projectId}/{specId}.md`.
- Project records, spec records, and task run records belong in PostgreSQL.
- Canvas content and Markdown output are stored in and retrieved from Vercel Blob.
- The blob URL is stored in the database (`canvasJsonPath`, `filePath`) as the reference to the artifact.

## Auth and Collaboration Model

- NextAuth uses Google OAuth with encrypted JWT sessions and no database adapter for the initial authentication feature.
- First-time Google sign-in creates an account through Google; the app does not collect or store passwords.
- The Google provider identity is exposed as the session user ID; profile management remains with Google until an application profile store is specified.
- `NEXT_PUBLIC_SIGN_IN_URL` and `NEXT_PUBLIC_SIGN_UP_URL` identify the public auth routes; Google credentials and `NEXTAUTH_SECRET` are required to enable sign-in.
- The root `proxy.ts` performs optimistic route checks; protected server layouts and data handlers must still verify sessions and authorization.
- `Project.ownerId` stores the authenticated NextAuth session user ID; the initial auth setup has no Prisma `User` model or database adapter.
- Every project has a single owner.
- Projects can include additional collaborators.
- Only authenticated users can access protected routes.
- Only the owner or a collaborator can mutate project resources.
- Liveblocks room tokens are issued only after verifying project membership.

## Starter System Designs

- Prebuilt templates are static canvas snapshots stored in the codebase.
- Templates are loaded into the active Liveblocks room when a user imports one.
- Import can occur on canvas creation or from within the editor at any time.
- Template data follows the same node/edge schema as user-created canvas content.
- Templates do not require a separate database record; they are resolved by template ID at import time.

## AI Generation Model

### Design Generation

- Input: user prompt, project context, and current canvas state.
- Execution: durable background task via Trigger.dev.
- Output: structured node and edge updates written into the shared Liveblocks room.

### Spec Generation

- Input: current canvas graph and project context.
- Execution: durable background task via Trigger.dev.
- Output: Markdown technical spec saved to the filesystem and linked to the project in the database.

## Invariants

1. Request handlers do not run long-lived AI work — that belongs in background tasks.
2. Metadata and large generated artifacts are stored in separate layers.
3. Auth and ownership are enforced at every mutation boundary.
4. Client components are used only where browser interactivity or real-time state requires them.
5. The canvas schema must remain consistent between user-created content and imported templates.
