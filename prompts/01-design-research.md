# Prompt 01: Design research

| Field | Value |
| --- | --- |
| Status | **Ready**, written 2026-12-18. Executed in `campusflow-reference` on 2026-12-18 (outcome: `campusflow-reference/docs/DESIGN_RESEARCH.md`). |
| Runs in | `campusflow-workshop` (students) and `campusflow-reference` (instructor). This file is canonical. |
| Depends on | Prompt 00 (infrastructure) |
| Skills | `ui-research`, `campusflow-asset-research`, `frontend-design`, `campusflow-design` |
| Output | `docs/DESIGN_RESEARCH.md`, updated `public/inspirations/references.md`, `prompts/README.md` status |

---

## Role

Act as a senior product designer and design researcher preparing the design decisions for CampusFlow, a calm task and schedule companion for university students. You make decisions; you don't just describe screenshots.

## Objective

Turn the design references into explicit, justified decisions for the CampusFlow interface (dashboard, task rows, task detail, weekly schedule, desktop and mobile navigation) **before any UI is built**. Each decision must be traceable to a reference or a project requirement.

## Context: read first

1. `CLAUDE.md`, `AGENTS.md`, `AI_CONTEXT.md`
2. `docs/PROJECT_BRIEF.md`: users, requirements, out-of-scope
3. `docs/DESIGN_GUIDELINES.md`: the existing direction ("ink and highlighter"), provisional tokens, typography research
4. `public/inspirations/references.md`: references, designers, URLs and review status
5. `docs/ASSET_MANIFEST.md`, `docs/SHARED_RESOURCES.md`, `prompts/README.md`
6. The skills `campusflow-asset-research` (licensing and access rules) and `ui-research`

Existing identity to respect: ink-blue structure, soft paper surfaces, highlighter-yellow accent, Figtree for UI text, Bricolage Grotesque for display, Heroicons only, Aceternity UI as the component source (no shadcn/ui).

## Constraints

- **Research and documentation only.** Do not modify anything under `src/`, add dependencies, change the stack or replace brand assets.
- **Reference images are private study material.** Never commit, publish or ship them, and never move them into `public/assets/`.
  - If you have local copies, keep them **outside the repository**, for example in a sibling folder `campusflow-private-references/{dashboards,components,mobile,typography}/`. `.gitignore` also excludes image and video files under `public/inspirations/` as a safety net, but don't rely on it.
  - Check `git status` before finishing.
- Don't download from Dribbble with scripts or bypass bot protection. Students open the URLs in their own browser. See `campusflow-asset-research`.
- Don't copy any design pixel for pixel. Extract patterns and decide.
- **Separate observation from assumption.** Never claim to have inspected an image or page you could not open. Label caption-only knowledge as such.
- Don't start Prompt 02 (design system) work: no token changes.
- Follow all restrictions in `AI_CONTEXT.md`, including commit identity and no AI attribution.

## Implementation instructions

### Step 1: Inventory the references

1. List every reference you can actually view: local files (open each one) and URLs you open in a browser.
2. If you have local files, classify each by its **visual content**, not its filename, into these subfolders of your private folder:

   | Content | Folder |
   | --- | --- |
   | Student or productivity dashboards | `dashboards/` |
   | Task cards, task details, side panels, sidebars, calendar components | `components/` |
   | Mobile schedules, mobile dashboards, bottom navigation | `mobile/` |
   | Typography specimens | `typography/` |

   Explain any file that fits none of these before placing it. Name files after the identifiers in `references.md` (for example `dashboard-layout-01.png`), keep the original format and quality, and create no duplicates.
3. Update `public/inspirations/references.md`:
   - Record the local filename and review method for each reference.
   - Add new entries for files that match no existing reference, marking their attribution "unconfirmed".
   - Keep every URL, designer and restriction.
   - The file is shared, so apply the identical change in both repositories.

### Step 2: Analyse each reference individually

For every reference you could view, record:

1. Overall layout and information hierarchy
2. Spacing, alignment and proportions (relative, since previews are small)
3. Typography and text hierarchy
4. Colour usage and **measured** contrast of secondary text where possible
5. Borders, shadows, radii and surfaces
6. Navigation and interaction patterns
7. Responsive behaviour, where visible
8. What is useful for CampusFlow
9. What to reject, and why

### Step 3: Decide

Using the analysis plus `PROJECT_BRIEF.md` and `DESIGN_GUIDELINES.md`, decide:

- the desktop dashboard layout and the mobile dashboard layout
- how tasks are displayed (row/card anatomy)
- how task details open on desktop, tablet and mobile
- how the weekly schedule is presented on desktop and on mobile
- how navigation adapts between desktop and mobile
- how the interface avoids looking like a generic AI-generated SaaS dashboard

### Step 4: Write `docs/DESIGN_RESEARCH.md`

Use these sections, in order:

1. Executive summary of the visual direction
2. Individual analysis of every available reference
3. Dashboard information architecture
4. Task row/card anatomy
5. Task detail interaction and layout
6. Calendar and weekly schedule layout
7. Desktop navigation recommendations
8. Mobile navigation recommendations
9. Typography, colour, spacing and surface observations
10. Patterns to adopt
11. Patterns to reject
12. Final recommended CampusFlow interface structure (include an ASCII wireframe for desktop and mobile)
13. Evidence map: decision → reference → project requirement
14. Unresolved questions and assumptions

### Step 5: Record status

Update `prompts/README.md` (canonical index in `campusflow-workshop`) and, in `campusflow-reference`, the build log in its `prompts/README.md`.

## Acceptance criteria

- [ ] Every viewable reference is classified, and private local copies (if any) sit outside the repository in the matching subfolder with identifier-based names.
- [ ] `references.md` maps every local file to its entry; unmatched files are listed with unconfirmed attribution; the file is identical in both repositories.
- [ ] `git status` shows no image or video under `public/inspirations/` as staged or untracked-but-addable (all git-ignored).
- [ ] `docs/DESIGN_RESEARCH.md` contains all 14 sections, with a per-reference analysis covering the nine points.
- [ ] Every major decision appears in the evidence map with a reference or requirement.
- [ ] Observations and assumptions are clearly distinguished; no claims about references that weren't viewed.
- [ ] No changes under `src/`; no new dependencies; brand assets unchanged.
- [ ] `npm run check` and `npm run build` still pass.

## Verification

```bash
git status --short                      # only docs/references/prompts changes; no images
find public/inspirations -type f ! -name references.md ! -name .gitkeep   # must print nothing
git diff --stat -- src/ package.json    # must be empty
grep -c '^## ' docs/DESIGN_RESEARCH.md  # at least 14 numbered sections
npm run check && npm run build
```

## Expected deliverables

| File | Content |
| --- | --- |
| `docs/DESIGN_RESEARCH.md` | The 14-section research document with decisions and evidence |
| `public/inspirations/references.md` | Updated local-file mapping and review status (identical in both repositories) |
| `prompts/README.md` | Prompt 01 status updated |

## Scope boundaries

- **In scope:** analysing references, deciding layout and interaction patterns, documenting evidence.
- **Out of scope:** tokens and colour values (Prompt 02), routes and types (Prompt 03), any UI code (Prompt 04), downloading new references from Dribbble.

Then tell the user what was organised, the main decisions, the files changed, the verification results and any open questions. **Stop. Don't begin Prompt 02 until asked.**
