# Jay Vincent G. Motol — Portfolio Website

A zero-build-step developer portfolio built with semantic HTML, layered modern CSS, and vanilla JavaScript. Designed in a dark obsidian and electric cobalt editorial style with kinetic animations, scroll-driven effects, and full keyboard/screen-reader accessibility.

## Project Structure

- `index.html` — Semantic markup (`Header`, `Kinetic Hero`, `Horizontal Featured Projects`, `3-Column Bento Grid` for `Education & Skills`, `Work Process`, and `Signature Quote Card`, plus `Contact` and native `<dialog>` case-study modal).
- `css/styles.css` — Cascade-layered CSS (`reset`, `tokens`, `base`, `components`, `animations`, `utilities`, `print`) featuring hero grid/spotlight, scroll-driven parallax, staggered reveals, animated SVG signature, and print/PDF CV styles.
- `js/data.js` — Featured project case studies and contact email configuration (`PORTFOLIO_DATA`).
- `js/main.js` — Hero pointer spotlight & 3D tilt, counter animation, scroll-progress/parallax fallbacks, horizontal project carousel with drag/controls/pause toggle, modal reader, mobile drawer, and accessible `:user-invalid` contact validation.
- `assets/` — `jay-portrait.jpg` (hero portrait) and project mockups (`project-meridian.jpg`, `project-pulse.jpg`, `project-verge.jpg`, `project-harbor.jpg`).

## Quick Personalization

1. **Profile & Bio**: Edit `<!-- PERSONALIZE: ... -->` sections in `index.html` (role title, education items, skill chips, email `hello@jaymotol.dev`, and social URLs).
2. **Projects**: Update titles, roles, images, and case study sections in `index.html` and `js/data.js`.
3. **Preview**: Open `index.html` directly in any browser or serve the folder locally (`http://127.0.0.1:8473`).
