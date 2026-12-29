// ===== ÁBRÁK ÉS ANIMÁLT MAGYARÁZÓ „VIDEÓK” =====

function erDiagram(dsName) {
  const ds = DATASETS[dsName];
  const tabs = Object.entries(ds.tables);
  const W = 210, gap = 70, lh = 22, head = 34;
  const pos = {}; let x = 10;
  // sorrend: a kapcsolótábla középre kerüljön
  let order = tabs.map(t => t[0]);
  if (dsName === "konyvtar") order = ["olvasok", "kolcsonzes", "konyvek"];
  if (dsName === "verseny") order = ["futok", "eredmenyek", "versenyek"];
  if (dsName === "mozi") order = ["rendezok", "filmek"];
  let maxH = 0, svg = "";
  for (const t of order) {
    const def = ds.tables[t]; const h = head + def.cols.length * lh + 10;
    pos[t] = { x, y: 10, h, cols: def.cols }; maxH = Math.max(maxH, h); x += W + gap;
  }
  const totalW = x - gap + 10;
  // vonalak
  for (const t of order) {
    pos[t].cols.forEach((c, i) => {
      if (c[3] && c[3].startsWith("FK:")) {
        const [rt, rc] = c[3].slice(3).split(".");
        const a = pos[t], b = pos[rt]; if (!b) return;
        const ri = b.cols.findIndex(cc => cc[0] === rc);
        const y1 = a.y + head + i * lh + 14, y2 = b.y + head + ri * lh + 14;
        const left = b.x < a.x;
        const x1 = left ? a.x : a.x + W, x2 = left ? b.x + W : b.x;
        const mx = (x1 + x2) / 2;
        svg += `<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}" fill="none" stroke="#e8643c" stroke-width="2"/>`;
        svg += `<text x="${x1 + (left ? -12 : 6)}" y="${y1 - 4}" font-size="13" fill="#e8643c" font-weight="800">N</text>`;
        svg += `<text x="${x2 + (left ? 4 : -12)}" y="${y2 - 4}" font-size="13" fill="#e8643c" font-weight="800">1</text>`;
      }
    });
  }
  for (const t of order) {
    const p = pos[t];
    svg += `<g><rect x="${p.x}" y="${p.y}" width="${W}" height="${p.h}" rx="10" fill="#fff" stroke="#16203a" stroke-width="1.5"/>
      <rect x="${p.x}" y="${p.y}" width="${W}" height="${head - 4}" rx="10" fill="#16203a"/><rect x="${p.x}" y="${p.y + 16}" width="${W}" height="${head - 20}" fill="#16203a"/>
      <text x="${p.x + 12}" y="${p.y + 21}" fill="#fff" font-weight="900" font-size="15" font-family="JetBrains Mono,monospace">${t}</text>`;
    p.cols.forEach((c, i) => {
      const y = p.y + head + i * lh + 15;
      const pk = c[3] === "PK", fk = c[3] && c[3].startsWith("FK");
      svg += `<text x="${p.x + 12}" y="${y}" font-size="13" font-family="JetBrains Mono,monospace" fill="${pk ? "#13866f" : fk ? "#e8643c" : "#1d2433"}" font-weight="${pk || fk ? 800 : 500}">${pk ? "🔑 " : fk ? "🔗 " : ""}${c[0]}</text>
        <text x="${p.x + W - 10}" y="${y}" font-size="11" text-anchor="end" fill="#8a8f9c" font-family="JetBrains Mono,monospace">${c[1]}</text>`;
    });
    svg += `</g>`;
  }
  return `<svg viewBox="0 0 ${totalW} ${maxH + 20}" width="${totalW}" role="img" aria-label="Adatbázis-szerkezet">${svg}</svg>
  <div class="small muted">🔑 elsődleges kulcs &nbsp; 🔗 idegen kulcs &nbsp; <span style="color:#e8643c;font-weight:800">1 — N</span> kapcsolat</div>`;
}

function diagramAnatomy() {
  const rows = DATASETS.iskola.tables.diakok.rows.slice(0, 4);
  const cols = ["id", "nev", "osztaly", "varos"];
  const cw = [50, 150, 80, 120], x0 = 30, y0 = 50, rh = 30;
  let s = "", x = x0;
  cols.forEach((c, i) => { s += `<rect x="${x}" y="${y0}" width="${cw[i]}" height="${rh}" fill="${i === 3 ? "#ffe3d6" : "#f1ece0"}" stroke="#cfc6b3"/><text x="${x + 8}" y="${y0 + 20}" font-family="JetBrains Mono" font-size="13" font-weight="800">${c}</text>`; x += cw[i]; });
  rows.forEach((r, ri) => {
    let x = x0; const y = y0 + rh * (ri + 1);
    [r[0], r[1], r[2], r[5]].forEach((v, i) => {
      const fill = ri === 1 ? "#dff4ee" : i === 3 ? "#fff1ea" : "#fff";
      s += `<rect x="${x}" y="${y}" width="${cw[i]}" height="${rh}" fill="${fill}" stroke="#cfc6b3"/><text x="${x + 8}" y="${y + 20}" font-size="13" ${ri === 2 && i === 3 ? 'font-weight="900" fill="#2f6fdb"' : ""}>${v}</text>`; x += cw[i];
    });
  });
  const tw = cw.reduce((a, b) => a + b, 0);
  s += `<text x="${x0}" y="30" font-size="15" font-weight="900">diakok <tspan font-weight="500" fill="#5d6577">← tábla</tspan></text>`;
  s += `<path d="M${x0 + tw + 10},${y0 + rh * 2 + 15} l40,0" stroke="#13866f" stroke-width="2"/><text x="${x0 + tw + 56}" y="${y0 + rh * 2 + 20}" font-size="14" fill="#13866f" font-weight="800">rekord (sor)</text>`;
  s += `<path d="M${x0 + tw - 60},${y0 + rh * 5 + 8} l0,24" stroke="#e8643c" stroke-width="2"/><text x="${x0 + tw - 110}" y="${y0 + rh * 5 + 48}" font-size="14" fill="#e8643c" font-weight="800">mező (oszlop)</text>`;
  s += `<path d="M${x0 + tw + 10},${y0 + rh * 3 + 15} l40,25" stroke="#2f6fdb" stroke-width="2"/><text x="${x0 + tw + 56}" y="${y0 + rh * 3 + 48}" font-size="14" fill="#2f6fdb" font-weight="800">mezőérték</text>`;
  s += `<path d="M${x0 + 25},${y0 + rh * 5 + 8} l0,24" stroke="#5d6577" stroke-width="2"/><text x="${x0}" y="${y0 + rh * 5 + 48}" font-size="14" fill="#5d6577" font-weight="800">elsődleges kulcs</text>`;
  return `<svg viewBox="0 0 640 290" width="640">${s}</svg>`;
}

function diagramOrder() {
  const st = [["SELECT", "mit írjunk ki?", "5."], ["FROM / JOIN", "melyik tábla(ák)ból?", "1."], ["WHERE", "mely sorok?", "2."], ["GROUP BY", "milyen csoportok?", "3."], ["HAVING", "mely csoportok?", "4."], ["ORDER BY", "milyen sorrend?", "6."], ["LIMIT", "hány sor?", "7."]];
  let s = "";
  st.forEach((v, i) => {
    const x = 10 + i * 128;
    s += `<rect x="${x}" y="20" width="118" height="78" rx="12" fill="${i === 0 ? "#16203a" : "#fff"}" stroke="#16203a" stroke-width="1.5"/>
    <text x="${x + 59}" y="48" text-anchor="middle" font-family="JetBrains Mono" font-weight="900" font-size="13.5" fill="${i === 0 ? "#ffb38f" : "#16203a"}">${v[0]}</text>
    <text x="${x + 59}" y="72" text-anchor="middle" font-size="12" fill="${i === 0 ? "#cfd6ea" : "#5d6577"}">${v[1]}</text>
    <circle cx="${x + 59}" cy="122" r="14" fill="#e8643c"/><text x="${x + 59}" y="127" text-anchor="middle" font-size="12.5" fill="#fff" font-weight="900">${v[2]}</text>`;
    if (i < st.length - 1) s += `<path d="M${x + 118},59 l10,0" stroke="#16203a" stroke-width="2"/>`;
  });
  s += `<text x="10" y="12" font-size="12.5" fill="#5d6577" font-weight="800">ÍRÁSI SORREND →</text><text x="10" y="160" font-size="12.5" fill="#e8643c" font-weight="800">● a végrehajtás (kiértékelés) sorrendje: előbb FROM, WHERE…, a SELECT csak az 5. lépés!</text>`;
  return `<svg viewBox="0 0 910 170" width="910">${s}</svg>`;
}

function diagramVenn() {
  const one = (x, title, fillL, fillI, fillR, sub) => `
    <g transform="translate(${x},0)">
    <text x="110" y="22" text-anchor="middle" font-weight="900" font-family="JetBrains Mono" font-size="14">${title}</text>
    <circle cx="80" cy="95" r="58" fill="${fillL}" stroke="#16203a" stroke-width="1.5" fill-opacity=".85"/>
    <circle cx="140" cy="95" r="58" fill="${fillR}" stroke="#16203a" stroke-width="1.5" fill-opacity=".85"/>
    <path d="M110,45 A58,58 0 0,1 110,145 A58,58 0 0,1 110,45" fill="${fillI}" stroke="#16203a" stroke-width="1.5"/>
    <text x="55" y="100" font-size="13" font-weight="800">diakok</text><text x="140" y="100" font-size="13" font-weight="800">jegyek</text>
    <text x="110" y="175" text-anchor="middle" font-size="12.5" fill="#5d6577">${sub}</text></g>`;
  return `<svg viewBox="0 0 700 190" width="700">
  ${one(0, "INNER JOIN", "#fff", "#e8643c", "#fff", "csak a párosítható sorok")}
  ${one(235, "LEFT JOIN", "#ffb38f", "#e8643c", "#fff", "minden diák, pár nélkül is (NULL)")}
  ${one(470, "LEFT JOIN … IS NULL", "#ffb38f", "#fff", "#fff", "csak akiknek NINCS párja")}</svg>`;
}

function renderDiagram(el) {
  const d = el.dataset.d;
  try {
    if (d === "anatomy") el.innerHTML = diagramAnatomy();
    else if (d === "order") el.innerHTML = diagramOrder();
    else if (d === "venn") el.innerHTML = diagramVenn();
    else if (d.startsWith("er:")) el.innerHTML = erDiagram(d.slice(3));
  } catch (e) { el.textContent = "(ábra nem jeleníthető meg)"; }
}

// ---------- VIDEÓ-LEJÁTSZÓ ----------
function vTable(cols, rows, cls = [], extra = "") {
  return `<table class="vt">${extra}<tr>${cols.map(c => `<th>${c}</th>`).join("")}</tr>${rows.map((r, i) => `<tr class="${cls[i] || ""}">${r.map(v => `<td>${v == null ? "NULL" : v}</td>`).join("")}</tr>`).join("")}</table>`;
}
function vCode(lines, on) { return `<div class="vcode">${lines.map((l, i) => i === on ? `<span class="on">${esc(l)}</span>` : esc(l)).join("\n")}</div>`; }

const VIDEOS = {
  loop: {
    title: "A WHERE egy ciklus elágazással", build() {
      const D = DATASETS.iskola.tables.diakok.rows.slice(0, 8).map(r => [r[1], r[6]]);
      const code = ["eredmeny = []", "for sor in diakok:", "    if sor.atlag >= 4.0:", "        eredmeny.append(sor.nev)"];
      const sc = [];
      const q = `<div class="vcode">SELECT nev FROM diakok\nWHERE atlag &gt;= 4.0;</div>`;
      sc.push({ cap: "Ez az SQL-lekérdezés azoknak a nevét adja, akiknek az átlaga legalább 4,0. Nézzük meg, mit csinál „belül” a gép!", html: `<div class="vflex">${q}${vCode(code, -1)}</div>` });
      const out = [];
      D.forEach((r, i) => {
        const ok = r[1] >= 4.0;
        if (ok) out.push(r[0]);
        const cls = D.map((_, j) => j === i ? (ok ? "hl" : "cur") : "");
        sc.push({ cap: `${i + 1}. sor: ${r[0]}, átlag ${r[1]} → ${r[1]} ≥ 4.0 ${ok ? "IGAZ ✔ – bekerül az eredménybe" : "HAMIS ✘ – kimarad"}.`,
          html: `<div class="vflex">${vTable(["nev", "atlag"], D, cls)}<div>${vCode(code, ok ? 3 : 2)}<div style="margin-top:10px"><b>eredmeny</b> = [${out.map(x => `'${x}'`).join(", ")}]</div></div></div>` });
      });
      sc.push({ cap: "Kész! A WHERE = elágazás egy cikluson belül. Ez a programozásból ismert KIVÁLOGATÁS tétele. SQL-ben a ciklust nem kell megírnod – az adatbázis-kezelő elvégzi.", html: `<div class="vflex">${vTable(["nev", "atlag"], D, D.map(r => r[1] >= 4 ? "hl" : "dim"))}<div>${vCode(code, -1)}<div style="margin-top:10px"><b>eredmeny</b> = [${out.map(x => `'${x}'`).join(", ")}]</div></div></div>` });
      return sc;
    }
  },
  sum: {
    title: "Megszámlálás, összegzés, maximum – egyetlen bejárással", build() {
      const D = DATASETS.konyvtar.tables.konyvek.rows.slice(0, 7).map(r => [r[1], r[6]]);
      const sc = []; let db = 0, s = 0, mx = null;
      const code = ["db = 0; osszeg = 0; maximum = None", "for k in konyvek:", "    db += 1                  # COUNT(*)", "    osszeg += k.ar           # SUM(ar)", "    if maximum is None or k.ar > maximum:", "        maximum = k.ar       # MAX(ar)"];
      const vars = () => `<div><span class="vvar">COUNT(*) = <b>${db}</b></span><span class="vvar">SUM(ar) = <b>${s}</b></span><span class="vvar">MAX(ar) = <b>${mx ?? "–"}</b></span><span class="vvar">AVG(ar) = <b>${db ? Math.round(s / db) : "–"}</b></span></div>`;
      sc.push({ cap: "SELECT COUNT(*), SUM(ar), MAX(ar), AVG(ar) FROM konyvek – négy programozási tétel egyszerre. Kövessük a változókat!", html: `<div class="vflex">${vTable(["cim", "ar"], D)}${vCode(code, 0)}</div>${vars()}` });
      D.forEach((r, i) => {
        db++; s += r[1]; const nm = mx == null || r[1] > mx; if (nm) mx = r[1];
        sc.push({ cap: `${r[0]}: db → ${db}, összeg → ${s}${nm ? `, ÚJ MAXIMUM: ${r[1]}` : `, a maximum marad ${mx}`}.`, html: `<div class="vflex">${vTable(["cim", "ar"], D, D.map((_, j) => j === i ? "cur" : j < i ? "hl" : ""))}${vCode(code, nm ? 5 : 3)}</div>${vars()}` });
      });
      sc.push({ cap: `Vége: ${db} könyv, összesen ${s} Ft, a legdrágább ${mx} Ft, az átlag = összeg ÷ darab ≈ ${Math.round(s / db)} Ft. Az aggregáló függvények SOK sorból EGY értéket csinálnak.`, html: `<div class="vflex">${vTable(["cim", "ar"], D, D.map(() => "hl"))}${vCode(code, -1)}</div>${vars()}` });
      return sc;
    }
  },
  pipeline: {
    title: "Egy lekérdezés útja: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY", build() {
      const D = DATASETS.iskola.tables.diakok.rows.slice(0, 12).map(r => [r[1], r[2], r[6]]);
      const steps = ["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY"];
      const bar = k => `<div class="vstep">${steps.map((s, i) => `<span class="${i === k ? "on" : i < k ? "done" : ""}">${s}</span>`).join("")}</div>`;
      const q = `<div class="vcode">SELECT osztaly, COUNT(*) AS db
FROM diakok
WHERE atlag &gt;= 3.5
GROUP BY osztaly
HAVING COUNT(*) &gt;= 2
ORDER BY db DESC;</div>`;
      const keep = D.map(r => r[2] >= 3.5);
      const groups = [...new Set(D.filter((r, i) => keep[i]).map(r => r[1]))];
      const gi = c => "g" + (groups.indexOf(c) % 5 + 1);
      const cnt = {}; D.forEach((r, i) => { if (keep[i]) cnt[r[1]] = (cnt[r[1]] || 0) + 1; });
      const sc = [];
      sc.push({ cap: "A lekérdezés (12 diákból álló mintán). Figyeld meg: a gép NEM abban a sorrendben hajtja végre, ahogy leírtuk!", html: `${bar(-1)}<div class="vflex">${q}</div>` });
      sc.push({ cap: "1. FROM: először veszi a táblát – az összes sort.", html: `${bar(0)}<div class="vflex">${vTable(["nev", "osztaly", "atlag"], D)}${q}</div>` });
      sc.push({ cap: "2. WHERE atlag >= 3.5: a feltételnek nem megfelelő sorok kiesnek (áthúzva).", html: `${bar(1)}<div class="vflex">${vTable(["nev", "osztaly", "atlag"], D, keep.map(k => k ? "" : "dim"))}${q}</div>` });
      sc.push({ cap: "3. GROUP BY osztaly: a megmaradt sorok osztály szerint csoportokba kerülnek (színek = csoportok).", html: `${bar(2)}<div class="vflex">${vTable(["nev", "osztaly", "atlag"], D, D.map((r, i) => keep[i] ? gi(r[1]) : "dim"))}<div>${groups.map(g => `<span class="vvar">${g}: <b>${cnt[g]}</b> fő</span>`).join("")}</div></div>` });
      const hv = groups.filter(g => cnt[g] >= 2);
      sc.push({ cap: `4. HAVING COUNT(*) >= 2: azok a CSOPORTOK maradnak, ahol legalább 2 fő van. ${groups.filter(g => cnt[g] < 2).join(", ") || "Egyik sem"} kiesik.`, html: `${bar(3)}<div>${groups.map(g => `<span class="vvar" style="${cnt[g] < 2 ? "opacity:.3;text-decoration:line-through" : ""}">${g}: <b>${cnt[g]}</b> fő</span>`).join("")}</div>` });
      const res = hv.map(g => [g, cnt[g]]);
      sc.push({ cap: "5. SELECT: csak most dől el, mely oszlopok jelennek meg: osztaly és COUNT(*) AS db.", html: `${bar(4)}${vTable(["osztaly", "db"], res)}` });
      const sorted = res.slice().sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
      sc.push({ cap: "6. ORDER BY db DESC: végül rendez. Ezért lehet az ORDER BY-ban a SELECT-ben adott álnevet (db) használni, a WHERE-ben viszont nem!", html: `${bar(5)}${vTable(["osztaly", "db"], sorted, sorted.map(() => "hl"))}` });
      return sc;
    }
  },
  join: {
    title: "Hogyan működik a JOIN?", build() {
      const Dk = [[1, "Kovács Anna"], [2, "Nagy Bence"], [3, "Szabó Csilla"], [16, "Oláh Péter"]];
      const J = DATASETS.iskola.tables.jegyek.rows.filter(r => [1, 2, 3].includes(r[1])).slice(0, 6).map(r => [r[1], r[2], r[3]]);
      const code = ["for d in diakok:", "    for j in jegyek:", "        if d.id == j.diakid:", "            print(d.nev, j.tantargy, j.jegy)"];
      const sc = []; const out = [];
      sc.push({ cap: "Két tábla: diakok és jegyek. A jegyek.diakid megmondja, melyik diákhoz tartozik a jegy. Cél: SELECT d.nev, j.tantargy, j.jegy FROM diakok d JOIN jegyek j ON d.id = j.diakid", html: `<div class="vflex">${vTable(["id", "nev"], Dk)}${vTable(["diakid", "tantargy", "jegy"], J)}</div>` });
      J.forEach((j, i) => {
        const di = Dk.findIndex(d => d[0] === j[0]);
        out.push([Dk[di][1], j[1], j[2]]);
        sc.push({ cap: `A(z) ${i + 1}. jegy diakid-je ${j[0]} → a diakok táblában az id = ${j[0]} sor: ${Dk[di][1]}. A párosított sor bekerül az eredménybe.`,
          html: `<div class="vflex">${vTable(["id", "nev"], Dk, Dk.map((_, k) => k === di ? "hl" : ""))}${vTable(["diakid", "tantargy", "jegy"], J, J.map((_, k) => k === i ? "cur" : ""))}<div>${vCode(code, 3)}${vTable(["nev", "tantargy", "jegy"], out)}</div></div>` });
      });
      sc.push({ cap: "Oláh Péternek (id 16) nincs jegye, ezért az INNER JOIN eredményében NEM szerepel. Ez egymásba ágyazott ciklus + elágazás.", html: `<div class="vflex">${vTable(["id", "nev"], Dk, Dk.map((d) => d[0] === 16 ? "dim" : "hl"))}${vTable(["nev", "tantargy", "jegy"], out)}</div>` });
      const outL = out.concat([["Oláh Péter", null, null]]);
      sc.push({ cap: "LEFT JOIN: a bal oldali tábla MINDEN sora megmarad. Akinek nincs párja, annál a jegyek mezői NULL-ok. WHERE j.diakid IS NULL → csak a pár nélküliek.", html: `<div class="vflex">${vTable(["nev", "tantargy", "jegy"], outL, outL.map((r) => r[1] == null ? "g4" : ""))}<div class="vcode">SELECT d.nev FROM diakok d
LEFT JOIN jegyek j ON d.id = j.diakid
WHERE j.diakid IS NULL;</div></div>` });
      return sc;
    }
  },
  sub: {
    title: "Allekérdezés: előbb a belső, aztán a külső", build() {
      const D = DATASETS.iskola.tables.diakok.rows.slice(0, 8).map(r => [r[1], r[6]]);
      const avg = Math.round(D.reduce((a, r) => a + r[1], 0) / D.length * 1000) / 1000;
      const sc = [];
      const q = (h) => `<div class="vcode">SELECT nev, atlag FROM diakok
WHERE atlag &gt; ${h ? `<span class="on">(SELECT AVG(atlag) FROM diakok)</span>` : "(SELECT AVG(atlag) FROM diakok)"};</div>`;
      sc.push({ cap: "Kik az átlagnál jobbak? Az átlagot nem írhatjuk be kézzel – egy belső lekérdezés számolja ki (8 diákos mintán).", html: `<div class="vflex">${q(false)}</div>` });
      sc.push({ cap: `1. lépés – a BELSŐ lekérdezés fut le: AVG(atlag) = (${D.map(r => r[1]).join(" + ")}) / ${D.length} = ${avg}`, html: `<div class="vflex">${vTable(["nev", "atlag"], D, D.map(() => "g1"))}${q(true)}</div><span class="vvar">AVG(atlag) = <b>${avg}</b></span>` });
      sc.push({ cap: `2. lépés – az eredmény behelyettesítődik: WHERE atlag > ${avg}`, html: `<div class="vcode">SELECT nev, atlag FROM diakok\nWHERE atlag &gt; <span class="on">${avg}</span>;</div>` });
      sc.push({ cap: "3. lépés – a KÜLSŐ lekérdezés szűr (kiválogatás). Két EGYMÁS UTÁNI ciklus: előbb összegzés, utána kiválogatás – tételek összeépítése.", html: `<div class="vflex">${vTable(["nev", "atlag"], D, D.map(r => r[1] > avg ? "hl" : "dim"))}<div class="vcode">atl = sum(...) / len(...)   # belső
for s in diakok:            # külső
    if s.atlag &gt; atl:
        print(s.nev, s.atlag)</div></div>` });
      return sc;
    }
  }
};

function mountVideo(el) {
  const v = VIDEOS[el.dataset.v]; if (!v) return;
  let scenes; try { scenes = v.build(); } catch (e) { el.textContent = "(animáció nem tölthető be)"; return; }
  let i = 0, timer = null, speed = 1;
  el.innerHTML = `<div class="vh"><span class="tag">▶ ANIMÁCIÓ</span>${esc(v.title)}</div><div class="stage"></div><div class="cap"></div>
  <div class="ctl"><button data-a="prev" title="Előző">⏮</button><button data-a="play">▶ Lejátszás</button><button data-a="next" title="Következő">⏭</button>
  <div class="pbar"><i style="width:0"></i></div><span class="sc"></span><button data-a="speed" title="Sebesség">1×</button></div>`;
  const stage = $(".stage", el), cap = $(".cap", el), bar = $(".pbar i", el), scn = $(".sc", el), playB = $('[data-a="play"]', el);
  const show = () => { stage.innerHTML = scenes[i].html; cap.textContent = scenes[i].cap; bar.style.width = ((i + 1) / scenes.length * 100) + "%"; scn.textContent = `${i + 1}/${scenes.length}`; };
  const stop = () => { clearInterval(timer); timer = null; playB.textContent = "▶ Lejátszás"; };
  const play = () => {
    if (i >= scenes.length - 1) { i = 0; show(); }
    playB.textContent = "⏸ Szünet";
    timer = setInterval(() => { if (i < scenes.length - 1) { i++; show(); } else stop(); }, 3600 / speed);
  };
  el.addEventListener("click", e => {
    const a = e.target.closest("button")?.dataset.a; if (!a) return;
    if (a === "play") timer ? stop() : play();
    if (a === "next" && i < scenes.length - 1) { stop(); i++; show(); }
    if (a === "prev" && i > 0) { stop(); i--; show(); }
    if (a === "speed") { speed = speed === 1 ? 1.6 : speed === 1.6 ? 0.6 : 1; e.target.textContent = speed + "×"; if (timer) { stop(); play(); } }
  });
  show();
}
