# P3: Implement your approved design (15 min)

Paste into Claude Code:

```text
Use the campusflow-design skill. Implement ONLY the design approved in docs/MY_DESIGN.md.

1. Replace the provisional tokens in src/app/globals.css with my approved tokens (light and dark,
   exposed through @theme inline so I can use classes like bg-surface and text-foreground).
   Update fonts in src/app/layout.tsx through next/font/google if my brief changes them.
2. Build ONE personalised screen in src/app/page.tsx: a "Today" view for my student with
   4–6 realistic sample tasks (title, course code, due time, priority). Put the sample data in
   src/lib/sample-tasks.ts and a Task type in src/types/index.ts. Use components in
   src/components/ (kebab-case files).
3. Follow my layout sketch for 375 px and desktop. Heroicons only, tokens only (no raw hex in
   components), visible focus styles, 44 px touch targets, semantic HTML.

Constraints: no new dependencies, no backend, no shadcn, don't touch .claude/ or docs/ other
than MY_DESIGN.md. Keep changes small and explain each file you change.

When done, run npm run check and npm run build and show me the output.
```

**Then look:** open http://localhost:3000. Check at 375 px (DevTools device toolbar) and on desktop, and in dark mode (DevTools → Rendering → `prefers-color-scheme: dark`). Press Tab through the page.

**Done when:** your screen matches *your* brief (not the reference), check and build pass, and you can tab to every control.

**Check the AI:** search for a raw colour in components (`#` followed by six hex digits in `src/components`). Ask Claude to replace any it finds with tokens.
