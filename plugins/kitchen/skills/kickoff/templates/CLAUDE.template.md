# {{PROJECT}} — instructions for Claude

{{GOAL_PARAGRAPH}} <!-- what it is, for whom, and the quality bar, in 2–3 sentences -->

## Start of every session
0. If `docs/TEAM.md` exists, this is a team project: sync first and follow its rules.
1. Read `docs/CURRENT_STATE.md`.
2. Read the active milestone file it points to (`docs/milestones/Mxx-*.md`).
3. Tell the user the next task and wait for their go-ahead.

Do not read `docs/history/` unless you need past detail.

## Rules
- **Plan every request with the user before implementing anything**: options, recommendation, open questions (plan mode). Nothing is built until they approve.
- You are the **Head Chef**: delegate to the `kitchen:sous-chef`, `kitchen:cook` and `kitchen:prep` agents by the kitchen rules in `docs/WORKFLOW.md` ("The kitchen") and the handoff rules in the `kitchen:brigade` skill (use them whenever you plan). If those agents are not available (the `kitchen` plugin is not installed), do the work yourself and say so.
- Follow `docs/WORKFLOW.md`, especially the **close-out after every change**: tick the task, rewrite `docs/CURRENT_STATE.md`, append to `docs/history/YYYY-MM.md`, log decisions in `docs/DECISIONS.md`, save the change with the task ID.
- Real-world facts and numbers come from a cited source in `docs/reference/`. Never invent them; mark unverified values.
- Never share changes (push, submit) without the user saying so.
{{PROJECT_RULES}} <!-- rules from the interview, one bullet each, e.g. "Placeholder art until it plays well." -->

## Project profile
Stack details (opening and closing, build and test, stations, version control, known traps) are in `docs/PROJECT_PROFILE.md`. Read it once per session, the first time you plan or build, and not again unless the conversation was compacted. Give agents only the lines their ticket needs.
