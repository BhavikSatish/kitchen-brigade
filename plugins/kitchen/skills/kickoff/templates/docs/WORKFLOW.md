# Working pipeline

Roles: **Claude** {{CLAUDE_ROLE}}, as a small team (see [The kitchen](#the-kitchen)). **You** {{USER_ROLE}}.
<!-- e.g. Claude "does most of the work: code, tests and editor work"; You "decide, review and playtest — only you can judge whether it feels right" -->

## The loop
1. **Session start**: Claude reads `CLAUDE.md` → `docs/CURRENT_STATE.md` → `docs/VISION.md` → the active milestone file, then says which task is next.
2. **Pick a task** by ID (e.g. `M02-T03`), or say "next task" (`/kitchen:next-task`).
   - **Every** request gets a plan first (plan mode): options, recommendation, open questions, and how it serves the vision (`docs/VISION.md` and the pages that fit the task). Nothing is built until you approve it.
3. **Build** a small vertical slice: the logic and its test first, then the parts that need a station (see the Project profile, `docs/PROJECT_PROFILE.md`).
4. **Verify**: Claude runs the profile's build and test checks and fixes what fails. Then Claude gives you a short **review checklist**: what to do, what to look for.
5. **Your feedback**: reply in this format so it can be acted on directly:
   > **Did:** what you did
   > **Happened:** what you saw
   > **Expected:** what should have happened
6. **Close-out after every change** (never skipped; `/kitchen:close-out`):
   - [ ] save anything we discussed that is not in the docs yet: ideas, choices, preferences, how a part should look, feel or behave
   - [ ] tick the task in its milestone file
   - [ ] rewrite `docs/CURRENT_STATE.md`
   - [ ] append an entry to `docs/history/YYYY-MM.md`
   - [ ] add any decision to `docs/DECISIONS.md`
   - [ ] save the change (the profile's Version control), message starts with the task ID: `M02-T03: short summary`
   - Sharing (push, submit) only when you say so: Claude asks after each close-out.
7. **Real-world facts**: every fact or number about the real world goes in `docs/reference/` with its source. No source → marked *unverified* and not treated as final.
8. **Long sessions**: every turn re-reads the whole conversation, so long ones cost the most. When it gets long, Claude offers a close-out and you start a fresh session. The docs carry the state; nothing is lost.
9. **Fewer turns**: Claude makes independent reads, searches and checks together, and looks up facts without reading a whole long document. For design and planning it reads the whole relevant document: understanding comes before saving tokens.

Team project? The extra rules are in `docs/TEAM.md`.

## The kitchen
A brigade of subagents from the `kitchen` plugin. The session you talk to is always the Head Chef, except a [manager session](#manager-session-optional), which only hands out tasks.

| Role | Model / effort | Does | May not |
|---|---|---|---|
| **Head Chef** (main session) | strongest model, high effort | Plans with you, writes tickets, hands out stations, integrates, final verification, close-out, saves changes, asks before sharing | — |
| **Sous Chef** (`kitchen:sous-chef`) | Opus; the Chef sets the effort per ticket by risk (`kitchen:brigade`) | Reviews results by risk (diff-only for normal code, full review for design, maths, security and sources); designs tricky pieces when asked | Edit files, use a station, commit |
| **Cook** (`kitchen:cook`) | Sonnet, medium | One well-defined ticket: code + tests, content, config; research with citations into `docs/reference/` | Touch files outside its ticket, use a station it wasn't handed, edit close-out docs, commit |
| **Prep** (`kitchen:prep`) | Haiku, low | Clearly defined, repetitive work: close-out drafts from the Chef's notes, ticking tasks, boilerplate from a table, renaming text across files, searches, link checks | Design decisions, stations, web, commit |

Kitchen rules:
1. **Tickets**: the Chef gives each agent a written ticket: goal, why it matters and the vision pages that apply, the exact files it may touch, acceptance (which checks must pass), station yes/no. Two agents never touch the same file.
2. **One agent per station**: a station is anything only one agent may use at a time (listed in the Project profile). The Chef holds them by default and hands one out per ticket; the holder finishes its checks before handing it back. Stations that work through MCP tools stay with the Chef.
3. **The pass**: nothing reaches you until the Chef has verified it (the profile's build and test checks) and, where the risk calls for it, the Sous Chef has reviewed it.
4. **Only the Chef saves changes to version control**; sharing still needs your yes.
5. **Sources**: the Cook cites every real-world fact; the Sous Chef checks the citations before they are used.
6. **Who does what**: decided per task by the `kitchen:brigade` rules: the Chef keeps small or tightly linked work, and hands off only where it saves tokens or time. Every plan says who does what and why. The Chef sets the Sous Chef's effort per ticket by those rules; that per-call choice is part of these instructions.

## Manager session (optional)
`/kitchen:manager` turns a session into the project's manager. It names the next task, starts a session for it after your go-ahead, and checks the commit, the tick and `docs/CURRENT_STATE.md` afterwards. It never edits files or commits. You approve the plan and give feedback in the task's own session, then return to the manager and say "next". One task at a time. Without it, one session does everything, as above.

## Useful phrases
| You say | Claude does |
|---|---|
| "next task" or `/kitchen:next-task` | Reads state, proposes the next open task as a plan |
| "status" or `/kitchen:status` | Summarises where the project stands |
| "close out" or `/kitchen:close-out` | Runs step 6 now |
| `/kitchen:manager` | Makes this session the manager: one session per task |
| "idea: …" | Adds it to `milestones/BACKLOG.md` |
| "why is X like this?" | Checks `DECISIONS.md` first |

## Task IDs
`Mxx-Tyy`: milestone number, task number. New tasks found mid-milestone get the next free number; never renumber.
