# {{PROJECT}} — Vision

What this project is meant to be. Claude reads this page once per session, before the first plan, and every page under [Pages](#pages) that fits the task.

## The experience
{{EXPERIENCE}} <!-- what it should feel like for the player, user or reader, in the user's own words -->

## Pillars
{{PILLARS}} <!-- numbered, 3–5, most important first: when two conflict, the higher one wins -->

## Not this
{{NOT_THIS}} <!-- one bullet each: what the project deliberately avoids, and why -->

## Direction
{{DIRECTION}} <!-- where it goes after the current milestones -->

## References
{{REFERENCES}} <!-- works to learn from, and what to take from each -->

## Pages
| Page | Covers | Read it when |
|---|---|---|
{{PAGE_ROWS}} <!-- | [vision/art.md](vision/art.md) | Style, colour, light, mood | Any art, level or UI look | ; leave the table empty if there are no pages yet -->

How this grows, so that nothing gets lost:
- **One page until it gets long.** At about 3,000 characters without this section, move the largest topic to `vision/<area>.md` (for a game: art, design, code, audio, story). Keep one summary line here and add a row above. That size is a signal to split, never a reason to shorten.
- **Pages split the same way**, into one page per level, boss, system or feature: `vision/<area>/<name>.md`, each with its own row above. A part described in depth gets its own page right away.
- **Moving is word for word.** Shorten and drop nothing.
- **Only the user changes the meaning.** Write down what they said; for anything Claude concludes, ask first. Log a changed meaning in `DECISIONS.md`. Gaps are marked *open*, never filled with a guess.
- **If pages disagree**, this page wins; ask the user.
