import { Suspense } from "react"
import { redirect } from "next/navigation"

import { getAuthSession } from "@/lib/auth/session"
import { SIGN_IN_URL } from "@/lib/auth/routes"

export default function Home() {
  return (
    <Suspense fallback={<div aria-busy="true" className="min-h-screen bg-base" />}>
      <HomeRedirect />
    </Suspense>
  )
}

async function HomeRedirect() {
  const session = await getAuthSession()

  return redirect(session ? "/editor" : SIGN_IN_URL)
}
