import { createWalk, $, $$ } from './engine.js';
const R = {
  fire: ['The fireplace lounge', 'A six-metre wall of dark marble with a linear fire, set between two lit walnut shelves.', [['Ceiling', '6.3 m'], ['Floor', 'Travertine'], ['Seating', 'Seven']]],
  stair: ['The floating stair', 'Oak treads cantilever from the wall, with a glass side and a brass handrail.', [['Leads to', 'Four bedrooms'], ['Treads', 'Solid oak']]],
  island: ['The kitchen', 'A waterfall marble island with walnut fronts and a full-height splashback.', [['Island', '3.5 m'], ['Seats', 'Four'], ['Tops', 'Veined marble']]],
  dining: ['The dining room', 'A walnut table for eight beside a wall of glass and a private hedge garden.', [['Seats', 'Eight'], ['View', 'Garden']]],
  suite: ['The main suite', 'A quiet room in walnut and linen. The glass slides back to the terrace.', [['Floor', 'Wide oak boards'], ['Opens to', 'Sea terrace']]],
  terrace: ['The sea terrace', 'Deep sofas around a fire bowl, with a frameless glass edge.', [['Depth', '7 m'], ['Faces', 'The water']]],
};
let walk;
function detail(k) {
  const d = $('#detail'); d.classList.toggle('on', !!k); if (!k) return; const r = R[k];
  d.innerHTML = `<button class="x" data-back aria-label="Step back">×</button><h2>${r[0]}</h2><p>${r[1]}</p><dl>${r[2].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="row"><button class="btn go" data-back>Keep walking</button></div>`;
  d.onclick = e => { if (e.target.closest('[data-back]')) walk.look(null); };
}
$$('[data-mode]').forEach(b => { b.onclick = () => { if (!walk) return; walk.setMode(+b.dataset.mode); $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === b)); }; });
const spot = (k, label, at, from, aim, show, fromTall) => [k, { label, at, from, aim, show, fromTall }];
createWalk({
  base: '/estate-walk-in/', path: PATH, slim: SLIM, stops: [['Pool', 0], ['Living room', .28], ['Fireplace', .385], ['Kitchen', .52], ['Dining', .605], ['Main suite', .74], ['Terrace', 1]], endPanel: .955, occ: 1.3, unbaked: 1.5,
  modes: [
    { lm: 'evening', lmScale: LMSCALE_E, envIn: 'e-in', envOut: 'e-out', sky: 'sky-evening', skyK: .62, emit: 1, exposure: [[0, 2.0], [.15, 1.6], [.22, 1.3], [.64, 1.35], [.72, 1.9], [.84, 1.6], [.92, 1.4], [1, 1.4]] },
    { lm: 'day', lmScale: LMSCALE_D, envIn: 'd-in', envOut: 'd-out', sky: 'sky-day', skyK: 1.5, emit: .7, exposure: [[0, .85], [.15, 1], [.24, 1.95], [.64, 2.05], [.72, 2.3], [.82, 1.5], [.9, .95], [1, .9]] },
  ],
  mat: { floor: { mirror: 1.5, blur: 1.8 }, oakfloor: { mirror: 1.4, blur: 2.6 }, water: { mirror: 1.6, blur: .6, ripple: .05 }, brass: { env: 1.4 } }, outMats: ['palm', 'palmtrunk', 'water', 'grass', 'hedge', 'deck', 'stucco', 'ledge'],
  live: t => t < .5 || t > .7,
  spots: Object.fromEntries([
    spot('fire', 'Fireplace', [-6.4, 6.4, 1.75], [-2.5, 6.0, 1.75], [-6.6, 6.4, 1.35], [.22, .43], [-.4, 6.2, 1.8]),
    spot('stair', 'Floating stair', [5.9, 6.4, 3.0], [2.4, 2.6, 1.7], [6.2, 5.9, 2.3], [.19, .3]),
    spot('island', 'Marble island', [2.0, 15.4, 1.1], [.3, 13.6, 1.55], [2.8, 16.6, .95], [.44, .57], [-.4, 13.2, 1.65]),
    spot('dining', 'Dining table', [-2.9, 15.6, 1.05], [-.5, 13.9, 1.55], [-3.0, 16.6, .9], [.5, .66], [.6, 13.3, 1.65]),
    spot('suite', 'Main suite', [-3.6, 24.3, .95], [-.6, 22.4, 1.5], [-4.4, 24.6, .8], [.66, .8], [.8, 22, 1.6]),
    spot('terrace', 'Fire bowl', [0, 33.3, .95], [.1, 30.7, 1.45], [0, 34.5, 1.0], [.8, .94]),
  ]),
  onLook: detail,
}).then(w => { walk = w; new MutationObserver(() => $('#final').classList.toggle('on', document.body.classList.contains('end'))).observe(document.body, { attributes: true, attributeFilter: ['class'] }); if (location.hash === '#day') $('[data-mode="1"]').click(); }).catch(e => { console.warn('3D view not available:', e.message); document.body.classList.add('flat'); });
