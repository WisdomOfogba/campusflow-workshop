# Workshop prompts

**This folder is the single source of truth for every prompt used in the CampusFlow workshop.** Slides, the practical page and the `campusflow-reference` repository all point here. Don't keep edited copies elsewhere.

Canonical location: `campusflow-workshop/prompts/` (https://github.com/WisdomOfogba/campusflow-workshop/tree/main/prompts)

It holds **two workflows** with different jobs:

| | A. Engineering sequence (`00`–`07`) | B. Practical challenge pack (`practical/P1`–`P6`) |
| --- | --- | --- |
| Purpose | A complete, worked example of structured AI-assisted engineering, from design research through quality review | The 60-minute student-led **CampusFlow Customisation Challenge** |
| Used when | Teaching hour (as examples) and self-study | Practical hour, live |
| Design | Fixed: research, then the "ink and highlighter" design system | Each student chooses and approves their own direction |
| Scope | The full application | One personalised screen + one student-chosen feature |
| Prompt size | Long: 9 sections, sessions of 30–90 min each | Short: goal, steps, "done when", AI checks; 5–15 min each |
| Outcome compared with | The instructor reference (`campusflow-reference`) | The student's own brief (`docs/MY_DESIGN.md`) |

Students are **not** required to reproduce the reference application.

## A. Engineering sequence (worked examples)

| # | File | Objective | Depends on | Status | Main skills |
| --- | --- | --- | --- | --- | --- |
| 00 | [00-infrastructure.md](00-infrastructure.md) | Set up the stack, skills, research, assets and docs | — | Run (2026-12-18) | All (discovery) |
| 01 | [01-design-research.md](01-design-research.md) | Turn references into evidence-based design decisions (`docs/DESIGN_RESEARCH.md`) | 00 | Ready; executed in reference | `ui-research`, `campusflow-asset-research`, `frontend-design` |
| 02 | [02-design-system.md](02-design-system.md) | Final tokens (light/dark), type, spacing, radii, states, contrast proof | 01 | Ready; executed in reference | `campusflow-design`, `frontend-design`, `accessibility` |
| 03 | [03-project-setup.md](03-project-setup.md) | Routes, layout, types, mock data, utilities | 02 | Ready; executed in reference | `campusflow-code-quality`, `vercel-react-best-practices` |
| 04 | [04-ui-implementation.md](04-ui-implementation.md) | Complete static, responsive, accessible UI | 03 | Ready; executed in reference | `campusflow-design`, `emil-design-eng`, `vercel-composition-patterns`, `campusflow-ui-review` |
| 05 | [05-functionality.md](05-functionality.md) | CRUD, filters, sort, localStorage, edge cases | 04 | Ready; executed in reference | `vercel-react-best-practices`, `campusflow-code-quality` |
| 06 | [06-debugging.md](06-debugging.md) | One real (or labelled controlled) defect, debugged systematically (`docs/DEBUGGING_DEMO.md`) | 05 | Ready; executed in reference | `systematic-debugging`, `verification-before-completion` |
| 07 | [07-quality-review.md](07-quality-review.md) | Accessibility, UX and code review with fixes (`docs/QUALITY_REVIEW.md`) | 05, 06 | Ready; executed in reference | `campusflow-ui-review`, `accessibility`, `web-design-guidelines`, `campusflow-code-quality` |

Results of running 01–07 in the instructor's repository are in `campusflow-reference/prompts/README.md` (build log).

### Format of the engineering prompts

Every engineering prompt is independently reusable: someone can paste it into a fresh Claude Code session in this repository and get the intended result. Each one contains:

1. **Header table**: status, which repository it runs in, dependencies, skills.
2. **Objective**: one or two sentences describing the outcome.
3. **Context**: the files to read first.
4. **Constraints**: what must not happen, and scope boundaries.
5. **Implementation instructions**: ordered, verifiable steps.
6. **Acceptance criteria**: a checklist that can be ticked objectively.
7. **Verification**: the exact commands and browser checks.
8. **Expected deliverables**: the files the prompt produces.
9. **Scope boundaries**: what is explicitly in and out of scope.

> If a student runs Prompts 02–07 for self-study, they implement the fixed reference design system. During the challenge, the practical pack and the student's own `docs/MY_DESIGN.md` take precedence over the fixed direction.

## B. Practical challenge pack

See [practical/README.md](practical/README.md) for the full table of rules ("may change / must keep").

| # | File | Time | Output |
| --- | --- | --- | --- |
| P1 | [practical/p1-inspect-project.md](practical/p1-inspect-project.md) | 8 min | The student's own understanding of the starter (no file changes) |
| P2 | [practical/p2-design-personalisation.md](practical/p2-design-personalisation.md) | 10 min | `docs/MY_DESIGN.md`: personal design brief, contrast table, approval line |
| P3 | [practical/p3-implement-design.md](practical/p3-implement-design.md) | 15 min | Personal tokens, fonts and one "Today" screen with the student's own sample data |
| P4 | [practical/p4-student-feature.md](practical/p4-student-feature.md) | 15 min | One student-chosen feature (plan approved first) |
| P5 | [practical/p5-code-review.md](practical/p5-code-review.md) | 6 min | A self-review of the diff; blocking findings fixed |
| P6 | [practical/p6-debug-and-verify.md](practical/p6-debug-and-verify.md) | 6 min | `docs/MY_CHALLENGE.md` with real verification evidence |

The practical prompts are deliberately short. They show the same principles as the engineering sequence (context, constraints, approval gates, verification) at a size that fits one hour.

## Maintenance rules

- Add new engineering prompts with the next number, and new practical prompts as `P7`, `P8`…; update this index in the same commit.
- Don't rewrite an engineering prompt that has already been run. Add a revision note or a new numbered prompt instead, so slides and the reference build log stay reproducible.
- Practical prompts may be tuned between sessions. Note the change in `practical/README.md`.
- Keep `campusflow-reference/prompts/README.md` pointing here (no copies).
