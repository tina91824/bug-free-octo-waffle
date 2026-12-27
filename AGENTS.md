# Agosto project guidance

Agosto is a personal blog built with Publii. The generated site is in `preview/`; Publii inputs and the Simple theme are in `input/`.

## Workflow

- At the start of every work round, check and use the relevant Superpowers skill, Impeccable guidance, and the user's AntiSlopUI skill: https://github.com/Vanszs/AntiSlopUI/blob/main/SKILL.md. Keep using them throughout the work; follow each skill's scope and workflow.
- For every frontend or visual change, apply the AntiSlopUI design and accessibility contract, read its current guidance, and inspect the rendered result when local tooling allows it.
- Apply AntiSlopUI's color, typography, layout, copy, motion, accessibility, and pre-delivery audit contract. Report each audit item as PASS, FAIL, N-A, or UNVERIFIED with evidence; never mark an unmeasured item PASS.
- Keep AntiSlopUI paired with Superpowers and Impeccable on every UI work round. If its remote references or research tools are unavailable, use the skill's authored defaults and record the unavailable step.
- Keep the site personal, readable, lightweight, and responsive. Preserve the user's supplied visual references and real content.
- Do not invent posts, author details, dates, or personal claims. Use clearly labeled placeholders only when needed.
- Make changes in the source that owns the behavior. If editing generated `preview/` files directly, say so because a later Publii export may replace them.
- Keep all controls and links meaningful, keyboard accessible, and legible on mobile.

## Project notes

- The local preview URL is `http://127.0.0.1:3000/agosto/`.
- Impeccable's engine was unavailable in this environment during the initial setup; its `concept-seed` command could not run because installing the engine needs network access and writes outside the workspace.
