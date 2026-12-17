/* MatekPálya – felület: pályák, leckék, gyakorlás, játékok, képletek, próbaérettségik, profil */
'use strict';
(function () {
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const app = () => $('#app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rndPick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- KaTeX ---------- */
function tex(el) {
  el = el || app();
  if (window.renderMathInElement) {
    try { renderMathInElement(el, { delimiters: [{ left: '$', right: '$', display: false }], throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'input'] }); } catch (e) { console.warn(e); }
  }
}
window.__texReady = () => tex(document.body);
function put(el, html) { el.innerHTML = html; tex(el); }

/* ---------- adatok ---------- */
const LEVELS = [
  { id: 'A', name: 'Alap', sub: 'nulláról · általános iskolai alapok', ic: '🌱', col: '#2e9d5b' },
  { id: 'K', name: 'Közép', sub: 'középszintű érettségi', ic: '🚀', col: '#1e78d2' },
  { id: 'E', name: 'Emelt', sub: 'emelt szintű érettségi', ic: '🏆', col: '#8e3fc4' },
];
const LVL = Object.fromEntries(LEVELS.map(l => [l.id, l]));
const lvBadge = l => '<span class="lvb lv-' + l + '">' + LVL[l].ic + ' ' + LVL[l].name + '</span>';
const TR = Object.fromEntries(TRACKS.map(t => [t.id, t]));
const LES = {}; TRACKS.forEach(t => t.lessons.forEach(l => { LES[l.id] = l; }));
const grad = t => 'linear-gradient(135deg,' + t.col[0] + ',' + t.col[1] + ')';

/* ---------- tárolás (a sync.js a fiókhoz köti és felhőbe menti) ---------- */
const PKEY = 'matek-palya-v1', SKEY = 'matek-palya-beallitas';
const MEM = {};
const ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return MEM[k] ? JSON.parse(MEM[k]) : null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { MEM[k] = JSON.stringify(v); } } };
function blankS() { return { xp: 0, day: {}, streak: { n: 0, last: '' }, les: {}, tt: {}, ex: {}, g: {}, miss: {}, badges: {}, solved: 0 }; }
let S = Object.assign(blankS(), ls.get(PKEY) || {});
let SET = Object.assign({ sound: true, goal: 50 }, ls.get(SKEY) || {});
const save = () => { S.last = Date.now(); ls.set(PKEY, S); };
const saveSET = () => ls.set(SKEY, SET);
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayBefore = k => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const lessonDone = (st, id) => ((st.les[id] || {}).st || 0) > 0;

function toast(msg, cls) { const t = document.createElement('div'); t.className = 'toast ' + (cls || ''); t.innerHTML = msg; document.body.appendChild(t); setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3100); }

/* ---------- pontok, rangok, jelvények ---------- */
const RANKS = [[0, 'Kezdő', '🌱'], [200, 'Számoló', '🧮'], [600, 'Egyenletmegoldó', '⚖️'], [1200, 'Geométer', '📐'], [2500, 'Analitikus', '📈'], [5000, 'Érettségiző', '🎓'], [9000, 'Matekmester', '👑']];
function rankOf(xp) { let r = RANKS[0], nx = null; for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i][0]) { r = RANKS[i]; nx = RANKS[i + 1] || null; } return { name: r[1], ic: r[2], min: r[0], next: nx }; }
function trackPct(t, st) { st = st || S; const n = t.lessons.length + 1; let v = t.lessons.filter(l => lessonDone(st, l.id)).length; v += (st.tt[t.id] || 0) / 100; return Math.round(100 * v / n); }
function trackStars(t, st) { st = st || S; return t.lessons.reduce((a, l) => a + ((st.les[l.id] || {}).st || 0), 0); }
function levelPct(lv, st) { st = st || S; const ts = TRACKS.filter(t => t.lvl === lv), ex = EXAMS.find(e => e.lvl === lv); const xs = ts.map(t => trackPct(t, st)); xs.push((st.ex[ex.id] || {}).best || 0); return Math.round(xs.reduce((a, b) => a + b, 0) / xs.length); }
function overallPct(st) { return Math.round(LEVELS.reduce((a, l) => a + levelPct(l.id, st), 0) / LEVELS.length); }
const nDone = s => Object.values(s.les).filter(x => x.st > 0).length;
const BADGES = [
  ['first', '🎉', 'Első lecke', 'Teljesítettél egy leckét', s => nDone(s) >= 1],
  ['star3', '⭐', 'Hibátlan', 'Egy lecke 3 csillaggal', s => Object.values(s.les).some(x => x.st >= 3)],
  ['l10', '📚', 'Szorgalmas', '10 lecke kész', s => nDone(s) >= 10],
  ['l30', '🎒', 'Kitartó', '30 lecke kész', s => nDone(s) >= 30],
  ['l60', '🧗', 'Hegymászó', '60 lecke kész', s => nDone(s) >= 60],
  ['s100', '✏️', 'Száz feladat', '100 helyes válasz', s => (s.solved || 0) >= 100],
  ['s500', '🖊️', 'Feladatgép', '500 helyes válasz', s => (s.solved || 0) >= 500],
  ['xp1000', '💎', '1000 XP', 'Összegyűjtöttél 1000 pontot', s => s.xp >= 1000],
  ['xp5000', '👑', '5000 XP', 'Összegyűjtöttél 5000 pontot', s => s.xp >= 5000],
  ['streak3', '🔥', '3 napos széria', '3 egymást követő napon tanultál', s => s.streak.n >= 3],
  ['streak7', '☄️', 'Heti széria', '7 egymást követő napon tanultál', s => s.streak.n >= 7],
  ['track', '🏁', 'Pályabajnok', 'Egy pálya 100%-on', s => TRACKS.some(t => trackPct(t, s) >= 100)],
  ['alap', '🌱', 'Alapok rendben', 'Az Alap szint 80% fölött', s => levelPct('A', s) >= 80],
  ['blitz', '⚡', 'Villámagy', '20 pont a fejszámoló villámban', s => (s.g.blitz || 0) >= 20],
  ['tf', '✅', 'Igazságosztó', '20 pont az Igaz vagy hamis játékban', s => (s.g.tf || 0) >= 20],
  ['mem', '🧠', 'Memóriabajnok', 'Megnyert párosító játék', s => (s.g.mem || 0) >= 1],
  ['graph', '📈', 'Grafikonolvasó', '9+ pont a grafikonfelismerőben', s => (s.g.graph || 0) >= 9],
  ['exam', '🎓', 'Vizsgázó', 'Egy próbaérettségi legalább 60%', s => Object.values(s.ex).some(x => (x.best || 0) >= 60)],
  ['kozep', '🚀', 'Középszint ötös', 'Középszintű próba legalább 80%', s => ((s.ex['vizsga-k'] || {}).best || 0) >= 80],
  ['emelt', '🏆', 'Emelt jeles', 'Emelt szintű próba legalább 60%', s => ((s.ex['vizsga-e'] || {}).best || 0) >= 60],
];
function checkBadges() { for (const b of BADGES) if (!S.badges[b[0]] && b[4](S)) { S.badges[b[0]] = Date.now(); setTimeout(() => toast('<b>' + b[1] + ' Új jelvény:</b> ' + esc(b[2]), 'gold'), 400); } }
function addXP(n) {
  if (!n) return;
  const d = today(); S.xp += n; S.day[d] = (S.day[d] || 0) + n;
  if (S.streak.last !== d) { S.streak.n = S.streak.last === dayBefore(d) ? S.streak.n + 1 : 1; S.streak.last = d; }
  const ks = Object.keys(S.day).sort(); while (ks.length > 60) delete S.day[ks.shift()];
  checkBadges(); save(); updateTop(n);
}
function streakNow() { const d = today(); return S.streak.last === d || S.streak.last === dayBefore(d) ? S.streak.n : 0; }

/* ---------- hang, konfetti ---------- */
let AC = null;
function beep(kind) {
  if (!SET.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { ok: [[660, 0], [880, 0.09]], bad: [[220, 0], [180, 0.12]], win: [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.3]] }[kind] || [];
    seq.forEach(([f, t]) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0.0001, AC.currentTime + t); g.gain.exponentialRampToValueAtTime(0.18, AC.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + t + 0.16); o.connect(g); g.connect(AC.destination); o.start(AC.currentTime + t); o.stop(AC.currentTime + t + 0.18); });
  } catch (e) { }
}
function confetti() {
  const c = document.createElement('div'); c.className = 'confetti';
  const cols = ['#ff7a2f', '#ffd54f', '#2fb36b', '#1e78d2', '#ec407a', '#8e3fc4'];
  for (let i = 0; i < 70; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = rndPick(cols); p.style.animationDuration = (1.6 + Math.random() * 1.8) + 's'; p.style.animationDelay = Math.random() * 0.5 + 's'; c.appendChild(p); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
}

/* ---------- fejléc ---------- */
function updateTop(gain) {
  const t = $('#top-stats'); if (!t) return;
  const r = rankOf(S.xp), st = streakNow(), td = S.day[today()] || 0, g = Math.min(100, Math.round(100 * td / SET.goal));
  t.innerHTML = '<span class="chip streak' + (st ? ' on' : '') + '" title="Napi széria">🔥 ' + st + '</span><span class="chip xp" title="Pontok">⭐ <b id="xpv">' + S.xp + '</b></span>' +
    '<span class="ring" style="--p:' + g + '" title="Mai cél: ' + td + ' / ' + SET.goal + ' XP"><span>' + (g >= 100 ? '✓' : g + '%') + '</span></span>' +
    '<a class="chip me" href="#profil" title="Haladásom">' + r.ic + ' Haladásom</a>';
  if (gain) { const f = document.createElement('span'); f.className = 'xpfloat'; f.textContent = '+' + gain; $('.chip.xp').appendChild(f); setTimeout(() => f.remove(), 1000); }
}
function setNav(k) { $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.k === k)); }
function ringSVG(p, col, size) { size = size || 64; const r = size / 2 - 5, c = 2 * Math.PI * r; return '<svg class="pring" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="6"/><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (col || '#fff') + '" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (c * p / 100) + ' ' + c + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-size="' + (size / 4.2) + '" font-weight="800" fill="#fff">' + p + '%</text></svg>'; }
const starsHTML = n => '<span class="stars">' + [1, 2, 3].map(k => '<span class="' + (k <= n ? 'on' : '') + '">★</span>').join('') + '</span>';

/* ---------- feladatok előállítása ---------- */
function makeItem(lesson, gi) {
  if (gi == null) gi = Math.floor(Math.random() * lesson.gen.length);
  let it, tries = 0;
  while (tries++ < 5) { try { it = lesson.gen[gi](); break; } catch (e) { console.error(lesson.id, gi, e); } }
  if (!it) it = Q('Hiba történt a feladat előállításakor – kattints a „Kihagyom” gombra.', 0, '');
  it.src = lesson.id + '#' + gi; it.lesson = lesson.id;
  return it;
}
function lessonItems(l) { const n = 8, order = shuffle(l.gen.map((_, i) => i)); const out = []; for (let k = 0; k < n; k++) out.push(makeItem(l, order[k % order.length])); return out; }
function trackTestItems(t) { const out = []; const ls2 = shuffle(t.lessons); for (let k = 0; k < 10; k++) out.push(makeItem(ls2[k % ls2.length])); return shuffle(out); }
function missItems() { const keys = Object.keys(S.miss).filter(k => S.miss[k] > 0 && LES[k.split('#')[0]]); return shuffle(keys).slice(0, 10).map(k => { const [lid, gi] = k.split('#'); return makeItem(LES[lid], +gi); }); }

/* ---------- egy feladat megjelenítése (gyakorlásban és vizsgában is) ---------- */
const KEYS = ['−', '/', ';', ',', '√', 'π'];
function itemBody(it, pre) {
  let h = '<div class="qtext">' + it.q + '</div>' + (it.fig ? '<div class="qfig">' + it.fig + '</div>' : '');
  if (it.o) {
    const order = it.order || (it.order = shuffle(it.o.map((_, i) => i)));
    h += '<div class="choices' + (it.o.some(o => String(o).length > 30) ? ' long' : '') + '">' + order.map((j, k) => '<button type="button" class="choice" data-j="' + j + '"><span class="kn">' + (k + 1) + '</span><span>' + it.o[j] + '</span></button>').join('') + '</div>';
  } else {
    h += '<div class="fields">' + it.f.map((f, i) => '<label class="fld"><span class="fl">' + (f.l || (it.f.length > 1 ? (i + 1) + '.' : 'Válasz:')) + '</span><input class="tin" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-i="' + i + '" id="' + pre + 'f' + i + '"' + (Array.isArray(f.a) ? ' placeholder="több megoldás: pontosvesszővel (;)"' : '') + '>' + (f.unit ? '<span class="unit">' + esc(f.unit) + '</span>' : '') + '</label>').join('') + '</div>' +
      '<div class="keys">' + KEYS.map(k => '<button type="button" class="kb" data-k="' + k + '">' + k + '</button>').join('') + '</div>';
  }
  return h;
}
function bindItem(root, it, onChange) {
  let sel = null; const h = {};
  if (it.o) {
    root.addEventListener('click', e => { const b = e.target.closest('.choice'); if (!b || root.classList.contains('locked')) return; $$('.choice', root).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.j; onChange && onChange(true); });
    h.answered = () => sel != null;
    h.grade = () => { const ok = sel === 0; $$('.choice', root).forEach(b => { const j = +b.dataset.j; if (j === 0) b.classList.add('right'); else if (j === sel) b.classList.add('wrong'); }); return { ok, frac: ok ? 1 : 0, ans: it.o[0] }; };
    h.keyPick = n => { const b = $$('.choice', root)[n]; if (b) b.click(); };
  } else {
    const ins = $$('input.tin', root); let last = ins[0];
    ins.forEach(inp => { inp.addEventListener('focus', () => { last = inp; }); inp.addEventListener('input', () => onChange && onChange(ins.some(x => x.value.trim()))); });
    root.addEventListener('mousedown', e => { if (e.target.closest('.kb')) e.preventDefault(); });
    root.addEventListener('click', e => { const b = e.target.closest('.kb'); if (!b || !last || last.disabled) return; const ch = b.dataset.k === '−' ? '-' : b.dataset.k; const s = last.selectionStart ?? last.value.length, en = last.selectionEnd ?? last.value.length; last.value = last.value.slice(0, s) + ch + last.value.slice(en); last.selectionStart = last.selectionEnd = s + ch.length; last.focus(); last.dispatchEvent(new Event('input')); });
    h.answered = () => ins.some(x => x.value.trim());
    h.grade = () => { let good = 0; it.f.forEach((f, i) => { const inp = ins[i], ok = checkField(inp.value, f); if (ok) good++; inp.classList.add(ok ? 'good' : 'badin'); inp.disabled = true; }); return { ok: good === it.f.length, frac: good / it.f.length, ans: it.f.map(f => (f.l ? f.l + ' ' : '') + esc(ansText(f)) + (f.unit ? ' ' + esc(f.unit) : '')).join(' &nbsp;·&nbsp; ') }; };
    h.focus = () => ins[0] && ins[0].focus();
  }
  return h;
}

/* ---------- gyakorló futtató ---------- */
let RUN = null;
function startRun(cfg) { RUN = Object.assign({ i: 0, first: 0, total: cfg.items.length, xp: 0, seen: new Set(), wrongs: [] }, cfg); renderRun(); }
function renderRun() {
  const R2 = RUN; if (!R2) return;
  if (R2.i >= R2.items.length) { finishRun(); return; }
  const it = R2.items[R2.i], pct = Math.round(100 * Math.min(R2.i, R2.total) / R2.items.length);
  put(app(), '<div class="run"><div class="runbar"><a class="x" href="' + R2.back + '" title="Kilépés" aria-label="Kilépés">✕</a><div class="prog"><i style="width:' + pct + '%"></i></div><span class="runxp">⭐ ' + R2.xp + '</span></div>' +
    '<div class="card exc" id="exc">' + (it.lesson ? '<div class="qsrc">' + esc(LES[it.lesson].t) + '</div>' : '') + itemBody(it, 'r') + '</div><div class="fb" id="fb"></div><div class="runfoot"><button class="btn ghost" id="skip">Megoldás megtekintése</button><button class="btn pri big" id="chk" disabled>Ellenőrzés</button></div></div>');
  const h = bindItem($('#exc'), it, ready => { $('#chk').disabled = !ready; });
  R2.cur = { it, h, answered: false };
  $('#chk').onclick = () => { if (R2.cur.answered) { RUN.i++; renderRun(); return; } if (!h.answered()) return; showResult(h.grade()); };
  $('#skip').onclick = () => { if (R2.cur.answered) { RUN.i++; renderRun(); return; } const g = h.grade(); showResult(Object.assign(g, { ok: false, skipped: true })); };
  if (h.focus) setTimeout(h.focus, 60);
}
function showResult(res) {
  const R2 = RUN, it = R2.cur.it; if (R2.cur.answered) return; R2.cur.answered = true;
  const firstTime = !R2.seen.has(it) && !it.retry; R2.seen.add(it);
  const fb = $('#fb');
  if (res.ok) {
    beep('ok'); const g = firstTime ? 10 : 5; R2.xp += g; if (firstTime) R2.first++; S.solved = (S.solved || 0) + 1; addXP(g);
    if (S.miss[it.src]) { S.miss[it.src]--; if (S.miss[it.src] <= 0) delete S.miss[it.src]; save(); }
    put(fb, '<div class="fbh">' + rndPick(['Szuper!', 'Helyes!', 'Pontosan!', 'Ügyes!', 'Így van!', 'Remek!']) + '</div>' + (it.sol ? '<details class="sol"><summary>Levezetés</summary><div>' + it.sol + '</div></details>' : ''));
    fb.className = 'fb ok show';
  } else {
    beep('bad');
    S.miss[it.src] = (S.miss[it.src] || 0) + 1; save();
    if (firstTime) { R2.items.push(Object.assign(it.o ? { q: it.q, o: it.o, sol: it.sol, fig: it.fig, src: it.src, lesson: it.lesson } : rebuild(it), { retry: true })); R2.wrongs.push(it); }
    put(fb, '<div class="fbh">' + (res.skipped ? 'Nézzük meg együtt!' : rndPick(['Nem egészen…', 'Majdnem!', 'Hoppá!', 'Ez most nem jött össze.'])) + '</div><div class="ans">Helyes válasz: <b>' + res.ans + '</b></div>' + (it.sol ? '<div class="sol open"><b>Megoldás:</b> ' + it.sol + '</div>' : '') + (firstTime ? '<div class="mut sm">Egy hasonló feladat a gyakorlás végén még előkerül.</div>' : ''));
    fb.className = 'fb bad show';
  }
  const chk = $('#chk'); chk.disabled = false; chk.textContent = 'Tovább ➜'; chk.focus();
  $('#skip').style.visibility = 'hidden'; $('#exc').classList.add('locked');
}
// hibás feladat helyett egy új, hasonló (ugyanabból a generátorból)
function rebuild(it) { const [lid, gi] = it.src.split('#'); return makeItem(LES[lid], +gi); }
document.addEventListener('keydown', e => {
  if (!RUN || !$('#chk')) return;
  if (e.key === 'Enter' && !e.shiftKey) { const chk = $('#chk'); if (!chk.disabled) { e.preventDefault(); chk.click(); } }
  else if (/^[1-6]$/.test(e.key) && document.activeElement.tagName !== 'INPUT' && RUN.cur && RUN.cur.h.keyPick && !RUN.cur.answered) RUN.cur.h.keyPick(+e.key - 1);
});
function finishRun() {
  const R2 = RUN; RUN = null;
  const acc = Math.round(100 * R2.first / R2.total);
  const res = R2.onFinish ? R2.onFinish({ acc, xp: R2.xp, wrongs: R2.wrongs }) : {};
  beep('win'); if (acc >= 70) confetti();
  const stars = res.stars != null ? res.stars : (acc >= 90 ? 3 : acc >= 70 ? 2 : 1);
  put(app(), '<div class="done card"><div class="done-ic">' + (acc >= 90 ? '🏆' : acc >= 70 ? '🎉' : '💪') + '</div><h1>' + esc(R2.doneTitle || 'Kész!') + '</h1>' +
    (res.noStars ? '' : '<div class="stars big">' + [1, 2, 3].map(i => '<span class="' + (i <= stars ? 'on' : '') + '">★</span>').join('') + '</div>') +
    '<div class="dstats"><div><b>' + acc + '%</b><span>elsőre jó</span></div><div><b>+' + (R2.xp + (res.bonus || 0)) + '</b><span>XP</span></div><div><b>' + R2.wrongs.length + '</b><span>hiba</span></div></div>' +
    (R2.wrongs.length ? '<div class="wrongs"><h3>Ezeket érdemes még átnézni:</h3>' + R2.wrongs.slice(0, 6).map(it => '<div class="wr">📌 ' + esc(LES[it.lesson] ? LES[it.lesson].t : '') + '</div>').join('') + '<p class="mut sm">A hibás feladattípusok a „Hibáim gyakorlása” gombbal később is előhívhatók.</p></div>' : '<p class="mut">Hibátlan! 👏</p>') +
    '<div class="row c">' + (res.nextHref ? '<a class="btn pri big" href="' + res.nextHref + '">' + esc(res.nextLabel || 'Tovább') + ' ➜</a>' : '') + '<a class="btn" href="' + R2.back + '">Vissza</a><button class="btn ghost" id="again">🔁 Újra, új számokkal</button></div></div>');
  $('#again').onclick = () => R2.restart ? R2.restart() : route();
  updateTop();
}

/* ---------- főoldal ---------- */
let curLvl = null;
function nextLesson() { for (const t of TRACKS) for (const l of t.lessons) if (!lessonDone(S, l.id)) return l; return null; }
function viewHome() {
  setNav('home');
  if (!curLvl) { const nl = nextLesson(); curLvl = nl ? TR[nl.track].lvl : 'A'; }
  const r = rankOf(S.xp), nl = TRACKS.filter(t => t.lvl === curLvl).flatMap(t => t.lessons).find(l => !lessonDone(S, l.id)) || nextLesson();
  const td = S.day[today()] || 0, miss = Object.values(S.miss).filter(n => n > 0).length;
  let h = '<div class="hello"><div><h1>Szia! ' + (new Date().getHours() < 10 ? '🌅' : '👋') + '</h1><p class="mut">' + r.ic + ' <b>' + r.name + '</b>' + (r.next ? ' · még ' + (r.next[0] - S.xp) + ' XP a következő rangig: ' + r.next[2] + ' ' + r.next[1] : '') + '</p><div class="rbar"><i style="width:' + (r.next ? Math.round(100 * (S.xp - r.min) / (r.next[0] - r.min)) : 100) + '%"></i></div></div>' +
    '<div class="hello-act">' + (nl ? '<a class="btn pri big" href="#lecke-' + nl.id + '">▶ Folytatás: ' + esc(nl.t) + '</a>' : '') + (miss >= 2 ? '<a class="btn" href="#hibak">🩹 Hibáim gyakorlása (' + miss + ')</a>' : '') + '<span class="mut sm">Ma: ' + td + ' / ' + SET.goal + ' XP</span></div></div>';
  h += '<div class="lvtabs" role="tablist">' + LEVELS.map(l => '<button class="lvtab lv-' + l.id + (l.id === curLvl ? ' on' : '') + '" data-lv="' + l.id + '"><span class="lvi">' + l.ic + '</span><span><b>' + l.name + '</b><small>' + l.sub + '</small></span><span class="lvp">' + levelPct(l.id) + '%</span></button>').join('') + '</div>';
  h += '<div class="tgrid">' + TRACKS.filter(t => t.lvl === curLvl).map(t => { const p = trackPct(t), stars = trackStars(t); return '<a class="tcard" href="#palya-' + t.id + '" style="background:' + grad(t) + '"><div class="tci">' + t.ic + '</div><div class="tct"><b>' + esc(t.t) + '</b><span>' + esc(t.sub) + '</span><small>' + t.lessons.length + ' lecke · ★ ' + stars + '/' + t.lessons.length * 3 + '</small></div>' + ringSVG(p) + '</a>'; }).join('') +
    (() => { const ex = EXAMS.find(e => e.lvl === curLvl), b = (S.ex[ex.id] || {}).best; return '<a class="tcard exam" href="#vizsga-' + ex.id + '"><div class="tci">🎓</div><div class="tct"><b>' + esc(ex.t) + '</b><span>' + esc(ex.sub) + '</span><small>minden kitöltésnél új számokkal</small></div>' + ringSVG(b || 0, '#ffd54f') + '</a>'; })() + '</div>';
  h += '<div class="quick"><a href="#jatekok" class="qk" style="--c:#ff7043">🎮<span>Játékok</span></a><a href="#jatek-villam" class="qk" style="--c:#ffb300">⚡<span>Fejszámolás</span></a><a href="#kepletek" class="qk" style="--c:#42a5f5">📘<span>Képletek</span></a><a href="#vizsgak" class="qk" style="--c:#7e57c2">🎓<span>Próbaérettségik</span></a></div>';
  app().innerHTML = h;
  $$('.lvtab').forEach(b => b.onclick = () => { curLvl = b.dataset.lv; viewHome(); });
}

/* ---------- pálya ---------- */
function viewTrack(t) {
  setNav('home'); curLvl = t.lvl;
  let h = '<div class="thead" style="background:' + grad(t) + '"><a class="back" href="#palyak">← Pályák</a><div class="thi">' + t.ic + '</div><div><div>' + lvBadge(t.lvl) + '</div><h1>' + esc(t.t) + '</h1><p>' + esc(t.sub) + '</p></div>' + ringSVG(trackPct(t), '#fff', 80) + '</div><div class="path">';
  let unlocked = true;
  t.lessons.forEach((l, i) => {
    const st = S.les[l.id] || {}, done = st.st > 0, open = unlocked;
    h += '<div class="pnode ' + (i % 2 ? 'r' : 'l') + '"><a class="node ' + (done ? 'done' : open ? 'open' : 'locked') + '" href="' + (open ? '#lecke-' + l.id : '#palya-' + t.id) + '"' + (open ? '' : ' data-locked="1" aria-disabled="true"') + ' style="--c1:' + t.col[0] + ';--c2:' + t.col[1] + '"><span class="nic">' + (open ? l.ic : '🔒') + '</span></a><div class="nlab"><b>' + esc(l.t) + '</b><small>' + (i + 1) + '. lecke · ' + l.gen.length + ' feladattípus</small>' + starsHTML(st.st || 0) + '</div></div>';
    if (!done) unlocked = false;
  });
  h += '</div><div class="extras"><a class="xcard" href="#teszt-' + t.id + '"><span class="xi">🏁</span><b>Pályateszt</b><small>10 vegyes feladat a pálya egészéből</small><span class="xs">' + (S.tt[t.id] != null ? S.tt[t.id] + '%' : 'új') + '</span></a>' +
    '<a class="xcard" href="#kepletek"><span class="xi">📘</span><b>Képletgyűjtemény</b><small>minden fontos képlet egy helyen</small></a></div>';
  app().innerHTML = h;
  $$('[data-locked]').forEach(a => a.onclick = e => { e.preventDefault(); toast('🔒 Előbb fejezd be az előző leckét!'); });
}

/* ---------- lecke ---------- */
function canOpen(l) { const t = TR[l.track], i = t.lessons.indexOf(l), prev = t.lessons[i - 1]; return !prev || lessonDone(S, prev.id) || lessonDone(S, l.id); }
function viewLessonIntro(l) {
  const t = TR[l.track]; setNav('home');
  if (!canOpen(l)) { toast('🔒 Előbb fejezd be az előző leckét!'); location.hash = '#palya-' + t.id; return; }
  const st = S.les[l.id];
  let h = '<div class="lhead" style="background:' + grad(t) + '"><a class="back" href="#palya-' + t.id + '">← ' + esc(t.t) + '</a><div class="lhi">' + l.ic + '</div><div><h1>' + esc(l.t) + '</h1><p>' + lvBadge(t.lvl) + ' ' + (l.idx + 1) + '. lecke</p></div></div>';
  h += '<div class="card theory"><h2 class="sec">📖 Elmélet</h2>' + l.th + '</div>';
  if (l.ex.length) h += '<h2 class="sec">✍️ Kidolgozott példák</h2><div class="exs">' + l.ex.map((e, i) => '<div class="exl"><span class="qn">' + (i + 1) + '</span><div><b>' + e[0] + '</b><details><summary>Megoldás mutatása</summary><div class="exsol">' + e[1] + '</div></details></div></div>').join('') + '</div>';
  h += '<div class="startbar"><a class="btn pri big" href="#gyak-' + l.id + '">' + (st ? '🔁 Újra gyakorlom' : '▶ Gyakorlás indítása') + '</a>' + (st ? '<span class="mut">Legjobb: ' + st.best + '% ' + starsHTML(st.st) + '</span>' : '<span class="mut sm">8 feladat, véletlen számokkal</span>') + '</div>';
  put(app(), h);
}
function runLesson(l) {
  const t = TR[l.track], i = t.lessons.indexOf(l);
  if (!canOpen(l)) { location.hash = '#palya-' + t.id; return; }
  startRun({ items: lessonItems(l), back: '#lecke-' + l.id, doneTitle: l.t + ' – kész!', restart: () => runLesson(l),
    onFinish: r => {
      const stars = r.acc >= 90 ? 3 : r.acc >= 70 ? 2 : 1, old = S.les[l.id] || { st: 0, best: 0, n: 0 };
      let bonus = 20; if (stars === 3 && old.st < 3) bonus += 15;
      S.les[l.id] = { st: Math.max(old.st, stars), best: Math.max(old.best, r.acc), n: (old.n || 0) + 1, last: Date.now() };
      addXP(bonus); checkBadges(); save();
      const nx = t.lessons[i + 1];
      return { stars, bonus, nextHref: nx ? '#lecke-' + nx.id : '#palya-' + t.id, nextLabel: nx ? 'Következő: ' + nx.t : 'Vissza a pályához' };
    } });
}
function runTrackTest(t) {
  startRun({ items: trackTestItems(t), back: '#palya-' + t.id, doneTitle: 'Pályateszt: ' + t.t, restart: () => runTrackTest(t),
    onFinish: r => { S.tt[t.id] = Math.max(S.tt[t.id] || 0, r.acc); addXP(15); checkBadges(); save(); return { bonus: 15, nextHref: '#palya-' + t.id, nextLabel: 'Vissza a pályához' }; } });
}
function runMiss() {
  const it = missItems();
  if (!it.length) { toast('Nincs gyakorolnivaló hibád – szuper! 🎉'); location.hash = '#palyak'; return; }
  startRun({ items: it, back: '#palyak', doneTitle: 'Hibák gyakorlása', restart: runMiss, onFinish: () => ({ noStars: true, nextHref: '#palyak', nextLabel: 'Pályák' }) });
}

/* ---------- játékok ---------- */
let gameTimer = null;
const GAMES = [
  ['villam', '⚡', 'Fejszámoló villám', '60 másodperc, minél több helyes eredmény', '#ffb300', () => S.g.blitz],
  ['igazhamis', '✅', 'Igaz vagy hamis?', '60 másodperc gyors döntésekkel', '#2fb36b', () => S.g.tf],
  ['memoria', '🧠', 'Párosító', 'Keresd meg az egyenlő értékű kártyákat', '#ec407a', () => S.g.mem ? S.g.mem + ' győzelem' : null],
  ['grafikon', '📈', 'Grafikonfelismerő', 'Melyik képlet tartozik a grafikonhoz?', '#1e78d2', () => S.g.graph != null ? S.g.graph + '/10' : null],
];
function viewGames() {
  setNav('games');
  app().innerHTML = '<h1 class="ph">🎮 Játékok</h1><p class="mut">Rövid, pörgős gyakorlás – a pontok itt is számítanak!</p><div class="ggrid">' + GAMES.map(g => { const b = g[5](); return '<a class="gcard" href="#jatek-' + g[0] + '" style="--c:' + g[4] + '"><span class="gi">' + g[1] + '</span><b>' + g[2] + '</b><small>' + g[3] + '</small>' + (b != null ? '<span class="gs">legjobb: ' + b + '</span>' : '') + '</a>'; }).join('') + '</div>';
}
function lvChips(cur) { return '<div class="chips" id="lvc">' + LEVELS.map(l => '<button class="chipb' + (l.id === cur ? ' on' : '') + '" data-lv="' + l.id + '">' + l.ic + ' ' + l.name + '</button>').join('') + '</div>'; }
// fejszámolós feladat: [kérdés TeX-ben, válasz]
function quickTask(lv) {
  const k = R(0, 4);
  if (lv === 'A') {
    if (k === 0) { const a = R(2, 60), b = R(2, 60); return [`${a} + ${b}`, a + b]; }
    if (k === 1) { const a = R(20, 99), b = R(2, a); return [`${a} - ${b}`, a - b]; }
    if (k === 2) { const a = R(2, 12), b = R(2, 12); return [`${a} \\cdot ${b}`, a * b]; }
    if (k === 3) { const b = R(2, 10), q = R(2, 12); return [`${b * q} : ${b}`, q]; }
    const a = RN(-12, 12), b = RN(-12, 12); return [`${a} + ${signed(b)}`, a + b];
  }
  if (lv === 'K') {
    if (k === 0) { const a = R(11, 25); return [`${a}^2`, a * a]; }
    if (k === 1) { const p = pick1([10, 20, 25, 50, 5, 15]), a = R(2, 20) * 20; return [`${a}\\text{ ${p}\\%-a}`, a * p / 100]; }
    if (k === 2) { const a = R(2, 15); return [`\\sqrt{${a * a}}`, a]; }
    if (k === 3) { const a = RN(-9, 9), b = RN(-9, 9); return [`${signed(a)} \\cdot ${signed(b)}`, a * b]; }
    const a = R(2, 3), n = R(2, 6); return [`${a}^{${n}}`, a ** n];
  }
  if (k === 0) { const a = pick1([2, 3, 5]), n = R(1, 5); return [`\\log_{${a}} ${a ** n}`, n]; }
  if (k === 1) { const n = R(3, 6); return [`${n}!`, fact(n)]; }
  if (k === 2) { const n = R(4, 10), kk = R(1, 3); return [`\\binom{${n}}{${kk}}`, Cnk(n, kk)]; }
  if (k === 3) { const a = R(2, 9), n = R(2, 4); return [`(${a}x^{${n}})'\\big|_{x=1}`, a * n]; }
  const n = R(5, 30); return [`1 + 2 + \\dots + ${n}`, n * (n + 1) / 2];
}
let blitzLv = 'A';
function viewBlitz() {
  setNav('games');
  put(app(), '<div class="gtop"><a class="back dark" href="#jatekok">← Játékok</a><h1>⚡ Fejszámoló villám</h1></div>' + lvChips(blitzLv) + '<div class="card c blitz"><p>60 másodperced van. Írd be az eredményt, és nyomj Entert!</p><button class="btn pri big" id="go">▶ Indítás</button><p class="mut sm">Legjobb: ' + (S.g.blitz || 0) + ' pont</p></div>');
  $$('#lvc .chipb').forEach(b => b.onclick = () => { blitzLv = b.dataset.lv; viewBlitz(); });
  $('#go').onclick = () => {
    let left = 60, score = 0, cur = quickTask(blitzLv);
    const box = $('.blitz');
    const draw = () => { put(box, '<div class="btop"><span class="btime' + (left <= 10 ? ' hurry' : '') + '">⏱ ' + left + ' s</span><span>✔ ' + score + '</span></div><div class="bq">$' + cur[0] + ' = ?$</div><input class="tin bin" id="bin" autocomplete="off" inputmode="text"><p class="mut sm">Tört is beírható (pl. 3/4). Üres Enter = kihagyás.</p>'); const inp = $('#bin'); inp.focus(); inp.onkeydown = e => { if (e.key !== 'Enter') return; const v = inp.value.trim(); if (v && numOk(parseNum(v), cur[1], 1e-6)) { score++; beep('ok'); } else if (v) { beep('bad'); inp.classList.add('badin'); } cur = quickTask(blitzLv); setTimeout(draw, v ? 120 : 0); }; };
    draw();
    clearInterval(gameTimer);
    gameTimer = setInterval(() => { left--; const t = $('.btime'); if (t) { t.textContent = '⏱ ' + left + ' s'; t.classList.toggle('hurry', left <= 10); } if (left <= 0) { clearInterval(gameTimer); const best = Math.max(S.g.blitz || 0, score); S.g.blitz = best; addXP(score * 2); checkBadges(); save(); beep('win'); if (score >= 15) confetti(); box.innerHTML = '<h2>Lejárt az idő!</h2><p class="hdone ' + (score >= 10 ? 'good' : 'low') + '">' + score + ' helyes válasz · +' + score * 2 + ' XP</p><p class="mut">Legjobb: ' + best + '</p><button class="btn pri" id="go2">🔁 Újra</button>'; $('#go2').onclick = viewBlitz; } }, 1000);
  };
}
function tfStatement() {
  const k = R(0, 7);
  if (k === 0) { const n = R(2, 99); return [`A(z) ${n} prímszám.`, isPrime(n)]; }
  if (k === 1) { const d = pick1([3, 4, 6, 9]), n = R(10, 300); return [`A(z) ${n} osztható ${d}-${d === 3 ? 'mal' : d === 4 || d === 9 ? 'gyel' : 'tal'}.`, n % d === 0]; }
  if (k === 2) { const a = R(2, 5), n = R(2, 5), v = a ** n + pick1([0, 0, a, -1, 1]); return [M`$${a}^{${n}} = ${v}$`, v === a ** n]; }
  if (k === 3) { const a = R(2, 15), v = a + pick1([0, 0, 1, -1]); return [M`$\sqrt{${a * a}} = ${v}$`, v === a]; }
  if (k === 4) { const p = R(1, 5), q = R(p + 1, 9), m = R(2, 4), w = pick1([0, 0, 1]); return [M`$\frac{${p}}{${q}} = \frac{${p * m + w}}{${q * m}}$`, w === 0]; }
  if (k === 5) { const p = pick1([10, 20, 25, 50]), a = R(2, 20) * 20, v = a * p / 100 + pick1([0, 0, 10, -5]); return [`${a} ${p}%-a ${fmt(v)}.`, v === a * p / 100]; }
  if (k === 6) { const a = RN(-9, 9), b = RN(-9, 9), v = a * b * pick1([1, 1, -1]); return [M`$${signed(a)} \cdot ${signed(b)} = ${tx(v)}$`, v === a * b]; }
  const n = R(3, 10), s = (n - 2) * 180 + pick1([0, 0, 180]); return [`A(z) ${n}-szög belső szögeinek összege ${s}°.`, s === (n - 2) * 180];
}
function viewTF() {
  setNav('games');
  put(app(), '<div class="gtop"><a class="back dark" href="#jatekok">← Játékok</a><h1>✅ Igaz vagy hamis?</h1></div><div class="card c tfg"><p>60 másodperc. Döntsd el gyorsan! (Billentyű: ← igaz, → hamis)</p><button class="btn pri big" id="go">▶ Indítás</button><p class="mut sm">Legjobb: ' + (S.g.tf || 0) + ' pont</p></div>');
  $('#go').onclick = () => {
    let left = 60, score = 0, cur = tfStatement(); const box = $('.tfg');
    const answer = v => { if (v === cur[1]) { score++; beep('ok'); } else { score = Math.max(0, score - 1); beep('bad'); } cur = tfStatement(); draw(); };
    const draw = () => { put(box, '<div class="btop"><span class="btime' + (left <= 10 ? ' hurry' : '') + '">⏱ ' + left + ' s</span><span>✔ ' + score + '</span></div><div class="bq">' + cur[0] + '</div><div class="row c"><button class="btn ok big" id="ti">✔ Igaz</button><button class="btn bad big" id="th">✘ Hamis</button></div><p class="mut sm">Rossz válasz: −1 pont.</p>'); $('#ti').onclick = () => answer(true); $('#th').onclick = () => answer(false); };
    const kh = e => { if (!document.body.contains(box) || !$('#ti')) { document.removeEventListener('keydown', kh); return; } if (e.key === 'ArrowLeft') answer(true); if (e.key === 'ArrowRight') answer(false); };
    document.addEventListener('keydown', kh);
    draw(); clearInterval(gameTimer);
    gameTimer = setInterval(() => { left--; const t = $('.btime'); if (t) { t.textContent = '⏱ ' + left + ' s'; t.classList.toggle('hurry', left <= 10); } if (left <= 0) { clearInterval(gameTimer); document.removeEventListener('keydown', kh); S.g.tf = Math.max(S.g.tf || 0, score); addXP(score * 2); checkBadges(); save(); beep('win'); box.innerHTML = '<h2>Lejárt az idő!</h2><p class="hdone ' + (score >= 12 ? 'good' : 'low') + '">' + score + ' pont · +' + score * 2 + ' XP</p><button class="btn pri" id="go2">🔁 Újra</button>'; $('#go2').onclick = viewTF; } }, 1000);
  };
}
const PAIRS = [['½', '50%'], ['¼', '0,25'], ['2³', '8'], ['√49', '7'], ['10⁻²', '0,01'], ['¾', '75%'], ['log₂ 32', '5'], ['5!', '120'], ['⅕', '20%'], ['(−3)²', '9'], ['1,5', '3/2'], ['lg 1000', '3'], ['2⁻¹', '0,5'], ['√2 · √8', '4'], ['3⁰', '1'], ['0,125', '⅛'], ['C(5;2)', '10'], ['sin 90°', '1'], ['2⁶', '64'], ['√121', '11'], ['⅓', '0,333…'], ['180°', 'π rad'], ['(a+b)²', 'a²+2ab+b²'], ['a²−b²', '(a−b)(a+b)']];
function viewMemory() {
  setNav('games');
  const used = new Set(), chosen = [];
  for (const p of shuffle(PAIRS)) { if (chosen.length >= 8) break; if (used.has(p[1]) || used.has(p[0])) continue; used.add(p[0]); used.add(p[1]); chosen.push(p); }
  const cards = shuffle(chosen.flatMap((p, i) => [{ t: p[0], k: i }, { t: p[1], k: i }]));
  let open = [], found = 0, moves = 0, lock = false; const t0 = Date.now();
  app().innerHTML = '<div class="gtop"><a class="back dark" href="#jatekok">← Játékok</a><h1>🧠 Párosító</h1></div><p class="mut">Fordíts fel két kártyát: ha az értékük egyenlő, párt találtál!</p><div class="mstat"><span id="mm">Lépések: 0</span><span id="mf">Párok: 0/8</span></div><div class="mgrid">' + cards.map((c, i) => '<button class="mc" data-i="' + i + '"><span class="mcin"><span class="mcf">?</span><span class="mcb">' + esc(c.t) + '</span></span></button>').join('') + '</div>';
  $$('.mc').forEach(b => b.onclick = () => {
    if (lock || b.classList.contains('open') || b.classList.contains('done')) return;
    b.classList.add('open'); open.push(b);
    if (open.length === 2) {
      moves++; $('#mm').textContent = 'Lépések: ' + moves;
      const [x, y] = open.map(o => cards[+o.dataset.i]);
      if (x.k === y.k) { open.forEach(o => { o.classList.remove('open'); o.classList.add('done'); }); open = []; found++; beep('ok'); $('#mf').textContent = 'Párok: ' + found + '/8'; if (found === 8) { S.g.mem = (S.g.mem || 0) + 1; addXP(30); checkBadges(); save(); confetti(); beep('win'); setTimeout(() => { app().insertAdjacentHTML('beforeend', '<div class="card c"><h2>🎉 Kész! ' + moves + ' lépés, ' + Math.round((Date.now() - t0) / 1000) + ' másodperc · +30 XP</h2><button class="btn pri" id="again">🔁 Új játék</button></div>'); $('#again').onclick = viewMemory; }, 500); } }
      else { lock = true; beep('bad'); setTimeout(() => { open.forEach(o => o.classList.remove('open')); open = []; lock = false; }, 900); }
    }
  });
}
function graphTask() {
  const u = RN(-3, 3), v = RN(-3, 3), typ = R(0, 4);
  const F = [[(x, a, b) => (x - a) ** 2 + b, (a, b) => M`$${xm(a)}^2 ${plusC(b)}$`], [(x, a, b) => Math.abs(x - a) + b, (a, b) => M`$|x ${plusC(-a)}| ${plusC(b)}$`], [(x, a, b) => x - a >= 0 ? Math.sqrt(x - a) + b : NaN, (a, b) => M`$\sqrt{x ${plusC(-a)}} ${plusC(b)}$`], [(x, a, b) => -((x - a) ** 2) + b, (a, b) => M`$-${xm(a)}^2 ${plusC(b)}$`], [(x, a, b) => a * x + b, (a, b) => M`$${poly([a, b])}$`]][typ];
  const opts = [F[1](u, v), F[1](-u, v), F[1](u, -v), F[1](-u, -v)];
  return { fig: plot({ fns: [x => F[0](x, u, v)], w: 300, h: 300 }), o: opts };
}
function viewGraphGame() {
  setNav('games');
  let round = 0, score = 0;
  const step = () => {
    if (round >= 10) { S.g.graph = Math.max(S.g.graph || 0, score); addXP(score * 3); checkBadges(); save(); beep('win'); if (score >= 8) confetti(); put(app(), '<div class="gtop"><a class="back dark" href="#jatekok">← Játékok</a><h1>📈 Grafikonfelismerő</h1></div><div class="card c"><h2>' + score + ' / 10</h2><p class="hdone ' + (score >= 7 ? 'good' : 'low') + '">+' + score * 3 + ' XP</p><button class="btn pri" id="again">🔁 Újra</button></div>'); $('#again').onclick = viewGraphGame; return; }
    const t = graphTask(); const it = { q: 'Melyik függvény grafikonja látható?', o: t.o, fig: t.fig };
    put(app(), '<div class="gtop"><a class="back dark" href="#jatekok">← Játékok</a><h1>📈 Grafikonfelismerő</h1></div><div class="mstat"><span>' + (round + 1) + '. kör / 10</span><span>✔ ' + score + '</span></div><div class="card exc" id="gq">' + itemBody(it, 'g') + '</div>');
    const h = bindItem($('#gq'), it, () => { const g = h.grade(); $('#gq').classList.add('locked'); if (g.ok) { score++; beep('ok'); } else beep('bad'); round++; setTimeout(step, g.ok ? 700 : 1600); });
  };
  step();
}

/* ---------- képletgyűjtemény ---------- */
function viewFormulas() {
  setNav('formulas');
  put(app(), '<h1 class="ph">📘 Képletgyűjtemény</h1><p class="mut">Az érettségin a négyjegyű függvénytáblázat használható – de a fontos képleteket jó fejből is tudni.</p><div class="dsearch"><input type="search" id="fq" placeholder="Keresés: pl. kör, szinusz, sorozat…"></div>' + lvChips('') + '<div id="flist"></div>');
  let lv = '';
  const draw = () => { const q = ($('#fq').value || '').trim().toLowerCase(); const rank = { A: 0, K: 1, E: 2 }; const gs = FORMULAS.filter(g => !lv || rank[g.lvl] <= rank[lv]).map(g => ({ g, items: g.items.filter(it => !q || (g.t + ' ' + it[0] + ' ' + it[1]).toLowerCase().includes(q)) })).filter(x => x.items.length); put($('#flist'), gs.length ? gs.map(x => '<div class="card fgroup"><h3>' + x.g.ic + ' ' + esc(x.g.t) + ' <span class="lvb lv-' + x.g.lvl + '">' + LVL[x.g.lvl].name + '</span></h3><table class="ftab">' + x.items.map(it => '<tr><th>' + esc(it[0]) + '</th><td>' + it[1] + '</td></tr>').join('') + '</table></div>').join('') : '<p class="mut empty">Nincs találat.</p>'); };
  $('#fq').oninput = draw;
  $$('#lvc .chipb').forEach(b => b.onclick = () => { lv = lv === b.dataset.lv ? '' : b.dataset.lv; $$('#lvc .chipb').forEach(x => x.classList.toggle('on', x.dataset.lv === lv)); draw(); });
  draw();
}

/* ---------- próbaérettségik ---------- */
let EXAM = null;
function viewExams() {
  setNav('exams');
  app().innerHTML = '<h1 class="ph">🎓 Próbaérettségik</h1><p class="mut">Minden szint végén egy teljes próbavizsga. A feladatok minden kitöltéskor új számokkal készülnek, így többször is megírhatod.</p><div class="exgrid">' + EXAMS.map(e => { const r = S.ex[e.id]; return '<a class="excard lv-' + e.lvl + '" href="#vizsga-' + e.id + '"><span class="exi">' + e.ic + '</span><b>' + esc(e.t) + '</b><small>' + esc(e.sub) + '</small>' + (r ? '<span class="exs">legjobb: ' + r.best + '%' + (r.grade ? ' · ' + r.grade : '') + '</span>' : '<span class="exs">még nem írtad</span>') + '</a>'; }).join('') + '</div>' +
    '<div class="card info-mini"><h3>ℹ️ Mit érdemes tudni?</h3><p>A középszintű írásbeli 180 perces: az I. részre 45 perc és 30 pont, a II. részre 135 perc és 70 pont jut; a II. B részben három feladatból kettőt kell megoldani. Az emelt szintű írásbeli 240 perces: az I. rész 51, a II. rész 64 pontot ér, és a II. részben öt feladatból négyet kell megoldani. <a href="#info">Részletek →</a></p></div>';
}
const GRADE = (lvl, p) => lvl === 'E' ? (p >= 60 ? 'jeles (5)' : p >= 47 ? 'jó (4)' : p >= 33 ? 'közepes (3)' : p >= 25 ? 'elégséges (2)' : 'elégtelen (1)') : (p >= 80 ? 'jeles (5)' : p >= 60 ? 'jó (4)' : p >= 40 ? 'közepes (3)' : p >= 25 ? 'elégséges (2)' : 'elégtelen (1)');
function buildExam(ex) {
  let no = 0;
  const parts = ex.parts.map((p, pi) => {
    if (p.tasks) return { t: p.t, note: p.note, best: p.best, groups: p.tasks.map(([lid, pts]) => ({ no: ++no, t: LES[lid].t, items: [Object.assign(makeItem(LES[lid]), { pts })] })) };
    return { t: p.t, note: p.note, best: p.best, groups: p.groups.map(g => ({ no: ++no, t: g.t, items: g.parts.map(([lid, pts]) => Object.assign(makeItem(LES[lid]), { pts })) })) };
  });
  return { ex, parts, t0: Date.now(), done: false };
}
function viewExam(ex) {
  setNav('exams');
  EXAM = buildExam(ex);
  const maxPts = EXAM.parts.reduce((a, p) => { const gp = p.groups.map(g => g.items.reduce((s, it) => s + it.pts, 0)); return a + (p.best ? gp.sort((x, y) => y - x).slice(0, p.best).reduce((s, v) => s + v, 0) : gp.reduce((s, v) => s + v, 0)); }, 0);
  EXAM.max = maxPts;
  let h = '<div class="lhead exh lv-' + ex.lvl + '"><a class="back" href="#vizsgak">← Próbaérettségik</a><div class="lhi">' + ex.ic + '</div><div><h1>' + esc(ex.t) + '</h1><p>' + esc(ex.sub) + ' · összesen ' + maxPts + ' pont</p></div></div>';
  h += '<div class="extimer" id="xt"><span>⏱ <b id="xtv">' + ex.time + ':00</b></span><span class="mut sm">A végeredményeket írd be; a pontozás és a megoldások beadás után jelennek meg.</span><nav class="extabs">' + EXAM.parts.map((p, i) => '<a href="#" data-x="' + i + '">' + esc(p.t) + '</a>').join('') + '</nav></div>';
  EXAM.parts.forEach((p, pi) => {
    h += '<section class="xsec" id="xs' + pi + '"><h2>' + esc(p.t) + '</h2>' + (p.note ? '<p class="mut">' + esc(p.note) + '</p>' : '');
    p.groups.forEach((g, gi) => {
      const multi = g.items.length > 1;
      h += '<div class="card xtask"><div class="xth"><span class="qn">' + g.no + '.</span><b>' + esc(g.t) + '</b><span class="pts">' + g.items.reduce((s, it) => s + it.pts, 0) + ' pont</span></div>';
      g.items.forEach((it, ii) => { h += '<div class="xitem" id="xi' + pi + '_' + gi + '_' + ii + '">' + (multi ? '<span class="xpart">' + 'abcdef'[ii] + ')</span>' : '') + (multi ? '<span class="pts sm">' + it.pts + ' p</span>' : '') + itemBody(it, 'x' + pi + '_' + gi + '_' + ii) + '<div class="xfb"></div></div>'; });
      h += '</div>';
    });
    h += '</section>';
  });
  h += '<div class="startbar sticky"><button class="btn pri big" id="xev">Vizsga beadása ✓</button><span class="mut sm" id="xcnt"></span></div><div id="xres"></div>';
  put(app(), h);
  const hs = [];
  EXAM.parts.forEach((p, pi) => p.groups.forEach((g, gi) => g.items.forEach((it, ii) => { const root = $('#xi' + pi + '_' + gi + '_' + ii); hs.push({ it, h: bindItem(root, it, countAns), root, pi, gi }); })));
  EXAM.hs = hs;
  function countAns() { $('#xcnt').textContent = hs.filter(x => x.h.answered()).length + ' / ' + hs.length + ' részfeladat kitöltve'; }
  countAns();
  $$('.extabs a').forEach(a => a.onclick = e => { e.preventDefault(); $('#xs' + a.dataset.x).scrollIntoView({ behavior: 'smooth' }); });
  const end = EXAM.t0 + ex.time * 60000;
  clearInterval(gameTimer);
  gameTimer = setInterval(() => { const ms = end - Date.now(), el = $('#xtv'); if (!el) { clearInterval(gameTimer); return; } if (ms <= 0) { el.textContent = 'lejárt az idő'; $('#xt').classList.add('late'); return; } const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60; el.textContent = m + ':' + String(s).padStart(2, '0'); }, 1000);
  window.onbeforeunload = () => (EXAM && !EXAM.done ? 'A vizsga még nincs beadva.' : undefined);
  $('#xev').onclick = () => {
    const empty = hs.filter(x => !x.h.answered()).length;
    if (empty && !confirm('Még ' + empty + ' részfeladat üres. Biztosan beadod?')) return;
    gradeExam();
  };
}
function gradeExam() {
  const E2 = EXAM; E2.done = true; window.onbeforeunload = null; clearInterval(gameTimer);
  const ex = E2.ex;
  E2.hs.forEach(x => { const g = x.h.grade(); x.got = Math.round(x.it.pts * g.frac * 10) / 10; x.root.classList.add('locked'); put($('.xfb', x.root), '<div class="xres1 ' + (g.ok ? 'ok' : g.frac > 0 ? 'mid' : 'bad') + '">' + (g.ok ? '✅' : g.frac > 0 ? '🟡' : '❌') + ' <b>' + x.got + ' / ' + x.it.pts + ' pont</b> · Helyes válasz: ' + g.ans + '</div>' + (x.it.sol ? '<details class="sol"><summary>Megoldás</summary><div>' + x.it.sol + '</div></details>' : '')); });
  const partRes = E2.parts.map((p, pi) => {
    const gs = p.groups.map((g, gi) => { const xs = E2.hs.filter(x => x.pi === pi && x.gi === gi); return { got: xs.reduce((s, x) => s + x.got, 0), max: xs.reduce((s, x) => s + x.it.pts, 0) }; });
    let counted = gs;
    if (p.best) counted = gs.slice().sort((a, b) => (b.got - a.got) || (b.max - a.max)).slice(0, p.best);
    return { t: p.t, got: Math.round(counted.reduce((s, g) => s + g.got, 0) * 10) / 10, max: counted.reduce((s, g) => s + g.max, 0), note: p.best ? '(a ' + p.best + ' legjobb feladat számít)' : '' };
  });
  const got = Math.round(partRes.reduce((s, p) => s + p.got, 0)), max = partRes.reduce((s, p) => s + p.max, 0), pct = Math.round(100 * got / max), grade = GRADE(ex.lvl, pct);
  const mins = Math.round((Date.now() - E2.t0) / 60000);
  const old = S.ex[ex.id] || { best: 0 }; S.ex[ex.id] = { best: Math.max(old.best || 0, pct), last: pct, grade: pct >= (old.best || 0) ? grade : old.grade, at: Date.now(), n: (old.n || 0) + 1 };
  addXP(Math.round(pct / 2) + 10); checkBadges(); save();
  $('#xev').disabled = true; $('#xev').textContent = 'Beadva ✓'; const tv = $('#xtv'); if (tv) tv.textContent = 'beadva';
  put($('#xres'), '<div class="card xres"><h2>Eredmény: <span class="score ' + (pct >= 60 ? 'good' : pct >= 40 ? 'mid' : 'low') + '">' + got + ' / ' + max + ' pont · ' + pct + '%</span></h2><p class="lead">Becsült érdemjegy: <b>' + grade + '</b> <span class="mut sm">(tájékoztató, a szokásos ponthatárok alapján)</span></p>' +
    partRes.map(p => { const q = Math.round(100 * p.got / (p.max || 1)); return '<div class="xbar"><span>' + esc(p.t) + '</span><div class="bar"><i style="width:' + q + '%;background:' + (q >= 60 ? '#43a047' : q >= 40 ? '#fb8c00' : '#e53935') + '"></i></div><b>' + p.got + '/' + p.max + '</b></div>' + (p.note ? '<div class="mut sm">' + p.note + '</div>' : ''); }).join('') +
    '<p class="mut sm">Időráfordítás: ' + mins + ' perc (keret: ' + ex.time + ' perc). Az igazi érettségin a levezetés is pontot ér – itt csak a végeredményt ellenőrizzük, ezért nézd át a megoldásokat!</p>' +
    '<div class="row c"><a class="btn pri big" href="#" id="xagain">🔁 Új próbaérettségi</a><a class="btn" href="#vizsgak">Próbaérettségik</a></div></div>');
  $('#xres').scrollIntoView({ behavior: 'smooth' });
  if (pct >= 60) { confetti(); beep('win'); }
  $('#xagain').onclick = e => { e.preventDefault(); viewExam(ex); window.scrollTo(0, 0); };
}

/* ---------- infó ---------- */
function viewInfo() {
  setNav('info');
  put(app(), '<h1 class="ph">ℹ️ Tudnivalók</h1><div class="infogrid">' +
    '<div class="card"><h3>🗺️ Hogyan haladj?</h3><ol><li>Válassz szintet: <b>Alap</b> (nulláról, általános iskolai alapok), <b>Közép</b> (középszintű érettségi), <b>Emelt</b> (emelt szintű érettségi).</li><li>Egy pályán belül a leckék sorban nyílnak meg.</li><li>Minden lecke: elmélet → kidolgozott példák → 8 gyakorló feladat.</li><li>A pálya végén pályateszt, a szint végén próbaérettségi.</li></ol><p>⭐ Helyes válasz: 10 XP · lecke: +20 · 3 csillag: +15 · 🔥 napi széria.</p><p>A feladatok számai minden alkalommal újragenerálódnak, így korlátlanul gyakorolhatsz.</p></div>' +
    '<div class="card"><h3>⌨️ Hogyan írd be a választ?</h3><ul><li>Tizedes tört: <b>3,5</b> vagy <b>3.5</b></li><li>Negatív szám: <b>-4</b></li><li>Tört: <b>3/4</b> (a gép az egyszerűsítetlen alakot is elfogadja)</li><li>Több megoldás: pontosvesszővel, pl. <b>2; -5</b> (a sorrend mindegy)</li><li>Gyök, π: <b>2√3</b>, <b>3π</b> – de tizedes közelítés is jó, ha a feladat kerekítést kér</li><li>Mértékegységet nem kell írni.</li><li>Ha a feladat kerekítést kér, a gép a kis kerekítési eltérést elfogadja.</li></ul></div>' +
    '<div class="card"><h3>🎓 A matematika érettségi</h3><p><b>Középszint</b> – írásbeli, 180 perc: I. rész 45 perc / 30 pont (rövid feladatok), II. rész 135 perc / 70 pont. A II. A rész három kötelező feladat, a II. B részben három feladatból kettőt kell megoldani.</p><p><b>Emelt szint</b> – írásbeli, 240 perc: I. rész 51 pont (4 feladat), II. rész 64 pont (5 feladatból 4-et kell megoldani). Utána szóbeli vizsga következik.</p><p>Mindkét szinten használható a számológép és a négyjegyű függvénytáblázat. Korábbi feladatsorok és javítókulcsok az <a href="https://www.oktatas.hu/kozneveles/erettsegi/feladatsorok" target="_blank" rel="noopener">Oktatási Hivatal oldalán</a> érhetők el.</p></div>' +
    '<div class="card"><h3>⚙️ Beállítások</h3><label class="tog"><input type="checkbox" id="snd"' + (SET.sound ? ' checked' : '') + '> Hangeffektek</label><label for="goal">Napi cél (XP):</label><select id="goal">' + [20, 50, 100, 150, 200].map(g => '<option' + (g === SET.goal ? ' selected' : '') + '>' + g + '</option>').join('') + '</select><p class="mut sm">A haladásod a fiókodhoz kötve, automatikusan mentődik – bármelyik gépről folytathatod.</p></div></div>');
  $('#snd').onchange = e => { SET.sound = e.target.checked; saveSET(); };
  $('#goal').onchange = e => { SET.goal = +e.target.value; saveSET(); updateTop(); };
}

/* ---------- profil ---------- */
function viewProfile() {
  setNav('profile');
  const r = rankOf(S.xp);
  const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); days.push([k, S.day[k] || 0]); }
  const mx = Math.max(SET.goal, ...days.map(d => d[1]));
  app().innerHTML = '<div class="prof card"><div class="pav">' + r.ic + '</div><div><h1>Haladásom</h1><p><b>' + r.name + '</b> · ⭐ ' + S.xp + ' XP · 🔥 ' + streakNow() + ' nap · ' + nDone(S) + ' / ' + Object.keys(LES).length + ' lecke · ' + (S.solved || 0) + ' helyes válasz · összesen ' + overallPct() + '%</p></div></div>' +
    '<div class="pgrid"><div class="card"><h3>📊 Az elmúlt 14 nap</h3><div class="bars">' + days.map(([k, v]) => '<div class="bcol" title="' + k + ': ' + v + ' XP"><i style="height:' + Math.round(100 * v / mx) + '%"></i><small>' + k.slice(8) + '</small></div>').join('') + '</div></div>' +
    '<div class="card"><h3>📈 Szintek</h3>' + LEVELS.map(l => '<div class="xbar"><span>' + l.ic + ' ' + l.name + '</span><div class="bar"><i style="width:' + levelPct(l.id) + '%;background:' + l.col + '"></i></div><b>' + levelPct(l.id) + '%</b></div>').join('') +
    '<h3>🎓 Próbaérettségik</h3>' + EXAMS.map(e => '<div class="xbar"><span>' + e.ic + ' ' + LVL[e.lvl].name + '</span><div class="bar"><i style="width:' + ((S.ex[e.id] || {}).best || 0) + '%;background:#ffb300"></i></div><b>' + ((S.ex[e.id] || {}).best != null ? S.ex[e.id].best + '%' : '–') + '</b></div>').join('') + '</div></div>' +
    '<h2 class="sec">🏅 Jelvények (' + Object.keys(S.badges).length + ' / ' + BADGES.length + ')</h2><div class="badges">' + BADGES.map(b => '<div class="badge ' + (S.badges[b[0]] ? 'on' : '') + '" title="' + esc(b[3]) + '"><span>' + b[1] + '</span><b>' + esc(b[2]) + '</b><small>' + esc(b[3]) + '</small></div>').join('') + '</div>' +
    '<div class="card"><h3>🧹 Újrakezdés</h3><p class="sm">Ha elölről szeretnéd kezdeni, törölheted a MatekPálya-haladásodat (a többi tananyagot nem érinti).</p><button class="btn bad" id="reset">Haladás törlése</button></div>';
  $('#reset').onclick = () => { if (!confirm('Biztosan törlöd a teljes MatekPálya-haladásodat? Ez nem vonható vissza.')) return; S = blankS(); save(); curLvl = null; toast('A haladás törölve.'); location.hash = '#palyak'; route(); };
}

/* ---------- útvonalak ---------- */
function route() {
  const target = location.hash || '#palyak';
  if (EXAM && !EXAM.done) {
    if (target === '#vizsga-' + EXAM.ex.id) return;
    if (!confirm('A próbaérettségi még nincs beadva. Biztosan kilépsz? A válaszaid elvesznek.')) { history.replaceState(null, '', '#vizsga-' + EXAM.ex.id); return; }
  }
  EXAM = null; window.onbeforeunload = null;
  clearInterval(gameTimer); RUN = null;
  const old = $('#app'); const nu = old.cloneNode(false); old.replaceWith(nu);
  const h = decodeURIComponent((location.hash || '#palyak').slice(1));
  let m;
  if (h === '' || h === 'palyak') viewHome();
  else if ((m = /^palya-(.+)$/.exec(h)) && TR[m[1]]) viewTrack(TR[m[1]]);
  else if ((m = /^lecke-(.+)$/.exec(h)) && LES[m[1]]) viewLessonIntro(LES[m[1]]);
  else if ((m = /^gyak-(.+)$/.exec(h)) && LES[m[1]]) runLesson(LES[m[1]]);
  else if ((m = /^teszt-(.+)$/.exec(h)) && TR[m[1]]) runTrackTest(TR[m[1]]);
  else if (h === 'hibak') runMiss();
  else if (h === 'jatekok') viewGames();
  else if (h === 'jatek-villam') viewBlitz();
  else if (h === 'jatek-igazhamis') viewTF();
  else if (h === 'jatek-memoria') viewMemory();
  else if (h === 'jatek-grafikon') viewGraphGame();
  else if (h === 'kepletek') viewFormulas();
  else if (h === 'vizsgak') viewExams();
  else if ((m = /^vizsga-(.+)$/.exec(h)) && EXAMS.find(e => e.id === m[1])) viewExam(EXAMS.find(e => e.id === m[1]));
  else if (h === 'info') viewInfo();
  else if (h === 'profil') viewProfile();
  else viewHome();
  updateTop(); window.scrollTo(0, 0);
}
window.__mp = { S: () => S, run: () => RUN, exam: () => EXAM, TRACKS, EXAMS, LES, route };
window.addEventListener('hashchange', route);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', route); else route();
})();
