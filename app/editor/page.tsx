"use client"

import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useProjectDialogsContext } from "@/components/editor/project-dialogs-context"

export default function EditorPage() {
  const { openCreateDialog } = useProjectDialogsContext()

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight text-copy-primary sm:text-3xl">
          Create a project or open an existing one
        </h1>
        <p className="text-sm leading-6 text-copy-muted sm:text-base">
          Start a new architecture workspace, or choose a project from the
          sidebar.
        </p>
      </div>
      <Button className="h-10 rounded-xl px-4" onClick={openCreateDialog} type="button">
        <Plus className="h-4 w-4" />
        New Project
      </Button>
    </div>
  )
}