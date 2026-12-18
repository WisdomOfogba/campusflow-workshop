# Prompt 06: Debugging

| Field | Value |
| --- | --- |
| Status | **Ready**, written 2026-12-18 |
| Runs in | `campusflow-workshop` (students) and `campusflow-reference` (instructor). This file is canonical. |
| Depends on | Prompt 05 (working app) |
| Skills | `systematic-debugging`, `verification-before-completion`, `webapp-testing` |
| Output | `docs/DEBUGGING_DEMO.md` and a verified minimal fix |

---

## Role

Act as an engineer who debugs by evidence: reproduce, trace, explain, fix minimally, verify. You never guess-and-patch, and you never accept a fix you can't explain.

## Objective

Find a **real** defect in CampusFlow (or, if none can be found, run a clearly labelled controlled demonstration), take it through the full systematic-debugging process, and document it as a teaching example.

## Context: read first

1. `.claude/skills/systematic-debugging/SKILL.md` (follow its phases exactly)
2. `.claude/skills/verification-before-completion/SKILL.md`
3. `AI_CONTEXT.md`, `src/lib/*`, `src/hooks/*`, and the components involved

## Constraints

- **Don't invent a bug and claim it existed.** If you use a controlled demonstration, label it as such in the document title and in the report, and restore the clean code afterwards (`git diff` must show only the documentation).
- Reproduce before fixing. Record the exact steps, expected result and actual result.
- One root cause, one minimal fix. No refactors bundled with the fix.
- No new dependencies.

## Implementation instructions

1. **Hunt for real defects.** These areas are where real bugs usually hide; check them with the app running:
   - **Dates near midnight and week boundaries:** a task due 00:30 tomorrow, Sunday tasks in the Mon–Fri grid, time-zone formatting.
   - **Storage edge cases:** corrupt JSON, a missing field from an older version.
   - **Focus management:** after deleting the last row, after closing the sheet.
   - **Filters combined with an empty course, and long titles.**
   - **Hydration and `cacheComponents` warnings** in the console.
   - **Activity behaviour:** navigate away with the detail panel open, then return.
2. **Reproduce.** Write the minimal steps. Capture evidence: console output, a screenshot, or a failing assertion in a small script.
3. **Trace the root cause** using `systematic-debugging`: read the code path, form one hypothesis at a time, and test each one. Record the hypotheses you ruled out.
4. **Explain** why the defect happened (the underlying assumption that was wrong).
5. **Fix** with the smallest change that addresses the root cause.
6. **Verify:** re-run the reproduction, check nearby cases, then run `npm run check` and `npm run build`.
7. **If no genuine defect is found:** create a controlled demonstration on a temporary basis (for example, change a date comparison from `<` to `<=` and observe the symptom). Run the same process, then revert, and confirm with `git diff -- src` that `src` is clean.
8. **Write `docs/DEBUGGING_DEMO.md`** with these sections: Summary · Real or controlled · Symptom · Reproduction steps · Expected vs actual · Evidence · Hypotheses tried · Root cause · Fix (diff) · Verification · What an AI assistant got wrong or right · Lessons.

## Acceptance criteria

- [ ] The document states clearly whether the defect was real or a controlled demonstration.
- [ ] Reproduction steps can be followed by someone else.
- [ ] The root cause is explained, not just the fix.
- [ ] The fix is minimal and verified, or the controlled change is fully reverted.
- [ ] `npm run check` and `npm run build` pass after the fix.

## Verification

```bash
git diff --stat              # real bug: one small src change + docs; controlled: docs only
npm run check && npm run build
```

Re-run the reproduction steps and record the result.

## Expected deliverables

`docs/DEBUGGING_DEMO.md`; a minimal fix commit-ready in the working tree (real bug only).

## Scope boundaries

- **In scope:** one defect, end to end.
- **Out of scope:** general refactoring, new features, fixing unrelated issues (list them as follow-ups instead).

Stop when done. Don't start Prompt 07.
