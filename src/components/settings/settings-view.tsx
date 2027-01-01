"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowPathIcon,
  BellAlertIcon,
  ComputerDesktopIcon,
  MoonIcon,
  ShieldCheckIcon,
  SunIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { taskStore, type ThemePreference } from "@/lib/task-store";
import { useTasks } from "@/hooks/use-tasks";
import { useUi } from "@/components/app-shell/ui-context";
import { Button } from "@/components/ui/button";
import { NativeDialog } from "@/components/ui/native-dialog";
import { StatusPill } from "@/components/ui/status-pill";

type PendingAction = "reset" | "clear" | null;

const THEMES: { value: ThemePreference; label: string; description: string; icon: typeof SunIcon }[] = [
  { value: "system", label: "System", description: "Follow your device setting", icon: ComputerDesktopIcon },
  { value: "light", label: "Light", description: "Warm gray showroom", icon: SunIcon },
  { value: "dark", label: "Dark", description: "After-hours charcoal", icon: MoonIcon },
];

export function SettingsView() {
  const { status, tasks, theme, showSampleNotice, loadNotice } = useTasks();
  const { announce } = useUi();
  const [pending, setPending] = useState<PendingAction>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const headingId = useId();
  const confirmTitleId = useId();

  useEffect(() => {
    if (!pending) return;
    const frame = requestAnimationFrame(() => cancelRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [pending]);

  if (status !== "ready") {
    return (
      <div className="mx-auto w-full max-w-[820px]" aria-busy="true" aria-label="Loading settings">
        <div className="h-11 w-48 animate-pulse rounded-card bg-surface-strong" />
        <div className="mt-8 h-56 animate-pulse rounded-card bg-surface-strong" />
      </div>
    );
  }

  const openTasks = tasks.filter((task) => task.completedAt === null).length;
  const completed = tasks.length - openTasks;
  const storageOk = loadNotice !== "storage-unavailable" && taskStore.isStorageUsable();

  const confirm = () => {
    if (pending === "reset") {
      taskStore.resetToSamples();
      announce("Sample tasks restored.");
    } else if (pending === "clear") {
      taskStore.clearAllTasks();
      announce("All tasks cleared.");
    }
    setPending(null);
  };

  return (
    <div className="mx-auto w-full max-w-[820px]">
      <header className="mb-8">
        <p className="mono-label text-muted-foreground">Preferences</p>
        <h1 className="page-title mt-3 text-[48px] text-foreground-strong sm:text-[80px]">
          Settings
        </h1>
        <p className="mt-3 max-w-[58ch] text-base leading-7 text-muted-foreground">
          Tune how CampusFlow looks and manage the tasks saved in this browser.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Open tasks", value: openTasks },
          { label: "Completed tasks", value: completed },
          { label: "Saved in browser", value: storageOk ? "Yes" : "No" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-card bg-surface px-5 py-5">
            <p className="font-display text-5xl leading-[0.9] tracking-[-0.03em] text-foreground-strong tabular-nums">{stat.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <section aria-labelledby={headingId} className="mt-6 rounded-card bg-surface p-5 sm:p-7">
        <h2 id={headingId} className="section-title text-[22px] text-foreground-strong">Appearance</h2>
        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">Choose a theme for this browser. System follows your device.</p>
        <div role="radiogroup" aria-labelledby={headingId} className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {THEMES.map((option) => {
            const Icon = option.icon;
            const checked = theme === option.value;
            return (
              <label
                key={option.value}
                className={cn(
                  "flex min-h-[72px] cursor-pointer items-center gap-3 rounded-card border-2 p-3.5 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
                  checked ? "border-primary bg-surface-muted" : "border-transparent bg-surface-muted hover:border-border-strong",
                )}
              >
                <input
                  type="radio"
                  name="theme"
                  value={option.value}
                  checked={checked}
                  onChange={() => {
                    taskStore.setTheme(option.value);
                    announce(`Theme set to ${option.label}.`);
                  }}
                  className="sr-only"
                />
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full",
                    checked ? "bg-primary text-primary-foreground" : "bg-surface text-muted-foreground",
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-sans text-[15px] font-semibold text-foreground-strong">{option.label}</span>
                  <span className="block text-[13px] text-muted-foreground">{option.description}</span>
                </span>
              </label>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="settings-notice-heading" className="mt-6 rounded-card bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="settings-notice-heading" className="section-title flex items-center gap-2 text-[20px] text-foreground-strong">
              <BellAlertIcon aria-hidden="true" className="size-5 text-foreground" />
              Sample data notice
            </h2>
            <p className="mt-1.5 max-w-[56ch] text-sm leading-6 text-muted-foreground">
              New visitors see a short note explaining that the planner starts with sample tasks. You can dismiss it here for this visit.
            </p>
          </div>
          {showSampleNotice ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                taskStore.dismissSampleNotice();
                announce("Sample data notice dismissed.");
              }}
            >
              Dismiss notice
            </Button>
          ) : (
            <StatusPill tone="neutral">Already dismissed</StatusPill>
          )}
        </div>
      </section>

      <section aria-labelledby="settings-data-heading" className="mt-6 rounded-card bg-surface p-5 sm:p-7">
        <h2 id="settings-data-heading" className="section-title text-[22px] text-foreground-strong">Your data</h2>
        <p className="mt-1.5 max-w-[60ch] text-sm leading-6 text-muted-foreground">
          Everything lives in this browser under <code className="rounded-md bg-surface-strong px-1.5 py-0.5 text-[13px] text-foreground">campusflow:v1</code>. Nothing is sent to a server.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setPending("reset")}>
            <ArrowPathIcon aria-hidden="true" className="size-4" />
            Reset to sample tasks
          </Button>
          <Button variant="danger-outline" onClick={() => setPending("clear")}>
            <TrashIcon aria-hidden="true" className="size-4" />
            Clear all tasks
          </Button>
        </div>
        <p className="mt-4 flex items-start gap-2 text-[13px] leading-5 text-muted-foreground">
          <ShieldCheckIcon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", storageOk ? "text-success" : "text-danger")} />
          {storageOk
            ? "Browser storage is working, so your changes survive reloads on this device."
            : "Browser storage is unavailable, so changes only last until you close this tab."}
        </p>
      </section>

      <section aria-labelledby="settings-about-heading" className="on-inverted mt-6 rounded-large px-6 py-7 sm:px-8 sm:py-9">
        <div>
          <p className="mono-label text-mint">About</p>
          <h2 id="settings-about-heading" className="mt-3 font-display text-5xl uppercase leading-[0.9] tracking-[-0.03em] text-white">
            CampusFlow
          </h2>
          <p className="mt-3 max-w-[60ch] text-[15px] leading-6 text-[var(--cf-on-dark-muted)]">
            A student task and timetable planner built for the CampusFlow workshop. Today first: overdue work, what is due
            today, the week ahead and your next class, all in one calm view.
          </p>
        </div>
      </section>

      <NativeDialog
        open={pending !== null}
        onClose={() => setPending(null)}
        labelledBy={confirmTitleId}
        className="w-[min(94vw,440px)] rounded-large bg-surface"
      >
        <div className="p-6 sm:p-7">
          <h2 id={confirmTitleId} className="section-title text-[22px] text-foreground-strong">
            {pending === "clear" ? "Clear all tasks?" : "Reset to sample tasks?"}
          </h2>
          <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
            {pending === "clear"
              ? "Every task, note and subtask saved in this browser will be removed. This can't be undone."
              : "Your current tasks, notes and subtasks will be replaced with the original sample set."}
          </p>
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button ref={cancelRef} variant="outline" onClick={() => setPending(null)}>
              Cancel
            </Button>
            <Button variant={pending === "clear" ? "danger" : "primary"} onClick={confirm}>
              {pending === "clear" ? "Clear all tasks" : "Reset tasks"}
            </Button>
          </div>
        </div>
      </NativeDialog>
    </div>
  );
}
