# Practical prompt pack: CampusFlow Customisation Challenge

Six short prompts for the **60-minute student-led challenge** (second hour of the workshop). Full instructions are in `docs/PRACTICAL.md`.

## How this pack differs from Prompts 01–07

| | Engineering sequence (`prompts/01–07`) | Practical pack (`prompts/practical/P1–P6`) |
| --- | --- | --- |
| Purpose | A worked example of structured AI-assisted engineering, from research to quality review | A short, personal build within one hour |
| Who decides the design | Fixed by the research and design system (ink and highlighter) | **You** choose a visual direction and record it |
| Scope | The complete CampusFlow application | One personalised screen + one feature you choose |
| Length | Each prompt is a long session (30–90 min) | Each prompt takes 5–15 min |
| Outcome compared with | The instructor reference (`campusflow-reference`) | **Your own** design brief and "done when" checks, not the reference |
| Used in the session? | Shown as examples in the teaching hour; available for self-study | Used live in the practical hour |

You are **not** expected to reproduce the instructor's reference application. Different-looking results are the goal.

## The prompts

| # | File | Time | You produce |
| --- | --- | --- | --- |
| P1 | [p1-inspect-project.md](p1-inspect-project.md) | 8 min | A short written understanding of the starter (in chat or notes) |
| P2 | [p2-design-personalisation.md](p2-design-personalisation.md) | 10 min | `docs/MY_DESIGN.md`: your design brief and tokens, approved by you |
| P3 | [p3-implement-design.md](p3-implement-design.md) | 15 min | Your tokens in `globals.css` and one personalised screen |
| P4 | [p4-student-feature.md](p4-student-feature.md) | 15 min | One feature you chose, working or honestly reported |
| P5 | [p5-code-review.md](p5-code-review.md) | 6 min | A review of your changes with findings fixed or listed |
| P6 | [p6-debug-and-verify.md](p6-debug-and-verify.md) | 6 min | Verification evidence and `docs/MY_CHALLENGE.md` |

Paste a prompt into Claude Code, **replace every `[bracketed]` part with your own words**, and read what Claude proposes before you accept it.

## What you may change and what you must keep

| You may change | You must keep |
| --- | --- |
| Colours, palette, light/dark values (as tokens in `src/app/globals.css`) | WCAG 2.2 AA: text ≥ 4.5:1, UI boundaries ≥ 3:1, visible focus, keyboard access, 44 px touch targets |
| Typography: any OFL font available in `next/font/google` (max two families) | The stack: Next.js App Router, React, TypeScript, Tailwind CSS, npm |
| Layout, spacing, radii, component style | Heroicons as the only icon set; no emoji as icons |
| Which components you build; adapting Aceternity components | No shadcn/ui components or CLI |
| Copy (wording), sample data | No backend, database, API routes or authentication; browser-only data |
| The feature you add | No new dependency unless you justify it in `docs/TECH_STACK.md` |
| | Licensing: only assets with verified licences (`docs/ASSET_MANIFEST.md`); never use `public/inspirations/` material in the UI |
| | No secrets; commit as yourself with no AI attribution |
| | `npm run check` and `npm run build` must pass before you call it done |
