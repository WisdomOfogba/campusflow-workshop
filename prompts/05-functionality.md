# Prompt 05: Functionality

| Field | Value |
| --- | --- |
| Status | **Ready**, written 2026-12-18 |
| Runs in | `campusflow-workshop` (students) and `campusflow-reference` (instructor). This file is canonical. |
| Depends on | Prompt 04 (static UI) |
| Skills | `vercel-react-best-practices`, `vercel-composition-patterns`, `campusflow-code-quality`, `webapp-testing` |
| Output | Working task management with browser persistence |

---

## Role

Act as a senior React engineer adding state and behaviour to an existing UI without degrading its structure or accessibility.

## Objective

Make CampusFlow work:
- create, edit, complete and uncomplete, and delete tasks (including subtasks)
- filter by course, status and priority, and sort by due date
- full task-detail interactions
- persist everything in `localStorage`
- handle the edge cases listed below

## Context: read first

1. `AI_CONTEXT.md`, `AGENTS.md`, `docs/DESIGN_GUIDELINES.md`, `docs/DESIGN_RESEARCH.md` §4–5
2. `src/types/index.ts`, `src/lib/*` (mock data, dates, task helpers)
3. The UI components from Prompt 04
4. `.claude/skills/vercel-react-best-practices` (especially `client-localstorage-schema`, `rerender-*` and `rendering-hydration-*` rules) and `vercel-composition-patterns`
5. `node_modules/next/dist/docs/messages/next-prerender-current-time-client.md`

## Constraints

- **No backend, database, API routes or auth.** Data lives in the browser.
- **One source of truth.** A single task store (for example an external store read with `useSyncExternalStore`, or one context with a reducer). Derive groups, counts and filtered lists; don't copy them into state. Avoid effects for derived data.
- **Hydration-safe.** The server render and the first client render must match. Show the Prompt 04 skeleton until stored data is read.
- `localStorage` access must be guarded (`try/catch`), versioned (a `version` field in the stored JSON) and validated on read. Corrupt or unavailable storage must not crash the app.
- IDs and timestamps are created in event handlers, not during render.
- Accessible forms: labels, `aria-invalid`, error text linked with `aria-describedby`, focus on the first invalid field.
- No new dependencies.

## Implementation instructions

1. **Store** (`src/lib/task-store.ts` plus a hook in `src/hooks/use-tasks.ts`):
   - State: tasks, plus `now` captured when the store initialises on the client.
   - Actions: `addTask`, `updateTask`, `toggleTask`, `deleteTask`, `addSubtask`, `toggleSubtask`, `deleteSubtask`, `resetToSampleData`, `clearAll`.
   - Persist on each change to the key `campusflow:v1`.
   - On first visit (no key), seed with `createSeedTasks(now)` and mark it as sample data.
2. **Storage errors.** If reading fails (bad JSON, wrong version, private mode), fall back to sample data in memory and show a non-blocking notice: "Couldn't load saved tasks. Changes won't be saved on this device." If writing fails (quota), show the same notice.
3. **Task form** (create and edit, one component):
   - Fields: title (required, trimmed, 1–120 characters), course (optional), due date and time (required), priority, notes (optional, ≤ 1000 characters).
   - Validate on submit, then on change once a field has an error.
   - Open it from the sidebar, bottom-bar and empty-state "Add task" buttons; open edit from the detail panel.
4. **Complete and uncomplete** from the row checkbox and from the detail panel. Announce the change with a polite live region ("Task completed", "Task reopened"), and move completed tasks to the Completed group.
5. **Delete** from the row overflow menu and from the detail panel, with a confirmation dialog. Afterwards, return focus to a sensible element (the next row, or the list heading).
6. **Subtasks** in the detail panel: add (Enter submits), toggle, delete. The progress text updates.
7. **Filters and sort** on `/tasks`: course, status (all/open/done), priority, sort (due soonest, due latest, priority). Keep them in component state (or the URL if you add Suspense correctly). Show the result count and a "Clear filters" button, plus an empty state for "no matches".
8. **Settings data section:** "Reset to sample data" and "Delete all tasks", both with confirmation.
9. **Edge cases to verify:**
   - Long titles wrap or truncate without breaking layout.
   - A task without a course or notes renders cleanly.
   - Reload keeps all changes.
   - A first-time user sees sample data with a note that it can be cleared.
   - An empty store shows empty states.
   - Invalid input shows errors and never saves.
10. Keep dates relative: due labels are recomputed from `now`, and `now` refreshes when the tab becomes visible again (visibilitychange), not on a timer.

## Acceptance criteria

- [ ] Every CRUD action works from the UI and survives a reload.
- [ ] Filters combine correctly, sort works, and "no matches" and "clear filters" work.
- [ ] Invalid form input is blocked with accessible error messages.
- [ ] Corrupted `localStorage` (`localStorage.setItem('campusflow:v1','{bad')`) doesn't crash the app and shows the notice.
- [ ] There's one task store; derived values aren't duplicated in state; no `useEffect` computes derived data.
- [ ] No hydration warnings; `npm run check` and `npm run build` pass.

## Verification

```bash
npm run check && npm run build && npm run start
```

Then use Playwright (`webapp-testing`) or a manual browser session:
1. Add a task, reload, and confirm it's still there.
2. Complete it, reload, and confirm it's in the Completed group.
3. Edit the title to 200 characters and confirm the error appears.
4. Filter by course and priority, then clear.
5. Delete with confirmation.
6. Set corrupt storage, reload, and confirm the notice appears without a crash.
7. Check the console for errors.

## Expected deliverables

- `src/lib/task-store.ts` and `src/hooks/use-tasks.ts`
- the form, confirm-dialog and filter components
- updated pages and components

## Scope boundaries

- **In scope:** client state, persistence, forms, filters, edge cases.
- **Out of scope:** accounts, sync between devices, notifications, recurring tasks, drag and drop, editing the class timetable (it stays mock data).

Stop when done. Don't start Prompt 06.
