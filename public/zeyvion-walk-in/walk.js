import * as T from './assets/three.module.min.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const tall = () => innerWidth <= 820 && innerHeight > innerWidth || innerWidth < innerHeight;

/* ---------- state ---------- */
let currency = 'USD';
try { if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Karachi') currency = 'PKR'; } catch {}
const item = f => typeof f === 'string' ? f : f[currency];
const STOPS = [['Street', 0], ['Lobby', .185], ['Work', .30], ['Packages', .745], ['Desk', 1]];
const WORK_T = i => .30 + i * .075;

/* ---------- page parts built from content.js ---------- */
$('#cap-work').innerHTML = WORK.map((w, i) => `<section class="cap ${i % 2 ? '' : 'right'}" id="cap-w${i}"><p class="kind">${w.kind}</p><h2>${w.name}</h2><div class="row"><button class="btn line" data-look="${i}">Look closer</button></div></section>`).join('');
$('#rail').innerHTML = STOPS.map(([n], i) => `<button data-stop="${i}" aria-label="${n}"><span>${n}</span><i></i></button>`).join('');
const priceHTML = p => `<div class="price">${p[currency][0]}<s>${p[currency][1]}</s></div>`;

function drawPlan() {
  $('#planIn').innerHTML = `<div class="top"><strong>Zeyvion Digital</strong><button class="btn line" data-close>Back to the walk</button></div>
  <h2>What we do</h2><div class="g3">${SERVICES.map(s => `<div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
  <h2>Concepts you can open</h2><div class="shots">${WORK.map(w => `<a href="${SITE + w.url}" target="_blank" rel="noopener"><img src="assets/${w.img}.jpg" alt="${w.name} home screen" loading="lazy"><h3><u>${w.name}</u></h3><p>${w.text}</p></a>`).join('')}</div>
  <p style="margin-top:22px">These are original Zeyvion Digital demonstrations, not client projects.</p>
  <h2>Packages</h2><div class="swap" role="group" aria-label="Pricing currency" style="margin-bottom:20px"><button data-cur="PKR">PKR</button><button data-cur="USD">USD</button></div>
  <h3 style="margin:24px 0 12px">Online store collection</h3><div class="g3">${STORE_PACKAGES.map((p, i) => `<div class="${p.hot ? 'hot' : ''}"><h3>${p.name}</h3><p>${p.who}</p><p style="font-size:26px;font-weight:700;color:#fff;margin:14px 0">${p[currency]}</p><p>${p.limit}</p><ul>${p.list.map(f => `<li>${f}</li>`).join('')}</ul><button class="btn line" data-store-choose="${i}">Choose this store</button></div>`).join('')}</div>
  <h3 style="margin:34px 0 12px">Websites & custom platforms</h3><div class="pk">${PACKAGES.map((p, i) => `<div class="${p.hot ? 'hot' : ''}"><h3>${p.name}</h3><p>${p.hot ? 'Most popular. ' : ''}${p.who}</p>${priceHTML(p)}<ul>${p.list.map(f => `<li>${item(f)}</li>`).join('')}</ul><button class="btn line" data-choose="${i + STORE_PACKAGES.length}">Choose</button></div>`).join('')}</div>
  <p style="margin-top:20px;max-width:80ch">${PRICE_NOTE}</p>
  <h2>Single services</h2><div class="g3">${EXTRAS.map(e => `<div><h3>${e[0]}</h3><p>${e[1]}</p><p style="color:#fff;font-weight:650">From ${currency === 'USD' ? e[2] : e[3]}</p></div>`).join('')}</div>
  <h2>Start a project</h2><p>WhatsApp +1 307 346 1753 or email ${EMAIL}. Zeyviondigital LLC, 30 N Gould St Ste R, Sheridan, WY 82801, USA.</p>
  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px"><a class="btn go" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">Open WhatsApp</a><a class="btn line" href="mailto:${EMAIL}">Email us</a></div>
  <footer><a href="/">Main site</a><a href="${SITE}/privacy-policy">Privacy</a><a href="${SITE}/terms-of-service">Terms</a><a href="${SITE}/refund-policy">Refunds</a><a href="${SITE}/#faqs">FAQs</a></footer>`;
}
function drawPick() {
  const s = $('#f-pick'), old = s.selectedIndex;
  s.innerHTML = STORE_PACKAGES.map(p => `<option>${p.name}, from ${p[currency]}</option>`).join('') + PACKAGES.map(p => `<option>${p.tier}, from ${p[currency][0]}</option>`).join('') + EXTRAS.map(e => `<option>${e[0].replace('&', '&amp;')}, from ${currency === 'USD' ? e[2] : e[3]}</option>`).join('') + '<option>Something else</option>';
  s.selectedIndex = old < 0 ? 1 : old;
}
function drawMessage() {
  const name = $('#f-name').value.trim(), note = $('#f-note').value.trim();
  const msg = `Hello Zeyvion Digital${name ? `, I'm ${name}` : ''}. I'm interested in: ${$('#f-pick').value}.${note ? `\n\n${note}` : ''}`;
  $('#wa').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  $('#em').href = `mailto:${EMAIL}?subject=${encodeURIComponent('New project')}&body=${encodeURIComponent(msg)}`;
}
let repaintSlabs = () => {};
function setCurrency(c) {
  currency = c; drawPlan(); drawPick(); drawMessage(); repaintSlabs();
  $$('[data-cur]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cur === c));
  if (focus && focus.kind === 'pack') fillDetail(focus);
}

/* ---------- moving along the road ---------- */
const road = () => document.documentElement.scrollHeight - innerHeight;
let ride = null;
function goTo(t) {
  look(null);
  const from = scrollY, to = t * road(), d = Math.abs(to - from) / road();
  if (still) { scrollTo(0, to); return; }
  ride = { from, to, t0: performance.now(), dur: 900 + 5200 * d };
}
const stopRide = () => { ride = null; };
addEventListener('wheel', stopRide, { passive: true }); addEventListener('touchstart', stopRide, { passive: true });

/* ---------- looking closer at one thing ---------- */
let focus = null, focusAt = 0, targets = [];
function fillDetail(f) {
  const x = '<button class="x" data-back aria-label="Step back">×</button>';
  if (f.kind === 'work') { const w = WORK[f.i];
    $('#detail').innerHTML = `${x}<p class="kind">${w.kind}</p><h2>${w.name}</h2><p>${w.text}</p><ul>${w.tags.map(t => `<li>${t}</li>`).join('')}</ul><div class="row"><a class="btn go" href="${SITE + w.url}" target="_blank" rel="noopener">Open the live demo</a></div><p style="font-size:14px">A Zeyvion Digital concept, not a client project.</p>`;
  } else { const p = PACKAGES[f.i];
    $('#detail').innerHTML = `${x}<p class="kind">${p.hot ? 'Most popular' : p.who}</p><h2>${p.name}</h2>${priceHTML(p)}<ul>${p.list.map(f => `<li>${item(f)}</li>`).join('')}</ul><div class="row"><button class="btn go" data-choose="${f.i + STORE_PACKAGES.length}">Choose ${p.tier}</button></div><p style="font-size:14px">Starting estimate. Your quotation confirms the final price.</p>`; }
}
function look(f) {
  if (f) { fillDetail(f); $('#detail').scrollTop = 0; focusAt = scrollY; stopRide(); }
  focus = f; $('#detail').classList.toggle('on', !!f); document.body.classList.toggle('close', !!f);
}
function choose(i) {
  $('#f-pick').selectedIndex = i; drawMessage(); if ($('#plan').open) $('#plan').close(); goTo(1);
}

document.addEventListener('click', e => {
  const b = e.target.closest('button,a,input,select,textarea,label,.side,dialog');
  if (!b) { const hit = pick(e.clientX, e.clientY); if (hit) look(hit); else if (focus) look(null); return; }
  const d = b.dataset;
  if (d.stop) { e.preventDefault(); goTo(STOPS[d.stop][1]); }
  else if (d.look) look({ kind: 'work', i: +d.look });
  else if (d.cur) setCurrency(d.cur);
  else if (d.choose) choose(+d.choose);
  else if (d.storeChoose) choose(+d.storeChoose);
  else if ('back' in d) look(null);
  else if ('close' in d) $('#plan').close();
  else if (b.id === 'openPlan') $('#plan').showModal();
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') look(null);
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || $('#plan').open) return;
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!dir) return;
  const all = [0, .185, ...WORK.map((_, i) => WORK_T(i)), .745, 1], now = scrollY / road();
  const next = dir > 0 ? all.find(t => t > now + .01) : all.reverse().find(t => t < now - .01);
  if (next !== undefined) goTo(next);
});
['f-name', 'f-pick', 'f-note'].forEach(id => $('#' + id).addEventListener('input', drawMessage));
setCurrency(currency);

/* ---------- the studio ---------- */
let pick = () => null;
const NIGHT = 0x04050f, CYAN = new T.Color('#2ad8ff'), BLUE = new T.Color('#3f6bff'), VIOLET = new T.Color('#8a4dff');
const tint = z => { const k = clamp(-z / 78); return k < .5 ? CYAN.clone().lerp(BLUE, k * 2) : BLUE.clone().lerp(VIOLET, k * 2 - 1); };

function build() {
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  $('#stage').append(renderer.domElement);
  const scene = new T.Scene(); scene.background = new T.Color(NIGHT); scene.fog = new T.Fog(NIGHT, 14, 92);
  const cam = new T.PerspectiveCamera(56, 1, .1, 160);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const world = new T.Group();

  const paint = (w, h, draw) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAniso; return t;
  };
  const add = (geo, mat, x, y, z, ry = 0, to = world) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; to.add(m); return m; };
  const flat = (color, o = {}) => new T.MeshBasicMaterial({ color, ...o });
  const plane = (w, h) => new T.PlaneGeometry(w, h), box = (w, h, d) => new T.BoxGeometry(w, h, d);
  const haze = paint(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 10; i++) { const k = i / 10; r.addColorStop(k, `rgba(255,255,255,${(1 - k) ** 2.4})`); } g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const glow = (w, h, x, y, z, color, a, ry = 0, to = world) => add(plane(w, h), new T.MeshBasicMaterial({ map: haze, color, transparent: true, opacity: a, blending: T.AdditiveBlending, depthWrite: false, fog: false }), x, y, z, ry, to);
  const FONT = 'Jakarta, sans-serif';
  const drawZ = (g, x, y, s, lw) => { // the Zeyvion mark
    const gr = g.createLinearGradient(x, y, x + s, y + s); gr.addColorStop(0, '#eefcff'); gr.addColorStop(.45, '#2ad8ff'); gr.addColorStop(1, '#8a7bff');
    g.strokeStyle = gr; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s, y); g.lineTo(x, y + s * .86); g.lineTo(x + s, y + s * .86); g.stroke();
  };
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  /* street front */
  const windows = (cols, rows, lit, warm) => paint(cols * 40, rows * 56, (g, w, h) => {
    g.fillStyle = '#0a0f22'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const on = rnd() < lit, x = c * 40 + 6, y = r * 56 + 8, gr = g.createLinearGradient(0, y, 0, y + 42), hue = rnd() < warm ? [255, 214, 160] : rnd() < .5 ? [96, 196, 255] : [140, 130, 255], a = on ? .35 + rnd() * .6 : .05;
      gr.addColorStop(0, `rgba(${hue},${a})`); gr.addColorStop(1, `rgba(${hue},${a * .35})`); g.fillStyle = gr; g.fillRect(x, y, 28, 42);
    }
  });
  const fins = paint(1024, 256, (g, w, h) => {
    g.fillStyle = '#080c1c'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { const k = x / w, gr = g.createLinearGradient(0, h, 0, 0), c = `${42 + 90 * k | 0},${190 - 110 * k | 0},255`; gr.addColorStop(0, `rgba(${c},.95)`); gr.addColorStop(.5, `rgba(${c},.28)`); gr.addColorStop(1, `rgba(${c},.04)`); g.fillStyle = gr; g.fillRect(x + 4, 0, 9, h); g.fillStyle = '#0003'; g.fillRect(x + 13, 0, 5, h); }
  });
  add(plane(20, 5.2), flat(0xffffff, { map: fins }), 16, 2.6, 0);
  const finL = add(plane(20, 5.2), flat(0xffffff, { map: fins, side: T.DoubleSide }), -16, 2.6, 0); finL.scale.x = -1;
  add(plane(52, 3), flat(0x0a1024), 0, 6.7, 0);
  add(plane(52, 4.4), flat(0xffffff, { map: windows(40, 3, .5, .3) }), 0, 10.4, 0);
  add(box(52, .16, .5), flat(0x1c2850), 0, 12.65, .1); add(box(52, .06, .3), flat(CYAN), 0, 5.22, .12); add(box(52, .04, .2), flat(BLUE), 0, 8.2, .1);
  for (const [x, z, w, h] of [[-25, -16, 13, 27], [-13, -34, 10, 33], [13, -30, 9, 25], [24, -18, 12, 31], [38, -12, 14, 20], [-39, -10, 14, 19]]) add(plane(w, h), flat(0x8a93b8, { map: windows(w * 1.4 | 0, h * .8 | 0, .22, .4) }), x, h / 2, z);
  // sign
  const sign = paint(2048, 420, (g, w, h) => {
    g.shadowColor = '#2ad8ff'; g.shadowBlur = 42; g.strokeStyle = '#2ad8ff'; g.lineWidth = 7; g.beginPath(); g.roundRect(70, 60, 300, 300, 82); g.stroke();
    drawZ(g, 150, 148, 140, 30); g.fillStyle = '#2ad8ff'; g.beginPath(); g.arc(366, 66, 26, 0, 7); g.fill();
    g.shadowBlur = 30; g.shadowColor = '#7fdcff'; g.fillStyle = '#fff'; g.font = `700 300px ${FONT}`; g.letterSpacing = '-8px'; g.textBaseline = 'middle'; g.fillText('ZEYVION', 450, 216); const m = g.measureText('ZEYVION').width; g.fillStyle = '#2ad8ff'; g.fillText('.', 452 + m, 216);
  });
  glow(19, 7, 0, 6.8, .15, BLUE, .75);
  add(plane(11, 2.26), new T.MeshBasicMaterial({ map: sign, transparent: true, fog: false }), .1, 6.75, .35);
  // glass front and sliding doors
  const glass = new T.MeshBasicMaterial({ color: 0x5fb4ff, transparent: true, opacity: .1, depthWrite: false });
  for (const s of [-1, 1]) { add(plane(3.8, 5), glass, s * 4.1, 2.5, .02); add(box(.1, 5.2, .16), flat(0x9fe9ff), s * 2.2, 2.6, 0); add(box(.12, 5.2, .2), flat(0x24346a), s * 6, 2.6, 0); add(box(.05, 5.2, .1), flat(0x24346a), s * 4.1, 2.6, 0); }
  const doors = [-1, 1].map(s => { const d = new T.Group(); add(plane(2.16, 5), glass, 0, 2.5, 0, 0, d); add(box(.05, 5, .06), flat(0x9fe9ff), -s * 1.06, 2.5, 0, 0, d); add(box(.05, 1.1, .1), flat(0xffffff), -s * .85, 1.5, .05, 0, d); d.position.set(s * 1.1, 0, -.12); d.userData.door = s; world.add(d); return d; });
  // lit path to the door
  for (const s of [-1, 1]) { add(box(.07, .03, 26), flat(CYAN), s * 2.2, .015, 13.2); for (let z = 3; z < 22; z += 4.5) { add(box(.13, .8, .13), flat(0x27376e), s * 3.6, .4, z); add(box(.15, .1, .15), flat(0xd6f6ff), s * 3.6, .8, z); glow(2.2, 2.2, s * 3.6, .8, z + .1, CYAN, .5); } }

  /* hall */
  const wallTex = paint(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a2550'); gr.addColorStop(.25, '#0d1330'); gr.addColorStop(.7, '#0b1028'); gr.addColorStop(1, '#1d2b60'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#04050f'; g.fillRect(0, 0, 3, h); g.fillStyle = '#ffffff10'; g.fillRect(3, 0, 2, h); });
  wallTex.wrapS = T.RepeatWrapping;
  const wall = (len, h, x, z, s) => { const t = wallTex.clone(); t.repeat.x = len / 3; add(plane(len, h), flat(0xffffff, { map: t }), x, h / 2, z, -s * Math.PI / 2); };
  for (const s of [-1, 1]) { wall(53, 6, s * 6, -26.5, s); wall(29, 7, s * 9, -67.5, s); }
  const lid = (w, len, y, z) => { const m = add(plane(w, len), flat(0x070a1a), 0, y, z); m.rotation.x = Math.PI / 2; };
  lid(12, 53, 6, -26.5); lid(18, 29, 7, -67.5);
  for (let z = -1.5; z > -81; z -= 1.5) { // corner light lines, colour shifting as you go in
    const c = flat(tint(z)), X = z > -53 ? 5.96 : 8.96, H = z > -53 ? 5.94 : 6.94;
    for (const s of [-1, 1]) { add(box(.05, .05, 1.5), c, s * X, .05, z); add(box(.05, .05, 1.5), c, s * X, H, z); }
  }
  for (let z = -4; z > -80; z -= 5) { const w = z > -53 ? 7 : 11, y = z > -53 ? 5.95 : 6.95; add(box(w, .05, .12), flat(tint(z).lerp(new T.Color('#fff'), .55)), 0, y, z); const g = glow(w * 1.5, 4, 0, y - .03, z, tint(z), .35); g.rotation.x = Math.PI / 2; }
  for (const s of [-1, 1]) for (let z = -6; z > -52; z -= 9) glow(10, 5, s * 5.9, .3, z, tint(z), .32, -s * Math.PI / 2);
  // round gateways
  for (const z of [-15.5, -52.6]) {
    const R = 2.85, cy = 2.05, a = Math.asin(cy / R), c = tint(z);
    for (const [tube, o] of [[.055, 1], [.16, .22], [.34, .1]]) { const m = add(new T.TorusGeometry(R, tube, 12, 90, Math.PI + 2 * a), new T.MeshBasicMaterial({ color: tube < .1 ? 0xe3fbff : c, transparent: o < 1, opacity: o, blending: o < 1 ? T.AdditiveBlending : T.NormalBlending, depthWrite: o === 1 }), 0, cy, z); m.rotation.z = -a; }
    glow(11, 10, 0, cy, z - .1, c, .26);
  }
  // lobby walls
  const wallText = (lines, size, lead, side) => paint(2048, 1024, (g) => { g.font = `600 ${size}px ${FONT}`; g.letterSpacing = '-4px'; g.textBaseline = 'alphabetic'; lines.forEach((l, i) => { const gr = g.createLinearGradient(0, 0, 2048, 0); gr.addColorStop(side ? 1 : 0, '#ffffff'); gr.addColorStop(side ? 0 : 1, '#5fd9ff'); g.fillStyle = gr; g.fillText(l, 40, size + 20 + i * lead); }); });
  const mural = (t, s) => add(plane(7.4, 3.7), new T.MeshBasicMaterial({ map: t, transparent: true }), s * 5.93, 3.8, -11.4, -s * Math.PI / 2);
  mural(wallText(['We build', 'digital', 'experiences', 'that matter.'], 236, 240, 0), -1);
  mural(wallText(SERVICES.map(s => s[0]), 96, 109, 1), 1);

  /* five concept screens */
  const loader = new T.TextureLoader(), jobs = [];
  const SCREEN = WORK.map((w, i) => {
    const s = i % 2 ? 1 : -1, z = -21 - i * 6.5, g = new T.Group(); g.position.set(s * 3.35, 0, z); g.rotation.y = -s * .5; world.add(g);
    glow(9.5, 6.4, 0, 2.35, -.35, tint(z), .85, 0, g);
    add(box(4.84, 2.7, .12), flat(0x0b1026), 0, 2.4, -.07, 0, g); add(plane(4.72, 2.58), flat(tint(z).lerp(new T.Color('#fff'), .35)), 0, 2.4, 0, 0, g);
    const mat = flat(0xffffff, { fog: false }); jobs.push(new Promise(ok => loader.load(`assets/${w.img}.jpg`, t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAniso; mat.map = t; mat.needsUpdate = true; ok(); }, 0, ok)));
    const face = add(plane(4.6, 2.46), mat, 0, 2.4, .02, 0, g); face.userData.hit = { kind: 'work', i };
    for (const q of [-1.5, 1.5]) add(box(.07, 1.1, .07), flat(0x2b3a70), q, .55, -.08, 0, g); add(box(3.8, .06, .7), flat(0x182248), 0, .03, -.08, 0, g);
    return { g, face, y: 2.4, w: 4.9, h: 2.8, z, s };
  });

  /* package panels */
  const slabTex = p => (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, p.hot ? '#0f5472' : '#131c40'); gr.addColorStop(1, p.hot ? '#0b1d45' : '#0a0f26'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.textBaseline = 'alphabetic'; g.fillStyle = '#8fe9ff'; g.font = `600 36px ${FONT}`; g.fillText(p.hot ? 'Most popular' : p.tier, 52, 92);
    g.fillStyle = '#fff'; g.font = `650 60px ${FONT}`; g.letterSpacing = '-2px'; let line = '', y = 180; for (const word of p.name.split(' ')) { const next = line ? line + ' ' + word : word; if (g.measureText(next).width > w - 104) { g.fillText(line, 52, y); y += 66; line = word; } else line = next; } g.fillText(line, 52, y);
    g.font = `750 ${currency === 'PKR' ? 82 : 116}px ${FONT}`; g.letterSpacing = '-4px'; g.fillText(p[currency][0], 48, 420); g.letterSpacing = '0px';
    g.font = `500 34px ${FONT}`; g.fillStyle = '#a9b7d8'; g.fillText('starting at, was ' + p[currency][1], 52, 478);
    g.font = `500 37px ${FONT}`; p.list.forEach((f, k) => { const yy = 580 + k * 80; g.fillStyle = '#ffffff24'; g.fillRect(52, yy - 52, w - 104, 2); g.fillStyle = '#e6edff'; g.fillText(item(f), 52, yy, w - 104); });
  };
  const SLAB = PACKAGES.map((p, i) => {
    const k = i - 2, g = new T.Group(); g.position.set(k * 2.72, 0, -63.5 + k * k * .14); g.rotation.y = -k * .17; world.add(g);
    const c = p.hot ? CYAN : tint(-66); glow(5.6, 7.4, 0, 2.35, -.3, c, p.hot ? .95 : .5, 0, g);
    add(box(2.56, 4.36, .1), flat(p.hot ? 0x9ff0ff : 0x5666c4), 0, 2.42, -.06, 0, g);
    const tex = paint(720, 1240, slabTex(p)), face = add(plane(2.48, 4.28), flat(0xffffff, { map: tex, fog: false }), 0, 2.42, .01, 0, g);
    face.userData.hit = { kind: 'pack', i }; if (k === 0) g.userData.lift = true;
    return { g, face, tex, p, y: 2.42, w: 2.7, h: 4.5 };
  });
  repaintSlabs = () => { for (const s of SLAB) { const c = s.tex.image; slabTex(s.p)(c.getContext('2d'), c.width, c.height); s.tex.needsUpdate = true; } dirty = true; };

  /* the desk */
  add(plane(18, 7), flat(0x0b0f2a), 0, 3.5, -81);
  glow(20, 13, 0, 3.6, -80.8, VIOLET, .8); glow(10, 8, 0, 3.6, -80.75, CYAN, .4);
  const mark = paint(1024, 1024, (g) => { g.shadowColor = '#2ad8ff'; g.shadowBlur = 50; g.strokeStyle = '#2ad8ff'; g.lineWidth = 16; g.beginPath(); g.roundRect(150, 170, 700, 700, 200); g.stroke(); drawZ(g, 330, 370, 340, 72); g.fillStyle = '#c9f6ff'; g.beginPath(); g.arc(842, 178, 56, 0, 7); g.fill(); });
  add(plane(5.4, 5.4), new T.MeshBasicMaterial({ map: mark, transparent: true, fog: false }), 0, 3.75, -80.6);
  add(box(6.4, 1.05, 1.1), flat(0x141c44), 0, .53, -76.6); add(box(6.7, .09, 1.3), flat(0x3a4a90), 0, 1.09, -76.6); add(box(6.4, .05, .05), flat(0xbdf3ff), 0, .98, -76.02); add(box(6.4, .05, .05), flat(VIOLET), 0, .07, -76.02);
  glow(9, 2.6, 0, .5, -76, BLUE, .5);
  for (const [x, c] of [[-1.9, 'estate'], [1.9, 'dashboard']]) { const m = flat(0xffffff); loader.load(`assets/${c}.jpg`, t => { t.colorSpace = T.SRGBColorSpace; m.map = t; m.needsUpdate = true; dirty = true; }); add(box(1.16, .68, .04), flat(0x0a0e20), x, 1.6, -76.7); add(plane(1.1, .6), m, x, 1.6, -76.67); add(box(.08, .2, .08), flat(0x2b3a70), x, 1.2, -76.72); }

  /* polished floor: the whole studio again, upside down, under dark glass */
  world.traverse(o => { o.renderOrder = 2; });
  const under = world.clone(); under.scale.y = -1; under.traverse(o => { o.renderOrder = 0; o.userData = { ...o.userData, hit: null }; });
  scene.add(world, under);
  const tiles = paint(256, 256, (g) => { g.fillStyle = '#070a18'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#111a38'; g.fillRect(0, 0, 256, 2); g.fillRect(0, 0, 2, 256); }); tiles.wrapS = tiles.wrapT = T.RepeatWrapping;
  const ground = (w, len, z, a) => { const t = tiles.clone(); t.repeat.set(w / 2, len / 2); const m = new T.Mesh(plane(w, len), new T.MeshBasicMaterial({ map: t, transparent: true, opacity: a, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0, z); m.renderOrder = 1; scene.add(m); };
  ground(120, 40, 20, .74); ground(18, 82, -41, .8);
  const movers = [...world.children, ...under.children];
  const doorAll = movers.filter(o => o.userData.door), liftAll = movers.filter(o => o.userData.lift);
  targets = [...SCREEN, ...SLAB].map(s => s.face);

  /* light rain outside */
  const N = 420, drops = new Float32Array(N * 6), fall = [...Array(N)].map(() => [rnd() * 44 - 22, rnd() * 14, 1 + rnd() * 21]);
  const rainGeo = new T.BufferGeometry(); rainGeo.setAttribute('position', new T.BufferAttribute(drops, 3));
  const rain = new T.LineSegments(rainGeo, new T.LineBasicMaterial({ color: 0x9fc8ff, transparent: true, opacity: .26 })); rain.frustumCulled = false; rain.renderOrder = 3; scene.add(rain);
  const wet = dt => { fall.forEach((d, i) => { d[1] -= dt * 13; if (d[1] < 0) d[1] += 14; drops.set([d[0], d[1], d[2], d[0] + .02, d[1] + .42, d[2]], i * 6); }); rainGeo.attributes.position.needsUpdate = true; };
  wet(0);

  /* ---------- the walk: one time value, monotone curves between keys ---------- */
  // each key: time, camera x y z, look-at x y z
  const wide = [[0, 0, 1.7, 23, 0, 4.3, 0], [.06, 0, 1.7, 14, 0, 3.8, 0], [.13, 0, 1.7, 3, 0, 2.5, -10], [.185, 0, 1.7, -.8, 0, 2.3, -14], [.235, 0, 1.7, -8, 0, 2.3, -20],
    ...SCREEN.map((s, i) => [WORK_T(i), -s.s * .7, 1.85, s.z + 5.9, s.s * 1.35, 2.1, s.z]),
    [.67, 0, 1.9, -51, 0, 2.2, -62], [.72, 0, 1.95, -53.3, 0, 1.7, -63.5], [.80, 0, 1.95, -53.7, 0, 1.7, -63.6], [.89, 0, 1.8, -64.5, 0, 2.4, -78], [.96, 0, 1.75, -69.6, 0, 2.6, -80], [1, 0, 1.75, -70, 0, 2.6, -80]];
  const slim = [[0, 0, 1.7, 23, 0, 2.6, 0], [.06, 0, 1.7, 15, 0, 2.6, 0], [.13, 0, 1.7, 3, 0, 2.2, -10], [.185, 0, 1.7, 0, 0, 2, -14], [.235, 0, 1.7, -8, 0, 2, -20],
    ...SCREEN.map((s, i) => [WORK_T(i), -s.s * .9, 1.85, s.z + 7.4, s.s * 3.1, 1.5, s.z]),
    [.66, -2, 1.9, -53, -4.5, 1.7, -62], [.69, -5, 1.9, -56, -5.6, 1.7, -62], [.80, 5, 1.9, -56, 5.6, 1.7, -62], [.845, 0, 1.9, -57.5, 0, 2, -66], [.90, 0, 1.8, -65, 0, 2.4, -78], [.96, 0, 1.75, -67, 0, 2.6, -80], [1, 0, 1.75, -67.4, 0, 2.6, -80]];
  const curve = keys => { const n = keys.length, X = keys.map(k => k[0]);
    const slopes = [1, 2, 3, 4, 5, 6].map(c => { const d = [], m = Array(n).fill(0); for (let i = 0; i < n - 1; i++) d[i] = (keys[i + 1][c] - keys[i][c]) / (X[i + 1] - X[i]); for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]); return m; });
    return t => { let i = 0; while (i < n - 2 && t > X[i + 1]) i++; const h = X[i + 1] - X[i], u = clamp((t - X[i]) / h), u2 = u * u, u3 = u2 * u; return slopes.map((m, c) => (2 * u3 - 3 * u2 + 1) * keys[i][c + 1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * keys[i + 1][c + 1] + (u3 - u2) * h * m[i + 1]); }; };
  const paths = [curve(wide), curve(slim)];

  /* captions: [element, fade in from, to, fade out from, to] */
  const caps = [['street', -1, -.5, .055, .085], ['lobby', .15, .175, .205, .235], ...WORK.map((_, i) => ['w' + i, WORK_T(i) - .038, WORK_T(i) - .018, WORK_T(i) + .018, WORK_T(i) + .036]), ['packages', .69, .715, .80, .83]].map(([n, ...r]) => [$('#cap-' + n), ...r]);

  let W = 0, H = 0, slimNow = false, dirty = true, t = clamp(scrollY / road()), f = 0, held = null, desk = 0, last = performance.now(), railNow = -1;
  const size = () => { const keep = W ? t : null; W = innerWidth; H = innerHeight; slimNow = tall(); renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setSize(W, H, false); cam.aspect = W / H; cam.fov = slimNow ? 70 : clamp(2 * Math.atan(Math.tan(41 * Math.PI / 180) / cam.aspect) * 180 / Math.PI, 56, 74); dirty = true; if (keep !== null && Math.abs(keep - scrollY / road()) > .02) scrollTo(0, keep * road()); };
  size(); addEventListener('resize', size);

  const pos = new T.Vector3(), aim = new T.Vector3(), p2 = new T.Vector3(), a2 = new T.Vector3(), n = new T.Vector3();
  function close(fc) { // where to stand to look at one thing
    const o = (fc.kind === 'work' ? SCREEN : SLAB)[fc.i], v = Math.tan(cam.fov * Math.PI / 360), roomW = slimNow ? 1 : .52, roomH = slimNow ? .4 : .8;
    const d = Math.max(o.w / (2 * v * cam.aspect * roomW), o.h / (2 * v * roomH));
    n.set(Math.sin(o.g.rotation.y), 0, Math.cos(o.g.rotation.y)); a2.set(o.g.position.x, o.y, o.g.position.z); p2.copy(a2).addScaledVector(n, d);
  }
  function frame(now, dt) {
    const want = clamp(scrollY / road()), before = t;
    t = still ? want : t + (want - t) * (1 - Math.exp(-dt / .17)); if (Math.abs(want - t) < 1e-5) t = want;
    if (focus && Math.abs(scrollY - focusAt) > 60) look(null);
    const goal = focus ? 1 : 0, f0 = f; f = still ? goal : clamp(f + (goal ? dt : -dt) / .95); if (focus) held = focus;
    const deskOn = t > .945 && !focus, d0 = desk; desk = still ? +deskOn : clamp(desk + (deskOn ? dt : -dt) / .5);
    const raining = !still && t < .13;
    if (!dirty && !raining && t === before && f === f0 && desk === d0) return; dirty = false;
    if (raining) wet(dt); rain.visible = t < .13;

    const k = paths[+slimNow](t); pos.set(k[0], k[1], k[2]); aim.set(k[3], k[4], k[5]);
    const e = 1 - (1 - f) ** 3; if (f > 0 && held) { close(held); pos.lerp(p2, e); aim.lerp(a2, e); }
    cam.position.copy(pos); cam.lookAt(aim);
    const push = Math.max(e, smooth(0, 1, desk)), sx = slimNow ? 0 : Math.min(W * .19, 270) * push, sy = slimNow ? H * (desk > e ? .3 : .23) * push : 0;
    cam.setViewOffset(W, H, sx, sy, W, H);
    const open = smooth(.055, .105, t), lift = smooth(slimNow ? .82 : .81, slimNow ? .865 : .865, t) * 6;
    for (const d of doorAll) d.position.x = d.userData.door * (1.1 + 2.1 * open); for (const s of liftAll) s.position.y = s.parent === under ? lift : lift;
    renderer.render(scene, cam);

    for (const [el, a, b, c, d] of caps) { const o = smooth(a, b, t) * (1 - smooth(c, d, t)) * (1 - clamp(f * 3)); el.style.opacity = o; el.style.visibility = o > .02 ? 'visible' : 'hidden'; }
    $('#desk').classList.toggle('on', deskOn); document.body.classList.toggle('sheet', deskOn || !!focus);
    const at = t < .12 ? 0 : t < .25 ? 1 : t < .66 ? 2 : t < .9 ? 3 : 4;
    if (at !== railNow) { railNow = at; $$('#rail button').forEach((b, i) => i === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); }
  }
  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (ride) { const u = clamp((now - ride.t0) / ride.dur), e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2; scrollTo(0, ride.from + (ride.to - ride.from) * e); if (u === 1) ride = null; }
    if (!window.__hold) frame(now, dt); requestAnimationFrame(tick);
  }

  const ray = new T.Raycaster(), m = new T.Vector2();
  pick = (x, y) => { m.set(x / W * 2 - 1, 1 - y / H * 2); ray.setFromCamera(m, cam); const h = ray.intersectObjects(targets)[0]; return h && h.distance < 14 ? h.object.userData.hit : null; };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') document.body.style.cursor = !e.target.closest('button,a,.side,dialog') && pick(e.clientX, e.clientY) ? 'pointer' : ''; });
  renderer.domElement.addEventListener('webglcontextrestored', () => { dirty = true; });

  Promise.race([Promise.all(jobs), new Promise(r => setTimeout(r, 5000))]).then(() => { dirty = true; frame(0, .016); $('#stage').classList.add('on'); requestAnimationFrame(tick); jobs.forEach(j => j.then(() => { dirty = true; })); });
  window.__walk = { at(v) { window.__hold = true; scrollTo(0, v * road()); t = v; dirty = true; f = focus ? 1 : 0; desk = v > .945 && !focus ? 1 : 0; frame(0, 0); } };
}

/* what the visitor typed survives an update of the page */
const hot = window.claude?.hot;
hot?.snapshot(() => ({ name: $('#f-name').value, note: $('#f-note').value, pick: $('#f-pick').selectedIndex }));
hot?.ready?.(d => { if (d?.name) $('#f-name').value = d.name; if (d?.note) $('#f-note').value = d.note; if (d?.pick >= 0) $('#f-pick').selectedIndex = d.pick; drawMessage(); });

document.fonts.load('600 40px Jakarta').catch(() => {}).then(() => {
  try { build(); } catch (err) { console.warn('3D is not available here, showing the one-page version.', err); $('#plan').showModal(); }
});
