"use client"

import { LogOut, UserRound } from "lucide-react"
import { signOut, useSession } from "next-auth/react"

import { Button } from "@/components/ui/button"
import { SIGN_IN_URL } from "@/lib/auth/routes"

export function ProfileMenu() {
  const { data: session, status } = useSession()

  if (status !== "authenticated" || !session?.user) {
    return (
      <Button aria-label="Profile" disabled size="icon" variant="ghost">
        <UserRound aria-hidden="true" className="h-5 w-5" />
      </Button>
    )
  }

  const displayName = session.user.name || session.user.email || "Google account"
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()

  return (
    <details className="group relative">
      <summary
        aria-label="Open profile menu"
        className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-surface-border bg-elevated text-sm font-medium text-copy-primary transition-colors hover:bg-subtle [&::-webkit-details-marker]:hidden"
      >
        {initials || <UserRound aria-hidden="true" className="h-4 w-4" />}
      </summary>
      <div className="absolute right-0 top-11 z-50 w-64 rounded-2xl border border-surface-border bg-elevated p-2 shadow-xl">
        <div className="border-b border-surface-border px-3 py-2">
          <p className="truncate text-sm font-medium text-copy-primary">{displayName}</p>
          {session.user.email && (
            <p className="truncate text-xs text-copy-muted">{session.user.email}</p>
          )}
        </div>
        <a
          className="mt-1 flex min-h-9 items-center rounded-lg px-3 text-sm text-copy-secondary transition-colors hover:bg-subtle hover:text-copy-primary"
          href="https://myaccount.google.com/"
          rel="noreferrer"
          target="_blank"
        >
          Google account settings
        </a>
        <Button
          className="mt-1 w-full justify-start"
          onClick={() => void signOut({ callbackUrl: SIGN_IN_URL })}
          size="sm"
          variant="ghost"
        >
          <LogOut aria-hidden="true" className="h-4 w-4" />
          Sign out
        </Button>
      </div>
    </details>
  )
}