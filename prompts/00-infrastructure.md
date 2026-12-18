# Prompt 00: CampusFlow workshop infrastructure setup

| Field | Value |
| --- | --- |
| Status | **Run** (2026-12-18). Result: initial commit of both repositories. |
| Phase | Infrastructure and research (no application features) |
| Runs in | `campusflow-workshop` and `campusflow-reference` |
| Skills used | Discovery of all skills in `docs/SKILLS_INVENTORY.md` |
| Outputs | `.claude/`, `docs/`, `prompts/`, `public/assets/`, `public/inspirations/`, Next.js foundation |

> The prompt below is preserved as it was given. The execution report (what was done, what was blocked) is at the end of this file.

---

## Role

Act as a senior frontend architect, design engineer, design researcher and AI coding workflow specialist.

You are preparing the infrastructure for a hands-on AI-assisted software development workshop called CampusFlow.

This repository is the STUDENT STARTER REPOSITORY, not the completed application.

Your responsibility is to establish a professional development environment, discover and install relevant agent skills, research design inspiration, collect assets, configure UI component resources and prepare documentation for subsequent development tasks.

Do not attempt to build the entire application in this task.

---

### 1. Start by inspecting the repository

Before changing anything:

1. Inspect the existing repository and its files.
2. Identify existing configuration, dependencies and assets.
3. Check whether this is an existing Next.js project.
4. Identify missing infrastructure.
5. Report your proposed changes.

Do not overwrite existing working configurations unnecessarily.

Use Next.js App Router, TypeScript and Tailwind CSS as the project foundation. Use compatible stable versions and consult official documentation before selecting versions.

Use npm unless the existing repository already uses another package manager.

### 2. Establish the project structure

Create and organise the following structure:

```
campusflow-workshop/
│
├── README.md
├── AI_CONTEXT.md
├── package.json
│
├── .claude/
│   ├── skills/
│   └── settings.json
│
├── prompts/
│   ├── README.md
│   ├── 00-infrastructure.md
│   ├── 01-design-research.md
│   ├── 02-design-system.md
│   ├── 03-project-setup.md
│   ├── 04-ui-implementation.md
│   ├── 05-functionality.md
│   ├── 06-debugging.md
│   └── 07-quality-review.md
│
├── docs/
│   ├── PROJECT_BRIEF.md
│   ├── DESIGN_GUIDELINES.md
│   ├── TECH_STACK.md
│   ├── ASSET_MANIFEST.md
│   └── PRACTICAL.md
│
├── public/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── logos/
│   │
│   └── inspirations/
│       ├── dashboards/
│       ├── components/
│       ├── typography/
│       ├── mobile/
│       └── references.md
│
└── src/
    ├── app/
    ├── components/
    ├── hooks/
    ├── lib/
    ├── types/
    └── styles/
```

Create only the necessary configuration and documentation files.

Do not implement the actual CampusFlow features yet.

### 3. Agent skill discovery and installation

Research relevant Claude Code skills before creating custom ones.

Prioritise these areas:

- Frontend design and UI craftsmanship.
- React and Next.js development.
- Responsive interface development.
- UI/UX design review.
- Accessibility auditing.
- Frontend debugging.
- Code review and quality assurance.
- Asset and visual research.

Start with:

https://github.com/anthropics/skills

https://skills.sh/

Also inspect reputable skills from established developers and organisations.

For every skill:

1. Inspect its actual SKILL.md.
2. Understand what it does.
3. Verify its source repository.
4. Check its licence and dependencies.
5. Check for suspicious scripts or instructions.
6. Determine whether it is genuinely useful.
7. Install it into the appropriate project-level skills directory.

Do not install duplicate skills or blindly install every skill you discover.

Create a skills inventory documenting:

- Skill name.
- Purpose.
- Source URL.
- Installation location.
- Dependencies.
- Licence, where available.

Save this as "docs/SKILLS_INVENTORY.md".

#### Custom skills

After researching existing skills, create project-specific skills where necessary:

1. "campusflow-design"
2. "campusflow-ui-review"
3. "campusflow-asset-research"
4. "campusflow-code-quality"

Each skill must have its own SKILL.md, proper metadata, clear activation conditions, instructions and relevant reference documents.

Do not duplicate the functionality of installed skills unnecessarily.

### 4. UI component research and integration

We are NOT using shadcn/ui as our component design system.

Our primary visual component source is:

https://ui.aceternity.com/

Inspect the official Aceternity documentation and component catalogue.

Requirements:

- Search for components relevant to dashboards and productivity applications.
- Inspect actual component source code.
- Identify component dependencies.
- Prefer components that work with our Next.js, React and Tailwind versions.
- Reuse source code where appropriate.
- Install dependencies explicitly.
- Adapt components to the project's design system.
- Avoid adding components just because they look impressive.

Aceternity's installation workflow may reference shadcn CLI. Do not interpret this as permission to adopt shadcn/ui components or its visual conventions.

Prefer manually copying and adapting component source when that avoids unnecessary framework dependencies.

Also inspect:

https://heroicons.com/

https://github.com/tailwindlabs/heroicons

Install:

"@heroicons/react"

Use consistent icon sizing and appropriate outline/solid variants.

Do not use random emoji as interface icons.

Create "docs/UI_RESOURCES.md" documenting the selected libraries, components, source URLs, dependencies and licences.

### 5. Visual inspiration research

Conduct actual visual research before any application implementation.

Search Dribbble for:

- Student productivity dashboards.
- Modern task management applications.
- Minimal productivity interfaces.
- Calendar and scheduling interfaces.
- Task cards and task detail views.
- Dashboard navigation systems.
- Mobile productivity applications.

Dribbble:

https://dribbble.com/

Do not simply return a list of links.

For each useful reference:

1. Identify the original designer.
2. Capture the source URL.
3. Record the visual characteristics.
4. Identify which part of CampusFlow it can inspire.
5. Save a permitted reference image or preview locally when available.
6. Preserve attribution and source information.

Organise downloaded references in:

"public/inspirations/"

Use descriptive filenames, for example:

- "dashboard-layout-01.webp"
- "task-card-reference-01.webp"
- "mobile-navigation-01.webp"

Maintain "public/inspirations/references.md" with:

- Filename.
- Original URL.
- Designer or creator.
- Source platform.
- Description.
- Intended use.
- Attribution and usage restrictions.

Respect source websites' terms, robots restrictions, copyright and access controls. Do not bypass paywalls, authentication or download restrictions.

If an image cannot legitimately be downloaded, retain its source URL and description instead. Do not fabricate screenshots or pretend an image was saved.

Keep inspiration images separate from production assets.

### 6. Production asset discovery

Research and collect suitable assets for CampusFlow.

Explore:

- Unsplash: https://unsplash.com/
- Pexels: https://www.pexels.com/
- Other reputable, appropriately licensed asset sources.

Find relevant imagery such as:

- Student workspace photography.
- Study environments.
- Abstract decorative imagery.
- Small illustrations where appropriate.
- Background visuals if justified.

Download actual files into:

"public/assets/images/"

Do not use placeholder URLs as final assets.

Verify:

- The image actually downloads.
- Its format is supported.
- It is not corrupted.
- Its licence permits the intended use.
- Its dimensions and file size are reasonable.

Create an asset manifest with the source and licence information.

### 7. Logo generation

Create an original CampusFlow visual identity.

Use your available image-generation capabilities if supported.

The logo should:

- Be original.
- Work on light and dark backgrounds.
- Be recognisable at small sizes.
- Have a clean, modern appearance.
- Be suitable for a student productivity product.

Export an SVG logo where possible and an appropriate PNG version.

Store them in:

"public/assets/logos/"

Do not use an existing company's logo or copy another designer's identity.

### 8. Project documentation

Prepare these documents:

**README.md**: Explain the project, its purpose, repository setup and development instructions.

**AI_CONTEXT.md**: Explain:

- Project purpose.
- Target users.
- Main product requirements.
- Technology stack.
- Project conventions.
- Design direction.
- Important restrictions.
- How Claude should work in this repository.

**docs/DESIGN_GUIDELINES.md**: Document the design direction, visual principles, typography research, spacing principles, colour direction and component consistency. Do not invent a complete design system without conducting the research first.

**docs/TECH_STACK.md**: Document selected technologies, dependencies and reasons for selection.

**docs/ASSET_MANIFEST.md**: Document collected assets, source links, file locations and licensing information.

**docs/PRACTICAL.md**: Prepare the outline for the student workshop exercises.

### 9. Prompt management

The "prompts/" directory is the single source of truth for all prompts used during this workshop.

Important:

- Save this infrastructure prompt as "prompts/00-infrastructure.md".
- Create the remaining prompt files as structured placeholders.
- Do not write all future implementation prompts prematurely.
- Update the prompt index whenever a new prompt is added.
- Every prompt should be independently reusable.
- Prompts must specify objectives, context, constraints, implementation instructions and acceptance criteria.

These prompts will later be reused in presentation slides and the practical workshop page.

### 10. Quality and security requirements

- Do not expose API keys or secrets.
- Do not add unnecessary dependencies.
- Do not introduce backend infrastructure.
- Do not add authentication.
- Do not copy code without inspecting its source and licence.
- Do not blindly trust downloaded skills.
- Do not modify unrelated project files.
- Do not create fake assets.
- Do not claim a task is complete without verifying it.

### 11. Final verification

Before completing this task:

1. Inspect the resulting folder structure.
2. Verify that required files exist.
3. Verify installed skills and their locations.
4. Verify the UI resources and dependencies.
5. Verify that downloaded assets actually exist.
6. Verify that inspiration references have source information.
7. Check the package configuration.
8. Run relevant project checks.
9. Report anything that could not be completed.

### 12. Strict scope boundary

This task is INFRASTRUCTURE AND RESEARCH ONLY.

Do not:

- Build the dashboard.
- Implement task creation.
- Implement task filtering.
- Build the sidebar.
- Build the application pages.
- Implement business logic.
- Generate the complete application.

We will implement these in subsequent, separate tasks using carefully structured prompts.

Work incrementally. Inspect, plan, execute, verify and report.

Do not mark incomplete work as completed.

### 13. Dual-repository infrastructure

This workshop has TWO separate repositories:

1. "campusflow-workshop": Student starter repository.
2. "campusflow-reference": Complete instructor reference application.

Both repositories must have consistent development infrastructure.

#### Shared resources that must exist in BOTH repositories

- ".claude/skills/"
- Project-specific custom Claude skills.
- Relevant installed third-party skills.
- "AI_CONTEXT.md"
- "docs/DESIGN_GUIDELINES.md"
- "docs/TECH_STACK.md"
- "docs/UI_RESOURCES.md"
- "docs/SKILLS_INVENTORY.md"
- "docs/ASSET_MANIFEST.md"
- "public/assets/"
- "public/inspirations/"
- Relevant project configuration and dependencies.

#### Shared prompt management

The student starter repository is the canonical location for workshop prompts:

"campusflow-workshop/prompts/"

The reference repository must contain a copy of the relevant prompts or a clear reference to their canonical location.

Do not allow the two repositories to develop conflicting design guidelines, skill instructions or technology decisions.

#### Repository-specific restrictions

Student starter repository:

- Must remain incomplete.
- Contains assets, context, documentation and skills.
- Must not contain completed application features.
- Must be suitable for students to clone and modify.

Reference repository:

- Contains the complete, polished application.
- Must follow the same design system and project conventions.
- Must use the same approved skills and component resources.
- Must be used to verify expected practical outcomes.

#### Synchronisation

Create a shared-resource inventory documenting which resources are shared and which are repository-specific.

Where practical, maintain identical copies of shared documentation and skills.

Do not blindly overwrite files or configurations in either repository.

Verify both repositories independently and report their differences.

If you cannot access or create the second repository, stop and report the blocker. Do not pretend both repositories have been configured.

#### Git and GitHub publishing

For BOTH repositories:

1. Inspect the current Git status and existing branches.
2. Use "main" as the primary branch.
3. If the repository has no initial commit, initialise Git and create "main".
4. Complete the infrastructure setup and verification.
5. Create an initial commit with message: "chore: initialize CampusFlow workshop infrastructure"
6. Push the initial commit to the remote "main" branch.
7. Verify that the push succeeded and the remote contains the commit.

Do not force-push, overwrite existing history, or delete existing branches.

If a remote repository does not exist, ask for its GitHub URL rather than inventing one.

If authentication or permissions prevent pushing, report the blocker and leave the changes committed locally.

Do not claim a successful push without verifying it.

---

## Execution report (2026-12-18)

**Completed**
- Next.js 16.5.3 / React 19.3.1 / Tailwind 4.3.3 / TypeScript 5 foundation from the official `create-next-app` scaffold, with `motion`, `@heroicons/react`, `clsx` and `tailwind-merge` pinned.
- 10 third-party skills vetted and vendored at pinned commits; 4 CampusFlow skills written. All 14 pass the skill-creator validator.
- Aceternity Bento Grid and Animated Modal adapted (a11y, tokens, Heroicons) and browser-tested. Six more components inspected and approved for later prompts.
- Original logo (SVG + PNG, light/dark/mono) and three original SVG decorative assets.
- 14 inspiration references with designer attribution; typography specimen research on six OFL families.
- All documentation, prompt placeholders and the shared-resource inventory, in both repositories.

**Blocked or partial (not silently skipped)**
- **Inspiration images**: not saved. Dribbble's terms prohibit copying site content, and the site challenges automated clients. One shot was viewed in a browser. The other 13 entries are based on the designers' captions and are labelled as such.
- **Stock photography**: none downloaded. Unsplash (anti-AI challenge), Pexels (403 / API key), Wikimedia Commons (429) and Openverse (key) were all unavailable from the build environment. A verified-source shortlist for manual download is in `docs/ASSET_MANIFEST.md`.
- **Image generation**: no raster image-generation tool was available, so the logo and illustrations are hand-authored vector work.
- **Python Playwright** (used by the `webapp-testing` skill examples) is not installed in the repo environment. See `docs/SKILLS_INVENTORY.md`.
