NextAuth is installed. Wire it into the Next.js app.

## Design

Use  `dark` theme.

use the app’s existing CSS variables. Do not hardcode colors.

Sign-in and sign-up pages:

- large screens: simple one panel layout, the form will be centered in the middle
- small screens: form only
- no gradients
- no oversized hero sections
- no feature cards
- no scroll-heavy layouts

Keep the layout minimal and professional.

## Implementation

Wrap the root layout with next-auth `SessionProvider`.

Create sign-in and sign-up pages with app-owned UI that calls NextAuth's Google OAuth flow. NextAuth v4 has no built-in sign-up form; first-time Google sign-in creates the account through Google.

Use encrypted JWT sessions without a database adapter for this feature. The profile menu shows the signed-in user's Google identity and links to Google account settings; do not collect or store passwords.

Use `proxy.ts` at the project root, not `middleware.ts`.

Define the public auth routes with `NEXT_PUBLIC_SIGN_IN_URL` and `NEXT_PUBLIC_SIGN_UP_URL` (defaulting to `/sign-in` and `/sign-up`). Protect everything else by default, while allowing NextAuth's `/api/auth/*` endpoints.

Update `/`:

- authenticated users redirect to `/editor`
- unauthenticated users redirect to `/sign-in`

Add an app-owned profile menu to the editor navbar right section for profile information, Google account settings, and logout; NextAuth v4 does not provide a `UserButton` component.

## Check When Done

- `proxy.ts` exists at the root
- all app routes are protected except sign-in/sign-up and NextAuth `/api/auth/*` endpoints
- auth pages use CSS variables with no hardcoded colors
- `SessionProvider ` wraps the root layout
- `pnpm run build` passes
