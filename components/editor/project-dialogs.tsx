"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { EditorDialog } from "@/components/editor/editor-dialog"
import { useProjectDialogsContext } from "@/components/editor/project-dialogs-context"

export function ProjectDialogs() {
  const {
    closeDialog,
    dialog,
    dialogProject,
    formName,
    isLoading,
    setFormName,
    slugPreview,
    submitDialog,
  } = useProjectDialogsContext()

  if (!dialog) {
    return null
  }

  const projectName = dialogProject?.name ?? "this project"
  const title =
    dialog.type === "create"
      ? "Create Project"
      : dialog.type === "rename"
        ? "Rename Project"
        : "Delete Project"
  const description =
    dialog.type === "create"
      ? "Give your architecture workspace a name."
      : dialog.type === "rename"
        ? `Change the name of “${projectName}”.`
        : `“${projectName}” will be deleted. This action cannot be undone.`
  const actionLabel =
    dialog.type === "create"
      ? "Create Project"
      : dialog.type === "rename"
        ? "Save Changes"
        : "Delete Project"

  return (
    <EditorDialog
      description={description}
      footerActions={
        <>
          <Button
            disabled={isLoading}
            onClick={closeDialog}
            type="button"
            variant="outline"
          >
            Cancel
          </Button>
          <Button
            disabled={
              isLoading ||
              (dialog.type !== "delete" && formName.trim().length === 0)
            }
            form="project-dialog-form"
            type="submit"
            variant={dialog.type === "delete" ? "destructive" : "default"}

          >
            {isLoading ? "Saving…" : actionLabel}
          </Button>
        </>
      }
      onOpenChange={(open) => {
        if (!open) {
          closeDialog()
        }
      }}
      open
      title={title}
    >
      <form
        className="grid gap-4"
        id="project-dialog-form"
        onSubmit={(event) => {
          event.preventDefault()
          void submitDialog()
        }}
      >
        {dialog.type === "delete" ? (
          <p>Are you sure you want to delete “{projectName}”?</p>
        ) : (
          <>
            <div className="grid gap-2">
              <label
                className="text-sm font-medium text-copy-primary"
                htmlFor="project-name"
              >
                Project name
              </label>
              <Input
                autoFocus={dialog.type === "rename"}
                className="text-copy-primary"
                disabled={isLoading}
                id="project-name"
                onChange={(event) => setFormName(event.currentTarget.value)}
                placeholder="e.g. Payment Platform"
                required
                value={formName}
              />
            </div>
            {dialog.type === "create" && (
              <p
                aria-atomic="true"
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-subtle px-3 py-2 text-sm text-copy-muted"
              >
                <span>Slug preview</span>
                <code className="font-mono text-copy-secondary">
                  {slugPreview || "project-name"}
                </code>
              </p>
            )}
          </>
        )}
      </form>
    </EditorDialog>
  )
}