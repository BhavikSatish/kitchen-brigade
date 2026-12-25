# kitchen-brigade

A Claude Code plugin, **`kitchen`**, for a plan-first way of working with Claude on any project: Unity, Unreal or Godot games, web apps, or non-code work like writing and research.

## On 0.4.2 or older? Update once by hand
Versions before 0.5.0 can't tell you about updates, so you need to do this one yourself. From 0.5.0 on, Claude asks you when there is a new version. To see your version, run `claude plugin list` in a terminal.

**Let Claude do it.** Open Claude Code in a project that uses the plugin and paste this:
```
Update my kitchen plugin (kitchen@kitchen-brigade) and nothing else. From this project's folder, run these one at a time, and stop and show me the error if one fails:
1. git -C "$HOME/.claude/plugins/marketplaces/kitchen-brigade" fetch --unshallow
   (if it says the repository is already complete, that is fine: carry on)
2. claude plugin marketplace update kitchen-brigade
3. claude plugin update kitchen@kitchen-brigade
Don't update, remove or reinstall any other plugin or marketplace. Then tell me the old and new version, and remind me to start a new session.
```

**Or do it yourself.** In PowerShell, or a macOS or Linux terminal, from the project's folder:
```
git -C "$HOME/.claude/plugins/marketplaces/kitchen-brigade" fetch --unshallow
claude plugin marketplace update kitchen-brigade
claude plugin update kitchen@kitchen-brigade
```

Then start a new session: the new version loads there. If you installed the plugin in several projects, run only the last command in each of the others. If the update is refused, see [Update or remove](#update-or-remove).

## What you get
- **Plan first.** Every request is planned with you and approved before anything is built.
- **Docs that carry the state.** `CLAUDE.md` plus `docs/`: current state (rewritten after every change), milestones with task IDs like `M02-T03`, a numbered decision log, a monthly append-only history, and real-world facts with cited sources. A new session reads `docs/CURRENT_STATE.md` and `docs/VISION.md` and carries on where the last one stopped.
- **A vision that is never lost.** `docs/VISION.md` holds what the project is meant to be. When it grows, it splits into pages for art, design, code, or a single level or boss, without dropping a word, and Claude reads the pages that fit each task. Plans that go against it are flagged before anything is built.
- **A close-out after every change.** Save what was only said in the chat. Tick the task, update state, history and decisions, commit with the task ID, and ask before pushing.
- **A kitchen brigade of subagents:**

| Role | Model | Job |
|---|---|---|
| Head Chef | your main session | plans with you, hands out tickets, verifies, commits |
| `sous-chef` | Opus | read-only reviewer and design second opinion |
| `cook` | Sonnet | one well-defined ticket: code + tests, or cited research |
| `prep` | Haiku | repetitive, clearly defined work |

- **Built to save tokens:** every turn re-reads the whole conversation, so Claude offers a fresh session when it gets long, looks up facts in a long document or PDF without reading it whole (for design and planning it does read the whole document), and shows a reviewer the whole change in one result. The Cook carries only the tools it uses.
- **Nine skills:**

| Command | Does |
|---|---|
| `/kitchen:kickoff [idea]` | Interviews you, plans milestones with you, writes `CLAUDE.md` + `docs/` and a Project profile for your stack, offers version control setup |
| `/kitchen:join` | Joins you to a team project: your personal notes, your row, the next free task |
| `/kitchen:next-task [ID]` | Proposes the next task as a plan for you to approve |
| `/kitchen:close-out [ID]` | Runs the close-out and saves the change, then asks before sharing |
| `/kitchen:status` | Where the project stands, in a few lines |
| `/kitchen:manager` | Optional: makes this session a manager that runs each task in its own session, one at a time (Claude desktop app; elsewhere it gives you text to paste) |
| `/kitchen:brigade` | Who does what: when the Chef hands off, ticket format, review by risk |
| `/kitchen:update` | Updates this plugin, or changes its update reminders |
| `/kitchen:help` | One-screen cheat sheet: the loop, the commands, what to say |

## Before you install
Read a plugin before you install it: plugins run with your permissions. This one is Markdown (three agents and nine skills in [`plugins/kitchen/`](plugins/kitchen/)) plus five scripts. `run-tests.ps1` is a template that kickoff copies into Unity projects to run their tests headless; the plugin itself never runs it. `update-check.js` runs when a session starts: it reads this plugin's version number from GitHub and sends nothing about you or your project. After "No, don't ask again" it stops contacting GitHub. `session-watch.js` runs on each message: it reads the size of the current conversation from Claude Code's own file on your machine and sends nothing anywhere. `read-doc.js` and `review-diff.js` only read files when Claude calls them. No MCP servers. The `sous-chef` reviewer is told never to change anything, but it has shell access (it needs `git diff`), so that is an instruction, not a lock. On Windows, kickoff and `/kitchen:join` write a per-machine `.claude/settings.local.json` that removes the Bash tool and keeps the PowerShell tool on, so Claude and its agents run commands and tests through PowerShell. It removes a tool; it is not a sandbox.

## Install
In Claude Code:
```
/plugin marketplace add BhavikSatish/kitchen-brigade
/plugin install kitchen@kitchen-brigade
```

## First steps
1. Open Claude Code in your project folder, new or existing.
2. Run `/kitchen:kickoff a cozy farming game in Godot 4` (or whatever you are making). Answer the questions and approve the plan.
3. Each session: say "next task", approve the plan, review what Claude built, then "close out".

Tip: run the main session on your strongest model at high effort; it is the Head Chef. Forgot how it works? `/kitchen:help`.

**Working with others:** tell kickoff it's a team project. It adds `docs/TEAM.md` (sync first, claim tasks with `@name`, conflict-safe docs, file locks) and writes a `.claude/settings.json`; when a teammate opens and trusts the folder, the kitchen marketplace is registered for them. They run `/plugin install kitchen@kitchen-brigade` once, then `/kitchen:join`, which keeps their personal preferences in their own `CLAUDE.local.md` (never shared).

## Stacks
Every stack-specific detail (opening the editor or dev server, test command, what only one agent may use at a time, version control commands) lives in the **Project profile**, `docs/PROJECT_PROFILE.md`, which `CLAUDE.md` points to. Claude reads it once per session and hands agents only the lines their ticket needs, so `CLAUDE.md` (loaded on every turn and by every agent) stays short. Projects made before 0.4.0 keep the profile inside `CLAUDE.md`; that still works. Unity comes with a profile proven on a real Unity 6 project on Windows. For any other stack, kickoff researches a draft and marks each line *to verify*; milestone M00 checks them on your machine.

**Version control:** tested with git (GitHub). Other tools (Perforce, Diversion, Unity Version Control…) aren't tested with this plugin yet; kickoff can draft their commands from their docs, each marked *to verify*.

## Update or remove
When a newer version exists, Claude asks you once at the start of a session:
- **Yes, update**: updates this plugin and nothing else. The new version loads in your next session.
- **Remind me in 24 hours**, or **Remind me later** and you say when.
- **No, don't ask again**: it never asks again, for any version.

Run `/kitchen:update` to update whenever you like, whatever you answered. What changed is in [CHANGELOG.md](CHANGELOG.md).

Good to know:
- **From 0.4.2 or older**, update once by hand: [see the steps](#on-042-or-older-update-once-by-hand).
- **If an update is refused**, reinstall: `claude plugin marketplace remove kitchen-brigade` (without `--scope`, or the old copy stays), then the two commands under [Install](#install). This uninstalls the plugin from every project, so install it again in each one.
- "No" and reminders count for all your projects. "Yes" updates the project you are in; others ask when you open them.
- The scripts need [Node.js](https://nodejs.org) 20 or newer. Without it you aren't asked about updates or long conversations, and Claude reads documents and changes the ordinary way. `/kitchen:update` still works for updating.
- Updates change the plugin, not the files kickoff already copied into your project. The changelog says when to edit those by hand.
- Uninstalling the plugin everywhere also clears your answer.

To remove it: `/plugin uninstall kitchen@kitchen-brigade`.

## Changing the plugin
1. Edit the files under `plugins/kitchen/`.
2. Run `node tests/update-check.test.js`, `node tests/tools.test.js` and `claude plugin validate plugins/kitchen --strict`.
3. Try it in a real session: `claude --plugin-dir plugins/kitchen`.
4. Add the release to `CHANGELOG.md`, including what existing projects should edit by hand.
5. Bump `version` in `plugins/kitchen/.claude-plugin/plugin.json`, then push. The new version number is what makes Claude ask users to update, so a push without it disturbs nobody.

**Adding a tool:** `node scripts/agent-report.js <project folder>` shows where the tokens went in a real project (counts only, on your machine). Add a tool only when several runs show the same repeated work, give it one small test, and remove it if later reports show it unused.

To undo a bad release, revert it and bump the version again: users are only offered higher numbers.

## License
MIT
