import { Suspense } from "react"
import { redirect } from "next/navigation"

import { AuthPage } from "@/components/auth/auth-page"
import { isGoogleAuthConfigured } from "@/lib/auth"
import { SIGN_IN_URL } from "@/lib/auth/routes"
import { getAuthSession } from "@/lib/auth/session"

export default function SignInPage() {
  return (
    <Suspense fallback={<div aria-busy="true" className="min-h-screen bg-base" />}>
      <SignInContent />
    </Suspense>
  )
}

async function SignInContent() {
  const session = await getAuthSession()

  if (session) {
    redirect("/editor")
  }

  if (SIGN_IN_URL !== "/sign-in") {
    redirect(SIGN_IN_URL)
  }

  return <AuthPage googleAuthConfigured={isGoogleAuthConfigured} mode="sign-in" />
}