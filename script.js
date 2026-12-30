'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Theme ----------
   No saved choice: follow the browser, live.
   Toggling back to what the browser wants clears the choice again. */

const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches);

function setTheme(theme) { // 'light' | 'dark'
  const system = systemDark.matches ? 'dark' : 'light';
  const follow = theme === system;
  if (follow) delete root.dataset.theme;
  else root.dataset.theme = theme;
  try {
    if (follow) localStorage.removeItem('theme');
    else localStorage.setItem('theme', theme);
  } catch {} // storage can be blocked; the toggle still works for this visit
  themeChanged();
}

/* ---------- Pixel helpers ---------- */

// rows: strings where each character looks up a colour; anything else is transparent
function sprite(ctx, rows, colors, x = 0, y = 0) {
  rows.forEach((row, j) => [...row].forEach((ch, i) => {
    if (colors[ch]) { ctx.fillStyle = colors[ch]; ctx.fillRect(x + i, y + j, 1, 1); }
  }));
}

/* ---------- Theme button icons, 11 x 11 ---------- */

const SUN = ['.....#.....', '.#...#...#.', '..#.....#..', '....###....', '...#####...', '##.#####.##', '...#####...', '....###....', '..#.....#..', '.#...#...#.', '.....#.....'];
const MOON = ['...........', '...###.....', '..###......', '.###.......', '.###.......', '.###.......', '.####....#.', '..########.', '...######..', '....####...', '...........'];

function drawIcon(canvas, rows) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sprite(ctx, rows, { '#': getComputedStyle(canvas).color });
}


/* ---------- Putting the theme into effect ---------- */

const toggle = $('#theme-toggle');

function themeChanged() {
  const dark = isDark();
  toggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  drawIcon($('canvas', toggle), dark ? MOON : SUN);
}

toggle.addEventListener('click', () => setTheme(isDark() ? 'light' : 'dark'));
systemDark.addEventListener('change', () => { if (!root.dataset.theme) themeChanged(); });
addEventListener('storage', (e) => { // keep other open tabs in step
  if (e.key !== 'theme' && e.key !== null) return;
  if (e.newValue === 'light' || e.newValue === 'dark') root.dataset.theme = e.newValue;
  else delete root.dataset.theme;
  themeChanged();
});

/* ---------- Project slideshows ----------
   Hover or keyboard focus plays a card's slides; leaving returns to the cover.
   Touch screens can't hover, so there the card in the middle of the screen plays. */

const SLIDE_MS = 1400;
const touchOnly = matchMedia('(hover: none)');

for (const card of $$('.project')) {
  const box = $('.shots', card);
  const slides = [...box.children];
  const dots = document.createElement('div');
  dots.className = 'shot-dots';
  dots.append(...slides.map(() => document.createElement('i')));
  box.append(dots);
  let at = 0, timer = 0;

  const show = (i) => {
    at = i;
    slides.forEach((s, k) => s.classList.toggle('on', k === i));
    slides[0].classList.toggle('off', i !== 0);
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
  };
  const broken = (s) => s.tagName === 'IMG' && s.complete && !s.naturalWidth;
  const next = () => { // skips any screenshot whose file is missing
    let i = at;
    do i = (i + 1) % slides.length; while (i !== at && broken(slides[i]));
    show(i);
    timer = setTimeout(next, SLIDE_MS);
  };
  const play = () => {
    if (timer || slides.length < 2 || reducedMotion.matches) return;
    card.classList.add('playing');
    timer = setTimeout(next, 400); // first change comes quickly, so hovering feels responsive
  };
  const stop = () => {
    clearTimeout(timer);
    timer = 0;
    card.classList.remove('playing');
    show(0);
  };
  show(0);

  card.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') play(); });
  card.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') stop(); });
  card.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) play(); });
  card.addEventListener('focusout', (e) => { if (!card.contains(e.relatedTarget)) stop(); });
  new IntersectionObserver(([e]) => {
    if (touchOnly.matches) e.isIntersecting ? play() : stop();
  }, { rootMargin: '-46% 0px -46% 0px' }).observe(card);
}

/* ---------- Screenshot viewer (project pages) ----------
   Small screenshots link to their image file. Here they open over the page instead.
   On phones they're already full width, so the link opens the file, which can be zoomed. */

const shotLinks = $$('.case-pair a');

if (shotLinks.length) {
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-label', 'Screenshot');
  viewer.innerHTML = '<img alt=""><div class="viewer-bar"><p></p><button type="button">Close</button></div>';
  document.body.append(viewer);
  viewer.addEventListener('click', () => viewer.close()); // anywhere closes it; so does Escape

  for (const link of shotLinks) {
    link.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || innerWidth <= 700) return;
      e.preventDefault();
      const small = $('img', link), big = $('img', viewer);
      big.src = link.href;
      big.alt = small.alt;
      big.width = small.getAttribute('width');
      big.height = small.getAttribute('height');
      $('p', viewer).textContent = $('figcaption', link.parentElement).textContent;
      viewer.showModal();
    });
  }
}

/* ---------- Demo videos (project pages) ----------
   Each plays by itself while it's in the middle of the screen, and pauses when scrolled away.
   Browsers only allow that without sound, so it starts muted. Nothing downloads before then. */

for (const video of $$('.case-shot video')) {
  let autoplay = true; // false once the visitor pauses it, so scrolling back doesn't restart it
  let started = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      if (!autoplay || reducedMotion.matches) return;
      autoplay = false;
      if (!started && video.paused) video.muted = true; // later on, keep the visitor's sound choice
      started = true;
      video.play().catch(() => {}); // blocked by the browser: the play button still works
    } else if (!video.paused && !video.ended) {
      autoplay = true;
      video.pause();
    }
  }, { rootMargin: '-40% 0px -40% 0px' }).observe(video);

  // Before the video has loaded, Chrome ignores clicks on the picture itself
  video.addEventListener('click', () => {
    if (video.readyState === 0) video.play().catch(() => {}); // the player shows its own error
  });
}

/* ---------- Start ---------- */

$('#year').textContent = new Date().getFullYear();
themeChanged();

