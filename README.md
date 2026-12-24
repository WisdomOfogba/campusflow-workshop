<p>
  <img src="public/assets/logos/campusflow-logo.svg" alt="CampusFlow" height="48">
</p>

# CampusFlow workshop (student starter)

CampusFlow is a calm task and schedule companion for university students. This repository is the **starting point for a hands-on, AI-assisted software development workshop**. You'll build your own version of CampusFlow with an AI coding tool, step by step, and deploy it.

> This repo deliberately does **not** contain the finished app. It contains everything you need to build it well: project context for the AI, vetted Claude Code skills, design research, licensed assets, UI component resources and the workshop prompts.

## Quick start

Requirements: Node.js ≥ 20.9, npm, Git and [Claude Code](https://claude.com/claude-code).

```bash
git clone https://github.com/WisdomOfogba/campusflow-workshop.git
cd campusflow-workshop
npm install
npm run dev        # http://localhost:3000
```

Then open the folder in your AI coding tool and start with step 1.1 in [`prompts/BUILD_PROMPTS.md`](prompts/BUILD_PROMPTS.md).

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
prompts/               BUILD_PROMPTS.md (step-by-step build, start here) + engineering sequence 00–07 (advanced)
docs/
  PROJECT_BRIEF.md     What we're building and for whom
  DESIGN_GUIDELINES.md Design direction and research (provisional until prompt 02)
  TECH_STACK.md        Versions and the reason for each dependency
  UI_RESOURCES.md      Aceternity components, Heroicons, licences
  SKILLS_INVENTORY.md  Every skill: source, licence, security review
  ASSET_MANIFEST.md    Every production asset: source, licence, verification
  SHARED_RESOURCES.md  What is shared with the reference repository
  PRACTICAL.md         The assignment, the build hour stage by stage, facilitator notes
public/
  assets/              Production assets (logos, images; icons come from Heroicons)
  inspirations/        Design references, study only and never shipped (references.md)
src/
  app/                 Starter page, layout, provisional theme tokens
  components/ui/       Adapted Aceternity primitives (bento-grid, animated-modal)
  hooks/ lib/ types/ styles/
```

## How the workshop works

The session lasts two hours:

1. **Teach and demo (60 min).** Vibe coding, AI tools, prompt engineering, context and project instructions (including skills), the AI-assisted workflow, reviewing generated code, debugging AI failures, and testing and verification.
2. **You build (60 min).** Follow [`prompts/BUILD_PROMPTS.md`](prompts/BUILD_PROMPTS.md): about 35 small steps that build CampusFlow from this starter. Edit each prompt before you run it to make the app your own. After every step, read the diff, check the browser and run `npm run check`, then commit or undo.

You won't finish in the hour. Carry on afterwards, then **deploy your app** (for example on Vercel) and **submit the live link** at https://forms.gle/PUsriiMsXVvCKVL88. Details: [`docs/PRACTICAL.md`](docs/PRACTICAL.md).

To see what the prompts can produce, look at the instructor's reference app: https://github.com/WisdomOfogba/campusflow-reference. You don't have to match it. What doesn't change are the engineering rules: the stack, accessibility (WCAG 2.2 AA), Heroicons, no backend or login, licensed assets only, no unexplained dependencies, and passing `npm run check` and `npm run build`.

## Rules of the road

- No backend, no authentication, no shadcn/ui, Heroicons only. See `AI_CONTEXT.md`.
- Inspiration references are for study. Never ship them.
- Don't commit secrets.

## Licences and credits

- Aceternity UI components: Aceternity licence (use in end products, no redistribution as a library). See `docs/UI_RESOURCES.md`.
- Heroicons: MIT, Tailwind Labs. Figtree and Bricolage Grotesque: SIL OFL 1.1.
- Third-party skills keep their own licences (Apache-2.0 or MIT). See `docs/SKILLS_INVENTORY.md`.
- The CampusFlow logo and illustrations are original works created for this project.
