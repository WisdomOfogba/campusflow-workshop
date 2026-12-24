# CampusFlow build prompts: step by step

These are the prompts for building CampusFlow from this starter, **one small step at a time**. Run them in order with your AI coding tool (Claude Code, Cursor, Copilot…), opened in this repository.

- **What they build:** the instructor's reference app, https://github.com/WisdomOfogba/campusflow-reference. That app was first built with the long engineering prompts in `prompts/01`–`07`. This file breaks the same result into small steps you can follow, check and debug one at a time. Following the steps gives you an app *like* the reference; AI tools never produce identical code twice.
- **Make it yours.** Every prompt is complete, real text, so it works as written. Before you paste a prompt, **change anything you want**: colours, fonts, names, layout, wording. The values written in are the reference's choices, not rules.
- **Keep the rules.** Whatever you change, keep the rules in `AI_CONTEXT.md`: same stack, accessible, Heroicons only, no backend or login, no unexplained new packages. Your AI tool reads that file automatically.

**After every step:**
1. Read what the AI changed (`git diff`).
2. Look at the result in the browser (`npm run dev`, then open http://localhost:3000).
3. Run `npm run check` (lint and types).
4. If it's good, save it: `git add -A && git commit -m "step 3.4: sidebar"`.
5. If it's bad, undo it: `git restore . && git clean -fd`. Then try again with a smaller or clearer prompt.

If something breaks, use the debugging prompt in **5.2**. You can stop after any step and still have a working app.

**Common traps, found while testing these prompts:**
- **Tailwind fails silently.** A class built from a string, such as `` `bg-course-${n}` ``, renders nothing and gives no error, and a colour token that doesn't exist does the same. Use full class names, or the `data-course` attribute from step 2.5.
- **The lint rules are strict.** `npm run check` rejects a component declared inside another component, and `setState` called inside `useEffect`. If check fails, paste the exact error back to the AI.
- **Visited pages stay alive.** This Next.js setup keeps pages you've visited mounted but hidden. Anything that should reset when you leave a page must be cleared in a `useLayoutEffect` cleanup, not on mount.

| Stage | Sections | In the workshop |
| --- | --- | --- |
| 1. Understand the starter | 1.1–1.2 | 5 min |
| 2. Personalise the design | 2.1–2.5 | 10 min |
| 3. Build the Today screen | 3.1–3.12 | 20 min |
| 4. Add a feature you choose | 4.1–4.10 | 15 min |
| 5. Review, debug, verify | 5.1–5.3 | 10 min |
| 6. Deploy and submit | 6.1–6.2 | After the session |

You won't finish every step in the session. That's expected: carry on afterwards and submit your deployed app.

---

## Stage 1: Understand the starter

### 1.1 Inspect the project (no changes)

```text
Before changing anything, read this project: README.md, AI_CONTEXT.md, AGENTS.md, package.json,
src/app/layout.tsx, src/app/page.tsx, src/app/globals.css, src/components/ui/ and src/lib/utils.ts.

Explain in under 200 words: what this project is for, what already exists (pages, components,
colour tokens, fonts, logo, assets) and what does not exist yet, which commands run, check and
build it, and the rules I must keep. Do not edit any files.
```

**Check:** open one file it mentioned and confirm one thing it said. `git status` should show no changes.

### 1.2 Understand the context and skills (no changes)

```text
List the skills in .claude/skills/ with one sentence each on when you would use them while
building this app. Then tell me which skills you will use for designing UI, for reviewing UI,
and for checking code quality. Do not edit any files.
```

**Check:** it names `campusflow-design`, `campusflow-ui-review` and `campusflow-code-quality`.

---

## Stage 2: Personalise the design

> These steps set the reference's ink-and-highlighter look. **Change the colours and fonts to your own** before pasting, but keep the contrast rule.

### 2.1 Colour tokens (light theme)

```text
Use the campusflow-design skill. In src/app/globals.css, replace the provisional light-theme
colour tokens with this palette and expose each one in @theme inline so I can use classes like
bg-surface and text-muted-foreground:

background #F6F7FB, surface #FFFFFF, surface-muted #EEF1F7, border #D5DAE6,
border-strong #7A849A, foreground #172340, muted-foreground #5B6478, primary #172340,
primary-hover #24345E, primary-foreground #FFFFFF, highlight #F7C548, focus #2F5BEA,
danger #B42318, danger-soft #FDECEA, warning #8A5A00, success #1F7A4D.

Keep the existing variable naming style (--cf-...), and keep --cf-ink and --cf-highlight (the
starter's modal uses bg-ink). Calculate the WCAG contrast ratio of every
text colour on the backgrounds it will sit on and show me a table. Text must be at least 4.5:1;
borders that identify controls and the focus colour at least 3:1. The highlight colour is
decorative and must never be used for text on light backgrounds. Change only globals.css.
```

**Check:** the table shows every text pair ≥ 4.5:1, and the starter page still renders.

### 2.2 Colour tokens (dark theme)

```text
In src/app/globals.css, add dark-theme values for the same tokens inside the existing
prefers-color-scheme: dark block:

background #0E1526, surface #151E33, surface-muted #1C2740, border #2A3754,
border-strong #7D8BA8, foreground #EEF1F7, muted-foreground #A3ADC2, primary #C9D5FF,
primary-hover #DCE4FF, primary-foreground #172340, focus #8AA6FF, danger #FF8A80,
danger-soft #3B1A1D, warning #FFB86B, success #6FD3A0. Keep highlight #F7C548.

Show the contrast table for dark mode with the same rules. Change only globals.css.
```

**Check:** in DevTools, open Rendering and set "prefers-color-scheme: dark". The page should switch to dark and stay readable.

### 2.3 Typography

```text
Keep the two fonts already loaded in src/app/layout.tsx: Figtree for interface text (font-sans)
and Bricolage Grotesque for big display headings (font-display). In globals.css, make the body use font-sans
with antialiased text, and make h1 and h2 use font-display with a tight letter-spacing
(-0.01em). Confirm font-sans and font-display are both exposed in the @theme inline block. Then
replace the heading on the starter page with "CampusFlow" in font-display at text-4xl so I can
see the display font.
```

To use different fonts, name any two OFL fonts from Google Fonts in this prompt instead (the AI changes `layout.tsx` too).

**Check:** the starter heading shows the display font; body text shows the UI font.

### 2.4 Shape, focus and motion basics

```text
In globals.css add: radius tokens (sm 6px, md 8px, lg 12px, xl 16px), a shadow token named
overlay for floating panels only, a global :focus-visible style (2px solid outline in the focus
colour with a 2px offset), and keep the existing prefers-reduced-motion rule. Change only
globals.css.
```

**Check:** `npm run check` passes. You'll see the focus style for real in step 3.4, when the skip link appears on Tab.

### 2.5 Course colours

```text
Courses each get a colour from 1 to 8. In globals.css add eight course colour tokens for light
mode: --cf-course-1 #2F6FDB, -2 #C2410C, -3 #0F8A6A, -4 #8B3FD1, -5 #B4235A, -6 #A16207,
-7 #0E7490, -8 #4D7C0F; and for dark mode: #7FA8FF, #FF9C66, #4FD1AE, #C39BFF, #FF7FAE,
#E8B44A, #5BC8E0, #A6D45B. Each must reach at least 3:1 on the surface colour (show the table).
Then add rules so an element with data-course="N" sets a --course variable to that colour, and
three utilities: course-dot (background is the course colour), course-border (left border
colour is the course colour) and course-tint (a light mix of the course colour with the
surface, about 12% in light mode and 22% in dark). Course colours are for dots, edges and
tints only, never for text. Change only globals.css.
```

**Check:** `npm run check` passes and the contrast table shows every course colour ≥ 3:1.

---

## Stage 3: Build the Today screen

### 3.1 Types and sample data

```text
Create src/types/index.ts with these types:
- Course: id, code (e.g. "CHM 201"), title, color (number 1 to 8).
- Task: id, title, courseId (string or null), due (ISO date string), priority ("low" | "medium" |
  "high"), notes (string), subtasks (array of { id, title, done }), completedAt (ISO string or null).
- ClassSession: id, courseId, weekday (1 = Monday … 7 = Sunday), start and end ("HH:MM"),
  location, kind ("lecture" | "lab" | "tutorial").

Then create src/lib/sample-data.ts with five realistic university courses, about ten weekly
class sessions from Monday to Friday, and a function createSampleTasks(now: Date) that returns
about twelve tasks with due dates relative to `now`: two overdue, two due later today, five in
the next seven days, two later, and one already completed today. Include one very long title,
one task with no course, and some tasks with subtasks. The function must be pure: never call
new Date() at module level. Do not build any UI yet.
```

**Check:** `npm run check` passes.

### 3.2 Date and task helpers

```text
Create src/lib/dates.ts with small pure helpers using Intl.DateTimeFormat with the "en-GB"
locale: startOfDay, addDays, isSameDay, formatTime ("14:00"), formatLongDate ("Wednesday 18
December") and formatDue(due, now), which returns "Today · 23:59", "Tomorrow · 10:00",
"Yesterday · 17:00", "Thu · 14:00" (within a week) or "18 Dec".

Create src/lib/tasks.ts with groupTasks(tasks, now), returning { overdue, today, thisWeek,
later, completedToday }, each sorted by due date. Overdue means not completed and the due time
has passed. Today means open and due later today. thisWeek means open and due from tomorrow up
to seven days ahead. Later means open and due after that. Also add subtaskProgress(task), returning "2 of 5" or null. No React in these files.
```

**Check:** `npm run check` passes.

### 3.3 A task store the pages can read

```text
Create src/lib/task-store.ts: a tiny store for the task list that components read with React's
useSyncExternalStore, plus a hook in src/hooks/use-tasks.ts.

The server snapshot must be a constant { status: "loading" } so prerendered pages never depend
on the current time. When the first component subscribes in the browser, create the state:
{ status: "ready", tasks: createSampleTasks(now), now } where now is captured once at that
moment. Do not call Date.now() or new Date() while rendering (this project uses Next.js
cacheComponents, which rejects that). No saving to localStorage yet.
```

**Check:** `npm run check` and `npm run build` both pass.

### 3.4 App frame and routes

```text
Create the pages /tasks, /schedule, /courses and /settings, each with a heading and one
sentence for now, and give every page its own title using a title template in the root layout
("%s · CampusFlow"). Create src/components/app-shell/app-shell.tsx and wrap the pages with it
in src/app/layout.tsx. The frame has a "Skip to main content" link that appears on keyboard
focus and a <main id="main"> landmark. Remove the starter page's own <main> so there is only
one. The template doesn't apply to the home page itself, so give it
title: { absolute: "Today · CampusFlow" }. No navigation yet.
```

**Check:** visit each route. Press Tab once: the skip link appears.

### 3.5 Desktop sidebar

```text
Use the campusflow-design skill. Add a sidebar to the app shell that shows from 768 px wide.
It is a white surface with a 1px border on its right edge, 240 px wide from 1024 px and a 64 px
icon rail between 768 and 1023 px. It contains: the CampusFlow logo mark
(/assets/logos/campusflow-mark.svg) with the name, a full-width primary "Add task" button
(it does nothing yet), and links to Today (/), Tasks, Schedule and Courses, with Settings
pinned to the bottom. Use Heroicons: outline icons normally, the solid version for the active
page. Mark the active link with aria-current="page" and a soft surface-muted pill. In rail mode
hide the labels visually but keep them for screen readers.
```

**Check:** resize from wide to narrow. The sidebar becomes a rail at about 1000 px and disappears below 768 px.

### 3.6 Mobile navigation

```text
Below 768 px, add a small top bar (logo on the left, a Settings icon link on the right with
aria-label "Settings") and a bottom navigation bar fixed to the bottom edge with four items:
Today, Tasks, Schedule and Courses. Each item shows an icon and an always-visible label. The
active item gets a tinted pill and the solid icon. Respect the safe-area inset at the bottom,
give every item a touch target of at least 44 px, and add bottom padding to main so content
isn't hidden behind the bar. For the safe-area inset to work, export
const viewport: Viewport = { viewportFit: "cover" } from the root layout (Next.js 16 API). Also add a 56 px round "Add task" button (PlusIcon, aria-label
"Add task") floating bottom-right above the bar.
```

**Check:** in DevTools device mode at 375 px wide, the bottom bar shows and all four labels are visible.

### 3.7 Task row component

```text
Create src/components/tasks/task-row.tsx for one task in a list. Left: a round checkbox with a
44 px hit area and the screen-reader label 'Mark "<title>" as done' (it does nothing yet).
Middle: the title (medium weight, up to two lines), then a muted meta line with the course
colour dot (course-dot with data-course from step 2.5) and course code (or "No course"), the subtask progress ("2 of 5 subtasks") and, for
high priority, a FlagIcon with "High priority" in the warning colour. Right: the due label from
formatDue, right-aligned with tabular numbers. If the task is overdue, show
ExclamationCircleIcon and "Overdue ·" before the date in the danger colour. Show the course
colour only as a dot, never as text colour. Below about 400 px wide, move the due label under
the meta line so the title keeps its width. Use tokens only, no raw hex.
```

**Check:** `npm run check` passes (the row isn't on screen yet).

### 3.8 Task group component

```text
Create src/components/tasks/task-group.tsx: a section with a heading (h2 by default, with a
headingLevel prop so it can be h3) (title plus the task
count in muted text) and a list of TaskRow items on one white surface with a 1px border,
rounded corners (lg) and thin dividers between rows. It accepts an optional icon and a "danger"
tone for the heading. If the list is empty, show an optional emptyText in a dashed box, or
render nothing when no emptyText is given.
```

**Check:** `npm run check` passes.

### 3.9 Today page: header and today's tasks

```text
Make the home page (/) a client view that reads the task store. While the store is loading,
show a simple skeleton of grey rows. When ready, show:
1. An h1 with today's date in the display font ("Wednesday 18 December", text-3xl, text-4xl
   from 1024 px).
2. One muted sentence: "Good afternoon. 2 tasks due today, 2 overdue." (Good morning before
   12, Good evening from 18. Use "1 task" for one, and leave out a part that is zero.)
3. An Overdue group (danger tone, ExclamationCircleIcon).
4. A "Due today" group with the empty text "Nothing else due today."
Keep the content to a readable column (max about 720 px) with comfortable page padding.
```

**Check:** the Today page shows your sample tasks. Overdue appears in red with an icon.

### 3.10 This week and completed today

```text
On the Today page, below "Due today", add a "This week" section that groups the next seven
days' tasks by day, each day as its own small TaskGroup titled like "Thu 19 Dec" with an h3 heading under an h2
"This week". Then add a
"Completed today" group that is collapsed by default, with a button on the heading that toggles
it (aria-expanded) and a chevron icon.
```

**Check:** the Completed today group opens and closes with both mouse and keyboard.

### 3.11 Next class card

```text
Add a "Next class" card showing the next two class sessions after now, using the sample
timetable: course code, time range ("14:00–15:00"), kind and location. Each class is a lightly
tinted box with a 3px left border in the course colour; the text stays in the normal
foreground colour. Include a "Week view" link to /schedule. Place it below "Due today" on
narrow screens; from 1280 px, show it in a 320 px right-hand column next to the task list.
```

**Check:** at 1440 px the card sits on the right; at 375 px it sits in the list.

### 3.12a Task details panel (desktop)

```text
Clicking a task row (not the checkbox) opens its details. Keep the selected task id in a small
shared UI context provided by the app shell, and render the panel in the app shell, so details
can open from any page later. Clear the selection when the route changes.

From 1024 px, show a non-modal panel 420 px wide fixed to the right, with the list still
usable. While it is open, add 420 px of right padding to the page content and show the Next
class card inside the list instead of in its right-hand column. Content: the course name, the
task title as a heading (focus moves to it when the panel opens), a label/value list (Status,
Due, Course, Priority), notes, and the subtasks with "2 of 5" progress. Add a close button with
aria-label "Close task details". Escape closes it and focus returns to the row that opened it.
Show the selected row with a surface-muted background and a 2px primary bar on its left edge.
```

**Check:** at 1440 px, open and close the details by keyboard (Tab to a row, Enter, then Escape). Focus returns to the row, and nothing overlaps.

### 3.12b Task details sheet (mobile)

```text
Below 1024 px, show the same task details as a full-screen sheet using a native <dialog> opened
with showModal(), reusing the panel's content component. Escape and the close button close it,
focus returns to the row that opened it, and focus outlines inside the sheet are not clipped.
```

**Check:** at 375 px, open a task, close it with Escape, and focus returns to the row.

---

## Stage 4: Add a feature you choose

> Pick **one** (or more). Each one is independent unless it says otherwise. Read the AI's plan before it writes code: these prompts ask for one first.

### 4.1 Mark tasks complete

```text
Add a setTaskDone(id, done) action to the task store and connect the row checkbox and a
"Mark complete" / "Reopen" button in the details panel to it. Completed tasks move to the
"Completed today" group. Announce the change in a polite live region ("Task completed" /
"Task reopened"). Show me your plan first, then implement it.
```

### 4.2 Smooth completion (requires 4.1)

```text
When a task is marked done, don't make it jump away. Animate the checkbox with a short press and
pop and draw the tick in from left to right. Then, after about 200 ms, darken the row slightly
and draw a strike line across the title. Keep the completed task in its place on the page until
the user leaves the page or reloads; it should already appear in "Completed today" straight
away. Counts in headings must count open tasks only. The "Completed today" count does
count it. Respect prefers-reduced-motion.

Note: this project keeps visited pages alive (hidden), so clear the list of tasks kept in place
in a useLayoutEffect cleanup when the page is hidden, not on mount. The task only stays
completed after a reload if step 4.6 (saving) is done. Show me your plan first.
```

### 4.3 Add a task with validation

```text
Make the "Add task" buttons open a form in a native <dialog>: title (required, 1–120
characters), course (optional select), due date and time (required, datetime-local), priority
and notes (optional, up to 1000 characters). Every field has a visible label. On submit, show
specific error messages linked with aria-describedby, set aria-invalid and move focus to the
first invalid field. A valid task is added to the store and its details open. Keep the
form's open/closed state in the shared UI context from 3.12a so every "Add task" button can
open it, and declare every component at the top level of its file, never inside another
component (the lint rules reject that). Show me your plan first.
```

### 4.4 Edit and delete

```text
In the task details panel, add an Edit button that opens the same form filled in with the task,
and a Delete button that first asks for confirmation in a dialog (Cancel focused by default).
After deleting, close the panel, move focus to the page's h1 and announce "Task deleted". Escape
in the confirm dialog closes only the dialog, not the details panel. Show me your plan first.
```

### 4.5 Subtasks

```text
In the details panel, let me add a subtask (a labelled input; Enter adds it), tick subtasks
done, and delete them (each delete button needs an aria-label). The "2 of 5" progress updates
everywhere. Show me your plan first.
```

### 4.6 Save tasks in the browser

```text
Save the task list to localStorage under the key "campusflow:v1" as
{ version: 1, tasks: [...] } after every change, and load it when the store starts. On the
first visit, save the sample tasks. Validate the stored data: if it's corrupt, the wrong shape
or localStorage is unavailable, fall back to the sample tasks and show a non-blocking notice
instead of crashing. Don't overwrite corrupt data until the user makes a change. Show me your plan first.
```

**Check:** reload the page and your changes are still there. In the DevTools console, run `localStorage.setItem('campusflow:v1','{bad')` and reload: the app shows a notice and doesn't crash.

### 4.7 Tasks page with filters and sort

```text
Build the /tasks page: the tasks grouped into Overdue, Today, Next 7 days, Later and a
collapsible Completed group, with a filter bar of four labelled selects: Course (all, each
course, no course), Status (open, completed, all), Priority (any, high, medium, low) and Sort
(due soonest, due latest, priority). Status defaults to "open"; when it is "completed" or
"all", show the Completed group expanded. Sort orders the tasks inside each group. Show the number of matching tasks, a "Clear filters"
button, and a "No tasks match these filters" empty state. Show me your plan first.
```

### 4.8a Weekly schedule: the grid

```text
Build the /schedule page from 768 px: a week grid with Monday to Friday as columns and 08:00 to
18:00 as rows, with class blocks placed by their start and end times (course-tint background,
3px course-border on the left, text in the normal foreground colour). Add Previous week, This
week and Next week buttons and a "Show weekend" checkbox. Show me your plan first.
```

### 4.8b Weekly schedule: deadlines and now line

```text
On the week grid, show each open task's deadline as a small button at its due time that opens
its details (from 3.12a). Deadlines before 08:00 or after 18:00 go in a short "Due outside
class hours" list under that day. Add a line marking the current time on today's column, using
a clock that updates every minute after mount (not the store's fixed now). Show me your plan
first.
```

### 4.8c Weekly schedule: mobile agenda

```text
Below 768 px, replace the grid with a row of seven day buttons (aria-pressed on the selected
day, today selected by default) and an agenda list for the selected day: classes and deadlines
in time order. Show me your plan first.
```

### 4.9 Courses page

```text
Build the /courses page: one section per course with a 3px left border in its colour (only the
left edge: use course-border), the code and title, the weekly class times, the next class, an
"Add task" button that opens the form with that course already selected (needs 4.3; skip the
button if you haven't done it) and its open tasks as a TaskGroup. Add a final group for tasks with no course. Show me your plan first.
```

### 4.10 Collapsible sidebar

```text
From 1024 px, add a button to the sidebar that collapses it to the 64 px icon rail and expands
it again (aria-expanded, aria-label "Collapse sidebar" / "Expand sidebar"). In rail mode, show
each link's name as a tooltip on hover and on keyboard focus; Escape hides it. Between 768
and 1023 px the sidebar is always the rail, so the button only shows from 1024 px. Show me your plan first.
```

---

## Stage 5: Review, debug, verify

### 5.1 Review your changes (no edits)

```text
Use the campusflow-ui-review skill. Review only the files changed since the starter commit
(git diff $(git rev-list --max-parents=0 HEAD) and git status). Report Blocking / Should fix / Polish / Verified OK, each with
file:line and evidence. Check contrast, keyboard access and visible focus, labels on icon-only
buttons and form fields, the 375 px layout, dark mode, tokens instead of raw colours, and
unnecessary useEffect or duplicated state. Do not change anything yet.
```

**Then:** check one finding yourself, and ask it to fix only the Blocking items, one at a time. If there are none, pick one Should fix item.

### 5.2 Debug a problem

Fill in your own problem, and paste the exact error text, never a summary of it.

```text
Use the systematic-debugging skill. Problem: <what you did>. Expected: <what should happen>.
Actual: <what happened>. Console or terminal error, copied exactly: <error text, file and line>.

Do not change code yet. Reproduce it, list your hypotheses, test them one at a time and explain
the root cause with evidence. Then propose the smallest fix and wait for my OK.
```

Example of a filled-in version (**don't paste this one**: it describes a bug you may not have):

```text
Use the systematic-debugging skill. Problem: when I tick a task's checkbox on the Today page, the
whole page goes blank. Expected: the task moves to "Completed today". Actual: a blank page after
the click. Console error: "TypeError: Cannot read properties of undefined (reading
'completedAt')" at src/lib/tasks.ts line 31.

Do not change code yet. Reproduce it, list your hypotheses, test them one at a time and explain
the root cause with evidence. Then propose the smallest fix and wait for my OK.
```

### 5.3 Verify before you call it done

```text
Use the verification-before-completion skill. Run npm run check and npm run build and show me
the real output. Then give me a checklist of browser checks for the features I built (375 px
and desktop, light and dark, keyboard only, reload) and mark which ones you actually verified
and which I still need to do myself.
```

---

## Stage 6: Deploy and submit (after the session)

### 6.1 Prepare for deployment

```text
I want to deploy this app on Vercel from my GitHub repository. Check that npm run build passes,
that nothing needs environment variables or secrets, and that .gitignore excludes .env files,
node_modules and .next. Then list the exact steps: push to GitHub, import the repository on
vercel.com, keep the default Next.js settings, deploy. Do not add any deployment packages.
```

If you cloned the starter instead of forking it, create an empty repository on GitHub first and point your copy at it: `git remote set-url origin https://github.com/<you>/<repo>.git`, then `git push -u origin main`.

### 6.2 Check the live app and submit

After deploying, open your live link on a phone and a laptop. Check that it loads without console errors, that your design and feature work, and that your tasks survive a reload. Then submit **the link to your deployed app** here: https://forms.gle/PUsriiMsXVvCKVL88
