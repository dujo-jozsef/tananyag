// Python (Skulpt), SQL (sql.js) és HTML futtatása az oldalon belül
const betolt = {};
function szkript(url) {
  return betolt[url] ||= new Promise((jo, rossz) => {
    const s = document.createElement('script');
    s.src = url; s.onload = jo;
    s.onerror = () => { delete betolt[url]; rossz(new Error('A futtató nem töltődött be. Ellenőrizd az internetkapcsolatot, majd próbáld újra!')); };
    document.head.append(s);
  });
}
// A könyvtárak a közös assets/vendor mappából töltődnek be.
const KONYVTAR = '../../assets/vendor/';

// A Skulpt nem ismeri az ékezetes azonosítókat, ezért futtatás előtt átkódoljuk őket (a szövegeket nem).
function kodol(kod) {
  const cs = c => c.charCodeAt(0) > 127 && /\p{L}/u.test(c) ? 'QZ' + c.charCodeAt(0).toString(16).padStart(4, '0') : c;
  let ki = '', i = 0;
  while (i < kod.length) {
    const c = kod[i];
    if (c === '#') { while (i < kod.length && kod[i] !== '\n') ki += kod[i++]; continue; }
    if (c === '"' || c === "'") {
      const f = /(^|[^\w])[fF]$/.test(kod.slice(Math.max(0, i - 2), i));
      const h = kod.startsWith(c.repeat(3), i) ? c.repeat(3) : c;
      ki += h; i += h.length;
      let m = 0;
      while (i < kod.length && !(m === 0 && kod.startsWith(h, i))) {
        if (kod[i] === '\\') { ki += kod[i] + (kod[i + 1] || ''); i += 2; continue; }
        if (h.length === 1 && kod[i] === '\n') break;
        if (f && m === 0 && (kod.startsWith('{{', i) || kod.startsWith('}}', i))) { ki += kod.substr(i, 2); i += 2; continue; }
        if (f && kod[i] === '{') m++;
        else if (f && kod[i] === '}' && m) m--;
        if (m && (kod[i] === '"' || kod[i] === "'")) {
          const b = kod[i]; ki += kod[i++];
          while (i < kod.length && kod[i] !== b) ki += kod[i++];
          ki += b; i++; continue;
        }
        ki += m ? cs(kod[i]) : kod[i]; i++;
      }
      if (kod.startsWith(h, i)) { ki += h; i += h.length; }
      continue;
    }
    ki += cs(c); i++;
  }
  return ki;
}
const vissza = s => s.replace(/QZ([0-9a-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
const FAJL = `
import _adat
class _F:
    def __init__(self, nev, mod):
        self.nev = nev
        self.mod = mod
        self.hely = 0
        if 'w' in mod:
            _adat.t[nev] = ''
        elif 'a' in mod:
            _adat.t[nev] = _adat.t.get(nev, '')
        elif nev not in _adat.t:
            raise IOError('nincs ilyen fajl: ' + nev)
    def read(self, n=-1):
        s = _adat.t[self.nev][self.hely:]
        if n >= 0:
            s = s[:n]
        self.hely += len(s)
        return s
    def readline(self):
        s = _adat.t[self.nev][self.hely:]
        i = s.find('\\n')
        if i >= 0:
            s = s[:i + 1]
        self.hely += len(s)
        return s
    def readlines(self):
        l = []
        s = self.readline()
        while s != '':
            l.append(s)
            s = self.readline()
        return l
    def __iter__(self):
        return iter(self.readlines())
    def write(self, s):
        _adat.t[self.nev] = _adat.t[self.nev] + s
        return len(s)
    def flush(self):
        pass
    def close(self):
        if 'w' in self.mod or 'a' in self.mod:
            print('[' + self.nev + ' tartalma mentve:]')
            print(_adat.t[self.nev])
            self.mod = 'r'
    def __enter__(self):
        return self
    def __exit__(self, a, b, c):
        self.close()
def open(nev, mode='r', encoding=None):
    return _F(nev, mode)
`;
const HIBAK = [[/^NameError/, 'Olyan nevet használsz, amely még nem létezik. Elgépelted, vagy lemaradt az idézőjel?'], [/^(SyntaxError|IndentationError|TokenError)/, 'Nyelvtani hiba: nézd meg a kettőspontokat, zárójeleket, idézőjeleket és a behúzást!'], [/^TypeError/, 'Nem összeillő típusok: például szöveget és számot próbálsz összeadni.'], [/^ValueError/, 'Az érték nem alakítható át: például int() kapott betűket.'], [/^IndexError/, 'Nincs ennyi elem a listában. Az első elem sorszáma 0!'], [/^KeyError/, 'Nincs ilyen kulcs a szótárban.'], [/^ZeroDivisionError/, 'Nullával nem lehet osztani.'], [/^TimeLimitError/, 'Túl sokáig futott: valószínűleg végtelen ciklus. Változik a feltételben szereplő változó?'], [/^IOError/, 'Nincs ilyen nevű fájl. Ellenőrizd a fájlnevet!']];
// A Python-mag: ir(szöveg) kapja a kiírást, kerdez(szöveg) adja a bemenetet. Hiba esetén a magyarázott hibaszöveggel tér vissza.
async function pyMag(kod, { ir, kerdez, limit }) {
  await szkript(KONYVTAR + 'skulpt.min.js');
  await szkript(KONYVTAR + 'skulpt-stdlib.js');
  // A Skulpt ezeknél csak az angol ábécét ismeri; így az ékezetes betűkkel is úgy működnek, mint a valódi Pythonban.
  const B = b => new Sk.builtin.bool(b), nagy = s => s !== s.toLowerCase(), kicsi = s => s !== s.toUpperCase();
  for (const [n, f] of Object.entries({
    isupper() { return B(nagy(this.v) && !kicsi(this.v)); }, islower() { return B(kicsi(this.v) && !nagy(this.v)); },
    isalpha() { return B(/^\p{L}+$/u.test(this.v)); }, isalnum() { return B(/^[\p{L}\p{N}]+$/u.test(this.v)); },
    title() { return new Sk.builtin.str(this.v.replace(/\p{L}+/gu, w => w[0].toUpperCase() + w.slice(1).toLowerCase())); }
  })) { const d = Sk.builtin.str.prototype[n]; d.$meth = d.d$def.$meth = f; }
  const modul = { 'src/lib/_fajl.py': FAJL, 'src/lib/_adat.py': 't = ' + JSON.stringify(window.FAJLOK || {}) };
  for (const [n, t] of Object.entries(window.MODULOK || {})) modul['src/lib/' + n] = kodol(t);
  let hossz = 0;
  Sk.configure({
    output: t => { hossz += t.length; if (hossz > 60000) throw new Error('Túl sok kiírás, leállítottam.'); ir(vissza(t)); },
    read: x => { if (modul[x] !== undefined) return modul[x]; if (Sk.builtinFiles.files[x] === undefined) throw 'nincs: ' + x; return Sk.builtinFiles.files[x]; },
    __future__: Sk.python3, inputfunTakesPrompt: true, execLimit: limit, yieldLimit: 100, inputfun: kerdez
  });
  try {
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, 'from _fajl import open\n' + kodol(kod), true));
  } catch (e) {
    const t = vissza(String(e)).replace(/on line (\d+).*$/s, (_, n) => n > 1 ? '– ' + (n - 1) + '. sor' : '');
    const m = HIBAK.find(h => h[0].test(t));
    return t + (m ? '\n' + m[1] : '');
  }
}
async function python(kod, ki) {
  ki.textContent = 'A Python betöltése…';
  let elso = true;
  const ir = (t, o) => { if (elso) { ki.textContent = ''; elso = false; } const s = document.createElement('span'); s.textContent = t; if (o) s.className = o; ki.append(s); ki.scrollTop = ki.scrollHeight; };
  const h = await pyMag(kod, { ir, limit: 600000, kerdez: kerdes => new Promise(kesz => {
    ir(kerdes || '');
    const b = document.createElement('input'); b.setAttribute('aria-label', 'A program bemenete'); b.autocomplete = 'off';
    const l = document.createElement('small'); l.textContent = ' írd be, majd Enter'; ki.append(b, l); b.focus({ preventScroll: true });
    b.onkeydown = e => { if (e.key !== 'Enter') return; const v = b.value; b.remove(); l.remove(); ir(v + '\n'); kesz(v); };
  }) });
  if (h) ir((elso ? '' : '\n') + h, 'er'); else if (elso) ir('(A program lefutott, de nem írt ki semmit.)');
}
let ab, SQLM, tiszta;
async function abNyit() {
  if (!ab) {
    await szkript(KONYVTAR + 'sql-asm-1.13.0.js');
    const S = await initSqlJs(), v = await fetch('adatbazis.json');
    if (!v.ok) throw new Error('Az adatbázis nem töltődött be. Frissítsd az oldalt!');
    const sorok = await v.json(), d = new S.Database();
    d.run('BEGIN');
    for (const x of sorok) {
      if (x.oszlopok) { d.run('CREATE TABLE ' + x.tabla + ' (' + x.oszlopok.join(', ') + ')'); continue; }
      const p = d.prepare('INSERT INTO ' + x.tabla + ' VALUES (' + x.sorok[0].map(() => '?').join() + ')');
      x.sorok.forEach(s => p.run(s)); p.free();
    }
    d.run('COMMIT'); tiszta = d.export(); SQLM = S; ab = new S.Database(tiszta); d.close();
  }
}
async function sql(kod, ki) {
  ki.textContent = 'Az adatbázis betöltése…';
  await abNyit();
  ki.textContent = '';
  try {
    const e = ab.exec(kod);
    if (!e.length) { ki.textContent = /^\s*select/i.test(kod) ? '0 találat.' : 'Kész, ' + ab.getRowsModified() + ' sor változott.'; return; }
    for (const { columns, values } of e) {
      const t = document.createElement('table'), sor = (l, c) => { const r = t.insertRow(); l.forEach(x => { const m = document.createElement(c); m.textContent = x ?? 'NULL'; r.append(m); }); };
      sor(columns, 'th'); values.slice(0, 50).forEach(v => sor(v, 'td'));
      const p = document.createElement('div'); p.textContent = values.length + ' sor' + (values.length > 50 ? ' (az első 50 látszik)' : ''); ki.append(p, t);
    }
  } catch (e) { const s = document.createElement('span'); s.className = 'er'; s.textContent = 'SQL-hiba: ' + e.message; ki.append(s); }
}
function html(kod, ki) {
  const d = document.createElement('div');
  ki.replaceChildren(d);
  const a = d.attachShadow({ mode: 'open' }), t = new DOMParser().parseFromString(kod, 'text/html');
  t.querySelectorAll('script,iframe,link').forEach(e => e.remove());
  const st = [...t.querySelectorAll('style')].map(s => s.textContent).join('\n').replace(/(^|[\s,}])(body|html)(?=[\s,{])/g, '$1.lap');
  a.innerHTML = '<style>.lap{background:#fff;color:#111;padding:12px;font:16px/1.4 serif;white-space:normal}</style>';
  const s = document.createElement('style'); s.textContent = st;
  const l = document.createElement('div'); l.className = 'lap'; l.append(...t.body.childNodes); a.append(s, l);
  l.querySelectorAll('a').forEach(x => x.addEventListener('click', e => e.preventDefault()));
}
// ---- Automatikus ellenőrzés: { jo, uzenet }
const egyszeru = s => s.toLowerCase().replace(/\s+/g, ' ');
async function pyEllenor(kod, f) {
  if (!kod.replace(/#.*$/gm, '').trim()) return { jo: false, uzenet: 'Még nem írtál programot.' };
  for (const [i, t] of f.t.entries()) {
    let ki = '', n = 0; const be = t.be || [];
    const h = await pyMag(kod + (t.hiv ? '\nprint("\\n@@@")\n' + t.hiv : ''), { limit: 5000, ir: s => ki += s, kerdez: () => { if (n > be.length + 30) throw new Error('A program túl sokszor kér adatot. Mikor áll le a ciklus?'); return Promise.resolve(String(be[n++] ?? '')); } });
    const mivel = be.length ? ` Ezzel a bemenettel próbáltam: ${be.map(b => b === '' ? '(üres)' : b).join(', ')}.` : t.hiv ? ` Ezt próbáltam: ${t.hiv.trim().split('\n').pop()}` : '';
    if (h) return { jo: false, uzenet: 'Hibával leállt: ' + h + mivel };
    if (t.hiv) ki = ki.split('@@@').pop();
    const sz = (ki.match(/-?\d+(?:\.\d+)?/g) || []).map(Number), e = egyszeru(ki); let hol = 0;
    const van = k => k.koz ? sz.some(x => x >= k.koz[0] && x <= k.koz[1]) : typeof k === 'number' ? sz.some(x => Math.abs(x - k) < .0051 + Math.abs(k) * 1e-6) : e.includes(egyszeru(k));
    const kapott = '\nA programod ezt írta ki: ' + (ki.trim().slice(0, 200) || '(semmit)');
    if (t.sor) { for (const k of t.ki) { const j = typeof k === 'number' ? sz.findIndex((x, q) => q >= hol && Math.abs(x - k) < .0051) : e.indexOf(egyszeru(k), hol); if (j < 0) return { jo: false, uzenet: `Hiányzik vagy rossz helyen van: ${k}.${mivel}${kapott}` }; hol = j + 1; } }
    else for (const k of t.ki || []) if (!van(k)) return { jo: false, uzenet: `A kiírásban ennek is szerepelnie kellene: ${k.koz ? `egy szám ${k.koz[0]} és ${k.koz[1]} között` : k}.${mivel}${kapott}` };
    for (const k of t.nem || []) if (van(k)) return { jo: false, uzenet: `Ennek most nem szabadna megjelennie: ${k}.${mivel}${kapott}` };
  }
  return { jo: true, uzenet: f.t.length > 1 ? `Mind a(z) ${f.t.length} próbán átment.` : 'Jó eredményt ad.' };
}
async function sqlEllenor(kod, f) {
  if (!kod.replace(/--.*$/gm, '').trim()) return { jo: false, uzenet: 'Még nem írtál lekérdezést.' };
  await abNyit();
  const egy = new SQLM.Database(tiszta), ketto = new SQLM.Database(tiszta);
  try {
    const ujra = /^\s*(update|insert|delete)/i.test(f.m), v = f.m.trim().replace(/;$/, '').split(';').pop();
    const kell = egy.exec(f.m).pop(); let kap;
    try { kap = ketto.exec(kod).pop(); if (ujra) kap = ketto.exec(v).pop(); } catch (e) { return { jo: false, uzenet: 'SQL-hiba: ' + e.message }; }
    if (!kap) return { jo: false, uzenet: `A lekérdezésed nem ad eredményt, pedig ${kell.values.length} sor kellene.` };
    if (kap.columns.length !== kell.columns.length) return { jo: false, uzenet: `${kell.columns.length} oszlop kellene (${kell.columns.join(', ')}), a tiéd ${kap.columns.length} oszlopot ad.` };
    if (kap.values.length !== kell.values.length) return { jo: false, uzenet: `${kell.values.length} sor kellene, a tiéd ${kap.values.length} sort ad. ${kap.values.length > kell.values.length ? 'Hiányzik egy feltétel, vagy kell a DISTINCT?' : 'Túl szigorú a feltétel?'}` };
    const c = x => typeof x === 'number' ? String(Math.round(x * 100) / 100) : String(x);
    const sor = (t, r) => t.values.map(v => r.map(i => c(v[i])).join('\u0001')), n = kell.columns.length, id = [...Array(n).keys()];
    const perm = a => a.length < 2 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
    const k = sor(kell, id), kr = [...k].sort().join('\n');
    const p = (n < 6 ? perm(id) : [id]).find(p => sor(kap, p).sort().join('\n') === kr);
    if (!p) return { jo: false, uzenet: 'A sorok száma jó, de az értékek mások. Nézd meg a kiválasztott oszlopokat és a feltételt!' };
    if (f.rend && sor(kap, p).join('\n') !== k.join('\n')) return { jo: false, uzenet: 'Az adatok jók, de a sorrend más. Nézd meg az ORDER BY részt!' };
    return { jo: true, uzenet: `Pontosan a várt ${k.length} sor.` };
  } finally { egy.close(); ketto.close(); }
}
function htmlEllenor(kod, f) {
  const d = new DOMParser().parseFromString(kod, 'text/html'), s = egyszeru([...d.querySelectorAll('style')].map(x => x.textContent).join(' ')).replace(/\s*([:;{}])\s*/g, '$1');
  for (const [sz, mi, db = 1] of f.t) if (sz[0] === '/' ? !new RegExp(sz.slice(1)).test(s) : d.querySelectorAll(sz).length < db) return { jo: false, uzenet: 'Hiányzik: ' + mi };
  return { jo: true, uzenet: 'Minden szükséges elem megvan.' };
}
const ELLENOR = { py: pyEllenor, sql: sqlEllenor, html: htmlEllenor };
const FUTTAT = { py: python, sql, html };
