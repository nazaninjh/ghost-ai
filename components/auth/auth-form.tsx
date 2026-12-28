"use client"

import Link from "next/link"
import { signIn } from "next-auth/react"
import { CircleHelp, LockKeyhole, Workflow } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SIGN_IN_URL, SIGN_UP_URL } from "@/lib/auth/routes"

interface AuthFormProps {
  mode: "sign-in" | "sign-up"
  googleAuthConfigured: boolean
}

export function AuthForm({ mode, googleAuthConfigured }: AuthFormProps) {
  const isSignUp = mode === "sign-up"

  return (
    <div className="w-full">
      <header className="grid gap-y-2">
        <div className="flex items-center gap-7">
          <div className="flex size-10 items-center justify-center rounded-xl bg-accent-dim text-brand">
            <Workflow aria-hidden="true" className="size-5" />
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-semibold tracking-tight text-copy-primary">Ghost AI</p>
            <p className="text-[0.65rem] font-medium tracking-[0.16em] text-copy-faint">
              SYSTEM DESIGN WORKSPACE
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.15em] text-brand">
            {isSignUp ? "Get started" : "Member access"}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-copy-primary">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-sm leading-5 text-copy-muted">
            {isSignUp
              ? "Start designing with your Google account."
              : "Sign in to continue to your workspace."}
          </p>
        </div>
      </header>

      <div className="mt-6 space-y-3">
        <Button
          className="h-11 w-full cursor-pointer gap-3 rounded-xl border border-border-subtle bg-elevated text-sm font-medium text-copy-primary shadow-sm hover:border-brand/50 hover:bg-subtle"

          disabled={!googleAuthConfigured}
          onClick={() => void signIn("google", { callbackUrl: "/editor" })}
          type="button"
        >
          <span aria-hidden="true" className="font-semibold text-copy-secondary">
            G
          </span>
          Continue with Google
        </Button>

        {!googleAuthConfigured && (
          <div
            className="flex gap-3 rounded-xl border border-surface-border bg-base px-3 py-2.5"
            role="status"
          >
            <CircleHelp aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-copy-muted" />
            <p className="text-xs leading-5 text-copy-muted">
              Google sign-in is not configured. Set{" "}
              <span className="font-mono text-copy-secondary">GOOGLE_CLIENT_ID</span>,{" "}
              <span className="font-mono text-copy-secondary">GOOGLE_CLIENT_SECRET</span>, and{" "}
              <span className="font-mono text-copy-secondary">NEXTAUTH_SECRET</span> to enable it.
            </p>
          </div>
        )}
      </div>

      <footer className="mt-6 border-t border-surface-border pt-4">
        <p className="text-center text-sm text-copy-muted">
          {isSignUp ? "Already have an account?" : "New to Ghost AI?"}{" "}
          <Link
            className="font-medium text-brand underline-offset-4 hover:underline"
            href={isSignUp ? SIGN_IN_URL : SIGN_UP_URL}
          >
            {isSignUp ? "Sign in" : "Create an account"}
          </Link>
        </p>
        <p className="mt-3 flex items-center justify-center gap-2 text-xs text-copy-faint">
          <LockKeyhole aria-hidden="true" className="size-3.5" />
          Your Google password is never shared with Ghost AI.
        </p>
      </footer>
    </div>
  )
}