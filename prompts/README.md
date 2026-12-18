# Workshop prompts

**This folder is the single source of truth for every prompt used in the CampusFlow workshop.** Slides, the practical page and the `campusflow-reference` repository all point here. Don't keep edited copies elsewhere.

Canonical location: `campusflow-workshop/prompts/` (https://github.com/WisdomOfogba/campusflow-workshop/tree/main/prompts)

## Index

| # | File | Objective | Depends on | Status | Main skills |
| --- | --- | --- | --- | --- | --- |
| 00 | [00-infrastructure.md](00-infrastructure.md) | Set up the stack, skills, research, assets and docs | — | Run (2026-12-18) | All (discovery) |
| 01 | [01-design-research.md](01-design-research.md) | Turn references into evidence-based design decisions (`docs/DESIGN_RESEARCH.md`) | 00 | Ready; executed in reference | `ui-research`, `campusflow-asset-research`, `frontend-design` |
| 02 | [02-design-system.md](02-design-system.md) | Final tokens (light/dark), type, spacing, radii, states, contrast proof | 01 | Ready | `campusflow-design`, `frontend-design`, `accessibility` |
| 03 | [03-project-setup.md](03-project-setup.md) | Routes, layout, types, mock data, utilities | 02 | Ready | `campusflow-code-quality`, `vercel-react-best-practices` |
| 04 | [04-ui-implementation.md](04-ui-implementation.md) | Complete static, responsive, accessible UI | 03 | Ready | `campusflow-design`, `emil-design-eng`, `vercel-composition-patterns`, `campusflow-ui-review` |
| 05 | [05-functionality.md](05-functionality.md) | CRUD, filters, sort, localStorage, edge cases | 04 | Ready | `vercel-react-best-practices`, `campusflow-code-quality` |
| 06 | [06-debugging.md](06-debugging.md) | One real (or labelled controlled) defect, debugged systematically (`docs/DEBUGGING_DEMO.md`) | 05 | Ready | `systematic-debugging`, `verification-before-completion` |
| 07 | [07-quality-review.md](07-quality-review.md) | Accessibility, UX and code review with fixes (`docs/QUALITY_REVIEW.md`) | 05, 06 | Ready | `campusflow-ui-review`, `accessibility`, `web-design-guidelines`, `campusflow-code-quality` |

Execution of each prompt in the instructor's `campusflow-reference` repository is tracked in that repository's `prompts/README.md` build log.

## Prompt format

Every prompt must be independently reusable: someone can paste it into a fresh Claude Code session in this repository and get the intended result. Each prompt contains:

1. **Header table**: status, which repository it runs in, dependencies, skills.
2. **Objective**: one or two sentences describing the outcome.
3. **Context**: the files to read first.
4. **Constraints**: what must not happen, and scope boundaries.
5. **Implementation instructions**: ordered, verifiable steps.
6. **Acceptance criteria**: a checklist that can be ticked objectively.
7. **Verification**: the exact commands and browser checks.
8. **Expected deliverables**: the files the prompt produces.
9. **Scope boundaries**: what is explicitly in and out of scope.

## Maintenance rules

- When a placeholder becomes a real prompt, change its status here and in its header, and add the date.
- Add new prompts with the next number, and update this index in the same commit.
- Don't rewrite a prompt that has already been run. Add a revision note or a new numbered prompt instead, so slides stay reproducible.
