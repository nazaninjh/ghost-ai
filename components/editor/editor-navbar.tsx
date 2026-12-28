"use client"

import { Button } from "@/components/ui/button"
import { ProfileMenu } from "@/components/auth/profile-menu"
import { PanelLeftClose, PanelLeftOpen } from "lucide-react"

interface EditorNavbarProps {
  isSidebarOpen: boolean
  onSidebarToggle: () => void
}

export function EditorNavbar({
  isSidebarOpen,
  onSidebarToggle,
}: EditorNavbarProps) {
  return (
    <header className="relative z-50 h-16 shrink-0 border-b border-surface-border bg-surface">
      <nav
        aria-label="Editor navigation"
        className="grid h-full grid-cols-3 items-center px-4"
      >
        <div className="flex items-center">
          <Button
            aria-label={isSidebarOpen ? "Close project sidebar" : "Open project sidebar"}
            onClick={onSidebarToggle}
            size="icon"
            type="button"
            variant="ghost"
          >
            {isSidebarOpen ? (
              <PanelLeftClose className="h-5 w-5" />
            ) : (
              <PanelLeftOpen className="h-5 w-5" />
            )}
          </Button>
        </div>
        <div aria-hidden="true" className="min-w-0" />
        <div className="flex justify-end">
          <ProfileMenu />
        </div>
      </nav>
    </header>
  )
}