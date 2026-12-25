---
name: help
description: Quick reference for the kitchen-brigade method - the loop, the commands, what to say, and the feedback format. Use when the user runs /kitchen:help or asks how the kitchen plugin works.
---

# Kitchen help

Show the reference below to the user as written. Then add one line: if `docs/CURRENT_STATE.md` doesn't exist, "Start with `/kitchen:kickoff <your idea>`."; otherwise the next task from that file.

**The loop**
1. New session: Claude reads `CLAUDE.md`, `docs/CURRENT_STATE.md` and `docs/VISION.md`, and tells you the next task.
2. Say "next task": you get a plan. Nothing is built until you approve it.
3. Claude builds it with the brigade, checks it, and gives you a short review checklist.
4. Reply with **Did:** … **Happened:** … **Expected:** …
5. Say "close out": the task is ticked, state, history and decisions are updated, and the change is saved with its task ID. Claude asks before sharing it (push, submit).
6. Long conversation? Claude offers a close-out and a fresh session: every turn re-reads the whole conversation, and the docs carry the state. The close-out first saves what we only talked about.

**Commands**
| Command | Does |
|---|---|
| `/kitchen:kickoff [idea]` | Sets up a project: interview, milestones, `CLAUDE.md` + `docs/` (once per project) |
| `/kitchen:join` | Join a team project: your personal notes, your row in the team table, the next free task |
| `/kitchen:next-task [ID]` | Plans the next task (or the given ID) for your approval |
| `/kitchen:close-out [ID]` | Closes out the finished change and saves it |
| `/kitchen:status` | Where the project stands |
| `/kitchen:manager` | Optional: makes this session a manager that runs each task in its own session, one at a time (Claude desktop app; elsewhere it gives you text to paste) |
| `/kitchen:brigade` | Who does what: when the Chef hands off, ticket format, review by risk |
| `/kitchen:update` | Updates this plugin, or changes its update reminders |
| `/kitchen:help` | This page |

**The vision**: `docs/VISION.md` says what the project is meant to be, with detailed pages for parts such as art, a level or a boss. Just tell Claude how something should look, feel or behave; it goes on the right page, and Claude reads that page whenever someone works on that part.

**Also say**: "idea: …" adds it to the backlog; "why is X like this?" is answered from `docs/DECISIONS.md`.

**The brigade**: you talk to the Head Chef (the main session; a manager session only hands out tasks). By the `/kitchen:brigade` rules it hands tickets to `kitchen:cook` (Sonnet, builds), `kitchen:prep` (Haiku, repetitive work) and `kitchen:sous-chef` (Opus, reviews). Only the Chef saves changes, and nothing is shared without your yes.

**Team projects**: the extra rules are in `docs/TEAM.md`; a new teammate runs `/kitchen:join`.
