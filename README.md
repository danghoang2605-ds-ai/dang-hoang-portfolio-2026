# Dang Hoang | Data Science & ML Portfolio

**Live site:** https://danghoang2605-ds-ai.github.io/dang-hoang-portfolio-2026/

Personal portfolio for Dang Hoang, Data Science & Computer Science (AI) at the University of Georgia. Plain HTML, CSS, and JavaScript on GitHub Pages. No build step.

## What's on the page

A real-time 3D sea (WebGL, Three.js) sits behind the whole site: a lighthouse on a headland with a sweeping beam (Dang's Vietnamese name, Hải Đăng, means lighthouse), waves, stars, dusk or night. Scrolling flies the camera across the water. See `DESIGN.md`.

- **Buoy hunt**: five red buoys float on the sea. Click them in the scene to light them. All five fire flares and open the keeper's chest: a postcard with your name (PNG), the Harbour run mini game, and a letter that unlocks once you send a message.
- **The keeper**: a lighthouse companion in the corner that talks about the section you're in, gives a tour and hints.
- **Sections**: Six numbers, Selected work, Experience, About (with awards), Logbook (photos), Skills, Write to me (contact).
- **Presentation mode** (`P`), **search** (`/` or `Ctrl/⌘ K`), case studies with demos, project dialogs with shareable links like `#p/orion`.
- **Touch the water** and it ripples; the **pause button** in the menu stills the sea (and remembers).
- **Smooth on weak machines**: the sea lowers its own resolution and frame rate if frames run slow, pauses when hidden, and falls back to a static night sky without WebGL.

## Updating content

- Project, role and award content: `assets/js/data.js`. Interface text (headings, buttons, the keeper's lines, the letter): `assets/js/i18n.js`.
- Skill names in a project's `skills` list must match the names in `skills` for the explorer to link them.
- Project images go in `assets/img/<img>.webp`; a project with no image gets a lamp-lit plate cover. A project with a `flow` field and no `img` shows a small process diagram instead (used for the FPT and Dutta Lab work). Set `featured: true` to put a project in the top row and `lead: true` on the one that should run full width; `role`, `approach` and `results` print on the featured cards.
- Full-size source images live in `originals/`; the site never loads them.
- Logbook photos go in `assets/img/gallery/<src>.webp` and are listed in `gallery` in `data.js` with their size, alt text and caption. `fp` sets the crop focus (CSS `object-position`) for photos that don't fit 4:3.

**Contact form setup (one time):** send yourself a test message from the live site. FormSubmit emails an activation link to danghai.hoang.work@gmail.com; click it, and every later message arrives in your inbox.

## Tests

```bash
python3 -m http.server 8765 &
node tests/site.test.js   # needs Playwright
```

The suite (~125 checks) covers dead links, broken images, junk text like `undefined`, the 3D sea, the keeper and buoy hunt, the photo viewer, every case page and demo, presentation mode, the form (with the network mocked, so tests never send email), keyboard use, and the phone layout.
