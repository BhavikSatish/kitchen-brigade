---
name: join
description: Set up the current user on an existing kitchen-brigade team project - personal CLAUDE.local.md, their row in the team table, a sync, and the next free task. Use when someone runs /kitchen:join in a project that has docs/TEAM.md.
disable-model-invocation: true
---

# Join a team project

1. If `docs/TEAM.md` doesn't exist, say this isn't a team project and stop (`/kitchen:kickoff` sets one up).
2. Read `CLAUDE.md` and `docs/TEAM.md`. Sync with the profile's Sync command (ask first if there are unsaved changes).
3. Ask the user (AskUserQuestion): their name, their handle for the docs (`@alex`), their role, and any personal preferences.
4. Write `CLAUDE.local.md` from `${CLAUDE_SKILL_DIR}/../kickoff/templates/CLAUDE.local.template.md`. Never overwrite an existing one. Check version control ignores it; if not, tell the user and offer to add the ignore rule.
   On Windows, also write the PowerShell-only settings to `.claude/settings.local.json` exactly as `${CLAUDE_SKILL_DIR}/../kickoff/SKILL.md` says (step 4 "Shell" for the JSON, its step 5 table row for how to merge).
5. If they aren't in TEAM.md's "Who is who" table, propose their row; save it and ask before sharing.
6. Hand over: who is on what (from `docs/CURRENT_STATE.md`), the next unclaimed task, and that `/kitchen:next-task` claims it.
