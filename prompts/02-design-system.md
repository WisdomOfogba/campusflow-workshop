# Prompt 02: Design system

| Field | Value |
| --- | --- |
| Status | **Ready**, written 2026-12-18 |
| Runs in | `campusflow-workshop` (students) and `campusflow-reference` (instructor). This file is canonical. |
| Depends on | Prompt 01 (`docs/DESIGN_RESEARCH.md` must exist) |
| Skills | `campusflow-design`, `frontend-design`, `emil-design-eng`, `accessibility` |
| Output | `src/app/globals.css` (final tokens), `docs/DESIGN_GUIDELINES.md` (final design system) |

---

## Role

Act as a design-systems engineer. Turn the research decisions into a small, complete, accessible token system that the UI prompts can use without inventing values.

## Objective

Finalise CampusFlow's design system (colour tokens for light and dark, typography scale, spacing, radii, surfaces and elevation, component and interaction states, accessibility rules and responsive rules), implement it as CSS tokens, and document it.

## Context: read first

1. `AI_CONTEXT.md`, `AGENTS.md`
2. `docs/DESIGN_RESEARCH.md`: especially §4 (task row), §9 (typography/colour/surface observations) and §11 (rejected patterns)
3. `docs/DESIGN_GUIDELINES.md`: the provisional direction and tokens you are finalising
4. `src/app/globals.css` and `src/app/layout.tsx`: current tokens and font variables
5. Skills: `campusflow-design` (rules), `.claude/skills/campusflow-design/references/icons.md`, `frontend-design`
6. Tailwind CSS v4 `@theme` docs (tokens become utilities, for example `--color-surface` → `bg-surface`)

## Constraints

- Keep the identity: ink `#172340`, highlighter `#F7C548`, Figtree (UI) and Bricolage Grotesque (display), Heroicons.
- **Every text/background pair must reach WCAG 2.2 AA:** 4.5:1 for body text, 3:1 for large text, UI boundaries and focus indicators. **Prove it with a calculation, not by eye.**
- The highlighter yellow (about 1.6:1 on white) **must not** be used for text on light surfaces. Define its allowed uses explicitly.
- Define tokens for light and dark themes via `prefers-color-scheme`. Every token needs a value in both.
- Course colours are categorical: use them as dots, borders and tints only. Text on a tint uses `foreground`.
- No new dependencies. No changes to components or pages beyond what tokens require. Don't build UI.
- Don't hard-code hex values outside `globals.css`.

## Implementation instructions

1. **Inventory needs.** From `DESIGN_RESEARCH.md`, list every visual role the UI needs: canvas, surfaces, borders, text levels, primary action, focus, selection, done, overdue, due-soon, course colours, overlays.
2. **Colour tokens.** In `globals.css` define light and dark values for:
   - `background`, `surface`, `surface-muted`, `surface-raised`
   - `border`, `border-strong`
   - `foreground`, `muted-foreground`
   - `ink`, `ink-foreground` (text on ink), `primary`, `primary-hover`, `primary-foreground`
   - `highlight`, `highlight-soft` (tint), `on-highlight`
   - `focus`
   - `danger`, `danger-soft`, `warning`, `warning-soft`, `success`, `success-soft`
   - `overlay`
   - course palette `course-1` … `course-8`
   - Expose them in `@theme inline` as `--color-*`.
3. **Verify contrast.** Write a short script (Node or Python, run from a scratch location, not committed) that computes WCAG contrast for every text/background and UI-boundary pair in both themes. Adjust values until all pass. Paste the resulting table into the guidelines.
4. **Typography scale.** Define `--text-*` sizes and line heights (for example 12/16, 14/20, 16/24, 18/28, 20/28, 24/32, 30/36, 36/40) and which roles use display vs UI fonts and which weights. Specify `tabular-nums` for times, dates and counts.
5. **Spacing, radii, elevation.** Document the 4 px spacing rhythm and named layout measurements (sidebar 240/64, rail, detail panel width, bottom bar height, page gutters). Define radii (`--radius-sm/md/lg/xl/full`) and shadows (`--shadow-overlay`, `--shadow-raised`), with the rule "borders separate layers; shadows only for overlays".
6. **States.** Document default/hover/active/focus-visible/disabled/selected/completed/overdue states for buttons, nav items, task rows, inputs, checkboxes and chips. Include motion durations and easing, plus the reduced-motion behaviour.
7. **Responsive rules.** Breakpoints (375 / 768 / 1024 / 1280 / 1440), which navigation appears at each, and how task detail and schedule adapt (from research §5–8).
8. **Update `docs/DESIGN_GUIDELINES.md`:** mark it final, replace provisional sections, and include the token tables, the contrast table, the type scale, states and responsive rules. Keep the research rationale short and link to `DESIGN_RESEARCH.md`.
9. **Shared-file note.** In the reference repository, record that `globals.css` and `DESIGN_GUIDELINES.md` now hold the Prompt 02 *outcome*. In `docs/SHARED_RESOURCES.md`, list them as exercise outputs that are **not** synced into the student starter.

## Acceptance criteria

- [ ] `globals.css` defines every token in step 2 for light and dark, exposed via `@theme inline`.
- [ ] A contrast table in `DESIGN_GUIDELINES.md` shows every text pair ≥ 4.5:1 and every UI boundary/focus pair ≥ 3:1, in both themes.
- [ ] The highlighter yellow is documented as non-text on light surfaces, with listed allowed uses.
- [ ] Type scale, spacing, radii, elevation, states, motion and responsive rules are documented.
- [ ] No component or page code changed apart from token references; no new dependencies.
- [ ] `npm run check` and `npm run build` pass.

## Verification

```bash
git diff --stat                  # only globals.css, DESIGN_GUIDELINES.md (+ SHARED_RESOURCES note)
node /path/to/scratch/contrast.mjs   # prints the table; all rows PASS
npm run check && npm run build
```

Open the starter page in light and dark (DevTools → Rendering → `prefers-color-scheme`) and confirm the text is readable.

## Expected deliverables

| File | Content |
| --- | --- |
| `src/app/globals.css` | Final token set (light + dark), `@theme inline` mapping, base styles, reduced-motion rule |
| `docs/DESIGN_GUIDELINES.md` | Final design system with contrast proof |

## Scope boundaries

- **In scope:** tokens, scales, states, rules, documentation.
- **Out of scope:** routes, layouts and components (Prompts 03–04); adding fonts or icon sets; changing the logo.

Stop when done and report the contrast table summary. Don't start Prompt 03.
