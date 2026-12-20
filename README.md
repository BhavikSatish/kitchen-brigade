# kitchen-brigade

A Claude Code plugin, **`kitchen`**, for a plan-first way of working with Claude on any project: Unity, Unreal or Godot games, web apps, or non-code work like writing and research.

## What you get
- **Plan first.** Every request is planned with you and approved before anything is built.
- **Docs that carry the state.** `CLAUDE.md` plus `docs/`: current state (rewritten after every change), milestones with task IDs like `M02-T03`, a numbered decision log, a monthly append-only history, and real-world facts with cited sources. A new session reads `docs/CURRENT_STATE.md` and carries on where the last one stopped.
- **A close-out after every change.** Tick the task, update state, history and decisions, commit with the task ID, and ask before pushing.
- **A kitchen brigade of subagents:**

| Role | Model | Job |
|---|---|---|
| Head Chef | your main session | plans with you, hands out tickets, verifies, commits |
| `sous-chef` | Opus | read-only reviewer and design second opinion |
| `cook` | Sonnet | one well-defined ticket: code + tests, or cited research |
| `prep` | Haiku | repetitive, clearly defined work |

- **Seven skills:**

| Command | Does |
|---|---|
| `/kitchen:kickoff [idea]` | Interviews you, plans milestones with you, writes `CLAUDE.md` + `docs/` and a Project profile for your stack, offers version control setup |
| `/kitchen:join` | Joins you to a team project: your personal notes, your row, the next free task |
| `/kitchen:next-task [ID]` | Proposes the next task as a plan for you to approve |
| `/kitchen:close-out [ID]` | Runs the close-out and saves the change, then asks before sharing |
| `/kitchen:status` | Where the project stands, in a few lines |
| `/kitchen:brigade` | Who does what: when the Chef hands off, ticket format, review by risk |
| `/kitchen:help` | One-screen cheat sheet: the loop, the commands, what to say |

## Before you install
Read a plugin before you install it: plugins run with your permissions. This one is Markdown (three agents and seven skills in [`plugins/kitchen/`](plugins/kitchen/)) plus one PowerShell template, `run-tests.ps1`, which kickoff copies into Unity projects to run their tests headless; the plugin itself never runs it. No hooks, no MCP servers. On Windows, kickoff and `/kitchen:join` write a per-machine `.claude/settings.local.json` that removes the Bash tool and keeps the PowerShell tool on, so Claude and its agents run commands and tests through PowerShell. It removes a tool; it is not a sandbox.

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
To get a newer version, remove the marketplace and add it again. A plain `/plugin marketplace update` is refused for this repo right now (a Claude Code safety check can't confirm it; see below). Removing the marketplace also uninstalls the plugin, so install it again:
```
/plugin marketplace remove kitchen-brigade
/plugin marketplace add BhavikSatish/kitchen-brigade
/plugin install kitchen@kitchen-brigade
```
Two things to know:
- **It uninstalls the plugin from every project**, not just the one you are in. Install it again in each project that uses it: in a terminal, from that project's folder, run `claude plugin install kitchen@kitchen-brigade --scope project`.
- **From a terminal, run the remove without `--scope`** (`claude plugin marketplace remove kitchen-brigade`). With `--scope user` the old copy stays on disk, and the add quietly reuses it, so you keep the old version. Check the result with `claude plugin details kitchen@kitchen-brigade`.

To remove it: `/plugin uninstall kitchen@kitchen-brigade`.

Why: this repo uses git's newer SHA-256 format. Installing works, but Claude Code's update check doesn't confirm such repos yet. If you see an "SSH host key" message during an update, it's the fallback attempt and can be ignored.

## Changing the plugin
Edit the files under `plugins/kitchen/`, run `claude plugin validate plugins/kitchen --strict`, and bump `version` in `plugins/kitchen/.claude-plugin/plugin.json`. Installed copies only update when the version changes.

## License
MIT
