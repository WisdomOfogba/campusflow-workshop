"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AcademicCapIcon as AcademicCapOutline,
  ArrowLeftStartOnRectangleIcon,
  ArrowRightStartOnRectangleIcon,
  CalendarDaysIcon as CalendarDaysOutline,
  ClipboardDocumentListIcon as ClipboardOutline,
  Cog6ToothIcon as CogOutline,
  ExclamationTriangleIcon,
  HomeIcon as HomeOutline,
  PlusIcon,
} from "@heroicons/react/24/outline";
import {
  AcademicCapIcon as AcademicCapSolid,
  CalendarDaysIcon as CalendarDaysSolid,
  ClipboardDocumentCheckIcon as ClipboardSolid,
  Cog6ToothIcon as CogSolid,
  HomeIcon as HomeSolid,
} from "@heroicons/react/24/solid";
import { cn } from "@/lib/utils";
import { useTasks } from "@/hooks/use-tasks";
import { useMediaQuery } from "@/hooks/use-media-query";
import { taskStore } from "@/lib/task-store";
import { Wordmark } from "@/components/ui/logo";
import { Button, buttonStyles } from "@/components/ui/button";
import { UiProvider, useUi } from "@/components/app-shell/ui-context";
import { TaskDetailsPanel, TaskDetailsSheet } from "@/components/tasks/task-details";
import { TaskFormDialog } from "@/components/tasks/task-form-dialog";
import { DeleteConfirmDialog } from "@/components/tasks/delete-confirm-dialog";

type NavItem = {
  href: string;
  label: string;
  outline: typeof HomeOutline;
  solid: typeof HomeSolid;
};

const PRIMARY_NAV: NavItem[] = [
  { href: "/", label: "Today", outline: HomeOutline, solid: HomeSolid },
  { href: "/tasks", label: "Tasks", outline: ClipboardOutline, solid: ClipboardSolid },
  { href: "/schedule", label: "Schedule", outline: CalendarDaysOutline, solid: CalendarDaysSolid },
  { href: "/courses", label: "Courses", outline: AcademicCapOutline, solid: AcademicCapSolid },
];

const SETTINGS_NAV: NavItem = {
  href: "/settings",
  label: "Settings",
  outline: CogOutline,
  solid: CogSolid,
};

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}



/* ── Sidebar ─────────────────────────────────────────────────────────────── */

function SidebarLink({
  item,
  active,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const [tipOpen, setTipOpen] = useState(false);
  const tipId = useId();
  const Icon = active ? item.solid : item.outline;

  useEffect(() => {
    if (!collapsed) return;
    if (!tipOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTipOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [collapsed, tipOpen]);

  return (
    <li className="relative">
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        aria-describedby={collapsed && tipOpen ? tipId : undefined}
        onMouseEnter={() => collapsed && setTipOpen(true)}
        onMouseLeave={() => setTipOpen(false)}
        onFocus={() => collapsed && setTipOpen(true)}
        onBlur={() => setTipOpen(false)}
        onClick={() => {
          setTipOpen(false);
          onNavigate?.();
        }}
        className={cn(
          "group flex min-h-11 w-full items-center gap-3 rounded-pill px-4 font-sans text-[15px] font-medium transition-colors duration-150",
          collapsed && "justify-center px-0",
          active
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
        )}
      >
        <Icon
          aria-hidden="true"
          className={cn("size-5 shrink-0", active ? "text-primary-foreground" : "text-current")}
        />
        <span className={cn(collapsed && "sr-only")}>{item.label}</span>
        {active && !collapsed ? (
          <span aria-hidden="true" className="ml-auto size-2 rounded-full bg-voltage" />
        ) : null}
      </Link>
      {collapsed && tipOpen ? (
        <span
          id={tipId}
          role="tooltip"
          className="mono-label pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-pill bg-primary px-3 py-2 text-primary-foreground animate-fade-up"
        >
          {item.label}
        </span>
      ) : null}
    </li>
  );
}

function Sidebar() {
  const pathname = usePathname();
  const { openAddTask } = useUi();
  const [collapsedByUser, setCollapsedByUser] = useState(false);
  const narrow = useMediaQuery("(max-width: 1023px)");
  const collapsed = narrow || collapsedByUser;

  return (
    <aside
      aria-label="Primary"
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden shrink-0 flex-col bg-surface py-3 transition-[width] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] md:flex",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <div className={cn("flex h-16 items-center px-4", collapsed && "justify-center px-0")}>
        <Link
          href="/"
          aria-label="CampusFlow home"
          className="rounded-input focus-visible:outline-offset-4"
        >
          <Wordmark collapsed={collapsed} />
        </Link>
      </div>

      <div className={cn("px-3 pb-4", collapsed && "px-2")}>
        <button
          type="button"
          onClick={() => openAddTask()}
          aria-label="Add task"
          className={buttonStyles({
            variant: "primary",
            className: cn("w-full", collapsed ? "px-0" : "px-5"),
          })}
        >
          <PlusIcon aria-hidden="true" className="size-5" />
          {collapsed ? null : <span>Add task</span>}
        </button>
      </div>

      <nav aria-label="Main" className="flex-1 px-3">
        <ul className="flex flex-col gap-1">
          {PRIMARY_NAV.map((item) => (
            <SidebarLink
              key={item.href}
              item={item}
              active={isActive(pathname, item.href)}
              collapsed={collapsed}
            />
          ))}
        </ul>
      </nav>

      <div className={cn("mt-3 px-3 pb-1", collapsed && "px-2")}>
        <ul className="flex flex-col gap-1">
          <SidebarLink item={SETTINGS_NAV} active={isActive(pathname, SETTINGS_NAV.href)} collapsed={collapsed} />
        </ul>
        <button
          type="button"
          onClick={() => setCollapsedByUser((value) => !value)}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "mt-2 hidden min-h-11 w-full items-center gap-3 rounded-pill px-4 font-sans text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-surface-muted hover:text-foreground lg:flex",
            collapsed && "justify-center px-0",
          )}
        >
          {collapsed ? (
            <ArrowRightStartOnRectangleIcon aria-hidden="true" className="size-5" />
          ) : (
            <ArrowLeftStartOnRectangleIcon aria-hidden="true" className="size-5" />
          )}
          <span className={cn(collapsed && "sr-only")}>{collapsed ? "Expand sidebar" : "Collapse sidebar"}</span>
        </button>
      </div>
    </aside>
  );
}

/* ── Mobile chrome ───────────────────────────────────────────────────────── */

function MobileTopBar() {
  return (
    <header className="flex h-16 items-center justify-between px-5 md:hidden">
      <Link href="/" aria-label="CampusFlow home" className="rounded-input">
        <Wordmark />
      </Link>
      <Link
        href="/settings"
        aria-label="Settings"
        className="inline-grid size-11 place-items-center rounded-pill text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
      >
        <CogOutline aria-hidden="true" className="size-5" />
      </Link>
    </header>
  );
}

function MobileBottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 gap-1 rounded-[2rem] bg-surface p-1.5">
        {PRIMARY_NAV.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = active ? item.solid : item.outline;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-[1.5rem] px-1 py-1 font-sans text-[11px] font-medium transition-colors duration-150",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
                )}
              >
                <Icon aria-hidden="true" className={cn("size-[22px]", active && "text-primary-foreground")} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function MobileFab() {
  const { openAddTask } = useUi();
  return (
    <button
      type="button"
      onClick={() => openAddTask()}
      aria-label="Add task"
      className="fixed bottom-[calc(6rem+env(safe-area-inset-bottom))] right-5 z-50 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 hover:scale-105 active:scale-95 md:hidden"
    >
      <PlusIcon aria-hidden="true" className="size-6" />
    </button>
  );
}

/* ── Notices ─────────────────────────────────────────────────────────────── */

function Notices() {
  const { status, showSampleNotice, loadNotice, writeFailed } = useTasks();
  if (status !== "ready") return null;
  const notices: { key: string; tone: "violet" | "warning" | "danger"; text: string; onDismiss: () => void }[] = [];
  if (showSampleNotice) {
    notices.push({
      key: "sample",
      tone: "violet",
      text: "You are looking at sample tasks so the planner feels alive. Tick, edit or delete anything — your changes are saved in this browser.",
      onDismiss: () => taskStore.dismissSampleNotice(),
    });
  }
  if (loadNotice === "corrupt-data") {
    notices.push({
      key: "corrupt",
      tone: "warning",
      text: "We couldn't read your saved tasks, so the sample tasks are loaded instead. Nothing is lost yet: your first change replaces the unreadable data.",
      onDismiss: () => taskStore.dismissLoadNotice(),
    });
  }
  if (loadNotice === "storage-unavailable") {
    notices.push({
      key: "storage",
      tone: "danger",
      text: writeFailed
        ? "This browser wouldn't save your latest change, so it only lasts until you close this tab. Check that local storage is allowed for this site."
        : "This browser didn't let us read local storage, so changes can't be saved here. Everything else still works for this visit.",
      onDismiss: () => taskStore.dismissLoadNotice(),
    });
  }
  if (notices.length === 0) return null;

  return (
    <div className="mb-8 flex flex-col gap-2">
      {notices.map((notice) => (
        <div
          key={notice.key}
          role="note"
          className={cn(
            "flex items-start gap-3 rounded-card px-5 py-4 text-sm",
            notice.tone === "violet" && "bg-mint text-black",
            notice.tone === "warning" && "bg-warning-soft text-foreground",
            notice.tone === "danger" && "bg-danger-soft text-foreground",
          )}
        >
          <ExclamationTriangleIcon
            aria-hidden="true"
            className={cn(
              "mt-0.5 size-5 shrink-0",
              notice.tone === "violet" && "text-black",
              notice.tone === "warning" && "text-warning",
              notice.tone === "danger" && "text-danger",
            )}
          />
          <p className="flex-1 leading-6">{notice.text}</p>
          <Button variant="outline" size="sm" onClick={notice.onDismiss} className="shrink-0">
            {notice.key === "sample" ? "Got it" : "Dismiss"}
          </Button>
        </div>
      ))}
    </div>
  );
}

/* ── Shell ───────────────────────────────────────────────────────────────── */

function ShellFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { selectedTaskId, closeTask, closeTaskForm, cancelDelete, openerRef } = useUi();
  const { tasks, status } = useTasks();
  const isNarrow = useMediaQuery("(max-width: 1023px)");
  const selectedTask = selectedTaskId ? tasks.find((task) => task.id === selectedTaskId) ?? null : null;
  const detailsOpen = selectedTask !== null && status === "ready";
  const lastPath = useRef(pathname);

  // Restore focus to the details opener when the details view closes (unless it was cleared for delete).
  const wasOpenRef = useRef(false);
  useEffect(() => {
    const wasOpen = wasOpenRef.current;
    wasOpenRef.current = detailsOpen;
    if (wasOpen && !detailsOpen) {
      const opener = openerRef.current;
      openerRef.current = null;
      if (opener && opener.isConnected) {
        queueMicrotask(() => {
          if (opener.isConnected) opener.focus({ preventScroll: true });
        });
      }
    }
  }, [detailsOpen, openerRef]);

  useLayoutEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      closeTask();
      closeTaskForm();
      cancelDelete();
    }
  }, [pathname, closeTask, closeTaskForm, cancelDelete]);

  // Close the details view if its task disappears (e.g. deleted from another tab).
  useEffect(() => {
    if (selectedTaskId && status === "ready" && !tasks.some((task) => task.id === selectedTaskId)) {
      closeTask();
    }
  }, [selectedTaskId, status, tasks, closeTask]);

  return (
    <div
      className={cn(
        "min-h-dvh bg-background",
        detailsOpen && !isNarrow && "lg:pr-[420px]",
      )}
    >
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-input bg-primary px-6 py-3 font-sans text-[15px] font-medium text-primary-foreground transition-transform focus-visible:translate-y-0"
      >
        Skip to main content
      </a>
      <Sidebar />
      <div className="flex min-h-dvh flex-col md:pl-16 lg:pl-60">
        <MobileTopBar />
        <main
          id="main"
          tabIndex={-1}
          className="flex-1 px-4 pb-32 pt-7 outline-none sm:px-6 md:pb-16 md:pt-10 lg:px-10 xl:px-12"
        >
          <Notices />
          <div className="isolate">{children}</div>
        </main>
      </div>
      <MobileBottomNav />
      <MobileFab />
      {detailsOpen && selectedTask ? (
        isNarrow ? (
          <TaskDetailsSheet task={selectedTask} />
        ) : (
          <TaskDetailsPanel task={selectedTask} />
        )
      ) : null}
      <TaskFormDialog />
      <DeleteConfirmDialog />
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <UiProvider>
      <ShellFrame>{children}</ShellFrame>
    </UiProvider>
  );
}

