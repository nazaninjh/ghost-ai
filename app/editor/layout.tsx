import type { ReactNode } from "react"
import { Suspense } from "react"
import { redirect } from "next/navigation"

import { EditorWorkspace } from "@/components/editor/editor-workspace"
import { getAuthSession } from "@/lib/auth/session"
import { SIGN_IN_URL } from "@/lib/auth/routes"

interface EditorLayoutProps {
  children: ReactNode
}

export default function EditorLayout({ children }: EditorLayoutProps) {
  return (
    <Suspense fallback={<div aria-busy="true" className="min-h-screen bg-base" />}>
      <ProtectedEditorLayout>{children}</ProtectedEditorLayout>
    </Suspense>
  )
}

async function ProtectedEditorLayout({ children }: EditorLayoutProps) {
  const session = await getAuthSession()

  if (!session) {
    redirect(SIGN_IN_URL)
  }

  return <EditorWorkspace>{children}</EditorWorkspace>
}