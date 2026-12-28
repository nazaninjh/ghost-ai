"use client"

import type { ReactNode } from "react"
import { useState } from "react"

import { ProjectDialogs } from "@/components/editor/project-dialogs"
import { ProjectDialogsContext } from "@/components/editor/project-dialogs-context"
import { EditorNavbar } from "@/components/editor/editor-navbar"
import { ProjectSidebar } from "@/components/editor/project-sidebar"
import { useProjectDialogs } from "@/components/editor/use-project-dialogs"

interface EditorWorkspaceProps {
  children: ReactNode
}

export function EditorWorkspace({ children }: EditorWorkspaceProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const projectDialogs = useProjectDialogs()

  return (
    <ProjectDialogsContext.Provider value={projectDialogs}>
      <main className="relative flex min-h-screen flex-col bg-base">
        <EditorNavbar
          isSidebarOpen={isSidebarOpen}
          onSidebarToggle={() => setIsSidebarOpen((isOpen) => !isOpen)}
        />
        <ProjectSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <section aria-label="Editor canvas" className="min-h-0 flex-1">
          {children}
        </section>
      </main>
      <ProjectDialogs />
    </ProjectDialogsContext.Provider>
  )
}