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
- **Archivo** (width axis): expanded caps (`font-stretch:125%`, tracked) for area names, section titles and the cartouche name; normal width for UI.
- **Source Serif 4**: body text; italic for soundings, numbers, dates and "water" notes.

## Components
- **Neatline frame**: 1px ink border + 4px inner gap + inner 1px line (`box-shadow: inset 0 0 0 4px <ground>, inset 0 0 0 5px var(--ink)`). Used on insets (projects), cartouche, keeper panel, dialogs, form, demos.
- **Chart hero**: canvas depth bands from a seeded noise field (`assets/vendor/d3-contour`), soundings, graticule; SVG ink layer with the light (Fl W 4s), beam and compass rose; live lat/long readout.
- **Soundings**: italic serif numbers on `--sea-1`.
- **Track**: magenta vessel track drawn on scroll through diamond position marks.
- **Light list**: awards as a numbered table.
- **Legend**: skills as chart-symbol keys (ring = unused, filled magenta = selected).
- **Buoys**: red can buoys, bobbing; lit = gold glow. 5 hidden + 1 earned by contact.
- **Keeper**: docked lighthouse button (blinking eyes, sweeping beams) + neatline panel.

## Motion
One authored moment: the chart "develops" (blur to sharp), the area name letters in, the cartouche is plotted. Then only living-chart motion: the light flashes its characteristic, the beam follows the pointer, the track draws on scroll, buoys bob. Everything is off under `prefers-reduced-motion`.
