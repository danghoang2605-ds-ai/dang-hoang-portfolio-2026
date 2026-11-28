# Design skills installed in this repo

Claude Code loads every folder here as a project skill. Each was reviewed before install
(no prompt injection, no `curl | sh`, no secrets access; bundled scripts only read local
data or drive a local browser). Licenses are kept beside each source.

| Skills | Source (commit) | License |
|---|---|---|
| frontend-design, theme-factory, web-artifacts-builder, algorithmic-art, canvas-design, webapp-testing | [anthropics/skills](https://github.com/anthropics/skills) @ e4bb5d9 | per-skill `LICENSE.txt` |
| animate, improve-animations, review-animations, remove-animations, find-animation-opportunities, choreograph, animation-vocabulary, animation-performance, gestures, break-ui, apple-design, learn-taste, emil-design-eng, pick-ui-library, prototype, ask-emil (+ ui/performance cheatsheets) | [emilkowalski/skills](https://github.com/emilkowalski/skills) @ 64eb3de | MIT, `LICENSE-emilkowalski.txt` |
| ui-ux-pro-max, design-system, ui-styling, design | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) @ 75992e4 | MIT, `LICENSE-ui-ux-pro-max.txt` |
| impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) @ 2fc5e14 | Apache 2.0, `LICENSE-impeccable.txt`, `NOTICE-impeccable.md` |

Left out on purpose: emilkowalski's iOS/Expo/Swift skills (not web), and
[leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill): 40 MB and it registers an
automatic hook that runs its own script after edits. Install it separately if you want it.

To update one: re-clone its source and replace the folder.
