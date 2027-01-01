export type CourseColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type Priority = "low" | "medium" | "high";

export type Course = {
  id: string;
  code: string;
  title: string;
  color: CourseColor;
};

export type Subtask = {
  id: string;
  title: string;
  done: boolean;
};

export type Task = {
  id: string;
  title: string;
  courseId: string | null;
  /** ISO-8601 timestamp of the deadline. */
  due: string;
  priority: Priority;
  notes: string;
  subtasks: Subtask[];
  /** ISO-8601 timestamp when completed, or null while the task is open. */
  completedAt: string | null;
};

export type ClassKind = "lecture" | "lab" | "tutorial";

export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ClassSession = {
  id: string;
  courseId: string;
  weekday: Weekday;
  /** 24-hour "HH:MM". */
  start: string;
  /** 24-hour "HH:MM", later than start. */
  end: string;
  location: string;
  kind: ClassKind;
};

export type TaskDraft = {
  title: string;
  courseId: string | null;
  due: string;
  priority: Priority;
  notes: string;
};

export type TaskSort = "due-asc" | "due-desc" | "priority";
