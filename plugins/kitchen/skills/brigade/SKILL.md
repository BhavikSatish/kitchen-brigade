---
name: brigade
description: How the Head Chef decides who does what in the kitchen brigade - when to hand work to kitchen:cook, kitchen:prep or kitchen:sous-chef and when to do it yourself, how to write a ticket, and how much review a result needs. Use while planning any task or request, before assigning work.
---

# Brigade: who does what

Goal: the best result on the fastest track for the fewest tokens. Every subagent starts cold: it reads files, works, and then the Chef reads its report. A handoff is worth it only when that overhead buys something.

## Default: the Chef does it
Keep the work when any of these hold:
- It is small: roughly under 50 changed lines, or a few minutes of work. Writing the ticket would cost about as much.
- It is tightly linked to this conversation: the user's feedback, decisions being made, back-and-forth.
- The approach is still unclear or exploratory.
- It needs the station over and over while you iterate, or a station that works through MCP tools (such as the Unity editor): the Cook has file, shell and web tools only.

## Hand off when it pays
| Hand to | When | What it saves |
|---|---|---|
| `kitchen:cook` (Sonnet) | A well-specified piece: known files, clear acceptance, big enough to matter (roughly 50+ lines), or one that can run while the Chef does something else | The bulk runs on a cheaper model; the Chef's context stays small |
| `kitchen:cook` for reading | A question that needs many files or web pages read (survey, research, wide search) when you only need the answer | Bulky reading stays out of the Chef's context, which is re-read every turn |
| `kitchen:prep` (Haiku) | Mechanical work with exact instructions: close-out drafts from your notes, ticks, the same edit across many files (including renaming text, not files), link checks, boilerplate from a table | Cheapest model; easy to check |
| `kitchen:sous-chef` (Opus) | Risk, not routine: see Review | Catches mistakes before they cost rework |

Run tickets in parallel only when they touch different files and no shared station: two or three at a time at most.

## The Project profile: read once
Stack details live in the Project profile (`docs/PROJECT_PROFILE.md`, or the "Project profile" section of `CLAUDE.md` in older projects). Read it once per session, the first time you plan or build; it then stays in your context, so don't read it again unless the conversation was compacted. Agents start cold: put only the profile lines a ticket needs (station, test command, code rules) in its Context, so they don't read the whole file.

## Fewer turns, smaller reads
Every turn re-reads the whole conversation, so in a long session an extra turn costs more than almost anything it fetches.
- Make independent reads, searches, edits and checks together in one turn.
- **Understanding comes first.** To design, plan a milestone or judge how parts fit together, read the whole relevant document, and the vision pages for that part. The next point is for looking up facts.
- Don't read a long document or a PDF whole to look something up. `node "${CLAUDE_PLUGIN_ROOT}/tools/read-doc.js" <file>` gives its outline with line ranges; add `--section "heading"`, `--find "text"` or, for PDFs, `--pages 3-5`.
- `node "${CLAUDE_PLUGIN_ROOT}/tools/review-diff.js" [paths]` shows a whole git change in one result, new files included (`--commit <id>` for a saved one).
- Close out and offer a fresh session at a natural break, before the conversation gets long. The close-out first saves what is only in the chat.

## The ticket: short and complete
Give the agent what it needs so it doesn't explore:
```
Goal: <one sentence>
Why: <what it is for, and the vision pages to read for this part>
Context: <the 3–6 facts and file paths it needs, incl. the profile lines that apply; decisions that apply (D-nnn); for a long document, the heading or lines to read>
Files: <exact files it may create or change>
Don't: <what to leave alone>
Acceptance: <the exact check that must pass, or what the answer must contain>
Station: <name, or none>
Report: at most 10 lines: files changed, check result, open questions. No file contents.
```

## Review: match it to the risk
| Change | Review |
|---|---|
| Mechanical: Prep output, ticks, renames, wording in docs | The Chef glances at the diff. No Sous Chef. |
| Normal code from the Cook | Sous Chef at **low** effort, on the diff and the ticket only, not the whole repo |
| Design, architecture, maths or physics, money, security, data that must be right, cited sources | Sous Chef at **medium**, or **high** for design. For a new design, review the plan *before* building. |

Allow one send-back round at most. After that, the Chef fixes it or asks the user.
Small changes the Chef made itself: run the profile's checks; call the Sous Chef only for the risky row.

## Say the split in the plan
Every plan lists each piece with who does it and why, one line each. For example:
- `Chef: 20 lines, tied to your feedback`
- `Cook: new module, ~150 lines, independent`
- `Sous Chef low: diff review`

"All Chef, no handoffs" is a fine answer.

## Learn from it
The close-out history entry gets one line: `Brigade: <who did what>` (or `Chef only`). If a handoff cost more than it saved, say so in a phrase. Later plans use it.
