// Gyakorlótáblázat: a diák képletet ír, a HyperFormula kiszámolja, és több (véletlenszerűen átírt) adatsorral is ellenőrizzük.
const oszl = n => { let s = ''; for (n++; n > 0; n = (n - 1) / 26 | 0) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
const cim = c => { const [, o, s] = c.match(/^([A-Z]+)(\d+)$/); return [s - 1, [...o].reduce((x, k) => x * 26 + k.charCodeAt(0) - 64, 0) - 1]; };
// A képlet szövegen kívüli részeire alkalmaz egy függvényt.
const kivul = (k, f) => k.split(/("[^"]*")/).map((r, i) => i % 2 ? r : f(r)).join('');
const eltol = (k, ds, doo) => kivul(k, r => r.replace(/(\$?)\b([A-Z]{1,2})(\$?)(\d+)\b/gi, (_, a, o, b, s) => { const [y, x] = cim((o + s).toUpperCase()); return a + (a ? o : oszl(x + doo)) + b + (b ? s : y + ds + 1); }));
const tisztit = k => kivul(k.trim().replace(/[„”“]/g, '"'), r => r.replace(/\b(IGAZ|HAMIS)\b(?!\()/gi, '$1()').replace(/≥/g, '>=').replace(/≤/g, '<=').replace(/×/g, '*').replace(/−/g, '-'));
const tart = f => { const [a, b] = [cim(f.c), cim(f.le || f.c)], l = []; for (let y = a[0]; y <= b[0]; y++) for (let x = a[1]; x <= b[1]; x++) l.push([y, x]); return l; };
let HFO;
async function motorNyit() {
  if (HFO) return HFO;
  await szkript(KONYVTAR + 'hyperformula-3.0.0.full.min.js');
  await szkript(KONYVTAR + 'hyperformula-3.0.0.huHU.js');
  const g = window.HyperFormula, C = g.HyperFormula || g;
  if (!C.getRegisteredLanguagesCodes().includes('huHU')) C.registerLanguage('huHU', g.languages.huHU.default || g.languages.huHU);
  return HFO = C;
}
const epitMotor = (C, adat) => C.buildFromArray(adat.map(s => [...s]), { licenseKey: 'gpl-v3', language: 'huHU', functionArgSeparator: ';', decimalSeparator: ',', thousandSeparator: ' ' });
const beir = (h, f, k) => { const [y0, x0] = cim(f.c); tart(f).forEach(([y, x]) => h.setCellContents({ sheet: 0, row: y, col: x }, [[eltol(k, y - y0, x - x0)]])); };
const ertek = (h, y, x) => { const v = h.getCellValue({ sheet: 0, row: y, col: x }); return v && typeof v === 'object' ? { hiba: v.value, m: v.message } : v; };
const egyezik = (a, b) => a?.hiba || b?.hiba ? !!(a?.hiba && b?.hiba) : typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)) : typeof a === 'string' && typeof b === 'string' ? a.toLowerCase() === b.toLowerCase() : a === b;
// Új próbaadat: minden oszlopban véletlenül húzunk a meglévő értékek közül, a paramétereket felszorozzuk.
function valtoztat(R) {
  const t = R.adat.map(s => [...s]), v = R.valt;
  if (v) { const [a, b] = v.split(':').map(cim); for (let x = a[1]; x <= b[1]; x++) { const o = []; for (let y = a[0]; y <= b[0]; y++) o.push(R.adat[y][x] ?? null); for (let y = a[0]; y <= b[0]; y++) t[y][x] = o[Math.random() * o.length | 0]; } }
  (R.par || []).forEach(c => { const [y, x] = cim(c); t[y][x] *= 1.5; });
  return t;
}
async function racsEllenor(R, i, kep) {
  const f = R.f[i];
  if (!kep.trim().startsWith('=')) return { jo: false, uzenet: kep.trim() ? 'A képlet = jellel kezdődik. Kész számot ne írj be, számoltasd ki!' : 'Írj be egy képletet!' };
  const C = await motorNyit(), k = tisztit(kep), [y0, x0] = cim(f.c);
  for (let p = 0; p < 6; p++) {
    const adat = p ? valtoztat(R) : R.adat, a = epitMotor(C, adat), b = epitMotor(C, adat);
    try {
      for (let j = 0; j < i; j++) { beir(a, R.f[j], tisztit(R.f[j].m)); beir(b, R.f[j], tisztit(R.f[j].m)); }
      beir(a, f, k); beir(b, f, tisztit(f.m));
      for (const [y, x] of tart(f)) {
        const kap = ertek(a, y, x), kell = ertek(b, y, x); if (egyezik(kap, kell)) continue;
        const c = oszl(x) + (y + 1);
        if (p) return { jo: false, uzenet: 'Erre az adatsorra jó, de ha megváltoznak az adatok, már nem. Hivatkozz cellákra, és az egész tartományt add meg!' };
        if (kap?.hiba) return { jo: false, uzenet: `${c}: ${kap.hiba} ${{ '#NÉV?': 'Elgépelt függvénynév vagy hiányzó idézőjel.', '#ZÉRÓOSZTÓ!': 'Nullával (üres cellával) osztasz. Lemásolva is jó cellára mutat a hivatkozás?', '#ÉRTÉK!': 'Szöveggel próbálsz számolni.', '#HIÁNYZIK': 'A keresett érték nincs a tartományban.' }[kap.hiba] || 'Nézd meg a zárójeleket, és hogy a paraméterek között pontosvessző legyen!'}` };
        if (y !== y0 || x !== x0) return { jo: false, uzenet: `Az első cella jó, de lemásolva a(z) ${c} már nem. Melyik cellát kell $ jellel rögzíteni?` };
        return { jo: false, uzenet: `${c} értéke most: ${mutat(kap)}. Nem ennyinek kell lennie.` };
      }
    } finally { a.destroy(); b.destroy(); }
  }
  return { jo: true, uzenet: f.le ? 'Lemásolva is jó, és megváltozott adatokkal is helyes.' : 'Megváltozott adatokkal is helyes.' };
}
function mutat(v, fm) {
  if (v == null) return ''; if (v.hiba) return v.hiba; if (v === true) return 'IGAZ'; if (v === false) return 'HAMIS';
  if (typeof v !== 'number') return v;
  if (fm === 'd') return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10).replace(/-/g, '. ') + '.';
  if (fm === 't') { const p = Math.round(v * 1440); return (p / 60 | 0) + ':' + String(p % 60).padStart(2, '0'); }
  if (fm === '%') return (v * 100).toLocaleString('hu-HU', { maximumFractionDigits: 2 }) + '%';
  if (fm === 'e') return String(v);
  return v.toLocaleString('hu-HU', { maximumFractionDigits: 3 });
}
function racs(e, nev) {
  const R = RACSOK[nev], id = i => 'racs-' + nev + '-' + i, ok = i => GYAK.olvas(id(i)).ok;
  let akt = Math.max(0, R.f.findIndex((_, i) => !ok(i))), kesz = {};
  e.innerHTML = `<h4></h4><p class="mor">Írd be a képletet a kiemelt cellába. Ha rákoppintasz egy cellára, a címe bekerül a képletbe.</p><div class="fl"></div><p class="ft"></p><div class="fx"><b class="cc"></b><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Képlet"></div><div class="bill">${['=', '(', ')', ';', ':', '$', '"', '&amp;', '&lt;', '&gt;', '*', '/'].map(b => `<button type="button">${b}</button>`).join('')}</div><div class="sor"><button class="g ell">Ellenőrzés</button><button class="g v sg">Segítség</button><button class="g v mo">Megoldás</button></div><div class="vis" aria-live="polite"></div><div class="lap2" tabindex="0"></div>`;
  const q = s => e.querySelector(s), be = q('.fx input'), vis = q('.vis'); q('h4').textContent = R.cim;
  const sor = Math.max(R.adat.length, ...R.f.map(f => cim(f.le || f.c)[0] + 1)), osz = Math.max(...R.adat.map(s => s.length), ...R.f.map(f => cim(f.le || f.c)[1] + 1));
  const beszur = t => { const a = be.selectionStart ?? be.value.length, b = be.selectionEnd ?? a; be.setRangeText(t, a, b, 'end'); be.focus({ preventScroll: true }); ment(); };
  const ment = () => GYAK.ment(id(akt), { s: be.value });
  function rajz() {
    const f = R.f[akt], [ay, ax] = cim(f.c), t = document.createElement('table'), fej = t.createTHead().insertRow(), tb = t.createTBody();
    const th = (r, s) => { const c = document.createElement('th'); c.textContent = s; r.append(c); };
    th(fej, ''); for (let x = 0; x < osz; x++) th(fej, oszl(x));
    for (let y = 0; y < sor; y++) { const r = tb.insertRow(); th(r, y + 1);
      for (let x = 0; x < osz; x++) { const d = r.insertCell(), c = oszl(x) + (y + 1), s = kesz[c], v = s ? s.v : R.adat[y]?.[x]; d.dataset.c = c;
        d.textContent = mutat(v, s ? R.f[s.i].fm : (R.fm?.[c] || R.fm?.[oszl(x)])); if (typeof v === 'number') d.classList.add('n'); if (y < (R.fej ?? 1) && !s) d.classList.add('f'); if (s) d.classList.add(v?.hiba ? 'h' : 'k'); if (y === ay && x === ax) d.classList.add('c'); } }
    const l = q('.lap2'), g = [l.scrollTop, l.scrollLeft]; l.replaceChildren(t); [l.scrollTop, l.scrollLeft] = g;
    q('.fl').innerHTML = R.f.map((_, i) => `<button class="${i === akt ? 'm ' : ''}${ok(i) ? 'k' : ''}" data-i="${i}" aria-label="${i + 1}. feladat">${i + 1}${ok(i) ? ' ✓' : ''}</button>`).join('');
    q('.ft').textContent = f.f + (f.le ? ` (Csak a(z) ${f.c} cellába írd, én lemásolom ${f.le}-ig.)` : ''); q('.cc').textContent = f.c;
  }
  async function szamol(hova) {
    const C = await motorNyit(), h = epitMotor(C, R.adat); kesz = {};
    R.f.forEach((f, i) => { const s = GYAK.olvas(id(i)); if ((s.ok || i === hova) && s.s?.trim().startsWith('=')) { beir(h, f, tisztit(s.s)); tart(f).forEach(([y, x]) => kesz[oszl(x) + (y + 1)] = { i }); } else if (i < hova) beir(h, f, tisztit(f.m)); });
    for (const c in kesz) kesz[c].v = ertek(h, ...cim(c)); h.destroy(); rajz();
  }
  const valt = i => { akt = i; be.value = GYAK.olvas(id(i)).s || ''; vis.textContent = ''; rajz(); const d = q('td.c'), l = q('.lap2'); l.scrollTop = Math.max(0, d.offsetTop - 90); l.scrollLeft = Math.max(0, d.offsetLeft - 140); };
  q('.fl').onclick = ev => { const b = ev.target.closest('button'); if (b) valt(+b.dataset.i); };
  q('.lap2').onclick = ev => { const d = ev.target.closest('td'); if (d && d.dataset.c !== R.f[akt].c) beszur((be.value ? '' : '=') + d.dataset.c); };
  e.querySelectorAll('.bill button').forEach(b => { b.onpointerdown = ev => ev.preventDefault(); b.onclick = () => beszur(b.textContent); });
  be.oninput = ment; be.onkeydown = ev => { if (ev.key === 'Enter') q('.ell').click(); };
  const kiir = (o, t) => { vis.innerHTML = o == null ? '<span></span>' : `<b class="${o ? 'j' : 'r'}">${o ? 'Helyes!' : 'Még nem jó.'}</b> <span></span>`; vis.querySelector('span').textContent = t; };
  q('.ell').onclick = async () => {
    const g = q('.ell'), i = akt; g.disabled = true; kiir(null, 'Ellenőrzöm…');
    try { const r = await racsEllenor(R, i, be.value); GYAK.ment(id(i), r.jo ? { s: be.value, ok: 1 } : { s: be.value }); await szamol(i); kiir(r.jo, r.uzenet + (r.jo && i + 1 < R.f.length ? ' Jöhet a következő!' : '')); } catch (x) { kiir(false, x.message || String(x)); }
    g.disabled = false;
  };
  q('.sg').onclick = () => kiir(null, 'Segítség: ' + R.f[akt].s); q('.mo').onclick = () => kiir(null, 'Egy jó megoldás: ' + R.f[akt].m);
  valt(akt); if (R.f.some((_, i) => ok(i))) szamol(-1).then(() => valt(akt)).catch(() => {});
}
