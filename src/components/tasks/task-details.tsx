"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import {
  CheckIcon,
  FlagIcon,
  PlusIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import type { Subtask, Task } from "@/types";
import { cn } from "@/lib/utils";
import { getCourse } from "@/lib/courses";
import { formatDue, formatLongDate, formatTime } from "@/lib/dates";
import { isOverdue, subtaskProgress } from "@/lib/tasks";
import { taskStore } from "@/lib/task-store";
import { useTasks } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { StatusPill } from "@/components/ui/status-pill";
import { Button } from "@/components/ui/button";

const PRIORITY_LABEL: Record<Task["priority"], string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

function SubtaskList({ task }: { task: Task }) {
  const [draft, setDraft] = useState("");
  const { announce } = useUi();

  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    taskStore.addSubtask(task.id, title);
    setDraft("");
    announce(`Subtask "${title}" added.`);
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="mono-label text-muted-foreground">Subtasks</h3>
        <span className="text-[13px] font-medium tabular-nums text-muted-foreground">
          {subtaskProgress(task) ?? "None yet"}
        </span>
      </div>

      {task.subtasks.length > 0 ? (
        <ul className="mb-3 flex flex-col gap-2">
          {task.subtasks.map((subtask) => (
            <SubtaskRow key={subtask.id} taskId={task.id} subtask={subtask} />
          ))}
        </ul>
      ) : null}

      <form onSubmit={handleAdd} className="flex items-center gap-2">
        <label htmlFor="new-subtask" className="sr-only">
          Add a subtask
        </label>
        <input
          id="new-subtask"
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a subtask"
          maxLength={120}
          autoComplete="off"
          className="h-11 min-w-0 flex-1 rounded-input border-[1.5px] border-border-strong bg-surface px-3 text-sm text-foreground placeholder:text-subtle-foreground focus-visible:border-focus focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-focus"
        />
        <Button type="submit" variant="outline" size="md" disabled={!draft.trim()} aria-label="Add subtask">
          <PlusIcon aria-hidden="true" className="size-4" />
          Add
        </Button>
      </form>
    </div>
  );
}

function SubtaskRow({ taskId, subtask }: { taskId: string; subtask: Subtask }) {
  const { announce } = useUi();
  return (
    <li className="flex items-center gap-1 rounded-input bg-surface-muted pr-1">
      <button
        type="button"
        role="checkbox"
        aria-checked={subtask.done}
        aria-label={`Mark subtask "${subtask.title}" as ${subtask.done ? "not done" : "done"}`}
        onClick={() => {
          taskStore.toggleSubtask(taskId, subtask.id);
          announce(subtask.done ? `Subtask "${subtask.title}" reopened.` : `Subtask "${subtask.title}" done.`);
        }}
        className="grid size-11 shrink-0 place-items-center rounded-full"
      >
        <span
          className={cn(
            "grid size-[18px] place-items-center rounded-md border-2 transition-colors duration-150",
            subtask.done
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border-strong bg-surface text-transparent",
          )}
        >
          {subtask.done ? <CheckIcon aria-hidden="true" strokeWidth={3} className="size-3" /> : null}
        </span>
      </button>
      <span
        className={cn(
          "min-w-0 flex-1 break-words py-2 text-sm",
          subtask.done ? "text-muted-foreground line-through decoration-1" : "text-foreground",
        )}
      >
        {subtask.title}
      </span>
      <button
        type="button"
        onClick={() => {
          taskStore.deleteSubtask(taskId, subtask.id);
          announce(`Subtask "${subtask.title}" deleted.`);
        }}
        aria-label={`Delete subtask "${subtask.title}"`}
        className="grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface-strong hover:text-danger"
      >
        <TrashIcon aria-hidden="true" className="size-4" />
      </button>
    </li>
  );
}

function DueFact({ task, now }: { task: Task; now: number }) {
  const due = new Date(task.due);
  const nowDate = new Date(now);
  const overdue = isOverdue(task, nowDate);
  const dueText = `${formatLongDate(due)} · ${formatTime(due)}`;
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-[13px] text-muted-foreground">Due</dt>
      <dd className={cn("text-right text-sm font-medium tabular-nums", overdue ? "text-danger" : "text-foreground")}>
        <span className="block">{dueText}</span>
        <span className="block text-[13px] font-normal text-muted-foreground">
          {overdue ? `Overdue · ${formatDue(due, nowDate)}` : formatDue(due, nowDate)}
        </span>
      </dd>
    </div>
  );
}

function TaskDetailsContent({ task, autoFocusHeading = false }: { task: Task; autoFocusHeading?: boolean }) {
  const data = useTasks();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (autoFocusHeading) headingRef.current?.focus({ preventScroll: true });
  }, [autoFocusHeading, task.id]);

  const { closeTask, openEditTask, requestDelete, announce } = useUi();
  const course = getCourse(task.courseId);
  const now = data.now;
  const nowDate = new Date(now);
  const done = task.completedAt !== null;
  const overdue = isOverdue(task, nowDate);
  const doneSubtasks = task.subtasks.filter((subtask) => subtask.done).length;
  const progressPct = task.subtasks.length > 0 ? Math.round((doneSubtasks / task.subtasks.length) * 100) : 0;

  const handleToggleDone = () => {
    taskStore.setTaskDone(task.id, !done);
    announce(done ? `"${task.title}" reopened.` : `"${task.title}" marked complete.`);
  };

  return (
    <div className="flex min-h-full flex-col">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-surface px-5 py-3">
        <span className="inline-flex min-w-0 items-center gap-2 text-[13px] font-medium text-muted-foreground">
          <span
            aria-hidden="true"
            data-course={course?.color}
            className={cn("size-2.5 shrink-0 rounded-full", course ? "course-dot" : "bg-border-strong")}
          />
          <span className="truncate">{course ? `${course.code} · ${course.title}` : "No course"}</span>
        </span>
        <button
          type="button"
          onClick={closeTask}
          aria-label="Close task details"
          className="-mr-1.5 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
        >
          <XMarkIcon aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div className="flex-1 px-5 py-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {done ? (
            <StatusPill tone="success">Done</StatusPill>
          ) : overdue ? (
            <StatusPill tone="danger">Overdue</StatusPill>
          ) : (
            <StatusPill tone="violet">Open</StatusPill>
          )}
          <StatusPill tone={task.priority === "high" ? "warning" : "neutral"}>
            {task.priority === "high" ? <FlagIcon aria-hidden="true" className="size-3.5" /> : null}
            {PRIORITY_LABEL[task.priority]} priority
          </StatusPill>
        </div>

        <h2
          ref={headingRef}
          id="task-details-title"
          tabIndex={-1}
          className={cn(
            "section-title break-words text-[24px] outline-none",
            done ? "text-muted-foreground line-through decoration-1" : "text-foreground-strong",
          )}
        >
          {task.title}
        </h2>

        <dl className="mt-4 divide-y divide-border border-y border-border">
          <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-[13px] text-muted-foreground">Status</dt>
            <dd className="text-right text-sm font-medium text-foreground">
              {done ? `Completed${task.completedAt ? ` · ${formatTime(new Date(task.completedAt))}` : ""}` : overdue ? "Overdue" : "Open"}
            </dd>
          </div>
          <DueFact task={task} now={now} />
          <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-[13px] text-muted-foreground">Course</dt>
            <dd className="max-w-[70%] text-right text-sm font-medium text-foreground">
              {course ? `${course.code} · ${course.title}` : "No course"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-[13px] text-muted-foreground">Priority</dt>
            <dd className="text-right text-sm font-medium text-foreground">{PRIORITY_LABEL[task.priority]}</dd>
          </div>
        </dl>

        {task.notes ? (
          <section className="mt-5" aria-labelledby="task-notes-heading">
            <h3 id="task-notes-heading" className="mono-label mb-2 text-muted-foreground">
              Notes
            </h3>
            <p className="whitespace-pre-wrap break-words rounded-card bg-surface-muted px-3.5 py-3 text-sm leading-6 text-foreground">
              {task.notes}
            </p>
          </section>
        ) : null}

        <section className="mt-6" aria-label="Subtasks">
          {task.subtasks.length > 0 ? (
            <div
              role="progressbar"
              aria-label="Subtask progress"
              aria-valuemin={0}
              aria-valuemax={task.subtasks.length}
              aria-valuenow={doneSubtasks}
              aria-valuetext={`${doneSubtasks} of ${task.subtasks.length} subtasks done`}
              className="mb-3 h-1.5 overflow-hidden rounded-pill bg-surface-strong"
            >
              <div
                className="h-full rounded-pill bg-highlight transition-[width] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          ) : null}
          <SubtaskList task={task} />
        </section>

        <div className="mt-6">
          <h3 className="mono-label mb-2 text-muted-foreground">Actions</h3>
          <div className="flex flex-wrap gap-2">
            <Button variant={done ? "outline" : "primary"} onClick={handleToggleDone}>
              <CheckIcon aria-hidden="true" className="size-4" />
              {done ? "Reopen task" : "Mark complete"}
            </Button>
            <Button variant="outline" onClick={() => openEditTask(task.id)}>
              Edit
            </Button>
            <Button variant="danger-outline" onClick={() => requestDelete(task.id)}>
              <TrashIcon aria-hidden="true" className="size-4" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Desktop ≥1024px: a non-modal side panel that sits beside the page. */
export function TaskDetailsPanel({ task }: { task: Task }) {
  const { closeTask } = useUi();

  useEffect(() => {
    const handleKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      // A stacked native dialog (edit form, delete confirmation) owns Escape while it is open.
      if (document.querySelector("dialog[open]")) return;
      closeTask();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [closeTask]);

  return (
    <aside
      id="task-details-panel"
      aria-labelledby="task-details-title"
      className="fixed inset-y-0 right-0 z-20 hidden w-[420px] overflow-y-auto border-l border-border bg-surface  lg:block"
    >
      <TaskDetailsContent task={task} autoFocusHeading />
    </aside>
  );
}

/** Narrow screens: a full-screen native modal sheet with browser-managed focus and Escape. */
export function TaskDetailsSheet({ task }: { task: Task }) {
  const { closeTask } = useUi();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleCancel = (event: Event) => {
      event.preventDefault();
      closeTask();
    };
    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [closeTask]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="task-details-title"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-surface p-0 text-foreground lg:hidden"
    >
      <div className="min-h-full">
        <TaskDetailsContent task={task} autoFocusHeading />
      </div>
    </dialog>
  );
}
