# P5: Review your changes (6 min)

Paste into Claude Code:

```text
Use the campusflow-ui-review skill and the web-design-guidelines skill.

Review ONLY the files I changed in this session (use git diff and git status). Do not fix
anything yet. Report in the campusflow-ui-review format: Blocking / Should fix / Polish /
Verified OK, each with file:line and evidence.

Check in particular: contrast against docs/MY_DESIGN.md, keyboard access and visible focus,
labels on icon-only buttons and form fields, 375 px layout, dark mode, tokens instead of raw
colours, unnecessary useEffect or duplicated state, and anything that breaks the rules in
prompts/practical/README.md.
```

Then read the findings yourself and **decide**. Ask Claude to fix the Blocking items only:

```text
Fix the Blocking findings only, one at a time, and show me the diff for each.
```

**Done when:** no Blocking findings remain, or each one you didn't fix is written down with a reason.

**Check the AI:** for one finding, open the file and line yourself. Is it real? AI reviewers can be wrong in both directions.
