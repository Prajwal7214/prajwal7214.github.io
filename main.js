{
const $ = id => document.getElementById(id);
const hint = matchMedia('(hover: none)').matches ? 'tap to copy' : 'click to copy';
document.getElementById('copied').textContent = hint;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const slug = n => (PROJECTS.find(p => p.name === n) || {}).id || 'experience';
const HOT = '#ff4d12', INK = '#111';

/* ---------- pen drawings: each is a list of strokes, drawn in when it scrolls into view ---------- */
const ART = {
  window: ['0 0 100 100', 'M12 20C40 16 70 19 90 18c2 20 0 42 1 62-28 3-52 1-79 2-2-20 1-42 0-62', 'M13 36c26-2 52 1 77-1', 'M36 48 26 58l10 10', 'M64 47l11 11-10 10', 'M55 45 46 72'],
  plug: ['0 0 100 100', 'M3 64c14 2 16-14 30-13', 'M34 36c12-2 18 2 19 13 0 10-8 16-19 14-1-9 0-18 0-27', 'M53 43h12', 'M53 56h11', 'M70 35c-2 10-2 19 0 29 12 1 18-5 19-15S81 35 70 35', 'M89 50c4 0 5 5 9 3'],
  data: ['0 0 100 100', 'M18 24c2-14 62-16 64-1 1 14-62 15-64 1', 'M18 24c-1 18 0 36 1 54 6 13 58 12 63-1 1-18 1-36 0-54', 'M19 43c8 12 55 11 63-1', 'M19 61c8 12 55 11 63-1'],
  spark: ['0 0 100 100', 'M42 18c4 24 10 30 34 34-24 5-30 11-34 36-5-25-11-31-35-36 24-4 31-10 35-34', 'M80 8c1 9 3 11 11 13-8 2-10 4-12 13-2-9-4-11-11-13 8-2 10-4 12-13'],
  lock: ['0 0 100 100', 'M24 46c18-2 36-1 54 0 2 14 1 28 0 42-18 2-36 2-54 0-2-14-1-28 0-42', 'M34 45C30 10 70 6 68 45', 'M51 60c6 0 6 8 1 9v9'],
  cloud: ['0 0 100 100', 'M26 72C4 70 6 44 27 46 28 20 66 16 70 40c24-4 28 30 4 32', 'M50 92C49 78 51 66 50 54', 'M38 65c5-3 9-8 12-12 4 4 7 9 13 12'],
  watch: ['0 0 100 100', 'M50 26c44 0 42 63 0 63S8 26 50 26', 'M50 26V14', 'M40 12c7-1 14 0 20 0', 'M50 58 66 42', 'M80 26l7-6'],
  robot: ['0 0 100 100', 'M24 34c17-2 35-2 52 0 2 14 1 28 0 42-17 2-35 2-52 0-2-14-1-28 0-42', 'M50 33c1-6-1-9 0-15', 'M45 14c4-5 10-1 7 3s-9 1-7-3', 'M39 48v7', 'M61 47v7', 'M37 65c8 4 17 4 26 0', 'M14 48v14', 'M86 48v14'],
  cap: ['0 0 100 100', 'M50 22 6 42l44 20 44-19L50 22', 'M26 52v20c14 12 34 12 48 0V52', 'M92 44c1 10-1 18 0 28', 'M88 82l4-10 4 9'],
  curl: ['0 0 120 80', 'M4 58C30 76 60 66 56 44 53 28 34 36 44 50c12 16 44 4 62-28', 'M88 24c8-1 14-2 20-4 0 8 2 14 4 20'],
  left: ['0 0 120 70', 'M114 52C90 66 40 58 10 28', 'M10 48c-1-8-1-14-1-21 7 1 14 0 21-2'],
  right: ['0 0 80 30', 'M3 17c24-6 48-6 70-2', 'M60 4c5 4 9 7 14 11-6 3-10 7-13 12'],
  down: ['0 0 60 120', 'M32 4c-18 22 20 30 2 52-8 12-6 30-4 54', 'M12 90c7 6 13 13 18 21 5-8 11-15 18-20'],
  under: ['0 0 300 30', 'M4 14C70 4 200 4 296 10 200 12 100 14 40 24c70-6 150-8 214-4'],
  why: ['0 0 200 130', 'M22 46C16 10 74 6 70 42 68 64 44 60 46 88', 'M46 106v2', 'M112 30c-2-26 40-26 36 0-3 16-20 14-18 34', 'M130 80v2', 'M168 84c-2-18 26-18 24-1-2 10-12 10-11 22', 'M181 116v1'],
  plane: ['0 0 260 130', 'M150 58 250 10l-28 100-32-32-40-20', 'M190 78 250 10', 'M190 78l-4 32 16-20', 'M8 118c40 10 62-14 48-32-12-14-30 4-16 18 22 20 64 2 92-22'],
};
const art = n => `<svg class="art a-${n}" viewBox="${ART[n][0]}" aria-hidden="true">${ART[n].slice(1).map((d, i) => `<path style="--i:${i}" pathLength="1" d="${d}"/>`).join('')}</svg>`;
const frame = '<svg class="frame" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M1 2.500C30 .6 68 2 99 1c.7 32-.5 66 .2 97.500C70 99.800 32 98.200 1.300 99.200.4 68 1.700 32 .9 1.200"/><path d="M2.200.8C36 2.200 66 .4 97.900 2.200c1 30 0 68 .6 95.800-32 .6-66 1.600-96.800.200C2.600 70 .8 34 2 3.500"/></svg>', tag = '<span class="tag">Currently</span>';
document.querySelectorAll('[data-art]').forEach(e => e.innerHTML = art(e.dataset.art));

/* ---------- content ---------- */
$('projects').innerHTML = PROJECTS.map(p => `
<article class="card ${p.tone}" id="${p.id}">
  <div class="film">
    <video muted loop playsinline preload="none" data-poster="assets/clips/${p.id}.webp" src="assets/clips/${p.id}.mp4" aria-label="${p.alt}"></video>
    <button type="button" aria-label="Pause ${p.name} clip"></button>
  </div>
  <div class="body">
    <h3>${p.name}</h3>
    <p class="lead">${p.line}</p>
    <p class="stack">${p.stack.join(', ')}</p>
    <details><summary>How it works</summary><ul>${p.did.map(d => `<li>${d}</li>`).join('')}</ul></details>
    <p class="acts">${p.links.map(([n, u]) => `<a class="btn" href="${u}" target="_blank" rel="noopener" aria-label="${n} for ${p.name}">${n}</a>`).join('')}${p.note ? `<span>${p.note}</span>` : ''}${p.point ? `<span class="hand" aria-hidden="true">${art('left')}${p.hand}</span>` : ''}</p>${p.point ? '' : `<p class="hand stamp" aria-hidden="true">${p.hand}${art('under')}</p>`}
  </div>
</article>`).join('');

$('can').innerHTML = CAN.map(c => `<li><h3>${c.name}</h3><div><div><p>${c.tools}</p><p class="in">Used in ${c.used.map((u, i, a) => `<span><a href="#${slug(u)}">${u}</a>${i < a.length - 1 ? ',' : ''}</span>`).join(' ')}</p></div><p class="hand" aria-hidden="true">${art(c.art)}<span>${c.hand}</span></p></div></li>`).join('');
$('qa').innerHTML = FAQ.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('');

const now = new Date(), nowM = clamp((now.getFullYear() - START[0]) * 12 + now.getMonth() - START[1] + now.getDate() / 31, 34, MONTHS);
const pc = m => m / MONTHS * 100;
$('timeline').innerHTML = TIMELINE.map((r, i) => {
  const to = i === 0 || r.to === 'now' ? Math.ceil(nowM) : r.to, late = pc(r.from) > 45;
  return `<div class="row"><b style="${late ? `right:calc(${100 - pc(to)}% + ${r.to === 'now' ? 12 : 0}px)` : `left:${pc(r.from)}%`}">${r.name}</b><span class="hand" aria-hidden="true" style="${i ? `right:calc(${100 - pc(r.from)}% + 8px)` : 'right:0'}">${r.hand}${i ? art('right') : ''}</span><div class="bar ${r.to === 'now' ? 'now' : ''}" style="--from:${r.from};--to:${to};--i:${i}"></div></div>`;
}).join('') + `<div class="years">${[2024, 2025, 2026, 2027].map(y => `<span style="left:${pc((y - START[0]) * 12 - START[1])}%">${y}</span>`).join('')}</div>` +
  (nowM < MONTHS ? `<div class="today" style="left:${pc(nowM)}%"><span>today</span></div>` : '');
$('jobs').innerHTML = JOBS.map(j => `<article${j.now ? ' class="now"' : ''}>${art(j.art)}${j.now ? tag + frame : ''}<p class="big"><span>${j.big}</span></p>${art('under')}<p class="cap">${j.cap}</p><h3>${j.name}</h3><p class="role">${j.role}</p><p class="when">${j.when}</p><ul>${j.did.map(d => `<li>${d}</li>`).join('')}</ul></article>`).join('');


/* ---------- hero: a field of dots that builds, tests and launches ---------- */
{
  const cv = $('dots'), c = cv.getContext('2d'), hero = $('home'), stage = $('stage'), N = 46;
  const words = [...document.querySelectorAll('.w')], CMD = ['$ npm run build', '$ npm test', '$ git push'], RES = ['it builds', 'it passes', "it's live!"], LEN = [4200, 3600, 4800];
  const back = document.createElement('canvas');
  let W = 0, H = 0, step = 10, cols = 0, rows = 0, sx = 0, sy = 0, cloud = [], size, heat, mouse = null, seen = true, raf = 0, begun = 0, phase = -1, last = 0, touched = -1e4, drawnFull = false;

  // shapes are painted on a 46 x 46 sheet; black = ink dot, red = orange dot
  function sheet(draw) {
    const s = document.createElement('canvas'); s.width = s.height = N; const x = s.getContext('2d', { willReadFrequently: true }); x.lineCap = x.lineJoin = 'round'; draw(x);
    const d = x.getImageData(0, 0, N, N).data, out = new Float32Array(N * N), hot = new Uint8Array(N * N);
    for (let i = 0; i < N * N; i++) { out[i] = d[i * 4 + 3] / 255; hot[i] = d[i * 4] > 110 ? 1 : 0; } return { out, hot };
  }
  const line = (x, col, w, ...p) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
  const frame = x => { x.strokeStyle = '#000'; x.lineWidth = 2; x.strokeRect(3, 6, 40, 34); x.fillRect(3, 6, 40, 6); x.clearRect(6, 8, 2, 2); x.clearRect(10, 8, 2, 2); x.clearRect(14, 8, 2, 2); };
  const SHEETS = [
    sheet(x => { frame(x); line(x, '#000', 3, [16, 19], [9, 26], [16, 33]); line(x, '#000', 3, [30, 19], [37, 26], [30, 33]); line(x, '#f00', 3, [26, 17], [20, 35]); }),
    sheet(x => { frame(x); [18, 26, 34].forEach((y, i) => { line(x, '#f00', 2.4, [8, y], [11, y + 2.6], [16, y - 3]); line(x, '#000', 2.6, [21, y], [[38, 33, 36][i], y]); }); }),
    sheet(x => {
      x.beginPath(); x.moveTo(23, 1); x.bezierCurveTo(33, 9, 33, 22, 30, 32); x.lineTo(16, 32); x.bezierCurveTo(13, 22, 13, 9, 23, 1); x.fill();
      x.fillStyle = '#f00'; x.beginPath(); x.moveTo(14, 20); x.lineTo(6, 31); x.lineTo(7, 37); x.lineTo(15.5, 31); x.fill(); x.beginPath(); x.moveTo(32, 20); x.lineTo(40, 31); x.lineTo(39, 37); x.lineTo(30.5, 31); x.fill();
      x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(23, 15, 4.4, 0, 7); x.fill(); x.fillRect(16, 27.4, 14, 1.4);
    }),
  ];
  const noise = (x, y) => Math.sin(x * .11 + Math.sin(y * .07) * 2) + Math.sin(y * .16 - x * .045 + 1.7) + Math.sin((x + y) * .06 + 4);

  function measure() {
    W = hero.clientWidth; H = cv.clientHeight; const r = Math.min(2, devicePixelRatio || 1); cv.width = W * r; cv.height = H * r; c.setTransform(r, 0, 0, r, 0, 0);
    const a = stage.getBoundingClientRect(), b = cv.getBoundingClientRect(); step = a.width / N || 8; sx = a.left - b.left; sy = a.top - b.top;
    const ox = sx % step, oy = sy % step; cols = Math.ceil(W / step) + 1; rows = Math.ceil(H / step) + 1; sx = Math.round((sx - ox) / step); sy = Math.round((sy - oy) / step); if (!a.width) sx = -99;
    const quiet = ['.who', '.term'].map(s => document.querySelector(s).getBoundingClientRect()).map(q => [q.left - b.left - 16, q.top - b.top - 12, q.right - b.left + 16, q.bottom - b.top + 12]);
    const g0 = 9; cloud = []; for (let y = 0; y < H / g0; y++) for (let x = 0; x < W / g0; x++) { const n = noise(x, y); const X = x * g0 + 4, Y = y * g0 + 4; if (n > .55 && !quiet.some(q => X > q[0] && X < q[2] && Y > q[1] && Y < q[3])) cloud.push([X, Y, clamp((n - .55) * .13, .05, .15) * g0]); }
    back.width = cv.width; back.height = cv.height; const g = back.getContext('2d'); g.scale(r, r); g.fillStyle = '#c4c4c4'; g.beginPath(); for (const [x, y, q] of cloud) { g.moveTo(x + q, y); g.arc(x, y, q, 0, 7); } g.fill();
    drawnFull = false; size = new Float32Array(cols * rows); heat = new Float32Array(cols * rows); hero._o = [ox, oy];
  }
  function setPhase(p) {
    if (p === phase) return; phase = p; words.forEach((w, i) => w.classList.toggle('on', i === p));
    const r = $('res'); r.textContent = ''; r.classList.remove('pop');
  }
  function draw(t, still) {
    const dt = Math.min(60, t - last || 16); last = t;
    const total = LEN[0] + LEN[1] + LEN[2]; let el = still ? 0 : (t - begun) % total, p = 0; while (el > LEN[p]) el -= LEN[p++]; if (still) { p = 2; el = 1800; }
    setPhase(p);
    if (!still) { const s = CMD[p]; $('cmd').textContent = s.slice(0, 2 + Math.floor(el / 65)); if (el > LEN[p] * .42 && !$('res').textContent) { $('res').textContent = RES[p]; $('res').classList.add('pop'); } }
    else { $('cmd').textContent = CMD[2]; $('res').textContent = RES[2]; words.forEach(w => w.classList.remove('on')); }
    const [ox, oy] = hero._o, sh = SHEETS[p], halo = Math.max(6, 50 / step);
    // the whole hero is redrawn only while the mouse is on it, otherwise just the strip around the icon
    if (mouse) touched = t; const wide = still || t - touched < 900, full = wide || !drawnFull; drawnFull = !wide;
    const x0 = wide ? 0 : Math.max(0, sx - 3), x1 = wide ? cols : Math.min(cols, sx + N + 3), y1 = wide ? rows : Math.min(rows, sy + N + 45);
    if (full) { c.clearRect(0, 0, W, H); c.drawImage(back, 0, 0, W, H); }
    else if (x1 > x0) { const X = Math.floor(ox + (x0 - 1) * step), w = Math.ceil((x1 - x0 + 2) * step), h = Math.ceil((y1 + 1) * step); c.save(); c.beginPath(); c.rect(X, 0, w, h); c.clip(); c.clearRect(X, 0, w, h); c.drawImage(back, 0, 0, W, H); c.restore(); }
    if (x1 <= x0) return;
    const up = p === 2 ? Math.round(Math.sin(el / 260) * .8 - (el > 3500 ? ((el - 3500) / 1000) ** 2.4 * 70 : 0)) : 0;
    const ink = new Path2D(), hot = new Path2D(), k = 1 - Math.exp(-dt / 95);
    for (let y = 0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = y * cols + x, gx = x - sx, gy = y - sy; let want = 0, red = 0;
      if (gx >= 0 && gx < N) {
        const v = gy - up;
        if (v >= 0 && v < N) { const j = v * N + gx; want = sh.out[j]; red = sh.hot[j];
          if (p === 0 && !still) want *= el / 1500 * (N + 8) > (N - v) + ((gx * 7 + v * 13) % 9) ? 1 : 0;
          if (p === 1) want *= gx > 5 && gx < 40 && v > 13 && v < 38 && el < 300 + Math.floor((v - 13) / 8) * 420 + gx * 9 ? 0 : 1; }
        if (p === 2 && v > 32 && gy < rows - sy) { const len = 7 + 3 * Math.sin(el / 70) + (el > 3300 ? 30 : 0), wd = 5.2 * (1 - (v - 33) / (len + 5)), f = Math.abs(gx - 23 + Math.sin(v * .8 + el / 90)); if (v < 33 + len && f < wd) { want = Math.max(want, .95 - f / wd * .5); red = 1; } }
      }
      if (mouse) { const d = Math.hypot(ox + x * step - mouse[0], oy + y * step - mouse[1]) / step; if (d < halo) { const m = (1 - d / halo) * .8; if (m > want) { want = m; red = 1; } } }
      if (!want && size[i] < .02) { size[i] = 0; continue; }
      size[i] = still ? want : size[i] + (want - size[i]) * k; if (want > .05) heat[i] = red;
      const r = size[i] * step * .44, X = ox + x * step, Y = oy + y * step, P = heat[i] ? hot : ink; if (r > .25) { P.moveTo(X + r, Y); P.arc(X, Y, r, 0, 7); }
    }
    c.fillStyle = INK; c.fill(ink); c.fillStyle = HOT; c.fill(hot);
  }
  const loop = t => { if (!begun) begun = t; draw(t); raf = seen ? requestAnimationFrame(loop) : 0; };
  measure();
  if (calm) draw(0, true); else {
    new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(loop); }).observe(hero);
    hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const b = cv.getBoundingClientRect(); mouse = [e.clientX - b.left, e.clientY - b.top]; } });
    hero.addEventListener('pointerleave', () => mouse = null);
  }
  const again = () => { if (hero.clientWidth !== W || cv.clientHeight !== H) { measure(); if (calm) draw(0, true); } };
  new ResizeObserver(again).observe(hero); document.fonts.addEventListener('loadingdone', () => { measure(); if (calm) draw(0, true); });
}

/* ---------- closing line in dots, with a ripple under the cursor ---------- */
{
  const cv = $('outro'), c = cv.getContext('2d'); let dots = [], W = 0, H = 0, step = 6, wave = [], raf = 0;
  function build() {
    W = cv.clientWidth; const lines = W < 700 ? ['BUILT.', 'TESTED.', 'DEPLOYED.'] : ['BUILT. TESTED. DEPLOYED.']; step = W < 700 ? 5 : clamp(W / 210, 5, 9);
    const cols = Math.floor(W / step), m = document.createElement('canvas'), x = m.getContext('2d', { willReadFrequently: true }), Q = 4, font = s => `800 condensed ${s}px "Anek Latin"`;
    x.font = font(100); const fs = cols * Q / Math.max(...lines.map(l => x.measureText(l).width)) * 100, lh = fs * .8, R = Math.ceil((lh * lines.length) / Q) + 3;
    m.width = cols * Q; m.height = R * Q; x.font = font(fs); lines.forEach((l, i) => x.fillText(l, 0, lh * (i + .92)));
    const d = x.getImageData(0, 0, m.width, m.height).data; dots = [];
    for (let j = 0; j < R; j++) for (let i = 0; i < cols; i++) { let a = 0; for (let v = 0; v < Q; v++) for (let u = 0; u < Q; u++) a += d[((j * Q + v) * m.width + i * Q + u) * 4 + 3]; dots.push([(i + .5) * step, (j + .5) * step, a / 255 / Q / Q]); }
    H = R * step + 14; const r = Math.min(2, devicePixelRatio || 1); cv.style.height = H + 'px'; cv.width = W * r; cv.height = H * r; c.setTransform(r, 0, 0, r, 0, 0); paint(0);
  }
  function paint(t) {
    wave = wave.filter(w => t - w[2] < 1400); c.clearRect(0, 0, W, H); c.fillStyle = INK; c.beginPath();
    for (const [x, y, a] of dots) { let r = .07 + a * .45; for (const [wx, wy, wt] of wave) { const e = (t - wt) / 1400, d = Math.hypot(x - wx, y - wy) - e * 340; if (d > -46 && d < 46) r += (1 - Math.abs(d) / 46) * (1 - e) * (a > .4 ? -.24 : .26); } r = clamp(r, .06, .5) * step; c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); }
    c.fill(); raf = wave.length ? requestAnimationFrame(paint) : 0;
  }
  let lastW = 0; const drop = (x, y) => { const t = performance.now(); if (t - lastW < 170) return; lastW = t; wave.push([x, y, t]); if (!raf) raf = requestAnimationFrame(paint); };
  if (!calm) {
    cv.addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); drop(e.clientX - b.left, e.clientY - b.top); });
    new IntersectionObserver(e => { if (e[0].isIntersecting) drop(W * .1, H / 2); }, { threshold: .5 }).observe(cv);
  }
  document.fonts.load('800 condensed 40px "Anek Latin"').then(build, build); document.fonts.addEventListener('loadingdone', build);
  addEventListener('resize', () => { if (cv.clientWidth !== W) build(); });
}

/* project pictures load when they are getting close, so the drawing at the top gets the connection first */
{ const near = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.poster = e.target.dataset.poster; o.unobserve(e.target); } }), { rootMargin: '1500px 0px' }); document.querySelectorAll('video[data-poster]').forEach(v => near.observe(v)); }

/* ---------- ask box: looks up answers in data.js, no AI service involved ---------- */
{
  const out = $('answer'), all = Object.assign({}, ...Object.values(SKILLS));
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
  const has = (q, w) => new RegExp(`(^|[^a-z0-9])${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`).test(q);
  const alias = { 'node.js': ['node', 'nodejs'], express: ['express.js'], 'rag and vector search': ['qdrant', 'vector'], 'login and jwt': ['jwt', 'auth', 'login', 'authentication'], javascript: ['js'], 'tailwind css': ['tailwind'], 'llm integration': ['ollama', 'groq'], solidity: ['blockchain', 'web3', 'ethereum'], 'pretrained models': ['pretrained'], 'github actions': ['pipeline'] };
  function answer(q) {
    q = q.toLowerCase().trim();
    const p = PROJECTS.find(p => has(q, p.name)); if (p) return [`${p.line} Built with ${list(p.stack)}.`, p.id, p.name];
    const s = Object.keys(all).sort((a, b) => b.length - a.length).find(k => [k, ...(alias[k.toLowerCase()] || [])].some(w => has(q, w)));
    if (s) return [`Yes, I used ${s === 'Login and JWT' ? 'login and JWT' : s} in ${list(all[s])}.`, slug(all[s][0]), all[s][0]];
    let best = null, top = 0; for (const a of ANSWERS) { const n = a.k.filter(w => has(q, w) || (w.length > 4 && q.includes(w))).length; if (n > top) { top = n; best = a; } }
    return best ? [best.a, best.to, best.s] : null;
  }
  // the plane follows the loop drawn in .trail, leaves, and a fresh one glides in
  const send = $('send'), jet = send.querySelector('.jet'), trail = send.querySelector('.trail'), way = trail.firstElementChild;
  function fly() {
    if (calm) return; jet.getAnimations().forEach(a => a.cancel()); trail.getAnimations({ subtree: true }).forEach(a => a.cancel());
    const L = way.getTotalLength(), at = i => way.getPointAtLength(L * i), N = 32, frames = []; let was = 0;
    for (let i = 0; i <= N; i++) { const p = at(i / N), a = at(Math.max(0, i / N - .01)), b = at(Math.min(1, i / N + .01)); let r = Math.atan2(b.y - a.y, b.x - a.x) * 57.3 + 38; while (r - was > 180) r -= 360; while (r - was < -180) r += 360; was = r; frames.push({ transform: `translate(${p.x}px,${p.y}px) rotate(${i ? r : 0}deg)`, opacity: i / N > .86 ? (1 - i / N) / .14 : 1 }); }
    const go = { duration: 1250, easing: 'cubic-bezier(.45,.05,.6,1)' };
    jet.animate(frames, go).onfinish = () => jet.animate([{ transform: 'translate(-70px,10px) rotate(14deg) scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.2,.9,.3,1)' });
    trail.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1250 }); way.animate([{ strokeDasharray: '0 2', strokeDashoffset: 0 }, { strokeDasharray: '.3 2', strokeDashoffset: 0, offset: .3 }, { strokeDasharray: '.3 2', strokeDashoffset: -1 }], go);
  }
  function show(q) {
    if (!q.trim()) { $('askInput').focus(); if (!calm) jet.animate([{ transform: 'none' }, { transform: 'rotate(-16deg)' }, { transform: 'rotate(12deg)' }, { transform: 'none' }], 420); return; }
    fly(); const r = answer(q), p = document.createElement('p'); out.replaceChildren(p);
    p.textContent = r ? r[0] + ' ' : "I don't have that on this page. Email me and I'll answer it myself. ";
    const a = document.createElement('a'); a.href = '#' + (r ? r[1] : 'contact'); a.textContent = r ? `See ${r[2]}` : 'Go to contact'; p.append(document.createElement('br'), a);
  }
  $('askForm').addEventListener('submit', e => { e.preventDefault(); show($('askInput').value); });
  $('askChips').innerHTML = ASK_CHIPS.map(q => `<button type="button">${q}</button>`).join('');
  $('askChips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('askInput').value = b.textContent; show(b.textContent); } });
  out.innerHTML = '<p><small>Answers are looked up from this page.</small></p>';
}

/* ---------- clips: play only while visible ---------- */
{
  const PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1l11 7-11 7z"/></svg>', PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 1h4v14H2zM10 1h4v14h-4z"/></svg>';
  const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.dataset.off) v.play().catch(() => {}); } else v.pause(); }), { threshold: .35 });
  document.querySelectorAll('.film').forEach(f => {
    const v = f.querySelector('video'), b = f.querySelector('button'), name = f.closest('.card').querySelector('h3').textContent;
    if (calm) v.dataset.off = 1;
    const mark = () => { b.innerHTML = v.paused ? PLAY : PAUSE; b.setAttribute('aria-label', `${v.paused ? 'Play' : 'Pause'} ${name} clip`); f.classList.toggle('paused', !!v.dataset.off && v.paused); };
    v.addEventListener('play', mark); v.addEventListener('pause', mark); mark();
    b.addEventListener('click', () => { if (v.paused) { delete v.dataset.off; v.play(); } else { v.dataset.off = 1; v.pause(); } });
    io.observe(v);
  });
}

/* ---------- experience: scrolling moves a playhead from the first month of college to today ---------- */
{
  const chart = $('timeline'), rows = [...chart.querySelectorAll('.row')], head = chart.querySelector('.today'), tag = head?.firstElementChild, jobs = [...$('jobs').children];
  const spans = TIMELINE.map((r, i) => [r.from, i === 0 || r.to === 'now' ? Math.ceil(nowM) : r.to]), name = m => new Date(START[0], START[1] + m, 1).toLocaleString('en', { month: 'short', year: 'numeric' }).toLowerCase();
  let at = 0, goal = 0, raf = 0, old = 0;
  function set(m) {
    const done = m >= nowM - .05; chart.classList.toggle('done', done);
    rows.forEach((r, i) => { const [a, b] = spans[i], k = done ? b - a : clamp(Math.floor(m - a + .5), 0, b - a); r.lastElementChild.style.clipPath = `inset(-4px ${100 - k / (b - a) * 100}% -4px 0)`; r.classList.toggle('in', done || m > a + .5); r.classList.toggle('live', !done && m > a && m < b); });
    if (head) { head.style.left = pc(Math.min(m, nowM)) + '%'; tag.textContent = done ? 'today' : name(Math.floor(m)); tag.style.marginLeft = Math.max(0, tag.offsetWidth / 2 - head.offsetLeft) + 'px'; }
  }
  function step(t) { const dt = Math.min(50, t - old || 16); old = t; const gap = goal - at; at += clamp(gap * (1 - Math.exp(-dt / 160)), 0, dt * .03); if (goal - at < .03) at = goal; set(at); raf = at < goal ? requestAnimationFrame(step) : 0; }
  const look = () => { const top = chart.getBoundingClientRect().top; goal = Math.max(goal, clamp((innerHeight * .9 - top) / (innerHeight * .5), 0, 1) * nowM); if (!raf && at < goal) { old = 0; raf = requestAnimationFrame(step); } };
  if (calm) set(nowM); else { set(0); addEventListener('scroll', look, { passive: true }); look(); }

  // pointing at a job lights up its row, and the other way round. Jobs are newest first, rows oldest first.
  const pair = TIMELINE.map((r, i) => i === 0 ? jobs.length - 1 : JOBS.findIndex(j => j.name === r.name));
  const light = i => { chart.classList.toggle('pick', i >= 0); rows.forEach((r, n) => r.classList.toggle('sel', n === i)); jobs.forEach((j, n) => j.classList.toggle('sel', i >= 0 && n === pair[i])); };
  rows.forEach((r, i) => { r.addEventListener('pointerenter', () => light(i)); r.addEventListener('pointerleave', () => light(-1)); });
  jobs.forEach((j, n) => { j.addEventListener('pointerenter', () => light(pair.indexOf(n))); j.addEventListener('pointerleave', () => light(-1)); });

  // figures count up once
  if (!calm) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target, full = el.textContent, m = full.match(/[\d.]+/); if (!m) return;
      const to = +m[0], dp = (m[0].split('.')[1] || '').length, t0 = performance.now();
      const run = t => { const k = clamp((t - t0) / 1100, 0, 1), v = to * (1 - (1 - k) ** 3); el.textContent = k < 1 ? full.replace(m[0], v.toFixed(dp)) : full; if (k < 1) requestAnimationFrame(run); }; requestAnimationFrame(run);
    }), { threshold: 1 });
    jobs.forEach(j => io.observe(j.querySelector('.big span')));
  }
}

/* ---------- pen drawings draw themselves in, then wobble while on screen ---------- */
{
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('drawn'); e.target.classList.toggle('see', e.isIntersecting); }), { threshold: .3 });
  if (!calm) $('me').classList.add('wait');
  document.querySelectorAll('.art, .ring svg, .now, .me, mark').forEach(a => io.observe(a));
}

/* ---------- "hire your unfair advantage": pen lines written out like homework, then marker on top ---------- */
{
  // each letter starts where the last one stopped: [stroke, width, extra strokes]
  const bowl = 'c-6-6-22-4-22 12c0 14 18 14 22-12', J = {
    h: ['c10-6 24-40 24-66c0-14-12-10-12 6v60c2-14 8-28 16-28c8 0 6 14 6 20c0 8 4 8 8 8h8', 50], i: ['c6-4 11-16 14-28c-2 12-4 28 4 28h10', 28, 'M15-43l1 1'],
    r: ['c6-4 10-16 12-30c2 6 8 6 14 3c-4 10-5 27 2 27h10', 38], e: ['c12-2 24-10 24-20c0-10-14-12-17 0c-3 12 5 20 17 20c6 0 8 0 11 0', 35],
    o: ['c5-6 8-22 20-28c-15-1-20 28-4 28c14 0 17-25 4-28c2 6 10 7 16 4', 36], a: ['c6-2 14-14 28-24' + bowl + 'c-2 12-2 24 6 24h5', 39], A: ['c6 4 14 4 24 0' + bowl + 'c-2 12-2 24 6 24h5', 35],
    d: ['c6-2 14-14 28-24' + bowl + 'c4-14 6-28 8-40c-4 22-8 44-6 56c1 6 4 8 8 8h5', 43], v: ['c4-6 6-20 10-27c3 8 5 20 8 27c6-8 10-18 13-27c3 5 8 5 12 3', 43],
    n: ['c5-5 8-16 9-27c0 9-1 18-1 27c2-14 8-27 14-27c8 0 5 14 5 19c0 8 4 8 8 8h6', 41], t: ['c8-8 14-30 17-52c-3 16-7 34-6 44c1 6 4 8 8 8h6', 25, 'M3-33l26-4'],
    g: ['c6-2 14-14 28-24' + bowl + 'c-1 24-3 60-7 76c-4 22-22 16-17-2c4-18 20-38 36-50', 40], y: ['c5-4 8-18 10-27c-3 14-4 27 5 27c8 0 12-14 14-27c-2 26-4 62-8 82c-4 20-22 16-16-4c4-20 20-40 34-51', 39],
    u: ['c5-4 8-18 10-27c-3 14-4 27 5 27c8 0 12-14 14-27c-2 14-2 27 5 27h6', 40], U: ['c3 1 5 0 8-3c-3 14-4 27 5 27c8 0 12-14 14-27c-2 14-2 27 5 27h6', 38],
    f: ['c10-8 22-34 20-56c-2-10-10-6-11 6c-1 30 0 72 2 96c2 16 14 10 10-6c-3-16-6-30-8-40c6 0 12-2 18 0', 31], '.': ['h2', 14, 'M12-2l1 1'],
  }, WORDS = { hire: 'hire', your: 'yoUr', unfair: 'unfair', advantage: 'advAntage.' };
  const word = (k, x, y) => { let at = 0, dots = ''; const d = [...WORDS[k]].map(l => { const [p, w, e] = J[l]; if (e) dots += e.replace(/M(-?\d+)(-?\d+)/, (_, a, b) => `M${x + at + +a} ${y + +b}`); at += w; return p; }).join(''); return [`M${x} ${y}${d}`, dots, x + at]; };
  const CAPS = {
    H: ['M5 0 10 100M64-4 67 98M8 53 65 45', 72], I: ['M8 0 12 100', 22], R: ['M8 4 12 100M7 5C42-8 66 10 56 32 48 48 28 52 13 52 30 62 52 84 74 98', 78], E: ['M10 2 12 100M10 3 60-4M12 50 53 44M12 99 65 93', 68],
    A: ['M4 102 34 0 66 104M14 66 56 60', 70], D: ['M10 2 8 98M4 6C50-10 84 30 72 64 62 94 30 102 8 96', 80], V: ['M2 0 34 100 68-4', 70], N: ['M6 100 10 2 62 98 66-2', 74], T: ['M0 6 72 0M38 4 34 102', 74],
    G: ['M64 10C40-10 2 16 6 56 10 96 56 84 62 48L34 54M62 48 56 128', 70], U: ['M4 0C2 60 6 102 34 100 66 98 64 40 62-2', 68], F: ['M8 2 12 104M8 4 62-4M10 50 54 44', 62], Y: ['M2 0 32 46M66-6 30 46 20 104', 66], O: ['M40 0C4-2 0 98 36 100 80 100 82 4 40 0', 82],
  };
  const big = (t, x, y, k, tilt, ink = 22) => { let at = 0; return `<g stroke-width="${ink / k}" transform="translate(${x} ${y}) rotate(${tilt}) scale(${k})">` + [...t].map((l, i) => { const [d, w] = CAPS[l], g = `<path pathLength="1" transform="translate(${at} ${[0, 5, -4, 3][i % 4]})" d="${d}"/>`; at += w + 27; return g; }).join('') + '</g>'; };
  const box = $('hire'), small = matchMedia('(max-width: 640px)');
  function paint() {
    const n = small.matches, W = n ? 590 : 1290, H = n ? 985 : 690, gap = n ? 102 : 88, s = n ? 1.36 : 1.21, lines = [];
    const rows = n ? [0, 1, 2].flatMap(() => [[16, 'hire', 'your'], [150, 'unfair'], [36, 'advantage']]) : Array(7).fill([18, 'hire', 'your', 'unfair', 'advantage']);
    rows.forEach(([x, ...ks], r) => {
      x += [0, 7, 2, -4, 5, -2, 9][r % 7]; const y = 92 + r * gap + [0, -3, 4, 2, -9, 3, -6][r % 7];
      for (const k of ks) { const [d, dots, end] = word(k, 0, 0); lines.push(`<g transform="translate(${x} ${y}) scale(${s}) rotate(${[-1, .6, -.4][r % 3]})" style="--d:${(r * .15 + x / W * .5).toFixed(2)}s"><path pathLength="1" d="${d}"/>${dots ? `<path class="dot" d="${dots}"/>` : ''}</g>`); x += end * s + (n ? 62 : 58); }
    });
    const caps = n ? big('HIRE', 34, 62, 1.12, -5) + big('ADVANTAGE', 24, 322, .62, 2, 15.5) + big('UNFAIR', 40, 600, .95, -6) + big('YOUR', 190, 800, .98, 4) : big('HIRE', 34, 46, 1.02, -9) + big('ADVANTAGE', 440, 96, .87, 2, 21) + big('UNFAIR', 78, 400, 1, -8) + big('YOUR', 900, 335, .92, 6);
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><g class="pen">${lines.join('')}</g><g class="marker">${caps}</g></svg>`;
    box.querySelectorAll('.marker path').forEach((p, i) => p.style.setProperty('--d', (1.1 + i * .09).toFixed(2) + 's'));
  }
  paint(); small.addEventListener('change', paint);
  if (!calm) { box.classList.add('wait'); new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { box.classList.add('go'); o.disconnect(); } }), { threshold: .3 }).observe(box); }
}

/* ---------- header: part of the hero at the top, slides away going down, comes back going up ---------- */
{
  const top = $('top'), end = $('contact'); let was = scrollY, due = 0;
  const tick = () => { due = 0; const y = Math.max(0, scrollY); top.classList.toggle('off', y > 4); if (y < 5) top.classList.remove('away'); else if (Math.abs(y - was) > 5) top.classList.toggle('away', y > was); if (Math.abs(y - was) > 5 || y < 5) was = y; top.classList.toggle('onhot', end.getBoundingClientRect().top < 84); };
  addEventListener('scroll', () => { if (!due) due = requestAnimationFrame(tick); }, { passive: true }); tick();
}

/* ---------- rolling letters: each letter is swapped by its twin from below ---------- */
document.querySelectorAll('.links a, .bra, #nav a').forEach(a => {
  const bits = a.matches('.bra') ? [...a.querySelectorAll('span')] : [a], loose = a.matches('.bra') && !bits.length;
  const roll = t => `<span class="vh">${t}</span><span class="roll" aria-hidden="true">${[...t].map((l, i) => `<i data-c="${l}" style="--i:${i}">${l}</i>`).join('')}</span>`;
  if (loose) { const t = a.textContent.replace(/[[\]]/g, '').trim(); a.innerHTML = `[ <span>${roll(t)}</span> ]`; } else bits.forEach(b => b.innerHTML = roll(b.textContent.trim()));
});
if (!calm) { const f = document.querySelector('.foot'); f.classList.add('wait'); new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { f.classList.add('go'); o.disconnect(); } }), { threshold: .6 }).observe(f); }

/* ---------- nav, copy email ---------- */
{
  // the menu is a black circle that grows out of the menu button until it fills the screen
  const sheet = $('sheet'), menu = $('menu'), links = [...$('nav').children], root = document.documentElement; let shutting = 0;
  const aim = () => { const b = menu.getBoundingClientRect(); sheet.style.setProperty('--x', b.left + b.width / 2 + 'px'); sheet.style.setProperty('--y', b.top + b.height / 2 + 'px'); };
  function openSheet() { clearTimeout(shutting); root.style.setProperty('--bar', innerWidth - root.clientWidth + 'px'); aim(); if (!sheet.open) sheet.showModal(); root.classList.add('held'); void sheet.offsetWidth; sheet.classList.add('on'); }
  function shutSheet(back) { sheet.classList.remove('on'); clearTimeout(shutting); shutting = setTimeout(() => { sheet.close(); root.classList.remove('held'); if (back) menu.focus({ preventScroll: true }); }, calm ? 0 : 560); }
  menu.addEventListener('click', openSheet); $('shut').addEventListener('click', () => shutSheet(1));
  addEventListener('load', () => setTimeout(() => { document.querySelectorAll('.face img, .paper img').forEach(i => { if (!i.closest('.cvp') || i.offsetParent) i.loading = 'eager'; }); new Image().src = 'assets/portrait.webp'; }, 1200));
  sheet.addEventListener('cancel', e => { e.preventDefault(); shutSheet(1); });
  sheet.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); history.pushState(null, '', a.hash); document.querySelector(a.hash).scrollIntoView({ behavior: 'instant' }); shutSheet(); });
  const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.target.id) links.forEach(a => { const on = a.hash === '#' + e.target.id; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main > section').forEach(s => sio.observe(s));
  let back = 0;
  $('copy').addEventListener('click', async () => {
    const b = $('copy'), say = $('copied'), plane = document.querySelector('.contact .plane'); let ok = true;
    try { await navigator.clipboard.writeText('prajwalshinde1320@gmail.com'); } catch { ok = false; getSelection().selectAllChildren($('addr')); }
    say.textContent = ok ? 'copied!' : hint[0] === 't' ? 'hold to copy' : 'press Ctrl+C'; b.classList.toggle('ok', ok);
    if (ok) { plane.classList.remove('fly'); void plane.offsetWidth; plane.classList.add('fly'); }
    clearTimeout(back); back = setTimeout(() => { say.textContent = hint; b.classList.remove('ok'); }, 3000);
  });
}
}
