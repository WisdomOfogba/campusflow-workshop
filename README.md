<p>
  <img src="public/assets/logos/campusflow-logo.svg" alt="CampusFlow" height="48">
</p>

# CampusFlow workshop (student starter)

CampusFlow is a calm task and schedule companion for university students. This repository is the **starting point for a hands-on, AI-assisted software development workshop**. In the practical hour you'll build your own personalised version of CampusFlow with Claude Code.

> This repo deliberately does **not** contain the finished app. It contains everything you need to build it well: project context for the AI, vetted Claude Code skills, design research, licensed assets, UI component resources and the workshop prompts.

## Quick start

Requirements: Node.js ≥ 20.9, npm, Git and [Claude Code](https://claude.com/claude-code).

```bash
git clone https://github.com/WisdomOfogba/campusflow-workshop.git
cd campusflow-workshop
npm install
npm run dev        # http://localhost:3000
```

Then open the folder in Claude Code. For the workshop challenge, start with [`docs/PRACTICAL.md`](docs/PRACTICAL.md) and [`prompts/practical/`](prompts/practical/README.md).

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
prompts/               Workshop prompts (canonical): engineering sequence 00–07 + practical/ challenge pack P1–P6
docs/
  PROJECT_BRIEF.md     What we're building and for whom
  DESIGN_GUIDELINES.md Design direction and research (provisional until prompt 02)
  TECH_STACK.md        Versions and the reason for each dependency
  UI_RESOURCES.md      Aceternity components, Heroicons, licences
  SKILLS_INVENTORY.md  Every skill: source, licence, security review
  ASSET_MANIFEST.md    Every production asset: source, licence, verification
  SHARED_RESOURCES.md  What is shared with the reference repository
  PRACTICAL.md         The 60-minute Customisation Challenge (student and facilitator guide)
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

1. **Teaching (60 min).** Vibe coding, AI coding tools, prompt and context engineering, project instructions and skills, the AI-assisted workflow, reviewing generated code, debugging and AI failures, and testing and verification. The instructor uses the engineering prompts (`prompts/01`–`07`) and the reference app as worked examples.
2. **CampusFlow Customisation Challenge (60 min).** You lead:
   - **P1:** inspect this starter.
   - **P2:** choose your own visual direction and approve it (`docs/MY_DESIGN.md`).
   - **P3:** personalise one screen.
   - **P4:** add a feature *you* choose.
   - **P5–P6:** review, debug and verify it (`docs/MY_CHALLENGE.md`).

   Follow `docs/PRACTICAL.md` and the short prompts in `prompts/practical/`.

You are **not** expected to reproduce the instructor's reference app. Your CampusFlow should look like yours. What doesn't change are the engineering rules: the stack, accessibility (WCAG 2.2 AA), Heroicons, no backend or auth, licensed assets only, no unexplained dependencies, and passing `npm run check` and `npm run build`.

**Two prompt workflows** (details in `prompts/README.md`):

| | Engineering sequence `prompts/01–07` | Practical pack `prompts/practical/P1–P6` |
| --- | --- | --- |
| Use | Worked examples and self-study | The live 60-minute challenge |
| Design | Fixed default ("ink and highlighter") | Your own approved direction |
| Size | Long, 9-section prompts | Short prompts, 5–15 min each |

The instructor's `campusflow-reference` repository contains the complete app built with the engineering sequence. Use it to compare afterwards, not as a template to copy.

## Rules of the road

- No backend, no authentication, no shadcn/ui, Heroicons only. See `AI_CONTEXT.md`.
- Inspiration references are for study. Never ship them.
- Don't commit secrets.

## Licences and credits

- Aceternity UI components: Aceternity licence (use in end products, no redistribution as a library). See `docs/UI_RESOURCES.md`.
- Heroicons: MIT, Tailwind Labs. Figtree and Bricolage Grotesque: SIL OFL 1.1.
- Third-party skills keep their own licences (Apache-2.0 or MIT). See `docs/SKILLS_INVENTORY.md`.
- The CampusFlow logo and illustrations are original works created for this project.
