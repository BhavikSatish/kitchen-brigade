---
name: next-task
description: Propose the next task as a plan for the user to approve - reads CLAUDE.md, docs/CURRENT_STATE.md and the active milestone, then plans the task (approach, files, brigade tickets, checks). Use when the user says "next task", names a task ID like M02-T03, or runs /kitchen:next-task. Never implements.
argument-hint: "[task ID, e.g. M02-T03]"
---

# Next task

Requested: $ARGUMENTS (empty = the next open task)

1. Read `CLAUDE.md`, `docs/CURRENT_STATE.md` and the active milestone file it points to, plus the `docs/DECISIONS.md` entries the task touches. Skip `docs/history/` unless you need past detail.
2. Pick the task: the one asked for, else "Next task" in `CURRENT_STATE.md`, else the first unticked task of the active milestone. If the milestone is finished, say so and propose detailing the next one with the user.
3. If `CURRENT_STATE.md` has a "First, in a new session" item, raise it first.
4. Present the plan (plan mode if available):
   - **Task**: ID, title, what "done" means.
   - **Approach**: the real options and your recommendation.
   - **Files**: what will be created or changed.
   - **Brigade**: tickets for `kitchen:cook` / `kitchen:prep` (goal, files, acceptance, station yes/no); Sous Chef review and its effort (low / medium / high); what the Chef does itself. Small or tightly linked work stays with the Chef.
   - **Checks**: build and tests from the Project profile, and the user's review or playtest checklist.
   - **Open questions** for the user.
5. Wait for approval. Change no file before it.
