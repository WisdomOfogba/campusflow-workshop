"use client";

import { CheckIcon, ExclamationCircleIcon, FlagIcon } from "@heroicons/react/24/outline";
import type { Task } from "@/types";
import { cn } from "@/lib/utils";
import { getCourse } from "@/lib/courses";
import { formatDue } from "@/lib/dates";
import { isOverdue, subtaskProgress } from "@/lib/tasks";
import { taskStore } from "@/lib/task-store";
import { useUi } from "@/components/app-shell/ui-context";

type TaskRowProps = {
  task: Task;
  now: number;
  selected: boolean;
  /** True when the task is showing in its old place while the completion animation plays. */
  completing?: boolean;
  onToggled?: (taskId: string, done: boolean) => void;
};

export function TaskRow({ task, now, selected, completing = false, onToggled }: TaskRowProps) {
  const { openTask, announce } = useUi();
  const done = task.completedAt !== null;
  const overdue = isOverdue(task, new Date(now));
  const course = getCourse(task.courseId);
  const progress = subtaskProgress(task);
  const dueLabel = formatDue(new Date(task.due), new Date(now));

  const handleToggle = () => {
    const nextDone = !done;
    taskStore.setTaskDone(task.id, nextDone);
    announce(nextDone ? `"${task.title}" marked complete.` : `"${task.title}" reopened.`);
    onToggled?.(task.id, nextDone);
  };

  return (
    <li
      className={cn(
        "relative flex items-center gap-0.5 pr-2 transition-colors duration-300 sm:pr-4",
        selected ? "bg-surface-muted" : "bg-surface hover:bg-surface-muted",
      )}
    >
      {selected ? (
        <span aria-hidden="true" className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-highlight" />
      ) : null}
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={done}
        aria-label={done ? `Mark "${task.title}" as not done` : `Mark "${task.title}" as done`}
        className="group grid size-11 shrink-0 place-items-center rounded-full"
      >
        <span
          className={cn(
            "grid size-[22px] place-items-center rounded-full border-2 transition-colors duration-200",
            done
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border-strong bg-surface text-transparent group-hover:border-primary group-hover:text-muted-foreground",
            completing && done && "animate-pop",
          )}
        >
          {done ? (
            <CheckIcon
              aria-hidden="true"
              strokeWidth={3}
              className={cn("size-3.5", completing && "animate-tick")}
            />
          ) : (
            <CheckIcon aria-hidden="true" strokeWidth={3} className="size-3.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
          )}
        </span>
      </button>

      <button
        type="button"
        onClick={() => openTask(task.id)}
        className="flex min-w-0 flex-1 flex-col gap-0.5 rounded-input py-3 pl-1.5 text-left sm:flex-row sm:items-center sm:gap-4"
      >
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              "block font-sans text-[15px] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 line-clamp-2",
              done ? "text-muted-foreground" : "text-foreground-strong",
            )}
          >
            <span className={cn("task-title-done", done && "animate-strike")}>{task.title}</span>
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                data-course={course?.color}
                className={cn("size-2.5 shrink-0 rounded-full", course ? "course-dot" : "bg-border-strong")}
              />
              {course ? course.code : "No course"}
            </span>
            {progress ? (
              <>
                <span aria-hidden="true" className="text-border-strong">·</span>
                <span>{progress} subtasks</span>
              </>
            ) : null}
            {task.priority === "high" && !done ? (
              <>
                <span aria-hidden="true" className="text-border-strong">·</span>
                <span className="inline-flex items-center gap-1 font-medium text-warning">
                  <FlagIcon aria-hidden="true" className="size-3.5" />
                  High priority
                </span>
              </>
            ) : null}
          </span>
        </span>
        <span
          className={cn(
            "flex shrink-0 items-center gap-1 text-[13px] tabular-nums sm:justify-end",
            overdue ? "font-semibold text-danger" : done ? "text-muted-foreground" : "text-muted-foreground",
          )}
        >
          {overdue ? (
            <>
              <ExclamationCircleIcon aria-hidden="true" className="size-4" />
              <span>Overdue · {dueLabel}</span>
            </>
          ) : (
            <span>{dueLabel}</span>
          )}
        </span>
      </button>
    </li>
  );
}
