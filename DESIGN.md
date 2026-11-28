---
world: coastal-nautical-chart
modes: { day: paper chart, night: ECDIS night palette }
---
# Design system: the coastal chart

The site is a nautical chart drawn by Hải Đăng ("lighthouse"). Work is charted, not carded.

## Colour (by chart role)
| Token | Day | Night | Role |
|---|---|---|---|
| `--paper` / `--sea-0` | #f2f6f2 | #0b100f | deep water, page ground |
| `--sea-1` | #dcecef | #0f1c1d | shallow band, Soundings and Legend sections |
| `--sea-2` | #c3dfea | #122629 | shallower band, Contact section |
| `--sea-3` | #a3cde3 | #163036 | shallowest band |
| `--tidal` | #bfd3a4 | #1b281b | intertidal |
| `--land` / `--land-2` | #eddca5 / #f5ecd0 | #29251a / #16140f | land, cartouche, Track section |
| `--ink` | #17202b | #d3dccd | all type and rules |
| `--magenta` | #a8115f | #ec6bb0 | lights, notes, primary action, selection (the only accent) |
| `--red` / `--green` | #c0242e / #17703f | #ef6a70 / #5cc98a | buoys, status, errors |

## Type
- **Noto Serif Display** (width axis): headings at 87.5% width, the name in the cartouche at 62.5% width, italics for numbers, dates and captions.
- **Be Vietnam Pro**: body and UI. Designed by a Vietnamese foundry, so the diacritics in the Vietnamese version are first-class.

## Scenes (one per section, a voyage from day to night)
| Section | Scene | Sky | Type on it |
|---|---|---|---|
| Soundings | Open water: swell, a far sail, gulls | pale sea mist to shallow blue | ink |
| Charted work | Storm coast, Hurricane Helene: rain canvas, lightning, fallen trunks | slate to near-black | light |
| Track | The crossing Hà Nội to Athens: dawn sun, dotted route with a ship | dusk-blue into peach | ink |
| About | Harbour at dusk: town lights, lighthouse with sweeping beam | peach to plum | panel |
| Legend | Below the surface: soil, sand, gravel, aquifer with bubbles, clay, two wells | plum into the ground | panel |
| Message in a bottle | Night beach: twinkling stars, shooting star, crescent moon, bottle | night blue | light |

Sky elements are pinned to the top of a section and ground to the bottom (two SVG windows onto one 1440x900 space), so tall sections never stretch a scene. Canvases and loops only run while their section is on screen; everything stops under reduced motion. Night theme dims every scene and turns all type light.

## Components
- **Neatline frame**: 1px ink border + 4px inner gap + inner 1px line (`box-shadow: inset 0 0 0 4px <ground>, inset 0 0 0 5px var(--ink)`). Used on insets (projects), cartouche, keeper panel, dialogs, form, demos.
- **Chart hero**: canvas depth bands from a seeded noise field (`assets/vendor/d3-contour`), soundings, graticule; SVG ink layer with the light (Fl W 4s), beam and compass rose; live lat/long readout.
- **Soundings**: italic serif numbers on `--sea-1`.
- **Track**: magenta vessel track drawn on scroll through diamond position marks.
- **Light list**: awards as a numbered table.
- **Legend**: skills as chart-symbol keys (ring = unused, filled magenta = selected).
- **Buoys**: red can buoys, bobbing; lit = gold glow. Five hidden; all five open the keeper's chest (fireworks, postcard, Harbour run game). Sending a message unlocks the letter in the chest.
- **Keeper**: docked lighthouse button (blinking eyes, sweeping beams) + neatline panel.

## Motion
One authored moment: the chart "develops" (blur to sharp), the area name letters in, the cartouche is plotted. Then only living-chart motion: the light flashes its characteristic, the beam follows the pointer, the track draws on scroll, buoys bob. Everything is off under `prefers-reduced-motion`.

## Material and motion (v4)
- **Paper, not frames**: cards, panels, dialogs and the keeper are rounded paper (`--radius: 22px`) with one hairline (`--hair`) and a three-layer soft shadow (`--soft`, `--soft-hi` on hover). The old double neatline frames are gone.
- **Glass where things float**: the nav, the title block on the chart, the sounding tiles and segmented controls use `backdrop-filter` blur. `prefers-reduced-transparency` makes them solid.
- **Pills that answer the press**: buttons, chips, tags and tabs are pills; they lift on hover and scale to 0.97 on press.
- **Inertial scroll**: Lenis (bundled in `assets/vendor/`, MIT) on desktop pointers; touch keeps native momentum. `motion.js` routes every programmatic scroll through Lenis so jumps (tour, hints, search) never fight a glide.
- **Arrivals**: content eases in once as it scrolls into view (opacity, 32px rise, blur) with a short stagger; sounding numbers count up; dialogs materialize (blur + scale) instead of cutting in; the nav indicator glides between sections; day/night spreads as a circle from the switch (View Transitions).
- **Seamless voyage**: each scene's sky begins on the colour the previous scene ended on, and the chart fades into the open water.
- Everything above is off under `prefers-reduced-motion`.
