# Dang Hoang | Data Science & ML Portfolio

**Live site:** https://danghoang2605-ds-ai.github.io/dang-hoang-portfolio-2026/

Personal portfolio for Dang Hoang, Data Science & Mathematics at the University of Georgia. Plain HTML, CSS, and JavaScript on GitHub Pages. No build step.

## What's on the page

- **English / Tiếng Việt**: the language button switches the whole site. Share a Vietnamese link with `?lang=vi`.
- **Presentation mode** (`P` or the screen icon): full screen, ↓ scrolls through a section, → jumps to the next, Esc exits.
- **Case studies** (`case.html?p=<id>`): problem, what I built, results, role, tools. Interactive demos on two of them: the fallen-tree pipeline stepper and frustum volume calculator, and the DataFest chart with a table view.
- **Search** (`/` or `Ctrl/⌘ K`): projects, roles, skills, and actions (copy email, resume, language, theme, present).
- **Project details** open in a dialog with previous/next and a shareable link like `#p/orion`.
- **Skills explorer**, **linked numbers**, experience filter, light and dark themes.
- **Contact form** sends straight to email through FormSubmit.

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

The suite (85 checks) covers dead links, broken images, junk text like `undefined`, both languages, every case page and demo, presentation mode, the form (with the network mocked, so tests never send email), keyboard use, and the phone layout.
