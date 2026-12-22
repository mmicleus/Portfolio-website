# Portfolio website

Pixel-art portfolio for a software engineer.

**Theme:** A cosy pixel-art fantasy village with a programmer's touch: chunky pixel headings, code-style details, hard-edged boxes with notched corners, and a day/night look for light and dark mode.

## Tech
- Plain HTML, CSS and JavaScript. No frameworks or build step.
- Files: index.html, style.css, script.js. Fonts are in fonts/, images in images/.
- It must work when index.html is opened straight from disk.

## Design
- Headings use Pixelify Sans, body text uses JetBrains Mono. Exception: the About Me intro (framed picture left, text right) and the Technologies cards use plain Inter with thin borders and a solid offset shadow. The Journey timeline uses Inter text beside a vertical line with a circle per entry; the newest circle is filled.
- Colours are CSS variables at the top of style.css, using light-dark(). Use them instead of new hard-coded colours.
- The theme follows the browser by default. The sun/moon button overrides it.
- The village image is only the hero background. The hero plus the top bar fills one screen; sections below use the plain `--bg` colour.
- `--tint` is the filter over the hero image.
- Every change must work in light mode, dark mode and on phones.
- Animations must turn off under prefers-reduced-motion.

## Rules
- Never invent projects, jobs or skills. Ask me instead.
- Text marked `EDIT ME` or tagged "sample" is placeholder content, not fact.
- Explain changes in simple terms.
