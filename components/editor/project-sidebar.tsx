"use client"

import { Button } from "@/components/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { FolderOpen, Plus, UsersRound, X } from "lucide-react"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      aria-hidden={!isOpen}
      aria-labelledby="project-sidebar-title"
      className={`fixed bottom-0 left-0 top-16 z-40 flex w-80 max-w-[calc(100vw-1rem)] flex-col border-r border-surface-border bg-surface shadow-2xl transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
      inert={!isOpen}
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-surface-border px-5">
        <h2
          className="text-base font-semibold text-copy-primary"
          id="project-sidebar-title"
        >
          Projects
        </h2>
        <Button
          aria-label="Close project sidebar"
          onClick={onClose}
          size="icon"
          type="button"
          variant="ghost"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <Tabs
        className="flex min-h-0 flex-1 flex-col gap-4 p-4"
        defaultValue="my-projects"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="my-projects">My Projects</TabsTrigger>
          <TabsTrigger value="shared">Shared</TabsTrigger>
        </TabsList>
        <TabsContent className="min-h-0 flex-1" value="my-projects">
          <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-border-subtle px-6 text-center">
            <FolderOpen
              aria-hidden="true"
              className="mb-3 h-5 w-5 text-copy-faint"
            />
            <p className="text-sm font-medium text-copy-secondary">
              No projects yet
            </p>
          </div>
        </TabsContent>
        <TabsContent className="min-h-0 flex-1" value="shared">
          <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-border-subtle px-6 text-center">
            <UsersRound
              aria-hidden="true"
              className="mb-3 h-5 w-5 text-copy-faint"
            />
            <p className="text-sm font-medium text-copy-secondary">
              No shared projects
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="shrink-0 border-t border-surface-border p-4">
        <Button className="h-10 w-full rounded-xl" type="button">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>
    </aside>
  )
}