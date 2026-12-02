---
world: night-sea-lighthouse
modes: { dark: night, light: dusk }
---
# Design system: the sea at night

One world. A real-time WebGL sea sits behind the whole page (`assets/js/ocean.js`, Three.js 0.170 bundled in `assets/vendor/`). Dang's name, Hải Đăng, means lighthouse; the lighthouse stands on a headland, its beam sweeping the water. The page floats on the sea.

## Scene
- **Sky**: shader gradient, sun (dusk) or moon (night) with halo, procedural stars that twinkle and fade at the horizon.
- **Sea**: 4 directional waves in the vertex shader; Fresnel sky reflection, glitter path, the lighthouse beam raking the swell, fog into the horizon.
- **Lighthouse**: red/white banded tower on low-poly rocks, lantern with glow sprite and point light, two additive cones as the beam (one turn / 12 s).
- **Buoys**: five red buoys ride the same wave function as the shader. Clicking one (in 3D, or its tracking button) lights it. All five = the keeper's chest.
- **Camera**: flies a Catmull-Rom path as you scroll, eased (no jumps), with a little pointer parallax.
- **Day/night**: the theme switch blends dusk and night palettes over ~1 s.
- **Touch the water**: clicking or tapping open water sends out a ripple ring (up to four at once, in the vertex shader); the cursor becomes a hand over a buoy.
- **Pause**: the pause button in the nav stills the sea in place (its own clock, so nothing rewinds) and is remembered; required for continuously moving content (WCAG 2.2.2).
- **First paint**: the page background is the same sky gradient as the scene and the canvas fades in after its first frame, so there is no black flash.
- **Phones**: the hero keeps to name, line and actions so the lighthouse shows between them.
- **Performance**: adaptive quality steps resolution (100/80/62/50%) and then 30 fps if frames run slow; rendering pauses when the tab is hidden or a dialog covers the page. No WebGL: a static night gradient and plain buoy buttons.

## Colour
| Token | Value | Role |
|---|---|---|
| `--night` | #070b12 | page ground under the sea |
| `--card` / `--card-hi` / `--card-solid` | rgba(10,15,24,.80) / rgba(16,23,35,.92) / #0d131d | surfaces floating on the sea |
| `--ink` | #f1ebdd | sand-white type |
| `--muted` / `--faint` | #c3bcae / #958f84 | secondary type |
| `--lamp` | #ffc967 | the lighthouse lamp: the only accent (primary action, selection, lit things) |
| `--line` / `--line-2` | sand at 11% / 24% | hairlines |
| `--sea` / `--red` / `--green` | #7fb2c2 / #ef6a70 / #79d6a3 | chart second series, errors, status |

## Type
- **Bodoni Moda** for display (name, headings, numbers, italics for captions). Optical size pinned to `opsz 22` so hairlines survive 1x screens and projectors.
- **Be Vietnam Pro** for body and UI.
- **Nothing You Could Do** (handwriting) for exactly two marks: the hero note "Hải Đăng means lighthouse" with its self-drawing arrow toward the lighthouse, and the signature at the end of About. Keep it to marks a person would actually write; never body text.

## Surfaces and motion
- Projects without a picture get a lamp-lit night plate with a large italic plate number.
- Lamp light: on hover, a soft gold glow follows the pointer across cards.
- Cards: one hairline, radius 20, three-layer shadow. No blur over the moving sea except the nav (performance).
- Pills for every control; press scales to .97, hover lifts 1px.
- Inertial scroll (Lenis) with every programmatic scroll routed through it; content eases in once (opacity, rise, blur); numbers count up; dialogs materialize; the nav indicator glides; day/night spreads as a circle from the switch.
- Everything stops under `prefers-reduced-motion`; `prefers-reduced-transparency` makes glass solid.
