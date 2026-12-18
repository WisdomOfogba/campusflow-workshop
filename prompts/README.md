# Workshop prompts

**This folder is the single source of truth for every prompt used in the CampusFlow workshop.** Slides, the practical page and the `campusflow-reference` repository all point here. Don't keep edited copies elsewhere.

Canonical location: `campusflow-workshop/prompts/` (https://github.com/WisdomOfogba/campusflow-workshop/tree/main/prompts)

## Index

| # | File | Title | Status | Main skills |
| --- | --- | --- | --- | --- |
| 00 | [00-infrastructure.md](00-infrastructure.md) | Infrastructure setup | Run (2026-12-18) | All skills (discovery) |
| 01 | [01-design-research.md](01-design-research.md) | Design research | Placeholder | `ui-research`, `campusflow-asset-research` |
| 02 | [02-design-system.md](02-design-system.md) | Design system | Placeholder | `campusflow-design`, `frontend-design` |
| 03 | [03-project-setup.md](03-project-setup.md) | Project setup | Placeholder | `campusflow-code-quality` |
| 04 | [04-ui-implementation.md](04-ui-implementation.md) | UI implementation | Placeholder | `campusflow-design`, `emil-design-eng` |
| 05 | [05-functionality.md](05-functionality.md) | Functionality | Placeholder | `vercel-react-best-practices` |
| 06 | [06-debugging.md](06-debugging.md) | Debugging | Placeholder | `systematic-debugging` |
| 07 | [07-quality-review.md](07-quality-review.md) | Quality review | Placeholder | `campusflow-ui-review`, `accessibility` |

## Prompt format

Every prompt must be independently reusable: someone can paste it into a fresh Claude Code session in this repository and get the intended result. Each prompt contains:

1. **Header table**: status, which repository it runs in, dependencies, skills.
2. **Objective**: one or two sentences describing the outcome.
3. **Context**: the files to read first.
4. **Constraints**: what must not happen, and scope boundaries.
5. **Implementation instructions**: ordered, verifiable steps.
6. **Acceptance criteria**: a checklist that can be ticked objectively.
7. **Verification**: the exact commands and browser checks.

## Maintenance rules

- When a placeholder becomes a real prompt, change its status here and in its header, and add the date.
- Add new prompts with the next number, and update this index in the same commit.
- Don't rewrite a prompt that has already been run. Add a revision note or a new numbered prompt instead, so slides stay reproducible.
