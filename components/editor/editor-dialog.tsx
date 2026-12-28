"use client"

import type { ReactNode } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface EditorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  children: ReactNode
  footerActions: ReactNode
}

export function EditorDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footerActions,
}: EditorDialogProps) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="gap-6 rounded-3xl border border-surface-border bg-surface p-6 text-copy-primary sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-copy-primary">{title}</DialogTitle>
          <DialogDescription className="text-copy-muted">
            {description}
          </DialogDescription>
        </DialogHeader>
        <div className="text-sm text-copy-secondary">{children}</div>
        <DialogFooter className="-mx-6 -mb-6 rounded-b-3xl border-surface-border bg-elevated p-6">
          {footerActions}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}