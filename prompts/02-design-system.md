# Prompt 02: Design system

| Field | Value |
| --- | --- |
| Status | **Placeholder.** The full prompt is written when this exercise is prepared. Do not run it yet. |
| Runs in | `campusflow-workshop` (students); repeated in `campusflow-reference` (instructor) |
| Depends on | Prompt 01 |
| Skills | `campusflow-design`, `frontend-design`, `emil-design-eng`, `accessibility` |

## Objective

Finalise CampusFlow's design tokens, type scale, spacing, radii, status and course colours, and component states.

## Context

Read first: `docs/DESIGN_GUIDELINES.md` (provisional values), `src/app/globals.css`, outputs of prompt 01, and `AI_CONTEXT.md`.

## Constraints

- Tokens are extended in `globals.css` (light and dark), not hard-coded.
- All text pairs meet WCAG AA contrast, verified with a calculation.
- Design guidelines updated in both repositories.
- Stay within this prompt's scope. Don't build features that belong to later prompts.
- Follow every restriction in `AI_CONTEXT.md`.

## Implementation instructions

_To be written. Steps go here, in order, each small enough to verify._

## Acceptance criteria (draft)

- [ ] `globals.css` contains the complete token set; `npm run build` passes.
- [ ] `docs/DESIGN_GUIDELINES.md` marks the design system as final and documents every token.
- [ ] Contrast table included and verified.

## Verification

_To be written: exact commands and browser checks that prove the acceptance criteria._
