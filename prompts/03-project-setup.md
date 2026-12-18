# Prompt 03: Project setup

| Field | Value |
| --- | --- |
| Status | **Ready**, written 2026-12-18 |
| Runs in | `campusflow-workshop` (students) and `campusflow-reference` (instructor). This file is canonical. |
| Depends on | Prompt 02 (final tokens) |
| Skills | `campusflow-code-quality`, `vercel-react-best-practices`, `vercel-composition-patterns` |
| Output | Routes, root layout shell slot, types, mock data, utilities |

---

## Role

Act as a senior Next.js engineer setting up a clean App Router architecture that the UI and functionality prompts can build on.

## Objective

Create CampusFlow's route structure, shared layout, navigation configuration, domain types, realistic mock data and reusable utilities. The application must compile and every route must render a simple placeholder. **No dashboard UI yet.**

## Context: read first

1. `AI_CONTEXT.md`, `AGENTS.md`
2. **The installed Next.js docs** in `node_modules/next/dist/docs/`:
   - `app/getting-started/layouts-and-pages.md`
   - `app/getting-started/server-and-client-components.md`
   - `app/getting-started/linking-and-navigating.md`
   - `app/api-reference/config/next-config-js/cacheComponents.md`
   - `app/guides/preserving-ui-state.md`
   - `messages/next-prerender-current-time-client.md`
3. `docs/DESIGN_RESEARCH.md` §3 (information architecture) and §12 (routes)
4. `docs/PROJECT_BRIEF.md` (requirements and out-of-scope)
5. `.claude/skills/campusflow-code-quality/references/conventions.md`

## Constraints

- Next.js 16.5 App Router with `cacheComponents: true` (already configured). This means:
  - routes stay mounted as hidden `<Activity>` after navigation;
  - client components must not call `new Date()`, `Date.now()` or `Math.random()` during render on prerendered routes. Capture "now" in an effect, event or store instead.
- **No dynamic route segments** (`[id]`): keep every route statically prerenderable.
- No backend, API routes, database or auth. No new dependencies.
- Types in `src/types/`; pure helpers in `src/lib/`; no React in `src/lib/`.
- Server Components by default; `"use client"` only where needed.

## Implementation instructions

1. **Routes.** Create these pages with a heading and one-sentence placeholder each:

   | Route | Purpose |
   | --- | --- |
   | `/` | Today dashboard |
   | `/tasks` | All tasks (list, filters) |
   | `/schedule` | Weekly schedule |
   | `/courses` | Courses and their tasks |
   | `/settings` | Preferences and data reset |

   Add `src/app/not-found.tsx`. Give each page its own `metadata.title` (use a title template in the root layout: `%s · CampusFlow`).
2. **Navigation config.** `src/lib/navigation.ts` exports the four primary destinations plus settings: `href`, `label`, outline and solid Heroicon components. This is the single source for sidebar and bottom bar.
3. **Types** (`src/types/index.ts`):
   - `Course`: id, code, title, colour index 1–8, instructor?, room?
   - `ClassSession`: id, courseId, weekday 1–7 (ISO, Mon=1), start/end `"HH:MM"`, location, kind (lecture/lab/tutorial)
   - `Priority`: `"low" | "medium" | "high"`
   - `Subtask`: id, title, done
   - `Task`: id, title, courseId?, due (ISO string), priority, notes?, subtasks, completedAt (ISO or null), createdAt
   - `TaskFilters`: course, status (`all | open | done`), priority, sort
4. **Mock data** (`src/lib/mock-data.ts`):
   - 5 realistic courses (for example CHM 201, MTH 202, CSC 205, ENG 210, PHY 204);
   - a weekly timetable of about 12 sessions on Mon–Fri;
   - about 14 tasks spread from −3 to +14 days relative to a passed-in `now`, with varied priorities, some subtasks, one long title and one task without a course.
   - Export a pure function `createSeedTasks(now: Date)` so dates stay fresh and no `new Date()` runs at module load.
5. **Utilities** (`src/lib/`):
   - `dates.ts`: start of day, add days, ISO weekday, relative due label ("Today · 23:59", "Tomorrow", "Thu · 14:00", "18 Dec"), overdue/today/this-week predicates, week range, time formatting with `Intl.DateTimeFormat` (pass the locale explicitly).
   - `tasks.ts`: pure grouping (overdue, today, this week, later, completed), filtering, sorting by due date, progress text ("2 of 5").
   - `courses.ts`: lookup by id and the course colour CSS variable.
   - Keep the existing `utils.ts` (`cn`).
6. **Layout.** Keep the root layout (fonts, tokens). Add a skip link to `#main` and a `<main id="main">` landmark wrapper in a shared `AppShell` placeholder component (`src/components/app-shell/app-shell.tsx`) that later prompts will fill. No visual design work yet.
7. Remove the starter placeholder copy from `/`.

## Acceptance criteria

- [ ] All five routes and `not-found` render with unique titles; `next build` lists them as static (○).
- [ ] Types compile under `strict`; no `any`.
- [ ] `createSeedTasks(now)` is pure and produces tasks relative to `now`.
- [ ] Utilities are pure, with no React imports in `src/lib/`.
- [ ] A skip link and `main` landmark exist.
- [ ] No new dependencies; `npm run check` and `npm run build` pass.

## Verification

```bash
npm run check
npm run build        # route table shows /, /tasks, /schedule, /courses, /settings as static
npm run dev          # visit each route; tab once → skip link appears
```

## Expected deliverables

`src/app/{page,tasks/page,schedule/page,courses/page,settings/page,not-found}.tsx`, `src/types/index.ts`, `src/lib/{navigation,mock-data,dates,tasks,courses}.ts`, `src/components/app-shell/app-shell.tsx`.

## Scope boundaries

- **In scope:** architecture, types, data, helpers, placeholders.
- **Out of scope:** styling beyond tokens, navigation UI, dashboard and task components (Prompt 04), state and persistence (Prompt 05).

Stop when done. Don't start Prompt 04.
