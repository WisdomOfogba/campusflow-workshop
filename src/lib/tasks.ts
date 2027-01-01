import type { Priority, Subtask, Task } from "@/types";

export type TaskGroupKey = "overdue" | "today" | "thisWeek" | "later" | "completedToday";

export type TaskGroups = {
  overdue: Task[];
  today: Task[];
  thisWeek: Task[];
  later: Task[];
  completedToday: Task[];
};

export function isTaskOpen(task: Task): boolean {
  return task.completedAt === null;
}

export function isOverdue(task: Task, now: Date): boolean {
  return task.completedAt === null && new Date(task.due).getTime() < now.getTime();
}

function byDueAscending(a: Task, b: Task): number {
  return new Date(a.due).getTime() - new Date(b.due).getTime();
}

/** Open tasks grouped relative to `now`; completed tasks are only shown when completed today. */
export function groupTasks(tasks: Task[], now: Date): TaskGroups {
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startTomorrow = startToday + 24 * 60 * 60 * 1000;
  const weekEnd = startToday + 8 * 24 * 60 * 60 * 1000;
  const groups: TaskGroups = {
    overdue: [],
    today: [],
    thisWeek: [],
    later: [],
    completedToday: [],
  };

  for (const task of tasks) {
    const due = new Date(task.due).getTime();
    if (task.completedAt !== null) {
      const completed = new Date(task.completedAt);
      if (
        completed.getFullYear() === now.getFullYear() &&
        completed.getMonth() === now.getMonth() &&
        completed.getDate() === now.getDate()
      ) {
        groups.completedToday.push(task);
      }
      continue;
    }
    if (due < now.getTime()) groups.overdue.push(task);
    else if (due < startTomorrow) groups.today.push(task);
    else if (due < weekEnd) groups.thisWeek.push(task);
    else groups.later.push(task);
  }

  groups.overdue.sort(byDueAscending);
  groups.today.sort(byDueAscending);
  groups.thisWeek.sort(byDueAscending);
  groups.later.sort(byDueAscending);
  groups.completedToday.sort(byDueAscending);
  return groups;
}

/** "2 of 5" for tasks with subtasks, otherwise null. */
export function subtaskProgress(task: Task): string | null {
  if (task.subtasks.length === 0) return null;
  const done = task.subtasks.filter((subtask) => subtask.done).length;
  return `${done} of ${task.subtasks.length}`;
}

/** Keep only open tasks due on the same calendar day as `day`. */
export function tasksDueOnDay(tasks: Task[], day: Date): Task[] {
  return tasks
    .filter((task) => {
      if (task.completedAt !== null) return false;
      const due = new Date(task.due);
      return (
        due.getFullYear() === day.getFullYear() &&
        due.getMonth() === day.getMonth() &&
        due.getDate() === day.getDate()
      );
    })
    .sort(byDueAscending);
}

export function compareByPriority(a: Task, b: Task): number {
  const rank: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
  const diff = rank[a.priority] - rank[b.priority];
  return diff !== 0 ? diff : byDueAscending(a, b);
}

export function newId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createSubtask(title: string): Subtask {
  return { id: newId("sub"), title, done: false };
}
