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

function setTheme(theme) { // 'light' | 'dark' | 'system'
  const system = systemDark.matches ? 'dark' : 'light';
  const follow = theme === 'system' || theme === system;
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

/* ---------- Contact form ---------- */

const contactForm = $('#contact-form');
const contactStatus = $('.touch-status', contactForm);
const contactButton = $('button', contactForm);

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault(); // the browser has already checked the required fields
  const say = (text, bad = false) => {
    contactStatus.textContent = text;
    contactStatus.classList.toggle('bad', bad);
  };
  contactButton.disabled = true;
  contactButton.textContent = 'Sending...';
  say('');
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(contactForm))),
    });
    const result = await res.json().catch(() => ({}));
    if (!res.ok || !result.ok) throw new Error(result.error);
    contactForm.reset();
    say(result.confirmed
      ? "Message sent. I've emailed you a confirmation."
      : "Message sent, but I couldn't email you a confirmation. Please check the address you gave.");
  } catch (error) { // what they typed stays in the form
    const reason = error instanceof TypeError || !error.message ? 'Your message could not be sent.' : error.message;
    say(`${reason} You can also email me at ${link('email')}.`, true);
  } finally {
    contactButton.disabled = false;
    contactButton.textContent = 'Send Message';
  }
});

/* ---------- Terminal ---------- */

const term = $('#terminal');
const out = $('.term-out', term);
const input = $('#cmd');
const past = [];
let pastAt = 0;

const link = (id) => $('#link-' + id).href.replace('mailto:', '');
const goTo = (id) => { $('#' + id).scrollIntoView(); return `Scrolling to ${id}.`; };

const COMMANDS = {
  help: () => [
    'projects   list projects',
    'about      jump to about me',
    'skills     list technologies',
    'history    jump to my timeline',
    'email      show my email address',
    'github     show my GitHub',
    'linkedin   show my LinkedIn',
    'theme      theme light | dark | system',
    'clear      empty the screen',
    '',
    'There is also a cat.',
  ].join('\n'),
  projects: () => $$('.project h3').map((h) => '- ' + h.firstChild.textContent.trim()).join('\n'),
  skills: () => $$('.tech li').map((el) => el.textContent.trim()).join(', '),
  about: () => goTo('about'),
  history: () => goTo('timeline'),
  email: () => link('email'),
  github: () => link('github'),
  linkedin: () => link('linkedin'),
  theme: (arg) => {
    if (!['light', 'dark', 'system'].includes(arg))
      return `Theme is ${isDark() ? 'dark' : 'light'}. Try: theme light, theme dark or theme system`;
    setTheme(arg);
    return `Theme set to ${arg}.`;
  },
  cat: () => ' /\\_/\\\n( o.o )  meow\n > ^ <',
  ls: () => 'about  projects  contact',
  whoami: () => 'visitor',
  sudo: () => 'Nice try.',
};

function print(text, typed = false) {
  const div = document.createElement('div');
  if (typed) {
    const b = document.createElement('b');
    b.textContent = 'visitor:~$ ';
    div.className = 'in';
    div.append(b, text);
  } else div.textContent = text;
  out.append(div);
  out.scrollTop = out.scrollHeight;
}

$('form', term).addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim() || 'help';
  input.value = '';
  past.push(text);
  pastAt = past.length;
  const [name, arg] = text.toLowerCase().split(/\s+/);
  if (name === 'clear') { out.textContent = ''; return; }
  print(text, true);
  print(Object.hasOwn(COMMANDS, name) ? COMMANDS[name](arg) : `${name}: command not found. Type help for a list.`);
});
input.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
  e.preventDefault();
  pastAt = Math.max(0, Math.min(past.length, pastAt + (e.key === 'ArrowUp' ? -1 : 1)));
  input.value = past[pastAt] ?? '';
});

/* ---------- Start ---------- */

$('#year').textContent = new Date().getFullYear();
print('Hello. Type help to see what this can do.');
themeChanged();

