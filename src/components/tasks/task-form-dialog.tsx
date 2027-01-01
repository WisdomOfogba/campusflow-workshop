"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import type { Priority, Task } from "@/types";
import { cn } from "@/lib/utils";
import { COURSES, getCourseName } from "@/lib/courses";
import { fromDateTimeLocalValue, toDateTimeLocalValue } from "@/lib/dates";
import { taskStore } from "@/lib/task-store";
import { useTasks } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { Button } from "@/components/ui/button";
import { NativeDialog } from "@/components/ui/native-dialog";

type FieldName = "title" | "due" | "notes";
type FieldErrors = Partial<Record<FieldName, string>>;

const FIELD_ORDER: FieldName[] = ["title", "due", "notes"];
const MAX_TITLE = 120;
const MAX_NOTES = 1000;
const PRIORITIES: { value: Priority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

function defaultDue(now: number): string {
  const date = new Date(now || Date.now());
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours() + 1, 0, 0, 0);
  if (next.getDate() !== date.getDate()) {
    next.setDate(date.getDate() + 1);
    next.setHours(9, 0, 0, 0);
  }
  return toDateTimeLocalValue(next);
}

const fieldBase =
  "w-full rounded-input border bg-surface px-3 text-sm text-foreground placeholder:text-subtle-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-0";
const fieldOk = "border-border hover:border-border-strong focus-visible:border-focus focus-visible:outline-focus";
const fieldBad = "border-danger focus-visible:border-danger focus-visible:outline-danger";

function TaskForm({
  task,
  presetCourseId,
  headingId,
  onClose,
}: {
  task: Task | null;
  presetCourseId: string | null;
  headingId: string;
  onClose: () => void;
}) {
  const { now } = useTasks();
  const { openTask, announce, openerRef } = useUi();
  const uid = useId();
  const titleRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState(task?.title ?? "");
  const [courseId, setCourseId] = useState(task ? task.courseId ?? "" : presetCourseId ?? "");
  const [due, setDue] = useState(() => (task ? toDateTimeLocalValue(new Date(task.due)) : defaultDue(now)));
  const [priority, setPriority] = useState<Priority>(task?.priority ?? "medium");
  const [notes, setNotes] = useState(task?.notes ?? "");
  const [errors, setErrors] = useState<FieldErrors>({});

  const ids: Record<FieldName, string> = {
    title: `${uid}-title`,
    due: `${uid}-due`,
    notes: `${uid}-notes`,
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => titleRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const cleanTitle = title.trim();
    if (!cleanTitle) next.title = "Enter a title.";
    else if (cleanTitle.length > MAX_TITLE) next.title = `Keep the title to ${MAX_TITLE} characters or fewer.`;
    if (!fromDateTimeLocalValue(due) || fromDateTimeLocalValue(due)?.getFullYear() === 0) next.due = "Choose a due date and time.";
    if (notes.trim().length > MAX_NOTES) next.notes = `Notes can be up to ${MAX_NOTES} characters.`;
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      requestAnimationFrame(() => document.getElementById(ids[firstInvalid])?.focus());
      return;
    }
    const parsedDue = fromDateTimeLocalValue(due);
    if (!parsedDue) return;
    const draft = {
      title: title.trim(),
      courseId: courseId || null,
      due: parsedDue.toISOString(),
      priority,
      notes: notes.trim(),
    };
    if (task) {
      taskStore.updateTask(task.id, draft);
      announce(`"${draft.title}" updated.`);
      onClose();
    } else {
      const newId = taskStore.addTask(draft);
      onClose();
      if (newId) {
        // Keep the control that opened the form so focus returns there when the new task closes.
        const opener = openerRef.current;
        openTask(newId);
        openerRef.current = opener;
        announce(`"${draft.title}" added.`);
      }
    }
  };

  const describedBy = (field: FieldName, hintId?: string) =>
    [errors[field] ? `${ids[field]}-error` : null, hintId ?? null].filter(Boolean).join(" ") || undefined;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-h-[min(92dvh,820px)] flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-border px-6 py-4">
        <h2 id={headingId} className="font-sans text-xl font-semibold tracking-[-0.025em] text-foreground-strong">
          {task ? "Edit task" : "Add task"}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form"
          className="-mr-2 grid size-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
        >
          <XMarkIcon aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        <div className="flex flex-col gap-4">
          <div>
            <label htmlFor={ids.title} className="mb-1.5 block font-sans text-sm font-semibold text-foreground-strong">
              Title <span className="text-danger" aria-hidden="true">*</span>
            </label>
            <input
              ref={titleRef}
              id={ids.title}
              name="title"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                if (errors.title) setErrors((current) => ({ ...current, title: undefined }));
              }}
              required
              maxLength={MAX_TITLE + 20}
              autoComplete="off"
              placeholder="e.g. Finish problem set 4"
              aria-invalid={errors.title ? true : undefined}
              aria-describedby={describedBy("title")}
              className={cn(fieldBase, "h-11", errors.title ? fieldBad : fieldOk)}
            />
            {errors.title ? (
              <p id={`${ids.title}-error`} className="mt-1.5 text-[13px] font-medium text-danger">
                {errors.title}
              </p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-course`} className="mb-1.5 block font-sans text-sm font-semibold text-foreground-strong">
                Course
              </label>
              <select
                id={`${uid}-course`}
                name="course"
                value={courseId}
                onChange={(event) => setCourseId(event.target.value)}
                className={cn(fieldBase, "h-11 pr-10", fieldOk)}
              >
                <option value="">No course</option>
                {COURSES.map((course) => (
                  <option key={course.id} value={course.id}>
                    {getCourseName(course.id)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={ids.due} className="mb-1.5 block font-sans text-sm font-semibold text-foreground-strong">
                Due <span className="text-danger" aria-hidden="true">*</span>
              </label>
              <input
                id={ids.due}
                name="due"
                type="datetime-local"
                value={due}
                onChange={(event) => {
                  setDue(event.target.value);
                  if (errors.due) setErrors((current) => ({ ...current, due: undefined }));
                }}
                required
                aria-invalid={errors.due ? true : undefined}
                aria-describedby={describedBy("due")}
                className={cn(fieldBase, "h-11 tabular-nums", errors.due ? fieldBad : fieldOk)}
              />
              {errors.due ? (
                <p id={`${ids.due}-error`} className="mt-1.5 text-[13px] font-medium text-danger">
                  {errors.due}
                </p>
              ) : null}
            </div>
          </div>

          <fieldset>
            <legend className="mb-1.5 font-sans text-sm font-semibold text-foreground-strong">Priority</legend>
            <div className="grid grid-cols-3 gap-2">
              {PRIORITIES.map((option) => (
                <label
                  key={option.value}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-input border-[1.5px] px-3 font-sans text-[15px] font-medium transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
                    priority === option.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border-strong bg-surface text-foreground hover:bg-surface-muted",
                  )}
                >
                  <input
                    type="radio"
                    name="priority"
                    value={option.value}
                    checked={priority === option.value}
                    onChange={() => setPriority(option.value)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <label htmlFor={ids.notes} className="block font-sans text-sm font-semibold text-foreground-strong">
                Notes <span className="font-sans text-[13px] font-normal text-muted-foreground">(optional)</span>
              </label>
              <span className={cn("text-xs tabular-nums", notes.length > MAX_NOTES ? "font-semibold text-danger" : "text-muted-foreground")}>
                {notes.length} / {MAX_NOTES}
              </span>
            </div>
            <textarea
              id={ids.notes}
              name="notes"
              rows={3}
              value={notes}
              onChange={(event) => {
                setNotes(event.target.value);
                if (errors.notes) setErrors((current) => ({ ...current, notes: undefined }));
              }}
              placeholder="Anything you want to remember about this task"
              aria-invalid={errors.notes ? true : undefined}
              aria-describedby={describedBy("notes")}
              className={cn(fieldBase, "min-h-24 resize-y py-2.5 leading-6", errors.notes ? fieldBad : fieldOk)}
            />
            {errors.notes ? (
              <p id={`${ids.notes}-error`} className="mt-1.5 text-[13px] font-medium text-danger">
                {errors.notes}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-border px-6 py-4 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {task ? "Save changes" : "Add task"}
        </Button>
      </div>
    </form>
  );
}

export function TaskFormDialog() {
  const { taskForm, closeTaskForm } = useUi();
  const { tasks, status } = useTasks();
  const headingId = useId();
  if (!taskForm) return null;

  const editing = taskForm.mode === "edit" ? tasks.find((task) => task.id === taskForm.taskId) ?? null : null;
  if (taskForm.mode === "edit" && (!editing || status !== "ready")) return null;
  const key = taskForm.mode === "edit" ? `edit-${taskForm.taskId}` : `add-${taskForm.courseId ?? "none"}`;

  return (
    <NativeDialog
      open
      onClose={closeTaskForm}
      labelledBy={headingId}
      className="w-[min(94vw,560px)] rounded-large bg-surface"
    >
      <TaskForm
        key={key}
        task={editing}
        presetCourseId={taskForm.mode === "add" ? taskForm.courseId : null}
        headingId={headingId}
        onClose={closeTaskForm}
      />
    </NativeDialog>
  );
}

