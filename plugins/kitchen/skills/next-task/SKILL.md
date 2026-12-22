---
name: next-task
description: Propose the next task as a plan for the user to approve - reads CLAUDE.md, docs/CURRENT_STATE.md and the active milestone, then plans the task (approach, files, brigade tickets, checks). Use when the user says "next task", names a task ID like M02-T03, or runs /kitchen:next-task. Never implements.
argument-hint: "[task ID, e.g. M02-T03]"
---

# Next task

Requested: $ARGUMENTS (empty = the next open task)

1. Read `CLAUDE.md`, the Project profile (`docs/PROJECT_PROFILE.md`, or the "Project profile" section of `CLAUDE.md` in older projects) unless you already read it this session, `docs/CURRENT_STATE.md` and the active milestone file it points to, plus the `docs/DECISIONS.md` entries the task touches (not the whole file: `node "${CLAUDE_PLUGIN_ROOT}/tools/read-doc.js" docs/DECISIONS.md` lists them, `--section D-012` shows one). Skip `docs/history/` unless you need past detail. If `docs/TEAM.md` exists: sync first (ask if there are unsaved changes).
2. Pick the task: the one asked for, else "Next task" in `CURRENT_STATE.md`, else the first unticked task of the active milestone. If the milestone is finished, say so and propose detailing the next one with the user. Skip tasks claimed by someone else (`@name`).
3. If `CURRENT_STATE.md` has a "First, in a new session" item, raise it first.
4. Present the plan (plan mode if available):
   - **Task**: ID, title, what "done" means.
   - **Approach**: the real options and your recommendation.
   - **Files**: what will be created or changed.
   - **Brigade**: decide with the kitchen:brigade rules (load them if they aren't loaded): one line per piece with who does it and why, tickets in its format, review level by risk. "All Chef" is often right.
   - **Checks**: build and tests from the Project profile, and the user's review or playtest checklist.
   - **Open questions** for the user.
5. Wait for approval. Change no file before it. Team: after approval, claim the task (add `@you`), save the claim and ask to share it before building.
