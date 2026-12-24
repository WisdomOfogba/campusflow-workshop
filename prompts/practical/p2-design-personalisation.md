# P2: Personalise the design (10 min)

First decide for yourself: **who is your CampusFlow for, and how should it feel?** For example: "a night-owl engineering student, calm and focused"; "a first-year who wants it friendly and colourful"; "a minimalist who wants paper-like and quiet".

Paste into Claude Code, replacing the brackets:

```text
Use the campusflow-design and frontend-design skills.

I want my own visual direction for CampusFlow (I am NOT copying the instructor's reference).
My student: [who they are]. The feeling: [3 words]. Ideas I like: [colours, shapes, apps or
moods you have in mind].

Propose a design brief and DO NOT write any code yet. Write it to docs/MY_DESIGN.md with:
1. Direction: one paragraph.
2. Colour tokens for light AND dark: background, surface, surface-muted, border, border-strong,
   foreground, muted-foreground, primary, primary-foreground, accent, focus, danger. Give hex
   values, and calculate the WCAG contrast ratio of every text/background pair and every UI
   boundary pair. Every text pair must be ≥ 4.5:1 and every boundary/focus ≥ 3:1; adjust
   values until they pass. Show the table.
3. Typography: at most two OFL fonts available in next/font/google, with roles and sizes.
4. Layout idea for one screen: a short ASCII sketch for mobile (375 px) and desktop.
5. Components and icons: Heroicons only; say which existing primitives you would reuse.
6. What you deliberately avoid (for example: stat-tile rows, emoji icons, pale grey text).

Keep everything within the rules in AI_CONTEXT.md and prompts/practical/README.md.
```

**Then you decide:** read `docs/MY_DESIGN.md`. Change anything you don't like (ask Claude to revise it). When you're happy, add a line at the top: `Approved by: [your name], [time]`. **Don't start P3 until you've approved the brief.**

**Done when:** `docs/MY_DESIGN.md` exists, has a passing contrast table and carries your approval line.

**Check the AI:** pick one contrast ratio and verify it yourself with any WCAG contrast checker.
