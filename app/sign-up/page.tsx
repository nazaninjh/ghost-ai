import { Suspense } from "react"
import { redirect } from "next/navigation"

import { AuthPage } from "@/components/auth/auth-page"
import { isGoogleAuthConfigured } from "@/lib/auth"
import { SIGN_UP_URL } from "@/lib/auth/routes"
import { getAuthSession } from "@/lib/auth/session"

export default function SignUpPage() {
  return (
    <Suspense fallback={<div aria-busy="true" className="min-h-screen bg-base" />}>
      <SignUpContent />
    </Suspense>
  )
}

async function SignUpContent() {
  const session = await getAuthSession()

  if (session) {
    redirect("/editor")
  }

  if (SIGN_UP_URL !== "/sign-up") {
    redirect(SIGN_UP_URL)
  }

  return <AuthPage googleAuthConfigured={isGoogleAuthConfigured} mode="sign-up" />
}