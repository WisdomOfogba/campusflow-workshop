# P1: Inspect the starter project (8 min)

Paste into Claude Code:

```text
You are helping me understand an existing project before I change anything.

Read AI_CONTEXT.md, AGENTS.md, README.md, docs/PROJECT_BRIEF.md and prompts/practical/README.md.
Then inspect package.json, src/app/ (layout.tsx, page.tsx, globals.css), src/components/ui/,
src/lib/utils.ts and .claude/skills/ (names and descriptions only).

Do NOT change any files.

Explain to me, in plain language and in under 250 words:
1. What this project is for and who it is for.
2. What already exists in the starter (pages, components, tokens, fonts, icons, assets) and what does not.
3. The rules I must keep (stack, accessibility, licensing, no backend, dependencies).
4. Which skills in .claude/skills/ will help me design, review and verify.
5. How to run it and which commands prove my work is correct.

Finish with three questions I should answer before choosing my visual direction.
```

**Done when:** you can explain, in your own words, what exists, what you'll build and which rules you can't break. `git status` shows no changes.

**Check the AI:** did it invent files that don't exist? Open one file it mentioned and confirm.
