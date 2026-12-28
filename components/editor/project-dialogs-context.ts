"use client"

import { createContext, useContext } from "react"

import type { ProjectDialogsController } from "@/components/editor/use-project-dialogs"

export const ProjectDialogsContext =
  createContext<ProjectDialogsController | null>(null)

export function useProjectDialogsContext() {
  const context = useContext(ProjectDialogsContext)

  if (!context) {
    throw new Error(
      "useProjectDialogsContext must be used within a ProjectDialogsContext provider"
    )
  }

  return context
}