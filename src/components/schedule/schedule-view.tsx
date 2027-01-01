"use client";

import { useId, useLayoutEffect, useMemo, useState } from "react";
import {
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  FlagIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import type { ClassSession, Task } from "@/types";
import { cn } from "@/lib/utils";
import { addDays, formatMonthYear, formatShortDate, formatTime, formatWeekdayShort, isSameDay, isoDate, minutesFromTime, startOfWeek, weekdayIndex } from "@/lib/dates";
import { getCourse } from "@/lib/courses";
import { tasksDueOnDay } from "@/lib/tasks";
import { CLASS_SESSIONS, KIND_LABEL } from "@/lib/sample-data";
import { useTasks } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { Button } from "@/components/ui/button";

const DAY_START = 8 * 60;
const DAY_END = 18 * 60;
const DAY_MINUTES = DAY_END - DAY_START;
const HOUR_PX = 60;
const HOURS = Array.from({ length: DAY_MINUTES / 60 + 1 }, (_, index) => 8 + index);

const WEEKDAY_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function positionFor(minutes: number): string {
  const clamped = Math.min(Math.max(minutes, DAY_START), DAY_END);
  return `${((clamped - DAY_START) / DAY_MINUTES) * 100}%`;
}

function ScheduleSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1160px]" aria-busy="true" aria-label="Loading schedule">
      <div className="h-11 w-48 animate-pulse rounded-card bg-surface-strong" />
      <div className="mt-6 h-12 w-full animate-pulse rounded-card bg-surface-strong" />
      <div className="mt-4 h-[420px] animate-pulse rounded-card bg-surface-strong sm:h-[560px]" />
    </div>
  );
}

function ClassBlock({ session }: { session: ClassSession }) {
  const course = getCourse(session.courseId);
  const start = minutesFromTime(session.start);
  const end = minutesFromTime(session.end);
  const heightPct = ((end - start) / DAY_MINUTES) * 100;
  return (
    <div
      data-course={course?.color}
      title={`${course?.code ?? "Class"} · ${KIND_LABEL[session.kind]} · ${session.start}–${session.end} · ${session.location}`}
      style={{ top: positionFor(start), height: `calc(${heightPct}% - 2px)` }}
      className="course-tint course-border absolute inset-x-1 overflow-hidden rounded-md px-2 py-1.5"
    >
      <p className="truncate font-sans text-xs font-semibold tracking-[-0.01em] text-foreground-strong">
        {course?.code ?? "Class"}
      </p>
      <p className="truncate text-[11px] font-medium leading-4 text-foreground">
        {session.start}–{session.end}
      </p>
      <p className="truncate text-[11px] leading-4 text-muted-foreground">
        {KIND_LABEL[session.kind]} · {session.location}
      </p>
    </div>
  );
}

export function ScheduleView() {
  const { status, tasks, now } = useTasks();
  const { openTask, selectedTaskId, announce } = useUi();
  const uid = useId();
  const [offset, setOffset] = useState(0);
  const [showWeekend, setShowWeekend] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    return () => {
      setOffset(0);
      setShowWeekend(false);
      setSelectedIndex(null);
    };
  }, []);

  const nowDate = useMemo(() => new Date(now || 0), [now]);
  const monday = useMemo(() => addDays(startOfWeek(nowDate), offset * 7), [nowDate, offset]);
  const todayIndex = now ? Array.from({ length: 7 }, (_, index) => addDays(monday, index)).findIndex((day) => isSameDay(day, nowDate)) : -1;
  const visibleCount = showWeekend ? 7 : 5;
  const days = Array.from({ length: visibleCount }, (_, index) => addDays(monday, index));

  const goToWeek = (nextOffset: number) => {
    setOffset(nextOffset);
    setSelectedIndex(null);
    announce(nextOffset === 0 ? "Showing this week." : nextOffset < 0 ? "Showing previous week." : "Showing next week.");
  };

  if (status !== "ready") return <ScheduleSkeleton />;

  const nowMinutes = nowDate.getHours() * 60 + nowDate.getMinutes();
  const lastDay = days[days.length - 1];
  const rangeLabel = `${formatShortDate(monday)} – ${formatShortDate(lastDay)} ${lastDay.getFullYear()}`;
  const activeMobileIndex = selectedIndex !== null && selectedIndex < visibleCount ? selectedIndex : todayIndex >= 0 && todayIndex < visibleCount ? todayIndex : 0;
  const selectedDay = days[activeMobileIndex];

  const deadlinesByDay = days.map((day) => tasksDueOnDay(tasks, day));
  const outsideDeadlines: { day: Date; task: Task }[] = [];
  days.forEach((day, index) => {
    for (const task of deadlinesByDay[index]) {
      const minutes = new Date(task.due).getHours() * 60 + new Date(task.due).getMinutes();
      if (minutes < DAY_START || minutes >= DAY_END) outsideDeadlines.push({ day, task });
    }
  });

  type ScheduleEntry = { key: string; minutes: number; kind: "class"; session: ClassSession } | { key: string; minutes: number; kind: "task"; task: Task };
  const mobileEntries: ScheduleEntry[] = [
    ...CLASS_SESSIONS.filter((session) => session.weekday === weekdayIndex(selectedDay)).map((session) => ({
      key: session.id,
      minutes: minutesFromTime(session.start),
      kind: "class" as const,
      session,
    })),
    ...tasksDueOnDay(tasks, selectedDay).map((task) => ({
      key: task.id,
      minutes: new Date(task.due).getHours() * 60 + new Date(task.due).getMinutes(),
      kind: "task" as const,
      task,
    })),
  ].sort((a, b) => a.minutes - b.minutes);

  return (
    <div className="mx-auto w-full max-w-[1160px]">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mono-label text-muted-foreground">Weekly timetable</p>
          <h1 className="page-title mt-3 text-[48px] text-foreground-strong sm:text-[76px]">
            Schedule
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            {formatMonthYear(monday)} · classes and deadlines side by side.
          </p>
        </div>
      </header>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-card bg-surface p-2.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => goToWeek(offset - 1)}
            aria-label="Previous week"
            className="grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-surface-muted"
          >
            <ChevronLeftIcon aria-hidden="true" className="size-5" />
          </button>
          <p aria-live="polite" className="min-w-[168px] text-center font-sans text-sm font-semibold tabular-nums tracking-[-0.01em] text-foreground-strong">
            {rangeLabel}
          </p>
          <button
            type="button"
            onClick={() => goToWeek(offset + 1)}
            aria-label="Next week"
            className="grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-surface-muted"
          >
            <ChevronRightIcon aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {offset !== 0 ? (
            <Button variant="outline" size="sm" onClick={() => goToWeek(0)}>
              This week
            </Button>
          ) : null}
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-pill px-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted">
            <input
              type="checkbox"
              checked={showWeekend}
              onChange={(event) => {
                setShowWeekend(event.target.checked);
                setSelectedIndex(null);
              }}
              className="size-4 accent-[var(--cf-highlight)]"
            />
            Show weekend
          </label>
        </div>
      </div>

      {/* Desktop / tablet grid */}
      <div className="hidden overflow-hidden rounded-card bg-surface md:block">
        <div className="grid border-b border-border" style={{ gridTemplateColumns: `56px repeat(${visibleCount}, minmax(0, 1fr))` }}>
          <div aria-hidden="true" className="flex items-end justify-center pb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            {formatTime(new Date(2000, 0, 1, 8, 0))}
          </div>
          {days.map((day) => {
            const isToday = isSameDay(day, nowDate);
            return (
              <div
                key={isoDate(day)}
                className={cn(
                  "border-l border-border px-2 py-2.5 text-center",
                  isToday && "bg-highlight-soft",
                )}
              >
                <p className={cn("text-[11px] font-semibold uppercase tracking-[0.1em]", isToday ? "text-foreground" : "text-muted-foreground")}>
                  {formatWeekdayShort(day)}
                </p>
                <p className={cn("font-sans text-lg font-semibold tabular-nums tracking-[-0.02em]", isToday ? "text-foreground" : "text-foreground-strong")}>
                  {day.getDate()}
                </p>
              </div>
            );
          })}
        </div>

        <div className="relative" style={{ height: HOURS.length * HOUR_PX }}>
          {/* Hour lines and labels */}
          {HOURS.map((hour, index) => (
            <div key={hour} aria-hidden="true" className="absolute inset-x-0 flex items-start" style={{ top: index * HOUR_PX }}>
              <span className="w-14 -translate-y-2 pr-2 text-right text-[11px] font-medium tabular-nums text-muted-foreground">
                {String(hour).padStart(2, "0")}:00
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>
          ))}

          <div className="absolute inset-y-0 right-0" style={{ left: 56, width: `calc(100% - 56px)` }}>
            <div className="grid h-full" style={{ gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))` }}>
              {days.map((day, dayIndex) => {
                const isToday = isSameDay(day, nowDate);
                return (
                  <div key={isoDate(day)} className={cn("relative border-l border-border", isToday && "bg-highlight-soft/40")}>
                    {CLASS_SESSIONS.filter((session) => session.weekday === weekdayIndex(day)).map((session) => (
                      <ClassBlock key={session.id} session={session} />
                    ))}
                    {deadlinesByDay[dayIndex]
                      .filter((task) => {
                        const minutes = new Date(task.due).getHours() * 60 + new Date(task.due).getMinutes();
                        return minutes >= DAY_START && minutes < DAY_END;
                      })
                      .map((task) => {
                        const due = new Date(task.due);
                        const minutes = due.getHours() * 60 + due.getMinutes();
                        return (
                          <button
                            key={task.id}
                            type="button"
                            onClick={() => openTask(task.id)}
                            aria-label={`Open task "${task.title}", due ${formatTime(due)}`}
                            title={`${task.title} · due ${formatTime(due)}`}
                            style={{ top: `calc(${positionFor(minutes)} - 11px)` }}
                            className={cn(
                              "absolute left-1.5 z-10 inline-flex max-w-[calc(100%-20px)] items-center gap-1 rounded-pill bg-primary px-2 py-1 font-sans text-[11px] font-semibold text-primary-foreground  transition-transform duration-150 hover:scale-[1.03]",
                              selectedTaskId === task.id && "ring-2 ring-highlight ring-offset-2 ring-offset-surface",
                            )}
                          >
                            <FlagIcon aria-hidden="true" className="size-3 shrink-0" />
                            <span className="tabular-nums">{formatTime(due)}</span>
                            <span className="truncate font-sans font-medium">{task.title}</span>
                          </button>
                        );
                      })}
                    {isToday && nowMinutes >= DAY_START && nowMinutes <= DAY_END ? (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 z-20 flex items-center"
                        style={{ top: `${((nowMinutes - DAY_START) / DAY_MINUTES) * 100}%` }}
                      >
                        <span className="size-2 -translate-x-1 rounded-full bg-danger" />
                        <span className="h-px flex-1 bg-danger" />
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {outsideDeadlines.length > 0 ? (
        <section aria-labelledby={`${uid}-outside`} className="mt-4 rounded-card bg-surface p-4 sm:p-5">
          <h2 id={`${uid}-outside`} className="mb-3 flex items-center gap-2 font-sans text-[15px] font-semibold tracking-[-0.015em] text-foreground-strong">
            <FlagIcon aria-hidden="true" className="size-4 text-foreground" />
            Deadlines outside class hours
          </h2>
          <ul className="grid gap-2">
            {outsideDeadlines.map(({ day, task }) => (
              <li key={task.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => openTask(task.id)}
                  className="flex min-h-11 w-full min-w-0 items-center gap-2 rounded-card bg-surface-muted px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-surface-strong"
                >
                  <span className="shrink-0 font-sans text-xs font-semibold text-muted-foreground">
                    {formatWeekdayShort(day)} {formatShortDate(day)} · {formatTime(new Date(task.due))}
                  </span>
                  <span className="truncate font-medium text-foreground-strong">{task.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Mobile agenda */}
      <div className="md:hidden">
        <div role="group" aria-label="Choose a day" className="mb-4 grid grid-cols-7 gap-1.5">
          {days.map((day, index) => {
            const isSelected = index === activeMobileIndex;
            const isToday = isSameDay(day, nowDate);
            return (
              <button
                key={isoDate(day)}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${WEEKDAY_SHORT[index]} ${day.getDate()}`}
                onClick={() => setSelectedIndex(index)}
                className={cn(
                  "flex min-h-[60px] flex-col items-center justify-center rounded-card border py-1.5 transition-colors duration-150",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-foreground hover:bg-surface-muted",
                )}
              >
                <span className={cn("text-[11px] font-semibold uppercase tracking-[0.06em]", isSelected ? "text-primary-foreground" : "text-muted-foreground")}>
                  {WEEKDAY_SHORT[index]}
                </span>
                <span className={cn("font-sans text-base font-semibold tabular-nums", isToday && !isSelected && "text-foreground")}>
                  {day.getDate()}
                </span>
                {isToday ? (
                  <span aria-hidden="true" className={cn("mt-0.5 size-1 rounded-full", isSelected ? "bg-primary-foreground" : "bg-highlight")} />
                ) : null}
              </button>
            );
          })}
        </div>

        <section aria-labelledby={`${uid}-agenda`} className="rounded-card bg-surface">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <h2 id={`${uid}-agenda`} className="font-sans text-base font-semibold tracking-[-0.02em] text-foreground-strong">
              {formatWeekdayShort(selectedDay)} {formatShortDate(selectedDay)}
            </h2>
            <span className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
              <CalendarDaysIcon aria-hidden="true" className="size-4" />
              {mobileEntries.length} {mobileEntries.length === 1 ? "entry" : "entries"}
            </span>
          </div>
          {mobileEntries.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">No classes or deadlines on this day.</p>
          ) : (
            <ul className="divide-y divide-border">
              {mobileEntries.map((entry) =>
                entry.kind === "class" ? (
                  <li key={entry.key} className="flex gap-3 px-4 py-3">
                    <span className="w-[86px] shrink-0 pt-0.5 text-[13px] font-medium tabular-nums text-muted-foreground">
                      {entry.session.start}–{entry.session.end}
                    </span>
                    <span
                      data-course={getCourse(entry.session.courseId)?.color}
                      className="course-tint course-border min-w-0 flex-1 rounded-card px-3 py-2"
                    >
                      <span className="block font-sans text-sm font-semibold tracking-[-0.01em] text-foreground-strong">
                        {getCourse(entry.session.courseId)?.code} · {KIND_LABEL[entry.session.kind]}
                      </span>
                      <span className="mt-1 flex items-center gap-1 text-[13px] text-muted-foreground">
                        <MapPinIcon aria-hidden="true" className="size-3.5 shrink-0" />
                        {entry.session.location}
                      </span>
                    </span>
                  </li>
                ) : (
                  <li key={entry.key} className="flex gap-3 px-4 py-3">
                    <span className="flex w-[86px] shrink-0 items-center gap-1 pt-0.5 text-[13px] font-medium tabular-nums text-muted-foreground">
                      <ClockIcon aria-hidden="true" className="size-3.5" />
                      {formatTime(new Date(entry.task.due))}
                    </span>
                    <button
                      type="button"
                      onClick={() => openTask(entry.task.id)}
                      className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-input bg-surface-muted px-3 text-left transition-colors hover:bg-surface-strong"
                    >
                      <span
                        aria-hidden="true"
                        data-course={getCourse(entry.task.courseId)?.color}
                        className={cn("size-2.5 shrink-0 rounded-full", getCourse(entry.task.courseId) ? "course-dot" : "bg-border-strong")}
                      />
                      <span className="min-w-0 flex-1 py-2">
                        <span className="block truncate font-sans text-sm font-semibold text-foreground-strong">{entry.task.title}</span>
                        <span className="block text-[13px] text-muted-foreground">
                          Deadline · {getCourse(entry.task.courseId)?.code ?? "No course"}
                        </span>
                      </span>
                      <FlagIcon aria-hidden="true" className="size-4 shrink-0 text-foreground" />
                    </button>
                  </li>
                ),
              )}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
