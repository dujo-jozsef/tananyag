// A világ: táj, ég, növényzet, rúnakapuk, utófeldolgozás. A játékos a -z irányba halad, s = -z a megtett út.
const T = THREE; T.ColorManagement.legacyMode = false;
const $ = id => document.getElementById(id), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mixn = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const calmMotion = matchMedia('(prefers-reduced-motion:reduce)').matches, TOUCH = matchMedia('(pointer:coarse)').matches;
let seed = 7; const rs = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rr = (a, b) => a + rs() * (b - a);
const ZL = 80, NZ = 6, BOSS = NZ * ZL + 48; // szakasz hossza, szakaszok száma, a sárkány arénájának közepe

const canvas = $('c'), R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.info.autoReset = false;
const S = new T.Scene(), cam = new T.PerspectiveCamera(58, 1, .1, 1200); S.fog = new T.FogExp2('#e58a5a', .015);
const hemi = new T.HemisphereLight('#ffffff', '#333333', .6), sun = new T.DirectionalLight('#ffffff', 2); S.add(hemi, sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 110 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04;
const glow = new T.PointLight('#7fe9d6', 0, 14, 2); S.add(glow);

/* ---------- a táj alakja ---------- */
const cx = s => 10 * Math.sin(s * .021) + 5 * Math.sin(s * .047), noise = (x, z) => Math.sin(x * .31 + z * .17) * .5 + Math.sin(x * .13 - z * .29) * .7 + Math.sin(x * .57 + z * .43) * .25;
const bump = (s, m, r) => Math.max(0, 1 - ((s - m) / r) ** 2);
function wid(s) { let w = 4.6; for (let k = 0; k < NZ; k++) { w = Math.max(w, 4.6 + 11 * Math.sqrt(bump(s, k * ZL + 34, 17)), 4.6 + 4.5 * Math.sqrt(bump(s, k * ZL + 63, 8))); } return Math.max(w, 4.6 + 21 * Math.sqrt(bump(s, BOSS, 27))); }
const rise = s => sm(235, 400, s) * 16 - sm(150, 185, s) * 5 + sm(205, 240, s) * 5;
function ht(x, z) {
  const s = -z, d = Math.abs(x - cx(s)), w = wid(s), can = sm(150, 172, s) * (1 - sm(228, 248, s)), e = sm(w + .5, w + mixn(24, 11, can), d);
  const back = sm(-10, -26, s), n = noise(x, z), wall = e * (mixn(13, 30, can) + 5 * noise(x * .6, z * .6)) * (1 - sm(500, 545, s) * .75);
  return rise(s) + n * .16 + wall + back * 14 + sm(w + 24, 80, d) * 14;
}
// hangulatok az út mentén
const col = c => new T.Color(c), MOODS = [
  { s: 0, top: '#23345f', hor: '#f0935c', sun: '#ffb27a', si: 2.6, hs: '#8f9fd0', hg: '#5a4433', hi: .75, fog: .0125, aur: 0, star: .25, g: ['#4c6b38', '#7d7a35', '#6b5638'] },
  { s: 145, top: '#1f2c56', hor: '#dd7a55', sun: '#ffa56e', si: 2.4, hs: '#8896c8', hg: '#4d3b33', hi: .7, fog: .0135, aur: 0, star: .4, g: ['#4b6137', '#8a6a30', '#6b5638'] },
  { s: 170, top: '#071a2c', hor: '#1f6c7c', sun: '#8fdcff', si: 1.5, hs: '#4fa0b8', hg: '#1a3038', hi: .75, fog: .019, aur: 0, star: .8, g: ['#33525a', '#3f6a68', '#4d6266'] },
  { s: 230, top: '#081a33', hor: '#2f7f96', sun: '#a5dcff', si: 1.7, hs: '#66a5c8', hg: '#1f3440', hi: .8, fog: .016, aur: .3, star: 1, g: ['#4a6872', '#6f8d98', '#5f747c'] },
  { s: 270, top: '#0b1540', hor: '#7fa6d8', sun: '#d5e4ff', si: 1.9, hs: '#9fb8ee', hg: '#5a6a8a', hi: .7, fog: .011, aur: 1, star: 1, g: ['#c3d3ea', '#e6eefb', '#a4b4cf'] },
  { s: 385, top: '#120f3c', hor: '#7d80c0', sun: '#dcd2ff', si: 1.8, hs: '#a6a8e6', hg: '#5c5a80', hi: .65, fog: .012, aur: 1, star: 1, g: ['#bfcbe6', '#dfe4f6', '#9ea6c8'] },
  { s: 430, top: '#150d2a', hor: '#a8483a', sun: '#ffb68c', si: 2.1, hs: '#8a78b0', hg: '#3d2a30', hi: .8, fog: .0115, aur: 0, star: .7, g: ['#4a4148', '#5f4d4c', '#6b5852'] },
  { s: 600, top: '#130b28', hor: '#b2503a', sun: '#ffba90', si: 2.3, hs: '#8f80ba', hg: '#402c32', hi: .85, fog: .0085, aur: 0, star: .8, g: ['#473f47', '#5b494a', '#6a5751'] }
].map(m => { for (const k of ['top', 'hor', 'sun', 'hs', 'hg']) m[k] = col(m[k]); m.g = m.g.map(col); return m; });
const mood = { top: col(0), hor: col(0), sun: col(0), hs: col(0), hg: col(0), g: [col(0), col(0), col(0)] };
function moodAt(s, o = mood) { let i = 0; while (i < MOODS.length - 2 && s > MOODS[i + 1].s) i++; const a = MOODS[i], b = MOODS[i + 1], t = clamp((s - a.s) / (b.s - a.s), 0, 1); for (const k of ['top', 'hor', 'sun', 'hs', 'hg']) o[k].lerpColors(a[k], b[k], t); for (const k of ['si', 'hi', 'fog', 'aur', 'star']) o[k] = mixn(a[k], b[k], t); o.g.forEach((c, j) => c.lerpColors(a.g[j], b.g[j], t)); return o; }

/* ---------- geometriák ---------- */
const std = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .88, flatShading: true, ...o });
const cache = {}, mat = (c, o) => cache[c + JSON.stringify(o || 0)] ||= std(c, o);
const lit = (c, i = 2.2) => mat('#000000', { emissive: c, emissiveIntensity: i });
function merge(parts) { // [geometria, szín, mátrix-eltolás [x,y,z], méret, forgatás] részek egyetlen színezett geometriává
  const P = [], C = [], N = [], c = new T.Color(), m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
  for (const [g, color, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0]] of parts) { const h = (g.index ? g.toNonIndexed() : g.clone()); m.compose(new T.Vector3(...p), q.setFromEuler(e.set(...r)), new T.Vector3(...s)); h.applyMatrix4(m); h.computeVertexNormals(); c.set(color); const a = h.attributes.position; P.push(...a.array); N.push(...h.attributes.normal.array); for (let i = 0; i < a.count; i++) C.push(c.r, c.g, c.b); }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return o;
}
const G = { box: new T.BoxGeometry(1, 1, 1), ico: new T.IcosahedronGeometry(.5, 1), ico0: new T.IcosahedronGeometry(.5, 0), sph: new T.SphereGeometry(.5, 14, 10), cyl: new T.CylinderGeometry(.5, .5, 1, 10), cone: new T.ConeGeometry(.5, 1, 9), oct: new T.OctahedronGeometry(.5), dod: new T.DodecahedronGeometry(.5), cap: new T.CapsuleGeometry(.5, 1, 4, 10), ring: new T.RingGeometry(.9, 1, 48), disc: new T.CircleGeometry(1, 40), plane: new T.PlaneGeometry(1, 1), taper: new T.CylinderGeometry(.5, .32, 1, 9) };
function rough(g, k, sd = 3) { g = g.clone(); const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), n = 1 + k * Math.sin(x * 9.1 + sd) * Math.cos(y * 7.7 + sd * 2) * Math.sin(z * 8.3 + sd); a.setXYZ(i, x * n, y * n, z * n); } g.computeVertexNormals(); return g; }
function part(g, m, par, p = [0, 0, 0], s = [1, 1, 1], r) { const o = new T.Mesh(g, typeof m === 'string' ? mat(m) : m); o.position.set(...p); Array.isArray(s) ? o.scale.set(...s) : o.scale.setScalar(s); if (r) o.rotation.set(...r); o.castShadow = !o.material.transparent; o.receiveShadow = true; par && par.add(o); return o; }
const add = (c, o = 1, x = {}) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false, ...x });

/* talaj */
const tick = { value: 0 };
{ const W = 150, Z0 = 34, Z1 = -650, nx = 76, nz = 342, g = new T.PlaneGeometry(W, Z0 - Z1, nx, nz); g.rotateX(-Math.PI / 2); const a = g.attributes.position, c = new Float32Array(a.count * 3), m = moodAt(0, { ...mood, g: [col(0), col(0), col(0)], top: col(0), hor: col(0), sun: col(0), hs: col(0), hg: col(0) }), k = new T.Color(), rock = new T.Color();
  for (let i = 0; i < a.count; i++) { const z = a.getZ(i) + (Z0 + Z1) / 2, s = -z, x = a.getX(i) + cx(s); a.setXYZ(i, x, ht(x, z), z); moodAt(s, m); const d = Math.abs(x - cx(s)), p = 1 - sm(1.2, 3.4, d + noise(x * 2, z * 2) * .5), n = clamp(.5 + noise(x * 1.7, z * 1.3) * .5, 0, 1); k.copy(m.g[0]).lerp(m.g[1], n).lerp(m.g[2], p * .8); const st = sm(4, 15, d - wid(s)); rock.copy(m.g[2]).multiplyScalar(.62); k.lerp(rock, st * (s > 250 && s < 420 ? .55 : .85)); k.multiplyScalar(.86 + .28 * Math.abs(Math.sin(i * 12.9898) * 43758.5 % 1)); c.set([k.r, k.g, k.b], i * 3); }
  g.setAttribute('color', new T.BufferAttribute(c, 3)); g.computeVertexNormals(); const o = new T.Mesh(g, std('#ffffff', { vertexColors: true, roughness: .97 })); o.receiveShadow = true; o.frustumCulled = false; S.add(o); }

/* növényzet és sziklák, szakaszonként példányosítva, hogy csak a közeli rész rajzolódjon */
const chunks = []; {
  const birch = merge([[G.taper, '#efe9dc', [0, 2.6, 0], [.42, 5.4, .42], [Math.PI, 0, 0]], ...[.9, 1.9, 2.5, 3.6, 4.3].map((y, i) => [G.box, '#2c2622', [i % 2 ? .1 : -.1, y, .13], [.2, .1, .14], [0, i * 1.3, 0]]), [G.taper, '#e2dccd', [.5, 4.1, 0], [.12, 1.5, .12], [0, 0, -.8]]]);
  const crown = c => merge([[rough(G.ico, .3, 1), c[0], [0, 5.6, 0], [3.2, 2.6, 3.2]], [rough(G.ico, .3, 5), c[1], [1, 4.8, .5], [2.1, 1.7, 2.1]], [rough(G.ico, .3, 8), c[2], [-.9, 5, -.6], [2.2, 1.8, 2.2]], [rough(G.ico, .3, 2), c[1], [.1, 6.7, .1], [1.9, 1.6, 1.9]]]);
  const pine = c => merge([[G.cyl, '#3d2b26', [0, .7, 0], [.35, 1.6, .35]], ...[0, 1, 2, 3].map(i => [rough(G.cone, .15, i), c[i % 2], [0, 1.9 + i * 1.25, 0], [3.3 - i * .7, 2.1, 3.3 - i * .7], [0, i, 0]]), ...(c[2] ? [0, 1, 2, 3].map(i => [G.cone, c[2], [0, 2.35 + i * 1.25, 0], [2.5 - i * .6, 1.4, 2.5 - i * .6], [0, i + .4, 0]]) : [])]);
  const dead = merge([[G.taper, '#2a1c1e', [0, 2, 0], [.55, 4.4, .55], [Math.PI, 0, .05]], ...[0, 1, 2, 3, 4].map(i => [G.taper, '#33211f', [Math.cos(i * 2.2) * .7, 2.4 + i * .5, Math.sin(i * 2.2) * .7], [.2, 1.9, .2], [Math.sin(i * 2.2) * .9 + Math.PI, 0, Math.cos(i * 2.2) * .9]])]);
  const rock = merge([[rough(G.dod, .35, 2), '#ffffff', [0, .3, 0], [1.6, 1.2, 1.3]], [rough(G.dod, .3, 6), '#d8d8d8', [.8, .15, .3], [.8, .7, .8]]]);
  const cryst = merge([0, 1, 2, 3, 4].map(i => [G.oct, '#ffffff', [Math.cos(i * 1.3) * .45 * (i > 0), .8 - i * .08, Math.sin(i * 1.3) * .45 * (i > 0)], [.5 - i * .04, 2.9 - i * .4, .5 - i * .04], [Math.sin(i * 1.3) * .45, i, -Math.cos(i * 1.3) * .45 * (i > 0)]]));
  const blade = (() => { const P = [], C = []; for (let i = 0; i < 4; i++) { const a = i * 1.7, w = .03, h = .26 + (i % 3) * .11, x = Math.cos(a) * .13, z = Math.sin(a) * .13, dx = Math.cos(a + 1) * w, dz = Math.sin(a + 1) * w, lx = Math.cos(a) * .1, lz = Math.sin(a) * .1; P.push(x - dx, 0, z - dz, x + dx, 0, z + dz, x + lx, h, z + lz); C.push(.45, .45, .45, .45, .45, .45, 1.25, 1.25, 1.25); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); return g; })();
  const wind = (m, k, gr) => { m.onBeforeCompile = h => { h.uniforms.uT = tick; h.vertexShader = 'uniform float uT;\n' + h.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 ip = instanceMatrix[3].xyz; float sw = sin(uT*1.7 + ip.x*.35 + ip.z*.3) + .5*sin(uT*3.9 + ip.x); transformed.x += sw * ${k} * position.y; transformed.z += sw * ${k * .6} * position.y;\n#endif`); if (gr) h.fragmentShader = h.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);'); }; m.customProgramCacheKey = () => 'w' + k; return m; };
  const V = o => std('#ffffff', { vertexColors: true, ...o }), mTree = V(), mLeaf = wind(V({ roughness: 1 }), .012), mGrass = wind(V({ side: T.DoubleSide, flatShading: false, roughness: 1 }), .16, 1), mRock = V(), mCry = std('#9ff3ff', { vertexColors: true, emissive: '#1fb7c9', emissiveIntensity: 1.1, roughness: .25 });
  const crowns = [crown(['#d9772b', '#e89a3a', '#b9502a']), crown(['#c9a03a', '#dfba4e', '#a8792c']), crown(['#7f8b3a', '#96a046', '#66752f'])], pineF = pine(['#24453a', '#2c5244']), pineS = pine(['#2c4a58', '#36586a', '#eef4ff']);
  const mx = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), v = new T.Vector3(), sc = new T.Vector3(), cc = new T.Color(), m2 = moodAt(0, { ...mood, g: [col(0), col(0), col(0)], top: col(0), hor: col(0), sun: col(0), hs: col(0), hg: col(0) });
  for (let s0 = -24; s0 < 620; s0 += 40) {
    const g = new T.Group(); S.add(g); const lists = new Map(), put = (geo, m, x, z, sx, sy, r, color, sh = true, y = 0) => { const k = geo.uuid; if (!lists.has(k)) lists.set(k, { geo, m, a: [], sh }); lists.get(k).a.push([x, ht(x, z) + y, z, sx, sy, r, color]); };
    const side = (min, max) => { const s = rr(s0, s0 + 40), d = wid(s) + rr(min, max), x = cx(s) + (rs() < .5 ? -1 : 1) * d; return [x, -s, s]; };
    for (let i = 0; i < 46; i++) { const [x, z, s] = side(1.6, 26), k = rr(.8, 1.5), r = rr(0, 6.3); if (s < 158) { if (rs() < .68) { const c = crowns[Math.floor(rs() * 3)]; put(birch, mTree, x, z, k, k, r); put(c, mLeaf, x, z, k, k, r); } else put(pineF, mTree, x, z, k * 1.2, k * 1.35, r); } else if (s < 245) { if (i % 3 === 0) { const h = rr(.7, 2.4); put(cryst, mCry, x, z, h, h * 1.2, r); } } else if (s < 410) { if (i % 3) put(pineS, mTree, x, z, k * 1.1, k * 1.3, r); } else if (i % 2) put(dead, mTree, x, z, k * 1.2, k * 1.4, r); }
    for (let i = 0; i < 26; i++) { const [x, z, s] = side(-.4, 20), k = rr(.5, 2.2); moodAt(s, m2); cc.copy(m2.g[2]).multiplyScalar(rr(.9, 1.4)); put(rock, mRock, x, z, k, k * rr(.8, 1.5), rr(0, 6.3), cc.clone()); }
    const n = s0 < 150 ? (TOUCH ? 1100 : 2300) : s0 < 250 ? 350 : 260; for (let i = 0; i < n; i++) { const s = rr(s0, s0 + 40), w = wid(s) + 7, x = cx(s) + rr(-w, w), d = Math.abs(x - cx(s)); if (d < 2.4 && rs() < .85) continue; moodAt(s, m2); cc.copy(m2.g[0]).lerp(m2.g[1], rs()).multiplyScalar(1.25); if (s < 158 && rs() < .035) cc.set(rs() < .5 ? '#f2d9a0' : '#e4572e').multiplyScalar(1.2); const k = rr(.7, 1.6); put(blade, mGrass, x, -s, k, k, rr(0, 6.3), cc.clone(), false); }
    for (const l of lists.values()) { const im = new T.InstancedMesh(l.geo, l.m, l.a.length); l.a.forEach(([x, y, z, sx, sy, r, c], i) => { im.setMatrixAt(i, mx.compose(v.set(x, y, z), q.setFromAxisAngle(up, r), sc.set(sx, sy, sx))); if (c) im.setColorAt(i, c); }); im.castShadow = l.sh; im.receiveShadow = true; im.frustumCulled = false; g.add(im); }
    chunks.push({ s: s0 + 20, g });
  }
}

/* kopjafák (faragott oszlopok) lámpással, rúnakövek, kapuk */
const RUNE = '#6ff0da', EMB = '#ff7a3c', gates = [], lamps = [];
const post = merge([[G.box, '#5b3b2a', [0, .9, 0], [.34, 1.8, .34]], [G.oct, '#7a4f35', [0, 1.95, 0], [.62, .6, .62]], [G.box, '#5b3b2a', [0, 2.3, 0], [.24, .4, .24], [0, .78, 0]], [G.sph, '#8a5a3b', [0, 2.65, 0], [.46, .42, .46]], [G.cone, '#a3402c', [0, 3.05, 0], [.4, .6, .4]], [G.box, '#4a2f22', [.32, 1.75, 0], [.6, .09, .09]]]);
for (let s = 4; s < 470; s += 13) { const k = Math.round(s / 13) % 2 ? 1 : -1, x = cx(s) + k * Math.min(wid(s) - .7, 9), z = -s, g = new T.Group(); g.position.set(x, ht(x, z) - .1, z); g.rotation.y = k > 0 ? Math.PI : 0; S.add(g); const m = new T.Mesh(post, std('#ffffff', { vertexColors: true })); m.castShadow = true; g.add(m); part(G.oct, lit(s < 160 ? '#ffb054' : s < 420 ? RUNE : EMB, 3), g, [.6, 1.42, 0], [.24, .36, .24]); lamps.push(g); }
const glyph = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d'); g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; const L = [[0, 0, 0, 1], [0, 0, .5, .25], [0, 1, .5, .7], [.5, 0, .5, 1], [0, .5, .5, .5], [0, 0, .5, 1], [.5, 0, 0, 1], [0, .3, .5, .55]]; for (let y = 0; y < 6; y++) for (let x = 0; x < 7; x++) { for (let i = 0; i < 3; i++) { const l = L[(x * 5 + y * 3 + i * (2 + x % 2)) % 8]; g.beginPath(); g.moveTo(24 + x * 70 + l[0] * 40, 20 + y * 82 + l[1] * 50); g.lineTo(24 + x * 70 + l[2] * 40, 20 + y * 82 + l[3] * 50); g.stroke(); } } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; })();
for (let k = 0; k < NZ; k++) {
  const s = k * ZL + 76, x = cx(s), y = ht(x, -s), g = new T.Group(), c = ['#7b7768', '#7b7768', '#4f6a70', '#8b9ab5', '#8b8fb5', '#5a4246'][k]; g.position.set(x, y, -s); S.add(g);
  for (const d of [-1, 1]) { part(rough(G.box, .1, k + d), c, g, [d * 4.6, 2.6, 0], [2.2, 6.4, 2.2]); part(G.box, c, g, [d * 4.6, 5.9, 0], [2.7, .6, 2.7]); part(rough(G.dod, .3, d), c, g, [d * 6.8, .8, .3], [3.4, 4, 3]); part(rough(G.dod, .3, d + 2), c, g, [d * 9.3, 1.6, 0], [4, 6.5, 3.4]); const p = part(G.plane, add(RUNE, .55, { map: glyph }), g, [d * 4.6, 2.7, 1.16], [1.5, 4.6, 1]); p.material.map = glyph; }
  part(rough(G.box, .08, k), c, g, [0, 6.9, 0], [12.4, 1.5, 2]); part(G.oct, lit(RUNE, 2.4), g, [0, 7, 1.05], [.9, 1.1, .4]); for (const d of [-1, 1]) part(G.cone, c, g, [d * 5.4, 8.4, 0], [1, 2.4, 1], [0, 0, -d * .35]);
  const bar = part(G.plane, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { t: tick, o: { value: 1 }, m: { value: glyph }, c: { value: col(RUNE) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float t,o;uniform sampler2D m;uniform vec3 c;void main(){float g=texture2D(m,u*vec2(1.3,1.)+vec2(0.,-t*.04)).a;float e=smoothstep(.0,.25,u.x)*smoothstep(1.,.75,u.x);float w=.5+.5*sin(u.y*18.-t*2.+sin(u.x*9.+t));gl_FragColor=vec4(c*(.12+.16*w+g*1.3+pow(1.-e,2.)*.6),o);}' }), g, [0, 3.1, 0], [7.4, 6.4, 1]); bar.castShadow = false;
  const sh = k * ZL + 64, hx = cx(sh) + 3.6, h = new T.Group(); h.position.set(hx, ht(hx, -sh), -sh); S.add(h); part(rough(G.cyl, .05, k), c, h, [0, .15, 0], [3.4, .5, 3.4]); part(rough(G.cyl, .05, k + 1), c, h, [0, .5, 0], [2.3, .4, 2.3]); part(rough(G.taper, .1, k), c, h, [0, 1, 0], [1, .9, 1]); for (let i = 0; i < 6; i++) part(rough(G.box, .15, i), c, h, [Math.cos(i * 1.047) * 2.5, .6, Math.sin(i * 1.047) * 2.5], [.55, 1.3 + i % 3 * .5, .4], [0, -i * 1.047, .08]);
  const gem = part(G.oct, lit(RUNE, 2.6), h, [0, 2.3, 0], [.75, 1.25, .75]), ring = part(G.ring, add(RUNE, .8), h, [0, .75, 0], [1.7, 1.7, 1.7], [-Math.PI / 2, 0, 0]);
  gates.push({ s, bar, open: 0, x: hx, z: -sh, h, gem, ring });
}

/* az égig érő fa a láthatáron */
{ const g = new T.Group(); g.position.set(cx(640), 6, -668); S.add(g); const m = new T.MeshBasicMaterial({ color: '#2a1326', fog: false }), m2 = new T.MeshBasicMaterial({ color: '#4a1d2c', fog: false }), pts = [];
  for (let i = 0; i < 9; i++) { const a = i * .7, p = []; for (let j = 0; j < 9; j++) { const t = j / 8, r = 15 * (1 - t) ** 1.6 + 2.8 + (t > .62 ? (t - .62) ** 1.3 * 105 : 0); p.push(new T.Vector3(Math.cos(a + t * 1.6) * r, t * 135 - 6, Math.sin(a + t * 1.6) * r)); } const c = new T.CatmullRomCurve3(p); const o = new T.Mesh(new T.TubeGeometry(c, 30, 3.1, 6), i % 3 ? m : m2); o.frustumCulled = false; g.add(o); const e = c.getPoint(1); for (let j = 0; j < 210; j++) { const r = 30 * Math.cbrt(Math.random()), u = Math.random() * 6.28, w = Math.acos(2 * Math.random() - 1); pts.push(e.x + r * Math.sin(w) * Math.cos(u), e.y + r * .5 * Math.cos(w) + 4, e.z + r * Math.sin(w) * Math.sin(u)); } }
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(pts, 3)); const leaf = new T.Points(pg, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: tick }, vertexShader: 'uniform float t;varying float k;void main(){vec4 v=modelViewMatrix*vec4(position,1.);k=.55+.45*sin(t*1.3+position.x*3.+position.y);gl_PointSize=min(26.,1500./-v.z);gl_Position=projectionMatrix*v;}', fragmentShader: 'varying float k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(1.,.42,.16),vec3(1.,.8,.4),k)*k,smoothstep(.5,.0,d)*.75);}' })); leaf.frustumCulled = false; g.add(leaf);
  const root = std('#3a2023'); for (let i = 0; i < 9; i++) { const a = i * .42 + 1.35, c = new T.CatmullRomCurve3([0, 1, 2, 3].map(j => new T.Vector3(Math.cos(a + j * .12) * (16 + j * 15), [16, 9, 3.5, -3][j], Math.sin(a + j * .12) * (14 + j * 14)))); const o = new T.Mesh(new T.TubeGeometry(c, 14, 2.4, 7), root); o.castShadow = true; g.add(o); } }

/* ég */
const skyU = { top: { value: col('#000') }, hor: { value: col('#000') }, sunc: { value: col('#000') }, sd: { value: new T.Vector3(0, .3, -1) }, aur: { value: 0 }, star: { value: 0 }, t: tick };
const sky = new T.Mesh(new T.SphereGeometry(900, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: skyU, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform vec3 top,hor,sunc,sd;uniform float aur,star,t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1)*.27+n(p*4.3)*.14+n(p*8.7)*.07;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.6));float m=max(dot(v,normalize(sd)),0.);c+=sunc*(pow(m,9.)*.32+pow(m,70.)*.5+smoothstep(.9988,.9992,m)*2.6);
vec2 p=v.xz/(v.y+.18);float cl=smoothstep(.42,.85,fb(p*1.3+vec2(t*.006,0.)));c=mix(c,mix(hor*1.15,sunc*.55,pow(m,3.)*.7),cl*.62*smoothstep(.02,.22,y)*(1.-aur*.6));
vec2 g=floor(v.xz/(v.y+.35)*170.);float s=h(g);c+=star*step(.9965,s)*smoothstep(.12,.45,y)*(.5+.5*sin(t*2.+s*900.))*(1.-cl)*.9;
float a=0.;for(int i=0;i<3;i++){float f=float(i);float x=p.x*.9+f*.7+n(vec2(p.y*.7+t*.05,f*7.))*1.7;a+=exp(-abs(sin(x*1.4))*7.)*(.5+.5*n(vec2(p.y*5.+f,t*.3)));}c+=aur*a*smoothstep(.1,.4,y)*mix(vec3(.12,.95,.6),vec3(.5,.3,1.),smoothstep(.3,.9,y))*.42;
gl_FragColor=vec4(c,1.);}` })); sky.frustumCulled = false; sky.renderOrder = -1; S.add(sky);

/* ---------- részecskék ---------- */
const PN = 1100, pp = { p: new Float32Array(PN * 3), c: new Float32Array(PN * 3), z: new Float32Array(PN), v: [], n: 0 }; for (let i = 0; i < PN; i++) pp.v.push({ x: 0, y: 0, z: 0, l: 0, m: 1, g: 0, s: 0, d: 0 });
const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pp.p, 3)); pg.setAttribute('color', new T.BufferAttribute(pp.c, 3)); pg.setAttribute('sz', new T.BufferAttribute(pp.z, 1)); const pU = { h: { value: 600 } };
const pts = new T.Points(pg, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexColors: true, uniforms: pU, vertexShader: 'attribute float sz;uniform float h;varying vec3 k;void main(){k=color;vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=min(180.,sz*h/max(.3,-v.z));gl_Position=projectionMatrix*v;}', fragmentShader: 'varying vec3 k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(k,smoothstep(.5,.05,d));}' })); pts.frustumCulled = false; S.add(pts);
const pc = new T.Color();
function spark(x, y, z, c, o = {}) { const i = pp.n = (pp.n + 1) % PN, v = pp.v[i]; pp.p.set([x, y, z], i * 3); pc.set(c).multiplyScalar(o.b || 1.6); v.r = pc.r; v.gg = pc.g; v.b = pc.b; v.x = o.vx || 0; v.y = o.vy || 0; v.z = o.vz || 0; v.l = v.m = o.l || .7; v.g = o.g || 0; v.s = o.s || .2; v.d = o.d ?? 1.5; }
function burst(x, y, z, c, n = 14, k = 6, o = {}) { if (calmMotion) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, u = Math.random() * 1.6 - .5, q = k * (.4 + Math.random() * .8); spark(x, y, z, c, { vx: Math.cos(a) * q, vy: u * q + 1, vz: Math.sin(a) * q, g: 9, s: .12 + Math.random() * .16, l: .35 + Math.random() * .5, ...o }); } }
function stepParts(dt) { for (let i = 0; i < PN; i++) { const v = pp.v[i]; if (v.l <= 0) { pp.z[i] = 0; continue; } v.l -= dt; const k = Math.exp(-v.d * dt), j = i * 3; v.x *= k; v.y = v.y * k - v.g * dt; v.z *= k; pp.p[j] += v.x * dt; pp.p[j + 1] += v.y * dt; pp.p[j + 2] += v.z * dt; const f = Math.max(0, v.l / v.m); pp.c[j] = v.r * f; pp.c[j + 1] = v.gg * f; pp.c[j + 2] = v.b * f; pp.z[i] = v.s * (.4 + .6 * f); } for (const a of ['position', 'color', 'sz']) pg.attributes[a].needsUpdate = true; }

/* ---------- utófeldolgozás: fényudvar, színezés, sötétülő szélek ---------- */
const FS = new T.Mesh(new T.PlaneGeometry(2, 2)); FS.frustumCulled = false; const fsS = new T.Scene(), fsC = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); fsS.add(FS);
const sh = (f, u) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;' + f });
const rt = (o = {}) => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false, ...o }), rMain = rt({ depthBuffer: true, samples: 4 }), rA = [rt(), rt(), rt()], rB = [rt(), rt(), rt()];
const mBright = sh('uniform sampler2D m;void main(){vec3 c=min(texture2D(m,u).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.85,1.7,l),1.);}', { m: { value: null } });
const mBlur = sh('uniform sampler2D m;uniform vec2 d;void main(){vec3 c=texture2D(m,u).rgb*.227;c+=(texture2D(m,u+d*1.385).rgb+texture2D(m,u-d*1.385).rgb)*.316;c+=(texture2D(m,u+d*3.23).rgb+texture2D(m,u-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { m: { value: null }, d: { value: new T.Vector2() } });
const mEnd = sh(`uniform sampler2D m,a,b,c;uniform float hurt,rage,bl,asp,t;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 k=texture2D(m,u).rgb+(texture2D(a,u).rgb*.5+texture2D(b,u).rgb*.42+texture2D(c,u).rgb*.4)*bl;vec2 q=(u-.5)*vec2(min(asp,1.3),1.);float v=dot(q,q);k*=1.-v*.75;k=mix(k,k*vec3(.75,1.05,1.2)+vec3(0.,.035,.05)*v*3.,rage);k=aces(k*1.02);float g=dot(k,vec3(.3,.59,.11));k=mix(vec3(g),k,1.1);k=mix(k,vec3(.55,.03,.02),hurt*smoothstep(.06,.5,v));k=pow(k,vec3(1./2.2));k+=(fract(sin(dot(u*917.+t,vec2(12.98,78.2)))*43758.5)-.5)*.014;gl_FragColor=vec4(k,1.);}`, { m: { value: null }, a: { value: null }, b: { value: null }, c: { value: null }, hurt: { value: 0 }, rage: { value: 0 }, bl: { value: 1 }, asp: { value: 1 }, t: tick });
const pass = (m, to) => { FS.material = m; R.setRenderTarget(to); R.render(fsS, fsC); };
let quality = TOUCH ? 1 : 2;
function resize() { const w = $('stage').clientWidth, h = $('stage').clientHeight; if (!w || !h) return; const pr = Math.min(devicePixelRatio || 1, [.8, 1.15, 1.5][quality]); R.setPixelRatio(pr); R.setSize(w, h, false); const W = Math.round(w * pr), H = Math.round(h * pr); rMain.setSize(W, H); [2, 6, 16].forEach((k, i) => { for (const r of [rA[i], rB[i]]) r.setSize(Math.max(2, W / k | 0), Math.max(2, H / k | 0)); }); cam.aspect = w / h; cam.updateProjectionMatrix(); pU.h.value = H; mEnd.uniforms.asp.value = w / h; }
const ro = new ResizeObserver(resize); ro.observe($('stage'));
function setQuality(q) { quality = q; rMain.samples = q === 2 ? 4 : 0; rMain.dispose(); const z = q === 2 ? 2048 : 1024; if (sun.shadow.mapSize.x !== z) { sun.shadow.mapSize.set(z, z); sun.shadow.map?.dispose(); sun.shadow.map = null; } resize(); }
function draw() {
  R.info.reset(); R.setRenderTarget(rMain); R.render(S, cam); let src = rMain;
  const n = quality ? 3 : 2; mBright.uniforms.m.value = rMain.texture; pass(mBright, rA[0]);
  for (let i = 0; i < n; i++) { const a = rA[i], b = rB[i]; if (i) { mBlur.uniforms.m.value = rA[i - 1].texture; mBlur.uniforms.d.value.set(1 / a.width, 0); pass(mBlur, a); } mBlur.uniforms.m.value = a.texture; mBlur.uniforms.d.value.set(1 / a.width, 0); pass(mBlur, b); mBlur.uniforms.m.value = b.texture; mBlur.uniforms.d.value.set(0, 1 / a.height); pass(mBlur, a); }
  mEnd.uniforms.m.value = rMain.texture; mEnd.uniforms.a.value = rA[0].texture; mEnd.uniforms.b.value = rA[1].texture; mEnd.uniforms.c.value = rA[n - 1].texture; pass(mEnd, null);
}
const sunDir = new T.Vector3();
function atmos(s, focus) {
  moodAt(s); S.fog.color.copy(mood.hor).multiplyScalar(.8); S.fog.density = mood.fog; hemi.color.copy(mood.hs); hemi.groundColor.copy(mood.hg); hemi.intensity = mood.hi; sun.color.copy(mood.sun); sun.intensity = mood.si; sunDir.set(-.55, .5, -.66).normalize();
  sun.target.position.copy(focus); sun.position.copy(focus).addScaledVector(sunDir, 55); skyU.top.value.copy(mood.top); skyU.hor.value.copy(mood.hor); skyU.sunc.value.copy(mood.sun); skyU.sd.value.set(-.62, .24, -.74); skyU.aur.value = mood.aur; skyU.star.value = mood.star; sky.position.copy(cam.position);
  for (const c of chunks) c.g.visible = c.s - s > -48 && c.s - s < (quality ? 105 : 80) || S.fog.far === 1;
}
