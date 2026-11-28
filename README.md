# Dang Hoang | Data Science & ML Portfolio

**Live site:** https://danghoang2605-ds-ai.github.io/dang-hoang-portfolio-2026/

Personal portfolio for Dang Hoang, Data Science & Mathematics at the University of Georgia. Plain HTML, CSS, and JavaScript on GitHub Pages. No build step.

## What's on the page

The site is drawn as a coastal nautical chart (Dang's Vietnamese name, Hải Đăng, means lighthouse). Day = paper chart, night = ECDIS night palette. See `DESIGN.md`.

- **Chart hero**: depth contours generated from a seeded noise field (d3-contour, bundled in `assets/vendor/`), soundings, a compass rose, a light flashing its real characteristic (Fl W 4s), a beam that follows the pointer, and a live lat/long readout centred on Athens, GA.
- **The keeper**: a lighthouse companion docked in the corner. It comments on the section you're in, gives a tour, gives hints, and tracks the buoy hunt.
- **Scenes**: every section is a place on the voyage (open water, Helene storm coast, the Hà Nội to Athens crossing, harbour at dusk, an aquifer underground, a night beach).
- **Buoy hunt and chest**: five hidden buoys. Lighting all five fires flares and opens the keeper's chest: a postcard with your name (PNG download), the Harbour run mini game, and a letter that unlocks once you send a message.
- **Sections in chart language**: Soundings (numbers), Charted work (project insets), Track (experience, drawn as you scroll), Light list (awards), Legend (skills), Message in a bottle (contact).
- **English / Tiếng Việt** (`?lang=vi`), **presentation mode** (`P`), **search** (`/` or `Ctrl/⌘ K`), case studies with demos, project dialogs with shareable links like `#p/orion`.

## Updating content

- English content: `assets/js/data.js`. Vietnamese content and all interface text: `assets/js/i18n.js` (anything missing there falls back to English).
- Skill names in a project's `skills` list must match the names in `skills` for the explorer to link them.
- Project images go in `assets/img/<img>.webp`; a project with no image gets a drawn placeholder.

**Contact form setup (one time):** send yourself a test message from the live site. FormSubmit emails an activation link to danghai.hoang.work@gmail.com; click it, and every later message arrives in your inbox.

## Tests

```bash
python3 -m http.server 8765 &
node tests/site.test.js   # needs Playwright
```

The suite (110 checks) covers dead links, broken images, junk text like `undefined`, both languages, the chart, the keeper and buoy hunt, every case page and demo, presentation mode, the form (with the network mocked, so tests never send email), keyboard use, and the phone layout.
