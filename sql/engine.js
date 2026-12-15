// ===== SQL MOTOR, ÖSSZEHASONLÍTÁS, HIBAELEMZÉS =====
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const SQL_KEYWORDS = ("SELECT FROM WHERE AND OR NOT AS DISTINCT ORDER BY GROUP HAVING LIMIT OFFSET TOP ASC DESC JOIN INNER LEFT RIGHT OUTER FULL CROSS ON IN IS NULL LIKE BETWEEN EXISTS ALL ANY UNION CASE WHEN THEN ELSE END INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE PRIMARY KEY FOREIGN REFERENCES DROP ALTER ADD COLUMN INDEX VIEW IF TRUE FALSE DEFAULT UNIQUE AUTO_INCREMENT CONSTRAINT " +
  "COUNT SUM AVG MIN MAX ROUND LENGTH LEN UPPER LOWER UCASE LCASE SUBSTRING SUBSTR LEFT RIGHT CONCAT TRIM ABS FLOOR CEIL CEILING YEAR MONTH DAY NOW CURDATE IFNULL COALESCE IIF MOD " +
  "INT INTEGER VARCHAR CHAR TEXT DECIMAL FLOAT DOUBLE NUMBER STRING DATE BOOLEAN BOOL NUMERIC").split(/\s+/);
const KW_SET = new Set(SQL_KEYWORDS);

let ENGINE_READY = false;
let runCounter = 0;

function loadEngine() {
  const srcs = [
    "https://cdn.jsdelivr.net/npm/alasql@4/dist/alasql.min.js",
    "https://unpkg.com/alasql@4/dist/alasql.min.js",
    "https://cdn.jsdelivr.net/npm/alasql@3/dist/alasql.min.js"
  ];
  return new Promise(resolve => {
    let i = 0;
    const next = () => {
      if (window.alasql) { setupEngine(); return resolve(true); }
      if (i >= srcs.length) return resolve(false);
      const s = document.createElement("script");
      s.src = srcs[i++];
      s.onload = () => { if (window.alasql) { setupEngine(); resolve(true); } else next(); };
      s.onerror = next;
      document.head.appendChild(s);
    };
    next();
  });
}
function setupEngine() {
  ENGINE_READY = true;
  try {
    // MySQL-szerű kiegészítések
    alasql.fn.IF = (c, a, b) => (c ? a : b);
    alasql.fn.IIF = (c, a, b) => (c ? a : b);
    alasql.fn.IFNULL = (a, b) => (a == null ? b : a);
  } catch (e) {}
}

const TYPEMAP = { INT: "INT", DECIMAL: "NUMBER", VARCHAR: "STRING", CHAR: "STRING" };

function freshDB(dsName) {
  const ds = DATASETS[dsName];
  const name = "db" + (++runCounter);
  const db = new alasql.Database(name);
  for (const [t, def] of Object.entries(ds.tables)) {
    db.exec(`CREATE TABLE ${t} (${def.cols.map(c => c[0] + " " + (TYPEMAP[c[1]] || "STRING")).join(", ")})`);
    db.tables[t].data = def.rows.map(r => { const o = {}; def.cols.forEach((c, i) => (o[c[0]] = r[i])); return o; });
  }
  return { db, name };
}
function dropDB(name) { try { delete alasql.databases[name]; } catch (e) {} }

function stripComments(sql) {
  return sql.replace(/--[^\n]*/g, " ").replace(/\/\*[\s\S]*?\*\//g, " ");
}
function splitStatements(sql) {
  const out = []; let cur = "", q = null;
  for (const ch of sql) {
    if (q) { cur += ch; if (ch === q) q = null; continue; }
    if (ch === "'" || ch === '"' || ch === "`") { q = ch; cur += ch; continue; }
    if (ch === ";") { if (cur.trim()) out.push(cur.trim()); cur = ""; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function isSelectLike(stmt) { return /^\s*(\(?\s*SELECT|WITH)\b/i.test(stmt); }

// Lefuttat egy (több utasításból álló) SQL-t friss adatbázison.
// Visszaad: {ok, error, rows (utolsó SELECT eredménye), cols, info[]}
function runSQL(dsName, sql, extraCheck) {
  if (!ENGINE_READY) return { ok: false, error: "Az SQL-motor még töltődik, vagy nem érhető el. Próbáld újra pár másodperc múlva." };
  const clean = stripComments(sql);
  const stmts = splitStatements(clean);
  if (!stmts.length) return { ok: false, error: "Üres lekérdezés. Írj be egy SQL-utasítást!" };
  const { db, name } = freshDB(dsName);
  const info = [];
  let rows = null, cols = null, stmtIdx = 0;
  try {
    for (const st of stmts) {
      stmtIdx++;
      const r = db.exec(st.replace(/`/g, ""));
      if (isSelectLike(st)) { rows = Array.isArray(r) ? r : []; }
      else if (/^\s*INSERT/i.test(st)) info.push(`${r} sor beszúrva.`);
      else if (/^\s*UPDATE/i.test(st)) info.push(`${r} sor módosítva.`);
      else if (/^\s*DELETE/i.test(st)) info.push(`${r} sor törölve.`);
      else if (/^\s*CREATE/i.test(st)) info.push(`Tábla létrehozva.`);
      else if (/^\s*DROP/i.test(st)) info.push(`Tábla törölve.`);
      else info.push("Utasítás végrehajtva.");
    }
    let checkRows = null;
    if (extraCheck) checkRows = db.exec(extraCheck);
    if (rows) cols = rows.length ? Object.keys(rows[0]) : [];
    dropDB(name);
    return { ok: true, rows, cols, info, checkRows, nStmts: stmts.length };
  } catch (e) {
    dropDB(name);
    return { ok: false, error: translateError(String(e && e.message || e)), raw: String(e && e.message || e), stmtIdx, nStmts: stmts.length };
  }
}

function translateError(m) {
  let t;
  if (/Parse error|Lexical error|Expecting|Unexpected/i.test(m)) {
    t = "Szintaktikai hiba: az SQL-motor nem érti a lekérdezést. Ellenőrizd a kulcsszavak sorrendjét (SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY – LIMIT), a vesszőket, a zárójeleket és az aposztrófokat.";
    const mm = m.match(/line \d+:\s*\n?([^\n]*)\n([- ]*\^)/);
    if (mm) t += `\n→ A hiba környéke: „${mm[1].trim().slice(0, 80)}”`;
  } else if (/Table .* does not exist|no such table|Cannot read properties of undefined \(reading 'data'\)/i.test(m)) {
    const n = (m.match(/Table "?([\wáéíóöőúüű]+)"?/i) || [])[1];
    t = `Nincs ilyen tábla${n ? `: „${n}”` : ""}. Nézd meg a táblák nevét az adatbázis-szerkezetnél (ékezet nélkül, kisbetűvel).`;
  } else if (/already exists/i.test(m)) {
    t = "Ilyen nevű tábla már létezik.";
  } else if (/Column .* not found|column/i.test(m)) {
    t = "Ismeretlen oszlopra hivatkozol. Ellenőrizd a mezőneveket!";
  } else if (/is not a function|Function .* not found|alasql\.fn/i.test(m)) {
    t = "Ismeretlen függvényt használtál. Ellenőrizd a függvény nevét (pl. COUNT, SUM, AVG, MIN, MAX, ROUND).";
  } else {
    t = "Hiba a lekérdezés futtatásakor.";
  }
  return t + `\n(Eredeti üzenet: ${m.split("\n")[0].slice(0, 160)})`;
}

// --- normalizálás és összehasonlítás ---
function normVal(v) {
  if (v === undefined || v === null) return "∅";
  if (typeof v === "number") return String(Math.round(v * 10000) / 10000);
  if (typeof v === "boolean") return v ? "1" : "0";
  const s = String(v).trim();
  if (/^-?\d+(\.\d+)?$/.test(s)) return String(Math.round(parseFloat(s) * 10000) / 10000);
  return s;
}
function rowKey(row) { return Object.values(row).map(normVal).sort().join("␟"); }

function compareResults(stud, exp, ordered) {
  // stud, exp: arrays of objects
  const sCols = stud.length ? Object.keys(stud[0]).length : null;
  const eCols = exp.length ? Object.keys(exp[0]).length : null;
  const sKeys = stud.map(rowKey), eKeys = exp.map(rowKey);
  const same = sKeys.length === eKeys.length && (ordered ? sKeys.every((k, i) => k === eKeys[i]) : sameMultiset(sKeys, eKeys));
  const sameUnordered = sKeys.length === eKeys.length && sameMultiset(sKeys, eKeys);
  return { same, sameUnordered, sCols, eCols, sN: stud.length, eN: exp.length, sKeys, eKeys };
}
function sameMultiset(a, b) {
  const m = new Map();
  for (const x of a) m.set(x, (m.get(x) || 0) + 1);
  for (const x of b) { const c = m.get(x); if (!c) return false; m.set(x, c - 1); }
  return true;
}

// --- ismeretlen azonosítók keresése ---
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function unknownIdentifiers(dsName, sql) {
  if (/CREATE\s+TABLE/i.test(sql)) return [];
  const ds = DATASETS[dsName];
  const known = new Set();
  for (const [t, def] of Object.entries(ds.tables)) { known.add(t); def.cols.forEach(c => known.add(c[0])); }
  let s = stripComments(sql).replace(/'[^']*'/g, " ").replace(/"[^"]*"/g, " ").replace(/`/g, "");
  const aliases = new Set();
  for (const m of s.matchAll(/\bAS\s+([A-Za-z_][\w]*)/gi)) aliases.add(m[1]);
  for (const t of Object.keys(ds.tables)) for (const m of s.matchAll(new RegExp("\\b" + t + "\\s+(?:AS\\s+)?([A-Za-z_]\\w*)", "gi"))) if (!KW_SET.has(m[1].toUpperCase())) aliases.add(m[1]);
  for (const m of s.matchAll(/\)\s*(?:AS\s+)?([A-Za-z_]\w*)/gi)) if (!KW_SET.has(m[1].toUpperCase())) aliases.add(m[1]);
  const words = s.match(/[A-Za-z_áéíóöőúüűÁÉÍÓÖŐÚÜŰ][\wáéíóöőúüűÁÉÍÓÖŐÚÜŰ]*/g) || [];
  const out = [], seen = new Set();
  const all = [...known];
  for (const w of words) {
    if (seen.has(w)) continue; seen.add(w);
    if (KW_SET.has(w.toUpperCase()) || known.has(w) || aliases.has(w)) continue;
    if (/^\d/.test(w)) continue;
    let sug = null;
    if (known.has(w.toLowerCase())) sug = w.toLowerCase();
    else {
      const base = w.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
      if (known.has(base)) sug = base;
      else { let best = 9; for (const k of all) { const d = lev(w.toLowerCase(), k); if (d < best) { best = d; sug = d <= 2 ? k : null; } } }
    }
    out.push({ w, sug });
  }
  return out;
}

// --- milyen szerkezeteket használt a diák? ---
const STRUCT_INFO = [
  [/\bSELECT\b/i, "SELECT … FROM", "bejárás: ciklus a tábla sorain"],
  [/\bWHERE\b/i, "WHERE", "elágazás a cikluson belül → kiválogatás tétele"],
  [/\bDISTINCT\b/i, "DISTINCT", "ismétlődések kiszűrése (halmazba gyűjtés)"],
  [/\bCOUNT\s*\(/i, "COUNT", "megszámlálás tétele"],
  [/\bSUM\s*\(/i, "SUM", "összegzés tétele"],
  [/\bAVG\s*\(/i, "AVG", "összegzés ÷ megszámlálás"],
  [/\b(MAX|MIN)\s*\(/i, "MIN / MAX", "minimum-/maximumkiválasztás tétele"],
  [/GROUP\s+BY/i, "GROUP BY", "csoportosítás: gyűjtés szótárba (kulcs → érték)"],
  [/\bHAVING\b/i, "HAVING", "elágazás a csoportokon (második ciklus)"],
  [/\bJOIN\b|FROM\s+\w+(\s+\w+)?\s*,\s*\w+/i, "JOIN / több tábla", "egymásba ágyazott ciklusok + egyezésvizsgálat"],
  [/LEFT\s+JOIN/i, "LEFT JOIN", "pár nélküli elemek megtartása (eldöntés: van-e párja?)"],
  [/\(\s*SELECT/i, "allekérdezés", "tételek összeépítése: egymás utáni ciklusok"],
  [/\bNOT\s+IN\b/i, "NOT IN", "eldöntés tagadása: nincs benne a listában"],
  [/\bIN\s*\(/i, "IN", "eldöntés / keresés egy listában"],
  [/ORDER\s+BY/i, "ORDER BY", "rendezés"],
  [/\b(LIMIT|TOP)\b/i, "LIMIT", "az első n elem kiválasztása"],
  [/\bCASE\b|\bIF\s*\(/i, "CASE / IF", "többágú elágazás (if–elif–else)"],
  [/\bUPDATE\b/i, "UPDATE", "ciklus + elágazás + értékadás"],
  [/\bDELETE\b/i, "DELETE", "elemek eltávolítása feltétel szerint"],
  [/\bINSERT\b/i, "INSERT", "új elem hozzáfűzése (append)"],
  [/CREATE\s+TABLE/i, "CREATE TABLE", "adatszerkezet (rekordtípus) definiálása"]
];
function usedStructures(sql) {
  const s = stripComments(sql).replace(/'[^']*'/g, "''");
  const out = [];
  for (const [re, name, desc] of STRUCT_INFO) if (re.test(s)) out.push({ name, desc });
  return out;
}

// --- teljes értékelés egy feladatra ---
// Visszaad: {correct, msgs[], warn[], res (diák futás), exp}
function gradeTask(task, sql) {
  const msgs = [], warn = [];
  const dbn = task.db;
  if (!sql || !sql.trim()) return { correct: false, msgs: ["Még nem írtál semmit."], warn };
  const unk = unknownIdentifiers(dbn, sql);
  for (const u of unk) warn.push(`Ismeretlen név: <code>${esc(u.w)}</code>${u.sug ? ` – talán erre gondoltál: <code>${esc(u.sug)}</code>?` : " – elírás, vagy hiányzik előle egy kulcsszó / aposztróf?"}`);
  const res = runSQL(dbn, sql, task.check);
  if (!res.ok) { msgs.push(esc(res.error).replace(/\n/g, "<br>")); return { correct: false, msgs, warn, res }; }
  const exp = runSQL(dbn, task.sol, task.check);
  const fallback = (typeof EXPECTED !== "undefined" && EXPECTED[task.id]) ? EXPECTED[task.id].map(r => Object.assign({}, r)) : null;
  if (!exp.ok && !fallback) { msgs.push("Belső hiba a mintamegoldásban – szólj a tanárnak! " + esc(exp.error)); return { correct: false, msgs, warn, res }; }
  let sRows, eRows;
  if (task.check) { sRows = res.checkRows || []; eRows = exp.ok ? (exp.checkRows || []) : fallback; }
  else {
    if (!res.rows) { msgs.push("A feladat lekérdezést (SELECT) vár – a te utasításod nem adott vissza eredménytáblát."); return { correct: false, msgs, warn, res }; }
    sRows = res.rows; eRows = exp.ok ? exp.rows : fallback;
  }
  const c = compareResults(sRows, eRows, task.ord);
  // kötelező elemek
  const mustFail = [];
  for (const [re, m] of task.must || []) if (!re.test(stripComments(sql))) mustFail.push(m);
  // undefined oszlop?
  if (sRows.length) {
    const ks = Object.keys(sRows[0]);
    for (const k of ks) if (sRows.every(r => r[k] === undefined)) warn.push(`Az <code>${esc(k)}</code> oszlop minden értéke üres – valószínűleg elírtad a mező nevét.`);
  }
  if (c.same && !mustFail.length) return { correct: true, msgs, warn, res, exp };
  if (c.same && mustFail.length) { mustFail.forEach(m => msgs.push("Az eredmény jó, de: " + esc(m))); return { correct: false, msgs, warn, res, exp, partial: true }; }
  mustFail.forEach(m => msgs.push(esc(m)));
  if (task.check) {
    msgs.push("A módosítás után a tábla nem a várt állapotban van.");
    if (c.sN !== c.eN) msgs.push(`Az ellenőrző lekérdezés ${c.sN} sort adott, a várt ${c.eN} sor helyett. ${c.sN > c.eN ? "Kevesebbet töröltél / többet szúrtál be, mint kellett?" : "Túl sokat töröltél? Nézd meg a WHERE feltételt!"}`);
    else msgs.push("A sorok száma stimmel, de egyes értékek eltérnek. Ellenőrizd a SET kifejezést és a WHERE feltételt (melyik sorokra vonatkozik?).");
    return { correct: false, msgs, warn, res, exp };
  }
  if (c.sCols != null && c.eCols != null && c.sCols !== c.eCols) {
    if (/SELECT\s+\*/i.test(sql) && c.eCols < c.sCols) msgs.push(`A <code>*</code> minden oszlopot kiír, de a feladat csak ${c.eCols} oszlopot kér. Sorold fel csak a kért mezőket!`);
    else if (c.sCols > c.eCols) msgs.push(`Túl sok oszlop: ${c.sCols} oszlopot adtál vissza, a feladat ${c.eCols} oszlopot kér. Csak a kért mezők jelenjenek meg!`);
    else msgs.push(`Túl kevés oszlop: ${c.sCols} oszlopot adtál vissza, a feladat ${c.eCols} oszlopot kér. Hiányzik egy mező? (Ha két azonos nevű mezőt kérsz le, adj nekik különböző nevet AS-sel.)`);
  }
  if (c.sameUnordered && task.ord) msgs.push("A sorok jók, de a <b>sorrend</b> nem. Ellenőrizd az ORDER BY-t: jó mező szerint rendezel? ASC vagy DESC? Több szempont esetén jó a sorrendjük?");
  else if (c.sN !== c.eN) {
    if (c.eN === 1 && c.sN > 1) msgs.push(`A feladat <b>egyetlen</b> eredménysort vár, te ${c.sN} sort kaptál. Kell összesítő függvény (COUNT, SUM, MAX…) vagy LIMIT?`);
    else if (c.sN > c.eN * 4 && c.sN > 60) msgs.push(`Nagyon sok sort kaptál (${c.sN}). Ha több táblát használsz, kimaradt a kapcsolófeltétel (ON … = …)? Ilyenkor minden sor minden sorral párosul.`);
    else if (c.sN > c.eN) msgs.push(`Túl sok sor: ${c.sN} sort kaptál, de kevesebb kellene. Hiányzik vagy túl engedékeny a szűrés (WHERE / HAVING)? Kell DISTINCT vagy GROUP BY? <br>Tipp: határesetek – &lt; vagy &lt;=? AND vagy OR?`);
    else if (c.sN === 0) msgs.push("Az eredmény üres. Túl szigorú vagy hibás a feltétel? Szöveges értéknél pontosan írtad (kis-/nagybetű, ékezet)? NULL-t <code>IS NULL</code>-lal kell vizsgálni.");
    else msgs.push(`Túl kevés sor: ${c.sN} sort kaptál, de több kellene. Túl szigorú a feltétel? (AND helyett OR? &gt; helyett &gt;=? LIMIT feleslegesen?)`);
  } else if (!c.sameUnordered && (c.sCols === c.eCols || c.sCols == null)) {
    const eSet = new Set(c.eKeys);
    const badIdx = c.sKeys.findIndex(k => !eSet.has(k));
    let near = false;
    if (badIdx >= 0) {
      const sv = Object.values(sRows[badIdx]).filter(v => typeof v === "number");
      const ev = eRows.flatMap(r => Object.values(r)).filter(v => typeof v === "number");
      near = sv.some(x => ev.some(y => Math.abs(x - y) > 0.00005 && Math.abs(x - y) < 1));
    }
    msgs.push(`A sorok száma jó (${c.sN}), de az értékek nem egyeznek.` + (badIdx >= 0 ? ` Például ez a sorod nem szerepel a várt eredményben: <code>${esc(Object.values(sRows[badIdx]).map(v => v == null ? "NULL" : v).join(" | "))}</code>` : ""));
    if (near) msgs.push("Az eltérés kicsi – kerekítési probléma? Nézd meg, hány tizedesre kell kerekíteni (ROUND).");
    else msgs.push("Jó mezőket írsz ki? Jó a számítás / a szűrési feltétel / a csoportosítás?");
  }
  if (!msgs.length) msgs.push("Az eredmény eltér a várttól.");
  return { correct: false, msgs, warn, res, exp };
}

// --- eredménytábla HTML ---
function resultHTML(res, max = 60) {
  if (!res) return "";
  if (!res.ok) return `<div class="err">${esc(res.error).replace(/\n/g, "<br>")}</div>`;
  let h = "";
  if (res.info && res.info.length) h += `<div class="okbox small">${res.info.map(esc).join(" ")}</div>`;
  const rows = res.rows;
  if (!rows) return h || `<div class="okbox small">Kész.</div>`;
  if (!rows.length) return h + `<div class="res"><div class="cnt">Az eredmény üres (0 sor).</div></div>`;
  const cols = Object.keys(rows[0]);
  h += `<div class="res"><table><tr>${cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr>`;
  for (const r of rows.slice(0, max)) h += `<tr>${cols.map(c => r[c] == null ? `<td class="null">NULL</td>` : `<td>${esc(typeof r[c] === "number" ? Math.round(r[c] * 10000) / 10000 : r[c])}</td>`).join("")}</tr>`;
  h += `</table><div class="cnt">${rows.length} sor${rows.length > max ? ` (az első ${max} látszik)` : ""}</div></div>`;
  return h;
}

// --- szintaxiskiemelés (megjelenítéshez) ---
function hl(sql) {
  let s = esc(sql);
  s = s.replace(/(--[^\n]*)/g, '<span class="cmt">$1</span>');
  s = s.replace(/(&#39;[^&]*?&#39;)/g, '<span class="str">$1</span>');
  s = s.replace(/(?<![#\w.])(\d+(?:\.\d+)?)\b(?!;)/g, '<span class="num">$1</span>');
  s = s.replace(/\b(SELECT|FROM|WHERE|AND|OR|NOT|AS|DISTINCT|ORDER|BY|GROUP|HAVING|LIMIT|TOP|ASC|DESC|JOIN|INNER|LEFT|RIGHT|OUTER|ON|IN|IS|NULL|LIKE|BETWEEN|CASE|WHEN|THEN|ELSE|END|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|DROP|EXISTS)\b/gi, '<span class="kw">$1</span>');
  s = s.replace(/\b(COUNT|SUM|AVG|MIN|MAX|ROUND|IF|YEAR|LENGTH|UPPER|LOWER)\s*\(/gi, '<span class="fn">$1</span>(');
  return s;
}

// --- motor-önellenőrzés: minden mintamegoldás lefut-e, és egyezik-e a SQLite-tal ellenőrzött eredménnyel ---
function allTasks() {
  const t = [];
  for (const m of MODULES) { m.ex.forEach(e => t.push(e)); m.test.sql.forEach(e => t.push(e)); }
  for (const x of EXAMS) x.tasks.forEach(e => t.push({ ...e, db: x.db }));
  return t;
}
function engineSelfTest() {
  const out = { ok: 0, bad: [] };
  for (const t of allTasks()) {
    const r = runSQL(t.db, t.sol, t.check);
    if (!r.ok) { out.bad.push({ id: t.id, why: "hiba: " + r.error.split("\n")[0], fallback: true }); continue; }
    const rows = t.check ? (r.checkRows || []) : (r.rows || []);
    const exp = (EXPECTED[t.id] || []).map(a => Object.assign({}, a));
    const c = compareResults(rows, exp, t.ord);
    if (c.same) out.ok++;
    else out.bad.push({ id: t.id, why: `eltérés: ${c.sN} sor a várt ${c.eN} helyett`, sample: rows.slice(0, 3) });
  }
  return out;
}
