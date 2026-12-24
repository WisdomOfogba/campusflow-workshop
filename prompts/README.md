# Workshop prompts

**This folder is the single source of truth for every prompt used in the CampusFlow workshop.** The slides, the practical guide and the `campusflow-reference` repository all point here.

Canonical location: `campusflow-workshop/prompts/` (https://github.com/WisdomOfogba/campusflow-workshop/tree/main/prompts)

## Start here: `BUILD_PROMPTS.md`

[BUILD_PROMPTS.md](BUILD_PROMPTS.md) builds CampusFlow from this starter in about 35 small, numbered steps. Each step does one thing, so it is easy to check and easy to debug.

- **Complete, editable prompts.** Every prompt is real text with the reference app's values written in, such as colours, fonts and layout sizes. It works as written. **Change any value** to make the app your own.
- **One rhythm for every step:** run it, read the diff, check the browser, run `npm run check`, then commit or undo.
- **It produces an app like the instructor's reference:** https://github.com/WisdomOfogba/campusflow-reference. You may aim for that look or something completely different.

| Stage | Sections | Workshop time |
| --- | --- | --- |
| 1. Understand the starter | 1.1–1.2 | 1:00–1:05 |
| 2. Personalise the design | 2.1–2.5 | 1:05–1:15 |
| 3. Build the Today screen | 3.1–3.12 | 1:15–1:35 |
| 4. Add a feature you choose | 4.1–4.10 | 1:35–1:50 |
| 5. Review, debug, verify | 5.1–5.3 | 1:50–2:00 |
| 6. Deploy and submit | 6.1–6.2 | After the session |

Submit the link to your deployed app at https://forms.gle/PUsriiMsXVvCKVL88.

## Advanced: the engineering sequence (`00`–`07`)

Seven long, structured prompts that originally built the reference app, from design research through quality review. Each has nine sections: header, objective, context, constraints, ordered steps, acceptance criteria, verification, deliverables and scope. They're for self-study and for seeing what a full specification looks like.

| # | File | Objective |
| --- | --- | --- |
| 00 | [00-infrastructure.md](00-infrastructure.md) | Set up the stack, skills, research, assets and docs |
| 01 | [01-design-research.md](01-design-research.md) | Evidence-based design decisions from references |
| 02 | [02-design-system.md](02-design-system.md) | Final tokens (light/dark), type, states, contrast proof |
| 03 | [03-project-setup.md](03-project-setup.md) | Routes, layout, types, mock data, utilities |
| 04 | [04-ui-implementation.md](04-ui-implementation.md) | Complete static, responsive, accessible UI |
| 05 | [05-functionality.md](05-functionality.md) | Create, edit, delete, filters, localStorage, edge cases |
| 06 | [06-debugging.md](06-debugging.md) | One real defect, debugged systematically |
| 07 | [07-quality-review.md](07-quality-review.md) | Accessibility, UX and code review with fixes |

Results of running 00–07 are recorded in `campusflow-reference/prompts/README.md` (build log).

## Maintenance rules

- Keep `BUILD_PROMPTS.md` steps small: one visible or checkable change per step.
- When the reference app changes, update the matching build step so the two don't drift.
- Don't rewrite an engineering prompt that has already been run. Add a revision note instead.
- Keep `campusflow-reference/prompts/README.md` pointing here (no copies).
