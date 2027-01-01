import type { ClassSession, Course, Task } from "@/types";

/** Weekly timetable: Monday to Friday, 08:00–18:00, with eleven sessions across five courses. */
export const CLASS_SESSIONS: ClassSession[] = [
  // Monday
  { id: "s-ma210-mon", courseId: "ma210", weekday: 1, start: "09:00", end: "10:30", location: "Nash Lecture Hall 2", kind: "lecture" },
  { id: "s-cs201-mon", courseId: "cs201", weekday: 1, start: "11:00", end: "13:00", location: "Turing Lab B", kind: "lab" },
  { id: "s-ps150-mon", courseId: "ps150", weekday: 1, start: "15:00", end: "16:00", location: "Ebbinghaus Room 1.4", kind: "lecture" },
  // Tuesday
  { id: "s-ec101-tue", courseId: "ec101", weekday: 2, start: "08:00", end: "09:30", location: "Keynes Hall", kind: "lecture" },
  { id: "s-en204-tue", courseId: "en204", weekday: 2, start: "10:00", end: "11:30", location: "Woolf Seminar Room", kind: "tutorial" },
  { id: "s-cs201-tue", courseId: "cs201", weekday: 2, start: "13:00", end: "14:30", location: "Turing Lecture Theatre", kind: "lecture" },
  // Wednesday
  { id: "s-ma210-wed", courseId: "ma210", weekday: 3, start: "09:00", end: "10:00", location: "Nash Seminar Room 3", kind: "tutorial" },
  { id: "s-ps150-wed", courseId: "ps150", weekday: 3, start: "11:00", end: "13:00", location: "Ebbinghaus Lab 0.2", kind: "lab" },
  // Thursday
  { id: "s-ec101-thu", courseId: "ec101", weekday: 4, start: "10:00", end: "11:00", location: "Keynes Tutorial Room", kind: "tutorial" },
  { id: "s-en204-thu", courseId: "en204", weekday: 4, start: "14:00", end: "15:30", location: "Woolf Seminar Room", kind: "tutorial" },
  // Friday
  { id: "s-cs201-fri", courseId: "cs201", weekday: 5, start: "09:00", end: "10:30", location: "Turing Lecture Theatre", kind: "lecture" },
  { id: "s-ec101-fri", courseId: "ec101", weekday: 5, start: "12:00", end: "13:00", location: "Keynes Hall", kind: "lecture" },
];

export const KIND_LABEL: Record<ClassSession["kind"], string> = {
  lecture: "Lecture",
  lab: "Lab",
  tutorial: "Tutorial",
};

function at(base: Date, dayOffset: number, hours: number, minutes: number): string {
  const date = new Date(base.getFullYear(), base.getMonth(), base.getDate() + dayOffset, hours, minutes, 0, 0);
  return date.toISOString();
}

/**
 * Twelve realistic sample tasks positioned relative to `now`:
 * two overdue, two due later today, five in the next seven days, two later,
 * one completed today. Pure: call it with a captured clock, never at module level.
 */
export function createSampleTasks(now: Date): Task[] {
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // A time later today that is always still in the future.
  const lateToday = new Date(base);
  if (now.getHours() >= 22) {
    lateToday.setHours(23, 59);
  } else {
    lateToday.setHours(now.getHours() + 2, now.getMinutes());
  }
  const completedEarlier = new Date(now.getTime() - 45 * 60 * 1000);
  const completedAt =
    completedEarlier.getFullYear() === base.getFullYear() &&
    completedEarlier.getMonth() === base.getMonth() &&
    completedEarlier.getDate() === base.getDate()
      ? completedEarlier.toISOString()
      : new Date(now.getTime() - 5 * 60 * 1000).toISOString();

  return [
    // ── Overdue ──────────────────────────────────────────────────────────────
    {
      id: "task-ps-reading",
      title: "Read Baddeley ch. 4 and annotate the working-memory model",
      courseId: "ps150",
      due: at(base, -1, 17, 0),
      priority: "high",
      notes: "Focus on the phonological loop and the episodic buffer. Bring two discussion questions to Monday's lecture.",
      subtasks: [
        { id: "sub-1", title: "Read pp. 112–148", done: true },
        { id: "sub-2", title: "Draw the working-memory diagram", done: true },
        { id: "sub-3", title: "Write two seminar questions", done: false },
      ],
      completedAt: null,
    },
    {
      id: "task-ec-problem",
      title: "Problem set 2: elasticity and consumer surplus",
      courseId: "ec101",
      due: at(base, -2, 23, 59),
      priority: "medium",
      notes: "Questions 1–6. Show demand curves for each elasticity case.",
      subtasks: [
        { id: "sub-4", title: "Questions 1–3", done: true },
        { id: "sub-5", title: "Questions 4–6", done: false },
      ],
      completedAt: null,
    },
    // ── Due later today ──────────────────────────────────────────────────────
    {
      id: "task-en-draft",
      title: "Submit argumentative essay draft",
      courseId: "en204",
      due: lateToday.toISOString(),
      priority: "high",
      notes: "Upload the PDF with a works-cited page before the deadline; peer review opens tomorrow.",
      subtasks: [
        { id: "sub-6", title: "Final proofread", done: true },
        { id: "sub-7", title: "Check citations and upload PDF", done: false },
      ],
      completedAt: null,
    },
    {
      id: "task-ma-problem-sheet",
      title: "Finish linear algebra problem sheet on eigenvalues and eigenvectors",
      courseId: "ma210",
      due: lateToday.toISOString(),
      priority: "medium",
      notes: "Attempt questions 3–7. The worked example in the notes is a good model for diagonalising 2×2 matrices.",
      subtasks: [
        { id: "sub-8", title: "Questions 3–5", done: true },
        { id: "sub-9", title: "Questions 6–7", done: false },
      ],
      completedAt: null,
    },
    // ── In the next seven days ───────────────────────────────────────────────
    {
      id: "task-cs-lab",
      title: "Lab 4: implement a balanced binary search tree",
      courseId: "cs201",
      due: at(base, 1, 10, 0),
      priority: "high",
      notes: "Insert, delete and rebalance must all run in O(log n). Commit the code before the lab check-in.",
      subtasks: [
        { id: "sub-10", title: "Write rotation helpers", done: true },
        { id: "sub-11", title: "Implement delete", done: false },
        { id: "sub-12", title: "Add unit tests", done: false },
      ],
      completedAt: null,
    },
    {
      id: "task-ec-quiz",
      title: "Revise for the microeconomics pop quiz",
      courseId: "ec101",
      due: at(base, 2, 14, 0),
      priority: "medium",
      notes: "Topics: supply and demand shifts, price elasticity, and opportunity cost.",
      subtasks: [],
      completedAt: null,
    },
    {
      id: "task-ps-lab-report",
      title: "Write up the attention experiment lab report",
      courseId: "ps150",
      due: at(base, 3, 9, 0),
      priority: "high",
      notes: "Include the reaction-time table and a short methods section. Graphs belong in the appendix.",
      subtasks: [
        { id: "sub-13", title: "Summarise results", done: false },
        { id: "sub-14", title: "Draft discussion", done: false },
        { id: "sub-15", title: "Format references", done: false },
      ],
      completedAt: null,
    },
    {
      id: "task-gym",
      title: "Book a dentist appointment",
      courseId: null,
      due: at(base, 5, 16, 0),
      priority: "low",
      notes: "The clinic on campus is open on weekdays until 17:00.",
      subtasks: [],
      completedAt: null,
    },
    {
      id: "task-cs-revision",
      title: "Review graph traversal algorithms and practise two past-paper questions",
      courseId: "cs201",
      due: at(base, 6, 19, 0),
      priority: "medium",
      notes: "Breadth-first and depth-first search, shortest paths with Dijkstra.",
      subtasks: [
        { id: "sub-16", title: "Rewrite BFS and DFS from memory", done: false },
        { id: "sub-17", title: "Past paper 2023, question 4", done: false },
      ],
      completedAt: null,
    },
    // ── Later ────────────────────────────────────────────────────────────────
    {
      id: "task-ma-midterm",
      title: "Midterm exam revision: vector spaces and linear transformations",
      courseId: "ma210",
      due: at(base, 11, 9, 0),
      priority: "high",
      notes: "Covers weeks 1–6. Book a study room for the weekend before.",
      subtasks: [
        { id: "sub-18", title: "Summarise theorem list", done: false },
        { id: "sub-19", title: "Redo tutorial exercises", done: false },
      ],
      completedAt: null,
    },
    {
      id: "task-en-research",
      title: "Choose a topic and find five sources for the research paper",
      courseId: "en204",
      due: at(base, 13, 17, 0),
      priority: "low",
      notes: "At least two peer-reviewed journal articles, published in the last ten years.",
      subtasks: [],
      completedAt: null,
    },
    // ── Completed today ──────────────────────────────────────────────────────
    {
      id: "task-ec-lecture",
      title: "Print lecture slides and highlight key graphs",
      courseId: "ec101",
      due: at(base, 0, 12, 0),
      priority: "low",
      notes: "Already printed. Keep in the economics folder.",
      subtasks: [],
      completedAt,
    },
  ];
}

export function courseById(courses: Course[], id: string | null): Course | null {
  if (!id) return null;
  return courses.find((course) => course.id === id) ?? null;
}
