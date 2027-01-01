# Portfolio website

Pixel-art portfolio for a software engineer.

**Theme:** A cosy pixel-art fantasy village with a programmer's touch: chunky pixel headings, code-style details, hard-edged boxes with notched corners, and a day/night look for light and dark mode.

## Tech
- Plain HTML, CSS and JavaScript. No frameworks or build step.
- Files: index.html, projects/*.html, style.css, script.js. Fonts are in fonts/, images in images/.
- It must work when index.html is opened straight from disk.
- There is no backend, contact form or Contact section. Visitors get in touch through the hero icons (GitHub, LinkedIn, email), the footer icons and the CV.

## Project pages
- Each project has its own plain HTML page in projects/ (for example projects/quiz.html), styled by the "Project pages" part of style.css.
- Order on a page: back link, name, summary, buttons, facts, large screenshot or demo video, chapters (`.chapter`: label left, heading and text right) with captioned screenshots between them (side-by-side ones, `.case-pair`, are links to the image that open in a viewer when clicked), then a "Next project" card.
- To add one: copy a page, change its title, description and content, link its card in index.html, and update the "Next project" card on the page before it (the last page links to the first).
- Demo videos are in videos/ (MP4, H.264, "faststart"). Compress them before adding: about 15 MB or less, never over 100 MB (GitHub's limit). They play by themselves, muted, while in the middle of the screen and pause when scrolled away (not under prefers-reduced-motion). A screenshot is the poster.
- The top bar, theme script and footer are repeated on every page. Change them in index.html and in all the project pages.
- Every claim must come from the project's README or code. Only say a project was built alone if I confirmed it.

## Design
- Space between sections comes from `--section` (112px on phones to 160px on desktop). Keep gaps inside a section smaller than that.
- Section order: hero, About Me (short intro), Projects, Technologies, My Journey, footer. Keep About Me short so employers reach the projects early: one paragraph shows, and the rest opens with the "Read my story" button (`.story`, a `<details>`).
- Section headings all use Pixelify Sans, body text uses JetBrains Mono. Exception: the About Me intro (framed picture left, text right) uses plain Inter with a thin border and a solid offset shadow on the picture. Technologies are a row of colour logos, no cards; each name is a pixel tooltip (`.tip`) on hover or focus. The hero and footer icons use the same tooltip. Project cards use the thin border and offset shadow too: two columns, 16:10 screenshots, and a slideshow on hover (one slide per child of `.shots`, images in images/projects/); the card opens the project's page, "Try it out" opens the live demo and "View code" opens GitHub. The Journey timeline uses Inter text beside a vertical line with a circle per entry; the newest circle is filled. Awards are an `.award` line with a pixel trophy and modules are small tags (`.modules`).
- Colours are CSS variables at the top of style.css, using light-dark(). Use them instead of new hard-coded colours.
- The top bar sits 12px from the top of the page and scrolls away with it (not sticky), up to 1240px wide, with a fill matching the page (`--bg`: cream, dark navy in dark mode), a 3px outline and stepped pixel corners.
- The theme follows the browser by default. The sun/moon button overrides it.
- The village image is only the hero background. The hero fills one screen, starting behind the top bar; sections below use the plain `--bg` colour.
- `--tint` is the filter over the hero image.
- Every change must work in light mode, dark mode and on phones.
- Animations must turn off under prefers-reduced-motion.

## Rules
- Never invent projects, jobs or skills. Ask me instead.
- Text marked `EDIT ME` is placeholder content, not fact.
- Explain changes in simple terms.
