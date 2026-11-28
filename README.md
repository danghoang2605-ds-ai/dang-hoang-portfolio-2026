# Dang Hoang | Data Science & ML Portfolio

**Live site:** https://danghoang2605-ds-ai.github.io/dang-hoang-portfolio-2026/

Personal portfolio for Dang Hoang, Data Science & Mathematics at the University of Georgia. Plain HTML, CSS, and JavaScript on GitHub Pages. No build step.

## What's on the page

- **Search** (`/` or `Ctrl/⌘ K`): jump to any project, role, or skill, copy the email, open the resume, switch theme.
- **Project details** open in a dialog with previous/next (arrow keys) and a shareable link like `#p/orion`.
- **Skills explorer**: pick a tool to list every project and role that used it and highlight them on the page.
- **Numbers from the work**: each figure opens the project or role it came from.
- **Experience filter** (Industry / Research), light and dark themes, a contact form with inline validation.

## Updating content

Everything you'd edit lives in `assets/js/data.js`: experience, projects, skills, awards, leadership. Skill names in a project's `skills` list must match the names in `skills` for the explorer to link them. Project images go in `assets/img/<img>.webp`; a project with no image gets a drawn placeholder.

To get form messages in your inbox instead of opening the visitor's email app, paste a Formspree or Web3Forms endpoint into `FORM_ENDPOINT` in `assets/js/app.js`.

## Tests

```bash
python3 -m http.server 8765 &
node tests/site.test.js   # needs Playwright
```

The suite checks for dead links, broken images, junk text like `undefined`, every interactive feature, keyboard use, and the phone layout.
