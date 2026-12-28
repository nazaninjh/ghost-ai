"use client"

import { useState } from "react"

export interface MockProject {
  id: string
  name: string
  role: "owner" | "collaborator"
}

export type ProjectDialogState =
  | { type: "create" }
  | { type: "rename"; projectId: string }
  | { type: "delete"; projectId: string }
  | null

const INITIAL_PROJECTS: MockProject[] = [
  { id: "mock-owned-project", name: "Orbit Commerce", role: "owner" },
  {
    id: "mock-shared-project",
    name: "Harbor Analytics",
    role: "collaborator",
  },
]

export interface ProjectDialogsController {
  closeDialog: () => void
  dialog: ProjectDialogState
  dialogProject: MockProject | undefined
  formName: string
  isLoading: boolean
  openCreateDialog: () => void
  openDeleteDialog: (project: MockProject) => void
  openRenameDialog: (project: MockProject) => void
  projects: MockProject[]
  setFormName: (name: string) => void
  slugPreview: string
  submitDialog: () => Promise<void>
}

export function useProjectDialogs(): ProjectDialogsController {
  const [projects, setProjects] = useState(INITIAL_PROJECTS)
  const [dialog, setDialog] = useState<ProjectDialogState>(null)
  const [formName, setFormName] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const dialogProject =
    dialog && dialog.type !== "create"
      ? projects.find((project) => project.id === dialog.projectId)
      : undefined
  const slugPreview = formName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

  const closeDialog = () => {
    setDialog(null)
    setFormName("")
  }

  const openCreateDialog = () => {
    setFormName("")
    setDialog({ type: "create" })
  }

  const openRenameDialog = (project: MockProject) => {
    if (project.role !== "owner") {
      return
    }

    setFormName(project.name)
    setDialog({ type: "rename", projectId: project.id })
  }

  const openDeleteDialog = (project: MockProject) => {
    if (project.role !== "owner") {
      return
    }

    setFormName("")
    setDialog({ type: "delete", projectId: project.id })
  }

  const submitDialog = async () => {
    if (!dialog || isLoading) {
      return
    }

    const trimmedName = formName.trim()
    if (dialog.type !== "delete" && !trimmedName) {
      return
    }

    setIsLoading(true)
    try {
      await Promise.resolve()

      if (dialog.type === "create") {
        setProjects((currentProjects) => [
          ...currentProjects,
          { id: crypto.randomUUID(), name: trimmedName, role: "owner" },
        ])
      } else if (dialog.type === "rename") {
        setProjects((currentProjects) =>
          currentProjects.map((project) =>
            project.id === dialog.projectId && project.role === "owner"
              ? { ...project, name: trimmedName }
              : project
          )
        )
      } else {
        setProjects((currentProjects) =>
          currentProjects.filter(
            (project) =>
              project.id !== dialog.projectId || project.role !== "owner"
          )
        )
      }

      setDialog(null)
      setFormName("")
    } finally {
      setIsLoading(false)
    }
  }

  return {
    closeDialog,
    dialog,
    dialogProject,
    formName,
    isLoading,
    openCreateDialog,
    openDeleteDialog,
    openRenameDialog,
    projects,
    setFormName,
    slugPreview,
    submitDialog,
  }
}