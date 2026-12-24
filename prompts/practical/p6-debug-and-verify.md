# P6: Debug and verify (6 min)

If something is broken, **don't** ask "fix it". Use this:

```text
Use the systematic-debugging skill. Something is wrong: [what you did], [what you expected],
[what happened instead], [any error text or console output].

Do not change code yet. Reproduce it, list your hypotheses, test them one at a time, and tell
me the root cause with evidence. Then propose the smallest fix and wait for my OK.
```

Then verify everything, whether or not you had a bug:

```text
Use the verification-before-completion skill.

Run npm run check and npm run build and show me the real output. Then write
docs/MY_CHALLENGE.md with:
- My design direction (one sentence) and a link to docs/MY_DESIGN.md
- The feature I added and its status: working / partly working / not working, with details
- Bugs found: symptom, root cause, fix (or "none found")
- Verification: commands run and their results; browser checks I did (375 px, desktop, dark mode,
  keyboard) marked done or not done
- What I would do next
Only record checks that actually ran. Say "not checked" where I didn't check something.
```

**Done when:** `docs/MY_CHALLENGE.md` exists, the command output is real, and nothing is claimed without evidence. Commit your work with your own name (no AI co-author lines).

**Check the AI:** compare its claims with what you saw. If it says "all tests pass", which tests? There's no test suite in the starter unless you added one.
