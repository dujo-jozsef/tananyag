// ===== ALKALMAZÁS: TÁROLÁS, BELÉPÉS, HALADÁS, OLDALAK =====
let ME = null;            // bejelentkezett felhasználó rekordja
const UI = { exIdx: {}, tab: {}, drafts: {}, test: null, exam: null };

// ---------- segédek ----------
function toast(m, ms = 2600) { const t = document.createElement("div"); t.className = "toast"; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), ms); }
function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function lsKeys(prefix) { try { return Object.keys(localStorage).filter(k => k.startsWith(prefix)); } catch (e) { return []; } }
function fmtDate(ts) { if (!ts) return "–"; const d = new Date(ts); return d.toLocaleDateString("hu-HU") + " " + d.toLocaleTimeString("hu-HU", { hour: "2-digit", minute: "2-digit" }); }
function pctColor(p) { return p >= 85 ? "background:#dff4ee;color:#13866f" : p >= 55 ? "background:#fff3d9;color:#8a5a00" : p > 0 ? "background:#fde8e4;color:#a5291c" : "background:#eee;color:#888"; }
function grade(p) { return p >= 85 ? 5 : p >= 70 ? 4 : p >= 55 ? 3 : p >= 40 ? 2 : 1; }
const GRADE_TXT = { 5: "jeles", 4: "jó", 3: "közepes", 2: "elégséges", 1: "elégtelen" };

// ---------- TÁROLÁS (megosztott adatbázis, ha van; különben ezen a gépen) ----------
const Store = {
  mode: "local", db: null, platformUser: null, writeChain: {},
  async init() {
    if (!window.claude || typeof window.claude.use !== "function") return;
    const timeout = new Promise(r => setTimeout(() => r(null), 6000));
    try {
      const db = await Promise.race([window.claude.use("db"), timeout]);
      this.platformUser = await Promise.race([window.claude.use("user"), new Promise(r => setTimeout(() => r(null), 1500))]).catch(() => null);
      if (db) {
        // próbaolvasás
        await Promise.race([db.doc("sqlk_cfg/main").get(), new Promise((_, j) => setTimeout(() => j("t"), 6000))]);
        this.db = db; this.mode = "db";
      }
    } catch (e) { this.db = null; this.mode = "local"; }
  },
  saveUser(rec) {
    rec.last = Date.now();
    lsSet("sqlk:u:" + rec.key, rec);
    if (!this.db) return Promise.resolve();
    const key = rec.key, body = JSON.parse(JSON.stringify(rec));
    const prev = this.writeChain[key] || Promise.resolve();
    const p = prev.then(() => this.db.doc("sqlk_users/" + key).set(body)).catch(e => {
      if (e && e.code === "invalid_argument" && !this._warned) { this._warned = true; toast("A közös tárhelyre nincs írási jogod – az eredményeid ezen a gépen mentődnek. Használd az eredménykódot!", 5000); }
    });
    this.writeChain[key] = p; return p;
  },
  async saveConfig(c) { lsSet("sqlk:cfg", c); if (this.db) { try { await this.db.doc("sqlk_cfg/main").set(c); } catch (e) {} } }
};
const save = () => ME && Store.saveUser(ME);

// ---------- HALADÁS ----------
function exState(id) { return (ME.ex[id] ||= { tries: 0, wrong: 0, hints: 0, best: 0, done: false }); }
function modStats(u, m) {
  const ex = m.ex.map(e => u.ex?.[e.id] || {});
  const done = ex.filter(s => s.done).length;
  const exPct = Math.round(ex.reduce((a, s) => a + (s.best || 0), 0) / m.ex.length);
  const quizPct = u.quiz?.[m.id]?.best || 0;
  const testBest = u.test?.[m.id]?.best ?? null;
  const pct = Math.round(exPct * 0.5 + quizPct * 0.2 + (testBest || 0) * 0.3);
  const testOpen = done >= Math.ceil(m.ex.length * 0.6) || u.unlockAll;
  const passed = (testBest || 0) >= 50;
  return { done, total: m.ex.length, exPct, quizPct, testBest, pct, testOpen, passed };
}
function modUnlocked(u, i) {
  if (i === 0 || u.unlockAll) return true;
  return modStats(u, MODULES[i - 1]).passed;
}
function examUnlocked(u, x) {
  if (u.unlockAll) return true;
  const need = x.lvl === "K" ? MODULES.slice(0, 7) : MODULES;
  return need.every(m => modStats(u, m).passed);
}
function overall(u) {
  const parts = MODULES.map(m => modStats(u, m).pct).concat(EXAMS.map(x => u.exam?.[x.id]?.best || 0));
  return Math.round(parts.reduce((a, b) => a + b, 0) / parts.length);
}
function nextStep(u) {
  for (let i = 0; i < MODULES.length; i++) {
    const m = MODULES[i], s = modStats(u, m);
    if (!modUnlocked(u, i)) break;
    if (s.done < s.total) return { route: m.id, tab: "gyak", text: `${m.n}. modul – ${m.title}`, sub: `Gyakorlás: ${s.done}/${s.total} feladat kész` };
    if (!s.quizPct) return { route: m.id, tab: "kviz", text: `${m.n}. modul – ${m.title}`, sub: "Kvíz kitöltése" };
    if (!s.passed) return { route: m.id, tab: "dolg", text: `${m.n}. modul – ${m.title}`, sub: "Dolgozat megírása (legalább 50% kell a továbblépéshez)" };
    if (i === 6 && !(u.exam?.xk?.best)) return { route: "xk", text: "Középszintű próbaérettségi", sub: "Most már megírhatod!" };
  }
  if (examUnlocked(u, EXAMS[1]) && !(u.exam?.xe?.best)) return { route: "xe", text: "Emelt szintű próbaérettségi", sub: "Az utolsó lépés!" };
  return { route: "eredmenyek", text: "Szép munka!", sub: "Nézd meg az eredményeidet, vagy javíts a gyengébb részeken." };
}

// ---------- ÚTVÁLASZTÁS ----------
function go(route) { if (location.hash.slice(1) === route) render(); else location.hash = route; }
window.addEventListener("hashchange", () => render());
function navHTML(cur) {
  const items = [["palya", "🗺️ Pálya"], ["videok", "🎬 Videók"], ["homokozo", "🧪 Homokozó"], ["puska", "📄 Puska"], ["erettsegi", "🎓 Érettségi"], ["eredmenyek", "📊 Eredményeim"]];
  const p = overall(ME);
  return `<header class="top"><div class="brand" onclick="go('palya')">🐬 SQL<b>pálya</b></div>
  <nav>${items.map(([r, t]) => `<a href="#${r}" class="${cur === r ? "on" : ""}">${t}</a>`).join("")}</nav>
  <div class="who"><div title="Teljes kurzus"><div class="small">${p}% kész</div><div class="pbar"><i style="width:${p}%"></i></div></div>
  </div></header>`;
}
function render() {
  const app = $("#app");
  const r = location.hash.slice(1) || "palya";
  let body = "";
  const mod = MODULES.find(m => m.id === r);
  const ex = EXAMS.find(x => x.id === r);
  if (mod) body = moduleHTML(mod);
  else if (ex) body = examHTML(ex);
  else if (r === "videok") body = videosHTML();
  else if (r === "homokozo") body = sandboxHTML();
  else if (r === "puska") body = cheatHTML();
  else if (r === "erettsegi") body = infoHTML();
  else if (r === "eredmenyek") body = resultsHTML();
  else body = mapHTML();
  app.innerHTML = navHTML(r) + body;
  enhance(app);
  if (mod) bindModule(mod);
  if (ex) bindExam(ex);
  if (r === "homokozo") bindSandbox();
  window.scrollTo(0, 0);
}
// ábrák, videók, futtatható példák bekötése
function enhance(root) {
  $$(".diagram", root).forEach(renderDiagram);
  $$(".video", root).forEach(mountVideo);
  $$("pre.ex", root).forEach(pre => {
    const sql = pre.textContent, dbn = pre.dataset.db || "iskola";
    const box = document.createElement("div"); box.className = "exbox";
    box.innerHTML = `<pre class="sql">${hl(sql)}</pre><div class="bar"><button class="blue">▶ Futtasd</button><button class="ghost">✎ Kipróbálom a homokozóban</button><span class="small muted">adatbázis: ${esc(DATASETS[dbn].title.split(" (")[0])}</span></div><div class="out"></div>`;
    pre.replaceWith(box);
    const [b1, b2] = $$("button", box);
    b1.onclick = () => { $(".out", box).innerHTML = resultHTML(runSQL(dbn, sql)); };
    b2.onclick = () => { UI.sandbox = { db: dbn, sql }; go("homokozo"); };
  });
  $$("pre.sql:not(.done)", root).forEach(p => { if (!p.querySelector("span")) p.innerHTML = hl(p.textContent); p.classList.add("done"); });
}

// ---------- BELÉPÉS / REGISZTRÁCIÓ ----------
function logout() { ME = null; try { sessionStorage.removeItem("sqlk:session"); } catch (e) {} UI.test = UI.exam = null; render(); }

// ---------- PÁLYA ----------
function mapHTML() {
  const nodes = [...MODULES.map((m, i) => ({ id: m.id, icon: m.icon, label: `${m.n}. ${m.title.split(" – ")[0]}`, lvl: m.lvl, st: modStats(ME, m), open: modUnlocked(ME, i) }))];
  nodes.splice(7, 0, { id: "xk", icon: "🏁", label: "Középszintű próbaérettségi", lvl: "K", exam: true, best: ME.exam?.xk?.best || 0, open: examUnlocked(ME, EXAMS[0]) });
  nodes.push({ id: "xe", icon: "🏆", label: "Emelt szintű próbaérettségi", lvl: "E", exam: true, best: ME.exam?.xe?.best || 0, open: examUnlocked(ME, EXAMS[1]) });
  const W = 1100, cols = 4, rowH = 175, pos = [];
  nodes.forEach((n, i) => { const r = Math.floor(i / cols), c = i % cols, cc = r % 2 ? cols - 1 - c : c; pos.push([110 + cc * 290, 90 + r * rowH]); });
  let path = `M${pos[0][0]},${pos[0][1]}`;
  for (let i = 1; i < pos.length; i++) { const [x0, y0] = pos[i - 1], [x1, y1] = pos[i]; path += y0 === y1 ? ` L${x1},${y1}` : ` C${x0 + (x0 > 550 ? 120 : -120)},${y0} ${x1 + (x1 > 550 ? 120 : -120)},${y1} ${x1},${y1}`; }
  let svg = `<path d="${path}" fill="none" stroke="#d8d0bf" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 22"/>`;
  nodes.forEach((n, i) => {
    const [x, y] = pos[i];
    const p = n.exam ? n.best : n.st.pct;
    const passed = n.exam ? n.best >= 50 : n.st.passed;
    const fill = !n.open ? "#d9d4c7" : n.exam ? "#e8a33c" : passed ? "#1f8a4c" : "#2f6fdb";
    const C = 2 * Math.PI * 44;
    svg += `<g class="mapnode" data-r="${n.open ? n.id : ""}" tabindex="0">
      <circle cx="${x}" cy="${y}" r="44" fill="none" stroke="#ece6d8" stroke-width="7"/>
      <circle cx="${x}" cy="${y}" r="44" fill="none" stroke="${n.lvl === "E" ? "#7a3bc4" : "#13866f"}" stroke-width="7" stroke-dasharray="${C * p / 100} ${C}" transform="rotate(-90 ${x} ${y})" stroke-linecap="round"/>
      <circle class="main" cx="${x}" cy="${y}" r="35" fill="${fill}"/>
      <text x="${x}" y="${y + 10}" text-anchor="middle" font-size="28">${n.open ? n.icon : "🔒"}</text>
      <rect x="${x + 22}" y="${y - 50}" width="${n.lvl === "E" ? 50 : 54}" height="18" rx="9" fill="${n.lvl === "E" ? "#efe4fb" : "#dff4ee"}" stroke="${n.lvl === "E" ? "#d3b8f3" : "#a8dccd"}"/>
      <text x="${x + 22 + (n.lvl === "E" ? 25 : 27)}" y="${y - 37}" text-anchor="middle" font-size="10.5" font-weight="900" fill="${n.lvl === "E" ? "#7a3bc4" : "#13866f"}">${n.lvl === "E" ? "EMELT" : "KÖZÉP"}</text>
      <text x="${x}" y="${y + 66}" text-anchor="middle" font-size="14.5" font-weight="800" fill="#1d2433">${esc(n.label.length > 30 ? n.label.slice(0, 29) + "…" : n.label)}</text>
      <text x="${x}" y="${y + 84}" text-anchor="middle" font-size="13" fill="#5d6577">${n.open ? p + "%" + (passed ? " ✔" : "") : "zárva"}</text></g>`;
  });
  const H = 90 + Math.ceil(nodes.length / cols) * rowH;
  const ns = nextStep(ME);
  const totalDone = MODULES.reduce((a, m) => a + modStats(ME, m).done, 0), totalEx = MODULES.reduce((a, m) => a + m.ex.length, 0);
  return `<main>
  <div class="next"><div><div class="small" style="color:#ffb38f;font-weight:800">KÖVETKEZŐ LÉPÉS</div><div class="big">${esc(ns.text)}</div><div style="color:#cfd6ea">${esc(ns.sub)}</div></div>
  <button class="primary" onclick="UI.tab['${ns.route}']='${ns.tab || ""}';go('${ns.route}')">Tovább ▶</button></div>
  <div class="card"><div class="row"><h1 style="margin:0">A pályád</h1><span class="right muted">${overall(ME)}% kész · ${totalDone}/${totalEx} gyakorlófeladat</span></div>
  <div class="legend" style="margin:8px 0"><span style="--c:#2f6fdb">folyamatban</span><span style="--c:#1f8a4c">teljesítve (dolgozat ≥ 50%)</span><span style="--c:#e8a33c">próbaérettségi</span><span style="--c:#d9d4c7">zárva</span><span style="--c:#13866f">gyűrű: középszintű anyag</span><span style="--c:#7a3bc4">gyűrű: emelt szintű anyag</span></div>
  <div class="mapwrap"><svg viewBox="0 0 ${W} ${H}" width="100%" style="min-width:760px">${svg}</svg></div>
  <p class="small muted">Egy modul akkor nyílik meg, ha az előző modul dolgozatát legalább 50%-ra megírtad. A dolgozat akkor nyílik meg, ha a gyakorlófeladatok legalább 60%-át megoldottad. A középszintű próbaérettségi az 1–7., az emelt szintű az összes modul után nyílik meg.</p></div>
  </main>`;
}
document.addEventListener("click", e => { const g = e.target.closest(".mapnode"); if (g && g.dataset.r) go(g.dataset.r); });
document.addEventListener("keydown", e => { if (e.key === "Enter") { const g = e.target.closest?.(".mapnode"); if (g && g.dataset.r) go(g.dataset.r); } });

// ---------- MODUL ----------
function moduleHTML(m) {
  const i = MODULES.indexOf(m);
  if (!modUnlocked(ME, i)) return `<main><div class="card"><h1>🔒 ${m.n}. ${esc(m.title)}</h1><p>Ez a modul még zárva van. Előbb írd meg legalább 50%-ra a(z) <a href="#${MODULES[i - 1].id}">${MODULES[i - 1].n}. modul dolgozatát</a>.</p></div></main>`;
  const s = modStats(ME, m);
  const tab = UI.tab[m.id] || "magy";
  const lvlB = m.lvl === "E" ? E : K + (m.ex.some(e => e.lvl === "E") ? E : "");
  let inner = "";
  if (tab === "magy") inner = `<div class="card lesson">${m.lesson}<div class="actions" style="margin-top:20px"><button class="primary" data-tab="gyak">Jöhet a gyakorlás ▶</button></div></div>`;
  else if (tab === "gyak") inner = exerciseHTML(m);
  else if (tab === "kviz") inner = quizHTML(m);
  else if (tab === "dolg") inner = testHTML(m, s);
  return `<main>
  <div class="card"><div class="row"><span style="font-size:34px">${m.icon}</span><div><div class="small muted">${m.n}. MODUL ${lvlB}</div><h1 style="margin:0">${esc(m.title)}</h1></div>
  <div class="right" style="min-width:200px"><div class="small muted">Modul: ${s.pct}% · gyakorlás ${s.done}/${s.total} · kvíz ${s.quizPct}% · dolgozat ${s.testBest == null ? "–" : s.testBest + "%"}</div><div class="pbar"><i style="width:${s.pct}%"></i></div></div></div>
  <p class="muted" style="margin:10px 0 0">🎯 ${esc(m.goal)}</p></div>
  <div class="tabs">
    <button data-tab="magy" class="${tab === "magy" ? "on" : ""}">📖 Magyarázat</button>
    <button data-tab="gyak" class="${tab === "gyak" ? "on" : ""}">⌨️ Gyakorlás <span class="tb">${s.done}/${s.total}</span></button>
    <button data-tab="kviz" class="${tab === "kviz" ? "on" : ""}">❓ Kvíz <span class="tb">${s.quizPct}%</span></button>
    <button data-tab="dolg" class="${tab === "dolg" ? "on" : ""} ${s.testOpen ? "" : "lock"}">📝 Dolgozat ${s.testOpen ? `<span class="tb">${s.testBest == null ? "–" : s.testBest + "%"}</span>` : "🔒"}</button>
  </div>${inner}</main>`;
}
function bindModule(m) {
  $$("[data-tab]").forEach(b => b.onclick = () => { UI.tab[m.id] = b.dataset.tab; UI.test = null; render(); });
  const tab = UI.tab[m.id] || "magy";
  if (tab === "gyak") bindExercise(m);
  if (tab === "kviz") bindQuiz(m);
  if (tab === "dolg") bindTest(m);
}

// --- szerkesztő ---
function paletteHTML(dbn) {
  const kws = ["SELECT", "*", "FROM", "WHERE", "AND", "OR", "NOT", "=", "<>", ">=", "<=", "LIKE '%%'", "IN ()", "BETWEEN  AND ", "IS NULL", "DISTINCT", "AS", "ORDER BY", "DESC", "LIMIT 1", "GROUP BY", "HAVING", "COUNT(*)", "SUM()", "AVG()", "MIN()", "MAX()", "ROUND(, 2)", "JOIN  ON ", "LEFT JOIN", "(SELECT )", "CASE WHEN  THEN  ELSE  END", ";"];
  const names = Object.entries(DATASETS[dbn].tables).flatMap(([t, d]) => [t, ...d.cols.map(c => c[0])]);
  const uniq = [...new Set(names)];
  return `<div class="palette">${kws.map(k => `<button data-ins="${esc(k)}">${esc(k)}</button>`).join("")}</div>
  <div class="palette">${uniq.map(k => `<button data-ins="${esc(k)}" style="background:#e8eefb">${esc(k)}</button>`).join("")}</div>`;
}
function bindEditor(root, onRun) {
  const ta = $("textarea.sql", root);
  $$("[data-ins]", root).forEach(b => b.onclick = () => {
    const t = b.dataset.ins, s = ta.selectionStart, e = ta.selectionEnd, v = ta.value;
    const pre = v.slice(0, s), needSp = pre && !/[\s(]$/.test(pre) ? " " : "";
    ta.value = pre + needSp + t + " " + v.slice(e);
    let pos = (pre + needSp + t).length + 1;
    const hole = t.search(/%%|\(\)|\(,|  |\( \)/); if (hole >= 0) pos = (pre + needSp).length + hole + 1;
    ta.focus(); ta.setSelectionRange(pos, pos); ta.dispatchEvent(new Event("input"));
  });
  ta.addEventListener("keydown", e => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); onRun && onRun(); }
    if (e.key === "Tab") { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + "  " + ta.value.slice(ta.selectionEnd); ta.setSelectionRange(s + 2, s + 2); }
  });
}
function schemaHTML(dbn, open) {
  return `<details class="schema" ${open ? "open" : ""}><summary>🗂️ Adatbázis-szerkezet: ${esc(DATASETS[dbn].title)}</summary><div class="diagram" data-d="er:${dbn}"></div>
  <div class="small muted">${esc(DATASETS[dbn].desc)}</div>
  <div class="row small" style="margin-top:6px">Mezők jelentése: ${Object.entries(DATASETS[dbn].tables).map(([t, d]) => `<details><summary style="font-weight:700">${t}</summary><table class="info small">${d.cols.map(c => `<tr><td><code>${c[0]}</code></td><td>${c[1]}</td><td>${esc(c[2])}</td></tr>`).join("")}</table></details>`).join("")}</div></details>`;
}

// --- gyakorlás ---
function exerciseHTML(m) {
  const idx = UI.exIdx[m.id] ?? Math.max(0, m.ex.findIndex(e => !(ME.ex[e.id]?.done)));
  UI.exIdx[m.id] = idx;
  const ex = m.ex[idx], st = ME.ex[ex.id] || {};
  const draft = UI.drafts[ex.id] ?? st.sql ?? "";
  const hints = ex.hints.slice(0, st.hints || 0);
  return `<div class="card">
  <div class="exlist">${m.ex.map((e, i) => { const s = ME.ex[e.id] || {}; return `<button data-ex="${i}" class="${i === idx ? "on" : ""} ${s.done ? "done" : s.tries ? "tried" : ""}" title="${esc(e.title)}">${s.done ? "✔ " : ""}${i + 1}</button>`; }).join("")}
  <span class="small muted" style="align-self:center">${m.ex.filter(e => ME.ex[e.id]?.done).length}/${m.ex.length} kész</span></div>
  <div class="row"><h2 style="margin:0">${idx + 1}. ${esc(ex.title)}</h2>${ex.lvl === "E" ? E : K}${st.done ? `<span class="pct right" style="${pctColor(st.best)}">${st.best}%</span>` : ""}</div>
  <p class="task">${ex.task}</p>
  ${schemaHTML(ex.db, false)}
  <div class="editor-wrap"><textarea class="sql" spellcheck="false" placeholder="Írd ide az SQL-lekérdezést…  (Ctrl+Enter = futtatás)">${esc(draft)}</textarea></div>
  ${paletteHTML(ex.db)}
  <div class="actions"><button class="blue" id="run">▶ Futtatás</button><button class="primary" id="chk">✔ Ellenőrzés</button>
  <button id="hint" ${st.hints >= ex.hints.length ? "disabled" : ""}>💡 Segítség (${st.hints || 0}/${ex.hints.length})</button>
  <span class="small muted">Segítségenként −15% · hibás ellenőrzésenként −5% (min. 30%)</span>
  ${idx < m.ex.length - 1 ? `<button class="ghost right" data-ex="${idx + 1}">Következő ▶</button>` : `<button class="ghost right" data-tab="kviz">Tovább a kvízre ▶</button>`}</div>
  ${hints.length ? `<div class="hintbox"><b>💡 Segítség lépésről lépésre</b><ol>${hints.map(h => `<li>${esc(h)}</li>`).join("")}</ol></div>` : ""}
  <div class="fb" id="fb"></div><div id="out"></div><div id="ana">${st.done ? analysisHTML(ex, st.sql || ex.sol, st) : ""}</div>
  </div>`;
}
function analysisHTML(ex, sql, st) {
  const used = usedStructures(sql);
  return `<div class="analysis"><h4>🧠 Mit használtál, és mi a programozási megfelelője?</h4>
  <div class="chips">${used.map(u => `<span class="chip"><b>${esc(u.name)}</b> → ${esc(u.desc)}</span>`).join("")}</div>
  <h4>🔁 Vezérlési szerkezet / programozási tétel</h4><div>${ex.struct}</div>
  ${ex.alt && ex.alt !== "—" ? `<h4>🔀 Másképp is lehetett volna</h4><div>${ex.alt}</div>` : ""}
  <h4>📌 Mintamegoldás</h4><pre class="sql">${hl(ex.sol)}</pre></div>`;
}
function bindExercise(m) {
  const idx = UI.exIdx[m.id], ex = m.ex[idx];
  $$("[data-ex]").forEach(b => b.onclick = () => { UI.exIdx[m.id] = +b.dataset.ex; render(); });
  const ta = $("textarea.sql"); ta.oninput = () => (UI.drafts[ex.id] = ta.value);
  const run = () => { $("#out").innerHTML = resultHTML(runSQL(ex.db, ta.value, ex.check ? null : null)) + (ex.check ? `<div class="small muted">A módosítás hatását az <b>Ellenőrzés</b> mutatja meg. Tipp: írj a végére egy <code>; SELECT * FROM …</code> utasítást, hogy lásd a táblát.</div>` : ""); $("#fb").innerHTML = ""; };
  bindEditor($("main"), run);
  $("#run").onclick = run;
  $("#hint").onclick = () => {
    const st = exState(ex.id);
    if (st.hints < ex.hints.length) { st.hints++; save(); UI.drafts[ex.id] = ta.value; render(); }
  };
  $("#chk").onclick = () => {
    const st = exState(ex.id), sql = ta.value;
    const g = gradeTask(ex, sql);
    st.tries++; st.sql = sql.slice(0, 1500); st.ts = Date.now();
    let html = "";
    if (g.correct) {
      const score = Math.max(30, 100 - 15 * (st.hints || 0) - 5 * (st.wrong || 0));
      const first = !st.done; st.done = true; st.best = Math.max(st.best || 0, score);
      html = `<div class="okbox"><b>✅ Helyes!</b> ${first ? `Erre a feladatra ${score}%-ot kaptál.` : `Legjobb eredményed: ${st.best}%.`} ${st.hints ? `(felhasznált segítség: ${st.hints})` : ""}</div>`;
      $("#ana").innerHTML = analysisHTML(ex, sql, st);
    } else {
      st.wrong = (st.wrong || 0) + (st.done ? 0 : 1);
      html = `<div class="badbox"><b>❌ Még nem jó.</b><ul>${g.msgs.map(x => `<li>${x}</li>`).join("")}</ul>${(st.wrong >= 2 && st.hints < ex.hints.length) ? `<div class="small" style="margin-top:6px">Elakadtál? Kérj segítséget a 💡 gombbal – lépésenként rávezet.</div>` : ""}</div>`;
    }
    if (g.warn.length) html += `<div class="warn small"><ul style="margin:0">${g.warn.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
    $("#fb").innerHTML = html;
    $("#out").innerHTML = g.res ? `<div class="small muted">A te eredményed:</div>` + resultHTML(g.res) : "";
    save();
    enhance($("#ana"));
    // lista frissítése
    const b = $(`.exlist [data-ex="${idx}"]`); if (b && g.correct) { b.classList.add("done"); b.textContent = "✔ " + (idx + 1); }
  };
}

// --- kvíz ---
function quizHTML(m) {
  const qs = m.quiz;
  return `<div class="card"><div class="row"><h2 style="margin:0">Kvíz – ${esc(m.title)}</h2><span class="right muted">Legjobb: ${ME.quiz[m.id]?.best || 0}%</span></div>
  <p class="muted">Válassz egy választ – azonnal látod, jó volt-e, és miért.</p>
  ${qs.map((q, i) => `<div class="q" data-q="${i}"><b>${i + 1}. ${esc(q.q)}</b> ${q.lvl === "E" ? E : K}<div class="opts">${q.a.map((a, j) => `<label><input type="radio" name="q${i}" value="${j}"> <span>${esc(a)}</span></label>`).join("")}</div><div class="exp"></div></div>`).join("")}
  <div id="qres"></div></div>`;
}
function bindQuiz(m) {
  const ans = {};
  $$(".q").forEach(qd => {
    const i = +qd.dataset.q, q = m.quiz[i];
    $$("input", qd).forEach(inp => inp.onchange = () => {
      if (ans[i] != null) return;
      ans[i] = +inp.value;
      $$("input", qd).forEach(x => x.disabled = true);
      $$("label", qd).forEach((l, j) => { if (j === q.c) l.classList.add("right"); else if (j === ans[i]) l.classList.add("wrong"); });
      $(".exp", qd).innerHTML = (ans[i] === q.c ? "✅ " : "❌ ") + esc(q.ex);
      if (Object.keys(ans).length === m.quiz.length) {
        const ok = m.quiz.filter((q, k) => ans[k] === q.c).length, pct = Math.round(ok / m.quiz.length * 100);
        const prev = ME.quiz[m.id] || { best: 0, tries: 0 };
        ME.quiz[m.id] = { best: Math.max(prev.best, pct), last: pct, tries: (prev.tries || 0) + 1, ts: Date.now() };
        save();
        $("#qres").innerHTML = `<div class="${pct >= 60 ? "okbox" : "badbox"}"><b>Eredmény: ${ok}/${m.quiz.length} (${pct}%)</b> ${pct < 60 ? "– nézd át újra a magyarázatot!" : ""} <button onclick="render()">Újra</button> <button class="primary" data-tab2="dolg" onclick="UI.tab['${m.id}']='dolg';render()">Dolgozat ▶</button></div>`;
      }
    });
  });
}

// --- dolgozat ---
function testHTML(m, s) {
  if (!s.testOpen) return `<div class="card"><h2>🔒 A dolgozat még zárva</h2><p>Oldj meg legalább ${Math.ceil(m.ex.length * 0.6)} gyakorlófeladatot (most: ${s.done}/${m.ex.length}).</p></div>`;
  const t = m.test, maxPts = t.mc.length + t.sql.reduce((a, x) => a + x.pts, 0);
  const hist = ME.test[m.id]?.attempts || [];
  if (!UI.test || UI.test.mid !== m.id) {
    return `<div class="card"><h2>📝 Dolgozat – ${esc(m.title)}</h2>
    <p>${t.mc.length} feleletválasztós kérdés és ${t.sql.length} SQL-feladat, összesen <b>${maxPts} pont</b>. <b>Segítség nincs</b>, de a lekérdezéseidet futtathatod. A végén pontos visszajelzést kapsz arról, mi nem volt jó.</p>
    <p>Továbblépéshez legalább <b>50%</b> kell. Akárhányszor újraírhatod – a legjobb eredmény számít.</p>
    ${hist.length ? `<table class="info"><tr><th>Időpont</th><th>Eredmény</th><th>Jegy</th></tr>${hist.slice().reverse().map(h => `<tr><td>${fmtDate(h.ts)}</td><td>${h.pct}% (${h.pts}/${h.max} p)</td><td>${grade(h.pct)} (${GRADE_TXT[grade(h.pct)]})</td></tr>`).join("")}</table>` : ""}
    <button class="primary" id="tstart">Dolgozat indítása</button></div>`;
  }
  return `<div class="card"><h2>📝 Dolgozat – ${esc(m.title)}</h2>
  ${t.mc.map((q, i) => `<div class="q" data-tq="${i}"><span class="pts">1 p</span><b>${i + 1}. ${esc(q.q)}</b> ${q.lvl === "E" ? E : K}<div class="opts">${q.a.map((a, j) => `<label><input type="radio" name="tq${i}" value="${j}"> <span>${esc(a)}</span></label>`).join("")}</div><div class="exp"></div></div>`).join("")}
  ${t.sql.map((x, i) => `<div class="tsql" data-ts="${i}"><span class="pts">${x.pts} p</span><b>${t.mc.length + i + 1}.</b> ${x.lvl === "E" ? E : K} <span class="small muted">adatbázis: ${esc(DATASETS[x.db].title.split(" (")[0])}</span><p class="task">${x.task}</p>${schemaHTML(x.db, false)}
    <textarea class="sql" spellcheck="false" placeholder="SQL…"></textarea><div class="actions"><button class="blue" data-trun="${i}">▶ Futtatás</button></div><div class="tout"></div><div class="tfb"></div></div>`).join("")}
  <div class="actions"><button class="primary" id="tsubmit">Beadás és értékelés</button><button class="ghost" id="tcancel">Mégse</button></div><div id="tres"></div></div>`;
}
function bindTest(m) {
  if ($("#tstart")) { $("#tstart").onclick = () => { UI.test = { mid: m.id }; render(); }; return; }
  if (!$("#tsubmit")) return;
  const t = m.test;
  $$("[data-trun]").forEach(b => b.onclick = () => { const i = +b.dataset.trun, box = $(`[data-ts="${i}"]`); $(".tout", box).innerHTML = resultHTML(runSQL(t.sql[i].db, $("textarea", box).value)); });
  $$(".tsql textarea").forEach(ta => ta.addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ta.closest(".tsql").querySelector("[data-trun]").click(); } }));
  $("#tcancel").onclick = () => { UI.test = null; render(); };
  $("#tsubmit").onclick = () => {
    let pts = 0, max = 0; const items = [];
    t.mc.forEach((q, i) => {
      max++; const box = $(`[data-tq="${i}"]`), sel = $("input:checked", box), a = sel ? +sel.value : -1;
      const ok = a === q.c; if (ok) pts++;
      $$("input", box).forEach(x => x.disabled = true);
      $$("label", box).forEach((l, j) => { if (j === q.c) l.classList.add("right"); else if (j === a) l.classList.add("wrong"); });
      $(".exp", box).innerHTML = (ok ? "✅ " : a < 0 ? "⚪ Nem válaszoltál. " : "❌ ") + esc(q.ex);
      items.push({ id: "mc" + i, ok });
    });
    const prevAttempts = (ME.test[m.id]?.attempts || []).length;
    t.sql.forEach((x, i) => {
      max += x.pts; const box = $(`[data-ts="${i}"]`), sql = $("textarea", box).value;
      const g = gradeTask(x, sql); if (g.correct) pts += x.pts;
      $("textarea", box).readOnly = true;
      $(".tfb", box).innerHTML = g.correct ? `<div class="okbox"><span class="verdict ok">✅ Helyes – ${x.pts}/${x.pts} pont</span></div>`
        : `<div class="badbox"><span class="verdict bad">❌ 0/${x.pts} pont</span><ul>${g.msgs.map(z => `<li>${z}</li>`).join("")}</ul>${g.warn.length ? `<ul>${g.warn.map(z => `<li>${z}</li>`).join("")}</ul>` : ""}${prevAttempts >= 1 ? `<div class="small">Egy lehetséges megoldás:</div><pre class="sql">${hl(x.sol)}</pre>` : `<div class="small">A mintamegoldást a második próbálkozás után mutatjuk meg.</div>`}</div>`;
      $(".tout", box).innerHTML = g.res ? resultHTML(g.res) : "";
      items.push({ id: x.id, ok: g.correct, sql: sql.slice(0, 800) });
    });
    const pct = Math.round(pts / max * 100);
    const rec = ME.test[m.id] || { best: 0, attempts: [] };
    rec.attempts = (rec.attempts || []).concat([{ pct, pts, max, ts: Date.now(), items }]).slice(-6);
    rec.best = Math.max(rec.best || 0, pct); ME.test[m.id] = rec; save();
    $("#tsubmit").remove(); $("#tcancel").textContent = "Vissza";
    const gr = grade(pct);
    $("#tres").innerHTML = `<div class="${pct >= 50 ? "okbox" : "badbox"}" style="display:flex;gap:18px;align-items:center"><div class="grade">${gr}</div><div><b>${pts}/${max} pont – ${pct}% (${GRADE_TXT[gr]})</b><br>${pct >= 50 ? (MODULES[MODULES.indexOf(m) + 1] ? `Megnyílt a következő modul: <a href="#${MODULES[MODULES.indexOf(m) + 1].id}">${MODULES[MODULES.indexOf(m) + 1].title}</a> 🎉` : "Minden modul kész – jöhet az emelt szintű próbaérettségi! 🎉") : "A továbblépéshez legalább 50% kell. Nézd át a hibákat, gyakorolj, és próbáld újra!"}</div></div>`;
    $("#tres").scrollIntoView({ behavior: "smooth", block: "center" });
  };
}

// ---------- PRÓBAÉRETTSÉGI ----------
function examHTML(x) {
  if (!examUnlocked(ME, x)) return `<main><div class="card"><h1>🔒 ${esc(x.title)}</h1><p>${x.lvl === "K" ? "Az 1–7. modul dolgozatainak teljesítése (≥ 50%) után nyílik meg." : "Mind a 9 modul dolgozatának teljesítése (≥ 50%) után nyílik meg."}</p></div></main>`;
  const rec = ME.exam[x.id];
  const running = UI.exam && UI.exam.id === x.id;
  if (!running) return `<main><div class="card"><div class="row"><h1 style="margin:0">${esc(x.title)}</h1>${x.lvl === "E" ? E : K}</div>
  <p>${x.tasks.length} feladat, <b>${x.pts} pont</b>, időkorlát: <b>${x.minutes} perc</b> – ugyanannyi, mint az érettségin az adatbázis-kezelési feladatra (${x.lvl === "K" ? "középszinten 15 pont / 30 perc" : "emelt szinten 35 pont / 70 perc"}).</p>
  <p>Ahogy az érettségin: segítség nincs, futtatni lehet. A végén megkapod a pontszámot, a hibák okát és a javítókulcsot.</p>
  <div class="warn">⚠️ Ha elnavigálsz az oldalról, a megkezdett vizsga elvész.</div>
  ${schemaHTML(x.db, true)}
  ${rec ? `<p>Eddigi legjobb: <b>${rec.best}%</b> (${rec.attempts.length} próbálkozás)</p>` : ""}
  <button class="primary" id="xstart">Vizsga indítása ⏱</button></div></main>`;
  return `<main><div class="timer" id="xtimer">⏱ --:--</div>
  <div class="card"><div class="row"><h1 style="margin:0">${esc(x.title)}</h1>${x.lvl === "E" ? E : K}</div><p>${x.intro}</p>${schemaHTML(x.db, true)}</div>
  ${x.tasks.map((t, i) => `<div class="tsql" data-xs="${i}"><span class="pts">${t.pts} pont</span><p class="task">${t.task}</p>
  <textarea class="sql" spellcheck="false" placeholder="SQL…"></textarea><div class="actions"><button class="blue" data-xrun="${i}">▶ Futtatás</button></div><div class="tout"></div><div class="tfb"></div></div>`).join("")}
  <div class="actions"><button class="primary" id="xsubmit">Beadás</button></div><div id="xres"></div></main>`;
}
function bindExam(x) {
  if ($("#xstart")) { $("#xstart").onclick = () => { UI.exam = { id: x.id, end: Date.now() + x.minutes * 60000 }; render(); }; return; }
  if (!$("#xsubmit")) return;
  $$("[data-xrun]").forEach(b => b.onclick = () => { const i = +b.dataset.xrun, box = $(`[data-xs="${i}"]`); $(".tout", box).innerHTML = resultHTML(runSQL(x.db, $("textarea", box).value)); });
  $$("[data-xs] textarea").forEach(ta => ta.addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ta.closest(".tsql").querySelector("[data-xrun]").click(); } }));
  const tick = () => {
    if (!UI.exam || UI.exam.id !== x.id || !$("#xtimer")) return clearInterval(UI.exam?.iv);
    const left = Math.max(0, UI.exam.end - Date.now()), mm = Math.floor(left / 60000), ss = Math.floor(left % 60000 / 1000);
    $("#xtimer").textContent = `⏱ ${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
    if (left < 5 * 60000) $("#xtimer").style.background = "#c23b2e";
    if (left <= 0) { clearInterval(UI.exam.iv); toast("Lejárt az idő – a vizsgát automatikusan beadtuk."); $("#xsubmit")?.click(); }
  };
  UI.exam.iv = setInterval(tick, 1000); tick();
  $("#xsubmit").onclick = () => {
    clearInterval(UI.exam.iv);
    let pts = 0; const items = [];
    x.tasks.forEach((t, i) => {
      const box = $(`[data-xs="${i}"]`), sql = $("textarea", box).value;
      const g = gradeTask({ ...t, db: x.db }, sql); if (g.correct) pts += t.pts;
      $("textarea", box).readOnly = true;
      $(".tfb", box).innerHTML = (g.correct ? `<div class="okbox"><span class="verdict ok">✅ ${t.pts}/${t.pts} pont</span></div>` : `<div class="badbox"><span class="verdict bad">❌ 0/${t.pts} pont</span><ul>${g.msgs.map(z => `<li>${z}</li>`).join("")}</ul></div>`)
        + `<details><summary class="small"><b>Javítókulcs – egy lehetséges megoldás</b></summary><pre class="sql">${hl(t.sol)}</pre><div class="small muted">Szerkezetek: ${usedStructures(t.sol).map(u => u.name).join(", ")}</div></details>`;
      items.push({ id: t.id, ok: g.correct, sql: sql.slice(0, 800) });
    });
    const pct = Math.round(pts / x.pts * 100);
    const rec = ME.exam[x.id] || { best: 0, attempts: [] };
    rec.attempts = (rec.attempts || []).concat([{ pct, pts, max: x.pts, ts: Date.now(), used: Math.round((Date.now() - (UI.exam.end - x.minutes * 60000)) / 60000), items }]).slice(-6);
    rec.best = Math.max(rec.best || 0, pct); ME.exam[x.id] = rec; save();
    UI.exam = null; $("#xtimer")?.remove(); $("#xsubmit").remove();
    $("#xres").innerHTML = `<div class="card"><div class="row"><div class="grade">${pts}/${x.pts}</div><div><b>${pct}%</b> – a(z) ${x.lvl === "K" ? "középszintű" : "emelt szintű"} adatbázis-feladatra ennyi pontot kaptál volna.<br><span class="muted">Minden feladatnál megnézheted a javítókulcsot és a hibák okát.</span></div></div><div class="actions"><button onclick="go('palya')">Vissza a pályára</button><button class="primary" onclick="render()">Újra megírom</button></div></div>`;
    $("#xres").scrollIntoView({ behavior: "smooth" });
  };
}

// ---------- VIDEÓK ----------
function videosHTML() {
  const list = [["loop", "3. modul – WHERE", "K"], ["sum", "5. modul – összesítés", "K"], ["pipeline", "6. modul – GROUP BY, HAVING", "K"], ["join", "7. modul – JOIN", "K"], ["sub", "8. modul – allekérdezés", "E"]];
  return `<main><div class="card"><h1>🎬 Animált magyarázók</h1><p class="muted">Lépésről lépésre mutatják, mit csinál a gép egy lekérdezéssel. Indítsd el a ▶ gombbal, vagy léptesd kézzel. A modulok magyarázó oldalain is megtalálod őket.</p></div>
  ${list.map(([v, t, l]) => `<div class="card"><div class="small muted">${t} ${l === "E" ? E : K}</div><div class="video" data-v="${v}"></div></div>`).join("")}</main>`;
}

// ---------- HOMOKOZÓ ----------
function sandboxHTML() {
  const st = UI.sandbox || { db: "iskola", sql: "SELECT * FROM diakok;" };
  UI.sandbox = st;
  return `<main><div class="card"><h1>🧪 Homokozó</h1><p class="muted">Szabad kísérletezés. Minden futtatás friss adatbázison indul – semmit nem tudsz elrontani.</p>
  <div class="row"><label><b>Adatbázis:</b></label><select id="sdb">${Object.entries(DATASETS).map(([k, d]) => `<option value="${k}" ${k === st.db ? "selected" : ""}>${esc(d.title)}</option>`).join("")}</select>
  ${Object.keys(DATASETS[st.db].tables).map(t => `<button class="ghost" data-peek="${t}">👁 ${t}</button>`).join("")}</div>
  ${schemaHTML(st.db, true)}
  <textarea class="sql" spellcheck="false" style="margin-top:10px">${esc(st.sql)}</textarea>${paletteHTML(st.db)}
  <div class="actions"><button class="blue" id="srun">▶ Futtatás (Ctrl+Enter)</button><span class="small muted">Több utasítást pontosvesszővel választhatsz el; az utolsó SELECT eredménye látszik.</span></div>
  <div id="sout"></div><div id="sstruct"></div></div></main>`;
}
function bindSandbox() {
  const ta = $("textarea.sql");
  const run = () => {
    UI.sandbox.sql = ta.value;
    $("#sout").innerHTML = resultHTML(runSQL(UI.sandbox.db, ta.value));
    const u = usedStructures(ta.value), unk = unknownIdentifiers(UI.sandbox.db, ta.value);
    $("#sstruct").innerHTML = (unk.length ? `<div class="warn small">${unk.map(x => `Ismeretlen név: <code>${esc(x.w)}</code>${x.sug ? ` → <code>${esc(x.sug)}</code>?` : ""}`).join("<br>")}</div>` : "") +
      (u.length ? `<div class="analysis"><h4>🧠 Szerkezetek a lekérdezésedben</h4><div class="chips">${u.map(x => `<span class="chip"><b>${esc(x.name)}</b> → ${esc(x.desc)}</span>`).join("")}</div></div>` : "");
  };
  bindEditor($("main"), run);
  $("#srun").onclick = run;
  $("#sdb").onchange = e => { UI.sandbox = { db: e.target.value, sql: `SELECT * FROM ${Object.keys(DATASETS[e.target.value].tables)[0]};` }; render(); };
  $$("[data-peek]").forEach(b => b.onclick = () => { ta.value = `SELECT * FROM ${b.dataset.peek};`; run(); });
  run();
}

// ---------- PUSKA ----------
function cheatHTML() {
  return `<main><div class="card"><h1>📄 SQL puska</h1>
  <h2>A lekérdezés váza ${KE}</h2>
  <pre class="sql">SELECT [DISTINCT] mezők / kifejezések [AS álnév]
FROM tábla [JOIN tábla2 ON kapcsolófeltétel]
WHERE sorokra vonatkozó feltétel
GROUP BY csoportosító mező(k)
HAVING csoportokra vonatkozó feltétel
ORDER BY rendezési mező(k) [ASC | DESC]
LIMIT n;</pre>
  <div class="grid2"><div>
  <h3>Feltételek ${KE}</h3><table class="info">
  <tr><td><code>= &lt;&gt; &lt; &gt; &lt;= &gt;=</code></td><td>összehasonlítás</td></tr>
  <tr><td><code>AND OR NOT</code></td><td>logikai műveletek (AND erősebb, zárójelezz!)</td></tr>
  <tr><td><code>BETWEEN a AND b</code></td><td>a ≤ x ≤ b</td></tr>
  <tr><td><code>IN ('a','b')</code></td><td>felsorolás egyike</td></tr>
  <tr><td><code>LIKE 'K%'</code></td><td>% = bármennyi, _ = 1 karakter</td></tr>
  <tr><td><code>IS NULL / IS NOT NULL</code></td><td>üres érték vizsgálata</td></tr></table>
  <h3>Összesítés ${KE}</h3><table class="info">
  <tr><td><code>COUNT(*)</code></td><td>sorok száma</td><td>megszámlálás</td></tr>
  <tr><td><code>COUNT(mező)</code></td><td>nem NULL értékek</td><td>megszámlálás</td></tr>
  <tr><td><code>SUM / AVG</code></td><td>összeg / átlag</td><td>összegzés</td></tr>
  <tr><td><code>MIN / MAX</code></td><td>legkisebb / legnagyobb</td><td>min/max kiválasztás</td></tr>
  <tr><td><code>ROUND(x, 2)</code></td><td>kerekítés</td><td></td></tr></table>
  </div><div>
  <h3>Összekapcsolás ${KE}</h3>
  <pre class="sql">FROM a JOIN b ON a.id = b.a_id
-- vagy (régi stílus):
FROM a, b WHERE a.id = b.a_id</pre>
  <h3>Csak emelt szinten ${E}</h3>
  <pre class="sql">-- pár nélküliek
FROM a LEFT JOIN b ON a.id = b.a_id WHERE b.id IS NULL
-- allekérdezés
WHERE x &gt; (SELECT AVG(x) FROM t)
WHERE id NOT IN (SELECT a_id FROM b)
FROM (SELECT ... ) AS t
-- elágazás
CASE WHEN f1 THEN 'a' WHEN f2 THEN 'b' ELSE 'c' END
IF(feltétel, igaz_érték, hamis_érték)
-- módosítás
INSERT INTO t (m1, m2) VALUES (1, 'x');
UPDATE t SET m = m * 1.1 WHERE feltétel;
DELETE FROM t WHERE feltétel;
CREATE TABLE t (id INT PRIMARY KEY, nev VARCHAR(50));</pre></div></div>
  <h2>Access (középszint) ↔ MySQL / MariaDB (emelt)</h2>
  <table class="info"><tr><th>Mit?</th><th>Access</th><th>MySQL / MariaDB</th></tr>
  <tr><td>első n sor</td><td><code>SELECT TOP 3 …</code></td><td><code>… LIMIT 3</code></td></tr>
  <tr><td>LIKE helyettesítő</td><td><code>*</code> és <code>?</code></td><td><code>%</code> és <code>_</code></td></tr>
  <tr><td>kétágú elágazás</td><td><code>IIF(f, a, b)</code></td><td><code>IF(f, a, b)</code></td></tr>
  <tr><td>dátum literál</td><td><code>#2024-05-13#</code></td><td><code>'2024-05-13'</code></td></tr>
  <tr><td>év kinyerése</td><td><code>Year(d)</code></td><td><code>YEAR(d)</code></td></tr>
  <tr><td>szöveg összefűzése</td><td><code>a &amp; b</code></td><td><code>CONCAT(a, b)</code></td></tr></table>
  <h2>Gyakori hibák</h2><ul>
  <li><code>= NULL</code> helyett <code>IS NULL</code>.</li>
  <li>Összesítő függvény a WHERE-ben → HAVING vagy allekérdezés kell.</li>
  <li>Hiányzó kapcsolófeltétel több táblánál → Descartes-szorzat (rengeteg sor).</li>
  <li>Kézzel beírt azonosító vagy kiszámolt érték (pl. <code>WHERE id = 3</code>, <code>WHERE atlag &gt; 3.77</code>) → érettségin pontlevonás.</li>
  <li><code>SELECT *</code>, ha csak bizonyos mezők kellenek.</li>
  <li><code>ORDER BY … LIMIT 1</code> holtversenynél csak egy sort ad.</li></ul></div></main>`;
}

// ---------- ÉRETTSÉGI INFO ----------
function infoHTML() {
  return `<main><div class="card"><h1>🎓 Az adatbázis-kezelés az érettségin</h1>
  <p>A digitális kultúra gyakorlati vizsgáján az adatbázis-kezelés <b>mindkét szinten</b> önálló feladat:</p>
  <div class="grid2">
  <div class="card" style="background:var(--k-bg);border-color:#a8dccd"><h2 style="margin-top:0">${K} Középszint</h2>
  <ul><li><b>15 pont, kb. 30 perc</b></li><li>Access vagy LibreOffice Base – a lekérdezéstervező rács is használható, de SQL-lel is megoldható.</li>
  <li>Jellemző: egy-két tábla, szűrés, rendezés, összesítés, csoportosítás, két tábla összekapcsolása.</li></ul></div>
  <div class="card" style="background:var(--e-bg);border-color:#d3b8f3"><h2 style="margin-top:0">${E} Emelt szint</h2>
  <ul><li><b>35 pont, kb. 70 perc</b></li><li><b>Csak SQL</b> – MySQL / MariaDB, phpMyAdmin felületen; a rács nem használható.</li>
  <li>Jellemző: több tábla összekapcsolása, HAVING, allekérdezések, „soha / egyik sem” típusú kérdések, holtversenyek kezelése, esetenként tábla létrehozása, adatmódosítás.</li></ul></div></div>
  <h2>Melyik modul melyik szinthez kell?</h2>
  <table class="info"><tr><th>Modul</th><th>Szint</th><th>Mire jó az érettségin?</th></tr>
  ${MODULES.map(m => `<tr><td><a href="#${m.id}">${m.n}. ${esc(m.title)}</a></td><td>${m.lvl === "E" ? E : K + (m.ex.some(e => e.lvl === "E") ? E : "")}</td><td>${esc(m.goal)}</td></tr>`).join("")}</table>
  <h2>Hogyan oldj meg egy érettségi lekérdezést? – 6 lépés</h2><ol>
  <li><b>Olvasd el kétszer</b>, és húzd alá: mit kell <i>kiírni</i> (→ SELECT), <i>miből</i> (→ FROM/JOIN), <i>milyen feltétellel</i> (→ WHERE), <i>„…-ként / …-onként”</i> (→ GROUP BY), <i>„a legtöbb / legalább N”</i> (→ HAVING, MAX, allekérdezés), <i>„rendezve”</i> (→ ORDER BY).</li>
  <li>Nézd meg az adatbázis szerkezetét: melyik mező melyik táblában van? Kell-e kapcsolás?</li>
  <li>Írd meg <b>lépésenként</b>: először csak FROM + WHERE, futtasd; aztán a többi.</li>
  <li><b>Ellenőrizd</b> kézzel 1-2 sorra az eredményt.</li>
  <li>Csak a <b>kért mezők</b> jelenjenek meg, a kért néven / sorrendben.</li>
  <li>Ne írj be kézzel kikeresett azonosítót vagy kiszámolt számot – a lekérdezés az adatok változása után is legyen helyes!</li></ol>
  <p class="small muted">A vizsgaleírás részletei évről évre változhatnak – mindig nézd meg az Oktatási Hivatal aktuális vizsgaleírását és a korábbi feladatsorokat (oktatas.hu → Érettségi → Feladatsorok).</p></div></main>`;
}

// ---------- EREDMÉNYEIM ----------
function resultsHTML() {
  const exDone = MODULES.reduce((a, m) => a + modStats(ME, m).done, 0), exAll = MODULES.reduce((a, m) => a + m.ex.length, 0);
  const tries = Object.values(ME.ex).reduce((a, s) => a + (s.tries || 0), 0), hints = Object.values(ME.ex).reduce((a, s) => a + (s.hints || 0), 0);
  return `<main><div class="card"><h1>📊 Eredményeim</h1>
  <div class="kpi"><div><span class="muted small">Teljes kurzus</span><b>${overall(ME)}%</b></div><div><span class="muted small">Megoldott feladat</span><b>${exDone}/${exAll}</b></div>
  <div><span class="muted small">Ellenőrzések</span><b>${tries}</b></div><div><span class="muted small">Kért segítség</span><b>${hints}</b></div>
  <div><span class="muted small">Középszintű próba</span><b>${ME.exam.xk?.best ?? "–"}${ME.exam.xk ? "%" : ""}</b></div><div><span class="muted small">Emelt szintű próba</span><b>${ME.exam.xe?.best ?? "–"}${ME.exam.xe ? "%" : ""}</b></div></div></div>
  <div class="card"><h2 style="margin-top:0">Modulonként</h2><table class="list"><tr><th>Modul</th><th>Szint</th><th>Gyakorlás</th><th>Kvíz</th><th>Dolgozat (legjobb)</th><th>Jegy</th><th>Modul %</th></tr>
  ${MODULES.map((m, i) => { const s = modStats(ME, m); return `<tr><td><a href="#${m.id}">${m.n}. ${esc(m.title)}</a> ${modUnlocked(ME, i) ? "" : "🔒"}</td><td>${m.lvl === "E" ? E : K}</td><td>${s.done}/${s.total} · ${s.exPct}%</td><td>${s.quizPct}%</td><td>${s.testBest == null ? "–" : s.testBest + "%"}</td><td>${s.testBest == null ? "–" : grade(s.testBest)}</td><td><span class="pct" style="${pctColor(s.pct)}">${s.pct}%</span></td></tr>`; }).join("")}</table>
  <h3>Ezeket érdemes újra gyakorolni</h3>${weakHTML(ME)}</div></main>`;
}
function weakHTML(u) {
  const weak = [];
  MODULES.forEach(m => m.ex.forEach((e, i) => { const s = u.ex[e.id]; if (s && (s.hints >= 2 || s.wrong >= 3 || (!s.done && s.tries))) weak.push({ m, e, i, s }); }));
  if (!weak.length) return `<p class="muted">Nincs kiemelt gyenge pont – így tovább! 💪</p>`;
  return `<ul>${weak.slice(0, 10).map(w => `<li><a href="#${w.m.id}" onclick="UI.tab['${w.m.id}']='gyak';UI.exIdx['${w.m.id}']=${w.i}">${w.m.n}.${w.i + 1} ${esc(w.e.title)}</a> – ${w.s.done ? "kész" : "még nincs kész"}, ${w.s.tries} ellenőrzés, ${w.s.hints} segítség</li>`).join("")}</ul>`;
}


// ---------- INDÍTÁS ----------
(async function boot() {
  $("#app").innerHTML = `<div style="text-align:center;padding:80px 20px"><div style="font-size:48px">🐬</div><h2>SQL-pálya betöltése…</h2><p class="muted" id="bootmsg">SQL-motor és tárhely előkészítése</p></div>`;
  const [eng] = await Promise.all([loadEngine(), Store.init()]);
  if (!eng) toast("Az SQL-motort nem sikerült betölteni (internetkapcsolat?). Frissítsd az oldalt!", 8000);
  Store.db = null; Store.mode = "local";
  let u = lsGet("sqlk:u:__helyi");
  if (!u) { const best = lsKeys("sqlk:u:").map(k => lsGet(k)).filter(x => x && x.role !== "teacher").sort((a, b) => JSON.stringify(b).length - JSON.stringify(a).length)[0]; u = best ? JSON.parse(JSON.stringify(best)) : {}; Object.assign(u, { key: "__helyi", name: "Saját haladás", cls: "", role: "student", unlockAll: false }); delete u.pinHash; lsSet("sqlk:u:__helyi", u); }
  ME = u; ME.ex ||= {}; ME.quiz ||= {}; ME.test ||= {}; ME.exam ||= {};
  render();
})();
