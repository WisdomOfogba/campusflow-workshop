# P4: Add one feature you choose (15 min)

**Pick one** (or invent your own of similar size). Stay within browser-only data:

- Mark tasks complete and uncomplete, with a visible and announced change
- An "Add task" form with labelled fields and validation (no empty titles)
- Filter by course or priority, with a "no matches" state
- Save tasks in `localStorage` so they survive a reload (and don't crash if storage is corrupt)
- A progress summary ("3 of 6 done today") that updates as tasks change
- A light/dark/system theme switch
- A focus timer (Pomodoro) for the selected task
- Your own idea: [describe it]

Paste into Claude Code, replacing the brackets:

```text
Use the campusflow-code-quality and vercel-react-best-practices skills.

Feature I want: [your feature, in one sentence].
Why my student needs it: [one sentence].

First propose a short plan (files to change, state approach, edge cases, accessibility) and
WAIT for my OK. Then implement it.

Rules: keep my approved design (docs/MY_DESIGN.md) and tokens; no backend, API routes or auth;
no new dependencies; derive values instead of syncing state with useEffect; no new Date() or
Math.random() during render; label every control; announce important changes for screen readers.
Handle these edge cases: [empty list / invalid input / long titles / reload: pick what applies].

Finish by running npm run check and npm run build and listing what you verified in the browser
and what you did NOT verify.
```

**Done when:** the feature works in the browser, including the edge cases you named, or you can explain exactly what doesn't work yet and why. A partial attempt reported honestly counts.

**Check the AI:** did it ask before implementing? Did it add a package to `package.json`? (`git diff package.json`)
