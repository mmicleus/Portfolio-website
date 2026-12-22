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

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
function mix(a, b, t) {
  const x = hex(a), y = hex(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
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
function seeded(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

/* ---------- Hero scene: a desk in front of a big window ----------
   night runs from 0 (day) to 1 (night); the toggle animates between them. */

const scene = $('#scene');
const sctx = scene.getContext('2d');
const layers = { sky: document.createElement('canvas'), land: document.createElement('canvas') };
let W = 0, H = 0, night = isDark() ? 1 : 0, frame = 360, lit = [];

const SKY = [['#7cc4e8', '#0d1430'], ['#97d3ec', '#13204a'], ['#b7e2ee', '#1c3160'], ['#daeee6', '#2b4a78'], ['#fbe6bd', '#47688f']];

const CAT = [
  '.k...k......',
  '.kk.kk......',
  '.kkkkk......',
  '.kgkgk......',
  '.kkkkk......',
  '..kkkk......',
  '..kkkkkk....',
  '..kkkkkkk...',
  '..kkkkkkkk..',
  '..kkkkkkkk..',
  '..kkkkkkkk..',
  '..kk.kkkkk..',
];

function resizeScene() {
  const px = parseInt(getComputedStyle(root).getPropertyValue('--px'), 10) || 4;
  const box = scene.parentElement;
  W = Math.ceil(box.clientWidth / px);
  H = Math.ceil(box.clientHeight / px);
  for (const c of [scene, layers.sky, layers.land]) { c.width = W; c.height = H; }
  scene.style.width = W * px + 'px';
  scene.style.height = H * px + 'px';
  buildLayers();
  drawScene();
}

function buildLayers() {
  const day = (a, b) => mix(a, b, night);

  // Sky: flat bands with a checkerboard dither where they meet
  const sky = layers.sky.getContext('2d');
  const p = painter(sky);
  const horizon = H - 34, band = horizon / SKY.length;
  SKY.forEach(([a, b], i) => {
    const y = Math.round(i * band);
    p(day(a, b), 0, y, W, H - y);
    if (i) for (let j = 0; j < 6; j++) {
      const gap = j < 2 ? 4 : 2;
      for (let x = (j % 2) * (gap / 2); x < W; x += gap) p(day(a, b), x, y - 6 + j);
    }
  });
  if (night > 0.4) {
    const r = seeded(77);
    for (let i = 0; i < W / 4; i++) {
      const c = mix(SKY[1][1], '#f4f1d8', (night - 0.4) * (0.6 + r()));
      p(c, r() * W, r() * horizon * 0.7);
    }
  }

  // Land: hills, then the town
  const land = layers.land.getContext('2d');
  land.clearRect(0, 0, W, H);
  const q = painter(land);
  const hills = [[56, 7, 41, day('#93c3c4', '#24406b')], [47, 5, 27, day('#6aa79b', '#1c3358')]];
  for (const [base, amp, len, color] of hills)
    for (let x = 0; x < W; x++) {
      const h = Math.round(base + Math.sin(x / len) * amp + Math.sin(x / (len * 0.37) + 2) * amp * 0.4);
      q(color, x, H - h, 1, h);
    }

  lit = [];
  const r = seeded(2024);
  const walls = [['#d9785a', '#2a2b4d'], ['#e9b872', '#30345c'], ['#c9d4d2', '#262f55'], ['#8a6f8c', '#221f44']];
  for (let x = -4; x < W;) {
    const w = 10 + Math.floor(r() * 5) * 2, h = 36 + Math.floor(r() * 22), top = H - h;
    const [a, b] = walls[Math.floor(r() * walls.length)];
    const wall = day(a, b);
    q(wall, x, top, w, h);
    q(mix(wall, '#0a0f24', 0.25), x + w - 2, top, 2, h);
    if (r() > 0.5) q(day('#7a3b35', '#191a38'), x - 1, top, w + 2, 2);
    else { q(day('#7a3b35', '#191a38'), x + 2, top - 4, 3, 4); q(day('#5d6472', '#22244a'), x + 1, top - 5, 5, 1); }
    for (let wy = top + 5; wy < H - 32; wy += 5)
      for (let wx = x + 2; wx < x + w - 3; wx += 4) {
        const on = r() > 0.45;
        q(on ? day('#4c6b80', '#ffc64d') : day('#4c6b80', '#1a1c3c'), wx, wy, 2, 3);
        if (on) lit.push([wx, wy]);
      }
    x += w + (r() > 0.7 ? 3 : 0);
  }
}

function drawCloud(p, x, y, color, shade) {
  p(color, x + 6, y, 10, 3);
  p(color, x + 3, y + 2, 20, 3);
  p(color, x, y + 4, 28, 3);
  p(shade, x + 2, y + 6, 24, 1);
}

function drawScene() {
  if (!W) return;
  const p = painter(sctx);
  const day = (a, b) => mix(a, b, night);
  const cx = W > 220 ? Math.round(W * 0.74) : Math.round(W / 2);
  const f = frame;

  sctx.drawImage(layers.sky, 0, 0);

  // Sun drops behind the town while the moon climbs
  const topY = W > 220 ? Math.round(H * 0.14) : H - 116;
  const orbX = W > 220 ? cx + 22 : W - 26;
  const disc = (color, x, y) => {
    p(color, x + 4, y, 8, 16); p(color, x, y + 4, 16, 8); p(color, x + 2, y + 2, 12, 12);
  };
  const sunY = topY + night * (H - topY), moonY = topY + (1 - night) * (H - topY);
  if (night < 1) disc('#fff3b8', orbX, sunY);
  if (night > 0) {
    disc('#f1eed8', orbX, moonY);
    p('#cfcdbd', orbX + 4, moonY + 4, 3, 3); p('#cfcdbd', orbX + 9, moonY + 9, 2, 2); p('#cfcdbd', orbX + 10, moonY + 3, 2, 1);
  }

  const cloud = day('#ffffff', '#2b4271'), shade = day('#d3e8ee', '#203461');
  (W > 220 ? [[0, 0.1, 0.1], [0.45, 0.3, 0.06], [0.8, 0.44, 0.08]] : [[0.1, 0.72, 0.06], [0.6, 0.84, 0.08]]).forEach(([sx, sy, v]) => {
    const span = W + 40;
    drawCloud(p, ((sx * span + f * v) % span) - 30, Math.round(sy * (H - 60)) + 4, cloud, shade);
  });

  sctx.drawImage(layers.land, 0, 0);
  if (night > 0.8 && lit.length) { // a few windows switch off now and then
    for (let i = 0; i < 6; i++) {
      const [x, y] = lit[(Math.floor(f / 50 + i / 6) * 31 + i * 57) % lit.length];
      p('#1a1c3c', x, y, 2, 3);
    }
  }

  // Desk
  const D = H - 28;
  p(day('#e0a566', '#6b4a4a'), 0, D, W, 2);
  p(day('#c4854a', '#523841'), 0, D + 2, W, 3);
  p(day('#96603a', '#3a2836'), 0, D + 5, W, H - D);
  for (let x = cx % 48 - 48; x < W; x += 48) p(day('#7c4d30', '#2d1f2e'), x, D + 5, 1, H - D);

  // Monitor
  const frameC = day('#2c3350', '#0b1024');
  p(frameC, cx - 5, D - 9, 10, 8); p(frameC, cx - 12, D - 2, 24, 2);
  p(frameC, cx - 35, D - 49, 70, 41); p(frameC, cx - 36, D - 48, 72, 39);
  p('#16203f', cx - 33, D - 46, 66, 35);
  const hues = ['#ffc64d', '#8fdba8', '#f08a6c', '#8ec7f0', '#e8edf8'];
  const rows = 11, typed = Math.floor(f / 2);
  const line = Math.floor(typed / 14), scroll = Math.max(0, line - rows + 1);
  for (let i = 0; i < rows; i++) {
    const n = i + scroll;
    if (n > line) break;
    const r = seeded((n % 97) * 977 + 13);
    const limit = n === line ? (typed % 14) * 4 : 99;
    let x = [0, 3, 6, 6, 3][n % 5];
    const y = D - 44 + i * 3;
    for (let k = 0; k < 4; k++) {
      const len = 3 + Math.floor(r() * 10), c = hues[Math.floor(r() * hues.length)];
      const show = Math.min(len, limit - x, 60 - x);
      if (show > 0) p(c, cx - 30 + x, y, show, 1);
      x += len + 2;
    }
    if (n === line) p('#ffffff', cx - 30 + Math.min(limit, 58), y - 1, 1, 3);
  }

  // Lamp, with a pool of light at night
  const lx = cx - 46;
  if (night > 0.3) {
    sctx.globalAlpha = 0.2 * night;
    for (let j = 0; j < 28; j++) p('#ffc64d', lx - 6 - (j >> 1), D - 28 + j, 13 + (j >> 1) * 2);
    sctx.globalAlpha = 1;
  }
  const lampC = day('#bd3520', '#d9573f');
  p(lampC, lx - 3, D - 34, 7, 2); p(lampC, lx - 5, D - 32, 11, 2); p(lampC, lx - 6, D - 30, 13, 2);
  p(day('#fff3b8', '#ffe9a6'), lx - 4, D - 28, 9, 1);
  p(frameC, lx + 7, D - 32, 1, 31); p(frameC, lx + 4, D - 33, 4, 1); p(frameC, lx + 4, D - 2, 7, 2);

  // Books, and the cat that lives on them
  const bx = cx - 63;
  p('#3d7f72', bx, D - 3, 17, 3); p('#e8edf8', bx + 15, D - 2, 2, 1);
  p('#d9a441', bx + 1, D - 6, 15, 3); p('#e8edf8', bx + 1, D - 5, 2, 1);
  const blink = f % 40 < 2;
  const fur = day('#2b2f45', '#0d1122');
  sprite(sctx, CAT, { k: fur, g: blink ? fur : '#ffc64d' }, bx + 1, D - 18);
  const sway = [0, 1, 2, 1][Math.floor(f / 5) % 4];
  p(fur, bx + 11, D - 8, 3, 2); p(fur, bx + 13, D - 11, 2, 4); p(fur, bx + 13 + sway, D - 13, 2, 3);

  // Mug and steam
  const mx = cx + 41;
  p('#e8edf8', mx, D - 8, 8, 8); p('#e8edf8', mx + 8, D - 6, 2, 1); p('#e8edf8', mx + 9, D - 6, 1, 4); p('#e8edf8', mx + 8, D - 3, 2, 1);
  p(day('#bd3520', '#d9573f'), mx, D - 5, 8, 2);
  for (let i = 0; i < 3; i++) {
    const s = (f + i * 5) % 15;
    p(day('#ffffff', '#93a5cc'), mx + 3 + (s % 4 < 2 ? 0 : 1), D - 10 - s, 1, s > 10 ? 1 : 2);
  }

  // Plant
  const gx = cx + 54;
  p('#c4623f', gx, D - 7, 10, 2); p('#a94e30', gx + 1, D - 5, 8, 5);
  const leaf = day('#3f9464', '#2f7a5c'), leaf2 = day('#2f7550', '#235a4a');
  p(leaf2, gx + 4, D - 17, 2, 10);
  p(leaf, gx + 6, D - 16, 4, 2); p(leaf, gx + 8, D - 18, 3, 2); p(leaf, gx, D - 14, 4, 2); p(leaf, gx - 1, D - 16, 3, 2);
  p(leaf, gx + 3, D - 21, 3, 5); p(leaf2, gx + 6, D - 11, 4, 2); p(leaf2, gx, D - 10, 4, 1);

  // Developer, seen from behind, bobbing as they type
  const bob = f % 12 < 6 ? 0 : 1;
  const hood = day('#2f6f9e', '#28598a'), hoodD = day('#245a82', '#1e466f');
  const hair = day('#5a3426', '#3d2524'), skin = day('#dca27c', '#a9796b');
  const by = D - 12 + bob;
  p(hood, cx - 13, by, 26, 4); p(hood, cx - 17, by + 3, 34, H - by);
  p(hoodD, cx - 6, by - 1, 12, 5); p(hoodD, cx - 17, by + 10, 3, H - by); p(hoodD, cx + 14, by + 10, 3, H - by);
  p(skin, cx - 3, by - 3, 6, 3);
  p(hair, cx - 7, by - 17, 14, 14); p(hair, cx - 5, by - 19, 10, 2); p(hair, cx - 4, by - 3, 8, 1);
  p(mix(hair, '#ffffff', 0.15), cx - 4, by - 17, 5, 2);
  p('#e8edf8', cx - 8, by - 15, 1, 4); p('#e8edf8', cx + 7, by - 15, 1, 4); p('#e8edf8', cx - 6, by - 20, 12, 1);
  p('#e8edf8', cx - 7, by - 19, 2, 1); p('#e8edf8', cx + 5, by - 19, 2, 1); p('#e8edf8', cx - 8, by - 18, 1, 3); p('#e8edf8', cx + 7, by - 18, 1, 3);
  p('#bd3520', cx - 10, by - 12, 3, 6); p('#bd3520', cx + 7, by - 12, 3, 6);
  // Chair
  p(day('#39405e', '#141a33'), cx - 12, H - 15, 24, 15); p(day('#4a5275', '#1c2444'), cx - 10, H - 13, 20, 13);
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
for (const slot of slots) {
  const c = document.createElement('canvas');
  c.width = c.height = 8;
  c.setAttribute('aria-hidden', 'true');
  slot.prepend(c);
  slot.addEventListener('click', () => pickSlot(slot));
}
function pickSlot(slot) {
  slots.forEach((s) => s.setAttribute('aria-pressed', String(s === slot)));
  $('h3', detail).textContent = slot.textContent.trim();
  $('p', detail).textContent = slot.dataset.note;
  drawIcon($('canvas', detail), ICONS[slot.dataset.icon]);
}
function drawIcons() {
  slots.forEach((s) => drawIcon($('canvas', s), ICONS[s.dataset.icon]));
  const active = slots.find((s) => s.getAttribute('aria-pressed') === 'true');
  if (active) drawIcon($('canvas', detail), ICONS[active.dataset.icon]);
  drawIcon($('canvas', toggle), isDark() ? MOON : SUN);
}

/* ---------- Putting the theme into effect ---------- */

const toggle = $('#theme-toggle');
let fade = 0;

function themeChanged() {
  const dark = isDark();
  toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  toggle.title = toggle.getAttribute('aria-label');
  drawIcons();
  drawArt();

  clearInterval(fade);
  const target = dark ? 1 : 0;
  const step = (value) => { night = value; buildLayers(); drawScene(); };
  if (reducedMotion.matches || !W) { step(target); return; }
  const from = night, total = 14;
  let i = 0;
  fade = setInterval(() => { // stepped on purpose, like an old game's palette fade
    i++;
    step(i >= total ? target : from + (target - from) * (i / total));
    if (i >= total) clearInterval(fade);
  }, 50);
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
resizeScene();
themeChanged();
new ResizeObserver(resizeScene).observe(scene.parentElement);

const visible = new Set();
const watcher = new IntersectionObserver((entries) => {
  for (const e of entries) visible[e.isIntersecting ? 'add' : 'delete'](e.target);
});
[scene, ...artCanvases].forEach((c) => watcher.observe(c));

setInterval(() => {
  if (reducedMotion.matches || document.hidden || !visible.size) return;
  frame++;
  if (visible.has(scene)) drawScene();
  if (artCanvases.some((c) => visible.has(c))) drawArt(true);
}, 100);
