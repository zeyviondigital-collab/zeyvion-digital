import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const TEX = '/walk3d/tex/', V3 = (x, y, z) => new T.Vector3(x, z, -y); // Blender axes to three.js

/* monotone curve through keys [t, ...values] */
function curve(keys) {
  const n = keys.length, X = keys.map(k => k[0]), D = keys[0].length - 1;
  const S = [...Array(D)].map((_, c) => { c++; const d = [], m = Array(n).fill(0); for (let i = 0; i < n - 1; i++) d[i] = (keys[i + 1][c] - keys[i][c]) / (X[i + 1] - X[i]); for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]); return m; });
  return t => { let i = 0; while (i < n - 2 && t > X[i + 1]) i++; const h = X[i + 1] - X[i], u = clamp((t - X[i]) / h), u2 = u * u, u3 = u2 * u; return S.map((m, c) => (2 * u3 - 3 * u2 + 1) * keys[i][c + 1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * keys[i + 1][c + 1] + (u3 - u2) * h * m[i + 1]); };
}

const PATCH = `
vec3 lmI = vec3(0.);
#if defined( RE_IndirectDiffuse )
  #ifdef USE_LIGHTMAP
    vec3 lmA = pow( texture2D( lightMap, vLightMapUv ).rgb, vec3( 3.2 ) );
    #ifdef TWO_LIGHTS
      vec3 lmB = pow( texture2D( lightMapB, vLightMapUv ).rgb, vec3( 3.2 ) );
      lmA = mix( lmA * uLmA, lmB * uLmB, uMix );
    #else
      lmA *= uLmA;
    #endif
    lmI = lmA * PI; irradiance += lmI;
  #else
    iblIrradiance += getIBLIrradiance( geometryNormal );
  #endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  vec3 rad = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
  #ifdef USE_LIGHTMAP
    rad *= mix( .12, 1., clamp( dot( lmI, vec3( .3333 ) ) * uOcc, 0., 1. ) );
  #endif
  #ifdef MIRROR
    vec2 suv = gl_FragCoord.xy / uRes + geometryNormal.xy * uRipple;
    float d = length( vViewPosition ), l = uBlur;
    vec2 px = uBlur * 1.6 / uRes * 2.;
    rad = ( textureLod( tMirror, suv, l ).rgb * 2. + textureLod( tMirror, suv + px * vec2( 1., .6 ), l ).rgb + textureLod( tMirror, suv - px * vec2( 1., .6 ), l ).rgb + textureLod( tMirror, suv + px * vec2( -.6, 1.4 ), l ).rgb + textureLod( tMirror, suv - px * vec2( -.6, 1.4 ), l ).rgb ) / 6. * uMirror;
  #endif
  radiance += rad;
#endif`;

export async function createWalk(cfg) {
  const road = () => document.documentElement.scrollHeight - innerHeight;
  const small = Math.min(innerWidth, innerHeight) < 700 || (navigator.deviceMemory || 8) < 4;
  const bar = $('#bar'), jobs = []; let done = 0;
  const track = p => { jobs.push(p); p.then(() => { done++; if (bar) bar.style.transform = `scaleX(${done / jobs.length})`; }); return p; };

  const renderer = new T.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', alpha: false });
  renderer.toneMapping = T.NoToneMapping; renderer.info.autoReset = true;
  const gl = renderer.getContext(); if (!renderer.capabilities.isWebGL2 || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) throw new Error('no hdr');
  $('#stage').append(renderer.domElement);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const scene = new T.Scene(), root = new T.Group(); scene.add(root); scene.background = new T.Color(0);
  const cam = new T.PerspectiveCamera(60, 1, .08, 400);

  /* ---- textures ---- */
  const tl = new T.TextureLoader(), cache = {};
  const load = (url, o = {}) => track(new Promise(ok => tl.load(url, t => { Object.assign(t, o); t.needsUpdate = true; ok(t); }, 0, () => ok(null))));
  const tile = (n, srgb) => cache[n] ||= load(TEX + n + '.webp', { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, colorSpace: srgb ? T.SRGBColorSpace : T.NoColorSpace, anisotropy: aniso });
  const pm = new T.PMREMGenerator(renderer), rg = new RGBELoader();
  const env = n => track(new Promise((ok, no) => rg.load(cfg.base + n + '.hdr', t => { t.mapping = T.EquirectangularReflectionMapping; const r = pm.fromEquirectangular(t).texture; t.dispose(); ok(r); }, 0, no)));
  const lmOpt = { colorSpace: T.NoColorSpace, flipY: false, channel: 1, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 4 };
  const lm = n => load(cfg.base + n + (small ? '-s' : '') + '.webp', lmOpt);
  const skyT = n => load(cfg.base + n + '.webp', { colorSpace: T.SRGBColorSpace, generateMipmaps: false, minFilter: T.LinearFilter });

  const M0 = cfg.modes[0], M1 = cfg.modes[1];
  const gltfP = track(new Promise((ok, no) => { const g = new GLTFLoader(); g.setMeshoptDecoder(MeshoptDecoder); g.load(cfg.base + 'model.glb', ok, 0, no); }));
  const defsP = track(fetch(cfg.base + 'materials.json').then(r => r.json()));
  const first = [lm(M0.lm), env(M0.envIn), env(M0.envOut), skyT(M0.sky)];

  /* ---- shared uniforms ---- */
  const U = { uLmA: { value: M0.lmScale }, uLmB: { value: M1 ? M1.lmScale : 1 }, uMix: { value: 0 }, uOcc: { value: cfg.occ || 1.2 }, uRes: { value: new T.Vector2(1, 1) }, tMirror: { value: null }, lightMapB: { value: null } };
  const defs = await defsP, gltf = await gltfP, [lmA, envIn, envOut, skyA] = await Promise.all(first);
  if (!lmA) throw new Error('light');
  const mats = {}, mirrors = [], envs = { in: [envIn], out: [envOut] };
  const lin = h => new T.Color(h);
  let extra = null;
  for (const [n, d] of Object.entries(defs)) {
    let m;
    if (d.kind === 'emit') { m = new T.MeshBasicMaterial({ color: lin(d.color).multiplyScalar(Math.min(d.emit, 9)) }); m.userData.base = m.color.clone(); m.userData.emit = true; }
    else if (n === 'water' || d.kind === 'std') {
      const o = cfg.mat?.[n] || {};
      m = new T.MeshStandardMaterial({ color: lin(d.color), roughness: d.rough, metalness: d.metal, side: ['sheer', 'palm', 'leaf', 'shadein', 'linen', 'boucle', 'taupe', 'clay', 'cognac', 'rug', 'sofa_main', 'forma_main', 'morrow_main'].includes(n) ? T.DoubleSide : T.FrontSide });
      if (n === 'water') { m.color.set('#0d4a50'); m.roughness = .05; m.transparent = true; m.opacity = .55; m.normalScale.set(.16, .16); tile('water_n').then(t => { m.normalMap = t; m.userData.rep = 3; setRep(m); m.needsUpdate = true; }); }
      if (d.map) tile(d.map, true).then(t => { m.map = t; m.userData.rep = d.scale; setRep(m); m.needsUpdate = true; });
      if (d.normal) tile(d.normal).then(t => { m.normalMap = t; m.normalScale.set(d.nk, d.nk); m.userData.nrep = d.nscale; setRep(m); m.needsUpdate = true; });
      if (d.bake) { m.lightMap = lmA; if (M1) m.defines = { ...m.defines, TWO_LIGHTS: '' }; }
      const zone = (cfg.outMats || []).includes(n) ? 'out' : 'in'; m.userData.zone = zone; m.envMap = envs[zone][0]; m.envMapIntensity = o.env ?? (d.bake ? 1 : (cfg.unbaked || 1));
      if (o.mirror) { m.defines = { ...m.defines, MIRROR: '' }; mirrors.push(n); }
      m.onBeforeCompile = s => {
        Object.assign(s.uniforms, U, { uMirror: { value: o.mirror || 0 }, uBlur: { value: o.blur ?? 1.6 }, uRipple: { value: o.ripple || 0 } });
        s.fragmentShader = 'uniform float uLmA,uLmB,uMix,uOcc,uMirror,uBlur,uRipple;uniform vec2 uRes;uniform sampler2D tMirror,lightMapB;\n' + s.fragmentShader.replace('#include <lights_fragment_maps>', PATCH);
      };
      m.customProgramCacheKey = () => n === 'water' ? 'w' : 'p' + !!o.mirror + !!d.bake;
    } else { m = new T.MeshStandardMaterial({ color: lin(d.color), roughness: .04, metalness: 0, transparent: true, opacity: d.alpha, depthWrite: false, side: T.DoubleSide, envMap: envIn, envMapIntensity: .9 }); m.userData.zone = 'in'; }
    m.name = n; mats[n] = m;
  }
  // map and normal map may tile at different sizes, so each gets its own transform
  function setRep(m) { const c = (t, r) => { const k = t.clone(); k.repeat.set(1 / r, 1 / r); k.needsUpdate = true; return k; }; if (m.map && !m.userData.md) { m.map = c(m.map, m.userData.rep); m.userData.md = 1; } if (m.normalMap && !m.userData.nd) { m.normalMap = c(m.normalMap, m.userData.nrep || m.userData.rep); m.userData.nd = 1; } dirty = true; }
  let dirty = true;
  const floors = [];
  gltf.scene.traverse(o => { if (!o.isMesh) return; const n = o.material.name.replace(/\.\d+$/, ''); o.material = mats[n] || new T.MeshBasicMaterial({ color: 0xff00ff }); o.matrixAutoUpdate = true; if (mirrors.includes(n)) floors.push(o); if (o.material.transparent) o.renderOrder = n === 'water' ? 1 : 3; });
  root.add(gltf.scene);

  /* ---- sky ---- */
  const skyU = { a: { value: skyA }, b: { value: skyA }, m: U.uMix, ka: { value: M0.skyK }, kb: { value: M1 ? M1.skyK : 1 } };
  const dome = new T.Mesh(new T.SphereGeometry(300, 48, 32), new T.ShaderMaterial({ side: T.DoubleSide, depthWrite: false, uniforms: skyU, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D a,b;uniform float m,ka,kb;varying vec3 d;void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.x,-n.z)/6.2831853+.5,.5+asin(n.y)/3.14159265);gl_FragColor=vec4(mix(texture2D(a,u).rgb*ka,texture2D(b,u).rgb*kb,m),1.);}' }));
  dome.renderOrder = -1; dome.frustumCulled = false; root.add(dome);

  /* ---- targets: mirror image for polished floors, then bloom and film tone ---- */
  const rtM = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }); U.tMirror.value = rtM.texture;
  const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, samples: 4 });
  const post = new T.ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms: { t: { value: rt.texture }, e: { value: 1 }, px: { value: new T.Vector2() }, fade: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform sampler2D t;uniform float e,fade;uniform vec2 px;varying vec2 u;
    vec3 L(float l){vec2 o=px*exp2(l)*.75;return(textureLod(t,u+o,l).rgb+textureLod(t,u-o,l).rgb+textureLod(t,u+vec2(o.x,-o.y),l).rgb+textureLod(t,u+vec2(-o.x,o.y),l).rgb)*.25;}
    vec3 agx(vec3 c){const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 B=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
      const mat3 S=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956);const mat3 R=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
      c=A*(S*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
      float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.22));c=l*0.+mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.16);
      c=B*c;c=pow(max(c,0.),vec3(2.2));return clamp(R*c,0.,1.);}
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){vec3 c=texture2D(t,u).rgb;vec3 b=L(2.)*.3+L(3.)*.28+L(4.)*.22+L(5.)*.2;c=mix(c,b,.085);c*=e;vec2 q=u-.5;c*=1.-dot(q,q)*.42;c=agx(c);c=mix(12.92*c,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/170.,1.);}`,
  });
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), post), pScene = new T.Scene(), pCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; pScene.add(quad);
  const clip = new T.Plane(new T.Vector3(0, -1, 0), .001);

  /* ---- walking ---- */
  const wide = curve(cfg.path), slim = curve(cfg.slim || cfg.path);
  let W = 0, H = 0, tall = false, q = small ? 1.5 : 1.75, t = clamp(scrollY / road()), f = 0, focus = null, held = null, focusAt = 0, ride = null, last = 0, clock = 0, mode = 0, wantMode = 0, railNow = -1, idle = !still, yaw = 0, yawT = 0, pit = 0, pitT = 0, drag = null, seen = 0, sum = 0, warm = 0, tried = null, adapt = true;
  const size = () => {
    const keep = W ? t : null; W = innerWidth; H = innerHeight; tall = W < H * .9; const r = Math.min(devicePixelRatio || 1, q);
    renderer.setPixelRatio(r); renderer.setSize(W, H, false); const w = Math.round(W * r), h = Math.round(H * r); rt.setSize(w, h); rtM.setSize(w >> 1, h >> 1); U.uRes.value.set(w, h); post.uniforms.px.value.set(1 / w, 1 / h);
    cam.aspect = W / H; cam.fov = tall ? 72 : clamp(2 * Math.atan(Math.tan(47 * Math.PI / 180) / cam.aspect) * 180 / Math.PI, 50, 70); dirty = true;
    if (keep !== null && Math.abs(keep - scrollY / road()) > .02) scrollTo(0, keep * road());
  };
  size(); addEventListener('resize', size);

  const api = {
    mats, get t() { return t; },
    dirty() { dirty = true; },
    goTo(v) { api.look(null); const from = scrollY, to = v * road(), d = Math.abs(to - from) / road(); if (still) return scrollTo(0, to); ride = { from, to, t0: performance.now(), dur: 1100 + 7000 * d }; },
    look(k) { focus = k; if (k) { held = cfg.spots[k]; focusAt = scrollY; ride = null; } document.body.classList.toggle('close', !!k); cfg.onLook?.(k); dirty = true; },
    get focus() { return focus; },
    tint(name, hex) { const m = mats[name]; m.userData.to = lin(hex); dirty = true; },
    async setMode(i) {
      wantMode = i;
      if (i === 1 && !extra) { document.body.classList.add('busy'); extra = Promise.all([lm(M1.lm), env(M1.envIn), env(M1.envOut), skyT(M1.sky)]); }
      if (extra) { const [b, ei, eo, sk] = await extra; if (b) U.lightMapB.value = b; envs.in[1] = ei; envs.out[1] = eo; skyU.b.value = sk || skyA; document.body.classList.remove('busy'); }
      if (still) mode = wantMode; dirty = true;
    },
  };
  U.lightMapB.value = lmA;

  const stop = () => { ride = null; };
  addEventListener('wheel', stop, { passive: true });
  addEventListener('pointerdown', e => { if (e.target.closest('button,a,.panel,dialog,input,select')) return; stop(); drag = { x: e.clientX, y: yawT, m: 0 }; });
  addEventListener('pointermove', e => { if (drag) { const d = e.clientX - drag.x; drag.m = Math.max(drag.m, Math.abs(d)); yawT = clamp(drag.y + d * (e.pointerType === 'mouse' ? .0022 : .0045), -.75, .75); dirty = true; } else if (e.pointerType === 'mouse' && !still) { yawT = (.5 - e.clientX / innerWidth) * .1; pitT = (.5 - e.clientY / innerHeight) * .045; dirty = true; } });
  const up = () => { if (drag && drag.m < 6 && focus) api.look(null); drag = null; }; addEventListener('pointerup', up); addEventListener('pointercancel', () => { drag = null; });
  addEventListener('scroll', () => { if (!drag && Math.abs(yawT) > .06) yawT *= .8; }, { passive: true });
  const stops = cfg.stops.map(s => s[1]);
  addEventListener('keydown', e => { if (e.key === 'Escape' && focus) return api.look(null); if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || document.querySelector('dialog[open]')) return; const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; const now = scrollY / road(), n = d > 0 ? stops.find(v => v > now + .01) : [...stops].reverse().find(v => v < now - .01); if (n !== undefined) api.goTo(n); });

  /* labels that sit on things in the room */
  const dots = Object.entries(cfg.spots).map(([k, s]) => { const b = document.createElement('button'); b.className = 'dot'; b.innerHTML = `<i></i><span>${s.label}</span>`; b.setAttribute('aria-label', s.aria || `Look closer: ${s.label}`); b.onclick = () => api.look(k); $('#dots').append(b); return { b, s, p: V3(...s.at), k, on: false }; });
  const caps = $$('.cap').map(el => [el, ...el.dataset.at.split(',').map(Number)]);

  const pos = new T.Vector3(), aim = new T.Vector3(), p2 = new T.Vector3(), a2 = new T.Vector3(), dir = new T.Vector3(), v = new T.Vector3(), sph = new T.Spherical();
  const water = mats.water, fire = [mats.fire, mats.flame].filter(Boolean);

  function frame(now, dt) {
    const want = clamp(scrollY / road()), t0 = t; t = still ? want : t + (want - t) * (1 - Math.exp(-dt / .22)); if (Math.abs(want - t) < 2e-5) t = want;
    if (focus && Math.abs(scrollY - focusAt) > 70) api.look(null);
    const f0 = f, goal = focus ? 1 : 0; f = still ? goal : clamp(f + (goal ? dt : -dt) / 1.25);
    const m0 = mode; if (mode !== wantMode && (wantMode === 0 || envs.in[1])) mode = clamp(mode + Math.sign(wantMode - mode) * dt / 1.6, Math.min(mode, wantMode), Math.max(mode, wantMode));
    const y0 = yaw; yaw += (yawT - yaw) * (1 - Math.exp(-dt / .25)); pit += (pitT - pit) * (1 - Math.exp(-dt / .25)); if (Math.abs(yaw - y0) > 1e-5) dirty = true;
    let tinting = false; for (const n in mats) { const m = mats[n], to = m.userData.to; if (to) { m.color.lerp(to, still ? 1 : 1 - Math.exp(-dt / .18)); if (Math.abs(m.color.r - to.r) + Math.abs(m.color.g - to.g) + Math.abs(m.color.b - to.b) < .002) { m.color.copy(to); m.userData.to = null; } tinting = true; } }
    clock += dt; const live = idle && cfg.live?.(t) && !document.hidden;
    if (!(dirty || live || tinting || t !== t0 || f !== f0 || mode !== m0)) return; dirty = false;

    const k = (tall ? slim : wide)(t); pos.copy(V3(k[0], k[1], k[2])); aim.copy(V3(k[3], k[4], k[5]));
    const e = f < .5 ? 4 * f * f * f : 1 - (2 - 2 * f) ** 3 / 2;
    if (f > 0 && held) { p2.copy(V3(...(tall && held.fromTall || held.from))); a2.copy(V3(...(held.aim || held.at))); pos.lerp(p2, e); aim.lerp(a2, e); }
    dir.subVectors(aim, pos); sph.setFromVector3(dir); sph.theta += yaw * (1 - .5 * e); sph.phi = clamp(sph.phi - pit, .5, 2.4); dir.setFromSpherical(sph); aim.copy(pos).add(dir);
    cam.position.copy(pos); cam.lookAt(aim);
    const push = Math.max(e, cfg.endPanel ? smooth(cfg.endPanel - .02, cfg.endPanel + .02, t) : 0);
    cam.setViewOffset(W, H, tall ? 0 : Math.min(W * .16, 240) * push, tall ? H * (.07 + .17 * push) : 0, W, H);

    U.uMix.value = mode; const mi = +(mode > .5);
    for (const n in mats) { const m = mats[n], z = m.userData.zone; if (z && envs[z][mi] && m.envMap !== envs[z][mi]) m.envMap = envs[z][mi]; if (m.userData.emit) m.color.copy(m.userData.base).multiplyScalar(M1 ? T.MathUtils.lerp(M0.emit || 1, M1.emit || 1, mode) : 1); }
    if (water?.normalMap) water.normalMap.offset.set(clock * .012, clock * .02);
    if (idle) for (const m of fire) m.color.multiplyScalar(.86 + .1 * Math.sin(clock * 9) + .06 * Math.sin(clock * 23.7));
    const ex = c => { const r = c.exposure; let i = 0; while (i < r.length - 2 && t > r[i + 1][0]) i++; return T.MathUtils.lerp(r[i][1], r[i + 1][1], smooth(r[i][0], r[i + 1][0], t)); };
    post.uniforms.e.value = M1 ? T.MathUtils.lerp(ex(M0), ex(M1), mode) : ex(M0);

    if (floors.length && pos.y > 0) {
      floors.forEach(o => { o.visible = false; }); root.scale.y = -1; root.updateMatrixWorld(true); renderer.clippingPlanes = [clip];
      renderer.setRenderTarget(rtM); renderer.clear(); renderer.render(scene, cam);
      renderer.clippingPlanes = []; root.scale.y = 1; root.updateMatrixWorld(true); floors.forEach(o => { o.visible = true; });
    }
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(pScene, pCam);

    for (const [el, a, b, c, d] of caps) { const o = smooth(a, b, t) * (1 - smooth(c, d, t)) * (1 - clamp(f * 3)); el.style.opacity = o; el.style.visibility = o > .02 ? 'visible' : 'hidden'; el.style.transform = `translateY(${(1 - smooth(a, b, t)) * 18}px)`; }
    for (const d of dots) { v.copy(d.p).project(cam); const near = d.p.distanceTo(cam.position), on = t > d.s.show[0] && t < d.s.show[1] && v.z < 1 && Math.abs(v.x) < .94 && Math.abs(v.y) < .86 && near < 14 && f < .05; if (on !== d.on) { d.on = on; d.b.classList.toggle('on', on); d.b.tabIndex = on ? 0 : -1; } if (on) { const X = (v.x * .5 + .5) * W; d.w ||= d.b.offsetWidth; d.b.classList.toggle('l', X + d.w > W - 14); d.b.style.transform = `translate(${X}px,${(.5 - v.y * .5) * H}px)`; } }
    document.body.classList.toggle('end', cfg.endPanel && t > cfg.endPanel && !focus);
    let at = 0; cfg.stops.forEach((s, i) => { if (t > (i ? (cfg.stops[i - 1][1] + s[1]) / 2 : -1)) at = i; });
    if (at !== railNow) { railNow = at; $$('#rail button').forEach((b, i) => i === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); }
  }
  function tick(now) {
    const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now;
    if (ride) { const u = clamp((now - ride.t0) / ride.dur), e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2; scrollTo({ top: ride.from + (ride.to - ride.from) * e, behavior: 'instant' }); if (u === 1) ride = null; }
    if (!window.__hold) { frame(now, dt);
      // Slower phones: lower the resolution, but only while that really makes it faster.
      // Some browsers cap themselves at 30 frames a second; there it would only blur the picture.
      if (adapt && raw < .5) { sum += raw; if (++seen === 60) { const avg = sum / 60; sum = seen = 0; warm++;
        if (warm > 1) { if (tried && avg > tried.avg * .85) { q = tried.q; tried = null; adapt = false; size(); if (avg > .045) idle = false; }
          else if (avg > .03 && q > .85) { tried = { q, avg }; q = Math.max(.85, q - .4); size(); warm = 0; }
          else { tried = null; if (warm > 8) adapt = false; } } } } }
    requestAnimationFrame(tick);
  }
  $('#rail').innerHTML = cfg.stops.map(([n]) => `<button aria-label="${n}"><span>${n}</span><i></i></button>`).join('');
  $$('#rail button').forEach((b, i) => { b.onclick = () => api.goTo(cfg.stops[i][1]); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); api.goTo(+b.dataset.go); } });
  renderer.domElement.addEventListener('webglcontextrestored', () => { dirty = true; });

  await Promise.race([Promise.all(jobs), new Promise(r => setTimeout(r, 15000))]);
  dirty = true; frame(0, .016); document.body.classList.add('ready'); last = performance.now(); requestAnimationFrame(tick);
  window.__walk = { api, at(v, k) { window.__hold = true; scrollTo({ top: v * road(), behavior: 'instant' }); t = v; focus = k || null; held = k ? cfg.spots[k] : held; f = k ? 1 : 0; mode = wantMode; focusAt = scrollY; document.body.classList.toggle('close', !!k); cfg.onLook?.(k || null); for (const n in mats) if (mats[n].userData.to) { mats[n].color.copy(mats[n].userData.to); mats[n].userData.to = null; } dirty = true; frame(0, 0); }, info: () => renderer.info.render };
  return api;
}
