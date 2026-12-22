# Decisions

Newest at the bottom. One heading per decision, `## D-nnn · date · title`, then the decision, why, and the alternatives rejected.

---

## D-001 · {{DATE}} · {{GOAL_TITLE}}
{{GOAL_DECISION}} <!-- the goal and the quality bar; what wins when they conflict -->

## D-002 · {{DATE}} · Stack: {{STACK}}
{{STACK_DECISION}}
Rejected: {{STACK_REJECTED}}

## D-003 · {{DATE}} · Plan-first and the kitchen brigade
Every request is planned with the user and approved before anything is built. Work is split across a brigade of subagents from the `kitchen` plugin: the main session is the **Head Chef** (plans, tickets, integration, verification, close-out, commits); **Sous Chef** (Opus, read-only reviewer and source checker); **Cook** (Sonnet: one well-defined ticket, or cited research); **Prep** (Haiku: defined repetitive work). Docs carry the state between sessions, a close-out follows every change, and nothing is pushed without the user's yes. Rules in `docs/WORKFLOW.md`.
