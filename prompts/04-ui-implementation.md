# Prompt 04: UI implementation

| Field | Value |
| --- | --- |
| Status | **Ready**, written 2026-12-18 |
| Runs in | `campusflow-workshop` (students) and `campusflow-reference` (instructor). This file is canonical. |
| Depends on | Prompt 03 (routes, types, mock data, utilities) |
| Skills | `campusflow-design`, `frontend-design`, `emil-design-eng`, `vercel-composition-patterns`, `campusflow-ui-review`, `webapp-testing` |
| Output | The complete static CampusFlow interface on mock data |

---

## Role

Act as a senior design engineer building a polished, accessible, responsive interface from an approved design system. You care about hierarchy, rhythm and states, not about filling the screen with cards.

## Objective

Build the complete **static** CampusFlow UI on the mock data from Prompt 03:
- the application shell, with sidebar navigation on desktop and bottom navigation on mobile
- the Today dashboard, with overdue, due today, this week, next class and completed groups
- the task list page
- the weekly schedule
- the courses page
- the task detail (side panel on desktop, sheet on mobile)
- empty states and loading states

Interaction may use local component state only (open/close, selection). **No persistence and no CRUD yet.**

## Context: read first

1. `AI_CONTEXT.md`, `AGENTS.md`, `docs/DESIGN_RESEARCH.md` (§3–8 and §12 are the spec), `docs/DESIGN_GUIDELINES.md` (tokens, states, responsive rules)
2. `docs/UI_RESOURCES.md` (approved Aceternity components and their required adaptations) and `src/components/ui/*`
3. `.claude/skills/campusflow-design/SKILL.md`, `references/icons.md`, `references/aceternity-adoption.md`
4. `src/lib/*`, `src/types/index.ts` from Prompt 03
5. `node_modules/next/dist/docs/app/guides/preserving-ui-state.md` (routes stay mounted)

## Constraints

- Use only design tokens (`bg-surface`, `text-muted-foreground`, …): no raw hex or neutral palette classes.
- Heroicons only, at the sizes in `icons.md`. No emoji.
- **Banned patterns** (from research §11):
  - stat-tile rows
  - avatar stacks
  - shadow-only layer separation
  - uppercase micro-labels
  - coloured text on tints
  - hover-only information
  - icon-only bottom navigation
- Follow the research decisions:
  - task **rows** in grouped lists, not floating cards
  - a non-modal side panel at ≥ 1024 px and a sheet below that
  - week grid at ≥ 768 px and day agenda below
  - a sidebar that collapses to a rail through an explicit toggle
- Motion only for state changes (panel open, active nav pill, check). Respect `prefers-reduced-motion`.
- Avoid hydration mismatches and `cacheComponents` prerender errors: no `new Date()` or `Math.random()` during render of prerendered client components.
- No new dependencies unless justified in `docs/TECH_STACK.md`. Adapt Aceternity source manually; never run the shadcn CLI.
- Realistic student content only (course codes, labs, essays), no lorem ipsum.

## Implementation instructions

1. **Shell** (`src/components/app-shell/`):
   - Sidebar (≥ 1024 px): logo, "Add task" button, nav (Today, Tasks, Schedule, Courses) with active pill and solid icon, overdue count badge on Tasks, Settings at the bottom, collapse toggle to a 64 px rail with tooltips on hover *and* focus. The collapsed state is component state for now.
   - Tablet (768–1023 px): rail only.
   - Mobile (< 768 px): docked bottom bar with four labelled items, an active pill (single layout animation), safe-area padding, and a floating "Add task" button.
2. **Task row** (`src/components/tasks/task-row.tsx`), following research §4: completion checkbox (44 px hit area), title, meta line (course dot and code, subtask progress, high priority), right-aligned due label (tabular numbers; overdue shown with text and icon), overflow button. The selected state is visible. Use a real `<button>` for the row action and a labelled checkbox.
3. **Task groups**: one bordered surface per group with a heading and count, and dividers between rows. Completed is collapsible.
4. **Today dashboard** (`/`): date header (display font) with a one-sentence status, then Overdue, Due today, Next class, This week and Completed today. A right rail at ≥ 1280 px holds Next class and a mini week.
5. **Tasks page** (`/tasks`): grouped list (Overdue, Today, This week, Later, Completed) and a filter bar *UI* (course, status, priority, sort) that is visual only for now.
6. **Schedule** (`/schedule`): week grid (Mon–Fri, 08:00–18:00, course-coloured blocks with a left border and tint, deadline markers, current-time line, previous/this/next week controls, "Show weekend" toggle) at ≥ 768 px. Below that, a day strip plus agenda list.
7. **Courses** (`/courses`): one section per course (colour, code, title, room, next session, open task count, task rows).
8. **Task detail**:
   - Panel at ≥ 1024 px, non-modal, about 420 px, close button, Escape closes, focus returns to the row.
   - Sheet below that, modal using the adapted `animated-modal`.
   - Content order from research §5 (read-only display is acceptable now).
   - Reset the open state when the route is hidden (see `preserving-ui-state.md`).
9. **Empty states**: no tasks today ("Nothing due today. Plan ahead from Tasks"), no tasks at all, no classes on a day. Use `public/assets/images/illustration-empty-tasks.svg` once, on the main empty state.
10. **Loading state**: a skeleton for the task list while client data initialises, with no layout shift.
11. **Settings** (`/settings`): static sections (appearance follows system; data section placeholder for Prompt 05).

## Acceptance criteria

- [ ] Every screen matches the research decisions at **375, 768, 1280 and 1440 px**, in **light and dark**.
- [ ] No horizontal scroll at 375 px; touch targets ≥ 44 px on mobile.
- [ ] Keyboard: all controls reachable, visible focus, Escape closes the panel and sheet, focus returns.
- [ ] Every icon-only button has an `aria-label`; landmarks and heading order are correct.
- [ ] No banned pattern appears; only tokens are used.
- [ ] No console errors or hydration warnings.
- [ ] `npm run check` and `npm run build` pass; `campusflow-ui-review` reports no blocking issues.

## Verification

```bash
npm run check && npm run build
npm run dev
```

Use the `webapp-testing` skill or Playwright to screenshot `/`, `/tasks`, `/schedule` and `/courses` at 375/768/1280/1440 in light and dark, and with `reducedMotion: 'reduce'`. Tab through the dashboard, then open and close the task detail with the keyboard. Check the browser console.

## Expected deliverables

- `src/components/app-shell/*`
- `src/components/tasks/*`
- `src/components/schedule/*`
- `src/components/courses/*`
- `src/components/dashboard/*`
- the updated pages
- screenshots kept outside the repository, or attached to your report

## Scope boundaries

- **In scope:** static UI, local open/close and selection state, responsive behaviour, accessibility, motion for state changes.
- **Out of scope:** creating, editing, completing or deleting tasks; working filters; localStorage (Prompt 05).

Stop when done. Don't start Prompt 05.
