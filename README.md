<p>
  <img src="public/assets/logos/campusflow-logo.svg" alt="CampusFlow" height="48">
</p>

# CampusFlow workshop (student starter)

CampusFlow is a calm task and schedule companion for university students. This repository is the **starting point for a hands-on, AI-assisted software development workshop**. You will build CampusFlow with Claude Code, one structured prompt at a time.

> This repo deliberately does **not** contain the finished app. It contains everything you need to build it well: project context for the AI, vetted Claude Code skills, design research, licensed assets, UI component resources and the workshop prompts.

## Quick start

Requirements: Node.js ≥ 20.9, npm, Git and [Claude Code](https://claude.com/claude-code).

```bash
git clone https://github.com/WisdomOfogba/campusflow-workshop.git
cd campusflow-workshop
npm install
npm run dev        # http://localhost:3000
```

Then open the folder in Claude Code and start with [`prompts/README.md`](prompts/README.md).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate Next.js route types and run `tsc` |
| `npm run check` | Lint and typecheck |

## What's inside

```
AI_CONTEXT.md          Project context Claude reads first (loaded via CLAUDE.md)
AGENTS.md              Next.js-maintained agent notes (version-specific docs pointer)
.claude/
  settings.json        Project permissions (allows the quality scripts, denies .env reads and the shadcn CLI)
  skills/              14 skills: 10 vetted third-party + 4 CampusFlow-specific
prompts/               Workshop prompts (single source of truth; canonical location)
docs/
  PROJECT_BRIEF.md     What we're building and for whom
  DESIGN_GUIDELINES.md Design direction and research (provisional until prompt 02)
  TECH_STACK.md        Versions and the reason for each dependency
  UI_RESOURCES.md      Aceternity components, Heroicons, licences
  SKILLS_INVENTORY.md  Every skill: source, licence, security review
  ASSET_MANIFEST.md    Every production asset: source, licence, verification
  SHARED_RESOURCES.md  What is shared with the reference repository
  PRACTICAL.md         Workshop exercise outline
public/
  assets/              Production assets (logos, images; icons come from Heroicons)
  inspirations/        Design references, study only and never shipped (references.md)
src/
  app/                 Starter page, layout, provisional theme tokens
  components/ui/       Adapted Aceternity primitives (bento-grid, animated-modal)
  hooks/ lib/ types/ styles/
```

## How the workshop works

1. Each exercise has a prompt in `prompts/` with objectives, context, constraints, implementation steps and acceptance criteria.
2. You run the prompt in Claude Code. The skills in `.claude/skills/` give Claude project-specific know-how: design rules, review checklists and quality gates.
3. You verify the result (`npm run check`, `npm run build`, browser), commit, and move to the next prompt.

The instructor's `campusflow-reference` repository contains the completed app built from the same prompts.

## Rules of the road

- No backend, no authentication, no shadcn/ui, Heroicons only. See `AI_CONTEXT.md`.
- Inspiration references are for study. Never ship them.
- Don't commit secrets.

## Licences and credits

- Aceternity UI components: Aceternity licence (use in end products, no redistribution as a library). See `docs/UI_RESOURCES.md`.
- Heroicons: MIT, Tailwind Labs. Figtree and Bricolage Grotesque: SIL OFL 1.1.
- Third-party skills keep their own licences (Apache-2.0 or MIT). See `docs/SKILLS_INVENTORY.md`.
- The CampusFlow logo and illustrations are original works created for this project.
