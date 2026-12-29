// Interaktív ábrák. Mindegyik egy üres dobozt kap, és abba rajzol.
const ABRAK = {};
{
const $ = (e, s) => e.querySelector(s), $$ = (e, s) => [...e.querySelectorAll(s)];
const cs = (id, cim, min, max, ert, lep = 1) => `<label><span>${cim}</span><input type="range" name="${id}" min="${min}" max="${max}" value="${ert}" step="${lep}"><output></output></label>`;
const huz = (e, rajz) => { const f = () => { const v = {}; $$(e, 'input[type=range]').forEach(i => { v[i.name] = +i.value; i.nextElementSibling.textContent = i.value.replace('.', ','); }); rajz(v); }; $$(e, 'input[type=range]').forEach(i => i.oninput = f); f(); };
const sz = (x, t = 0) => x.toLocaleString('hu-HU', { maximumFractionDigits: t, minimumFractionDigits: 0 });

ABRAK.rgb = e => {
  e.innerHTML = `<h4>Színkeverő</h4><div id="szn" style="height:110px;border-radius:8px;border:1px solid var(--line)"></div><p class="nagy" id="szk"></p>${cs('r', 'Vörös (R)', 0, 255, 255)}${cs('g', 'Zöld (G)', 0, 255, 140)}${cs('b', 'Kék (B)', 0, 255, 0)}`;
  huz(e, v => { const h = '#' + [v.r, v.g, v.b].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase(); $(e, '#szn').style.background = h; $(e, '#szk').textContent = `RGB(${v.r}, ${v.g}, ${v.b}) = ${h}`; });
};
ABRAK.kepmeret = e => {
  e.innerHTML = `<h4>Mekkora egy tömörítetlen kép?</h4>${cs('w', 'Szélesség (px)', 100, 4000, 1920, 20)}${cs('h', 'Magasság (px)', 100, 4000, 1080, 20)}${cs('b', 'Színmélység (bit)', 1, 32, 24)}<p id="ks"></p>`;
  huz(e, v => { const B = v.w * v.h * v.b / 8; $(e, '#ks').innerHTML = `${sz(v.w)} · ${sz(v.h)} · ${v.b} bit : 8 = <b>${sz(B)} bájt ≈ ${sz(B / 1048576, 2)} MiB</b><br>Lehetséges színek száma: 2<sup>${v.b}</sup> = ${sz(2 ** v.b)}`; });
};
ABRAK.nagyitas = e => {
  e.innerHTML = `<h4>Nagyítsd fel ugyanazt a kört!</h4>${cs('n', 'Nagyítás (×)', 1, 12, 5)}<svg viewBox="0 0 400 190" id="nk"></svg>`;
  huz(e, v => { const p = [], m = 8 * v.n / 6; for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (Math.hypot(x - 7.5, y - 7.5) < 7.6) p.push(`<rect x="${100 + (x - 8) * m}" y="${95 + (y - 8) * m}" width="${m + .3}" height="${m + .3}"/>`);
    $(e, '#nk').innerHTML = `<defs><clipPath id="c1"><rect width="195" height="165"/></clipPath><clipPath id="c2"><rect x="205" width="195" height="165"/></clipPath></defs><g fill="var(--link)"><g clip-path="url(#c1)">${p.join('')}</g><g clip-path="url(#c2)"><circle cx="300" cy="95" r="${7.6 * m}"/></g></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="97" y="185">pixelgrafika</text><text x="303" y="185">vektorgrafika</text></g>`; });
};
ABRAK.cimzes = e => {
  e.innerHTML = `<h4>Mi lesz a képletből másolás után?</h4><div class="sor"><input type="text" id="kc" value="=B3*$F$1+C$2" aria-label="Képlet"></div>${cs('s', 'Sorral lejjebb', 0, 9, 2)}${cs('o', 'Oszloppal jobbra', 0, 9, 1)}<p class="nagy" id="kk"></p>`;
  const bet = n => { let s = ''; for (; n > 0; n = (n - 1) / 26 | 0) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
  const r = () => huz(e, v => { $(e, '#kk').textContent = $(e, '#kc').value.replace(/(\$?)([A-Z]{1,2})(\$?)(\d+)/g, (_, a, o, b, s) => a + (a ? o : bet([...o].reduce((x, c) => x * 26 + c.charCodeAt(0) - 64, 0) + v.o)) + b + (b ? s : +s + v.s)); });
  $(e, '#kc').oninput = r; r();
};
ABRAK.doboz = e => {
  e.innerHTML = `<h4>A CSS dobozmodell</h4>${cs('m', 'margin', 0, 40, 18)}${cs('b', 'border', 0, 20, 6)}${cs('p', 'padding', 0, 40, 18)}<div style="background:var(--soft);overflow:hidden;margin:8px 0"><div id="dd" style="background:var(--jel);color:#15202b;border:solid var(--link)">A tartalom itt van.</div></div><code id="dk"></code>`;
  huz(e, v => { const d = $(e, '#dd').style; d.margin = v.m + 'px'; d.borderWidth = v.b + 'px'; d.padding = v.p + 'px'; $(e, '#dk').textContent = `margin: ${v.m}px; border: ${v.b}px solid; padding: ${v.p}px;`; });
};
ABRAK.neumann = e => {
  const d = [['Bemenet', 'billentyűzet, egér, mikrofon, kamera', 10, 80, 100], ['Processzor (CPU)', 'vezérlőegység és ALU: végrehajtja a program utasításait', 150, 10, 120], ['Operatív memória', 'itt van a futó program és az adatai; kikapcsoláskor kiürül', 150, 80, 120], ['Háttértár', 'SSD, merevlemez: kikapcsolva is megőrzi az adatot', 150, 150, 120], ['Kimenet', 'monitor, nyomtató, hangszóró', 310, 80, 100]];
  e.innerHTML = `<h4>A számítógép részei – koppints egy dobozra!</h4><svg viewBox="0 0 420 210"><g stroke="currentColor" stroke-width="2" fill="none"><path d="M110 105h36m-8-6l8 6-8 6M270 105h36m-8-6l8 6-8 6M210 60v18m0 54v18"/></g>${d.map((x, i) => `<g data-i="${i}" style="cursor:pointer"><rect x="${x[2]}" y="${x[3]}" width="${x[4]}" height="50" rx="6" fill="var(--soft)" stroke="var(--link)" stroke-width="2"/><text x="${x[2] + x[4] / 2}" y="${x[3] + 30}" text-anchor="middle" font-size="13" fill="currentColor">${x[0]}</text></g>`).join('')}</svg><p id="nt" aria-live="polite">Bemenet → feldolgozás → kimenet.</p>`;
  $$(e, 'g[data-i]').forEach(g => g.onclick = () => { const x = d[g.dataset.i]; $(e, '#nt').innerHTML = `<b>${x[0]}:</b> ${x[1]}.`; });
};
function graf(svg, f, x0, x1, y0, y1, extra = '') {
  const W = 480, Hh = 260, X = x => (x - x0) / (x1 - x0) * W, Y = y => Hh - (y - y0) / (y1 - y0) * Hh, p = [];
  for (let i = 0; i <= 160; i++) { const x = x0 + (x1 - x0) * i / 160, y = f(x); if (y != null && isFinite(y)) p.push(`${X(x).toFixed(1)},${Math.max(-999, Math.min(1999, Y(y))).toFixed(1)}`); }
  svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`);
  svg.innerHTML = `<rect width="${W}" height="${Hh}" fill="var(--soft)"/><g stroke="var(--mut)"><path d="M0 ${Y(0)}H${W}M${X(0)} 0V${Hh}"/></g><polyline points="${p.join(' ')}" fill="none" stroke="var(--link)" stroke-width="3"/>${typeof extra === 'function' ? extra(X, Y) : ''}`;
}
ABRAK.masodfok = e => {
  e.innerHTML = `<h4>Másodfokú egyenlet: a·x² + b·x + c = 0</h4>${cs('a', 'a', -3, 3, 1, .5)}${cs('b', 'b', -8, 8, -2)}${cs('c', 'c', -10, 10, -3)}<svg></svg><p id="mm"></p>`;
  huz(e, v => { const D = v.b ** 2 - 4 * v.a * v.c, gy = v.a === 0 ? [] : D < 0 ? [] : [...new Set([(-v.b - Math.sqrt(D)) / 2 / v.a, (-v.b + Math.sqrt(D)) / 2 / v.a])];
    graf($(e, 'svg'), x => v.a * x * x + v.b * x + v.c, -8, 8, -12, 12, (X, Y) => gy.map(g => `<circle cx="${X(g)}" cy="${Y(0)}" r="6" fill="var(--jel)" stroke="#15202b" stroke-width="2"/>`).join(''));
    $(e, '#mm').innerHTML = v.a === 0 ? 'a = 0, ez így nem másodfokú!' : `D = b² − 4ac = <b>${sz(D, 2)}</b>. ${D < 0 ? 'Nincs valós megoldás.' : gy.length === 1 ? 'Egy megoldás: x = ' + sz(gy[0], 3) : 'Két megoldás: ' + gy.map(g => sz(g, 3)).join(' és ')}`; });
};
ABRAK.hajitas = e => {
  e.innerHTML = `<h4>Ferde hajítás</h4>${cs('v', 'Kezdősebesség (m/s)', 5, 30, 20)}${cs('a', 'Szög (fok)', 5, 85, 45)}<svg></svg><p id="hh"></p>`;
  huz(e, v => { const r = v.a * Math.PI / 180, g = 9.81, vx = v.v * Math.cos(r), vy = v.v * Math.sin(r), T = 2 * vy / g; graf($(e, 'svg'), x => x > vx * T ? null : vy * x / vx - g / 2 * (x / vx) ** 2, 0, 95, 0, 48); $(e, '#hh').innerHTML = `Távolság: <b>${sz(vx * T, 1)} m</b>, legnagyobb magasság: <b>${sz(vy * vy / 2 / g, 1)} m</b>, repülési idő: <b>${sz(T, 2)} s</b>.`; });
};
ABRAK.betuk = e => {
  e.innerHTML = `<h4>Betűgyakoriság és eltolásos titkosítás</h4><input type="text" id="bs" style="width:100%" value="a kerekerdoben jartam piros tojast lattam" aria-label="Szöveg">${cs('k', 'Eltolás', 0, 25, 3)}<p class="nagy" id="bt" style="overflow-wrap:anywhere"></p><div id="bo" style="display:flex;align-items:flex-end;height:110px;gap:2px"></div>`;
  const r = () => huz(e, v => { const t = $(e, '#bs').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), k = t.replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 97 + v.k) % 26 + 97)); $(e, '#bt').textContent = k; const db = [...'abcdefghijklmnopqrstuvwxyz'].map(c => [c, k.split(c).length - 1]), m = Math.max(1, ...db.map(x => x[1])); $(e, '#bo').innerHTML = db.map(([c, n]) => `<div style="flex:1;text-align:center;font-size:13px"><div style="height:${n / m * 80}px;background:var(--link)"></div>${c}</div>`).join(''); });
  $(e, '#bs').oninput = r; r();
};
ABRAK.logika = e => {
  const m = { 'A ÉS B': (a, b) => a && b, 'A VAGY B': (a, b) => a || b, 'NEM A': a => !a, 'NEM (A ÉS B)': (a, b) => !(a && b), '(NEM A) VAGY (NEM B)': (a, b) => !a || !b };
  let a = true, b = false; const ih = x => x ? 'IGAZ' : 'HAMIS';
  e.innerHTML = '<h4>Logikai műveletek kipróbálása</h4><div class="sor"><button class="g" id="la"></button><button class="g" id="lb"></button></div><div id="lt"></div>';
  const r = () => { $(e, '#la').textContent = 'A: Kedd van – ' + ih(a); $(e, '#lb').textContent = 'B: Esik az eső – ' + ih(b); $(e, '#lt').innerHTML = `<table style="margin-top:12px">${Object.entries(m).map(([n, f]) => `<tr><td>${n}</td><td style="font-weight:700;color:var(--${f(a, b) ? 'ok' : 'bad'})">${ih(f(a, b))}</td></tr>`).join('')}</table>`; };
  $(e, '#la').onclick = () => { a = !a; r(); }; $(e, '#lb').onclick = () => { b = !b; r(); }; r();
};
function leptet(e, cim, valaszt, lepesek) {
  e.innerHTML = `<h4>${cim}</h4><div class="sor">${valaszt.length ? `<select aria-label="Algoritmus">${valaszt.map(v => `<option>${v}</option>`).join('')}</select>` : ''}<button class="g" id="lk">Következő lépés</button><button class="g v" id="le">Elölről</button></div><div class="lepes" id="ls" style="margin-top:12px"></div><p id="lm" aria-live="polite"></p>`;
  let l, i; const s = $(e, 'select');
  const r = () => { const x = l[i]; $(e, '#ls').innerHTML = x.t.map((n, j) => `<i class="${(x.a || []).includes(j) ? 'a' : (x.z || []).includes(j) ? 'z' : ''}">${n}</i>`).join(''); $(e, '#lm').innerHTML = x.m; $(e, '#lk').disabled = i === l.length - 1; };
  const u = () => { l = lepesek(s ? s.value : ''); i = 0; r(); };
  $(e, '#lk').onclick = () => { i++; r(); }; $(e, '#le').onclick = u; if (s) s.onchange = u; u();
}
ABRAK.tipus = e => leptet(e, 'Típusalgoritmusok lépésenként', ['Összegzés', 'Megszámolás (páros)', 'Eldöntés (van-e 9-es?)', 'Keresés (hol az első 7-es?)', 'Maximumkiválasztás'], v => {
  const t = [4, 7, 2, 9, 6], l = [{ t, m: 'A ciklus előtt beállítjuk a kezdőértéket: <b>' + ({ Ö: 'összeg = 0', M: v[1] === 'a' ? 'legnagyobb = 4 (az első elem)' : 'darab = 0', E: 'van = False', K: 'hol = None' })[v[0]] + '</b>.' }];
  let s = 0, d = 0, mx = t[0];
  for (let i = 0; i < 5; i++) { const x = t[i];
    if (v[0] === 'Ö') { s += x; l.push({ t, a: [i], m: `összeg = ${s - x} + ${x} = <b>${s}</b>` }); }
    else if (v[1] === 'e' && v[0] === 'M') { const p = x % 2 === 0; d += p; l.push({ t, a: [i], m: `${x} ${p ? 'páros, tehát darab = <b>' + d + '</b>' : 'páratlan, darab marad <b>' + d + '</b>'}` }); }
    else if (v[1] === 'a') { const p = x > mx; if (p) mx = x; l.push({ t, a: [i], m: p ? `${x} nagyobb az eddiginél: legnagyobb = <b>${mx}</b>` : `${x} nem nagyobb, mint ${mx}, nem változik semmi.` }); }
    else { const c = v[0] === 'E' ? 9 : 7, p = x === c; l.push({ t, a: [i], m: p ? (v[0] === 'E' ? 'Megvan! van = <b>True</b>, és break: nem nézzük tovább.' : `Megvan! hol = <b>${i}</b>, és break. Emberi sorszámmal a(z) ${i + 1}. elem.`) : `${x} nem ${c}, megyünk tovább.` }); if (p) break; } }
  return l; });
ABRAK.rendezes = e => leptet(e, 'Egyszerű cserés rendezés', [], () => {
  const t = [5, 2, 8, 1, 4], l = [{ t: [...t], m: 'Az első helyet minden mögötte állóval összehasonlítjuk, és ha kell, cserélünk.' }];
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 5; j++) { const z = [...Array(i).keys()], cser = t[j] < t[i], m = `${t[i]} és ${t[j]}: ${cser ? '<b>csere</b>, mert a hátsó kisebb.' : 'jó a sorrend.'}`; if (cser) [t[i], t[j]] = [t[j], t[i]]; l.push({ t: [...t], a: [i, j], z, m }); }
  l.push({ t: [...t], z: [0, 1, 2, 3, 4], m: '<b>Kész, a lista rendezett.</b> 5 elemhez 4 + 3 + 2 + 1 = 10 összehasonlítás kellett.' }); return l; });
ABRAK.halmaz = e => {
  const A = ['kutya', 'macska', 'liba'], B = ['macska', 'malac', 'liba', 'kecske'];
  e.innerHTML = `<h4>Metszet, unió, különbség</h4><div class="sor">${['A & B', 'A | B', 'A - B', 'B - A'].map(x => `<button class="g v">${x}</button>`).join('')}</div><svg viewBox="0 0 420 200"><defs><clipPath id="ha"><circle cx="160" cy="100" r="90"/></clipPath><mask id="nb"><rect width="420" height="200" fill="#fff"/><circle cx="260" cy="100" r="90"/></mask><mask id="na"><rect width="420" height="200" fill="#fff"/><circle cx="160" cy="100" r="90"/></mask></defs><circle data-r="a" cx="160" cy="100" r="90" mask="url(#nb)"/><circle data-r="b" cx="260" cy="100" r="90" mask="url(#na)"/><circle data-r="k" cx="260" cy="100" r="90" clip-path="url(#ha)"/><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="160" cy="100" r="90"/><circle cx="260" cy="100" r="90"/></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="115" y="105">kutya</text><text x="210" y="92">macska</text><text x="210" y="116">liba</text><text x="305" y="92">malac</text><text x="305" y="116">kecske</text><text x="60" y="30">A</text><text x="360" y="30">B</text></g></svg><p id="he"></p>`;
  const m = { 'A & B': ['k', 'Metszet: ami mindkettőben benne van.', A.filter(x => B.includes(x))], 'A | B': ['akb', 'Unió: ami legalább az egyikben benne van.', [...new Set([...A, ...B])]], 'A - B': ['a', 'Különbség: ami csak A-ban van.', A.filter(x => !B.includes(x))], 'B - A': ['b', 'Különbség: ami csak B-ben van.', B.filter(x => !A.includes(x))] };
  const r = k => { $$(e, '[data-r]').forEach(c => { const be = m[k][0].includes(c.dataset.r); c.setAttribute('fill', be ? 'var(--link)' : 'transparent'); c.setAttribute('fill-opacity', '.4'); }); $(e, '#he').innerHTML = `<b>${k}</b> ${m[k][1]} Eredmény: {${m[k][2].join(', ')}}`; };
  $$(e, 'button').forEach(b => b.onclick = () => r(b.textContent)); r('A & B');
};
ABRAK.kamat = e => {
  e.innerHTML = `<h4>Kamatos kamat</h4>${cs('t', 'Betét (ezer Ft)', 10, 1000, 100, 10)}${cs('p', 'Éves kamat (%)', 0, 12, 4, .5)}${cs('n', 'Évek száma', 1, 40, 20)}<svg></svg><p id="kp"></p>`;
  huz(e, v => { const q = 1 + v.p / 100, veg = v.t * q ** v.n; graf($(e, 'svg'), x => v.t * q ** x, 0, v.n, 0, veg * 1.08); $(e, '#kp').innerHTML = `${v.n} év múlva: <b>${sz(veg * 1000)} Ft</b>. Kamat nélkül csak ${sz(v.t * 1000)} Ft lenne.`; });
};
ABRAK.kapcsolat = e => {
  const t = [['vendég', ['azonosító', 'vezetéknév', 'utónév', 'település', 'vegetáriánus'], 5], ['ebéd', ['azonosító', 'vendégazonosító', 'menüazonosító', 'dátum', 'desszert'], 155], ['menü', ['azonosító', 'név', 'ár'], 305]];
  e.innerHTML = `<h4>Az étkezés adatbázis kapcsolatai</h4><svg viewBox="0 0 425 165">${t.map(([n, m, x]) => `<rect x="${x}" y="5" width="115" height="${30 + m.length * 23}" fill="var(--soft)" stroke="var(--link)" stroke-width="2" rx="5"/><text x="${x + 57}" y="24" text-anchor="middle" font-weight="700" font-size="14" fill="currentColor">${n}</text>${m.map((s, i) => `<text x="${x + 7}" y="${49 + i * 23}" font-size="12.5" fill="currentColor" ${i ? '' : 'font-weight="700" text-decoration="underline"'}>${s}</text>`).join('')}`).join('')}<g stroke="currentColor" stroke-width="2" fill="none"><path d="M120 45h18v23h17M305 45h-18v46h-17"/></g><g font-size="14" font-weight="700" fill="currentColor"><text x="124" y="40">1</text><text x="142" y="62">N</text><text x="294" y="40">1</text><text x="274" y="85">N</text></g></svg><p>Az aláhúzott mező az elsődleges kulcs. Egy vendéghez sok ebéd tartozhat, egy ebédhez viszont csak egy vendég: ez az 1:N kapcsolat.</p>`;
};
ABRAK.rsa = e => {
  e.innerHTML = `<h4>Mini RSA: két kulcs, egy lakat</h4><p>Nyilvános kulcs: (7, 33), titkos kulcs: (3, 33). A valódi kulcsok több száz jegyűek!</p>${cs('u', 'Üzenet (szám)', 2, 32, 5)}<p id="ru"></p>`;
  const h = (a, k, n) => { let r = 1; while (k--) r = r * a % n; return r; };
  huz(e, v => { const c = h(v.u, 7, 33); $(e, '#ru').innerHTML = `Titkosítás a nyilvános kulccsal: ${v.u}<sup>7</sup> mod 33 = <b>${c}</b><br>Visszafejtés a titkos kulccsal: ${c}<sup>3</sup> mod 33 = <b>${h(c, 3, 33)}</b>`; });
};
ABRAK.url = e => {
  const d = [['https://', 'protokoll: milyen szabály szerint beszélget a böngésző és a kiszolgáló (az s titkosítást jelent)'], ['www.iskola.hu', 'tartománynév (domain): melyik kiszolgálóhoz fordulunk; a .hu a legfelső szint'], ['/kepek/', 'elérési út: melyik mappában van'], ['goldi.html', 'fájlnév: melyik erőforrást kérjük'], ['#etetes', 'horgony: az oldalon belül hová ugorjon']];
  e.innerHTML = `<h4>Egy webcím részei – koppints rájuk!</h4><div class="sor" style="gap:4px">${d.map((x, i) => `<button class="g v" style="padding-inline:8px" data-i="${i}">${x[0]}</button>`).join('')}</div><p id="uu" aria-live="polite">Koppints egy részre a magyarázatért.</p>`;
  $$(e, 'button').forEach(b => b.onclick = () => $(e, '#uu').innerHTML = `<b>${d[b.dataset.i][0]}</b> ${d[b.dataset.i][1]}.`);
};
}
