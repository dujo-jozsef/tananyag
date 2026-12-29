/* Érettségi-pálya motor – közös a Magyar-Pálya és a Töri-Pálya oldalnak.
   Az oldal előbb a COURSE objektumot tölti be (window.COURSE), utána ezt a fájlt.
   Mentés: localStorage (a sync.js ezt tükrözi a diák fiókjába). */
(function () {
  'use strict';
  const C = window.COURSE;
  if (!C) { document.body.textContent = 'Hiányzik a tananyag (COURSE).'; return; }

  // ---------------- segédek ----------------
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = a => Array.from(new Set(a));
  const pad = n => (n < 10 ? '0' : '') + n;
  const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => dstr(new Date());
  const dayBefore = s => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() - 1); return dstr(d); };
  const app = () => $('#app');
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/__(.+?)__/g, '<i>$1</i>');
  function toast(html, ms) { const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html; document.body.appendChild(t); setTimeout(() => t.remove(), ms || 2600); }

  // ---------------- tartalom feldolgozása ----------------
  const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('//'));
  const cells = l => l.split('|').map(x => x.trim());
  function dateKey(y) {
    const s = String(y); const m = /(\d{1,4})/.exec(s); if (!m) return 0;
    let v = +m[1];
    const mm = /([\d,.]+)\s*(millió|milliárd)\s*év/.exec(s);
    if (mm) return -parseFloat(mm[1].replace(',', '.')) * (mm[2] === 'milliárd' ? 1e9 : 1e6);
    if (/század/.test(s) && v < 30) v = /Kr\.\s*e\./i.test(s) ? -(v * 100 - 50) : (v - 1) * 100 + 50;
    else if (/Kr\.\s*e\./i.test(s)) v = -v;
    return v;
  }
  const LEVELS = C.levels, LVL = Object.fromEntries(LEVELS.map(l => [l.id, l]));
  const LORD = Object.fromEntries(LEVELS.map((l, i) => [l.id, i]));
  const TRACKS = C.tracks, TR = {}, LES = {};
  const TERMS = [], DATES = [], QUIZ = [], TFS = [];
  TRACKS.forEach(t => {
    TR[t.id] = t;
    t.lessons.forEach((l, i) => {
      l.id = t.id + '-' + (i + 1); l.track = t.id; l.lvl = t.lvl; l.idx = i;
      LES[l.id] = l;
      l.T = lines(l.terms).map(x => { const [a, b] = cells(x); return { term: a, def: b, les: l.id, lvl: t.lvl }; });
      l.D = lines(l.dates).map(x => { const [a, b] = cells(x); return { y: a, ev: b, k: dateKey(a), les: l.id, lvl: t.lvl }; });
      l.Q = lines(l.quiz).map(x => { const c = cells(x); const ex = c.find(z => z.startsWith('?')); const o = c.slice(1).filter(z => !z.startsWith('?')); return { q: c[0], o, ex: ex ? ex.slice(1).trim() : '', les: l.id, lvl: t.lvl }; });
      l.F = lines(l.tf).map(x => { const c = cells(x); return { s: c[0], v: /^i/i.test(c[1] || ''), ex: c[2] || '', les: l.id, lvl: t.lvl }; });
      TERMS.push(...l.T); DATES.push(...l.D); QUIZ.push(...l.Q); TFS.push(...l.F);
    });
  });
  const EXAMS = C.exams || [];
  const EX = Object.fromEntries(EXAMS.map(e => [e.id, e]));

  // ---------------- tárolás ----------------
  const KEY = C.id + '-palya-v1';
  const ls = {
    get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { } }
  };
  const fresh = () => ({ xp: 0, day: {}, streak: { n: 0, last: '' }, les: {}, tt: {}, ex: {}, g: {}, badges: {}, name: '', lvl: LEVELS[0].id });
  let S = Object.assign(fresh(), ls.get(KEY) || {});
  ['day', 'les', 'tt', 'ex', 'g', 'badges'].forEach(k => { if (!S[k] || typeof S[k] !== 'object') S[k] = {}; });
  if (!S.streak) S.streak = { n: 0, last: '' };
  const save = () => ls.set(KEY, S);

  // ---------------- haladás, XP, rangok ----------------
  const RANKS = C.ranks || [[0, 'Kezdő', '🌱'], [200, 'Felfedező', '🧭'], [600, 'Szorgalmas', '📘'], [1200, 'Tudós', '🎓'], [2500, 'Haladó', '🚀'], [5000, 'Mester', '🏆'], [9000, 'Érettségi-bajnok', '👑']];
  function rankOf(xp) { let i = 0; RANKS.forEach((r, k) => { if (xp >= r[0]) i = k; }); const r = RANKS[i], nx = RANKS[i + 1] || null; return { name: r[1], ic: r[2], min: r[0], next: nx }; }
  const lessonDone = id => S.les[id] && S.les[id].st > 0;
  const trackPct = t => { const n = t.lessons.length + 1; const v = t.lessons.filter(l => lessonDone(l.id)).length + Math.min(1, (S.tt[t.id] || 0) / 100); return Math.round(100 * v / n); };
  const trackStars = t => t.lessons.reduce((a, l) => a + ((S.les[l.id] || {}).st || 0), 0);
  function levelPct(lv) { const ts = TRACKS.filter(t => t.lvl === lv); const xs = ts.map(trackPct); EXAMS.filter(e => e.lvl === lv).forEach(e => xs.push(Math.min(100, (S.ex[e.id] || {}).best || 0))); return xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0; }
  const overallPct = () => Math.round(LEVELS.reduce((a, l) => a + levelPct(l.id), 0) / LEVELS.length);
  const streakNow = () => { const d = today(); return S.streak.last === d || S.streak.last === dayBefore(d) ? S.streak.n : 0; };
  const BADGES = [
    ['first', '🎉', 'Első lecke', 'Teljesítettél egy leckét', () => Object.values(S.les).some(x => x.st > 0)],
    ['star3', '⭐', 'Hibátlan', 'Egy lecke 3 csillaggal', () => Object.values(S.les).some(x => x.st >= 3)],
    ['l10', '📚', 'Szorgalmas', '10 lecke kész', () => Object.values(S.les).filter(x => x.st > 0).length >= 10],
    ['l25', '🎒', 'Kitartó', '25 lecke kész', () => Object.values(S.les).filter(x => x.st > 0).length >= 25],
    ['tt', '🏁', 'Témazáró', 'Egy témazáró legalább 80%', () => Object.values(S.tt).some(x => x >= 80)],
    ['xp100', '💯', '100 XP', 'Összegyűjtöttél 100 pontot', () => S.xp >= 100],
    ['xp1000', '💎', '1000 XP', 'Összegyűjtöttél 1000 pontot', () => S.xp >= 1000],
    ['streak3', '🔥', '3 napos széria', '3 egymást követő napon tanultál', () => S.streak.n >= 3],
    ['streak7', '☄️', 'Heti széria', '7 egymást követő napon tanultál', () => S.streak.n >= 7],
    ['mem', '🧠', 'Memóriabajnok', 'Megnyert memóriajáték', () => (S.g.mem || 0) >= 1],
    ['blitz', '⚡', 'Villám', '15 pont a villámkörben', () => (S.g.blitz || 0) >= 15],
    ['ord', '🧭', 'Időutazó', 'Hibátlan időrend-kör', () => (S.g.ordPerfect || 0) >= 1],
    ['hang', '🪢', 'Betűvadász', '5 megnyert akasztófa', () => ((S.g.hang || {}).w || 0) >= 5],
    ['essay', '✍️', 'Esszéíró', 'Megírtál egy vizsgafogalmazást', () => Object.values(S.ex).some(x => (x.essays || []).length > 0)],
    ['exam', '🎓', 'Vizsgázó', 'Egy próbavizsga legalább 60%', () => Object.values(S.ex).some(x => (x.best || 0) >= 60)],
    ['emelt', '🏅', 'Emelt úton', 'Emelt próba legalább 60%', () => EXAMS.filter(e => e.lvl === 'E').some(e => ((S.ex[e.id] || {}).best || 0) >= 60)],
  ];
  function checkBadges() { BADGES.forEach(([id, ic, name, , f]) => { if (!S.badges[id] && f()) { S.badges[id] = Date.now(); setTimeout(() => toast('<b>' + ic + ' Új jelvény:</b> ' + esc(name), 3200), 600); } }); }
  function addXP(n) {
    if (!n) return; const d = today(); S.xp += n; S.day[d] = (S.day[d] || 0) + n;
    if (S.streak.last !== d) { S.streak.n = S.streak.last === dayBefore(d) ? S.streak.n + 1 : 1; S.streak.last = d; }
    const ks = Object.keys(S.day).sort(); while (ks.length > 60) delete S.day[ks.shift()];
    checkBadges(); save(); updateTop();
  }

  // ---------------- felolvasás (magyar hang) ----------------
  const TTS = {
    ok: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window, cur: null,
    voice() { try { const vs = speechSynthesis.getVoices().filter(v => /^hu/i.test(v.lang)); return vs.find(v => v.localService) || vs[0] || null; } catch (e) { return null; } },
    stop() { if (this.ok) try { speechSynthesis.cancel(); } catch (e) { } },
    say(text, done) {
      if (!this.ok) { toast('Ez a böngésző nem tud felolvasni.'); done && done(); return; }
      const go = () => { try { const u = new SpeechSynthesisUtterance(text); u.lang = 'hu-HU'; u.rate = 1; const v = this.voice(); if (v) u.voice = v; u.onend = u.onerror = () => done && done(); this.cur = u; try { speechSynthesis.resume(); } catch (e) { } speechSynthesis.speak(u); } catch (e) { done && done(); } };
      if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(go, 120); } else go();
      if (/iPhone|iPad|iPod/i.test(navigator.userAgent) && !TTS.hinted) { TTS.hinted = true; toast('🔇 Nem hallod? Kapcsold ki a telefonon a néma módot.', 4500); }
    }
  };
  if (TTS.ok) try { speechSynthesis.getVoices(); } catch (e) { }

  // ---------------- fejléc, menü ----------------
  function shell() {
    document.title = C.name;
    document.body.innerHTML =
      '<header class="top"><div class="topin"><a class="brand" href="#home"><span class="bi">' + C.icon + '</span><span>' + C.brandHTML + '</span></a>' +
      '<nav class="nav" aria-label="Fő menü"><a href="#home" data-n="home">🗺️ Pályák</a><a href="#jatekok" data-n="games">🎮 Játékok</a><a href="#fogalmak" data-n="gloss">📖 ' + esc(C.glossName || 'Fogalomtár') + '</a><a href="#vizsgak" data-n="exams">🎓 Vizsgák</a>' + (C.extraNav || []).map(x => '<a href="#' + x.hash + '" data-n="' + x.hash + '">' + x.label + '</a>').join('') + '<a href="#info" data-n="info">ℹ️ Infó</a></nav>' +
      '<div class="stats"><span class="pill" id="sStreak" title="Napi széria">🔥 0</span><span class="pill xp" id="sXP" title="Pontok">⭐ 0</span><span class="pill" id="sPct" title="Teljes haladás">0%</span><a class="pill me" href="#profil">🌱 <span>Haladásom</span></a></div></div></header>' +
      '<main id="app"></main>';
  }
  function updateTop() { const a = $('#sStreak'), b = $('#sXP'), c = $('#sPct'); if (!a) return; a.textContent = '🔥 ' + streakNow(); b.textContent = '⭐ ' + S.xp; c.textContent = overallPct() + '%'; const r = rankOf(S.xp); $('.pill.me').firstChild.textContent = r.ic + ' '; }
  function setNav(n) { $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.n === n)); }
  const grad = t => 'linear-gradient(135deg,' + t.c1 + ',' + t.c2 + ')';

  // ---------------- kezdőlap ----------------
  function nextLesson() {
    for (const lv of LEVELS) for (const t of TRACKS.filter(x => x.lvl === lv.id)) for (const l of t.lessons) if (!lessonDone(l.id)) return l;
    return null;
  }
  function viewHome() {
    setNav('home');
    const r = rankOf(S.xp), nx = nextLesson(), d = S.day[today()] || 0, goal = C.goal || 50;
    const lv = LVL[S.lvl] ? S.lvl : LEVELS[0].id;
    const rp = r.next ? Math.round(100 * (S.xp - r.min) / (r.next[0] - r.min)) : 100;
    let h = '<section class="hero"><div><h1>' + (S.name ? 'Szia, ' + esc(S.name) + '! 👋' : 'Szia! 👋') + '</h1>' +
      '<div class="rankline"><b>' + r.ic + ' ' + esc(r.name) + '</b>' + (r.next ? ' · még ' + (r.next[0] - S.xp) + ' XP a következő rangig: ' + r.next[2] + ' ' + esc(r.next[1]) : ' · a legmagasabb rang') + '</div>' +
      '<div class="bar"><i style="width:' + rp + '%"></i></div></div>' +
      '<div class="cont">' + (nx ? '<a class="btn pri big" href="#lecke-' + nx.id + '">▶ Folytatás: ' + esc(nx.t) + '</a>' : '<a class="btn pri big" href="#vizsgak">🎓 Próbavizsgák</a>') + '<small>Ma: ' + d + ' / ' + goal + ' XP</small></div></section>';
    h += '<div class="lvls" role="tablist">' + LEVELS.map(l => '<button class="lvl' + (l.id === lv ? ' on' : '') + '" data-l="' + l.id + '" style="--lc:' + l.col + '" role="tab" aria-selected="' + (l.id === lv) + '"><span class="li">' + l.ic + '</span><span><b>' + esc(l.name) + '</b><small>' + esc(l.sub) + '</small></span><span class="lp">' + levelPct(l.id) + '%</span></button>').join('') + '</div>';
    h += '<div class="tracks">' + TRACKS.filter(t => t.lvl === lv).map(t => { const p = trackPct(t); return '<a class="tcard" href="#palya-' + t.id + '" style="background:' + grad(t) + '"><span class="ti">' + t.ic + '</span><span><h3>' + esc(t.t) + '</h3><p>' + esc(t.sub) + '</p><small>' + t.lessons.length + ' lecke · ★ ' + trackStars(t) + '/' + t.lessons.length * 3 + '</small></span><span class="ring" style="--p:' + p + '"><span>' + p + '%</span></span></a>'; }).join('') +
      EXAMS.filter(e => e.lvl === lv).map(e => { const p = Math.round((S.ex[e.id] || {}).best || 0); return '<a class="tcard exam" href="#vizsga-' + e.id + '"><span class="ti">' + e.ic + '</span><span><h3>' + esc(e.t) + '</h3><p>' + esc(e.sub) + '</p><small>' + esc(e.parts.map(x => x.short || x.t).join(' · ')) + '</small></span><span class="ring" style="--p:' + p + '"><span>' + p + '%</span></span></a>'; }).join('') + '</div>';
    app().innerHTML = h;
    $$('.lvl').forEach(b => b.onclick = () => { S.lvl = b.dataset.l; save(); viewHome(); });
  }

  // ---------------- pálya ----------------
  function viewTrack(t) {
    setNav('home');
    let h = '<div class="lhead" style="background:' + grad(t) + '"><a class="back" href="#home">← Pályák</a><div class="lhi">' + t.ic + '</div><div><h1>' + esc(t.t) + '</h1><p>' + esc(t.sub) + ' · ' + esc(LVL[t.lvl].name) + '</p></div></div>';
    if (t.intro) h += '<div class="card" style="margin-bottom:14px">' + inl(t.intro) + '</div>';
    h += '<div class="lessons">' + t.lessons.map((l, i) => {
      const st = S.les[l.id], lock = i > 0 && !lessonDone(t.lessons[i - 1].id) && !st;
      return '<a class="lrow' + (st && st.st ? ' done' : '') + (lock ? ' lock' : '') + '" href="#lecke-' + l.id + '"><span class="n">' + (lock ? '🔒' : l.ic) + '</span><span><b>' + (i + 1) + '. ' + esc(l.t) + '</b><small>' + esc(l.sub || '') + '</small></span><span class="st">' + (st ? '★'.repeat(st.st) + '☆'.repeat(3 - st.st) : '☆☆☆') + '</span></a>';
    }).join('') +
      '<a class="lrow" href="#temazaro-' + t.id + '"><span class="n">🏁</span><span><b>Témazáró</b><small>Vegyes feladatok a pálya összes leckéjéből' + (S.tt[t.id] != null ? ' · legjobb: ' + S.tt[t.id] + '%' : '') + '</small></span><span class="st">' + (S.tt[t.id] >= 80 ? '✅' : '') + '</span></a></div>' + (t.extraHTML || '');
    app().innerHTML = h;
  }

  // ---------------- lecke (tananyag) ----------------
  function renderText(s) {
    const L = String(s || '').split('\n'); let h = '', ul = false, quote = null, para = [];
    const flushP = () => { if (para.length) { h += '<p>' + inl(para.join(' ')) + '</p>'; para = []; } };
    const flushU = () => { if (ul) { h += '</ul>'; ul = false; } };
    const flushQ = () => { if (quote) { h += '<div class="idezet">' + quote.map(inl).join('\n') + '</div>'; quote = null; } };
    L.forEach(raw => {
      const x = raw.trim();
      if (!x) { flushP(); flushU(); flushQ(); return; }
      if (x.startsWith('## ')) { flushP(); flushU(); flushQ(); h += '<h3>' + inl(x.slice(3)) + '</h3>'; }
      else if (x.startsWith('- ')) { flushP(); flushQ(); if (!ul) { h += '<ul>'; ul = true; } h += '<li>' + inl(x.slice(2)) + '</li>'; }
      else if (x.startsWith('> ')) { flushP(); flushU(); flushQ(); h += '<div class="kiemel">💡 ' + inl(x.slice(2)) + '</div>'; }
      else if (x.startsWith('| ') || x === '|') { flushP(); flushU(); (quote = quote || []).push(x.slice(2)); }
      else { flushU(); flushQ(); para.push(x); }
    });
    flushP(); flushU(); flushQ(); return h;
  }
  const plain = s => String(s || '').replace(/^##\s*/gm, '').replace(/^[->|]\s?/gm, '').replace(/\*\*|__/g, '');
  function viewLesson(l) {
    setNav('home');
    const t = TR[l.track], i = l.idx, prev = t.lessons[i - 1];
    if (prev && !lessonDone(prev.id) && !lessonDone(l.id)) { toast('🔒 Előbb fejezd be: ' + esc(prev.t)); location.hash = '#palya-' + t.id; return; }
    let h = '<div class="lhead" style="background:' + grad(t) + '"><a class="back" href="#palya-' + t.id + '">← ' + esc(t.t) + '</a><div class="lhi">' + l.ic + '</div><div><h1>' + esc(l.t) + '</h1><p>' + esc(l.sub || '') + '</p></div></div>';
    h += '<div class="lesson"><article class="card txt"><div style="display:flex;justify-content:flex-end;margin-bottom:6px"><button class="spk" id="readit">🔊 Felolvasás</button></div>' + renderText(l.text) + '</article><aside class="side">';
    if (l.D.length) h += '<div class="card" style="margin-bottom:14px"><h3>' + esc(C.datesName || '📅 Évszámok') + '</h3><div class="dl">' + l.D.map(d => '<div><b>' + esc(d.y) + '</b><span>' + inl(d.ev) + '</span></div>').join('') + '</div></div>';
    if (l.extra) h += '<div class="card" style="margin-bottom:14px">' + renderText(l.extra) + '</div>';
    h += '<div class="card"><h3>🧠 Mit kell tudnod?</h3><ul style="margin:0;padding-left:20px">' + l.T.map(x => '<li><b>' + esc(x.term) + '</b></li>').join('') + '</ul></div></aside></div>';
    if (l.T.length) h += '<h2 class="sec">Fogalmak <small class="mut" style="font-size:15px">– koppints a kártyára a magyarázatért</small></h2><div class="terms">' + l.T.map(x => '<button class="fc"><span class="fi"><span class="ff">' + esc(x.term) + '<small>Mit jelent?</small></span><span class="fb">' + inl(x.def) + '</span></span></button>').join('') + '</div>';
    const st = S.les[l.id];
    h += '<div class="startbar"><a class="btn pri big" href="#gyak-' + l.id + '">' + (st ? '🔁 Újra gyakorlom' : '▶ Gyakorlás indítása') + '</a>' + (st ? '<span class="mut">Legjobb: ' + st.best + '% · ' + '★'.repeat(st.st) + '</span>' : '<span class="mut">Kb. 10 feladat · 3–5 perc</span>') + '</div>';
    app().innerHTML = h; window.scrollTo(0, 0);
    $$('.fc').forEach(c => c.onclick = () => c.classList.toggle('flip'));
    const rb = $('#readit');
    rb.onclick = () => { if (rb.classList.contains('playing')) { TTS.stop(); rb.classList.remove('playing'); rb.textContent = '🔊 Felolvasás'; return; } rb.classList.add('playing'); rb.textContent = '⏹ Leállítás'; TTS.say(l.t + '. ' + plain(l.text), () => { rb.classList.remove('playing'); rb.textContent = '🔊 Felolvasás'; }); };
  }

  // ---------------- feladat-generálás ----------------
  const lvlOK = (x, maxLv) => LORD[x.lvl] <= LORD[maxLv];
  function termItem(x, pool, kind) {
    const others = shuf(pool.filter(y => y.term !== x.term && y.def !== x.def));
    if (others.length < 3) return null;
    if (kind === 'def') return { t: 'mc', k: 'Melyik fogalomra illik?', q: x.def, o: [x.term].concat(others.slice(0, 3).map(y => y.term)), ex: '' };
    return { t: 'mc', k: 'Mit jelent?', q: x.term, o: [x.def].concat(others.slice(0, 3).map(y => y.def)), ex: '' };
  }
  function dateItem(d, pool) {
    const others = shuf(uniq(pool.filter(y => y.y !== d.y).map(y => y.y)));
    if (Math.random() < .5 || others.length < 3) {
      const evs = shuf(pool.filter(y => y.y !== d.y && y.ev !== d.ev));
      if (evs.length >= 3) return { t: 'mc', k: (C.dateQ2 || 'Mi történt ekkor?') + '', q: d.y, o: [d.ev].concat(evs.slice(0, 3).map(y => y.ev)), ex: '' };
    }
    if (others.length < 3) return null;
    const near = others.sort((a, b) => Math.abs(dateKey(a) - d.k) - Math.abs(dateKey(b) - d.k)).slice(0, 6);
    return { t: 'mc', k: C.dateQ || 'Melyik évben?', q: d.ev, o: [d.y].concat(shuf(near).slice(0, 3)), ex: '' };
  }
  function orderItem(ds) {
    const pick = []; const used = new Set();
    shuf(ds).forEach(d => { if (pick.length < 4 && !used.has(d.k) && !pick.some(p => p.ev === d.ev)) { pick.push(d); used.add(d.k); } });
    if (pick.length < 3) return null;
    return { t: 'order', k: C.orderQ || 'Tedd időrendbe! (a legkorábbival kezdd)', items: pick, ex: pick.slice().sort((a, b) => a.k - b.k).map(d => d.y + ' – ' + d.ev).join(' → ') };
  }
  function typeItem(x) { if (x.term.length > 26) return null; return { t: 'type', k: 'Írd be a fogalmat!', q: x.def, a: x.term }; }
  const quizItem = q => ({ t: 'mc', k: 'Válaszd ki a helyeset!', q: q.q, o: q.o.slice(), ex: q.ex });
  const tfItem = f => ({ t: 'tf', k: 'Igaz vagy hamis?', q: f.s, v: f.v, ex: f.ex });

  function lessonItems(l) {
    const t = TR[l.track], lvTerms = TERMS.filter(x => x.lvl === l.lvl), lvDates = DATES.filter(x => x.lvl === l.lvl);
    const its = [];
    l.Q.forEach(q => its.push(quizItem(q)));
    shuf(l.F).slice(0, 3).forEach(f => its.push(tfItem(f)));
    shuf(l.T).slice(0, 4).forEach((x, i) => { const it = i === 3 ? typeItem(x) : termItem(x, lvTerms, i % 2 ? 'def' : 'term'); if (it) its.push(it); });
    shuf(l.D).slice(0, 2).forEach(d => { const it = dateItem(d, lvDates.length > 6 ? lvDates : DATES); if (it) its.push(it); });
    if (l.D.length >= 3) { const o = orderItem(l.D.concat(t.lessons.flatMap(x => x.D)).slice(0, 8)); if (o) its.push(o); }
    return shuf(its).slice(0, 12);
  }
  function mixedItems(lessons, n) {
    const all = [];
    lessons.forEach(l => {
      const lvTerms = TERMS.filter(x => x.lvl === l.lvl), lvDates = DATES.filter(x => x.lvl === l.lvl);
      l.Q.forEach(q => all.push(quizItem(q)));
      l.F.forEach(f => all.push(tfItem(f)));
      l.T.forEach((x, i) => { const it = termItem(x, lvTerms, i % 2 ? 'def' : 'term'); if (it) all.push(it); });
      l.D.forEach(d => { const it = dateItem(d, lvDates.length > 6 ? lvDates : DATES); if (it) all.push(it); });
    });
    const its = shuf(all).slice(0, n);
    const ds = lessons.flatMap(l => l.D);
    if (ds.length >= 4) { const o = orderItem(ds); if (o) its.splice(Math.floor(its.length / 2), 0, o); }
    const tt = shuf(lessons.flatMap(l => l.T)).map(typeItem).filter(Boolean)[0];
    if (tt) its.push(tt);
    return its;
  }

  // ---------------- gyakorlás-futtató ----------------
  let RUN = null;
  function startRun(cfg) { RUN = Object.assign({ i: 0, ok1: 0, n: cfg.items.length, xp: 0, seen: new Set(), wrong: [] }, cfg); renderRun(); }
  function normA(s) { return String(s).toLowerCase().replace(/[.,!?;:„”"'()–-]/g, ' ').replace(/\s+/g, ' ').trim(); }
  const noAcc = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function lev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
  const RENDER = {
    mc(it, box, done) {
      const order = shuf(it.o.map((o, i) => ({ o, i })));
      box.innerHTML = '<div class="qk">' + esc(it.k) + '</div><div class="qq">' + inl(it.q) + '</div><div class="opts">' + order.map((x, j) => '<button class="opt" data-i="' + x.i + '"><span class="k">' + 'ABCD'[j] + '</span><span>' + inl(x.o) + '</span></button>').join('') + '</div>';
      $$('.opt', box).forEach(b => b.onclick = () => {
        if (box.dataset.done) return; box.dataset.done = 1;
        const ok = b.dataset.i === '0'; b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) $('.opt[data-i="0"]', box).classList.add('right');
        done(ok, ok ? '' : 'Helyes válasz: ' + it.o[0]);
      });
    },
    tf(it, box, done) {
      box.innerHTML = '<div class="qk">' + esc(it.k) + '</div><div class="qq">' + inl(it.q) + '</div><div class="tfrow"><button class="opt" data-v="1">✅ Igaz</button><button class="opt" data-v="0">❌ Hamis</button></div>';
      $$('.opt', box).forEach(b => b.onclick = () => {
        if (box.dataset.done) return; box.dataset.done = 1;
        const ok = (b.dataset.v === '1') === it.v; b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) $('.opt[data-v="' + (it.v ? 1 : 0) + '"]', box).classList.add('right');
        done(ok, ok ? '' : 'Az állítás ' + (it.v ? 'IGAZ' : 'HAMIS') + '.');
      });
    },
    order(it, box, done) {
      const picked = [];
      const draw = () => {
        box.innerHTML = '<div class="qk">' + esc(it.k) + '</div><div class="ordpicked">' + picked.map((d, i) => '<button class="opt sel" data-p="' + i + '"><span class="k">' + (i + 1) + '.</span><span>' + inl(d.ev) + '</span></button>').join('') + '</div>' +
          '<div class="ordl">' + it.items.filter(d => !picked.includes(d)).map(d => '<button class="opt" data-e="' + it.items.indexOf(d) + '"><span class="k">?</span><span>' + inl(d.ev) + '</span></button>').join('') + '</div>' + (picked.length ? '<p class="mut" style="margin:8px 0 0;font-size:14px">Ha tévedtél, koppints egy már kiválasztottra, és visszakerül.</p>' : '');
        $$('[data-p]', box).forEach(b => b.onclick = () => { picked.splice(+b.dataset.p); draw(); });
        $$('[data-e]', box).forEach(b => b.onclick = () => {
          picked.push(it.items[+b.dataset.e]);
          if (picked.length === it.items.length) {
            const ok = picked.every((d, i) => i === 0 || picked[i - 1].k <= d.k);
            draw(); $$('.opt', box).forEach(x => x.classList.add(ok ? 'right' : 'wrong')); $$('[data-p]', box).forEach(x => x.onclick = null);
            done(ok, ok ? it.ex : 'Helyes sorrend: ' + it.ex);
          } else draw();
        });
      };
      draw();
    },
    type(it, box, done) {
      box.innerHTML = '<div class="qk">' + esc(it.k) + '</div><div class="qq">' + inl(it.q) + '</div><form id="tf"><input class="inp" id="ta" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Válasz"><div style="margin-top:10px"><button class="btn pri">Ellenőrzés</button></div></form>';
      const inp = $('#ta', box); setTimeout(() => inp.focus(), 60);
      $('#tf', box).onsubmit = e => {
        e.preventDefault(); if (box.dataset.done || !inp.value.trim()) return; box.dataset.done = 1;
        const a = normA(inp.value), b = normA(it.a); let ok = a === b, note = '';
        if (!ok && noAcc(a) === noAcc(b)) { ok = true; note = 'Elfogadom, de figyelj az ékezetekre: ' + it.a; }
        else if (!ok && b.length > 5 && lev(a, b) <= 1) { ok = true; note = 'Elfogadom, egy kis elírással. Helyesen: ' + it.a; }
        inp.disabled = true; inp.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)';
        done(ok, ok ? note : 'Helyes válasz: ' + it.a);
      };
    }
  };
  function renderRun() {
    const R = RUN; if (!R) return;
    if (R.i >= R.items.length) return finishRun();
    const it = R.items[R.i], pct = Math.round(100 * Math.min(R.i, R.n) / R.n);
    app().innerHTML = '<div class="run"><div class="runbar"><a class="x" href="' + R.back + '" aria-label="Kilépés">✕</a><div class="prog"><i style="width:' + pct + '%"></i></div><span class="runxp">⭐ ' + R.xp + '</span></div>' +
      (R.title ? '<div class="mut" style="font-weight:800;margin-bottom:8px">' + esc(R.title) + ' · ' + Math.min(R.i + 1, R.n) + '/' + R.n + (R.i >= R.n ? ' · javítás' : '') + '</div>' : '') +
      '<div class="card exc" id="exc"></div><div class="fb" id="fb" role="status"></div><div class="runfoot"><button class="btn ghost" id="skip">Nem tudom</button><button class="btn pri big hidden" id="nxt">Tovább ➜</button></div></div>';
    const box = $('#exc'), fb = $('#fb'), nxt = $('#nxt'), skip = $('#skip');
    if (R.peek) { const pb = document.createElement('button'); pb.className = 'btn sm'; pb.textContent = '↩ Szöveg'; pb.onclick = () => showPeek(R.peek); $('.runbar').insertBefore(pb, $('.runxp')); }
    let answered = false;
    const done = (ok, msg) => {
      if (answered) return; answered = true;
      const first = !R.seen.has(it); R.seen.add(it);
      if (ok) { if (first && R.i < R.n) { R.ok1++; R.xp += 10; } else R.xp += 2; }
      else if (R.i < R.n || !R.noRetry) { R.wrong.push({ it, msg }); if (!R.noRetry && first) R.items.push(it); }
      fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = (ok ? rnd(['✅ Szuper!', '✅ Pontosan!', '✅ Így van!', '✅ Nagyszerű!']) : '❌ Nem egészen.') + (msg ? '<span class="ex">' + inl(msg) + '</span>' : '') + (it.ex && it.t !== 'order' ? '<span class="ex">ℹ️ ' + inl(it.ex) + '</span>' : '');
      skip.classList.add('hidden'); nxt.classList.remove('hidden'); nxt.focus();
    };
    nxt.onclick = () => { R.i++; renderRun(); };
    skip.onclick = () => {
      if (answered) return;
      const msg = it.t === 'mc' ? 'Helyes válasz: ' + it.o[0] : it.t === 'tf' ? 'Az állítás ' + (it.v ? 'IGAZ' : 'HAMIS') + '.' : it.t === 'type' ? 'Helyes válasz: ' + it.a : 'Helyes sorrend: ' + it.ex;
      $$('button', box).forEach(b => b.disabled = true); box.dataset.done = 1; done(false, msg);
    };
    RENDER[it.t](it, box, done);
    window.scrollTo(0, 0);
  }
  function finishRun() {
    const R = RUN; RUN = null;
    const pct = Math.round(100 * R.ok1 / Math.max(1, R.n));
    const st = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    const extra = R.onFinish ? R.onFinish({ pct, st, xp: R.xp, wrong: R.wrong }) : null;
    if (extra && extra.stop) return;
    addXP(R.xp + st * 5);
    let h = '<div class="card res"><div class="big">' + (st >= 3 ? '🏆' : st === 2 ? '🎉' : st === 1 ? '👍' : '💪') + '</div><h2>' + pct + '%</h2>';
    if (!R.noStars) h += '<div class="stars">' + '★'.repeat(st) + '☆'.repeat(3 - st) + '</div>';
    h += '<p class="mut">' + R.ok1 + ' / ' + R.n + ' elsőre jó · +' + (R.xp + st * 5) + ' XP</p>' + (st === 0 && !R.noStars ? '<p><b>A teljesítéshez legalább 50% kell.</b> Nézd át még egyszer a tananyagot, és próbáld újra!</p>' : '');
    const wr = R.wrong.filter((w, i, a) => a.findIndex(z => z.it === w.it) === i);
    if (wr.length) h += '<div class="wronglist"><b>Ezeket érdemes átnézni:</b>' + wr.slice(0, 8).map(w => '<div>' + inl(w.it.q || w.it.k) + (w.msg ? '<br><small>' + inl(w.msg) + '</small>' : '') + '</div>').join('') + '</div>';
    h += '<div class="acts">' + (extra && extra.next ? '<a class="btn pri big" href="' + extra.next.href + '">' + esc(extra.next.label) + '</a>' : '') + '<a class="btn" href="' + R.retryHref + '">🔁 Újra</a><a class="btn ghost" href="' + R.back + '">Vissza</a></div></div>';
    app().innerHTML = h; window.scrollTo(0, 0);
  }
  function practiceLesson(l) {
    const t = TR[l.track], prev = t.lessons[l.idx - 1];
    if (prev && !lessonDone(prev.id) && !lessonDone(l.id)) { toast('🔒 Előbb fejezd be: ' + esc(prev.t)); location.hash = '#palya-' + t.id; return; }
    startRun({
      title: l.t, items: lessonItems(l), back: '#lecke-' + l.id, retryHref: '#gyak-' + l.id + '-' + Date.now(),
      onFinish: r => {
        const o = S.les[l.id] || { best: 0, st: 0, n: 0 }; o.n++; o.best = Math.max(o.best, r.pct); o.st = Math.max(o.st, r.st); S.les[l.id] = o; save();
        const nx = t.lessons[l.idx + 1];
        return { next: r.st ? (nx ? { href: '#lecke-' + nx.id, label: '▶ Következő: ' + nx.t } : { href: '#temazaro-' + t.id, label: '🏁 Témazáró' }) : null };
      }
    });
  }
  function trackTest(t) {
    startRun({
      title: 'Témazáró: ' + t.t, items: mixedItems(t.lessons, 15), back: '#palya-' + t.id, retryHref: '#temazaro-' + t.id + '-' + Date.now(), noRetry: true,
      onFinish: r => { S.tt[t.id] = Math.max(S.tt[t.id] || 0, r.pct); save(); const i = TRACKS.indexOf(t), nx = TRACKS.slice(i + 1).find(x => x.lvl === t.lvl); return { next: nx ? { href: '#palya-' + nx.id, label: '▶ Következő pálya: ' + nx.t } : { href: '#vizsgak', label: '🎓 Próbavizsga' } }; }
    });
  }

  // ---------------- játékok ----------------
  let GLV = 'all';
  const glvOK = x => GLV === 'all' || x.lvl === GLV;
  function filtHTML() { return '<div class="filt">' + [['all', 'Mind']].concat(LEVELS.map(l => [l.id, l.ic + ' ' + l.name])).map(([id, n]) => '<button data-f="' + id + '" class="' + (GLV === id ? 'on' : '') + '">' + esc(n) + '</button>').join('') + '</div>'; }
  function bindFilt(fn) { $$('.filt button').forEach(b => b.onclick = () => { GLV = b.dataset.f; fn(); }); }
  const GAMES = [
    ['kartya', '🃏', 'Fogalomkártyák', 'Lapozd át a fogalmakat, és ellenőrizd magad: tudtad vagy sem?', '#4c6ef5', '#748ffc'],
    ['memoria', '🧠', 'Memória', 'Találd meg a párokat: fogalom és magyarázat' + (DATES.length ? ', vagy évszám és esemény.' : '.'), '#7048e8', '#9775fa'],
    ['villam', '⚡', 'Villámkör', '60 másodperc, minél több jó válasz.', '#f08c00', '#ffa94d'],
    ['idorend', '🧭', C.orderGameName || 'Időrend', C.orderGameDesc || 'Tedd sorba az eseményeket: mi történt előbb?', '#0c8599', '#3bc9db'],
    ['akasztofa', '🪢', 'Akasztófa', 'Találd ki a fogalmat betűnként, mielőtt elfogynak az életeid.', '#2f9e44', '#69db7c'],
    ['igazhamis', '⚖️', 'Igaz vagy hamis?', '10 állítás egymás után: döntsd el gyorsan!', '#c2255c', '#f06595'],
  ].filter(g => g[0] !== 'idorend' || DATES.length >= 8);
  function viewGames() {
    setNav('games');
    app().innerHTML = '<h1 style="margin-bottom:6px">🎮 Játékok</h1><p class="mut" style="margin-top:0">Gyakorolj játékosan! Minden játék pontot (XP) ér.</p><div class="games">' +
      GAMES.map(g => '<a class="game" href="#jatek-' + g[0] + '" style="background:linear-gradient(135deg,' + g[4] + ',' + g[5] + ')"><span class="gi">' + g[1] + '</span><b>' + esc(g[2]) + '</b><span>' + esc(g[3]) + '</span></a>').join('') + '</div>';
  }
  function gameHead(t) { return '<a class="btn sm ghost" href="#jatekok">← Játékok</a><h1 style="margin:12px 0 4px">' + t + '</h1>' + filtHTML(); }
  function viewCards() {
    setNav('games');
    const pool = shuf(TERMS.filter(glvOK)); let i = 0, know = 0, seen = 0;
    const draw = () => {
      if (!pool.length) { app().innerHTML = gameHead('🃏 Fogalomkártyák') + '<p>Nincs fogalom ezen a szinten.</p>'; bindFilt(viewCards); return; }
      if (i >= pool.length) { addXP(know * 2); app().innerHTML = gameHead('🃏 Fogalomkártyák') + '<div class="card res"><div class="big">🃏</div><h2>' + know + ' / ' + seen + '</h2><p class="mut">ennyit tudtál · +' + know * 2 + ' XP</p><div class="acts"><a class="btn pri" href="#jatek-kartya-' + Date.now() + '">🔁 Új pakli</a></div></div>'; bindFilt(viewCards); return; }
      const x = pool[i];
      app().innerHTML = gameHead('🃏 Fogalomkártyák') + '<p class="mut">' + (i + 1) + ' / ' + pool.length + '</p><div style="max-width:520px;margin:0 auto"><button class="fc" id="card" style="width:100%;min-height:240px"><span class="fi" style="min-height:240px"><span class="ff" style="font-size:24px">' + esc(x.term) + '<small>Koppints a megfordításhoz</small></span><span class="fb" style="font-size:17px">' + inl(x.def) + '<small>' + esc(LES[x.les].t) + '</small></span></span></button>' +
        '<div style="display:flex;gap:10px;justify-content:center;margin-top:16px"><button class="btn" id="no">😕 Még nem tudom</button><button class="btn pri" id="yes">✅ Tudtam</button></div></div>';
      bindFilt(viewCards);
      $('#card').onclick = () => $('#card').classList.toggle('flip');
      $('#yes').onclick = () => { know++; seen++; i++; draw(); };
      $('#no').onclick = () => { seen++; pool.push(x); pool.splice(i, 1); if (seen > pool.length * 2) i = pool.length; draw(); };
    };
    draw();
  }
  function viewMemory(mode) {
    setNav('games');
    mode = mode || (viewMemory.m || 'f'); viewMemory.m = mode;
    let pairs;
    if (mode === 'd') { const seenK = new Set(); pairs = shuf(DATES.filter(glvOK)).filter(d => { if (seenK.has(d.y)) return false; seenK.add(d.y); return true; }).slice(0, 6).map(d => [d.y, d.ev]); }
    else pairs = shuf(TERMS.filter(glvOK)).slice(0, 6).map(x => [x.term, x.def.length > 90 ? x.def.slice(0, 87).replace(/\s+\S*$/, '') + '…' : x.def]);
    const head = gameHead('🧠 Memória') + (DATES.length ? '<div class="filt"><button data-m="f" class="' + (mode === 'f' ? 'on' : '') + '">Fogalmak</button><button data-m="d" class="' + (mode === 'd' ? 'on' : '') + '">' + esc(C.memDatesName || 'Évszámok') + '</button></div>' : '');
    if (pairs.length < 4) { app().innerHTML = head + '<p>Ehhez a szinthez nincs elég adat.</p>'; bindFilt(() => viewMemory()); return; }
    const cards = shuf(pairs.flatMap((p, i) => [{ i, s: p[0], t: 1 }, { i, s: p[1], t: 0 }]));
    let open = [], found = 0, moves = 0, lock = false;
    app().innerHTML = head + '<p class="mut">Lépések: <b id="mv">0</b> · Párok: <b id="fd">0</b>/' + pairs.length + '</p><div class="memg">' + cards.map((c, k) => '<button class="mc" data-k="' + k + '" aria-label="Kártya">?</button>').join('') + '</div>';
    bindFilt(() => viewMemory());
    $$('[data-m]').forEach(b => b.onclick = () => viewMemory(b.dataset.m));
    $$('.mc').forEach(b => b.onclick = () => {
      const c = cards[+b.dataset.k]; if (lock || b.classList.contains('open') || b.classList.contains('done')) return;
      b.classList.add('open'); if (c.t) b.classList.add('t'); b.textContent = c.s; open.push(b);
      if (open.length === 2) {
        moves++; $('#mv').textContent = moves; const [a, d] = open, ca = cards[+a.dataset.k], cd = cards[+d.dataset.k];
        if (ca.i === cd.i && ca.t !== cd.t) { a.classList.add('done'); d.classList.add('done'); open = []; found++; $('#fd').textContent = found;
          if (found === pairs.length) { S.g.mem = (S.g.mem || 0) + 1; addXP(20); setTimeout(() => toast('🎉 Megvan mind a ' + found + ' pár ' + moves + ' lépésből! +20 XP'), 300); } }
        else { lock = true; setTimeout(() => { [a, d].forEach(x => { x.classList.remove('open', 't'); x.textContent = '?'; }); open = []; lock = false; }, 1100); }
      }
    });
  }
  function poolItems(n) {
    const its = [];
    QUIZ.filter(glvOK).forEach(q => its.push(quizItem(q)));
    TERMS.filter(glvOK).forEach((x, i) => { const it = termItem(x, TERMS.filter(y => y.lvl === x.lvl), i % 2 ? 'def' : 'term'); if (it) its.push(it); });
    DATES.filter(glvOK).forEach(d => { const it = dateItem(d, DATES.filter(y => y.lvl === d.lvl).length > 6 ? DATES.filter(y => y.lvl === d.lvl) : DATES); if (it) its.push(it); });
    return shuf(its).slice(0, n);
  }
  let gameTimer = null;
  function viewBlitz() {
    setNav('games'); clearInterval(gameTimer);
    app().innerHTML = gameHead('⚡ Villámkör') + '<div class="card res"><div class="big">⚡</div><p>60 másodperced van. Minden jó válasz 1 pont, a rossz válasz nem von le.</p><p class="mut">Rekordod: <b>' + (S.g.blitz || 0) + '</b></p><div class="acts"><button class="btn pri big" id="go">Indulás!</button></div></div>';
    bindFilt(viewBlitz);
    $('#go').onclick = () => {
      const its = poolItems(80); let k = 0, score = 0, left = 60;
      const box = document.createElement('div');
      app().innerHTML = '<div class="run"><div class="runbar"><a class="x" href="#jatekok">✕</a><span class="timer" id="tm">⏱ 60</span><span class="runxp" style="margin-left:auto">Pont: <b id="sc">0</b></span></div><div class="card exc" id="exc"></div></div>';
      const ex = $('#exc');
      const nextQ = () => { if (k >= its.length) k = 0; const it = Object.assign({}, its[k++]); if (it.t !== 'mc') return nextQ(); ex.removeAttribute('data-done'); RENDER.mc(it, ex, ok => { if (ok) { score++; $('#sc').textContent = score; } setTimeout(() => { if (left > 0) nextQ(); }, ok ? 250 : 900); }); };
      nextQ();
      gameTimer = setInterval(() => {
        left--; const tm = $('#tm'); if (!tm) { clearInterval(gameTimer); return; } tm.textContent = '⏱ ' + left;
        if (left <= 0) { clearInterval(gameTimer); const rec = score > (S.g.blitz || 0); if (rec) S.g.blitz = score; addXP(score * 2);
          app().innerHTML = '<div class="card res"><div class="big">⚡</div><h2>' + score + ' pont</h2><p class="mut">' + (rec ? '🎉 Új rekord!' : 'Rekordod: ' + S.g.blitz) + ' · +' + score * 2 + ' XP</p><div class="acts"><a class="btn pri" href="#jatek-villam-' + Date.now() + '">🔁 Újra</a><a class="btn ghost" href="#jatekok">Játékok</a></div></div>'; }
      }, 1000);
    };
  }
  function viewOrderGame() {
    setNav('games');
    const ds = DATES.filter(glvOK);
    if (ds.length < 8) { app().innerHTML = gameHead('🧭 ' + esc(C.orderGameName || 'Időrend')) + '<p>Ehhez a szinthez nincs elég adat.</p>'; bindFilt(viewOrderGame); return; }
    const items = []; for (let r = 0; r < 5; r++) { const o = orderItem(ds); if (o) { o.items = o.items.slice(0, 4); items.push(o); } }
    startRun({ title: C.orderGameName || 'Időrend', items, back: '#jatekok', retryHref: '#jatek-idorend-' + Date.now(), noRetry: true, noStars: true,
      onFinish: r => { if (r.pct === 100) S.g.ordPerfect = (S.g.ordPerfect || 0) + 1; save(); return { next: null }; } });
  }
  function viewTF() {
    setNav('games');
    const its = shuf(TFS.filter(glvOK)).slice(0, 10).map(tfItem);
    if (its.length < 5) { app().innerHTML = gameHead('⚖️ Igaz vagy hamis?') + '<p>Ehhez a szinthez nincs elég állítás.</p>'; bindFilt(viewTF); return; }
    startRun({ title: 'Igaz vagy hamis?', items: its, back: '#jatekok', retryHref: '#jatek-igazhamis-' + Date.now(), noRetry: true, noStars: true });
  }
  const ABC = 'aábcdeéfghiíjklmnoóöőpqrstuúüűvwxyz'.split('');
  function viewHangman() {
    setNav('games');
    const cand = TERMS.filter(glvOK).filter(x => { const L = x.term.toLowerCase().replace(/[^a-záéíóöőúüű]/g, ''); return L.length >= 4 && L.length <= 16 && /^[a-záéíóöőúüű\s-]+$/i.test(x.term); });
    if (!cand.length) { app().innerHTML = gameHead('🪢 Akasztófa') + '<p>Nincs megfelelő fogalom.</p>'; bindFilt(viewHangman); return; }
    const x = rnd(cand), word = x.term.toLowerCase(); const got = new Set(); let miss = 0; const MAX = 7;
    const hint = x.def.length > 140 ? x.def.slice(0, 137).replace(/\s+\S*$/, '') + '…' : x.def;
    const draw = () => {
      const shown = word.split('').map(ch => /[a-záéíóöőúüű]/.test(ch) ? (got.has(ch) ? ch : '_') : ch).join(' ');
      const won = !shown.includes('_'), lost = miss >= MAX;
      app().innerHTML = gameHead('🪢 Akasztófa') + '<div class="card hang"><div class="mut" style="max-width:560px"><b>Segítség:</b> ' + inl(hint) + '</div><div class="lives">' + '❤️'.repeat(MAX - miss) + '🤍'.repeat(miss) + '</div><div class="hword">' + esc(lost ? word : shown) + '</div>' +
        (won || lost ? '<div><h2>' + (won ? '🎉 Kitaláltad!' : '😵 Most nem sikerült') + '</h2><p class="mut">' + esc(x.term) + '</p><a class="btn pri" href="#jatek-akasztofa-' + Date.now() + '">Új szó</a></div>' :
          '<div class="keys">' + ABC.map(ch => '<button data-c="' + ch + '" class="' + (got.has(ch) ? (word.includes(ch) ? 'hit' : 'miss') : '') + '"' + (got.has(ch) ? ' disabled' : '') + '>' + ch + '</button>').join('') + '</div>') + '</div>';
      bindFilt(viewHangman);
      if (won || lost) { const H = S.g.hang = S.g.hang || { w: 0, l: 0 }; if (won) { H.w++; addXP(10); } else { H.l++; save(); } return; }
      $$('.keys button').forEach(b => b.onclick = () => { const ch = b.dataset.c; got.add(ch); if (!word.includes(ch)) miss++; draw(); });
    };
    draw();
  }

  // ---------------- fogalomtár ----------------
  let GTAB = 'f', GQ = '';
  function viewGloss() {
    setNav('gloss');
    let h = '<h1 style="margin-bottom:6px">📖 ' + esc(C.glossName || 'Fogalomtár') + '</h1><p class="mut" style="margin-top:0">Az összes fogalom' + (DATES.length ? ' és ' + esc((C.datesName || 'évszám').replace(/^\W+/, '').toLowerCase()) : '') + ' egy helyen, kereshetően.</p>';
    h += '<div class="search"><input class="inp" id="q" placeholder="Keresés…" value="' + esc(GQ) + '" aria-label="Keresés"></div>' + filtHTML() +
      (DATES.length ? '<div class="filt"><button data-t="f" class="' + (GTAB === 'f' ? 'on' : '') + '">Fogalmak (' + TERMS.length + ')</button><button data-t="d" class="' + (GTAB === 'd' ? 'on' : '') + '">' + esc((C.datesName || 'Évszámok').replace(/^\W+/, '')) + ' (' + DATES.length + ')</button></div>' : '') + '<div class="glist" id="gl"></div>';
    app().innerHTML = h;
    const draw = () => {
      const q = noAcc(GQ.toLowerCase());
      const m = s => !q || noAcc(String(s).toLowerCase()).includes(q);
      let list;
      if (GTAB === 'd') list = DATES.filter(glvOK).filter(d => m(d.y) || m(d.ev)).slice().sort((a, b) => a.k - b.k).map(d => '<div class="gi2"><b>' + esc(d.y) + '</b><span class="tag">' + esc(LVL[d.lvl].name) + '</span><p>' + inl(d.ev) + '</p></div>');
      else list = TERMS.filter(glvOK).filter(x => m(x.term) || m(x.def)).slice().sort((a, b) => a.term.localeCompare(b.term, 'hu')).map(x => '<div class="gi2"><b>' + esc(x.term) + '</b><span class="tag">' + esc(LVL[x.lvl].name) + ' · <a href="#lecke-' + x.les + '">' + esc(LES[x.les].t) + '</a></span><p>' + inl(x.def) + '</p></div>');
      $('#gl').innerHTML = list.join('') || '<p class="mut">Nincs találat.</p>';
    };
    draw();
    $('#q').oninput = e => { GQ = e.target.value; draw(); };
    bindFilt(viewGloss);
    $$('[data-t]').forEach(b => b.onclick = () => { GTAB = b.dataset.t; viewGloss(); });
  }

  // ---------------- vizsgák ----------------
  function viewExams() {
    setNav('exams');
    app().innerHTML = '<h1 style="margin-bottom:6px">🎓 Próbavizsgák</h1><p class="mut" style="margin-top:0">' + esc(C.examIntro || 'Minden vizsga egy tesztrészből és egy írásbeli (fogalmazás) részből áll. A tesztet a gép javítja, a fogalmazást te értékeled a javítási szempontok alapján.') + '</p><div class="exams">' +
      EXAMS.map(e => { const r = S.ex[e.id] || {}; const L = LVL[e.lvl]; return '<div class="excard" style="background:linear-gradient(135deg,' + L.col + ',' + (e.c2 || '#343a40') + ')"><span class="ei">' + e.ic + '</span><h3>' + esc(e.t) + '</h3><div style="font-weight:700;opacity:.92">' + esc(e.sub) + '</div><ul>' + e.parts.map(p => '<li>' + esc(p.t) + '</li>').join('') + '</ul><div style="font-weight:800">' + (r.best != null ? 'Legjobb eredményed: ' + r.best + '%' : 'Még nem próbáltad') + '</div><a class="btn" href="#vizsga-' + e.id + '">' + (r.best != null ? '🔁 Újra' : '▶ Kezdés') + '</a></div>'; }).join('') + '</div>' + (C.examExtraHTML || '') +
      (Object.values(S.ex).some(x => (x.essays || []).length) ? '<h2 class="sec">✍️ Korábbi fogalmazásaid</h2><div class="glist">' + EXAMS.flatMap(e => ((S.ex[e.id] || {}).essays || []).map(s => '<details class="gi2"><summary><b>' + esc(s.title) + '</b> <span class="tag">' + esc(e.t) + ' · ' + esc(s.date) + ' · ' + s.words + ' szó · ' + s.score + '/' + s.max + ' pont</span></summary><p style="white-space:pre-wrap">' + esc(s.text) + '</p></details>')).join('') + '</div>' : '');
  }
  let EXR = null;
  function startExam(e) {
    setNav('exams');
    EXR = { e, part: 0, res: [] };
    const tot = e.parts.reduce((a, p) => a + p.pts, 0);
    app().innerHTML = '<a class="btn sm ghost" href="#vizsgak">← Vizsgák</a><div class="card" style="margin-top:12px"><div style="font-size:52px">' + e.ic + '</div><h1>' + esc(e.t) + '</h1><p class="mut">' + esc(e.sub) + '</p>' + (e.desc ? '<p>' + inl(e.desc) + '</p>' : '') +
      '<div class="scroll"><table class="info" style="width:100%;border-collapse:collapse"><tr><th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">Rész</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">Mi a feladat?</th><th style="padding:8px;border-bottom:1px solid var(--line)">Pont</th></tr>' +
      e.parts.map((p, i) => '<tr><td style="padding:8px;border-bottom:1px solid var(--line)"><b>' + (i + 1) + '. ' + esc(p.t) + '</b></td><td style="padding:8px;border-bottom:1px solid var(--line)">' + esc(p.d || '') + '</td><td style="padding:8px;border-bottom:1px solid var(--line);text-align:center">' + p.pts + '</td></tr>').join('') + '<tr><td colspan="2" style="padding:8px"><b>Összesen</b></td><td style="padding:8px;text-align:center"><b>' + tot + '</b></td></tr></table></div>' +
      '<p class="mut">Tipp: a valódi vizsgához hasonlóan dolgozz egyedül, jegyzetek nélkül. Ajánlott idő: kb. ' + (e.time || 60) + ' perc.</p><div class="acts" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri big" id="go">▶ Kezdés</button></div></div>';
    $('#go').onclick = () => runPart();
  }
  function examPool(e, n) {
    const maxL = e.lvl, ls = Object.values(LES).filter(l => lvlOK(l, maxL));
    const main = ls.filter(l => l.lvl === maxL), rest = ls.filter(l => l.lvl !== maxL);
    const a = mixedItems(main, Math.round(n * (rest.length ? .65 : 1))).filter(x => x.t !== 'type');
    const b = rest.length ? mixedItems(rest, n - a.length).filter(x => x.t !== 'type') : [];
    return shuf(a.concat(b)).slice(0, n);
  }
  function runPart() {
    const e = EXR.e, p = e.parts[EXR.part];
    if (!p) return examSummary();
    if (p.kind === 'test' || p.kind === 'read') {
      let items;
      if (p.kind === 'read') items = p.q.map(s => { const c = cells(s); return c.length === 2 && /^[ih]$/i.test(c[1]) ? { t: 'tf', k: 'Igaz vagy hamis a szöveg alapján?', q: c[0], v: /^i/i.test(c[1]), ex: '' } : { t: 'mc', k: 'A szöveg alapján:', q: c[0], o: c.slice(1), ex: '' }; });
      else items = examPool(e, p.n || 20);
      const begin = () => startRun({
        title: e.t + ' · ' + p.t, items, peek: p.kind === 'read' ? p : null, back: '#vizsgak', retryHref: '#vizsga-' + e.id + '-' + Date.now(), noRetry: true, noStars: true,
        onFinish: r => { EXR.res.push({ t: p.t, pts: p.pts, got: Math.round(p.pts * r.pct / 100) }); addXP(r.xp); EXR.part++; partDone(r); return { stop: true }; }
      });
      if (p.kind === 'read') {
        app().innerHTML = '<div class="run"><div class="card"><div class="qk">' + esc(p.t) + '</div><h2 style="margin-bottom:8px">' + esc(p.title || 'Olvasd el figyelmesen a szöveget!') + '</h2><div class="txt">' + renderText(p.text) + '</div>' + (p.srcNote ? '<p class="mut" style="font-size:13px">' + esc(p.srcNote) + '</p>' : '') + '<p class="mut">A kérdéseknél a szöveg nem lesz látható – de bármikor visszaléphetsz megnézni a ↩ gombbal.</p><button class="btn pri big" id="go">Tovább a kérdésekhez ➜</button></div></div>';
        $('#go').onclick = () => { begin(); };
        window.scrollTo(0, 0);
      } else begin();
    } else if (C.parts && C.parts[p.kind]) {
      C.parts[p.kind](app(), p, API, r => { EXR.res.push({ t: p.t, pts: p.pts, got: Math.round(p.pts * r.pct / 100) }); addXP(Math.round(r.pct / 5)); EXR.part++; partDone({ pct: r.pct, wrong: r.wrong || [] }); });
    } else essayPart(p);
  }
  function showPeek(p) {
    const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.45);display:grid;place-items:center;padding:16px';
    d.innerHTML = '<div class="card txt" style="max-width:760px;max-height:85vh;overflow:auto"><button class="btn sm" id="cl" style="float:right">✕ Bezár</button><h3>' + esc(p.title || '') + '</h3>' + renderText(p.text) + '</div>';
    document.body.appendChild(d); d.onclick = ev => { if (ev.target === d || ev.target.id === 'cl') d.remove(); };
  }
  function partDone(r) {
    const e = EXR.e, nx = e.parts[EXR.part], last = EXR.res[EXR.res.length - 1];
    app().innerHTML = '<div class="card res"><div class="big">📝</div><h2>' + esc(last.t) + ': ' + last.got + ' / ' + last.pts + ' pont</h2><p class="mut">' + r.pct + '% helyes</p>' +
      (r.wrong.length ? '<div class="wronglist"><b>Hibás vagy kihagyott válaszok:</b>' + r.wrong.slice(0, 10).map(w => '<div>' + inl(w.it.q || w.it.k) + (w.msg ? '<br><small>' + inl(w.msg) + '</small>' : '') + '</div>').join('') + '</div>' : '') +
      '<div class="acts"><button class="btn pri big" id="go">' + (nx ? 'Tovább: ' + esc(nx.t) + ' ➜' : 'Eredmény ➜') + '</button></div></div>';
    window.scrollTo(0, 0);
    $('#go').onclick = () => runPart();
  }
  const wcount = s => (String(s).trim().match(/[^\s]+/g) || []).length;
  function essayPart(p) {
    const e = EXR.e, dk = C.id + '-draft-' + e.id + '-' + EXR.part;
    let sel = null; const draft = ls.get(dk) || {};
    const draw = () => {
      let h = '<div class="run essay" style="max-width:860px"><div class="card"><div class="qk">' + esc(e.t) + ' · ' + esc(p.t) + ' · ' + p.pts + ' pont</div><h2 style="margin-bottom:6px">' + esc(p.ask || 'Válassz egy feladatot!') + '</h2>' + (p.d ? '<p class="mut">' + inl(p.d) + '</p>' : '');
      h += '<div class="prompts">' + p.prompts.map((q, i) => '<button class="prompt' + (sel === i ? ' sel' : '') + '" data-i="' + i + '">' + inl(q.t) + (q.hint ? '<small>' + inl(q.hint) + '</small>' : '') + '</button>').join('') + '</div>';
      if (sel != null) {
        const q = p.prompts[sel];
        if (q.src) h += '<div class="src">' + inl(q.src) + '</div>';
        if (q.tips) h += '<details style="margin:8px 0"><summary style="cursor:pointer;font-weight:800">💡 Segítség: mit érdemes beleírni?</summary><ul>' + q.tips.map(x => '<li>' + inl(x) + '</li>').join('') + '</ul></details>';
        h += '<textarea id="ta" placeholder="Ide írd a fogalmazásodat…" aria-label="Fogalmazás">' + esc(draft.i === sel ? draft.text || '' : '') + '</textarea><div class="wc"><span id="wc"></span><span class="mut">Elvárt terjedelem: ' + p.words[0] + '–' + p.words[1] + ' szó</span></div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri big" id="fin">Kész, értékelem ➜</button></div>';
      }
      h += '</div></div>';
      app().innerHTML = h;
      $$('.prompt').forEach(b => b.onclick = () => { sel = +b.dataset.i; draw(); $('#ta').focus(); });
      const ta = $('#ta'); if (!ta) return;
      const upd = () => { const n = wcount(ta.value); const ok = n >= p.words[0] && n <= p.words[1]; $('#wc').innerHTML = '<span class="' + (ok ? 'okc' : 'noc') + '">' + n + ' szó</span>'; ls.set(dk, { i: sel, text: ta.value }); };
      ta.oninput = upd; upd();
      $('#fin').onclick = () => { if (wcount(ta.value) < Math.min(30, p.words[0] / 2)) { toast('Írj még egy kicsit – ez túl rövid az értékeléshez.'); return; } grade(p, sel, ta.value, dk); };
    };
    draw();
  }
  function grade(p, sel, text, dk) {
    const e = EXR.e, q = p.prompts[sel], n = wcount(text), crit = p.crit;
    const max = crit.reduce((a, c) => a + c[1], 0);
    let h = '<div class="run essay" style="max-width:860px"><div class="card"><div class="qk">Önértékelés · ' + esc(p.t) + '</div><h2>Értékeld a fogalmazásodat!</h2><p class="mut">Olvasd át újra, amit írtál, és pipáld ki, ami igaz rá. Légy szigorú – a vizsgán is ezeket nézik. Terjedelem: <b>' + n + ' szó</b> (elvárt: ' + p.words[0] + '–' + p.words[1] + ').</p>' +
      '<details open><summary style="cursor:pointer;font-weight:800">A fogalmazásod</summary><p style="white-space:pre-wrap;background:#f8f9fb;padding:12px;border-radius:12px">' + esc(text) + '</p></details>' +
      (q.tips ? '<details><summary style="cursor:pointer;font-weight:800">Mit vártunk el ennél a feladatnál?</summary><ul>' + q.tips.map(x => '<li>' + inl(x) + '</li>').join('') + '</ul></details>' : '') +
      '<div class="crit">' + crit.map((c, i) => '<label><input type="checkbox" data-i="' + i + '"><span>' + inl(c[0]) + '</span><span class="pt">' + c[1] + ' p</span></label>').join('') + '</div>' +
      '<div class="wc"><span>Pontszám: <b id="sc">0</b> / ' + max + '</span></div><button class="btn pri big" id="ok">Pontszám rögzítése ➜</button></div></div>';
    app().innerHTML = h; window.scrollTo(0, 0);
    const calc = () => $$('.crit input').reduce((a, x) => a + (x.checked ? crit[+x.dataset.i][1] : 0), 0);
    $$('.crit input').forEach(x => x.onchange = () => { $('#sc').textContent = calc(); });
    $('#ok').onclick = () => {
      let got = calc(); if (n < p.words[0] * .5) got = Math.min(got, Math.round(max / 3));
      const sc = Math.round(p.pts * got / max);
      EXR.res.push({ t: p.t, pts: p.pts, got: sc });
      const R = S.ex[e.id] = S.ex[e.id] || {}; R.essays = R.essays || [];
      R.essays.unshift({ title: q.t.replace(/\*\*/g, '').slice(0, 120), text, words: n, score: sc, max: p.pts, date: today() }); R.essays = R.essays.slice(0, 6);
      ls.del(dk); addXP(15 + Math.round(got / 2)); EXR.part++; runPart();
    };
  }
  function examSummary() {
    const e = EXR.e, got = EXR.res.reduce((a, r) => a + r.got, 0), tot = EXR.res.reduce((a, r) => a + r.pts, 0), pct = Math.round(100 * got / Math.max(1, tot));
    const R = S.ex[e.id] = S.ex[e.id] || {}; R.best = Math.max(R.best || 0, pct); R.last = pct; R.n = (R.n || 0) + 1; checkBadges(); save(); updateTop();
    const grade = e.grades ? (e.grades.find(g => pct >= g[0]) || [0, ''])[1] : '';
    app().innerHTML = '<div class="card res"><div class="big">' + (pct >= 80 ? '🏆' : pct >= 60 ? '🎉' : pct >= 40 ? '👍' : '💪') + '</div><h2>' + esc(e.t) + ': ' + pct + '%</h2>' + (grade ? '<p style="font-size:20px;font-weight:900">' + esc(grade) + '</p>' : '') +
      '<div class="summ">' + EXR.res.map(r => '<div><small class="mut">' + esc(r.t) + '</small><b>' + r.got + ' / ' + r.pts + '</b></div>').join('') + '<div><small class="mut">Összesen</small><b>' + got + ' / ' + tot + '</b></div></div>' +
      '<p class="mut">' + esc(C.examNote || 'Ez gyakorló vizsga: a fogalmazás pontszáma a saját értékelésed. Ha bizonytalan vagy, mutasd meg a tanárodnak is!') + '</p>' +
      '<div class="acts"><a class="btn pri" href="#vizsgak">🎓 Vizsgák</a><a class="btn ghost" href="#home">Pályák</a></div></div>';
    window.scrollTo(0, 0); EXR = null;
  }

  // ---------------- info, profil ----------------
  function viewInfo() { setNav('info'); app().innerHTML = '<div class="card info">' + C.info + '</div>'; }
  function viewProfile() {
    setNav('');
    const r = rankOf(S.xp), done = Object.values(S.les).filter(x => x.st > 0).length, all = Object.keys(LES).length;
    const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(dstr(d)); }
    const mx = Math.max(C.goal || 50, ...days.map(d => S.day[d] || 0));
    const wd = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];
    let h = '<h1>' + r.ic + ' Haladásom</h1><p class="mut">' + esc(r.name) + ' · ' + S.xp + ' XP · ' + done + ' / ' + all + ' lecke kész · teljes haladás: ' + overallPct() + '%</p>';
    h += '<div class="card"><label style="font-weight:800">Hogyan szólítsalak? <input class="inp" id="nm" maxlength="24" value="' + esc(S.name) + '" placeholder="Keresztneved (nem kötelező)" style="margin-top:6px"></label></div>';
    h += '<h2 class="sec">Az elmúlt 7 nap</h2><div class="card"><div class="week">' + days.map(d => { const v = S.day[d] || 0; return '<div><span>' + v + '</span><i style="height:' + Math.round(90 * v / mx) + '%"></i><span>' + wd[new Date(d + 'T12:00:00').getDay()] + '</span></div>'; }).join('') + '</div><p class="mut" style="margin:0">Napi cél: ' + (C.goal || 50) + ' XP · Jelenlegi széria: 🔥 ' + streakNow() + ' nap</p></div>';
    h += '<h2 class="sec">Szintek</h2><div class="lvls">' + LEVELS.map(l => '<div class="lvl" style="cursor:default"><span class="li">' + l.ic + '</span><span><b>' + esc(l.name) + '</b><small>' + esc(l.sub) + '</small></span><span class="lp">' + levelPct(l.id) + '%</span></div>').join('') + '</div>';
    h += '<h2 class="sec">Jelvények</h2><div class="badges">' + BADGES.map(b => '<div class="badge' + (S.badges[b[0]] ? '' : ' off') + '"><div class="bi">' + b[1] + '</div><b>' + esc(b[2]) + '</b><small>' + esc(b[3]) + '</small></div>').join('') + '</div>';
    h += '<h2 class="sec">Beállítások</h2><div class="card"><button class="btn ghost" id="reset">🗑️ Haladás törlése ennél a tantárgynál</button><div id="rq" class="hidden" style="margin-top:10px"><p><b>Biztosan törlöd?</b> Minden pontod, csillagod és vizsgaeredményed elvész ennél a tantárgynál.</p><button class="btn" id="rno">Mégsem</button> <button class="btn pri" id="ryes" style="background:#e03131">Igen, törlöm</button></div></div>';
    app().innerHTML = h;
    $('#nm').onchange = e => { S.name = e.target.value.trim(); save(); };
    $('#reset').onclick = () => $('#rq').classList.remove('hidden');
    $('#rno').onclick = () => $('#rq').classList.add('hidden');
    $('#ryes').onclick = () => { const nm = S.name; S = fresh(); S.name = nm; save(); updateTop(); toast('Haladás törölve.'); location.hash = '#home'; };
  }

  const API = { esc, inl, toast, addXP: n => addXP(n), save: () => save(), state: () => S, renderText, shuf, TTS, setNav };
  // ---------------- útvonalak ----------------
  function route() {
    clearInterval(gameTimer); TTS.stop(); if (C.onLeave) try { C.onLeave(); } catch (e) { }
    const h = decodeURIComponent(location.hash.slice(1)) || 'home';
    const strip = s => s.replace(/-\d{10,}$/, '');
    let m;
    if (h === 'home') viewHome();
    else if ((m = /^palya-(.+)$/.exec(h)) && TR[m[1]]) viewTrack(TR[m[1]]);
    else if ((m = /^lecke-(.+)$/.exec(h)) && LES[m[1]]) viewLesson(LES[m[1]]);
    else if ((m = /^gyak-(.+)$/.exec(h)) && LES[strip(m[1])]) practiceLesson(LES[strip(m[1])]);
    else if ((m = /^temazaro-(.+)$/.exec(h)) && TR[strip(m[1])]) trackTest(TR[strip(m[1])]);
    else if (h === 'jatekok') viewGames();
    else if (/^jatek-kartya/.test(h)) viewCards();
    else if (/^jatek-memoria/.test(h)) viewMemory();
    else if (/^jatek-villam/.test(h)) viewBlitz();
    else if (/^jatek-idorend/.test(h)) viewOrderGame();
    else if (/^jatek-akasztofa/.test(h)) viewHangman();
    else if (/^jatek-igazhamis/.test(h)) viewTF();
    else if (h === 'fogalmak') viewGloss();
    else if (h === 'vizsgak') viewExams();
    else if ((m = /^vizsga-(.+)$/.exec(h)) && EX[strip(m[1])]) startExam(EX[strip(m[1])]);
    else if (C.routes && Object.keys(C.routes).some(k => h === k || h.startsWith(k + '-'))) { const k = Object.keys(C.routes).find(k => h === k || h.startsWith(k + '-')); setNav(k); C.routes[k](app(), h, API); }
    else if (h === 'info') viewInfo();
    else if (h === 'profil') viewProfile();
    else viewHome();
    updateTop();
    if (!/^(gyak|temazaro|jatek|vizsga)-/.test(h)) window.scrollTo(0, 0);
  }

  shell(); updateTop();
  window.addEventListener('hashchange', route);
  route();
})();
