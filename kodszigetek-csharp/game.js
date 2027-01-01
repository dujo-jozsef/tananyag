{
const $ = id => document.getElementById(id), T = THREE, KEY = 'kodszigetek-csharp-1';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let save = { done: [], at: 0, code: {}, open: false, falls: 0, kills: 0 };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };

/* ---------- jelenet ---------- */
const canvas = $('c'), R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
R.setPixelRatio(Math.min(devicePixelRatio, 1.75)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputEncoding = T.sRGBEncoding;
const S = new T.Scene(), cam = new T.PerspectiveCamera(60, 1, .1, 170); S.fog = new T.Fog('#ffbd80', 45, 130); S.fog.color.convertSRGBToLinear();
S.add(new T.HemisphereLight('#fff0d8', '#3d7f8c', .85));
const sun = new T.DirectionalLight('#fff0d8', 1); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, far: 80 }); sun.shadow.bias = -.002; S.add(sun, sun.target);
const ro = new ResizeObserver(() => { const w = $('stage').clientWidth, h = $('stage').clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }); ro.observe($('stage'));

const mats = {}, mat = (c, o) => mats[c + JSON.stringify(o || 0)] ||= (m => { m.color.convertSRGBToLinear(); m.emissive.convertSRGBToLinear(); return m; })(new T.MeshLambertMaterial({ color: c, ...o }));
const BOX = new T.BoxGeometry(1, 1, 1), BALL = new T.SphereGeometry(.5, 18, 14), GEM = new T.OctahedronGeometry(.5), CYL = new T.CylinderGeometry(.5, .5, 1, 18);
function mesh(g, c, sx, sy, sz, x, y, z, par, o) { const m = new T.Mesh(g, mat(c, o)); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = m.receiveShadow = !(o && o.transparent); (par || S).add(m); return m; }
const solids = [];
function solid(x, y, z, w, h, d, c, par, extra) { // y = a tető magassága
  const m = c && mesh(BOX, c, w, h, d, x, y - h / 2, z, par);
  const s = { x, y, z, w, h, d, m, on: true, ...extra }; solids.push(s); return s;
}
function screen(w, h, par, x, y, z) {
  const c = document.createElement('canvas'); c.width = 768; c.height = Math.round(768 * h / w); const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tx, fog: false })); m.position.set(x, y, z); par.add(m);
  return (lines, o = {}) => {
    const g = c.getContext('2d'); g.fillStyle = o.bg || '#0b2c33'; g.fillRect(0, 0, c.width, c.height);
    const n = lines.length, fs = Math.min(o.fs || 84, c.height / (n + .6) * .8), lh = fs * 1.25; g.textBaseline = 'middle';
    lines.forEach((l, i) => { const [t, col] = Array.isArray(l) ? l : [l]; let f = fs; const fam = o.mono ? '"JetBrains Mono",monospace' : '"Baloo 2",sans-serif'; g.font = `700 ${f}px ${fam}`; const tw = g.measureText(t).width; if (tw > 710) g.font = `700 ${f * 710 / tw}px ${fam}`; g.fillStyle = col || o.col || '#fff4dc'; g.textAlign = o.mono ? 'left' : 'center'; g.fillText(t, o.mono ? 34 : 384, c.height / 2 + (i - (n - 1) / 2) * lh); });
    tx.needsUpdate = true;
  };
}

/* ---------- hang ---------- */
let ac, out, sound = true;
// A böngésző csak érintés vagy kattintás után enged hangot, és háttérbe téve le is állítja: ezért minden érintésnél ébresztjük.
function wake() {
  try {
    if (!ac) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} // iPhone: néma kapcsolónál is szóljon
      ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = 3; out.connect(c).connect(ac.destination);
    }
    if (ac.state !== 'running') { const p = ac.resume(); if (p) p.catch(() => {}); }
  } catch (e) {}
}
for (const n of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(n, wake, true);
function beep(f, d = .12, type = 'square', to = f, v = .05) { if (!sound || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + .01; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .02); }
const tune = a => a.forEach((f, i) => setTimeout(() => beep(f, .2, 'triangle', f, .12), i * 110));

/* ---------- részecskék ---------- */
const bits = [];
function burst(x, y, z, c, n = 14) { if (still) n = 4; for (let i = 0; i < n; i++) { const s = .12 + Math.random() * .2; bits.push({ m: mesh(BOX, c, s, s, s, x, y, z), v: new T.Vector3((Math.random() - .5) * 9, 3 + Math.random() * 6, (Math.random() - .5) * 9), t: .9 }); } }

/* ---------- világ ---------- */
const ZONES = [
  { id: 'start', name: 'Kikötő', kind: 'start' },
  { id: 'r1', kind: 'robot' }, { id: 'a1', name: 'Nyálkarét', kind: 'arena', sub: 'szörnyharc', foes: 3 },
  { id: 'r2', kind: 'robot' }, { id: 'l', name: 'Igaz vagy hamis', kind: 'logic', sub: 'logikai műveletek' },
  { id: 'r3', kind: 'robot' }, { id: 'a2', name: 'Drónfészek', kind: 'arena', sub: 'szörnyharc', foes: 3, drones: 2 },
  { id: 'r4', kind: 'robot' }, { id: 'b', name: 'Nullák és egyesek', kind: 'binary', sub: 'kettes számrendszer' },
  { id: 'r5', kind: 'robot' }, { id: 'q', name: 'Kódolvasó', kind: 'read', sub: 'mit ír ki a program?' },
  { id: 'r6', kind: 'robot', boss: true }];
const SEGS = ['steps', 'beam', 'move', 'spin', 'crumble', 'high', 'move', 'beam', 'spin', 'crumble', 'high'];
let cur = 0; const foes = [], shots = [], movers = [];
const TOP = '#2b9c8f', SIDE = '#135662', PATH = '#f6d58b';

function island(z, i, z0) {
  const g = z.g = new T.Group(); S.add(g);
  const rob = z.kind === 'robot', d = rob ? 24 : z.kind === 'start' ? 14 : 24, x0 = rob ? -5 : -10, x1 = rob ? (z.boss ? 26 : 18) : 10, w = x1 - x0, cx = (x0 + x1) / 2, cz = z0 - d / 2;
  Object.assign(z, { z0, z1: z0 - d, x0, x1, cx, cz, i });
  solid(cx, 0, cz, w, 1, d, TOP, g); mesh(BOX, SIDE, w - 1.5, 2.4, d - 1.5, cx, -2.1, cz, g); mesh(BOX, '#0f444f', w * .6, 3, d * .6, cx + 1, -4.6, cz, g);
  const p = mesh(BOX, PATH, 3, .06, d, 0, .01, cz, g); p.castShadow = false;
  if (z.kind !== 'start') { // kapu a feladat táblájával
    for (const s of [-1, 1]) solid(s * 4.2, 6.4, z.z1 + .8, .5, 6.4, .5, '#ffc93c', g);
    mesh(BOX, '#ffc93c', 9.4, 3.9, .3, 0, 5.2, z.z1 + .75, g); z.scr = screen(9, 3.5, g, 0, 5.2, z.z1 + .95);
  }
  for (let k = 0; k < 6; k++) { const s = k % 2 ? 1 : -1, tx = s > 0 ? x1 - .9 : x0 + .9, tz = cz + (Math.floor(k / 2) - 1) * d * .36, h = 1.4 + (k * 7 % 5) * .3; mesh(CYL, '#8a4b32', .35, h, .35, tx, h / 2, tz, g); mesh(BOX, k % 3 ? '#ff7a59' : '#ffc93c', 1.5, 1.2, 1.5, tx, h + .5, tz, g); mesh(BOX, k % 3 ? '#ff9670' : '#ffd970', .95, .8, .95, tx + .1, h + 1.4, tz, g); }
}
function segment(type, z0, n) {
  const g = new T.Group(); S.add(g); const mine = [], add = (...a) => { const s = solid(...a); mine.push(s); return s; }; let z = z0;
  const next = (gap, d) => { z -= gap + d / 2; const c = z; z -= d / 2; return c; };
  if (type === 'steps') for (let k = 0; k < 5; k++) add((k % 2 ? 1 : -1) * 1.2, .3 + (k % 3) * .4, next(1.9, 3), 3.2, .7, 3, k % 2 ? '#ff8f5e' : PATH, g);
  if (type === 'high') for (let k = 0; k < 6; k++) { const s = add([0, 2.4, 0, -2.4, 0, 0][k], [.6, 1.5, 2.4, 2.4, 1.6, .7][k], next(2.1, 3.2), 3, .7, 3.2, k % 2 ? '#ff8f5e' : PATH, g); if (k === 2 || k === 4) { s.mv = { a: 2, s: 1.1, x: s.x }; movers.push(s); } }
  if (type === 'beam') { add(0, .2, next(1.6, 7), .9, .6, 7, PATH, g); add(0, .5, next(1.8, 3), 3, .7, 3, '#ff8f5e', g); add(1.4, .2, next(1.6, 7), .9, .6, 7, PATH, g); }
  if (type === 'move') { for (let k = 0; k < 4; k++) { const s = add(0, .3, next(2, 3.2), 3.4, .6, 3.2, k % 2 ? '#ff8f5e' : PATH, g); if (k !== 1) { s.mv = { a: 2.6, s: .9 + k * .15, x: 0, p: k * 1.7 }; movers.push(s); } } }
  if (type === 'crumble') for (let k = 0; k < 6; k++) { const s = add([0, 1.3, -.6, 1, -1, 0][k], .3, next(2.2, 3.1), 3, .5, 3.1, '#ffe3a8', g); s.cr = { t: 0 }; }
  if (type === 'spin') { const c = next(1.4, 16); add(0, .2, c, 6, .7, 16, PATH, g); for (const o of [4.4, -4.4]) { mesh(CYL, '#135662', .8, 1, .8, 0, .7, c + o, g); const b = mesh(BOX, '#e0245e', 6, .35, .35, 0, .62, c + o, g); movers.push({ bar: b, x: 0, z: c + o, s: o > 0 ? 1.5 : -1.7, a: o, seg: g }); } }
  mine.forEach(s => s.on = false); g.visible = false; g.position.y = -14;
  return { g, mine, end: z - 1.7, on: false, t: 0 };
}
const segs = []; { let z = 7; ZONES.forEach((o, i) => { if (o.kind === 'robot') { o.L = ROBOT[o.id]; o.name = o.L.title; o.sub = o.L.topic; } island(o, i, z); if (i < ZONES.length - 1) { segs.push(segment(SEGS[i], o.z1, i)); z = segs[i].end; } }); }
for (let i = 0; i < 34; i++) { const s = 3 + i * 7 % 9, x = (i % 2 ? 1 : -1) * (36 + i * 13 % 40), y = -14 + i * 11 % 26; mesh(BOX, '#c96a4e', s, s * .5, s, x, y, 20 - i * 13).castShadow = false; mesh(BOX, '#e58d5f', s * 1.05, s * .14, s * 1.05, x, y + s * .3, 20 - i * 13).castShadow = false; }

/* lapok a gondolkodós szigeteken */
function plates(z, xs) { z.pads = xs.map((x, k) => { const p = { x, z: z.cz, m: mesh(BOX, '#0e3f49', 3.2, .16, 3.2, x, .1, z.cz, z.g), in: false, v: 0 }; p.draw = screen(2.6, 2.6, z.g, x, .2, z.cz); z.g.children[z.g.children.length - 1].rotation.x = -Math.PI / 2; return p; }); }
const paint = (p, on, a, b) => { p.m.material = mat(on ? '#ffc93c' : '#0e3f49'); p.draw(b ? [[a], [b]] : [a], { bg: on ? '#ffc93c' : '#0e3f49', col: on ? '#0b2c33' : '#fff4dc', fs: b ? 230 : 300 }); };
const LG = ZONES[4], BN = ZONES[8], RD = ZONES[10];
plates(LG, [-6, 0, 6]); plates(BN, [-7.2, -2.4, 2.4, 7.2]); plates(RD, [-6, 0, 6]);
for (const z of [LG, BN, RD]) { const scr = z.scr; z.scr = (l, o) => { scr(l, o); z.lines = l; z.mono = !!(o && o.mono); board(z); }; }
function board(z) { if (z !== ZONES[cur]) return; const b = $('board'); b.className = z.mono ? 'mono' : ''; b.replaceChildren(...(z.lines || []).map(l => { const [t, c] = Array.isArray(l) ? l : [l], d = document.createElement('div'); d.textContent = t; if (c) d.style.color = c; return d; })); }
function drawLogic(z) { const q = LOGIC[z.r]; if (!q) return; const ok = q.f(...z.pads.map(p => !!p.v)); z.pads.forEach((p, k) => paint(p, p.v, 'ABC'[k], p.v ? 'true' : 'false')); z.scr([[`${z.r + 1}. / ${LOGIC.length}  Legyen igaz!`, '#9fd0cd'], [q.t, '#ffc93c'], [ok ? 'true' : 'false', ok ? '#7dffb0' : '#ff7d9b']]); z.ok = ok; }
function drawBin(z) { const q = BINARY[z.r]; if (!q) return; const s = z.pads.reduce((a, p, k) => a + p.v * (8 >> k), 0); z.pads.forEach((p, k) => paint(p, p.v, String(8 >> k), String(p.v))); z.scr([[`${z.r + 1}. / ${BINARY.length}  Állítsd be: ${q}`, '#ffc93c'], z.pads.map(p => p.v).join(' '), [`most: ${s}`, '#9fd0cd']]); z.ok = s === q; }
function newRead(z) { if (!z.bag || !z.bag.length) z.bag = [...READ].sort(() => Math.random() - .5); z.q = z.bag.pop(); z.ans = [...z.q.a].sort(() => Math.random() - .5); z.hold = 0; z.pads.forEach((p, k) => paint(p, 0, z.ans[k])); z.scr([[`// mit ír ki?  ${z.r}/3 kész`, '#9fd0cd'], ...z.q.c.split('\n')], { mono: true, fs: 60 }); }
function initPuzzle(z) { z.r = 0; if (z === LG) { z.pads.forEach((p, k) => p.v = LOGIC[0].s[k]); drawLogic(z); } if (z === BN) { z.pads.forEach(p => p.v = 0); drawBin(z); } if (z === RD) newRead(z); }

/* ---------- szörnyek ---------- */
function slime(x, z, zone, big) {
  const g = new T.Group(), c = big ? '#8d143c' : '#e0245e'; S.add(g); g.position.set(x, 0, z);
  const b = mesh(BALL, c, 1.5, 1.25, 1.5, 0, .55, 0, g); mesh(BALL, '#ff6d95', .35, .2, .3, -.3, 1, .3, g);
  for (const s of [-1, 1]) { mesh(BALL, '#fff', .38, .42, .25, s * .3, .75, .58, g); mesh(BALL, '#0b2c33', .18, .22, .16, s * .3, .73, .7, g); }
  mesh(BOX, '#0b2c33', .4, .08, .1, 0, .42, .73, g); mesh(BOX, '#fff', .1, .13, .1, .1, .37, .74, g);
  if (big) { mesh(CYL, '#ffc93c', .9, .25, .9, 0, 1.2, 0, g); for (let k = 0; k < 5; k++) mesh(GEM, '#ffc93c', .25, .5, .25, Math.cos(k * 1.257) * .4, 1.45, Math.sin(k * 1.257) * .4, g); g.scale.setScalar(2.4); }
  const f = { g, zone, hp: big ? 14 : 3, max: big ? 14 : 3, r: big ? 1.9 : .8, t: Math.random(), vy: 0, kx: 0, kz: 0, big, base: big ? 2.4 : 1, home: [x, z] }; foes.push(f); return f;
}
function drone(x, z, zone) { const g = new T.Group(); S.add(g); g.position.set(x, 1.7, z); mesh(BOX, '#0b2c33', 1.1, .5, 1.1, 0, 0, 0, g); mesh(BALL, '#ff5a7e', .5, .5, .5, 0, 0, .5, g); const w = mesh(BOX, '#fff4dc', 2, .06, .2, 0, .4, 0, g); const f = { g, w, zone, drone: true, hp: 2, max: 2, r: .8, t: Math.random() * 2, kx: 0, kz: 0, base: 1, home: [x, z] }; foes.push(f); }
function fill(z) { for (let k = 0; k < z.foes; k++) slime((k - 1) * 5, z.cz - 4 - k % 2 * 3, z); for (let k = 0; k < (z.drones || 0); k++) drone(k ? 7 : -7, z.cz - 7, z); }
let king, dome;
function kingUp(z) { king = slime(21, z.cz - 6, z, true); king.sleep = true; dome = new T.Mesh(BALL, new T.MeshLambertMaterial({ color: '#8fe9ff', transparent: true, opacity: .38 })); dome.scale.setScalar(7); dome.position.set(21, 1.6, z.cz - 6); S.add(dome); }
function hurtFoe(f, dx, dz) {
  if (f.sleep) return toast('A pajzs véd! Előbb a robotot programozd be.');
  f.hp--; f.kx = dx * (f.big ? 3 : 11); f.kz = dz * (f.big ? 3 : 11); f.flash = .15; beep(220, .12, 'sawtooth', 90);
  const p = f.g.position; burst(p.x, p.y + .8, p.z, '#ff6d95', 6);
  if (f.hp > 0) return; burst(p.x, p.y + 1, p.z, '#e0245e', f.big ? 60 : 18); S.remove(f.g); foes.splice(foes.indexOf(f), 1); save.kills++; beep(500, .25, 'triangle', 120, .1);
  if (f.big) { king = null; solve(f.zone); return setTimeout(win, 1200); }
  if (f.zone.kind === 'arena' && !foes.some(o => o.zone === f.zone)) solve(f.zone);
}
function shoot(x, y, z, dx, dz, s = 6) { const m = mesh(BALL, '#ff3d6e', .7, .7, .7, x, y, z, S, { emissive: '#a01040' }); shots.push({ m, dx: dx * s, dz: dz * s, t: 4 }); }

/* ---------- játékos ---------- */
const P = { x: 0, y: 0, z: 0, vy: 0, kx: 0, kz: 0, a: Math.PI, hp: 5, inv: 0, sw: 0, walk: 0, g: new T.Group() }; S.add(P.g);
{ const g = P.g; P.body = mesh(BOX, '#ff8a3d', .8, .75, .45, 0, 1.02, 0, g); mesh(BOX, '#135662', .6, .6, .28, 0, 1.05, -.34, g);
  P.head = new T.Group(); P.head.position.y = 1.4; g.add(P.head); mesh(BOX, '#f2c096', .62, .58, .58, 0, .3, 0, P.head); mesh(BOX, '#5a2d20', .7, .24, .68, 0, .6, -.03, P.head); mesh(BOX, '#5a2d20', .7, .4, .16, 0, .38, -.28, P.head);
  for (const s of [-1, 1]) mesh(BOX, '#0b2c33', .09, .14, .04, s * .15, .32, .3, P.head); mesh(BOX, '#a8503c', .2, .05, .04, 0, .14, .3, P.head);
  const limb = (x, y, w, h, c) => { const q = new T.Group(); q.position.set(x, y, 0); g.add(q); mesh(BOX, c, w, h, w, 0, -h / 2, 0, q); return q; };
  P.l1 = limb(-.2, .66, .32, .66, '#24505a'); P.l2 = limb(.2, .66, .32, .66, '#24505a'); P.a1 = limb(-.54, 1.38, .24, .7, '#f2c096'); P.a2 = limb(.54, 1.38, .24, .7, '#f2c096');
  mesh(BOX, '#e8fbff', .1, .14, 1.25, 0, -.62, .75, P.a2); mesh(BOX, '#ffc93c', .4, .14, .1, 0, -.62, .16, P.a2); }
const keys = {}, stick = { x: 0, y: 0 }; let yaw = 0, pitch = .42, lastDrag = -9, now = 0, mode = 'intro', near = null, jumpBuf = 0, coyote = 0;

function hearts() { $('hp').innerHTML = Array.from({ length: 5 }, (_, i) => `<svg viewBox="0 0 24 24" class="${i < P.hp ? '' : 'off'}"><path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z"/></svg>`).join(''); }
function toast(t, s = 3) { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => $('toast').classList.remove('on'), s * 1000); }
function spawn(i = save.at) { const z = ZONES[i]; Object.assign(P, { x: 0, y: .05, z: z.z0 - 2, vy: 0, kx: 0, kz: 0, a: Math.PI, hp: 5, inv: 1.5, gr: null }); yaw = 0; cur = i; hearts(); label(); shots.splice(0).forEach(s => S.remove(s.m)); foes.forEach(f => { if (f.zone === z) f.g.position.set(f.home[0], f.drone ? 1.7 : 0, f.home[1]); }); }
function label() { const z = ZONES[cur]; $('zone').textContent = z.name + (z.sub ? ' · ' + z.sub : ''); if (z.pads) board(z); }
function hurt(dx, dz, n = 1) { if (P.inv > 0) return; P.hp -= n; P.inv = 1.1; P.kx = dx * 11; P.kz = dz * 11; P.vy = 5; beep(160, .25, 'sawtooth', 60, .08); hearts(); if (P.hp <= 0) { save.falls++; toast('Elfogyott az életerőd. Újra a sziget elején vagy.'); spawn(); } }
function openSeg(i, quick) { const s = segs[i]; if (!s || s.on) return; s.on = true; s.g.visible = true; s.mine.forEach(o => o.on = true); s.t = quick ? 1 : 0; if (quick) s.g.position.y = 0; }
function solve(z) { if (save.done.includes(z.id)) return; save.done.push(z.id); store(); openSeg(z.i); mark(z); tune([523, 659, 784, 1047]); if (z.i < ZONES.length - 1) toast('Megoldva! Kiemelkedett az út a következő szigethez.', 4); }
function mark(z) { if (z.scr) z.scr([[z.name], ['Megoldva', '#7dffb0']]); }
function setup() {
  foes.splice(0).forEach(f => S.remove(f.g)); if (dome) S.remove(dome); king = dome = null;
  ZONES.forEach(z => { const d = save.done.includes(z.id);
    if (z.kind === 'arena') { if (!d) { fill(z); z.scr([z.name, ['Győzd le az összes szörnyet!', '#ffc93c']]); } }
    if (z.kind === 'robot') { z.scr([z.name, [z.sub, '#ffc93c']]); z.rd = 0; z.map = part(z).map(); drawGrid(z); if (z.boss) kingUp(z); }
    if (z.pads && !d) initPuzzle(z); if (d) mark(z); if (d || save.open || z.kind === 'start') openSeg(z.i, true); });
}

/* ---------- robot ---------- */
const part = z => z.L.rounds[z.rd];
const DX = [0, 1, 0, -1], DZ = [-1, 0, 1, 0], C2 = 2;
function drawGrid(z) {
  if (z.rg) { z.g.remove(z.rg); } else {
    solid(9, .3, z.cz, 15.4, .3, 19.4, '#0b2c33', z.g); solid(9, 5, z.cz, 15.4, 5, 19.4, null);
    z.term = { x: -2.6, z: z.cz + 2 }; mesh(BOX, '#0b2c33', .5, 1.1, .5, -2.6, .55, z.cz + 2, z.g); const t = mesh(BOX, '#ffc93c', 1.7, 1.1, .14, -2.6, 1.55, z.cz + 2, z.g); t.rotation.x = -.35; const s = screen(1.5, .9, z.g, -2.6, 1.57, z.cz + 2.085); z.g.children[z.g.children.length - 1].rotation.x = -.35; s(['C# kód'], { mono: true, fs: 170, col: '#7dffb0' }); solid(-2.6, 2, z.cz + 2, 1.2, 2, .6, null);
  }
  const g = z.rg = new T.Group(); z.g.add(g); const M = z.map, H = M.length, W = Math.max(...M.map(r => r.length));
  const X = c => 9 + (c - (W - 1) / 2) * C2, Z = r => z.cz + (r - (H - 1) / 2) * C2; z.at = (c, r) => [X(c), Z(r)]; z.W = W; z.H = H; z.cells = {};
  M.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === ' ') return; const o = z.cells[c + ',' + r] = { ch };
    mesh(BOX, ch === 'C' ? '#ffc93c' : (c + r) % 2 ? '#36b0a3' : '#2b9c8f', 1.9, .3, 1.9, X(c), .45, Z(r), g);
    if (ch === '#') mesh(BOX, '#ff8f5e', 1.9, 1.3, 1.9, X(c), 1.2, Z(r), g);
    if (ch === 'k') o.m = mesh(GEM, '#8ff3ff', .8, 1.2, .8, X(c), 1.3, Z(r), g, { emissive: '#1a7f92' });
    if (ch === 'm') { o.m = new T.Group(); g.add(o.m); o.m.position.set(X(c), .6, Z(r)); mesh(BALL, '#e0245e', 1.3, 1.1, 1.3, 0, .5, 0, o.m); for (const s of [-1, 1]) { mesh(BALL, '#fff', .35, .4, .2, s * .25, .7, .5, o.m); mesh(BALL, '#0b2c33', .16, .2, .14, s * .25, .68, .6, o.m); } }
    if (ch === 'C') { mesh(CYL, '#fff4dc', .1, 2, .1, X(c) - .5, 1.5, Z(r) - .5, g); mesh(BOX, '#e0245e', .9, .55, .06, X(c), 2.2, Z(r) - .5, g); }
    if (ch === 'S') z.bot = { c, r, d: 0 }; }));
  const b = z.bot, q = b.g = new T.Group(); g.add(q); q.position.set(...(([x, y]) => [x, .6, y])(z.at(b.c, b.r)));
  mesh(BOX, '#0b2c33', .35, .4, 1.2, -.48, .2, 0, q); mesh(BOX, '#0b2c33', .35, .4, 1.2, .48, .2, 0, q); mesh(BOX, '#fff4dc', .95, .7, .95, 0, .72, 0, q); mesh(BOX, '#ffc93c', .8, .5, .7, 0, 1.38, 0, q); mesh(BOX, '#0b2c33', .64, .26, .06, 0, 1.4, -.36, q); for (const s of [-1, 1]) mesh(BOX, '#7dffb0', .12, .12, .04, s * .16, 1.4, -.4, q); mesh(CYL, '#0b2c33', .06, .4, .06, 0, 1.8, 0, q); mesh(BALL, '#e0245e', .2, .2, .2, 0, 2.05, 0, q); b.arm = mesh(BOX, '#e0245e', .2, .2, .7, .6, .95, -.4, q); b.got = 0;
}
let Zed = null, run = null, speed = 1, hintNo = 0, after = null;
const say = (t, k = '') => { const m = $('msg'); m.className = k; m.textContent = t || ''; };
const front = z => { const b = z.bot; return z.cells[(b.c + DX[b.d]) + ',' + (b.r + DZ[b.d])]; };
function crash(msg, line) { const e = new Error(msg); e.cs = true; e.line = line; throw e; }
function act(z, r) { // egy robotlépés; [idő, visszatérési érték]
  const b = z.bot, n = ACT[r.act] || r.act, f = front(z), here = z.cells[b.c + ',' + b.r], p = b.g.position;
  if (n === 'print') { run.out.push(r.args[0]); say(run.out.slice(-5).join('\n')); return [.15, null]; }
  if (n === 'fal_van') return [.15, !!f && f.ch === '#'];
  if (n === 'szorny_van') return [.15, !!f && f.ch === 'm'];
  if (n === 'kristaly_van') return [.15, here.ch === 'k'];
  if (n === 'cel') return [.12, here.ch === 'C'];
  if (n === 'jobbra' || n === 'balra') { const s = n === 'jobbra' ? 1 : -1; b.d = (b.d + s + 4) % 4; b.an = { t: 0, r0: b.g.rotation.y, r1: b.g.rotation.y - s * Math.PI / 2 }; beep(330, .08); return [.38, null]; }
  if (n === 'lepj') {
    if (!f) { b.fall = 1; b.an = { t: 0, p0: p.clone(), p1: p.clone().add(new T.Vector3(DX[b.d] * 2, 0, DZ[b.d] * 2)) }; crash('A robot leesett a pályáról. Nézd meg, hány lépés fér el!', r.line); }
    if (f.ch === '#') crash('A robot falnak ment.', r.line);
    if (f.ch === 'm') crash('A robot nekiment egy szörnynek. Előbb ütni kell: robot.Uss()', r.line);
    b.c += DX[b.d]; b.r += DZ[b.d]; const [x, y] = z.at(b.c, b.r); b.an = { t: 0, p0: p.clone(), p1: new T.Vector3(x, .6, y) }; beep(420, .07); return [.42, null];
  }
  if (n === 'vedd_fel') { if (here.ch !== 'k') crash('Itt nincs kristály, amit fel lehetne venni.', r.line); here.ch = '.'; here.m.visible = false; b.got++; burst(p.x, 1.4, p.z, '#8ff3ff', 8); beep(880, .15, 'triangle', 1400, .1); return [.32, null]; }
  if (n === 'uss') { b.hit = .3; if (!f || f.ch !== 'm') crash('A robot a levegőbe ütött: itt nincs szörny.', r.line); f.ch = '.'; f.m.visible = false; const [x, y] = z.at(b.c + DX[b.d], b.r + DZ[b.d]); burst(x, 1.2, y, '#e0245e', 14); beep(240, .15, 'sawtooth', 80); return [.42, null]; }
  if (n === 'lojj') {
    if (!z.L.shoot) crash('Ezen a szigeten nincs mire lőni.', r.line);
    const left = Object.values(z.cells).filter(o => o.ch === 'k').length;
    if (left) crash(`Még ${left} kristály maradt az úton.`, r.line);
    if (r.args[0] !== b.got) crash(`A lövés ereje ${Cs.str(r.args[0])} volt, de ${b.got} kristályt szedtél fel. A pajzs kitartott.`, r.line);
    b.shot = true; burst(21, 3, z.cz - 6, '#8fe9ff', 40); beep(120, .5, 'sawtooth', 900, .1); return [.7, null];
  }
}
function begin() {
  if (after) { const f = after; after = null; return f(); }
  if (run) { stop(); line(0); return say('Megállítva. Rendezd át, és indítsd újra!'); }
  const z = Zed, code = source(); z.map = part(z).map(); drawGrid(z);
  if (code === null) return say('Van még üres hely a kódban. Koppints egy darabra!', 'bad');
  try { run = { gen: Cs.run(Cs.parse(code), CMD, {}, {}), t: .4, n: 0, out: [], ret: undefined, code: code.split('\n') }; pick(null); $('run').textContent = 'Megállítás'; $('ed').classList.add('busy'); } catch (e) { oops(e); }
}
function stop() { run = null; $('run').textContent = 'Indítás'; $('ed').classList.remove('busy'); }
function oops(e) { stop(); if (!e.cs) { console.error(e); e = { message: 'Ez a sorrend most nem futtatható. Próbálj egy másikat!' }; } say((e.line ? e.line + '. sor: ' : '') + e.message, 'bad'); line(e.line, true); beep(150, .3, 'sawtooth', 70, .07); }
function line(n, err) { [...$('blocks').children].forEach((d, i) => { d.classList.toggle('now', i === n - 1 && !err); d.classList.toggle('err', i === n - 1 && !!err); if (i === n - 1) d.scrollIntoView({ block: 'nearest' }); }); if (run && n) { const c = run.code[n - 1].trim(); if (run.last !== c) { run.last = c; say(explain(c)); } } }
// a behúzás egyezik-e a kapcsos zárójelek mélységével
function tidy() { let n = 0; return [...B.children].every(d => { const c = d.dataset.c; if (!c) return true; const t = c.trim(); if (t[0] === '}') n--; const ok = c.length - t.length === n * 4; if (t.endsWith('{')) n++; return ok; }); }
function finish() {
  const z = Zed, L = z.L, b = z.bot, left = k => Object.values(z.cells).filter(o => o.ch === k).length; stop(); line(0); let m = '';
  if (L.shoot) { if (!b.shot) m = 'A robot a végén nem lőtt.'; }
  else if (left('k')) m = `Még ${left('k')} kristály maradt a pályán.`;
  else if (left('C') && z.cells[b.c + ',' + b.r].ch !== 'C') m = 'A program lefutott, de a robot nem a zászlón áll.';
  if (m) return say(m, 'bad');
  $('blocks').classList.add('good');
  if (z.rd < L.rounds.length - 1) { say((L.shoot ? 'Talált! A pajzs megrepedt.' : 'Ez az! Jó a sorrend.') + (tidy() ? '' : ' A program így is működik, de a behúzás szerint volt egy áttekinthetőbb sorrend is.'), 'ok'); tune([523, 784]); $('run').textContent = 'Tovább a 2. részhez'; after = () => { z.rd++; load(z); }; return; }
  if (z.boss) { say('Széttört a pajzs! Most te jössz a karddal.', 'ok'); tune([523, 784, 1047]); if (king) king.sleep = false; if (dome) { S.remove(dome); dome = null; } }
  else { say('Sikerült! Megnyílt az út a következő sziget felé.', 'ok'); solve(z); }
  $('run').textContent = 'Vissza a pályára'; after = closeCode;
}
function stepRun(dt) {
  if (!run) return; run.t -= dt * speed;
  try { while (run && run.t <= 0) { const r = run.gen.next(run.ret); run.ret = undefined; if (r.done) { run.t = 9; return finish(); } if (++run.n > 1200) crash('A program nem áll le. Lehet, hogy végtelen ciklus?', r.value.line); line(r.value.line); if (r.value.act) { const [t, v] = act(Zed, r.value); run.t += t; run.ret = v; } else run.t += .09; } } catch (e) { oops(e); }
}
function moveBot(dt) {
  if (!Zed) return; const b = Zed.bot, a = b.an; b.hit = Math.max(0, (b.hit || 0) - dt); b.arm.position.z = -.4 - (b.hit > 0 ? .5 : 0);
  if (a) { a.t = Math.min(1, a.t + dt * speed / .34); const e = a.t * a.t * (3 - 2 * a.t); if (a.p1) { b.g.position.lerpVectors(a.p0, a.p1, e); } else b.g.rotation.y = a.r0 + (a.r1 - a.r0) * e; if (a.t >= 1) { b.an = null; } }
  else if (b.fall) { b.g.position.y -= dt * 7; b.g.rotation.x += dt * 4; b.g.scale.setScalar(Math.max(.01, b.g.scale.x - dt * 1.3)); }
}

/* ---------- kódblokkok ---------- */
const B = $('blocks'), explain = c => { for (const [re, f] of EXPLAIN) { const m = re.exec(c); if (m) return f(m); } return ''; };
const kind = c => /^(for|while|if|\})/.test(c) ? 'ctl' : /^(static|int|db|Lepcso)/.test(c) ? 'var' : 'cmd';
const mix = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let sel = null, gaps = [], right = [];
const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls || ''; if (text != null) e.textContent = text; return e; };
function source() { return part(Zed).sol ? [...B.children].map(d => d.dataset.c).join('\n') : gaps.some(g => !g.v) ? null : part(Zed).gap.split('\n').map(l => l).join('\n').replace(/\[\[.*?\]\]/g, (() => { let i = 0; return () => gaps[i++].v; })()); }
function pick(d) { if (sel) sel.classList.remove('sel'); sel = d; if (d) { d.classList.add('sel'); if (d.dataset.c) say(explain(d.dataset.c.trim())); } for (const i of ['up', 'down']) $(i).disabled = !d; }
function dirty() { B.classList.remove('good'); line(0); if (after) { after = null; stop(); } }
function load(z) {
  const q = part(z); after = null; hintNo = 0; gaps = []; sel = null; stop(); z.map = q.map(); drawGrid(z); B.className = q.sol ? 'order' : ''; B.replaceChildren(); B.scrollTop = 0;
  $('ttl').textContent = `${z.L.title} ${z.rd + 1}/${z.L.rounds.length}`; $('task').textContent = q.task; $('chips').replaceChildren(); $('move').hidden = !q.sol;
  const row = (l, i) => { const ind = l.match(/^ */)[0].length / 4, d = el('div', 'blk ' + kind(l.trim())); d.style.marginLeft = ind * 26 + 'px'; B.append(d); return d; };
  if (q.sol) {
    right = q.sol.split('\n'); let a; do a = mix(right); while (a.filter((l, i) => l === right[i]).length > right.length / 2);
    a.forEach(l => { const d = row(l); d.dataset.c = l; d.tabIndex = 0; d.append(el('span', 'grip'), el('code', '', l.trim())); }); say('Húzd a blokkokat a helyükre, vagy jelölj ki egyet, és mozgasd a gombokkal.');
  } else {
    q.gap.split('\n').forEach(l => { const d = row(l), c = el('code'); d.append(c); l.trim().split(/(\[\[.*?\]\])/).forEach(t => { const m = /^\[\[(.*)\]\]$/.exec(t); if (!m) return c.append(t); const g = { ok: m[1], v: '', b: el('button', 'gap', '?') }; g.b.setAttribute('aria-label', 'Üres hely'); g.b.onclick = () => { if (run) return; if (g.v) { dirty(); fillGap(g, ''); } aim2(g); }; gaps.push(g); c.append(g.b); }); });
    for (const t of mix([...new Set([...gaps.map(g => g.ok), ...q.pick])])) { const b = el('button', '', t); b.onclick = () => { if (run) return; dirty(); const g = gaps.find(g => g.on) || gaps.find(g => !g.v); if (!g) return say('Minden hely tele van. Koppints arra a részre, amit cserélnél!'); fillGap(g, t); beep(520, .07, 'triangle', 620, .08); aim2(gaps.find(g => !g.v)); say(gaps.some(g => !g.v) ? explain(t) || SENSE[t] || '' : 'Kész a program. Indítsd el, és nézd, mit csinál a robot!'); }; $('chips').append(b); }
    aim2(gaps[0]); say('Koppints lent a hiányzó kódrészre. A fehér keret mutatja, hová kerül.');
  }
  pick(null);
}
const fillGap = (g, v) => { g.v = v; g.b.textContent = v || '?'; g.b.classList.toggle('full', !!v); };
const aim2 = t => gaps.forEach(g => { g.on = g === t; g.b.classList.toggle('on', g.on); if (g.on) g.b.scrollIntoView({ block: 'nearest' }); });
function shift(d, k) { if (!d || run) return; const o = k < 0 ? d.previousElementSibling : d.nextElementSibling; if (!o) return; dirty(); k < 0 ? d.after(o) : d.before(o); d.scrollIntoView({ block: 'nearest' }); beep(440, .05, 'triangle', 520, .06); }
$('up').onclick = () => shift(sel, -1); $('down').onclick = () => shift(sel, 1);
{ let g = null; // húzás: a szomszédok ugranak át a fogott blokkon
  const middle = e => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; };
  const drop = y => { const d = g.d; let o; while ((o = d.previousElementSibling) && y < middle(o)) { d.after(o); g.moved = 1; } while ((o = d.nextElementSibling) && y > middle(o)) { d.before(o); g.moved = 1; } d.style.transform = ''; d.style.transform = `translateY(${y - middle(d)}px)`; };
  B.addEventListener('pointerdown', e => { const d = e.target.closest('.order .blk'); if (!d || run) return; pick(d); g = { d, id: e.pointerId, y: e.clientY, off: e.clientY - middle(d) }; });
  addEventListener('pointermove', e => { if (!g || e.pointerId !== g.id) return; if (!g.go) { if (Math.abs(e.clientY - g.y) < 5) return; g.go = 1; dirty(); g.d.classList.add('drag'); } const r = B.getBoundingClientRect(); if (e.clientY > r.bottom - 24) B.scrollTop += 7; if (e.clientY < r.top + 24) B.scrollTop -= 7; drop(e.clientY - g.off); });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (!g || e.pointerId !== g.id) return; g.d.style.transform = ''; g.d.classList.remove('drag'); if (g.moved) beep(520, .06, 'triangle', 620, .08); g = null; }); }
B.addEventListener('focusin', e => { const d = e.target.closest('.order .blk'); if (d && !run && d !== sel) pick(d); });
$('ed').addEventListener('keydown', e => { if (e.key === 'Escape') return closeCode(); const d = e.target.closest('.order .blk'); if (d && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); shift(d, e.key === 'ArrowUp' ? -1 : 1); d.focus(); pick(d); } });
function openCode(z) { unlock(); Zed = z; if (save.done.includes(z.id) || z.rd >= z.L.rounds.length) z.rd = 0; mode = 'code'; document.body.classList.add('code'); $('ed').hidden = false; P.g.visible = false; load(z); $('close').focus({ preventScroll: true }); }
function closeCode() { after = null; stop(); Zed = null; mode = 'play'; document.body.classList.remove('code'); $('ed').hidden = true; P.g.visible = true; for (const k in keys) keys[k] = 0; canvas.focus(); if (king && !king.sleep) toast('Most támadj! Menj közel, üss, aztán ugorj el.'); }
$('run').onclick = begin; $('close').onclick = closeCode; $('spd').onclick = () => { speed = speed === 1 ? 2 : speed === 2 ? 4 : 1; $('spd').textContent = speed + '× sebesség'; };
$('help').onclick = () => { // két tipp, utána egyenként a helyükre teszi a blokkokat
  if (run || after) return; const L = Zed.L; if (hintNo < L.hints.length) return say(L.hints[hintNo++]);
  if (part(Zed).sol) { const k = [...B.children], i = k.findIndex((d, i) => d.dataset.c !== right[i]); if (i < 0) return say('Jó a sorrend. Indítsd el!'); const d = k.slice(i).find(d => d.dataset.c === right[i]); dirty(); k[i].before(d); pick(d); say(`Ez a blokk most a helyére került: ${i + 1}. sor.`); }
  else { const g = gaps.find(g => g.v !== g.ok); if (!g) return say('Minden rész jó. Indítsd el!'); dirty(); fillGap(g, g.ok); aim2(gaps.find(g => !g.v)); say(`Ide ez való: ${g.ok}`); }
};

/* ---------- irányítás ---------- */
const press = () => { jumpBuf = .14; };
function swing() { if (mode !== 'play' || P.sw > 0) return; P.sw = .36; beep(700, .09, 'sawtooth', 300, .03); const dx = Math.sin(P.a), dz = Math.cos(P.a);
  for (const f of [...foes]) { const q = f.g.position, x = q.x - P.x, z = q.z - P.z, d = Math.hypot(x, z) || 1; if (d < 2.3 + f.r && Math.abs(q.y - P.y) < 3.2 && ((x * dx + z * dz) / d > .1 || d < 1.6)) hurtFoe(f, x / d, z / d); }
  for (const s of [...shots]) if (Math.hypot(s.m.position.x - P.x, s.m.position.z - P.z) < 2.6) { S.remove(s.m); shots.splice(shots.indexOf(s), 1); burst(s.m.position.x, 1, s.m.position.z, '#ff3d6e', 5); } }
addEventListener('keydown', e => { if (mode === 'menu' && e.key === 'Escape') return shut(); if (mode !== 'play') return; keys[e.code] = 1; if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) press(); } if (e.code.startsWith('Arrow')) e.preventDefault(); if (e.code === 'KeyF' && !e.repeat) swing(); if (e.code === 'KeyE' && near) { e.preventDefault(); openCode(near); } });
addEventListener('keyup', e => { keys[e.code] = 0; }); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
const drags = {};
// Számítógépen egy kattintás után az egér mozgatása forgatja a kamerát, az Esc engedi el. Ha a böngésző nem engedi, marad a húzás.
let lockBad = false; const locked = () => document.pointerLockElement === canvas, unlock = () => { if (document.pointerLockElement) document.exitPointerLock(); };
const grab = () => { if (locked() || lockBad) return; try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => { lockBad = true; }); } catch (e) { lockBad = true; } };
document.addEventListener('pointerlockchange', () => { if (locked()) lockBad = false; }); document.addEventListener('pointerlockerror', () => { lockBad = true; });
addEventListener('mousemove', e => { if (mode === 'play' && locked()) { yaw -= e.movementX * .0026; pitch = clamp(pitch + e.movementY * .002, .08, 1.15); lastDrag = now; } });
canvas.addEventListener('pointerdown', e => { if (mode === 'play' && e.pointerType === 'mouse') { if (locked()) return swing(); grab(); } try { canvas.setPointerCapture(e.pointerId); } catch (x) {} drags[e.pointerId] = { x: e.clientX, y: e.clientY, m: 0 }; });
canvas.addEventListener('pointermove', e => { const d = drags[e.pointerId]; if (!d || locked()) return; const x = e.clientX - d.x, y = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY; d.m += Math.abs(x) + Math.abs(y); if (mode === 'play' && d.m > 5) { yaw -= x * .006; pitch = clamp(pitch + y * .004, .08, 1.15); lastDrag = now; } });
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, e => { const d = drags[e.pointerId]; delete drags[e.pointerId]; if (d && d.m <= 5 && e.pointerType === 'mouse' && n === 'pointerup') swing(); });
{ const s = $('stick'), mv = e => { const r = s.getBoundingClientRect(); let x = (e.clientX - r.left - 62) / 46, y = (e.clientY - r.top - 62) / 46; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick.x = x; stick.y = y; $('knob').style.transform = `translate(${x * 40}px,${y * 40}px)`; };
  s.addEventListener('pointerdown', e => { s.setPointerCapture(e.pointerId); mv(e); }); s.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') mv(e); }); for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, () => { stick.x = stick.y = 0; $('knob').style.transform = ''; }); }
$('jump').addEventListener('pointerdown', e => { e.preventDefault(); press(); }); $('hit').addEventListener('pointerdown', e => { e.preventDefault(); swing(); }); $('act').onclick = () => near && openCode(near);
addEventListener('pointerdown', e => { if (e.pointerType === 'touch') document.body.classList.add('touch'); }, true); if (matchMedia('(pointer:coarse)').matches) { document.body.classList.add('touch'); $('keys').textContent = 'Bal hüvelykujj: mozgás. Jobb oldali gombok: ugrás és kard. Nézelődés: húzd az ujjad a képen.'; }

/* ---------- fizika ---------- */
const hits = (s, x, y, z) => s.on && Math.abs(x - s.x) < s.w / 2 + .38 && Math.abs(z - s.z) < s.d / 2 + .38 && y < s.y - .001 && y + 1.85 > s.y - s.h;
function axis(k, d) { P[k] += d; for (const s of solids) if (hits(s, P.x, P.y, P.z)) { if (s.y - P.y < .45 && P.vy <= 0) { P.y = s.y; continue; } P[k] = s[k] + Math.sign(P[k] - s[k]) * ((k === 'x' ? s.w : s.d) / 2 + .381); } }
function player(dt) {
  let mx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick.x, my = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0) + stick.y; const l = Math.hypot(mx, my); if (l > 1) { mx /= l; my /= l; }
  const c = Math.cos(yaw), s = Math.sin(yaw), wx = mx * c + my * s, wz = -mx * s + my * c;
  if (P.gr && P.gr.dx) P.x += P.gr.dx;
  axis('x', (wx * 7 + P.kx) * dt); axis('z', (wz * 7 + P.kz) * dt); P.kx *= Math.exp(-6 * dt); P.kz *= Math.exp(-6 * dt);
  if (l > .1) { let d = Math.atan2(wx, wz) - P.a; d = Math.atan2(Math.sin(d), Math.cos(d)); P.a += d * Math.min(1, dt * 14); if (now - lastDrag > 1.5) yaw -= mx * dt * .7; }
  jumpBuf -= dt; coyote -= dt; if (jumpBuf > 0 && coyote > 0) { P.vy = 10.6; jumpBuf = coyote = 0; beep(300, .12, 'square', 560, .04); }
  P.vy = Math.max(-24, P.vy - 28 * dt); const y0 = P.y; P.y += P.vy * dt; P.gr = null;
  for (const o of solids) if (hits(o, P.x, P.y, P.z)) { if (P.vy <= 0 && y0 >= o.y - .3) { P.y = o.y; P.vy = 0; P.gr = o; coyote = .1; if (o.cr && !o.cr.t) o.cr.t = 1; } else if (P.vy > 0 && y0 + 1.85 <= o.y - o.h + .3) { P.vy = 0; P.y = o.y - o.h - 1.86; } }
  if (P.y < -11) { save.falls++; beep(400, .4, 'triangle', 60, .08); spawn(); toast('Leestél. Innen újra próbálhatod.', 2); }
  P.inv -= dt; P.sw -= dt; const w0 = P.walk; P.walk += l * dt * 11; if (P.gr && l > .3 && Math.floor(P.walk / Math.PI) > Math.floor(w0 / Math.PI)) beep(150, .05, 'triangle', 90, .05); const w = P.gr ? Math.sin(P.walk) * .8 * Math.min(1, l * 2) : .6; P.l1.rotation.x = w; P.l2.rotation.x = -w; P.a1.rotation.x = -w; P.a2.rotation.x = P.sw > 0 ? -2.2 + (.36 - P.sw) * 6 : w * .5 - .3; P.a2.rotation.z = P.sw > 0 ? -.4 : 0;
  P.g.position.set(P.x, P.y, P.z); P.g.rotation.y = P.a; P.g.visible = P.inv <= 0 || Math.sin(now * 30) > -.3;
  const zi = ZONES.findIndex(z => P.z < z.z0 && P.z > z.z1 && P.x > z.x0 - 1 && P.x < z.x1 + 1); if (zi >= 0 && P.gr && zi !== cur) { cur = zi; save.at = zi; store(); P.hp = 5; hearts(); label(); const z = ZONES[zi]; toast(z.kind === 'robot' ? 'Menj a sárga géphez, és rakd össze a robot programját!' : z.kind === 'arena' ? 'Győzd le az összes szörnyet!' : z.kind === 'logic' ? 'Lépj a lapokra, amíg a tábla igaz nem lesz!' : z.kind === 'binary' ? 'Lépj a lapokra: az 1-es lapok értéke összeadódik.' : z.kind === 'read' ? 'Olvasd el a kódot, és állj a jó válaszra!' : z.name, 5); }
  const z = ZONES[cur]; $('board').hidden = !z.pads; near = z.kind === 'robot' && Math.hypot(P.x - z.term.x, P.z - z.term.z) < 3.4 && !(z.boss && king && !king.sleep) ? z : null; $('act').hidden = !near; if (near) $('act').textContent = document.body.classList.contains('touch') ? 'Robot programozása' : 'Robot programozása (E)';
  if (z.pads && !save.done.includes(z.id)) puzzle(z, dt);
}
function puzzle(z, dt) {
  z.pads.forEach((p, k) => { const on = P.gr && Math.abs(P.x - p.x) < 1.7 && Math.abs(P.z - p.z) < 1.7;
    if (z === RD) { if (on) { z.hold = p.in ? z.hold + dt : 0; if (z.hold > 1) { z.hold = -9; const ok = z.ans[k] === z.q.a[0]; toast((ok ? 'Jó! ' : 'Nem ez. ') + z.q.w, 6); if (ok) { z.r++; tune([659, 988]); if (z.r >= 3) return solve(z); } else { beep(150, .3, 'sawtooth', 70, .07); slime(p.x, z.cz - 7, z); } newRead(z); z.hold = -1.5; } } }
    else if (on && !p.in) { p.v = 1 - p.v; beep(p.v ? 660 : 440, .1, 'triangle', p.v ? 660 : 440, .1); z.hold = 0; (z === LG ? drawLogic : drawBin)(z); } p.in = on; });
  if (z !== RD && z.ok) { z.hold = (z.hold || 0) + dt; if (z.hold > .9) { z.r++; z.hold = 0; z.ok = false; const n = z === LG ? LOGIC : BINARY; if (z.r >= n.length) return solve(z); tune([659, 988]); if (z === LG) { z.pads.forEach((p, k) => p.v = LOGIC[z.r].s[k]); drawLogic(z); } else drawBin(z); } }
}
function world(dt) {
  for (const s of movers) { if (s.bar) { if (!s.seg.visible) continue; s.a += s.s * dt; s.bar.rotation.y = s.a; const dx = P.x - s.x, dz = P.z - s.z, al = dx * Math.cos(s.a) - dz * Math.sin(s.a), pe = dx * Math.sin(s.a) + dz * Math.cos(s.a); if (Math.abs(al) < 3.1 && Math.abs(pe) < .5 && P.y < .75 && P.y > -.5) { const d = Math.hypot(dx, dz) || 1; hurt(dx / d * .7, dz / d * .7); } }
    else { const x = s.mv.x + Math.sin(now * s.mv.s + (s.mv.p || 0)) * s.mv.a; s.dx = x - s.x; s.x = x; s.m.position.x = x; } }
  for (const s of solids) if (s.cr && s.cr.t) { s.cr.t += dt; const t = s.cr.t - 1; s.m.position.x = s.x + (t < .7 ? Math.sin(t * 60) * .05 : 0); if (t > .7 && s.on) { s.on = false; s.m.visible = false; burst(s.x, s.y, s.z, '#ffe3a8', 6); } if (t > 2.6) { s.cr.t = 0; s.on = true; s.m.visible = true; } }
  const Z = ZONES[cur];
  for (const f of [...foes]) { const p = f.g.position, dx = P.x - p.x, dz = P.z - p.z, d = Math.hypot(dx, dz) || 1, live = f.zone === Z && !f.sleep; f.t += dt; f.flash = (f.flash || 0) - dt; const z = f.zone;
    p.x = clamp(p.x + f.kx * dt, z.x0 + 1, z.x1 - 1); p.z = clamp(p.z + f.kz * dt, z.z1 + 1.5, z.z0 - 1); f.kx *= Math.exp(-6 * dt); f.kz *= Math.exp(-6 * dt);
    if (live) f.g.rotation.y = Math.atan2(dx, dz);
    if (f.drone) { p.y = 1.7 + Math.sin(now * 2 + f.home[0]) * .3; f.w.rotation.y += dt * 25; if (live && f.t > 2.4) { f.t = 0; shoot(p.x, 1.2, p.z, dx / d, dz / d); beep(520, .1, 'square', 260, .03); } if (live && d < 5) { p.x -= dx / d * 1.5 * dt; p.z -= dz / d * 1.5 * dt; } }
    else { f.vy -= 24 * dt; p.y += f.vy * dt; if (p.y <= 0) { p.y = 0; f.vy = 0; if (f.t > (f.big ? 1.5 : .8)) { f.t = 0; if (live) { f.vy = f.big ? 9 : 5.5; f.air = 1; if (f.big && !still) burst(p.x, .2, p.z, '#8d143c', 6); if (f.big && Math.random() < .6) for (let k = -1; k < 2; k++) { const a = Math.atan2(dx, dz) + k * .45; shoot(p.x, 1, p.z, Math.sin(a), Math.cos(a), 7); } } } } else if (live) { const v = f.big ? 4.6 : 4; p.x += dx / d * v * dt; p.z += dz / d * v * dt; } const q = p.y > 0 ? 1.12 : 1 - Math.sin(Math.min(1, f.t * 3) * Math.PI) * .14; f.g.scale.set(f.base / q, f.base * q, f.base / q); }
    if (f.flash > 0) f.g.scale.multiplyScalar(1.15);
    if (live && d < f.r + .45 && Math.abs(p.y - P.y) < (f.big ? 2.6 : 1.2)) hurt(dx / d, dz / d); }
  for (const s of [...shots]) { const p = s.m.position; p.x += s.dx * dt; p.z += s.dz * dt; s.t -= dt; const h = Math.hypot(p.x - P.x, p.z - P.z) < .75 && P.y < p.y + .3 && P.y + 1.8 > p.y - .3; if (h) hurt(Math.sign(s.dx) * .5, Math.sign(s.dz) * .5); if (h || s.t < 0) { S.remove(s.m); shots.splice(shots.indexOf(s), 1); } }
  const b = king && !king.sleep && Z.boss; $('boss').hidden = !b; if (b) $('boss').querySelector('b').style.width = king.hp / king.max * 100 + '%';
}

/* ---------- fő ciklus ---------- */
const eye = new T.Vector3(0, 6, 14), aim = new T.Vector3(), e2 = new T.Vector3(), a2 = new T.Vector3(); let last = 0;
function frame(t) {
  requestAnimationFrame(frame); tick(Math.min(.05, (t - last) / 1000 || 0)); last = t; R.render(S, cam);
}
function tick(dt) {
  now += dt; for (let k = 0; k < 2; k++) if (mode === 'play') { player(dt / 2); if (mode === 'play') world(dt / 2); }
  if (mode === 'code') { stepRun(dt); moveBot(dt); }
  for (const s of segs) if (s.on && s.t < 1) { s.t = Math.min(1, s.t + dt / 1.2); s.g.position.y = -14 * (1 - s.t) ** 3; }
  for (let i = bits.length; i--;) { const b = bits[i]; b.v.y -= 20 * dt; b.m.position.addScaledVector(b.v, dt); b.t -= dt; if (b.t < 0) { S.remove(b.m); bits.splice(i, 1); } }
  if (mode === 'code') { const z = Zed, w = z.W * C2 + 2, h = z.H * C2 + 1.5, tv = Math.tan(cam.fov * Math.PI / 360), d = Math.max(h * .47 / tv, w * .5 / tv / cam.aspect) + 3; a2.set(9, 0, z.cz + .3); e2.set(9, d * .86, z.cz + d * .5); }
  else if (mode === 'intro') { a2.set(cam.aspect < 1 ? -.5 : -3.4, 1.6, -4); e2.set((cam.aspect < 1 ? 3.4 : -.6) + (still ? 0 : Math.sin(now * .3)), 2.9, 7); if (cam.aspect < 1) { e2.z = 9; a2.y = -.8; } }
  else { const D = cam.aspect < 1 ? 10.5 : 8.5; a2.set(P.x, P.y + 1.4, P.z); e2.set(P.x + Math.sin(yaw) * Math.cos(pitch) * D, P.y + 1.4 + Math.sin(pitch) * D, P.z + Math.cos(yaw) * Math.cos(pitch) * D); }
  const k = 1 - Math.exp(-dt * (mode === 'play' ? 12 : 4)); eye.lerp(e2, k); aim.lerp(a2, k); cam.position.copy(eye); cam.lookAt(aim);
  sun.target.position.copy(aim); sun.position.set(aim.x - 14, aim.y + 30, aim.z + 12);
}

/* ---------- menük ---------- */
const TOTAL = ZONES.length - 1;
function menu() { unlock(); mode = 'menu'; $('menu').hidden = false; const top = save.open ? ZONES.length : Math.max(save.at, ...ZONES.map((z, i) => save.done.includes(z.id) ? i + 1 : 0)); $('list').innerHTML = ZONES.map((z, i) => `<button data-i="${i}" ${i > top ? 'disabled' : ''} class="${save.done.includes(z.id) ? 'done' : ''}"><span>${z.name}</span><small>${save.done.includes(z.id) ? 'megoldva' : z.sub || 'indulás'}</small></button>`).join(''); $('all').hidden = save.open; }
function shut() { $('menu').hidden = true; mode = 'play'; canvas.focus(); }
$('menuBtn').onclick = menu; $('back').onclick = shut; $('list').onclick = e => { const b = e.target.closest('button'); if (!b) return; save.at = +b.dataset.i; store(); spawn(); shut(); };
$('all').onclick = () => { save.open = true; store(); segs.forEach((_, i) => openSeg(i, true)); menu(); };
$('snd').onclick = () => { sound = !sound; $('snd').textContent = sound ? 'Hang' : 'Néma'; $('snd').setAttribute('aria-pressed', sound); if (sound) { wake(); tune([523, 784]); } };
function win() { unlock(); mode = 'win'; $('win').hidden = false; $('stat').textContent = `${save.done.length} / ${TOTAL} feladat megoldva, ${save.kills} szörny legyőzve, ${save.falls} újrakezdés.`; tune([523, 659, 784, 1047, 1319]); }
$('wback').onclick = () => { $('win').hidden = true; menu(); };
function start() { $('intro').hidden = true; document.body.classList.add('play'); mode = 'play'; wake(); tune([392, 523, 659]); spawn(); canvas.focus(); toast('Kövesd a világos utat az első szigetig!', 5); }
$('go').onclick = start;
$('again').onclick = () => { save = { done: [], at: 0, code: {}, open: false, falls: 0, kills: 0 }; store(); segs.forEach(s => { s.on = false; s.t = 0; s.g.visible = false; s.g.position.y = -14; s.mine.forEach(o => o.on = false); }); setup(); start(); };

save.at = clamp(save.at | 0, 0, ZONES.length - 1); setup(); hearts(); P.g.position.set(0, 0, 0); P.g.rotation.y = .5; P.x = -.6; P.g.position.x = -.6;
const more = save.at > 0 || save.done.length; $('go').textContent = more ? 'Folytatás' : 'Játék indítása'; $('again').hidden = !more;
document.fonts && Promise.all([document.fonts.load('700 40px "Baloo 2"', 'őű'), document.fonts.load('700 40px "JetBrains Mono"')]).then(() => { if (mode === 'intro') setup(); }).catch(() => {});
requestAnimationFrame(frame);
}
