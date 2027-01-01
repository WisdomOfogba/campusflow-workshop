"use client";

import { useEffect, useId, useRef } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { taskStore } from "@/lib/task-store";
import { useTasks } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { Button } from "@/components/ui/button";
import { NativeDialog } from "@/components/ui/native-dialog";

export function DeleteConfirmDialog() {
  const { confirmDeleteTaskId, cancelDelete, closeTask, announce, openerRef } = useUi();
  const { tasks, status } = useTasks();
  const headingId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);
  const task = confirmDeleteTaskId ? tasks.find((item) => item.id === confirmDeleteTaskId) ?? null : null;
  const open = task !== null && status === "ready";

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => cancelRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const handleConfirm = () => {
    if (!task) return;
    const title = task.title;
    taskStore.deleteTask(task.id);
    // Move focus to the page heading, not back to the deleted row's opener.
    openerRef.current = null;
    closeTask();
    announce(`"${title}" deleted.`);
    requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>("main h1");
      (heading ?? document.getElementById("main"))?.focus({ preventScroll: false });
    });
  };

  return (
    <NativeDialog
      open={open}
      onClose={cancelDelete}
      labelledBy={headingId}
      className="w-[min(94vw,440px)] rounded-large bg-surface"
    >
      <div className="p-6 sm:p-7">
        <span className="mb-4 grid size-11 place-items-center rounded-full bg-danger-soft text-danger">
          <ExclamationTriangleIcon aria-hidden="true" className="size-5" />
        </span>
        <h2 id={headingId} className="font-sans text-xl font-semibold tracking-[-0.025em] text-foreground-strong">
          Delete this task?
        </h2>
        <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
          <span className="font-semibold text-foreground">“{task?.title}”</span> will be removed together with its notes
          and subtasks. This can&apos;t be undone.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button ref={cancelRef} variant="outline" onClick={cancelDelete}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirm}>
            Delete task
          </Button>
        </div>
      </div>
    </NativeDialog>
  );
}
