"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRightIcon, CalendarDaysIcon, MapPinIcon, PlusIcon } from "@heroicons/react/24/outline";
import { COURSES } from "@/lib/courses";
import { formatShortDate, formatWeekdayLong } from "@/lib/dates";
import { CLASS_SESSIONS, KIND_LABEL } from "@/lib/sample-data";
import { getUpcomingSessions } from "@/lib/schedule";
import { useTasks } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { TaskGroup } from "@/components/tasks/task-group";
import { TaskRow } from "@/components/tasks/task-row";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/ui/status-pill";

function CoursesSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1040px]" aria-busy="true" aria-label="Loading courses">
      <div className="h-11 w-44 animate-pulse rounded-card bg-surface-strong" />
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-64 animate-pulse rounded-card bg-surface-strong" />
        ))}
      </div>
    </div>
  );
}

export function CoursesView() {
  const { status, tasks, now } = useTasks();
  const { selectedTaskId, openAddTask } = useUi();

  const upcoming = useMemo(() => getUpcomingSessions(new Date(now || 0), 30), [now]);

  if (status !== "ready") return <CoursesSkeleton />;

  const openTasks = tasks.filter((task) => task.completedAt === null);
  const unassigned = openTasks.filter((task) => task.courseId === null);
  const totalOpen = openTasks.length;

  return (
    <div className="mx-auto w-full max-w-[1040px]">
      <header className="mb-8">
        <p className="mono-label text-muted-foreground">Your semester</p>
        <h1 className="page-title mt-3 text-[48px] text-foreground-strong sm:text-[76px]">
          Courses
        </h1>
        <p className="mt-3 max-w-[58ch] text-base leading-7 text-muted-foreground">
          {COURSES.length} courses, {CLASS_SESSIONS.length} weekly classes and {totalOpen} open{" "}
          {totalOpen === 1 ? "task" : "tasks"} across your timetable.
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-2">
        {COURSES.map((course) => {
          const sessions = CLASS_SESSIONS.filter((session) => session.courseId === course.id).sort(
            (a, b) => a.weekday - b.weekday || a.start.localeCompare(b.start),
          );
          const next = upcoming.find((entry) => entry.session.courseId === course.id);
          const courseOpen = openTasks.filter((task) => task.courseId === course.id);
          const courseCompleted = tasks.filter((task) => task.courseId === course.id && task.completedAt !== null).length;
          return (
            <article
              key={course.id}
              data-course={course.color}
              className="course-border flex min-w-0 flex-col rounded-card bg-surface p-5 sm:p-6"
              aria-labelledby={`course-${course.id}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="mono-label text-muted-foreground">{course.code}</p>
                  <h2 id={`course-${course.id}`} className="section-title mt-2 text-[24px] text-foreground-strong">
                    {course.title}
                  </h2>
                </div>
                <StatusPill tone={courseOpen.length > 0 ? "violet" : "success"} className="shrink-0">
                  {courseOpen.length > 0 ? `${courseOpen.length} open` : "All clear"}
                </StatusPill>
              </div>

              {next ? (
                <div className="mt-4 flex items-center gap-2 rounded-card bg-surface-muted px-3 py-2 text-[13px] text-foreground">
                  <CalendarDaysIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                  <span>
                    Next class <span className="font-semibold">{formatWeekdayLong(next.date)}</span> at {next.session.start} ·{" "}
                    {formatShortDate(next.date)}
                  </span>
                </div>
              ) : null}

              <div className="mt-4">
                <h3 className="mono-label mb-2 text-muted-foreground">Weekly classes</h3>
                <ul className="flex flex-col gap-1.5">
                  {sessions.map((session) => (
                    <li key={session.id} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm text-foreground">
                      <span className="w-9 shrink-0 font-sans text-[13px] font-semibold text-foreground-strong">
                        {formatWeekdayLong(new Date(2024, 0, session.weekday)).slice(0, 3)}
                      </span>
                      <span className="tabular-nums text-muted-foreground">{session.start}–{session.end}</span>
                      <span className="font-medium">{KIND_LABEL[session.kind]}</span>
                      <span className="inline-flex items-center gap-1 text-[13px] text-muted-foreground">
                        <MapPinIcon aria-hidden="true" className="size-3.5" />
                        {session.location}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <TaskGroup
                  id={`course-${course.id}-tasks`}
                  title="Open tasks"
                  count={courseOpen.length}
                  headingLevel="h3"
                  emptyText="No open tasks for this course."
                >
                  {courseOpen.map((task) => (
                    <TaskRow key={task.id} task={task} now={now} selected={selectedTaskId === task.id} />
                  ))}
                </TaskGroup>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <Button variant="outline" size="sm" onClick={() => openAddTask(course.id)} aria-label={`Add task to ${course.code}`}>
                    <PlusIcon aria-hidden="true" className="size-4" />
                    Add task
                  </Button>
                  {courseCompleted > 0 ? (
                    <span className="text-[13px] text-muted-foreground">
                      {courseCompleted} completed {courseCompleted === 1 ? "task" : "tasks"} so far
                    </span>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}

        <article className="flex min-w-0 flex-col rounded-card bg-surface-muted p-5 sm:p-6" aria-labelledby="course-none">
          <p className="mono-label text-muted-foreground">Personal</p>
          <h2 id="course-none" className="section-title mt-2 text-[24px] text-foreground-strong">
            No course
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Errands and personal to-dos that don&apos;t belong to a module still show up on Today.
          </p>
          <div className="mt-5">
            <TaskGroup
              id="course-none-tasks"
              title="Open tasks"
              count={unassigned.length}
              headingLevel="h3"
              emptyText="Nothing personal on your list right now."
            >
              {unassigned.map((task) => (
                <TaskRow key={task.id} task={task} now={now} selected={selectedTaskId === task.id} />
              ))}
            </TaskGroup>
          </div>
          <div className="mt-4">
            <Button variant="outline" size="sm" onClick={() => openAddTask(null)}>
              <PlusIcon aria-hidden="true" className="size-4" />
              Add task
            </Button>
          </div>
        </article>
      </div>

      <section className="on-inverted mt-8 flex flex-col items-start justify-between gap-5 rounded-large px-6 py-7 sm:flex-row sm:items-end sm:px-8 sm:py-9">
        <div>
          <p className="mono-label text-mint">Keep the week honest</p>
          <h2 className="section-title mt-3 text-[24px] text-white sm:text-[28px]">
            Classes are fixed.
            <br />
            Deadlines move.
          </h2>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-6 text-[var(--cf-on-dark-muted)]">
            Check the timetable each morning, then pick the next small step from Today.
          </p>
        </div>
        <Link
          href="/schedule"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-input bg-white px-5 font-sans text-[15px] font-medium text-black transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
        >
          Open schedule
          <ArrowRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </section>

      <p className="mt-6 text-center text-[13px] text-muted-foreground">
        Looking for finished tasks? Head to{" "}
        <Link href="/tasks" className="font-semibold text-link underline-offset-2 hover:underline">
          All tasks
        </Link>{" "}
        and switch Status to Completed.
      </p>
    </div>
  );
}

