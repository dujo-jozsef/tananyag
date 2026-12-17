/* MatekPálya – közös segédfüggvények: véletlen számok, formázás, ábrák, válaszellenőrzés */
'use strict';
const M = String.raw;                       // TeX-szöveg: M`$\frac{${a}}{${b}}$`
const TRACKS = [], EXAMS = [];
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const RN = (a, b) => { let x; do { x = R(a, b); } while (x === 0); return x; };
const pick1 = a => a[Math.floor(Math.random() * a.length)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pickN(a, n) { return shuffle(a).slice(0, n); }
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
const fact = n => n <= 1 ? 1 : n * fact(n - 1);
const Cnk = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const rnd = (x, d) => { const p = Math.pow(10, d); return Math.round((x + Number.EPSILON * Math.sign(x)) * p) / p; };
const DEG = Math.PI / 180;
const sinD = x => Math.sin(x * DEG), cosD = x => Math.cos(x * DEG), tanD = x => Math.tan(x * DEG);
const asinD = x => Math.asin(x) / DEG, acosD = x => Math.acos(x) / DEG, atanD = x => Math.atan(x) / DEG;

/* --- számformázás (magyar tizedesvessző) --- */
function fmt(x, d) {
  if (typeof x === 'string') return x;
  if (d == null) d = 4;
  let v = rnd(x, d); if (Object.is(v, -0)) v = 0;
  let s = String(v);
  if (/e/.test(s)) s = v.toFixed(d).replace(/\.?0+$/, '');
  s = s.replace('.', ',').replace('-', '−');
  const [ip, dp] = s.replace('−', '').split(',');
  const ipg = ip.length > 4 ? ip.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : ip;
  return (s[0] === '−' ? '−' : '') + ipg + (dp ? ',' + dp : '');
}
const tx = (x, d) => fmt(x, d).replace(',', '{,}').replace(/ /g, '\\,').replace('−', '-');   // TeX-be
function frT(p, q) {            // egyszerűsített tört TeX-ben
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(p, q) || 1; p /= g; q /= g;
  if (q === 1) return String(p);
  return (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}';
}
function frS(p, q) { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? String(p) : p + '/' + q; }
// előjeles tag: sg(3,'x') -> "+ 3x", sg(-1,'x') -> "- x"
function sg(c, v, first) {
  if (c === 0) return '';
  const a = Math.abs(c), cs = (a === 1 && v) ? '' : tx(a);
  const s = c < 0 ? '-' : (first ? '' : '+');
  return (first ? s : ' ' + s + ' ') + cs + (v || '');
}
// polinom TeX-ben, együtthatók a legmagasabb fokútól: poly([2,-3,1]) -> 2x^2 - 3x + 1
function poly(cs, v) {
  v = v || 'x'; const n = cs.length - 1; let out = '', first = true;
  cs.forEach((c, i) => { const e = n - i; if (c === 0) return; const vv = e === 0 ? '' : e === 1 ? v : v + '^{' + e + '}'; out += sg(c, vv, first); first = false; });
  return out || '0';
}
const lin2 = (A, B) => sg(A, 'x', true) + sg(B, 'y');              // Ax + By
function graphical(ds) { ds = ds.slice(); while (true) { ds.sort((a, b) => b - a); if (ds[0] === 0) return true; const d = ds.shift(); if (d > ds.length) return false; for (let i = 0; i < d; i++) { ds[i]--; if (ds[i] < 0) return false; } } }
const signed = x => x < 0 ? '(' + tx(x) + ')' : tx(x);        // negatív szám zárójelben
const plusC = (c) => c === 0 ? '' : (c > 0 ? ' + ' + tx(c) : ' - ' + tx(-c));
const xm = (u) => u === 0 ? 'x' : (u > 0 ? '(x - ' + tx(u) + ')' : '(x + ' + tx(-u) + ')');

/* --- válaszok értelmezése --- */
function parseNum(s) {
  if (typeof s === 'number') return s;
  s = String(s || '').trim().toLowerCase()
    .replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/^[a-zα-ω_]{1,3}(\([^)]*\))?=/, '')
    .replace(/(ft|forint|cm\^?[23]?|dm\^?[23]?|mm\^?[23]?|km\^?[23]?|m\^?[23]?|°|fok|%|db|év|nap|óra|perc|liter|l|kg|g|egység|pont)$/, '');
  if (!s) return NaN;
  s = s.replace(/,/g, '.');
  let m;
  if ((m = /^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(s))) return +m[1] / +m[2];
  if ((m = /^(-?\d*(?:\.\d+)?)?(?:√|sqrt)\(?(\d+(?:\.\d+)?)\)?$/.exec(s))) { const k = m[1] === undefined || m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1]; return k * Math.sqrt(+m[2]); }
  if ((m = /^(-?\d*(?:\.\d+)?)π$/.exec(s))) { const k = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1]; return k * Math.PI; }
  if (/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/.test(s)) return +s;
  return NaN;
}
const normTxt = s => String(s || '').trim().toLowerCase().replace(/\s+/g, '').replace(/[−–]/g, '-');
function numOk(u, a, tol) { if (!isFinite(u)) return false; tol = tol == null ? 1e-6 : tol; return Math.abs(u - a) <= tol + 1e-9 * Math.abs(a); }
// egy mező ellenőrzése: f = {a, tol}; a lehet szám, szöveg vagy tömb (több megoldás, sorrend nem számít)
function checkField(input, f) {
  const a = f.a;
  if (Array.isArray(a)) {
    const parts = String(input).split(/;|\bés\b|\bvagy\b/).map(x => x.trim()).filter(Boolean);
    if (parts.length !== a.length) return false;
    const rest = a.slice();
    for (const p of parts) { const u = parseNum(p); const k = rest.findIndex(v => numOk(u, v, f.tol)); if (k < 0) return false; rest.splice(k, 1); }
    return true;
  }
  if (typeof a === 'string') { const alts = a.split('|'); return alts.some(x => normTxt(x) === normTxt(input)); }
  return numOk(parseNum(input), a, f.tol);
}
function ansText(f) {
  if (f.ad != null) return f.ad;
  if (Array.isArray(f.a)) return f.a.length ? f.a.map(v => fmt(v)).join('; ') : 'nincs megoldás';
  if (typeof f.a === 'string') return f.a.split('|')[0];
  return fmt(f.a);
}

/* --- elem-építők a generátorokhoz --- */
// szám-válasz: Q(kérdés, válasz, megoldás, {tol, unit, ad, fig})
function Q(q, a, sol, x) { x = x || {}; return Object.assign({ q, sol, f: [{ l: x.l || '', a, tol: x.tol, unit: x.unit || '', ad: x.ad }] }, x); }
// több mező: QF(kérdés, [[címke, válasz, tol?, ad?], ...], megoldás, extra)
function QF(q, fs, sol, x) { return Object.assign({ q, sol, f: fs.map(f => ({ l: f[0], a: f[1], tol: f[2], ad: f[3], unit: f[4] || '' })) }, x || {}); }
// feleletválasztós: MC(kérdés, helyes, [rosszak], megoldás)
function MC(q, right, wrong, sol, x) { const o = [right].concat(wrong.filter(w => w !== right)).filter((v, i, arr) => arr.indexOf(v) === i); return Object.assign({ q, o, sol }, x || {}); }
const TF = (q, truth, sol) => MC(q, truth ? 'Igaz' : 'Hamis', [truth ? 'Hamis' : 'Igaz'], sol);

/* --- tartalom-segédek --- */
function T(o) { TRACKS.push(o); o.lessons.forEach((l, i) => { l.track = o.id; l.idx = i; l.id = o.id + '-' + (i + 1); }); return o; }
// L(cím, ikon, elmélet-HTML, [[példa, megoldás], ...], [generátorok], extra)
function L(t, ic, th, ex, gen, x) { return Object.assign({ t, ic, th, ex: ex || [], gen }, x || {}); }
const box = s => '<div class="fbox">' + s + '</div>';
const tip = s => '<div class="tipbox">💡 ' + s + '</div>';
const warn = s => '<div class="tipbox warnb">⚠️ ' + s + '</div>';

/* --- ábrák (SVG) --- */
const COLS = ['#1e78d2', '#e5484d', '#2fb36b', '#8e3fc4', '#ff7a2f'];
function plot(o) {
  o = Object.assign({ xr: [-6, 6], yr: [-6, 6], w: 340, h: 340, fns: [], pts: [], segs: [], labels: true, step: 1 }, o);
  const [x0, x1] = o.xr, [y0, y1] = o.yr, W = o.w, H = o.h, pad = 18;
  const X = x => pad + (x - x0) / (x1 - x0) * (W - 2 * pad), Y = y => H - pad - (y - y0) / (y1 - y0) * (H - 2 * pad);
  let s = '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="grafikon">';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#fff" rx="12"/>';
  const st = o.step;
  for (let x = Math.ceil(x0 / st) * st; x <= x1; x += st) s += '<line x1="' + X(x) + '" y1="' + Y(y0) + '" x2="' + X(x) + '" y2="' + Y(y1) + '" stroke="#edf0f6"/>';
  for (let y = Math.ceil(y0 / st) * st; y <= y1; y += st) s += '<line x1="' + X(x0) + '" y1="' + Y(y) + '" x2="' + X(x1) + '" y2="' + Y(y) + '" stroke="#edf0f6"/>';
  if (y0 <= 0 && y1 >= 0) s += '<line x1="' + X(x0) + '" y1="' + Y(0) + '" x2="' + X(x1) + '" y2="' + Y(0) + '" stroke="#55607a" stroke-width="1.5"/><text x="' + (X(x1) - 8) + '" y="' + (Y(0) - 6) + '" font-size="12" fill="#55607a">x</text>';
  if (x0 <= 0 && x1 >= 0) s += '<line x1="' + X(0) + '" y1="' + Y(y0) + '" x2="' + X(0) + '" y2="' + Y(y1) + '" stroke="#55607a" stroke-width="1.5"/><text x="' + (X(0) + 6) + '" y="' + (Y(y1) + 12) + '" font-size="12" fill="#55607a">y</text>';
  if (o.labels) {
    const ls = o.lstep || (x1 - x0 > 14 ? 2 : 1) * st;
    for (let x = Math.ceil(x0 / ls) * ls; x <= x1 - 0.01; x += ls) if (Math.abs(x) > 1e-9 && x > x0) s += '<text x="' + X(x) + '" y="' + (Math.min(Math.max(Y(0), pad), H - pad) + 13) + '" font-size="10" text-anchor="middle" fill="#8a93a6">' + fmt(x) + '</text>';
    const lsy = o.lstepy || (y1 - y0 > 14 ? 2 : 1) * st;
    for (let y = Math.ceil(y0 / lsy) * lsy; y <= y1 - 0.01; y += lsy) if (Math.abs(y) > 1e-9 && y > y0) s += '<text x="' + (Math.min(Math.max(X(0), pad), W - pad) - 4) + '" y="' + (Y(y) + 3) + '" font-size="10" text-anchor="end" fill="#8a93a6">' + fmt(y) + '</text>';
  }
  o.fns.forEach((F, i) => {
    const f = typeof F === 'function' ? F : F.f, col = F.col || COLS[i % COLS.length];
    const a = F.from != null ? F.from : x0, b = F.to != null ? F.to : x1;
    let d = '', pen = false, py = null; const n = 500;
    for (let k = 0; k <= n; k++) {
      const x = a + (b - a) * k / n, y = f(x);
      if (!isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0) || (py != null && Math.abs(y - py) > (y1 - y0))) { pen = false; py = null; continue; }
      d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1) + ' '; pen = true; py = y;
    }
    s += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.6"' + (F.dash ? ' stroke-dasharray="6 5"' : '') + ' clip-path="url(#pc)"/>';
    if (F.lab) s += '<text x="' + (W - pad - 4) + '" y="' + (pad + 14 + 16 * i) + '" text-anchor="end" font-size="13" font-weight="700" fill="' + col + '">' + F.lab + '</text>';
  });
  o.segs.forEach(g => { s += '<line x1="' + X(g[0]) + '" y1="' + Y(g[1]) + '" x2="' + X(g[2]) + '" y2="' + Y(g[3]) + '" stroke="' + (g[4] || '#1e78d2') + '" stroke-width="2.4"/>'; });
  o.pts.forEach(p => { s += '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="4.5" fill="' + (p.col || '#e5484d') + '"/>' + (p.lab ? '<text x="' + (X(p.x) + 7) + '" y="' + (Y(p.y) - 7) + '" font-size="13" font-weight="800" fill="#1f2533">' + p.lab + '</text>' : ''); });
  s = s.replace('<rect', '<defs><clipPath id="pc"><rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (H - 2 * pad) + '"/></clipPath></defs><rect');
  return s + '</svg>';
}
// oszlopdiagram
function bars(labels, vals, o) {
  o = o || {}; const W = o.w || 380, H = o.h || 220, pad = 30, n = vals.length, mx = o.max || Math.max(...vals) * 1.15;
  const bw = (W - 2 * pad) / n;
  let s = '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="oszlopdiagram"><rect width="' + W + '" height="' + H + '" fill="#fff" rx="12"/>';
  const step = o.step || Math.max(1, Math.round(mx / 5));
  for (let v = 0; v <= mx; v += step) { const y = H - pad - v / mx * (H - 2 * pad); s += '<line x1="' + pad + '" x2="' + (W - 8) + '" y1="' + y + '" y2="' + y + '" stroke="#edf0f6"/><text x="' + (pad - 4) + '" y="' + (y + 3) + '" font-size="10" text-anchor="end" fill="#8a93a6">' + v + '</text>'; }
  vals.forEach((v, i) => { const h = v / mx * (H - 2 * pad), x = pad + i * bw + bw * 0.18; s += '<rect x="' + x + '" y="' + (H - pad - h) + '" width="' + bw * 0.64 + '" height="' + h + '" rx="4" fill="' + COLS[i % 2 ? 0 : 4] + '"/><text x="' + (x + bw * 0.32) + '" y="' + (H - pad + 14) + '" font-size="11" text-anchor="middle" fill="#55607a">' + labels[i] + '</text>' + (o.showVals ? '<text x="' + (x + bw * 0.32) + '" y="' + (H - pad - h - 4) + '" font-size="11" text-anchor="middle" font-weight="700">' + v + '</text>' : ''); });
  return s + '</svg>';
}
// háromszög oldalhosszakból: a=BC, b=CA, c=AB; lab: {a,b,c,A,B,C} feliratok, right: 'C' derékszög jele
function triFig(a, b, c, lab, right) {
  lab = lab || {};
  const cosA = (b * b + c * c - a * a) / (2 * b * c), sA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  let P = { A: [0, 0], B: [c, 0], C: [b * cosA, b * sA] };
  const xs = [0, c, P.C[0]], ys = [0, P.C[1]], minx = Math.min(...xs), maxx = Math.max(...xs), maxy = Math.max(...ys);
  const W = 320, H = 220, pad = 34, k = Math.min((W - 2 * pad) / (maxx - minx), (H - 2 * pad) / maxy);
  const T2 = p => [pad + (p[0] - minx) * k, H - pad - p[1] * k];
  const A = T2(P.A), B = T2(P.B), C = T2(P.C);
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const out = (p, d) => { const v = [p[0] - G[0], p[1] - G[1]], L2 = Math.hypot(v[0], v[1]) || 1; return [p[0] + v[0] / L2 * d, p[1] + v[1] / L2 * d]; };
  let s = '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="háromszög"><rect width="' + W + '" height="' + H + '" fill="#fff" rx="12"/>';
  s += '<polygon points="' + [A, B, C].map(p => p.join(',')).join(' ') + '" fill="#eaf3fd" stroke="#1e78d2" stroke-width="2.5"/>';
  if (right) { const V = { A, B, C }[right], o2 = { A: [B, C], B: [A, C], C: [A, B] }[right]; const u = o2.map(p => { const v = [p[0] - V[0], p[1] - V[1]], l = Math.hypot(v[0], v[1]); return [v[0] / l * 14, v[1] / l * 14]; }); s += '<path d="M' + (V[0] + u[0][0]) + ' ' + (V[1] + u[0][1]) + ' L' + (V[0] + u[0][0] + u[1][0]) + ' ' + (V[1] + u[0][1] + u[1][1]) + ' L' + (V[0] + u[1][0]) + ' ' + (V[1] + u[1][1]) + '" fill="none" stroke="#1e78d2" stroke-width="1.6"/>'; }
  const t = (p, txt, col, sz) => txt ? '<text x="' + p[0] + '" y="' + p[1] + '" font-size="' + (sz || 14) + '" font-weight="800" text-anchor="middle" dominant-baseline="middle" fill="' + (col || '#1f2533') + '">' + txt + '</text>' : '';
  s += t(out(A, 14), 'A') + t(out(B, 14), 'B') + t(out(C, 14), 'C');
  s += t(out(mid(B, C), 16), lab.a, '#c2410c', 13) + t(out(mid(C, A), 16), lab.b, '#c2410c', 13) + t(out(mid(A, B), 14), lab.c, '#c2410c', 13);
  const inn = (p, d) => { const v = [G[0] - p[0], G[1] - p[1]], L2 = Math.hypot(v[0], v[1]) || 1; return [p[0] + v[0] / L2 * d, p[1] + v[1] / L2 * d]; };
  s += t(inn(A, 30), lab.A, '#7b2cbf', 12) + t(inn(B, 30), lab.B, '#7b2cbf', 12) + t(inn(C, 28), lab.C, '#7b2cbf', 12);
  return s + '</svg>';
}
// kördiagram
function pie(labels, vals) {
  const W = 300, H = 200, cx = 100, cy = 100, r = 85, sum = vals.reduce((a, b) => a + b, 0);
  let s = '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="kördiagram"><rect width="' + W + '" height="' + H + '" fill="#fff" rx="12"/>', a0 = -Math.PI / 2;
  const cols = ['#1e78d2', '#ff7a2f', '#2fb36b', '#8e3fc4', '#e5484d', '#ffb300'];
  vals.forEach((v, i) => { const a1 = a0 + 2 * Math.PI * v / sum, big = a1 - a0 > Math.PI ? 1 : 0; s += '<path d="M' + cx + ' ' + cy + ' L' + (cx + r * Math.cos(a0)) + ' ' + (cy + r * Math.sin(a0)) + ' A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + (cx + r * Math.cos(a1)) + ' ' + (cy + r * Math.sin(a1)) + 'Z" fill="' + cols[i % 6] + '" stroke="#fff" stroke-width="2"/>'; s += '<rect x="200" y="' + (30 + i * 22) + '" width="14" height="14" rx="3" fill="' + cols[i % 6] + '"/><text x="220" y="' + (42 + i * 22) + '" font-size="12">' + labels[i] + '</text>'; a0 = a1; });
  return s + '</svg>';
}
// doboz-ábra (sodrófa)
function boxplot(mn, q1, me, q3, mx, lo, hi) {
  const W = 380, H = 110, pad = 26, X = v => pad + (v - lo) / (hi - lo) * (W - 2 * pad);
  let s = '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="doboz-ábra"><rect width="' + W + '" height="' + H + '" fill="#fff" rx="12"/>';
  for (let v = lo; v <= hi; v++) s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="80" y2="' + (v % 5 ? 84 : 88) + '" stroke="#8a93a6"/>' + (v % 5 === 0 ? '<text x="' + X(v) + '" y="100" font-size="10" text-anchor="middle" fill="#8a93a6">' + v + '</text>' : '');
  s += '<line x1="' + X(lo) + '" x2="' + X(hi) + '" y1="80" y2="80" stroke="#8a93a6"/>';
  s += '<line x1="' + X(mn) + '" x2="' + X(q1) + '" y1="45" y2="45" stroke="#1f2533" stroke-width="2"/><line x1="' + X(q3) + '" x2="' + X(mx) + '" y1="45" y2="45" stroke="#1f2533" stroke-width="2"/>';
  s += '<line x1="' + X(mn) + '" x2="' + X(mn) + '" y1="35" y2="55" stroke="#1f2533" stroke-width="2"/><line x1="' + X(mx) + '" x2="' + X(mx) + '" y1="35" y2="55" stroke="#1f2533" stroke-width="2"/>';
  s += '<rect x="' + X(q1) + '" y="25" width="' + (X(q3) - X(q1)) + '" height="40" fill="#eaf3fd" stroke="#1e78d2" stroke-width="2"/><line x1="' + X(me) + '" x2="' + X(me) + '" y1="25" y2="65" stroke="#e5484d" stroke-width="3"/>';
  return s + '</svg>';
}
