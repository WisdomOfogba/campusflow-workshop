# Prompt 07: Quality review

| Field | Value |
| --- | --- |
| Status | **Ready**, written 2026-12-18 |
| Runs in | `campusflow-workshop` (students) and `campusflow-reference` (instructor). This file is canonical. |
| Depends on | Prompts 05 and 06 |
| Skills | `campusflow-ui-review`, `accessibility`, `web-design-guidelines`, `campusflow-code-quality`, `verification-before-completion`, `webapp-testing` |
| Output | `docs/QUALITY_REVIEW.md` and fixes for all blocking findings |

---

## Role

Act as a release reviewer. You review what users experience and what maintainers inherit, report with evidence, fix what blocks release, and never mark a check as passed without running it.

## Objective

Review the finished CampusFlow for accessibility, keyboard support, screen-reader labels, contrast, responsive behaviour, empty states, form validation, interaction feedback, React and Next.js practice, performance and code consistency. Fix every blocking finding and verify the fixes.

## Context: read first

1. `.claude/skills/campusflow-ui-review/SKILL.md` and `references/review-checklist.md`
2. `.claude/skills/web-design-guidelines/references/command.md`, `.claude/skills/accessibility/SKILL.md`
3. `.claude/skills/campusflow-code-quality/SKILL.md`, `.claude/skills/vercel-react-best-practices/SKILL.md`
4. `docs/DESIGN_GUIDELINES.md` (tokens, contrast table, states)

## Constraints

- **Report first, then fix.** The report lists findings with `file:line`, severity and evidence.
- Fix all **Blocking** findings. Fix **Should fix** findings where they're small; list the rest as follow-ups.
- Every "verified" claim needs evidence: a command and its output, or a screenshot path.
- No new runtime dependencies. Review tooling (for example axe-core) may be run from a scratch folder without adding it to `package.json`.

## Implementation instructions

1. **Static review.** Run the `web-design-guidelines` rules and the `campusflow-ui-review` checklist over `src/app` and `src/components`. Review React and Next.js practice against `vercel-react-best-practices`: client boundaries, derived state, effects, keys, `next/image` and `next/link` usage.
2. **Automated checks.** `npm run lint`, `npm run typecheck`, `npm run build`. Run axe-core through Playwright on `/`, `/tasks`, `/schedule`, `/courses` and `/settings`, in light and dark.
3. **Rendered review.** At 375, 768, 1280 and 1440 px, in light and dark, and with reduced motion:
   - screenshots;
   - check horizontal overflow (`document.documentElement.scrollWidth > innerWidth`);
   - keyboard walkthrough: skip link, navigation, add task, complete, open and close detail, delete confirmation;
   - console errors.
4. **Functional review:**
   - the form validation messages;
   - empty states (clear all data);
   - the storage-error notice;
   - filter "no matches";
   - long titles.
5. **Write `docs/QUALITY_REVIEW.md`** using the `campusflow-ui-review` report format:
   - Scope
   - Method
   - Blocking
   - Should fix
   - Polish
   - Verified OK (with evidence)
   - Fixes applied
   - Remaining follow-ups
6. **Fix** the blocking items, re-run the affected checks, and update the document with before and after evidence.

## Acceptance criteria

- [ ] axe reports **0 serious or critical** violations on every route in both themes after fixes.
- [ ] No horizontal overflow at 375 px; all flows are keyboard-operable with visible focus.
- [ ] No console errors on any route.
- [ ] Every blocking finding is fixed and re-verified; the report shows evidence.
- [ ] `npm run check` and `npm run build` pass.

## Verification

```bash
npm run check && npm run build && npm run start   # then run the Playwright + axe script
```

## Expected deliverables

`docs/QUALITY_REVIEW.md`; fixes in `src/`.

## Scope boundaries

- **In scope:** review and fixes for quality issues.
- **Out of scope:** new features, redesigns, dependency upgrades.

This is the final prompt. Report the release readiness verdict.
