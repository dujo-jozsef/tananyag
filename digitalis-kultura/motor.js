{
const T = window.TANANYAG, app = document.getElementById('app'), KULCS = 'digkult' + T.ev;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
let H = { kesz: {}, teszt: {} };
try { H = Object.assign(H, JSON.parse(localStorage.getItem(KULCS) || '{}')); } catch {}
const ment = () => { try { localStorage.setItem(KULCS, JSON.stringify(H)); } catch {} };
const L = []; T.fejezetek.forEach((f, fi) => f.leckek.forEach(l => L.push(Object.assign(l, { fi, i: L.length }))));
const kever = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nev = v => ({ py: 'Python', sql: 'SQL', html: 'HTML' })[v];

function blokk(b) {
  switch (b.t) {
    case 'h': return `<h2>${fmt(b.s)}</h2>`;
    case 'p': return `<p>${fmt(b.s)}</p>`;
    case 'ul': case 'ol': return `<${b.t}>${b.s.map(x => `<li>${fmt(x)}</li>`).join('')}</${b.t}>`;
    case 'tipp': return `<div class="tipp"><b>Jó tudni</b>${fmt(b.s)}</div>`;
    case 'hiba': return `<div class="hiba"><b>Gyakori hiba</b>${fmt(b.s)}</div>`;
    case 'tab': return `<div class="scroll"><table>${b.s.map((r, i) => `<tr>${r.map(c => i ? `<td>${fmt(c)}</td>` : `<th>${fmt(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;
    case 'racs': return `<div class="abra racs" data-racs="${b.s}"></div>`;
    case 'abra': return `<div class="abra" data-abra="${b.s}"></div>`;
    case 'kod': return FUTTAT[b.ny] ? `<div class="kod" data-ny="${b.ny}"><textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${nev(b.ny)}-kód" rows="${Math.min(22, b.s.split('\n').length + 1)}">${esc(b.s)}</textarea><div class="sor"><button class="g fut">Futtatás</button><button class="g v ujra">Eredeti kód</button></div><div class="ki" aria-live="polite"></div></div>` : `<pre><code>${esc(b.s)}</code></pre>`;
  }
  return '';
}
const GYK = KULCS + 'gy'; let GY = {};
try { GY = JSON.parse(localStorage.getItem(GYK) || '{}'); } catch {}
const gyMent = (id, v) => { GY[id] = { ...GY[id], ...v }; try { localStorage.setItem(GYK, JSON.stringify(GY)); } catch {} };
window.GYAK = { olvas: id => GY[id] || {}, ment: gyMent };
const sajat = (e, id) => `${e.n ? `<p class="mor">${fmt(e.n)}</p>` : ''}<div class="kod sajat" data-ny="${e.ny}" data-gy="${id}"><textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="A te megoldásod, ${nev(e.ny)}" rows="${Math.max(5, Math.min(14, (GY[id]?.s ?? e.k).split('\n').length + 1))}">${esc(GY[id]?.s ?? e.k)}</textarea><div class="sor"><button class="g ell">Ellenőrzés</button><button class="g v fut">Futtatás</button><button class="g v ujra">Elölről</button></div><div class="vis" aria-live="polite">${GY[id]?.ok ? '<b class="j">Ezt már megoldottad ✓</b>' : ''}</div><div class="ki" aria-live="polite"></div></div>`;
function elesit(gy) {
  gy.querySelectorAll('[data-racs]').forEach(e => racs(e, e.dataset.racs));
  gy.querySelectorAll('[data-abra]').forEach(e => { try { ABRAK[e.dataset.abra](e); } catch (x) { console.error(e.dataset.abra, x); } });
  gy.querySelectorAll('.kod').forEach(k => {
    const ta = k.querySelector('textarea'), ki = k.querySelector('.ki'), g = k.querySelector('.fut'), er = ta.value;
    ta.onkeydown = e => { if (e.key === 'Tab' && !e.shiftKey && k.dataset.ny === 'py') { e.preventDefault(); ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end'); } if (e.key === 'Enter' && e.ctrlKey) g.click(); };
    g.onclick = async () => { g.disabled = true; try { await FUTTAT[k.dataset.ny](ta.value, ki); } catch (x) { ki.textContent = x.message || String(x); } g.disabled = false; };
    const id = k.dataset.gy;
    if (!id) {
      k.querySelector('.ujra').onclick = () => { ta.value = er; ki.textContent = ''; };
      if (k.dataset.ny === 'html') html(er, ki);
      return;
    }
    const [, li, gi] = id.match(/^(.*)-(\d+)$/), f = L.find(l => l.id === li).gy[gi].e, vis = k.querySelector('.vis'), eg = k.querySelector('.ell');
    ta.oninput = () => gyMent(id, { s: ta.value });
    k.querySelector('.ujra').onclick = () => { ta.value = f.k; gyMent(id, { s: f.k }); vis.textContent = ki.textContent = ''; };
    eg.onclick = async () => {
      eg.disabled = true; vis.textContent = 'Ellenőrzöm…';
      let e; try { e = await ELLENOR[k.dataset.ny](ta.value, f); } catch (x) { e = { jo: false, uzenet: x.message || String(x) }; }
      vis.innerHTML = `<b class="${e.jo ? 'j' : 'r'}">${e.jo ? 'Helyes!' : 'Még nem jó.'}</b> <span></span>`; vis.querySelector('span').textContent = e.uzenet;
      if (e.jo) gyMent(id, { ok: 1 }); eg.disabled = false;
    };
  });
}
const norma = s => s.toLowerCase().replace(/\s+/g, '').replace(/[„”"“]/g, '"').replace(/\$/g, '').replace(/,(?=\d)/g, '.').replace(/(ft|%|db|w|m|fő)$/, '');
function kerdes(hova, k, kesz) {
  const d = document.createElement('div'); d.className = 'kerd';
  d.innerHTML = `<p>${fmt(k.k)}</p>`;
  const vis = document.createElement('div'); vis.className = 'vis'; vis.setAttribute('aria-live', 'polite');
  const zar = (jo, h) => { vis.innerHTML = `<b class="${jo ? 'j' : 'r'}">${jo ? 'Helyes!' : 'Nem ez az.'}</b> ${jo ? '' : 'A jó válasz: <b>' + fmt(h) + '</b>. '}${fmt(k.m || '')}`; kesz(jo); };
  if (k.t === 'be') {
    const f = document.createElement('form'); f.className = 'be sor';
    f.innerHTML = '<input aria-label="Válaszod" autocomplete="off" autocapitalize="off"><button class="g">Ellenőrzés</button>';
    f.onsubmit = e => { e.preventDefault(); const b = f.querySelector('input'); if (!b.value.trim()) return; b.disabled = f.querySelector('button').disabled = true; zar(k.v.some(v => norma(v) === norma(b.value)), k.v[0]); };
    d.append(f);
  } else {
    const v = document.createElement('div'); v.className = 'v';
    kever(k.v.map((s, i) => [s, i])).forEach(([s, i]) => {
      const g = document.createElement('button'); g.innerHTML = fmt(s);
      g.onclick = () => { v.querySelectorAll('button').forEach(x => { x.disabled = true; if (x._j) x.classList.add('jo'); }); if (i) g.classList.add('ro'); zar(!i, k.v[0]); };
      g._j = !i; v.append(g);
    });
    d.append(v);
  }
  d.append(vis); hova.append(d);
}
// Forrásfájlok: a letöltött és a GitHub-változatban a szomszéd mappából, máshol a tananyag webhelyéről.
const FORRAS = window.FORRAS_HELY || 'https://dujo-jozsef.github.io/tananyag/digitalis-kultura/forras/';
const meret = n => n < 1024 ? n + ' bájt' : n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB';
const flink = (x, c) => `<a class="fajl" href="${FORRAS + x.u.split('/').map(encodeURIComponent).join('/')}" download="${esc(x.n)}" target="_blank" rel="noopener"><span class="kit">${esc(x.n.split('.').pop())}</span><span>${c ? `<b>${esc(c)}</b> ` : ''}${esc(x.n)}</span><small>${meret(x.m)}</small></a>`;
const fcsop = c => { const l = c.l.map(x => flink(x)).join(''); return `<div class="fcs">${c.c ? `<h3>${esc(c.c)}</h3>` : ''}${c.z ? flink(c.z, 'Mind egyben:') + `<details><summary>Egyenként (${c.l.length} fájl)</summary>${l}</details>` : c.l.length > 6 ? `<details><summary>Fájlok (${c.l.length} db)</summary>${l}</details>` : l}</div>`; };
function lecke(l) {
  const f = T.fejezetek[l.fi], e = L[l.i - 1], u = L[l.i + 1], utolso = !u || u.fi !== l.fi;
  app.innerHTML = `<main class="belso"><article class="lap"><p class="mor">${esc(f.cim)} · ${/^\d/.test(l.o) ? `tankönyv ${esc(l.o)}. oldal` : `${esc(l.o)}, kiegészítő lecke`}</p><h1>${fmt(l.cim)}</h1>
  <div class="cel"><b>A lecke végére tudod:</b><ul>${l.cel.map(c => `<li>${fmt(c)}</li>`).join('')}</ul></div>
  ${l.fo ? `<section class="forras"><h2>Forrásfájlok a leckéhez</h2>${l.fo.map(fcsop).join('')}</section>` : ''}
  ${l.b.map(blokk).join('')}
  ${l.gy.length ? `<h2>Feladatok</h2>${l.gy.map((g, i) => `<div class="fel"><b>${i + 1}.</b> ${fmt(g.f)}${g.fo ? fcsop({ l: g.fo }) : ''}${g.e ? sajat(g.e, l.id + '-' + i) : ''}<details><summary>Megoldás</summary><div>${g.m.map(blokk).join('')}</div></details></div>`).join('')}` : ''}
  <h2>Ellenőrizd magad!</h2><div id="kerdesek"></div>
  <div class="also">${e ? `<a class="g v" href="#lecke-${e.i + 1}">Előző lecke</a>` : '<span></span>'}<button class="g v" id="keszgomb"></button>${utolso ? `<a class="g" href="#teszt-${l.fi + 1}">Fejezetteszt</a>` : `<a class="g" href="#lecke-${u.i + 1}">Következő lecke</a>`}</div></article></main>`;
  elesit(app);
  const kg = document.getElementById('keszgomb'), ir = () => kg.textContent = H.kesz[l.id] ? 'Megtanultam ✓' : 'Megjelölöm késznek';
  ir(); kg.onclick = () => { H.kesz[l.id] ? delete H.kesz[l.id] : H.kesz[l.id] = 1; ment(); ir(); };
  let n = 0, jo = 0; const h = document.getElementById('kerdesek');
  l.k.forEach(k => kerdes(h, k, j => { n++; jo += j; if (n === l.k.length) { const p = document.createElement('p'); p.className = 'nagy'; p.textContent = `${jo} / ${n} helyes. ` + (jo === n ? 'Hibátlan, a leckét késznek jelöltem!' : 'Olvasd vissza a hibás részeket, és próbáld újra!'); h.append(p); if (jo === n) { H.kesz[l.id] = 1; ment(); ir(); } else { const g = document.createElement('button'); g.className = 'g v'; g.textContent = 'Újra'; g.onclick = () => { const y = scrollY; lecke(l); scrollTo(0, y); }; h.append(g); } } }));
}
function teszt(cim, ks, kulcs, ujra) {
  app.innerHTML = `<main class="belso"><div class="lap"><h1>${esc(cim)}</h1><p>${ks.length} kérdés. Minden válasz után rögtön látod a magyarázatot, az utolsó után az eredményt.</p><p class="mor">${H.teszt[kulcs] != null ? 'Eddigi legjobb eredményed: ' + H.teszt[kulcs] + '%.' : 'Még nem írtad meg.'}</p><div id="kerdesek"></div><div id="eredmeny"></div></div></main>`;
  let n = 0, jo = 0; const hibas = new Set(), h = document.getElementById('kerdesek');
  ks.forEach(k => kerdes(h, k, j => {
    n++; jo += j; if (!j) hibas.add(k.l);
    if (n < ks.length) return;
    const sz = Math.round(jo / n * 100), jegy = sz >= 85 ? 5 : sz >= 70 ? 4 : sz >= 55 ? 3 : sz >= 40 ? 2 : 1;
    H.teszt[kulcs] = Math.max(H.teszt[kulcs] || 0, sz); ment();
    const e = document.getElementById('eredmeny');
    e.innerHTML = `<h2>Eredmény</h2><p><span class="jegy">${jegy}</span></p><p class="nagy">${jo} / ${n} pont, ${sz}%</p>${hibas.size ? `<p>Ezeket a leckéket érdemes átnézned:</p><ul>${[...hibas].map(l => `<li><a href="#lecke-${l.i + 1}">${fmt(l.cim)}</a></li>`).join('')}</ul>` : '<p>Hibátlan munka!</p>'}<div class="sor"><button class="g" id="uj">Új teszt</button><a class="g v" href="#leckek">Vissza a leckékhez</a></div>`;
    document.getElementById('uj').onclick = () => { ujra(); scrollTo(0, 0); }; e.scrollIntoView();
  }));
}
const kk = ls => ls.flatMap(l => l.k.map(k => ({ ...k, l })));
const fejteszt = i => teszt('Teszt: ' + T.fejezetek[i].cim, kever(kk(T.fejezetek[i].leckek)).slice(0, 12), 'f' + i, () => fejteszt(i));
const zaro = () => { const v = []; T.fejezetek.forEach(f => v.push(...kever(kk(f.leckek)).slice(0, 2))); const m = kever(kk(L).filter(k => !v.some(x => x.k === k.k))); teszt(`Záróvizsga – ${T.ev}. évfolyam`, kever([...v, ...m.slice(0, Math.max(0, 25 - v.length))]), 'z', zaro); };
const KEP = { 9: ['.####.', '#....#', '#....#', '.#####', '.....#', '.....#', '.####.'], 10: ['.#..###.', '##.#...#', '.#.#...#', '.#.#...#', '.#.#...#', '.#.#...#', '###.###.'], 11: ['.#...#.', '##..##.', '.#...#.', '.#...#.', '.#...#.', '.#...#.', '###.###'] };
function szamkep() {
  const k = KEP[T.ev], w = k[0].length, kesz = L.filter(l => H.kesz[l.id]).length, c = [];
  k.forEach((s, y) => [...s].forEach((p, x) => p === '#' && c.push([x, y])));
  const tele = Math.round(kesz / L.length * c.length);
  return `<svg id="szam" viewBox="-1 -.5 ${w + 2} 8" role="img" aria-label="A ${T.ev} képpontokból kirakva, ${tele} a ${c.length} képpontból kitöltve"><rect x="-1" y="-.5" width="${w + 2}" height="8" fill="var(--fo2)"/>${Array.from({ length: (w + 2) * 8 }, (_, i) => `<rect x="${i % (w + 2) - .96}" y="${(i / (w + 2) | 0) - .46}" width=".92" height=".92" fill="#fff" opacity=".05"/>`).join('')}${c.map(([x, y], i) => `<rect x="${x + .04}" y="${y + .04}" width=".92" height=".92" fill="${i < tele ? 'var(--jel)' : '#fff'}" opacity="${i < tele ? 1 : .88}"/>`).join('')}</svg>`;
}
function fooldal() {
  const kesz = L.filter(l => H.kesz[l.id]).length, kov = L.find(l => !H.kesz[l.id]) || L[0];
  app.innerHTML = `<section class="hos"><div class="belso"><div><h1>${esc(T.cim)}</h1><p>${esc(T.leiras)}</p><p><b>${kesz} / ${L.length} lecke kész.</b> Minden megtanult lecke kiszínez egy darabot a számból.</p><div class="sor"><a class="g" href="#lecke-${kov.i + 1}">${kesz ? 'Folytatom' : 'Kezdem'}: ${fmt(kov.cim)}</a></div></div>${szamkep()}</div></section>
  <main class="belso" id="lista"><h2>Leckék</h2><div class="fej-l">${T.fejezetek.map((f, fi) => `<section><h3>${esc(f.cim)}</h3><ol>${f.leckek.map(l => `<li><a href="#lecke-${l.i + 1}"><span class="pip ${H.kesz[l.id] ? 'k' : ''}">${H.kesz[l.id] ? '✓' : ''}</span><span>${fmt(l.cim)}</span></a></li>`).join('')}<li><a class="t" href="#teszt-${fi + 1}">Fejezetteszt${H.teszt['f' + fi] != null ? ` – legjobb: ${H.teszt['f' + fi]}%` : ''}</a></li></ol></section>`).join('')}</div></main>`;
}
function fogalmak() {
  const sz = L.flatMap(l => l.sz.map(s => ({ ...s, l }))).sort((a, b) => a.f.localeCompare(b.f, 'hu'));
  app.innerHTML = `<main class="belso"><div class="lap"><h1>Fogalomtár</h1><div class="sor"><input class="keres" id="keres" placeholder="Keresés" aria-label="Keresés a fogalmak között"><button class="g v" id="rejt">Kikérdezem magam</button></div><dl class="szt" id="szt"></dl></div></main>`;
  let rejt = false; const k = document.getElementById('keres'), r = document.getElementById('rejt');
  const ir = () => { const q = k.value.toLowerCase(), t = sz.filter(s => (s.f + s.m).toLowerCase().includes(q)); document.getElementById('szt').innerHTML = t.map(s => `<dt>${fmt(s.f)}</dt><dd>${rejt ? `<details><summary>Mutasd</summary>${fmt(s.m)}</details>` : fmt(s.m)} <a href="#lecke-${s.l.i + 1}">Lecke</a></dd>`).join('') || '<p>Nincs ilyen fogalom.</p>'; };
  k.oninput = ir; r.onclick = () => { rejt = !rejt; r.textContent = rejt ? 'Mutasd a magyarázatokat' : 'Kikérdezem magam'; ir(); }; ir();
}
function ut() {
  const h = location.hash.slice(1), m = h.match(/^(lecke|teszt)-(\d+)$/), n = m && m[2] - 1;
  if (m && m[1] === 'lecke' && L[n]) lecke(L[n]);
  else if (m && m[1] === 'teszt' && T.fejezetek[n]) fejteszt(n);
  else if (h === 'fogalomtar') fogalmak();
  else if (h === 'zarovizsga') zaro();
  else fooldal();
  document.querySelectorAll('#fej a').forEach(a => a.classList.toggle('itt', a.getAttribute('href') === '#' + h));
  if (h === 'leckek') document.getElementById('lista').scrollIntoView(); else scrollTo(0, 0);
}
addEventListener('hashchange', ut); ut();
}
