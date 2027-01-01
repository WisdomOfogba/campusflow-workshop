"use client";

import { useId, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { AdjustmentsHorizontalIcon, ChevronDownIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import type { Priority, Task, TaskSort } from "@/types";
import { cn } from "@/lib/utils";
import { COURSES } from "@/lib/courses";
import { compareByPriority, groupTasks, type TaskGroupKey } from "@/lib/tasks";
import { useTasks } from "@/hooks/use-tasks";
import { useKeptInPlace } from "@/hooks/use-kept-in-place";
import { useUi } from "@/components/app-shell/ui-context";
import { TaskGroup } from "@/components/tasks/task-group";
import { TaskRow } from "@/components/tasks/task-row";
import { Button } from "@/components/ui/button";

type StatusFilter = "open" | "completed" | "all";
type CourseFilter = "all" | "none" | string;
type PriorityFilter = "all" | Priority;

const DEFAULTS = {
  course: "all" as CourseFilter,
  status: "open" as StatusFilter,
  priority: "all" as PriorityFilter,
  sort: "due-asc" as TaskSort,
};

function sortTasks(tasks: Task[], sort: TaskSort): Task[] {
  const copy = [...tasks];
  if (sort === "due-desc") copy.sort((a, b) => new Date(b.due).getTime() - new Date(a.due).getTime());
  else if (sort === "priority") copy.sort(compareByPriority);
  else copy.sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime());
  return copy;
}

const controlClass =
  "h-11 w-full rounded-input border-[1.5px] border-border-strong bg-surface px-3 text-sm font-medium text-foreground transition-colors hover:border-border-strong focus-visible:border-focus focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-focus";

function FilterSelect({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block mono-label text-muted-foreground">
        {label}
      </label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={cn(controlClass, "pr-10")}>
        {children}
      </select>
    </div>
  );
}

function TasksSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1040px]" aria-busy="true" aria-label="Loading tasks">
      <div className="h-11 w-40 animate-pulse rounded-card bg-surface-strong" />
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-[70px] animate-pulse rounded-card bg-surface-strong" />
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-px overflow-hidden rounded-card border border-border">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex items-center gap-3 bg-surface px-4 py-4">
            <span className="size-[22px] animate-pulse rounded-full bg-surface-strong" />
            <span className="h-4 flex-1 animate-pulse rounded-pill bg-surface-strong" />
            <span className="h-3 w-16 animate-pulse rounded-pill bg-surface-strong" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TasksView() {
  const { status, tasks, now } = useTasks();
  const { selectedTaskId, openAddTask, announce } = useUi();
  const { kept, keep, release } = useKeptInPlace();
  const uid = useId();
  const [course, setCourse] = useState<CourseFilter>(DEFAULTS.course);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(DEFAULTS.status);
  const [priority, setPriority] = useState<PriorityFilter>(DEFAULTS.priority);
  const [sort, setSort] = useState<TaskSort>(DEFAULTS.sort);
  const [completedOpen, setCompletedOpen] = useState(true);
  const completedHeadingId = `${uid}-completed`;

  useLayoutEffect(() => {
    return () => setCompletedOpen(true);
  }, []);

  const nowDate = useMemo(() => new Date(now || 0), [now]);

  if (status !== "ready") return <TasksSkeleton />;

  const isDefault =
    course === DEFAULTS.course && statusFilter === DEFAULTS.status && priority === DEFAULTS.priority && sort === DEFAULTS.sort;

  const matches = (task: Task): boolean => {
    if (course !== "all") {
      if (course === "none" ? task.courseId !== null : task.courseId !== course) return false;
    }
    if (priority !== "all" && task.priority !== priority) return false;
    if (statusFilter === "open" && task.completedAt !== null) return false;
    if (statusFilter === "completed" && task.completedAt === null) return false;
    return true;
  };

  const filtered = tasks.filter(matches);
  const openFiltered = filtered.filter((task) => task.completedAt === null);
  const completedFiltered = filtered.filter((task) => task.completedAt !== null);
  const openGroups = groupTasks(openFiltered, nowDate);

  const display: Record<Exclude<TaskGroupKey, "completedToday">, Task[]> = {
    overdue: [...openGroups.overdue],
    today: [...openGroups.today],
    thisWeek: [...openGroups.thisWeek],
    later: [...openGroups.later],
  };
  for (const task of tasks) {
    if (task.completedAt === null || !(task.id in kept)) continue;
    const group = kept[task.id];
    if (group === "completedToday") continue;
    const bucket = display[group];
    if (!bucket.some((item) => item.id === task.id) && matches(task)) {
      bucket.push(task);
      bucket.sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime());
    }
  }
  for (const key of Object.keys(display) as (keyof typeof display)[]) {
    display[key] = sortTasks(display[key], sort);
  }
  const completedSorted = sortTasks(completedFiltered, sort);

  const matchCount = filtered.length;
  const handleToggled = (taskId: string, done: boolean) => {
    if (!done) {
      release(taskId);
      return;
    }
    const task = tasks.find((item) => item.id === taskId);
    if (!task) return;
    const group: TaskGroupKey = groupTasks([task], nowDate).overdue.includes(task)
      ? "overdue"
      : groupTasks([task], nowDate).today.includes(task)
        ? "today"
        : groupTasks([task], nowDate).thisWeek.includes(task)
          ? "thisWeek"
          : "later";
    keep(taskId, group);
  };

  const clearFilters = () => {
    setCourse(DEFAULTS.course);
    setStatusFilter(DEFAULTS.status);
    setPriority(DEFAULTS.priority);
    setSort(DEFAULTS.sort);
    announce("Filters cleared.");
  };

  const renderRow = (task: Task) => (
    <TaskRow
      key={task.id}
      task={task}
      now={now}
      selected={selectedTaskId === task.id}
      completing={task.id in kept}
      onToggled={handleToggled}
    />
  );

  const groupDefs: { key: "overdue" | "today" | "thisWeek" | "later"; title: string; tone?: "danger" }[] = [
    { key: "overdue", title: "Overdue", tone: "danger" },
    { key: "today", title: "Today" },
    { key: "thisWeek", title: "Next 7 days" },
    { key: "later", title: "Later" },
  ];

  const showEmpty = matchCount === 0 && Object.values(display).every((list) => list.length === 0);
  const showCompletedGroup = statusFilter !== "open";

  return (
    <div className="mx-auto w-full max-w-[1040px]">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title text-[48px] text-foreground-strong sm:text-[76px]">
            All tasks
          </h1>
          <p className="mt-3 text-base text-muted-foreground">Filter, sort and clear your coursework in one place.</p>
        </div>
        <Button variant="primary" onClick={() => openAddTask()}>
          Add task
        </Button>
      </header>

      <section aria-label="Filters" className="rounded-card bg-surface p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <AdjustmentsHorizontalIcon aria-hidden="true" className="size-5 text-foreground" />
          <h2 className="section-title text-[20px] text-foreground-strong">Filter tasks</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect id={`${uid}-course`} label="Course" value={course} onChange={(value) => setCourse(value)}>
            <option value="all">All courses</option>
            {COURSES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.code} · {item.title}
              </option>
            ))}
            <option value="none">No course</option>
          </FilterSelect>
          <FilterSelect
            id={`${uid}-status`}
            label="Status"
            value={statusFilter}
            onChange={(value) => setStatusFilter(value as StatusFilter)}
          >
            <option value="open">Open</option>
            <option value="completed">Completed</option>
            <option value="all">All statuses</option>
          </FilterSelect>
          <FilterSelect
            id={`${uid}-priority`}
            label="Priority"
            value={priority}
            onChange={(value) => setPriority(value as PriorityFilter)}
          >
            <option value="all">Any priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </FilterSelect>
          <FilterSelect id={`${uid}-sort`} label="Sort" value={sort} onChange={(value) => setSort(value as TaskSort)}>
            <option value="due-asc">Due soonest</option>
            <option value="due-desc">Due latest</option>
            <option value="priority">Priority</option>
          </FilterSelect>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p role="status" aria-live="polite" className="text-sm font-medium text-muted-foreground">
            {matchCount} {matchCount === 1 ? "task matches" : "tasks match"} your filters
          </p>
          <Button variant="outline" size="sm" onClick={clearFilters} disabled={isDefault}>
            Clear filters
          </Button>
        </div>
      </section>

      <div className="mt-8 flex flex-col gap-8">
        {groupDefs.map(({ key, title, tone }) => (
          <TaskGroup
            key={key}
            id={`${uid}-${key}`}
            title={title}
            count={display[key].length}
            tone={tone}
            icon={key === "overdue" ? <ExclamationCircleIcon className="size-[18px]" /> : undefined}
          >
            {display[key].map((task) => renderRow(task))}
          </TaskGroup>
        ))}

        {showEmpty ? (
          <div className="rounded-large bg-surface px-6 py-12 text-center">
            <p className="section-title text-[22px] text-foreground-strong">
              {tasks.length === 0 ? "No tasks yet" : "No tasks match these filters"}
            </p>
            <p className="mx-auto mt-2 max-w-[42ch] text-sm leading-6 text-muted-foreground">
              {tasks.length === 0
                ? "Add your first task and it will show up here, grouped by deadline."
                : "Try a different course, status or priority, or clear the filters to see everything again."}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {!isDefault ? (
                <Button variant="primary" onClick={clearFilters}>
                  Clear filters
                </Button>
              ) : null}
              <Button variant="outline" onClick={() => openAddTask()}>
                Add task
              </Button>
            </div>
          </div>
        ) : null}

        {showCompletedGroup && (completedSorted.length > 0 || statusFilter === "completed") ? (
          <section aria-labelledby={completedHeadingId} className="min-w-0">
            <div className="mb-2.5 flex items-center gap-2 px-1">
              <button
                type="button"
                aria-expanded={completedOpen}
                aria-controls={`${uid}-completed-list`}
                onClick={() => setCompletedOpen((value) => !value)}
                className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 font-sans text-[15px] font-medium text-foreground-strong transition-colors hover:bg-surface-muted"
              >
                <ChevronDownIcon
                  aria-hidden="true"
                  className={cn("size-4 text-muted-foreground transition-transform duration-200", completedOpen && "rotate-180")}
                />
                <span id={completedHeadingId}>Completed</span>
                <span className="rounded-pill bg-surface-strong px-2 py-0.5 font-sans text-xs font-semibold tabular-nums text-foreground">
                  {completedSorted.length}
                </span>
              </button>
            </div>
            {completedOpen ? (
              completedSorted.length > 0 ? (
                <ul
                  id={`${uid}-completed-list`}
                  className="animate-fade-up divide-y divide-border overflow-hidden rounded-card bg-surface"
                >
                  {completedSorted.map((task) => renderRow(task))}
                </ul>
              ) : (
                <p className="rounded-card ring-1 ring-border-strong/50 px-4 py-5 text-sm text-muted-foreground">
                  Nothing completed matches these filters yet.
                </p>
              )
            ) : null}
          </section>
        ) : null}
      </div>
    </div>
  );
}

