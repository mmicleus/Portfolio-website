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
function painter(ctx) {
  return (color, x, y, w = 1, h = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
}

/* ---------- Project art, 96 x 54 ---------- */

const ART = {
  bus(p, n, f) {
    p(n ? '#1c3160' : '#b7e2ee', 0, 0, 96, 54);
    [[0, 18], [14, 26], [26, 14], [44, 22], [58, 30], [74, 20], [86, 26]].forEach(([x, h], i) => {
      p(n ? '#13204a' : '#8fc0cf', x, 40 - h, 13, h);
      for (let y = 43 - h; y < 36; y += 4) for (let k = 2; k < 11; k += 4)
        p(n && (x + y + k + i) % 3 ? '#ffc64d' : n ? '#0d1430' : '#b7e2ee', x + k, y, 2, 2);
    });
    p(n ? '#2c3350' : '#c7cdd0', 0, 40, 96, 3);
    p(n ? '#171c33' : '#59627a', 0, 43, 96, 11);
    for (let x = 2; x < 96; x += 14) p('#e8edf8', x, 49, 7, 1);
    // Stop with a departure board
    p('#2c3350', 78, 14, 2, 27); p('#2c3350', 68, 8, 22, 12); p('#0b1024', 69, 9, 20, 10);
    p('#ffc64d', 71, 11, 4, 1); p('#ffc64d', 77, 11, 9, 1); p('#ffc64d', 71, 14, 4, 1); p('#ffc64d', 77, 14, 6, 1);
    if (f % 8 < 5) p('#8fdba8', 71, 17, 14, 1);
    // Bus drives in, waits, leaves
    const s = f % 150;
    const x = s < 45 ? -56 + s * 1.6 : s < 90 ? 16 : 16 + (s - 90) * 2;
    p('#bd3520', x, 20, 48, 24); p('#d9573f', x, 20, 48, 2); p('#8f2616', x, 37, 48, 2);
    for (let k = 0; k < 4; k++) p(n ? '#ffe9a6' : '#dff3f8', x + 3 + k * 9, 25, 7, 8);
    p(n ? '#ffe9a6' : '#dff3f8', x + 40, 25, 8, 10); p('#0b1024', x + 34, 21, 12, 3); p('#ffc64d', x + 36, 22, 7, 1);
    p('#fff3b8', x + 46, 39, 2, 2);
    for (const wx of [7, 34]) { p('#0b1024', x + wx, 41, 8, 6); p('#0b1024', x + wx + 1, 40, 6, 8); p('#c7cdd0', x + wx + 3, 43, 2, 2); }
  },
  chess(p, n) {
    p(n ? '#23465a' : '#3d7f72', 0, 0, 96, 54);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++)
      p((r + c) % 2 ? (n ? '#8a5a48' : '#b5714a') : (n ? '#cfc3b0' : '#f3e3c3'), 6 + c * 12, 3 + r * 12, 12, 12);
    p('#ffc64d', 42, 15, 12, 1); p('#ffc64d', 42, 26, 12, 1); p('#ffc64d', 42, 15, 1, 12); p('#ffc64d', 53, 15, 1, 12);
    const piece = (rows, c, r, white) => rows.forEach((row, j) => [...row].forEach((ch, i) => {
      if (ch === '#') p(white ? '#ffffff' : '#1a2138', 8 + c * 12 + i, 5 + r * 12 + j);
      if (ch === 'o') p(white ? '#93a5bb' : '#4c5c94', 8 + c * 12 + i, 5 + r * 12 + j);
    }));
    const rook = ['#.##.#', '######', '.####.', '.###o.', '.###o.', '.###o.', '#####o', '######'].map((s) => ' ' + s);
    const pawn = ['......', '..##..', '.####.', '..##..', '..#o..', '.###o.', '.####.', '######'].map((s) => ' ' + s);
    const king = ['..##..', '.####.', '..##..', '######', '.###o.', '.###o.', '#####o', '######'].map((s) => ' ' + s);
    piece(rook, 3, 1, true); piece(pawn, 0, 2, true); piece(pawn, 2, 2, true); piece(king, 5, 3, true); piece(pawn, 4, 3, true);
    piece(king, 5, 0, false); piece(rook, 1, 0, false); piece(pawn, 4, 1, false); piece(pawn, 6, 1, false);
  },
  plant(p, n) {
    p(n ? '#1f2c4f' : '#f6d9a0', 0, 0, 96, 54);
    p(n ? '#3a2836' : '#c4854a', 0, 44, 96, 10); p(n ? '#523841' : '#e0a566', 0, 44, 96, 2);
    p('#c4623f', 14, 30, 24, 4); p('#a94e30', 16, 34, 20, 12); p('#8a3d25', 32, 34, 4, 12);
    const a = '#3f9464', b = '#2f7550';
    p(b, 25, 12, 2, 18);
    p(a, 27, 14, 8, 4); p(a, 31, 11, 8, 4); p(a, 15, 18, 10, 4); p(a, 12, 15, 8, 4); p(a, 22, 5, 7, 8); p(b, 27, 22, 9, 3); p(b, 17, 25, 8, 2);
    p('#e8edf8', 34, 21, 3, 10); p('#bd3520', 35, 22, 1, 2);
    // Moisture falling, then watered
    p('#2c3350', 50, 8, 40, 30); p('#0b1024', 52, 10, 36, 26); p('#2c3350', 66, 38, 8, 7);
    for (let y = 15; y < 36; y += 6) p('#1a2344', 52, y, 36, 1);
    const pts = [14, 15, 17, 18, 20, 22, 23, 25, 27, 29, 14, 13, 14, 15, 17, 18];
    pts.forEach((y, i) => {
      const next = pts[i + 1] ?? y;
      p(y > 26 ? '#f08a6c' : '#8ec7f0', 54 + i * 2, Math.min(y, next), 2, Math.max(1, Math.abs(next - y)));
    });
  },
};

let frame = 60; // the bus starts parked at its stop
const artCanvases = $$('canvas[data-art]');
function drawArt(onlyMoving = false) {
  for (const c of artCanvases) {
    if (onlyMoving && c.dataset.art !== 'bus') continue;
    ART[c.dataset.art]?.(painter(c.getContext('2d')), isDark(), reducedMotion.matches ? 60 : frame);
  }
}

/* ---------- Skill icons, 8 x 8. '#' is ink, 'o' is the accent ---------- */

const ICONS = {
  snake: ['..####..', '.##o###.', '.######.', 'o.....#.', '..#####.', '.##.....', '.######.', '..#####o'],
  braces: ['..#..#..', '.#....#.', '.#....#.', '#..oo..#', '#..oo..#', '.#....#.', '.#....#.', '..#..#..'],
  atom: ['..####..', '.#....#.', '########', '#..oo..#', '#..oo..#', '########', '.#....#.', '..####..'],
  data: ['.######.', '#oooooo#', '.######.', '#......#', '.######.', '#......#', '#......#', '.######.'],
  branch: ['oo....oo', 'oo....oo', '#.....#.', '#.....#.', '#..###..', '###.....', 'oo......', 'oo......'],
  crate: ['########', '#o#..#o#', '##.##.##', '#.#oo#.#', '#.#oo#.#', '##.##.##', '#o#..#o#', '########'],
  prompt: ['########', '#......#', '#.o....#', '#..o...#', '#.o....#', '#...oo.#', '#......#', '########'],
  bug: ['#..##..#', '.#o##o#.', '..####..', '########', '..#oo#..', '########', '..####..', '.#.##.#.'],
};
const SUN = ['.....#.....', '.#...#...#.', '..#.....#..', '....###....', '...#####...', '##.#####.##', '...#####...', '....###....', '..#.....#..', '.#...#...#.', '.....#.....'];
const MOON = ['...........', '...###.....', '..###......', '.###.......', '.###.......', '.###.......', '.####....#.', '..########.', '...######..', '....####...', '...........'];

function drawIcon(canvas, rows) {
  const css = getComputedStyle(canvas);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sprite(ctx, rows, { '#': css.color, o: css.outlineColor });
}

const slots = $$('.slots button');
const detail = $('.slot-detail');
for (const el of slots) {
  const c = document.createElement('canvas');
  c.width = c.height = 8;
  c.setAttribute('aria-hidden', 'true');
  el.prepend(c);
}
for (const slot of slots) {
  slot.addEventListener('click', () => pickSlot(slot));
}
function pickSlot(slot) {
  slots.forEach((s) => s.setAttribute('aria-pressed', String(s === slot)));
  $('h3', detail).textContent = slot.textContent.trim();
  $('p', detail).textContent = slot.dataset.note;
  drawIcon($('canvas', detail), ICONS[slot.dataset.icon]);
}
function drawIcons() {
  drawIcon($('canvas', toggle), isDark() ? MOON : SUN);
  slots.forEach((s) => drawIcon($('canvas', s), ICONS[s.dataset.icon]));
  const active = slots.find((s) => s.getAttribute('aria-pressed') === 'true');
  if (active) drawIcon($('canvas', detail), ICONS[active.dataset.icon]);
}

/* ---------- Putting the theme into effect ---------- */

const toggle = $('#theme-toggle');

function themeChanged() {
  const dark = isDark();
  toggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  drawIcons();
  drawArt();
}

toggle.addEventListener('click', () => setTheme(isDark() ? 'light' : 'dark'));
systemDark.addEventListener('change', () => { if (!root.dataset.theme) themeChanged(); });
addEventListener('storage', (e) => { // keep other open tabs in step
  if (e.key !== 'theme' && e.key !== null) return;
  if (e.newValue === 'light' || e.newValue === 'dark') root.dataset.theme = e.newValue;
  else delete root.dataset.theme;
  themeChanged();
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
    'skills     list skills',
    'history    jump to history',
    'email      show my email address',
    'github     show my GitHub',
    'linkedin   show my LinkedIn',
    'theme      theme light | dark | system',
    'clear      empty the screen',
    '',
    'There is also a cat.',
  ].join('\n'),
  projects: () => $$('.project h3').map((h) => '- ' + h.firstChild.textContent.trim()).join('\n'),
  skills: () => slots.map((s) => s.textContent.trim()).join(', '),
  history: () => goTo('history'),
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
  ls: () => 'projects  skills  history  contact',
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

pickSlot(slots[0]);
print('Hello. Type help to see what this can do.');
themeChanged();

const visible = new Set();
const watcher = new IntersectionObserver((entries) => {
  for (const e of entries) visible[e.isIntersecting ? 'add' : 'delete'](e.target);
});
artCanvases.forEach((c) => watcher.observe(c));

setInterval(() => {
  if (reducedMotion.matches || document.hidden || !visible.size) return;
  frame++;
  drawArt(true);
}, 100);
