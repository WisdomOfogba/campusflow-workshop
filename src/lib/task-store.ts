import type { Course, Priority, Subtask, Task, TaskDraft } from "@/types";
import { createSampleTasks } from "@/lib/sample-data";
import { COURSES } from "@/lib/courses";
import { createSubtask, newId } from "@/lib/tasks";

export const STORAGE_KEY = "campusflow:v1";
export const THEME_KEY = "campusflow:theme:v1";
export type ThemePreference = "system" | "light" | "dark";

export type LoadNotice = "corrupt-data" | "storage-unavailable" | null;

export type TaskStoreSnapshot = {
  status: "loading" | "ready";
  tasks: Task[];
  /** Clock captured when the store starts, refreshed every 30 seconds. */
  now: number;
  loadNotice: LoadNotice;
  showSampleNotice: boolean;
  theme: ThemePreference;
  /** True when a write to localStorage failed during this session. */
  writeFailed: boolean;
};

const LOADING_SNAPSHOT: TaskStoreSnapshot = {
  status: "loading",
  tasks: [],
  now: 0,
  loadNotice: null,
  showSampleNotice: false,
  theme: "system",
  writeFailed: false,
};

const PRIORITIES: Priority[] = ["low", "medium", "high"];
const COURSE_IDS = new Set(COURSES.map((course) => course.id));

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isIsoDate(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && !Number.isNaN(new Date(value).getTime());
}

function parseSubtask(value: unknown): Subtask | null {
  if (!isRecord(value)) return null;
  const { id, title, done } = value;
  if (typeof id !== "string" || id.length === 0) return null;
  if (typeof title !== "string" || title.trim().length === 0) return null;
  if (typeof done !== "boolean") return null;
  return { id, title, done };
}

function parseTask(value: unknown): Task | null {
  if (!isRecord(value)) return null;
  const { id, title, courseId, due, priority, notes, subtasks, completedAt } = value;
  if (typeof id !== "string" || id.length === 0) return null;
  if (typeof title !== "string" || title.trim().length === 0) return null;
  if (courseId !== null && (typeof courseId !== "string" || !COURSE_IDS.has(courseId))) return null;
  if (!isIsoDate(due)) return null;
  if (typeof priority !== "string" || !PRIORITIES.includes(priority as Priority)) return null;
  if (typeof notes !== "string") return null;
  if (!Array.isArray(subtasks)) return null;
  const parsedSubtasks: Subtask[] = [];
  for (const item of subtasks) {
    const parsed = parseSubtask(item);
    if (!parsed) return null;
    parsedSubtasks.push(parsed);
  }
  if (completedAt !== null && !isIsoDate(completedAt)) return null;
  return {
    id,
    title,
    courseId: typeof courseId === "string" ? courseId : null,
    due,
    priority: priority as Priority,
    notes,
    subtasks: parsedSubtasks,
    completedAt: typeof completedAt === "string" ? completedAt : null,
  };
}

type ParsedStore = { ok: true; tasks: Task[] } | { ok: false };

/** Validate the persisted envelope `{ version: 1, tasks: [...] }`. */
export function parseStoredTasks(raw: string): ParsedStore {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false };
  }
  if (!isRecord(parsed)) return { ok: false };
  if (parsed.version !== 1) return { ok: false };
  if (!Array.isArray(parsed.tasks)) return { ok: false };
  const tasks: Task[] = [];
  const seen = new Set<string>();
  for (const item of parsed.tasks) {
    const task = parseTask(item);
    if (!task || seen.has(task.id)) return { ok: false };
    seen.add(task.id);
    tasks.push(task);
  }
  return { ok: true, tasks };
}

function isTheme(value: unknown): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

function applyTheme(theme: ThemePreference) {
  if (typeof document === "undefined") return;
  if (theme === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = theme;
}

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

let snapshot: TaskStoreSnapshot = LOADING_SNAPSHOT;
let started = false;
let ticker: ReturnType<typeof setInterval> | null = null;
let storageUsable = true;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function setSnapshot(patch: Partial<TaskStoreSnapshot>) {
  snapshot = { ...snapshot, ...patch };
  emit();
}

function persist(tasks: Task[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, tasks }));
    storageUsable = true;
    return true;
  } catch {
    storageUsable = false;
    return false;
  }
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  const now = Date.now();
  const samples = createSampleTasks(new Date(now));
  let theme: ThemePreference = "system";
  const storedTheme = readStorage(THEME_KEY);
  if (isTheme(storedTheme)) theme = storedTheme;
  applyTheme(theme);

  let tasks = samples;
  let loadNotice: LoadNotice = null;
  let showSampleNotice = true;
  let writeFailed = false;

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    storageUsable = false;
  }

  if (!storageUsable) {
    loadNotice = "storage-unavailable";
  } else if (raw === null) {
    // First visit: seed with samples and save them.
    writeFailed = !persist(samples);
  } else {
    const parsed = parseStoredTasks(raw);
    if (parsed.ok) {
      tasks = parsed.tasks;
      showSampleNotice = false;
    } else {
      // Keep the damaged value untouched until the student changes something.
      loadNotice = "corrupt-data";
    }
  }

  snapshot = { status: "ready", tasks, now, loadNotice, showSampleNotice, theme, writeFailed };
  ticker = setInterval(() => {
    if (snapshot.status === "ready") setSnapshot({ now: Date.now() });
  }, 30_000);
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): TaskStoreSnapshot {
  return snapshot;
}

function getServerSnapshot(): TaskStoreSnapshot {
  return LOADING_SNAPSHOT;
}

/** Commit a task-list change, persist it and clear any load notice. */
function commitTasks(tasks: Task[], extra: Partial<TaskStoreSnapshot> = {}) {
  if (snapshot.status !== "ready") return;
  const ok = persist(tasks);
  setSnapshot({
    tasks,
    loadNotice: ok ? null : "storage-unavailable",
    showSampleNotice: false,
    writeFailed: !ok,
    ...extra,
  });
}

function normaliseDraft(draft: TaskDraft): TaskDraft {
  return {
    title: draft.title.trim(),
    courseId: draft.courseId && COURSE_IDS.has(draft.courseId) ? draft.courseId : null,
    due: new Date(draft.due).toISOString(),
    priority: draft.priority,
    notes: draft.notes.trim(),
  };
}

function mapTask(id: string, updater: (task: Task) => Task) {
  if (snapshot.status !== "ready") return;
  let changed = false;
  const tasks = snapshot.tasks.map((task) => {
    if (task.id !== id) return task;
    changed = true;
    return updater(task);
  });
  if (changed) commitTasks(tasks);
}

export const taskStore = {
  subscribe,
  getSnapshot,
  getServerSnapshot,

  addTask(draft: TaskDraft): string | null {
    if (snapshot.status !== "ready") return null;
    const clean = normaliseDraft(draft);
    const task: Task = {
      id: newId("task"),
      ...clean,
      subtasks: [],
      completedAt: null,
    };
    commitTasks([...snapshot.tasks, task]);
    return task.id;
  },

  updateTask(id: string, draft: TaskDraft) {
    const clean = normaliseDraft(draft);
    mapTask(id, (task) => ({ ...task, ...clean }));
  },

  deleteTask(id: string) {
    if (snapshot.status !== "ready") return;
    const tasks = snapshot.tasks.filter((task) => task.id !== id);
    if (tasks.length !== snapshot.tasks.length) commitTasks(tasks);
  },

  setTaskDone(id: string, done: boolean, at: number = Date.now()) {
    mapTask(id, (task) => {
      if ((task.completedAt !== null) === done) return task;
      return { ...task, completedAt: done ? new Date(at).toISOString() : null };
    });
  },

  addSubtask(taskId: string, title: string) {
    const trimmed = title.trim();
    if (!trimmed) return;
    mapTask(taskId, (task) => ({ ...task, subtasks: [...task.subtasks, createSubtask(trimmed)] }));
  },

  toggleSubtask(taskId: string, subtaskId: string) {
    mapTask(taskId, (task) => ({
      ...task,
      subtasks: task.subtasks.map((subtask) =>
        subtask.id === subtaskId ? { ...subtask, done: !subtask.done } : subtask,
      ),
    }));
  },

  deleteSubtask(taskId: string, subtaskId: string) {
    mapTask(taskId, (task) => ({
      ...task,
      subtasks: task.subtasks.filter((subtask) => subtask.id !== subtaskId),
    }));
  },

  dismissSampleNotice() {
    if (snapshot.status === "ready" && snapshot.showSampleNotice) setSnapshot({ showSampleNotice: false });
  },

  dismissLoadNotice() {
    if (snapshot.status === "ready" && snapshot.loadNotice) setSnapshot({ loadNotice: null });
  },

  resetToSamples() {
    if (snapshot.status !== "ready") return;
    const samples = createSampleTasks(new Date(snapshot.now));
    commitTasks(samples, { showSampleNotice: true });
  },

  clearAllTasks() {
    if (snapshot.status !== "ready") return;
    commitTasks([], { showSampleNotice: false });
  },

  setTheme(theme: ThemePreference) {
    if (snapshot.status !== "ready") return;
    applyTheme(theme);
    try {
      if (theme === "system") window.localStorage.removeItem(THEME_KEY);
      else window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Theme still applies for this session even when storage is unavailable.
    }
    setSnapshot({ theme });
  },

  isStorageUsable() {
    return storageUsable;
  },
};

/** For tests and hot reloads. */
export function resetTaskStoreForTests() {
  started = false;
  snapshot = LOADING_SNAPSHOT;
  if (ticker) {
    clearInterval(ticker);
    ticker = null;
  }
}

export type { Course };
