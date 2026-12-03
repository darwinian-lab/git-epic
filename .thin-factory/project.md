# Project

What this Project builds and why. Every Step agent reads this after `AGENTS.md`. `AGENTS.md` says how to work in the code; this file says what to build and why, so don't repeat `AGENTS.md` here.

## Product context

Developers with a public GitHub history. git-epic turns that history into an animated cinematic SVG, "The Epic of `<handle>`", that they embed in their profile README.

## Priorities

1. Same input, same SVG: deterministic output, no regressions in what already renders.
2. Finish the visual-system stages in `plans/008/stages.md`.
3. Generator page (`plans/000/stages.md`, Stage 6).
4. Name, domain, launch (`plans/000/stages.md`, closing stage).

## Anti-goals

- No LLM calls anywhere. All generation is mechanical.
- No server-driven animation. It is baked in as SMIL.
- No epics for repos or organizations, only users.
- No video, GIF or MP4 export.
- No theme, color or size parameters, and no light mode.
- No localization.
- No auth or private data. Public GitHub data only.
- No viewer personalization, cross-user features or leaderboards.
- No analytics, tracking or view counts.
- No editing, hiding or reordering chapters.

## Ready bar additions

- A link to the spec section or plan phase it implements (`plans/…`), when one exists.
- For behavior changes, the failing test it starts from: what input should produce what output.
- For visual changes, the fixture to render and what the SVG should show.
