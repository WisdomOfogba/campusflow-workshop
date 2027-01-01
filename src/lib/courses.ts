import type { Course, Priority } from "@/types";

export const COURSES: Course[] = [
  { id: "cs201", code: "CS201", title: "Data Structures & Algorithms", color: 1 },
  { id: "ma210", code: "MA210", title: "Linear Algebra", color: 2 },
  { id: "ps150", code: "PS150", title: "Cognitive Psychology", color: 4 },
  { id: "ec101", code: "EC101", title: "Principles of Microeconomics", color: 5 },
  { id: "en204", code: "EN204", title: "Academic Writing", color: 6 },
];

export const PRIORITY_RANK: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function getCourse(courseId: string | null): Course | null {
  if (!courseId) return null;
  return COURSES.find((course) => course.id === courseId) ?? null;
}

export function getCourseLabel(courseId: string | null): string {
  return getCourse(courseId)?.code ?? "No course";
}

/** Human label for a course, used in lists and pickers. */
export function getCourseName(courseId: string | null): string {
  const course = getCourse(courseId);
  return course ? `${course.code} · ${course.title}` : "No course";
}
