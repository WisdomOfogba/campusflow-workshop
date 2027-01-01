"use client";

import { useLayoutEffect, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon, ChevronDownIcon, ClockIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import type { Task } from "@/types";
import { cn } from "@/lib/utils";
import { formatDayHeading, formatLongDate, formatWeekdayShort, greetingFor } from "@/lib/dates";
import { getCourse } from "@/lib/courses";
import { groupTasks, type TaskGroupKey } from "@/lib/tasks";
import { KIND_LABEL } from "@/lib/sample-data";
import { getUpcomingSessions } from "@/lib/schedule";
import { useTasks } from "@/hooks/use-tasks";
import { useKeptInPlace } from "@/hooks/use-kept-in-place";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useUi } from "@/components/app-shell/ui-context";
import { TaskGroup } from "@/components/tasks/task-group";
import { TaskRow } from "@/components/tasks/task-row";
import { StatusPill } from "@/components/ui/status-pill";

function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}

function NextClassCard({ now }: { now: number }) {
  const upcoming = getUpcomingSessions(new Date(now), 2);
  return (
    <section aria-labelledby="next-class-heading" className="on-inverted rounded-large p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id="next-class-heading" className="mono-label flex items-center gap-2 text-mint">
            <ClockIcon aria-hidden="true" className="size-4" />
            Next class
          </h2>
          <Link
            href="/schedule"
            className="inline-flex min-h-11 items-center gap-1 rounded-pill px-3 font-sans text-sm font-medium text-mint underline-offset-4 transition-colors hover:underline"
          >
            Week view
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>
        {upcoming.length === 0 ? (
          <p className="text-sm text-[var(--cf-on-dark-muted)]">No classes in the coming week. Enjoy the break.</p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {upcoming.map(({ session, date }, index) => {
              const course = getCourse(session.courseId);
              return (
                <li
                  key={session.id}
                  data-course={course?.color}
                  className="course-tint course-border rounded-card px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-sm font-semibold tracking-[-0.02em] text-foreground-strong">
                      {course?.code ?? "Class"}
                    </span>
                    {index === 0 ? <StatusPill tone="violet">Up next</StatusPill> : null}
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {index === 0 ? "Today" : formatWeekdayShort(date)} · {session.start}–{session.end}
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    {KIND_LABEL[session.kind]} · {session.location}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>
  );
}

function TodaySkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1120px]" aria-busy="true" aria-label="Loading today">
      <div className="h-4 w-24 animate-pulse rounded-pill bg-surface-strong" />
      <div className="mt-3 h-11 w-72 max-w-full animate-pulse rounded-card bg-surface-strong" />
      <div className="mt-4 h-4 w-80 max-w-full animate-pulse rounded-pill bg-surface-strong" />
      <div className="mt-10 flex flex-col gap-8">
        {[3, 2].map((rows, group) => (
          <div key={group}>
            <div className="mb-3 h-5 w-32 animate-pulse rounded-pill bg-surface-strong" />
            <div className="flex flex-col gap-px overflow-hidden rounded-card border border-border">
              {Array.from({ length: rows }).map((_, row) => (
                <div key={row} className="flex items-center gap-3 bg-surface px-4 py-4">
                  <span className="size-[22px] animate-pulse rounded-full bg-surface-strong" />
                  <span className="h-4 flex-1 animate-pulse rounded-pill bg-surface-strong" />
                  <span className="h-3 w-16 animate-pulse rounded-pill bg-surface-strong" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const GROUP_ORDER: Exclude<TaskGroupKey, "completedToday">[] = ["overdue", "today", "thisWeek"];

export function TodayView() {
  const { status, tasks, now } = useTasks();
  const { selectedTaskId, announce } = useUi();
  const isNarrow = useMediaQuery("(max-width: 1023px)");
  const { kept, keep, release } = useKeptInPlace();
  const [completedOpen, setCompletedOpen] = useState(false);

  // Reset transient disclosure state when Next keeps this route mounted but hidden.
  useLayoutEffect(() => {
    return () => setCompletedOpen(false);
  }, []);

  if (status !== "ready") return <TodaySkeleton />;

  const nowDate = new Date(now);
  const groups = groupTasks(tasks, nowDate);
  const openCount = groups.overdue.length + groups.today.length + groups.thisWeek.length + groups.later.length;
  const doneToday = tasks.filter((task) => task.completedAt !== null && groups.completedToday.some((item) => item.id === task.id)).length;

  // Tasks ticked on this page stay where they were until the user navigates away.
  const displayGroups: Record<Exclude<TaskGroupKey, "completedToday">, Task[]> = {
    overdue: [...groups.overdue],
    today: [...groups.today],
    thisWeek: [...groups.thisWeek],
    later: [...groups.later],
  };
  const keptTasks = tasks.filter((task) => task.completedAt !== null && task.id in kept);
  for (const task of keptTasks) {
    const group = kept[task.id];
    if (group === "completedToday" || group === "later") continue;
    if (!displayGroups[group].some((item) => item.id === task.id)) {
      displayGroups[group].push(task);
      displayGroups[group].sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime());
    }
  }

  const handleToggled = (taskId: string, done: boolean) => {
    if (done) {
      const group = GROUP_ORDER.find((key) => displayGroups[key].some((task) => task.id === taskId)) ?? "today";
      keep(taskId, group);
    } else {
      release(taskId);
    }
  };

  const weekDays: { day: Date; tasks: Task[] }[] = [];
  for (const task of displayGroups.thisWeek) {
    const due = new Date(task.due);
    const key = formatDayHeading(due);
    const bucket = weekDays.find((entry) => formatDayHeading(entry.day) === key);
    if (bucket) bucket.tasks.push(task);
    else weekDays.push({ day: due, tasks: [task] });
  }

  const parts: string[] = [];
  if (groups.today.length > 0) parts.push(`${plural(groups.today.length, "task", "tasks")} due today`);
  else parts.push("nothing else due today");
  if (groups.overdue.length > 0) parts.push(`${plural(groups.overdue.length, "task", "tasks")} overdue`);
  if (openCount === 0 && doneToday === 0) parts.length = 0;

  const detailsOpen = selectedTaskId !== null;
  const showAside = !detailsOpen || isNarrow;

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

  return (
    <div className="mx-auto w-full max-w-[1120px]">
      <header className="mb-9">
        <p className="mono-label flex items-center gap-2 text-muted-foreground">
          <span aria-hidden="true" className="inline-block size-2 bg-voltage" />
          {greetingFor(nowDate)}
        </p>
        <h1 className="page-title mt-4 text-[48px] text-foreground-strong sm:text-[76px] lg:text-[96px]">
          {formatLongDate(nowDate)}
        </h1>
        <p className="mt-3 max-w-[56ch] text-base leading-7 text-muted-foreground">
          {openCount === 0 && doneToday === 0
            ? "Your list is clear. Add a task when something comes up."
            : `${parts.join(", ")}${doneToday > 0 ? `${parts.length > 0 ? " · " : ""}${doneToday} completed today` : ""}.`}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <StatusPill tone="solid">{plural(groups.today.length, "due today", "due today")}</StatusPill>
          <StatusPill tone={groups.overdue.length > 0 ? "danger" : "neutral"}>
            {groups.overdue.length > 0 ? <ExclamationCircleIcon aria-hidden="true" className="size-3.5" /> : null}
            {groups.overdue.length} overdue
          </StatusPill>
          <StatusPill tone={doneToday > 0 ? "success" : "neutral"}>
            <CheckCircleIcon aria-hidden="true" className="size-3.5" />
            {doneToday} done today
          </StatusPill>
        </div>
      </header>

      <div className={cn("grid gap-8", showAside && "xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start")}>
        <div className="flex min-w-0 flex-col gap-8">
          {displayGroups.overdue.length > 0 ? (
            <TaskGroup
              id="group-overdue"
              title="Overdue"
              count={groups.overdue.length}
              tone="danger"
              icon={<ExclamationCircleIcon className="size-[18px]" />}
            >
              {displayGroups.overdue.map((task) => renderRow(task))}
            </TaskGroup>
          ) : null}

          <TaskGroup
            id="group-today"
            title="Due today"
            count={groups.today.length}
            emptyText={openCount === 0 && doneToday > 0 ? "You're all done for today. Nice work." : "Nothing else due today."}
          >
            {displayGroups.today.map((task) => renderRow(task))}
          </TaskGroup>

          {weekDays.length > 0 ? (
            <section aria-labelledby="group-week" className="min-w-0">
              <div className="mb-2.5 flex items-center gap-2 px-1">
                <h2 id="group-week" className="section-title text-[22px] text-foreground-strong">
                  This week
                </h2>
                <span className="rounded-pill bg-surface-strong px-2 py-0.5 font-sans text-xs font-semibold tabular-nums text-foreground">
                  {groups.thisWeek.length}
                </span>
              </div>
              <div className="flex flex-col gap-5">
                {weekDays.map(({ day, tasks: dayTasks }) => (
                  <TaskGroup
                    key={formatDayHeading(day)}
                    id={`group-day-${day.getTime()}`}
                    title={formatDayHeading(day)}
                    count={dayTasks.filter((task) => task.completedAt === null).length}
                    headingLevel="h3"
                  >
                    {dayTasks.map((task) => renderRow(task))}
                  </TaskGroup>
                ))}
              </div>
            </section>
          ) : null}

          {showAside ? (
            <div className="xl:hidden">
              <NextClassCard now={now} />
            </div>
          ) : null}

          {groups.completedToday.length > 0 ? (
            <section aria-labelledby="group-completed-heading" className="min-w-0">
              <div className="mb-2.5 flex items-center gap-2 px-1">
                <button
                  type="button"
                  aria-expanded={completedOpen}
                  aria-controls="group-completed"
                  onClick={() => {
                    setCompletedOpen((value) => !value);
                    announce(completedOpen ? "Completed today collapsed." : "Completed today expanded.");
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-pill px-2 font-sans text-[15px] font-semibold tracking-[-0.015em] text-foreground-strong transition-colors hover:bg-surface-muted"
                >
                  <ChevronDownIcon
                    aria-hidden="true"
                    className={cn(
                      "size-4 text-muted-foreground transition-transform duration-200",
                      completedOpen && "rotate-180",
                    )}
                  />
                  Completed today
                  <span className="rounded-pill bg-success-soft px-2 py-0.5 font-sans text-xs font-semibold tabular-nums text-success">
                    {groups.completedToday.length}
                  </span>
                </button>
              </div>
              {completedOpen ? (
                <ul
                  id="group-completed"
                  className="animate-fade-up divide-y divide-border overflow-hidden rounded-card bg-surface"
                >
                  {groups.completedToday.map((task) => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      now={now}
                      selected={selectedTaskId === task.id}
                      onToggled={handleToggled}
                    />
                  ))}
                </ul>
              ) : null}
            </section>
          ) : null}
        </div>

        {showAside ? (
          <aside aria-label="Next class" className="hidden xl:block">
            <NextClassCard now={now} />
          </aside>
        ) : null}
      </div>
    </div>
  );
}

