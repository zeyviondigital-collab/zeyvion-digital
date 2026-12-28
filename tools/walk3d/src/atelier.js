import { createWalk, $ } from './engine.js';
const P = {
  candle: { name: 'Ember Candle', price: 39, text: 'A slow, steady glow for the end of the day. Poured wax in smoked glass.', size: 'H 10 × W 9 cm', mat: 'candle_main', fin: [['Smoke', '#6d6a68'], ['Clear', '#dfe3e2']] },
  sofa: { name: 'Sora Leather Sofa', price: 1290, text: 'Low, deep and better with age. Soft leather with loose cushions.', size: 'H 78 × W 190 × D 92 cm', mat: 'sofa_main', fin: [['Tan', '#a9764f'], ['Espresso', '#4a3428']] },
  pendant: { name: 'Arc Pendant', price: 189, text: 'A generous shade that throws an even pool of light over a table.', size: 'H 30 × W 42 cm', mat: 'pendant_main', fin: [['Pale grey', '#c9c8c6'], ['Ink', '#23262b']] },
  table: { name: 'Line Side Table', price: 229, text: 'Just enough surface for a lamp, a plant and a book.', size: 'H 50 × W 42 cm', mat: 'table_main', fin: [['White', '#f3f1ec'], ['Oak', '#c39f70']] },
  lamp: { name: 'Dune Desk Lamp', price: 159, text: 'Focused light for reading and late work, with a tilting head.', size: 'H 44 × W 18 cm', mat: 'lamp_main', fin: [['Steel', '#8c8f94'], ['Ink', '#23262b']] },
  forma: { name: 'Forma Accent Chair', price: 649, text: 'A small, upright chair with a soft buttoned back. Good in a bedroom or hallway.', size: 'H 74 × W 60 × D 58 cm', mat: 'forma_main', fin: [['Ivory', '#ece8de'], ['Moss', '#5d6650'], ['Clay', '#a9674c']] },
  morrow: { name: 'Morrow Dining Chair', price: 349, text: 'A curved back and a wide seat, made for long dinners.', size: 'H 82 × W 50 × D 54 cm', mat: 'morrow_main', fin: [['Olive', '#77704f'], ['Rust', '#9c5638'], ['Cream', '#e8dfce']] },
};
const usd = v => 'USD ' + v.toLocaleString('en-US'), pick = {}, bag = [];
let walk, open = false, ended = false, placed = null, toastT;
const toast = s => { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); };
const WA = 'https://wa.me/13073461753?text=' + encodeURIComponent('Hi Zeyvion, I\'d like something similar to your concept "Atelier 3D store" for my business.');

function detail(k) {
  const d = $('#detail'); d.classList.toggle('on', !!k); if (!k) return;
  const p = P[k], i = pick[k] || 0; open = false;
  d.innerHTML = `<button class="x" data-back aria-label="Step back">×</button><h2>${p.name}</h2><p class="price">${usd(p.price)}</p><p>${p.text}</p><p class="lab">Finish: ${p.fin[i][0]}</p><div class="sw">${p.fin.map((f, n) => `<button style="background:${f[1]}" aria-label="${f[0]}" aria-pressed="${n === i}" data-fin="${n}"></button>`).join('')}</div><dl><div><dt>Size</dt><dd>${p.size}</dd></div></dl><div class="row"><button class="btn go" data-add>Add to bag</button><button class="btn line" data-back>Keep walking</button></div>`;
  d.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('back' in b.dataset) walk.look(null); else if (b.dataset.fin) { pick[k] = +b.dataset.fin; walk.tint(p.mat, p.fin[pick[k]][1]); detail(k); d.querySelector('[aria-pressed=true]').focus({ preventScroll: true }); } else if ('add' in b.dataset) { const f = p.fin[pick[k] || 0][0], l = bag.find(x => x.k === k && x.f === f); l ? l.n++ : bag.push({ k, f, n: 1 }); placed = null; drawBag(); toast(`${p.name} is in your bag`); } };
}
function drawBag() {
  const n = bag.reduce((s, l) => s + l.n, 0), sum = bag.reduce((s, l) => s + l.n * P[l.k].price, 0), show = open || ended; $('#count').textContent = n;
  const el = $('#bag'); el.classList.toggle('on', show);
  const cta = `<div class="row"><a class="btn go" href="/?concept=commerce-considered#contact">Get a store like this</a><a class="btn line" target="_blank" rel="noopener" href="${WA}">Ask on WhatsApp</a></div><div class="row" style="margin-top:10px"><a class="btn line" href="/demos/ecommerce">Full collection</a>${open ? '<button class="btn line" data-shut>Keep walking</button>' : '<button class="btn line" data-go="0">Walk again</button>'}</div>`;
  el.innerHTML = (open ? '<button class="x" data-shut aria-label="Close bag">×</button>' : '') + (placed !== null
    ? `<h2>Sample order placed</h2><p>A real customer would see their order for ${usd(placed)} confirmed here. Nothing was ordered and no payment was taken.</p>${cta}`
    : n ? `<h2>Your bag</h2><ul class="items">${bag.map((l, i) => `<li><span>${P[l.k].name}</span><em>${l.f}</em><div class="qty"><button data-q="${i},-1" aria-label="One less">−</button><span>${l.n}</span><button data-q="${i},1" aria-label="One more">+</button></div><b>${usd(P[l.k].price * l.n)}</b></li>`).join('')}</ul><dl><div><dt>Total</dt><dd>${usd(sum)}</dd></div></dl><div class="row"><button class="btn go" data-order>Place sample order</button></div>${cta.replace('btn go', 'btn line')}<small>Demo only. We never ask for payment details here.</small>`
      : `<h2>${open ? 'Your bag is empty' : 'Your store could feel like this.'}</h2><p>${open ? 'Tap a white dot in the store to pick up a piece.' : 'We build online stores people remember, with your products and your checkout.'}</p>${cta}<small>Atelier is a made-up shop by Zeyvion Digital. Pieces and prices are samples.</small>`);
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('shut' in b.dataset) { open = false; drawBag(); } else if (b.dataset.q) { const [i, d] = b.dataset.q.split(',').map(Number); if ((bag[i].n += d) < 1) bag.splice(i, 1); drawBag(); } else if ('order' in b.dataset) { placed = sum; bag.length = 0; drawBag(); } };
}
$('#bagBtn').onclick = () => { if (ended) return; const o = !open; walk?.look(null); open = o; drawBag(); };
drawBag();
const spot = (k, at, from, aim, show, fromTall) => [k, { label: P[k].name, aria: `Look closer: ${P[k].name}, ${usd(P[k].price)}`, at, from, aim, show, fromTall }];
createWalk({
  base: '/atelier-walk-in/', path: PATH, slim: SLIM, stops: [['Street', 0], ['Candle', .2], ['Sofa', .36], ['Lamp', .5], ['Forma', .66], ['Morrow', .775], ['Counter', 1]], endPanel: .93, occ: 1.6, unbaked: 1.3,
  modes: [{ lm: 'light', lmScale: LMSCALE, envIn: 'in', envOut: 'out', sky: 'sky', skyK: .5, exposure: [[0, 1.95], [.1, 1.7], [.16, 1.6], [1, 1.6]] }],
  mat: { floor: { mirror: 1.5, blur: 1.7 }, paving: { mirror: 2.2, blur: 2.6 }, brass: { env: 1.5 } }, outMats: ['paving', 'stone'],
  live: t => t < .3,
  spots: Object.fromEntries([
    spot('candle', [-1.05, 4.1, 1.47], [-.3, 2.85, 1.5], [-1.05, 4.1, 1.16], [.13, .27]),
    spot('sofa', [-2.2, 11.6, .95], [.5, 10.3, 1.35], [-2.35, 12.05, .5], [.25, .47], [.9, 9.6, 1.5]),
    spot('pendant', [-1.05, 12, 2.55], [.55, 10.4, 1.75], [-1.05, 12, 2.5], [.25, .45]),
    spot('table', [2.35, 12.6, .3], [1.0, 11.2, 1.1], [2.35, 12.6, .55], [.42, .57]),
    spot('lamp', [2.28, 12.6, 1.32], [1.4, 11.7, 1.25], [2.32, 12.6, 1.0], [.42, .57]),
    spot('forma', [-1.9, 20, 1.3], [-1.0, 18.2, 1.25], [-1.9, 20.05, .62], [.57, .84]),
    spot('morrow', [1.95, 20.6, 1.28], [1.0, 18.9, 1.25], [1.95, 20.65, .62], [.57, .84]),
  ]),
  onLook: k => { if (k) { open = false; drawBag(); } detail(k); },
}).then(w => { walk = w; new MutationObserver(() => { const e = document.body.classList.contains('end'); if (e !== ended) { ended = e; if (e) open = false; drawBag(); } }).observe(document.body, { attributes: true, attributeFilter: ['class'] }); }).catch(e => { console.warn('3D view not available:', e.message); document.body.classList.add('flat'); });
