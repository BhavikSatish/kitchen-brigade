---
name: kickoff
description: Start a project with the kitchen-brigade method - interview the user, plan milestones together, and scaffold CLAUDE.md plus docs/ (state, workflow, decisions, milestones, history, reference) with a Project profile for the stack. Run once per project.
argument-hint: "[what you want to build, in a sentence]"
disable-model-invocation: true
---

# Kickoff

Set up this project for the kitchen-brigade way of working. You are the **Head Chef**: the user decides; you ask, plan and write.
Templates: `${CLAUDE_SKILL_DIR}/templates/` · Unity profile: `${CLAUDE_SKILL_DIR}/profiles/unity.md`

The user's idea: $ARGUMENTS

## Rules for this skill
- Plan first: write nothing until the user approves the plan (step 4).
- Don't ask what the user already told you, here or earlier in the conversation.
- Never overwrite a file. If `CLAUDE.md` or `docs/` exists, read it, tell the user, and plan a merge (add sections, keep their content).
- Never create a remote repository or share (push, submit) without the user's yes.
- Plain English, short sentences: the docs are read by the user and by every future session.

## 1. Look around
Read what is there: root files, any README, `CLAUDE.md`, `docs/`, project or package files, version control status. Note the stack you can see.

## 2. Interview
Use AskUserQuestion, at most 4 questions per round, 2–3 rounds. Cover:
1. **Goal**: what it is, who it is for, what "done" looks or feels like.
2. **Quality bar**: throwaway prototype, hobby, something to release, or as real as possible. What wins when quality and speed conflict?
   **Vision**, for `docs/VISION.md`: the experience in their words, the 3–5 things that matter most in order, what it must *not* become, where it goes later, and works to learn from. Ask about these in a round of their own, and note any detail about a level, character, system or look. Write only what the user said; mark gaps *open*.
3. **Stack**: engine, framework or tools and versions, operating system, or "help me choose".
4. **Who does what**: what the user does (decide, review, playtest, write, draw…) and what Claude does.
5. **Real-world facts**: does it depend on facts that must be right (data, rules, specs, prices)? Those get cited sources in `docs/reference/`.
6. **Stations**: anything only one agent may use at a time (an editor, a dev server, a device, a database, a browser profile).
7. **Version control and team**: which tool (git, e.g. with GitHub, is the tested default; other tools aren't tested with this plugin yet), an existing repo or server, and the host. Solo or team? For a team: who else, and who approves plans and reviews changes. (Sharing always needs the user's yes.)

## 3. Plan milestones together
Propose `M00 Foundation` (version control, the profile verified, a first build/test loop that works), then `M01…Mnn`, each with a **Goal** and **Done when**. Give M00 and M01 tasks with IDs `Mxx-Tyy`. Later milestones get only a goal for now; their tasks come when they start. Ideas that don't fit go to the backlog. Revise with the user until they approve.

## 4. Profile and file plan
Write the **Project profile**. It goes into `docs/PROJECT_PROFILE.md`, not `CLAUDE.md`: CLAUDE.md is loaded on every turn and by every agent, while the profile is read once per session and handed to agents line by line in tickets.
- **Unity**: read `profiles/unity.md` and fill in its `<placeholders>` (detect or ask for the editor version and path). Keep the rest as written; it is proven on a real project.
- **Shell**: on Windows, write every command and test in the profile for the PowerShell tool, never Bash, and say so under Stack. Commands and scripts run directly in the tool (`& .\tools\script.ps1`), never through a second shell (`powershell`, `pwsh`, `cmd`). List the **PowerShell-only settings** in the file plan; step 5 writes them to `.claude/settings.local.json` (per machine, not shared):
  ```json
  { "env": { "CLAUDE_CODE_USE_POWERSHELL_TOOL": "1" }, "permissions": { "deny": ["Bash"] } }
  ```
  The deny removes the Bash tool from the main session and every agent; denying Bash also turns PowerShell off unless the `env` line is there. It removes a tool, it is not a sandbox: the rule above, not the setting, keeps commands out of a second shell.
- **Any other stack**: write the same headings: Stack · Opening and closing · Build and test · Where things go · Stations · Version control · Known traps. Research them yourself, or give the research to the `kitchen:cook` agent as a ticket. Mark every line you haven't run on this machine *to verify*, and add an M00 task to verify it.
- **Version control**: for git, copy `profiles/git.md` into the profile and fill it in. Any other tool isn't tested with this plugin yet: say so, research the same lines with sources, and mark every one *to verify*.
- **Non-code work** (writing, research, design): name the tools and files instead, and leave out headings that don't apply.

Then show the plan in one message: the vision in full, milestones, profile, files to create (step 5), first decisions. Use plan mode if available. Wait for approval.

## 5. Scaffold
Copy each template, replace every `{{PLACEHOLDER}}`, delete the template comments (`<!-- … -->`).

| Template | Goes to |
|---|---|
| `templates/CLAUDE.template.md` | `CLAUDE.md` |
| `templates/docs/PROJECT_PROFILE.md` | `docs/PROJECT_PROFILE.md` with the profile from step 4 |
| `profiles/run-tests.ps1` | `tools/run-tests.ps1`, Unity projects only |
| PowerShell-only settings (step 4 "Shell") | `.claude/settings.local.json`, Windows only. Merge: add `"Bash"` to any existing `permissions.deny` list, keep every other key; if `CLAUDE_CODE_USE_POWERSHELL_TOOL` is already set to another value, ask first. Check version control ignores the file. Tell the user it applies from the next session. |
| `templates/docs/README.md` | `docs/README.md` with the milestone table |
| `templates/docs/VISION.md` | `docs/VISION.md`, following its own "How this grows" rules if the user already described parts in depth |
| `templates/docs/WORKFLOW.md` | `docs/WORKFLOW.md`, Roles from "who does what" |
| `templates/docs/CURRENT_STATE.md` | `docs/CURRENT_STATE.md` |
| `templates/docs/DECISIONS.md` | `docs/DECISIONS.md` |
| `templates/docs/milestones/M00-foundation.md` | `docs/milestones/M00-foundation.md` |
| (same format as M00) | one `docs/milestones/Mxx-short-name.md` per milestone |
| `templates/docs/milestones/BACKLOG.md` | `docs/milestones/BACKLOG.md` |
| `templates/docs/history/README.md` | `docs/history/README.md` |
| (entry format in that README) | `docs/history/YYYY-MM.md` with the first entry, `Kickoff · Project plan and docs` |
| `templates/docs/TEAM.md` | `docs/TEAM.md`, team projects only, with "Who is who" filled in |
| `templates/CLAUDE.local.template.md` | `CLAUDE.local.md` for the user running kickoff, team projects only |
| `templates/docs/reference/README.md` | `docs/reference/README.md`. Only if the project has real-world facts; otherwise drop its row from `docs/README.md` and its rule from `CLAUDE.md`. |

Team: add a `## Who is on what` section (table: Person · Task · Since) to `docs/CURRENT_STATE.md`, and the TEAM.md row to `docs/README.md`.

Log the first decisions in `docs/DECISIONS.md`: D-001 goal and quality bar, D-002 the stack, D-003 this way of working, plus any other choice from the interview. Each gets why and what was rejected.

Check that every relative link in the new files points to a file that exists.

## 6. Version control
Offer, don't assume: set up version control as the profile says (git: `git init`, ignore and large-file rules), and save a first change `M00: kickoff - CLAUDE.md and docs`. Team: add `CLAUDE.local.md` to the ignore rules first. Tick any M00 task this finishes before saving. A remote or server only with the user's explicit yes. Never share (push, submit) without their yes.

## 7. Team setup (always ask; optional)
Ask with AskUserQuestion. Don't skip the question, and don't write the file without a yes. Explain in one line: the file is only useful if other people will work in this project, or if the user wants this project to always open on the Head Chef model. A solo user can say no, and nothing else changes. For a team project, recommend yes.
If yes, write `.claude/settings.json`. It is shared through version control, unlike `.claude/settings.local.json`. Merge into an existing file and never change a key the user has set without asking. Include `model` / `effortLevel` only if the user wants the Head Chef default:
```json
{
  "model": "opus",
  "effortLevel": "high",
  "extraKnownMarketplaces": {
    "kitchen-brigade": { "source": { "source": "github", "repo": "BhavikSatish/kitchen-brigade" } }
  },
  "enabledPlugins": { "kitchen@kitchen-brigade": true }
}
```
Tell the user that collaborators accept the folder's trust dialog, then run `/plugin install kitchen@kitchen-brigade` once.

## 8. Hand over
In a few lines: what was created; that every session starts by reading `docs/CURRENT_STATE.md` and `docs/VISION.md`; that `/kitchen:next-task` proposes the first task. Recommend running the main session (the Head Chef) on the strongest model at high effort. Team: teammates install the plugin, then run `/kitchen:join`.
