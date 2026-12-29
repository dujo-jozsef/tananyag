/* Ugróiskola – feladatbank.
   Sorok a szöveges témákban:
   ? kérdés | jó válasz | rossz | rossz | !magyarázat
   = kérdés oda ({} helyére kerül) | kérdés vissza | a:b;a:b;...   (párok)
   > utasítás | első | második | ...                               (sorrend)
   # kérdés | begépelendő válasz | !magyarázat
*/
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[r(0, a.length - 1)];
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hu = n => { const [e, t] = String(Math.abs(Math.round(n * 1000) / 1000)).split('.'); return (n < 0 ? '−' : '') + (e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : e) + (t ? ',' + t : ''); };
const num = (q, a, e, v) => ({ k: 'num', q, a: String(Math.round(a * 1000) / 1000).replace('.', ','), e, v });
const mc = (q, a, w, e, v) => { a = String(a); const s = [...new Set(w.map(String))].filter(x => x !== a); return { k: 'mc', q, a, o: mix([a, ...mix(s).slice(0, 3)]), e, v }; };
const near = (a, d = 3) => mix([a - d, a - 1, a + 1, a + d, a + 2]).filter(x => x >= 0);
const gcd = (a, b) => b ? gcd(b, a % b) : a;

/* rajzok */
const dots = n => `<svg class="fig" viewBox="0 0 220 ${n > 10 ? 176 : 92}" role="img" aria-label="Pöttyök">${Array.from({ length: n }, (_, i) => `<circle cx="${26 + (i % 5) * 42}" cy="${26 + Math.floor(i / 5) * 41}" r="15" fill="var(--coral)"/>`).join('')}</svg>`;
const clock = (h, m) => { const p = (deg, l) => { const t = (deg - 90) * Math.PI / 180; return `x2="${100 + l * Math.cos(t)}" y2="${100 + l * Math.sin(t)}"`; };
  return `<svg class="fig" viewBox="0 0 200 200" role="img" aria-label="Óralap"><circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => { const t = (i * 30 - 60) * Math.PI / 180; return `<text x="${100 + 72 * Math.cos(t)}" y="${107 + 72 * Math.sin(t)}" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">${i + 1}</text>`; }).join('')}<line x1="100" y1="100" ${p(h % 12 * 30 + m / 2, 40)} stroke="currentColor" stroke-width="9" stroke-linecap="round"/><line x1="100" y1="100" ${p(m * 6, 60)} stroke="var(--coral)" stroke-width="6" stroke-linecap="round"/></svg>`; };
const bar = (a, b) => `<svg class="fig" viewBox="0 0 304 74" role="img" aria-label="Részekre osztott csík">${Array.from({ length: b }, (_, i) => `<rect x="${2 + i * 300 / b}" y="4" width="${300 / b}" height="66" fill="${i < a ? 'var(--coral)' : 'transparent'}" stroke="currentColor" stroke-width="4"/>`).join('')}</svg>`;
const rect = (a, b, u) => `<svg class="fig" viewBox="0 0 260 150" role="img" aria-label="Téglalap"><rect x="20" y="16" width="180" height="96" fill="var(--sun)" stroke="currentColor" stroke-width="4"/><text x="110" y="138" text-anchor="middle" font-size="19" font-weight="700" fill="currentColor">${a} ${u}</text><text x="208" y="70" font-size="19" font-weight="700" fill="currentColor">${b} ${u}</text></svg>`;
const tri = (a, b, c) => `<svg class="fig" viewBox="0 0 270 170" role="img" aria-label="Derékszögű háromszög"><path d="M50 16V136H220Z" fill="var(--sun)" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M50 118H68V136" fill="none" stroke="currentColor" stroke-width="3"/><text x="42" y="82" text-anchor="end" font-size="19" font-weight="700" fill="currentColor">${a}</text><text x="130" y="160" text-anchor="middle" font-size="19" font-weight="700" fill="currentColor">${b}</text><text x="146" y="66" font-size="19" font-weight="700" fill="currentColor">${c}</text></svg>`;

const ROM = n => [['M', 1000], ['CM', 900], ['D', 500], ['CD', 400], ['C', 100], ['XC', 90], ['L', 50], ['XL', 40], ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]].reduce((s, [l, v]) => { while (n >= v) { s += l; n -= v; } return s; }, '');
const JLY = 'gólya:ly bagoly:ly hajó:j papagáj:j folyó:ly mély:ly sajt:j kályha:ly tojás:j helyes:ly pulyka:ly osztály:ly vaj:j lyuk:ly bojt:j zászlóalj:j muszáj:j hólyag:ly ibolya:ly tej:j selyem:ly majom:j fáj:j moly:ly gally:ly fejsze:j kristály:ly sirály:ly súly:ly bivaly:ly lajhár:j karaj:j uszály:ly pehely:ly éjszaka:j kehely:ly borbély:ly paréj:j lakáj:j szabály:ly'.split(' ').map(x => x.split(':'));
const jly = () => { const [w, l] = pick(JLY); const g = w.replace(l, '_'); return mc(`j vagy ly? ${g}`, l, [l === 'j' ? 'ly' : 'j'], `Helyesen: ${w}.`); };
const SZO = 'alma:al-ma macska:macs-ka iskola:is-ko-la ablak:ab-lak kerítés:ke-rí-tés pillangó:pil-lan-gó villamos:vil-la-mos szekrény:szek-rény barátság:ba-rát-ság asztal:asz-tal kocsi:ko-csi elefánt:e-le-fánt ceruza:ce-ru-za hegedű:he-ge-dű katicabogár:ka-ti-ca-bo-gár torta:tor-ta uborka:u-bor-ka könyv:könyv híd:híd teknős:tek-nős'.split(' ').map(x => x.split(':'));

const SUBJ = {
  mat: ['Matematika', 'számok, mérés, alakzatok'], mag: ['Magyar', 'nyelvtan és olvasás'], ang: ['Angol', 'szavak és nyelvtan'], tor: ['Történelem', 'őskortól ma-ig'],
  kor: ['Környezetismeret', 'természet körülöttünk'], ter: ['Természettudomány', 'élővilág és Föld'], bio: ['Biológia', 'élőlények, emberi test'], fiz: ['Fizika', 'mozgás, erő, áram'],
  kem: ['Kémia', 'anyagok és reakciók'], fol: ['Földrajz', 'Föld és országok']
};
SUBJ.tor[1] = 'az őskortól napjainkig';

const T = []; // {id,s,g,n,gen|src}
const add = (s, g, n, x) => T.push({ id: s + g + '-' + (T.filter(t => t.s === s && t.g === g).length + 1), s, g, n, [typeof x === 'function' ? 'gen' : 'src']: x });

/* ---------- MATEMATIKA ---------- */
add('mat', 1, 'Számlálás 20-ig', () => { const n = r(3, 20); return num('Hány pöttyöt látsz?', n, `Ötösével számolva: ${n} pötty van.`, dots(n)); });
add('mat', 1, 'Összeadás, kivonás 20-ig', () => { const a = r(2, 12), b = r(1, 20 - a); return r(0, 1) ? num(`${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}`) : num(`${a + b} − ${b} = ?`, a, `Ellenőrizd összeadással: ${a} + ${b} = ${a + b}.`); });
add('mat', 1, 'Számszomszédok és relációk', () => { const n = r(2, 19), m = r(1, 20); return r(0, 1) ? (r(0, 1) ? num(`Melyik szám jön közvetlenül a ${n} után?`, n + 1, `${n} után ${n + 1} következik.`) : num(`Melyik szám áll közvetlenül a ${n} előtt?`, n - 1, `${n} előtt ${n - 1} áll.`)) : mc(`Melyik jel illik a két szám közé?  ${n} ◯ ${m}`, n < m ? '<' : n > m ? '>' : '=', ['<', '>', '='], 'A jel nyitott oldala mindig a nagyobb szám felé néz.'); });
add('mat', 2, 'Számolás 100-ig', () => { const a = r(11, 70), b = r(5, 99 - a); return r(0, 1) ? num(`${a} + ${b} = ?`, a + b, `Előbb a tízesek, aztán az egyesek: ${a + b}.`) : num(`${a + b} − ${a} = ?`, b, `Ellenőrizd: ${b} + ${a} = ${a + b}.`); });
add('mat', 2, 'Szorzás 2-vel, 5-tel, 10-zel', () => { const a = pick([2, 5, 10]), b = r(1, 10); return r(0, 2) ? num(`${b} · ${a} = ?`, a * b, `${b} · ${a} = ${a * b}`) : num(`${a * b} : ${a} = ?`, b, `Mert ${b} · ${a} = ${a * b}.`); });
add('mat', 2, 'Az óra', () => { const h = r(1, 12), m = pick([0, 15, 30, 45]), n = h % 12 + 1; const f = (x, y) => y === 0 ? `${x} óra` : `${['', 'negyed', 'fél', 'háromnegyed'][y / 15]} ${x % 12 + 1}`; return mc('Mennyi az idő?', f(h, m), [f(n, m), f(h, (m + 15) % 60), f(h, (m + 30) % 60), f(n, (m + 45) % 60)], `A kismutató az órát, a nagymutató a percet jelzi: ${f(h, m)}.`, clock(h, m)); });
add('mat', 3, 'Szorzótábla', () => { const a = r(3, 9), b = r(3, 10); return r(0, 1) ? num(`${a} · ${b} = ?`, a * b, `${a} · ${b} = ${a * b}`) : num(`${a * b} : ${a} = ?`, b, `Mert ${b} · ${a} = ${a * b}.`); });
add('mat', 3, 'Műveletek 1000-ig', () => { const a = r(110, 600), b = r(40, 390); return r(0, 1) ? num(`${a} + ${b} = ?`, a + b, `Egyesek, tízesek, százasok: ${a + b}.`) : num(`${a + b} − ${b} = ?`, a, `Ellenőrizd: ${a} + ${b} = ${a + b}.`); });
add('mat', 3, 'Mértékegységek', () => { const [f, t, x] = pick([['m', 'cm', 100], ['cm', 'mm', 10], ['km', 'm', 1000], ['kg', 'dkg', 100], ['l', 'dl', 10], ['óra', 'perc', 60], ['kg', 'g', 1000], ['m', 'dm', 10]]), n = r(2, 9); return num(`${n} ${f} = ? ${t}`, n * x, `1 ${f} = ${x} ${t}, ezért ${n} ${f} = ${n * x} ${t}.`); });
add('mat', 4, 'Szorzás és osztás fejben', () => { const a = r(12, 99), b = r(3, 9); return r(0, 1) ? num(`${a} · ${b} = ?`, a * b, `Bontsd fel: ${a - a % 10} · ${b} + ${a % 10} · ${b} = ${a * b}.`) : num(`${a * b} : ${b} = ?`, a, `Mert ${a} · ${b} = ${a * b}.`); });
add('mat', 4, 'Törtrészek', () => { const b = r(3, 8), a = r(1, b - 1); return mc('A csík hányad része színes?', `${a}/${b}`, [`${b - a}/${b}`, `${a}/${b + 1}`, `${b}/${a}`, `${a}/${b - a}`, `${a + 1}/${b + 1}`], `${b} egyforma részből ${a} színes, ez ${a}/${b}.`, bar(a, b)); });
add('mat', 4, 'Római számok', () => { const n = r(4, 120); return r(0, 1) ? num(`Melyik szám ez?  ${ROM(n)}`, n, `${ROM(n)} = ${n}`) : mc(`Hogyan írod római számmal: ${n}?`, ROM(n), [ROM(n + 1), ROM(n + 5), ROM(Math.max(1, n - 1)), ROM(n + 10)], `${n} = ${ROM(n)}`); });
add('mat', 4, 'Kerület és terület', () => { const a = r(5, 12), b = r(2, a - 1); return r(0, 1) ? num('Hány cm a téglalap kerülete?', 2 * (a + b), `2 · (${a} + ${b}) = ${2 * (a + b)} cm`, rect(a, b, 'cm')) : num('Hány cm² a téglalap területe?', a * b, `${a} · ${b} = ${a * b} cm²`, rect(a, b, 'cm')); });
add('mat', 5, 'Negatív számok', () => { const a = r(-12, 12), b = r(1, 15); return r(0, 1) ? num(`${hu(a)} − ${b} = ?`, a - b, `A számegyenesen ${hu(a)}-tól ${b} lépés balra: ${hu(a - b)}.`.replace(/(\S+)-tól/, 'a(z) $1 helyéről')) : num(`${hu(-b)} + ${Math.abs(a) + 1} = ?`, Math.abs(a) + 1 - b, `A számegyenesen jobbra lépünk: ${hu(Math.abs(a) + 1 - b)}.`); });
add('mat', 5, 'Törtek összeadása', () => { const n = r(5, 12), a = r(1, n - 2), b = r(1, n - 1 - a); return mc(`${a}/${n} + ${b}/${n} = ?`, `${a + b}/${n}`, [`${a + b}/${2 * n}`, `${a + b + 1}/${n}`, a * b === 2 * (a + b) ? `1/${n + 2}` : `${a * b}/${2 * n}`, `${a + b}/${n + 1}`], `Azonos nevezőnél csak a számlálókat adjuk össze: ${a + b}/${n}.`); });
add('mat', 5, 'Tizedes törtek', () => { const a = r(11, 98) / 10, b = r(11, 98) / 10, c = r(1001, 9998) / 1000; return pick([() => num(`${hu(a)} + ${hu(b)} = ?`, a + b, `Vesszőt vessző alá: ${hu(a + b)}.`), () => num(`${hu(a)} · 100 = ?`, a * 100, `A tizedesvessző két hellyel jobbra lép: ${hu(a * 100)}.`), () => num(`${hu(b * 10)} : 100 = ?`, b / 10, `A tizedesvessző két hellyel balra lép: ${hu(b / 10)}.`), () => mc(`Kerekítsd egészre: ${hu(c)}`, Math.round(c), [Math.floor(c), Math.ceil(c), Math.round(c) + 1, Math.round(c) - 1], 'A tizedek helyén álló számjegy dönt: 5-től felfelé.')])(); });
add('mat', 6, 'Százalékszámítás', () => { const p = pick([5, 10, 20, 25, 30, 40, 50, 75]), a = r(2, 20) * 20; return r(0, 2) ? num(`Mennyi a(z) ${a} ${p}%-a?`, a * p / 100, `${a} : 100 · ${p} = ${hu(a * p / 100)}`) : num(`Egy ${a * 100} Ft-os pulóver ${p}%-kal olcsóbb lett. Hány Ft most?`, a * (100 - p), `A megmaradó rész ${100 - p}%: ${hu(a * (100 - p))} Ft.`); });
add('mat', 6, 'Oszthatóság', () => { const d = pick([3, 4, 6, 9]), a = d * r(20, 110); const w = []; while (w.length < 3) { const x = r(60, 990); if (x % d && !w.includes(x)) w.push(x); } return mc(`Melyik szám osztható ${d}-${{ 3: 'mal', 4: 'gyel', 6: 'tal', 9: 'cel' }[d]}?`, a, w, { 3: 'A 3-as szabály: a számjegyek összege osztható 3-mal.', 4: 'A 4-es szabály: az utolsó két jegyből álló szám osztható 4-gyel.', 6: 'A 6-os szabály: páros, és a számjegyek összege osztható 3-mal.', 9: 'A 9-es szabály: a számjegyek összege osztható 9-cel.' }[d]); });
add('mat', 6, 'Szögek és háromszögek', () => { const a = r(25, 85), b = r(25, 85); return r(0, 1) ? num(`Egy háromszög két szöge ${a}° és ${b}°. Hány fokos a harmadik?`, 180 - a - b, `A szögek összege 180°: 180 − ${a} − ${b} = ${180 - a - b}.`) : num(`Hány fokos a(z) ${a}°-os szög mellékszöge?`, 180 - a, `Mellékszögek összege 180°: 180 − ${a} = ${180 - a}.`); });
add('mat', 6, 'Arányos következtetés', () => { const n = r(2, 6), e = r(3, 12) * 50, m = n + r(1, 5); return num(`${n} füzet ${n * e} Ft. Hány Ft ${m} ugyanilyen füzet?`, m * e, `Egy füzet ${n * e} : ${n} = ${e} Ft, így ${m} füzet ${hu(m * e)} Ft.`); });
add('mat', 7, 'Egyenletek', () => { const x = r(-6, 12), a = r(2, 9), b = r(1, 20); return num(`${a}x + ${b} = ${hu(a * x + b)}.  Mennyi x?`, x, `${a}x = ${hu(a * x)}, tehát x = ${hu(x)}.`); });
add('mat', 7, 'Hatványozás', () => { const a = r(2, 6), n = r(2, a < 4 ? 5 : 3), m = r(2, 5); return r(0, 1) ? num(`Mennyi ${a} ${{ 2: 'második', 3: 'harmadik', 4: 'negyedik', 5: 'ötödik' }[n]} hatványa?`, a ** n, `${Array(n).fill(a).join(' · ')} = ${hu(a ** n)}`) : mc(`${a}^${n} · ${a}^${m} = ?`, `${a}^${n + m}`, [`${a}^${n * m}`, `${a * a}^${n + m}`, `${a}^${n + m + 1}`, `${2 * a}^${n + m}`], 'Azonos alapú hatványok szorzásakor a kitevőket összeadjuk.'); });
add('mat', 7, 'Algebrai kifejezések', () => { const a = r(2, 6), b = r(1, 9), x = r(-4, 6), c = r(2, 5); return r(0, 1) ? num(`Mennyi ${a}x − ${b}, ha x = ${hu(x)}?`, a * x - b, `${a} · ${x < 0 ? '(' + hu(x) + ')' : x} − ${b} = ${hu(a * x - b)}`) : mc(`Bontsd fel a zárójelet: ${a}(${c}x + ${b})`, `${a * c}x + ${a * b}`, [`${a * c}x + ${b}`, `${a + c}x + ${a * b}`, `${a * c}x + ${a + b}`, `${c}x + ${a * b}`], 'A zárójel minden tagját megszorozzuk.'); });
add('mat', 7, 'A kör', () => { const R = r(2, 10); return r(0, 1) ? num(`Egy kör sugara ${R} cm. Hány cm a kerülete? (π ≈ 3,14)`, 2 * R * 3.14, `2 · ${R} · 3,14 = ${hu(2 * R * 3.14)} cm`) : num(`Egy kör sugara ${R} cm. Hány cm² a területe? (π ≈ 3,14)`, R * R * 3.14, `${R} · ${R} · 3,14 = ${hu(R * R * 3.14)} cm²`); });
add('mat', 8, 'Pitagorasz-tétel', () => { const [p, q, s] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [7, 24, 25]]); return r(0, 1) ? num('Milyen hosszú az átfogó?', s, `${p}² + ${q}² = ${p * p + q * q} = ${s}²`, tri(p, q, '?')) : num('Milyen hosszú a hiányzó befogó?', q, `${s}² − ${p}² = ${q * q} = ${q}²`, tri(p, '?', s)); });
add('mat', 8, 'Lineáris függvények', () => { const m = pick([-3, -2, 2, 3, 4]), b = r(1, 7), x = r(-3, 5); return r(0, 1) ? num(`f(x) = ${hu(m)}x + ${b}.  Mennyi f(${hu(x)})?`, m * x + b, `Írd x helyére: ${hu(m * x)} + ${b} = ${hu(m * x + b)}.`) : num(`Hol metszi az y tengelyt az f(x) = ${hu(m)}x + ${b} grafikonja?`, b, `x = 0 esetén f(0) = ${b}.`); });
add('mat', 8, 'Átlag és valószínűség', () => { const a = [r(1, 5), r(1, 5), r(1, 5), r(1, 5)]; while (a.reduce((x, y) => x + y) % 2) a[3] = r(1, 5); const s = a.reduce((x, y) => x + y), p = r(2, 6), k = r(2, 6); return r(0, 1) ? num(`Négy jegy: ${a.join(', ')}. Mennyi az átlaguk?`, s / 4, `${s} : 4 = ${hu(s / 4)}`) : mc(`Egy zsákban ${p} piros és ${k} kék golyó van. Mekkora eséllyel húzol pirosat?`, `${p}/${p + k}`, [`${k}/${p + k}`, `${p}/${p + k + 1}`, `1/${p + k + 2}`, `${p + 1}/${p + k}`].filter(z => { const [i, j] = z.split('/').map(Number); return i * (p + k) !== p * j; }), `Kedvező: ${p}, összes: ${p + k}.`); });
add('mat', 8, 'Négyzetgyök és egyenletek', () => { const n = r(4, 15), x = r(-5, 9), a = r(4, 8), c = r(1, 3), b = r(1, 12), d = (a - c) * x + b; return r(0, 1) ? num(`√${n * n} = ?`, n, `Mert ${n} · ${n} = ${n * n}.`) : num(`${a}x + ${b} = ${c === 1 ? '' : c}x ${d < 0 ? '−' : '+'} ${Math.abs(d)}.  Mennyi x?`, x, `Rendezve: ${a - c}x = ${hu(d - b)}, tehát x = ${hu(x)}.`); });

/* ---------- MAGYAR ---------- */
add('mag', 1, 'Magánhangzók, mássalhangzók', () => { const v = 'a á e é i í o ó ö ő u ú ü ű'.split(' '), c = 'b c d f g h j k l m n p r s t v z sz gy ny ty cs zs'.split(' '); const x = r(0, 1); return mc(`Melyik ${x ? 'magánhangzó' : 'mássalhangzó'}?`, pick(x ? v : c), mix(x ? c : v).slice(0, 3), 'A magánhangzók: a, á, e, é, i, í, o, ó, ö, ő, u, ú, ü, ű.'); });
add('mag', 1, 'Hány szótag?', () => { const [w, s] = pick(SZO), n = s.split('-').length; return num(`Hány szótagból áll ez a szó: ${w}?`, n, `Tapsold el: ${s}.`); });
add('mag', 1, 'Ellentétek', '= Mi az ellentéte: {}? | Mi az ellentéte: {}? | nagy:kicsi;hideg:meleg;sötét:világos;gyors:lassú;tele:üres;magas:alacsony;fent:lent;vidám:szomorú;száraz:nedves;kemény:puha;éjjel:nappal;hosszú:rövid');
add('mag', 2, 'j vagy ly?', jly);
add('mag', 2, 'Elválasztás', () => { const [w, s] = pick(SZO.filter(x => x[1].includes('-'))), k = s.split('-'); const w2 = new Set(); for (let i = 1; i < w.length; i++) w2.add(w.slice(0, i) + '-' + w.slice(i)); const good = new Set(); for (let i = 1; i < k.length; i++) if (k.slice(0, i).join('').length > 1 || k.length === 2) good.add(k.slice(0, i).join('') + '-' + k.slice(i).join('')); return mc(`Melyik a helyes elválasztás: ${w}?`, pick([...good]), [...w2].filter(x => !good.has(x) && x[1] !== '-'), `Szótagokra bontva: ${s}.`); });
add('mag', 2, 'Rokon értelmű szavak', `= Melyik szó jelent hasonlót: {}? | Melyik szó jelent hasonlót: {}? | kutya:eb;ló:paripa;boldog:örömteli;okos:eszes;beszél:társalog;lakás:otthon;bátor:merész;fut:szalad;fél:retteg;kedves:barátságos;étel:ennivaló;sír:zokog
> Tedd betűrendbe! | alma | banán | citrom | dió
> Tedd betűrendbe! | kacsa | kecske | kutya | liba
> Tedd betűrendbe! | hal | hattyú | hegy | hold`);
add('mag', 3, 'Szófajok: főnév, ige, melléknév', () => { const S = { 'főnév': 'asztal kutya barátság eső Anna tanár felhő szabadság', ige: 'fut olvasott játszunk alszik mosolyog írtam főz repül', 'melléknév': 'piros gyors okos hatalmas budapesti finom kerek bátor' }; const f = pick(Object.keys(S)), w = pick(S[f].split(' ')); return r(0, 1) ? mc(`Milyen szófajú: ${w}?`, f, Object.keys(S), { 'főnév': 'Főnév: élőlény, tárgy vagy gondolati dolog neve (ki? mi?).', ige: 'Ige: cselekvés, történés, létezés.', 'melléknév': 'Melléknév: tulajdonság (milyen?).' }[f]) : mc(`Melyik szó ${f}?`, w, Object.keys(S).filter(x => x !== f).flatMap(x => mix(S[x].split(' ')).slice(0, 2)), { 'főnév': 'Kérdése: ki? mi?', ige: 'Azt fejezi ki, mit csinál, mi történik.', 'melléknév': 'Kérdése: milyen?' }[f]); });
add('mag', 3, 'Igeidők', `? Milyen idejű: „tegnap úsztam”? | múlt | jelen | jövő | !A múlt idő jele -t/-tt: úsz-t-am.
? Milyen idejű: „holnap úszni fogok”? | jövő | múlt | jelen | !A jövő időt a „fog” segédigével fejezzük ki.
? Milyen idejű: „éppen úszom”? | jelen | múlt | jövő | !Most történik.
? Melyik ige múlt idejű? | énekelt | énekel | énekelni fog | énekelj | !A múlt idő jele a -t.
? Melyik ige jelen idejű? | rajzolunk | rajzoltunk | rajzolni fogunk | rajzoltak | !Nincs rajta múlt idő jel.
? Tedd múlt időbe: „lát” | látott | látna | lásson | látni fog | !lát + ott
? Melyik a helyes írásmód? | hallotta | halotta | hallota | halota | !hall + otta: két l és két t.
? Melyik ige jövő idejű? | enni fog | evett | eszik | enne | !fog + főnévi igenév.`);
add('mag', 3, '-ban, -ben vagy -ba, -be?', () => { const [a, b, c, d] = pick([['A könyv a táská___ van.', 'ban', 'ba', 'hol?'], ['Tedd a könyvet a táská___!', 'ba', 'ban', 'hová?'], ['A gyerekek az iskolá___ tanulnak.', 'ban', 'ba', 'hol?'], ['Reggel elindulok az iskolá___.', 'ba', 'ban', 'hová?'], ['A hal a víz___ úszik.', 'ben', 'be', 'hol?'], ['A béka beugrott a víz___.', 'be', 'ben', 'hová?'], ['Szeged___ lakom.', 'en', 'be', 'hol?'], ['Bementünk a bolt___.', 'ba', 'ban', 'hová?'], ['A tej a hűtő___ hideg marad.', 'ben', 'be', 'hol?'], ['Öntsd a tejet a pohár___!', 'ba', 'ban', 'hová?']]); return mc(a, b, [c], `A kérdés: ${d} ${d === 'hol?' ? 'Ekkor -ban, -ben (városnévnél -n, -on, -en, -ön is).' : 'Ekkor -ba, -be.'}`); });
add('mag', 4, 'Felszólító mód helyesírása', `? Melyik a helyes? | lásd | lásad | láśd | lásdd | !lát → lásd
? Melyik a helyes: Kati, … a könyvet! | olvasd | olvasdd | olvassd | olvazsd | !A tárgyas ragozás rövid alakja: olvasd.
? Melyik a helyes? | fussatok | fusatok | fussjatok | fusjatok | !fut → fuss → fussatok
? Melyik a helyes? | nézzétek | nézétek | nézjétek | nészétek | !néz + jétek → nézzétek
? Melyik a helyes? | tanítsd | tanícsd | taníjtsd | taníccsd | !tanít + sd: írjuk a t-t is.
? Melyik a helyes? | mondjátok | monjátok | mongyátok | mondgyátok | !mond + játok: a szótövet megőrizzük.
? Melyik a helyes? | vigyázz! | vigyáz! | vigyázj! | vigyász! | !Felszólításnál két z: vigyázz!
? Melyik a helyes? | higgy | hidj | higyj | hígy | !hisz → higgy`);
add('mag', 4, 'Tulajdonnevek írása', `? Melyik a helyes? | Balaton | balaton | BalaTon | !Földrajzi név: nagy kezdőbetű.
? Melyik a helyes? | Margit híd | Margithíd | Margit-híd | margit híd | !Hidak neve: a köznév külön, kisbetűvel.
? Melyik a helyes? | Petőfi utca | Petőfi Utca | petőfi utca | Petőfi-utca | !Az „utca” külön, kisbetűvel.
? Melyik a helyes? | budapesti | Budapesti | buda-pesti | !Az -i képzős melléknév kisbetűs.
? Melyik a helyes? | Duna-part | Dunapart | Duna part | duna-part | !Földrajzi név + köznév jelölt összetételben kötőjeles.
? Melyik a helyes? | Magyarország | Magyar-ország | magyarország | Magyar Ország | !Az országnevet egybeírjuk.
? Melyik a helyes? | karácsony | Karácsony | Karácsonykor | !Az ünnepek nevét kisbetűvel írjuk.
? Melyik a helyes? | Vuk (a kisróka neve) | vuk (a kisróka neve) | VuK (a kisróka neve) | !Állatnév is tulajdonnév.`);
add('mag', 4, 'Szólások', '= Mit jelent: „{}”? | Melyik szólás jelenti ezt: {}? | itatja az egereket:sír;fején találja a szöget:pontosan rátapint a lényegre;lógatja az orrát:szomorú;kiveri a hideg:nagyon megijed vagy irtózik;töri a fejét:erősen gondolkodik;fülig ér a szája:nagyon örül;egy húron pendülnek:egyetértenek;se füle, se farka:értelmetlen;kígyót-békát kiált valakire:szidalmaz;ég a pofája:szégyelli magát;kutyából nem lesz szalonna:a rossz természet nem változik;két legyet üt egy csapásra:egyszerre két dolgot intéz el');
add('mag', 5, 'Hangrend', () => { const S = { 'mély hangrendű': 'alma ajtó kapu udvar maros lovas hajós kanál', 'magas hangrendű': 'kerek ezüst gyűrű tündér szekér erdő fűző felhő', 'vegyes hangrendű': 'ceruza béka tányér virág kávé hernyó leány kréta' }; const f = pick(Object.keys(S)), w = pick(S[f].split(' ')); return mc(`Milyen hangrendű: ${w}?`, f, Object.keys(S), 'Mély: a, á, o, ó, u, ú. Magas: e, é, i, í, ö, ő, ü, ű. Ha mindkettő van benne: vegyes.'); });
add('mag', 5, 'Közmondások', '= Fejezd be: {}… | Melyik kezdet illik hozzá: …{} | Ki korán kel,:aranyat lel;Aki másnak vermet ás,:maga esik bele;Lassan járj,:tovább érsz;Nem mind arany,:ami fénylik;Sok lúd:disznót győz;Addig nyújtózkodj,:amíg a takaród ér;Ajándék lónak:ne nézd a fogát;Addig jár a korsó a kútra,:míg el nem törik;Jó munkához:idő kell;Amilyen a mosdó,:olyan a törülköző');
add('mag', 5, 'János vitéz', `? Ki írta a János vitézt? | Petőfi Sándor | Arany János | Vörösmarty Mihály | Fazekas Mihály | !Petőfi 1844-ben írta.
? Mi volt Jancsi eredeti foglalkozása? | juhász | huszár | kovács | halász | !A nyájat őrizte a falu határában.
? Hogy hívják Jancsi szerelmét? | Iluska | Juliska | Piroska | Rozika | !Iluska a patakban mosott.
? Ki nevezte el János vitéznek? | a francia király | a török basa | a tatár fejedelem | az óriáskirály | !A királylány megmentése után.
? Mit talált Jancsi Iluska sírján? | egy szál rózsát | egy furulyát | egy gyűrűt | egy tarisznyát | !Ezt dobta később az élet vizébe.
? Hol lett végül János vitéz király? | Tündérországban | Franciaországban | Óriásországban | Lengyelországban | !Iluskával együtt uralkodik.
? Mivel hívhatta segítségül az óriásokat? | egy síppal | egy kürttel | egy dobbal | egy haranggal | !Az óriások királyától kapta.
> Tedd időrendbe az eseményeket! | elvész a nyáj | a zsiványtanyán jár | megmenti a királylányt | legyőzi az óriáskirályt | Tündérországba ér`);
add('mag', 6, 'Toldi', `? Ki írta a Toldit? | Arany János | Petőfi Sándor | Jókai Mór | Kölcsey Ferenc | !1846-ban a Kisfaludy Társaság pályázatára.
? Hogy hívják Toldi Miklós bátyját? | György | Bence | Lőrinc | Mátyás | !György az udvarban élt, és ki akarta semmizni öccsét.
? Hogy hívják a hűséges szolgát? | Bence | György | Péter | Miska | !Ő vitt ételt Miklósnak a nádasba.
? Melyik falu szerepel Toldi otthonaként? | Nagyfalu | Kisfalu | Szalonta | Nádudvar | !Itt állt a Toldi család háza.
? Mely állatokat győzte le Miklós a nádasban? | farkasokat | medvéket | vaddisznókat | hiúzokat | !A két öreg farkassal birkózott meg.
? Kit győzött le a pesti szigeten? | a cseh vitézt | a török vitézt | a tatár kánt | a német lovagot | !Az özvegy két fiáért állt bosszút.
? Melyik király udvarába került? | Nagy Lajos | Mátyás király | Károly Róbert | Szent István | !A mű a 14. században játszódik.
? Hány énekből áll a Toldi? | 12 | 6 | 10 | 27 | !Tizenkét ének, elő- és utóhanggal.`);
add('mag', 6, 'Számnév, névmás, igenév', () => { const S = { 'számnév': 'három sok ötödik kevés harmad', 'névmás': 'ő ez aki enyém valaki', 'főnévi igenév': 'futni olvasni látni enni aludni', 'névutó': 'alatt mögött mellett között után' }; const f = pick(Object.keys(S)), w = pick(S[f].split(' ')); return mc(`Milyen szófajú: ${w}?`, f, Object.keys(S), { 'számnév': 'Mennyiséget vagy sorrendet jelöl.', 'névmás': 'Más szót helyettesít.', 'főnévi igenév': 'A -ni képző ismerhető fel rajta.', 'névutó': 'A névszó után áll: az asztal alatt.' }[f]); });
add('mag', 6, 'Írásjelek és dátum', `? Melyik a helyes dátum? | 2026. március 15. | 2026 március 15. | 2026. Március 15. | 2026, március 15. | !Az év után pont, a hónap kisbetűs.
? Melyik a helyes? | március 15-én | március 15.-én | március 15.én | március 15 én | !Kötőjeles toldaléknál a pont elmarad.
? Melyik mondat helyes? | Tudom, hogy jössz. | Tudom hogy jössz. | Tudom hogy, jössz. | !A „hogy” előtt vessző áll.
? Melyik mondat helyes? | Szép, de drága. | Szép de drága. | Szép de, drága. | !A „de” előtt vessző áll.
? Melyik a helyes idézés? | Anna így szólt: „Gyere!” | Anna így szólt „Gyere!” | Anna így szólt, Gyere! | !Kettőspont után idézőjel.
? Milyen mondatfajta: „Bárcsak esne a hó!” | óhajtó | felszólító | kérdő | kijelentő | !A „bárcsak” óhajt fejez ki.
? Melyik a helyes? | a 6. osztály | a 6 osztály | a 6-ik. osztály | !A sorszámnév után pont van.`);
add('mag', 7, 'Mondatrészek', `? Mi a kiemelt rész? „A kutya *ugat*.” | állítmány | alany | tárgy | jelző | !Azt mondja meg, mit állítunk.
? Mi a kiemelt rész? „*Péter* olvas.” | alany | állítmány | tárgy | határozó | !Kérdése: ki?
? Mi a kiemelt rész? „Péter *könyvet* olvas.” | tárgy | alany | jelző | határozó | !Kérdése: mit? A -t rag jelzi.
? Mi a kiemelt rész? „*Piros* almát vettem.” | minőségjelző | tárgy | alany | állítmány | !Kérdése: milyen?
? Mi a kiemelt rész? „*Szegeden* élünk.” | helyhatározó | időhatározó | alany | tárgy | !Kérdése: hol?
? Mi a kiemelt rész? „*Reggel* futok.” | időhatározó | helyhatározó | jelző | tárgy | !Kérdése: mikor?
? Mi a kiemelt rész? „*Három* lány énekel.” | mennyiségjelző | minőségjelző | alany | állítmány | !Kérdése: hány?
? Mi a kiemelt rész? „*Anna* kabátja kék.” | birtokos jelző | alany | minőségjelző | tárgy | !Kérdése: kinek a?`);
add('mag', 7, 'Költői eszközök', `? Melyik hasonlat? | Szaladt, mint a nyúl. | Mosolyog a nap. | Zúg, zeng, zeneszó. | Ezer éve várok. | !A „mint” kötőszó árulja el.
? Melyik megszemélyesítés? | Suttog az erdő. | Olyan, mint a jég. | Millió dolgom van. | Fut, fut, fut. | !Élettelen dolog emberi módon cselekszik.
? Melyik túlzás? | Egy tengernyi könnyet sírt. | Pihent a táj. | Fehér, mint a hó. | Kék az ég. | !A valóságot felnagyítja.
? Mi az alliteráció? | azonos kezdőhangok ismétlődése | sorvégek összecsengése | ellentétes szavak párosa | kérdés, amelyre nem várunk választ | !Például: „bongó bodzabokor”.
? Mi a metafora? | két dolog azonosítása hasonlóság alapján | mondatok ismétlése | hangutánzó szó | a versszakok száma | !„Szemed tó” – kötőszó nélkül azonosít.
? Mi a refrén? | visszatérő sor vagy versszak | a vers címe | a vers első szava | a rím másik neve | !Versszakonként ismétlődik.
? Milyen a páros rím képlete? | a a b b | a b a b | a b b a | x a x a | !Egymás utáni sorok rímelnek.`);
add('mag', 7, 'Szerzők és művek', '= Ki írta: {}? | Melyik művet írta {}? | A kőszívű ember fiai:Jókai Mór;Himnusz:Kölcsey Ferenc;Szózat:Vörösmarty Mihály;Nemzeti dal:Petőfi Sándor;A walesi bárdok:Arany János;Szent Péter esernyője:Mikszáth Kálmán;Egri csillagok:Gárdonyi Géza;A Pál utcai fiúk:Molnár Ferenc');
add('mag', 8, 'Összetett mondatok', `? Milyen viszony: „Esik, de meleg van.” | ellentétes | kapcsolatos | választó | következtető | !A „de” ellentétet jelez.
? Milyen viszony: „Esik, és fúj a szél.” | kapcsolatos | ellentétes | választó | magyarázó | !Az „és” kapcsol.
? Milyen viszony: „Vagy jössz, vagy maradsz.” | választó | kapcsolatos | ellentétes | következtető | !Vagy…, vagy…
? Milyen viszony: „Esik, tehát ernyő kell.” | következtető | magyarázó | választó | ellentétes | !A „tehát, ezért” következtet.
? Milyen viszony: „Ernyő kell, ugyanis esik.” | magyarázó | következtető | választó | kapcsolatos | !Az „ugyanis, hiszen” magyaráz.
? Milyen alárendelés: „Tudom, hogy jössz.” | tárgyi | alanyi | jelzői | helyhatározói | !Tudom (azt), hogy…
? Milyen alárendelés: „Ott lakom, ahol te.” | helyhatározói | időhatározói | tárgyi | alanyi | !Ott, ahol…
? Milyen alárendelés: „Az nyer, aki gyors.” | alanyi | tárgyi | jelzői | állítmányi | !Az (ki?), aki…`);
add('mag', 8, 'Szóalkotás', `? Hogyan keletkezett: „napfény”? | szóösszetétellel | szóképzéssel | mozaikszóval | rövidüléssel | !nap + fény
? Hogyan keletkezett: „szabadság”? | szóképzéssel | szóösszetétellel | mozaikszóval | szóelvonással | !szabad + -ság képző
? Milyen szó: „MÁV”? | betűszó | szóösszevonás | összetett szó | képzett szó | !Magyar Államvasutak kezdőbetűiből.
? Milyen összetétel: „ablaküveg”? | birtokos jelzős | tárgyas | mellérendelő | alanyos | !Az ablak üvege.
? Milyen összetétel: „favágó”? | tárgyas | alanyos | minőségjelzős | mellérendelő | !Fát vág.
? Milyen összetétel: „sír-rí”? | mellérendelő | tárgyas | birtokos jelzős | határozós | !Két egyenrangú tag.
? Melyik képzett szó? | halász | halak | halat | halászlé | !hal + -ász foglalkozásnév-képző.
? Hogyan keletkezett: „mozi”? | rövidítéssel és képzéssel | összetétellel | betűszóként | idegen szó átvételével | !mozgóképszínház → mo(z) + i`);
add('mag', 8, 'Költők, írók, művek', `= Ki írta: {}? | Melyik művet írta {}? | Családi kör:Arany János;Édes Anna:Kosztolányi Dezső;Légy jó mindhalálig:Móricz Zsigmond;Mama:József Attila;Góg és Magóg fia vagyok én…:Ady Endre;Nem tudhatom:Radnóti Miklós;Tündér Lala:Szabó Magda;Családom és egyéb egypercesek (Egyperces novellák):Örkény István;Rómeó és Júlia:William Shakespeare
? Kik indították a Nyugat folyóirat korszakát? | Ady, Babits, Kosztolányi nemzedéke | Petőfi és Arany | Kazinczy és köre | Balassi és Zrínyi | !A Nyugat 1908-ban indult.`);

/* ---------- ANGOL ---------- */
const W = p => `= Hogy mondod angolul: {}? | Mit jelent: {}? | ${p}`;
add('ang', 1, 'Színek', W('piros:red;kék:blue;zöld:green;sárga:yellow;fekete:black;fehér:white;barna:brown;rózsaszín:pink;narancssárga:orange;szürke:grey'));
add('ang', 1, 'Számok 1–10', W('egy:one;kettő:two;három:three;négy:four;öt:five;hat:six;hét:seven;nyolc:eight;kilenc:nine;tíz:ten'));
add('ang', 2, 'Állatok', W('kutya:dog;macska:cat;ló:horse;madár:bird;hal:fish;tehén:cow;nyúl:rabbit;egér:mouse;kacsa:duck;medve:bear;malac:pig;béka:frog'));
add('ang', 2, 'Család', W('anya:mother;apa:father;fiútestvér:brother;lánytestvér:sister;nagymama:grandmother;nagypapa:grandfather;kisbaba:baby;nagybácsi:uncle;nagynéni:aunt;unokatestvér:cousin'));
add('ang', 3, 'Ételek, italok', W('kenyér:bread;tej:milk;alma:apple;sajt:cheese;tojás:egg;víz:water;leves:soup;vaj:butter;csirke:chicken;répa:carrot;krumpli:potato;cukor:sugar'));
add('ang', 3, 'Testrészek', W('fej:head;kéz:hand;láb (lábfej):foot;szem:eye;fül:ear;orr:nose;száj:mouth;haj:hair;kar:arm;térd:knee;ujj:finger;hát:back'));
add('ang', 4, 'Iskola', W('ceruza:pencil;könyv:book;iskolatáska:schoolbag;szék:chair;tanár:teacher;tanuló:pupil;osztályterem:classroom;vonalzó:ruler;radír:rubber;olló:scissors;íróasztal:desk'));
add('ang', 4, 'am, is, are', `? I ___ ten years old. | am | is | are | !I → am
? She ___ my friend. | is | am | are | !he, she, it → is
? They ___ at school. | are | is | am | !we, you, they → are
? My dog ___ brown. | is | are | am | !A kutya = it → is
? You ___ funny. | are | is | am | !you → are
? Tom and Ann ___ happy. | are | is | am | !Két személy = they → are
? ___ it cold today? | Is | Are | Am | !Kérdésben előre kerül: Is it…?
? We ___ not tired. | are | is | am | !we → are not
> Rakd mondattá! | My | brother | is | very | tall`);
add('ang', 5, 'Present simple', `? He ___ football every day. | plays | play | playing | to play | !he, she, it után -s.
? They ___ in Szeged. | live | lives | living | is live | !they után nincs -s.
? She ___ like milk. | doesn't | don't | isn't | aren't | !he, she, it → doesn't
? ___ you speak English? | Do | Does | Are | Is | !you → Do
? ___ he work here? | Does | Do | Is | Are | !he → Does
? My mum ___ TV in the evening. | watches | watchs | watch | watching | !-ch végű ige: -es.
? I ___ up at seven. | get | gets | getting | am get | !I után alapalak.
> Rakd mondattá! | She | goes | to | school | by | bus`);
add('ang', 5, 'Napok és hónapok', `= Hogy mondod angolul: {}? | Mit jelent: {}? | hétfő:Monday;kedd:Tuesday;szerda:Wednesday;csütörtök:Thursday;péntek:Friday;szombat:Saturday;vasárnap:Sunday;január:January;március:March;július:July;augusztus:August;december:December
> Tedd sorba a napokat! | Monday | Tuesday | Wednesday | Thursday | Friday
> Tedd sorba az évszakokat márciustól! | spring | summer | autumn | winter`);
add('ang', 6, 'Present continuous', `? Look! The cat ___ a tree. | is climbing | climbs | climb | are climbing | !Look! → most történik.
? I ___ my homework now. | am doing | do | does | is doing | !now → am + -ing
? They ___ football at the moment. | are playing | play | is playing | plays | !at the moment → folyamatos.
? She usually ___ tea. | drinks | is drinking | drink | drinking | !usually → egyszerű jelen.
? What ___ you doing? | are | do | is | does | !are you doing
? run + ing = ? | running | runing | runeing | runnning | !Rövid magánhangzó után kettőzünk.
? write + ing = ? | writing | writeing | writting | writng | !A néma e kiesik.
> Rakd mondattá! | He | is | reading | a | book | now`);
add('ang', 6, 'Rendhagyó igék I.', '= Mi a múlt idejű alakja (Past simple): {}? | Melyik ige múlt ideje: {}? | go:went;see:saw;eat:ate;have:had;take:took;come:came;buy:bought;make:made;give:gave;do:did;get:got;drink:drank');
add('ang', 7, 'Középfok, felsőfok', `? big → középfok | bigger | biger | more big | biggest | !Rövid szó, kettőzött mássalhangzó.
? good → középfok | better | gooder | more good | best | !Rendhagyó: good, better, best.
? bad → felsőfok | the worst | the baddest | worse | the most bad | !bad, worse, worst
? expensive → középfok | more expensive | expensiver | most expensive | the expensive | !Hosszú szó: more.
? happy → felsőfok | the happiest | the happyest | the most happy | happier | !y → i + est
? Tom is taller ___ me. | than | then | as | like | !Hasonlításnál: than.
? She is as tall ___ me. | as | than | like | so | !as … as
? far → középfok | further | farer | more far | farest | !Rendhagyó: far, further.`);
add('ang', 7, 'Rendhagyó igék II.', '= Mi a 3. alakja (Past participle): {}? | Melyik ige 3. alakja: {}? | write:written;break:broken;speak:spoken;know:known;fly:flown;swim:swum;begin:begun;choose:chosen;forget:forgotten;teach:taught;drive:driven;wear:worn');
add('ang', 8, 'Present perfect', `? I ___ never been to London. | have | has | am | did | !I → have + 3. alak
? She ___ lost her key. | has | have | is | did | !she → has
? Have you ___ this film? | seen | saw | see | seeing | !see – saw – seen
? We have lived here ___ 2015. | since | for | from | ago | !Időpont: since.
? We have lived here ___ ten years. | for | since | ago | from | !Időtartam: for.
? I ___ him yesterday. | saw | have seen | see | has seen | !yesterday → Past simple.
? He has ___ arrived. | just | yesterday | ago | last | !just = éppen most.
? Have you finished ___? | yet | since | ago | last week | !Kérdés végén: yet.`);
add('ang', 8, 'Módbeli és feltételes szerkezetek', `? You ___ smoke here. It's forbidden. | mustn't | don't have to | needn't | can | !mustn't = tilos
? You ___ come if you don't want to. | don't have to | mustn't | can't | must | !don't have to = nem kötelező
? If it rains, we ___ at home. | will stay | stayed | would stay | staying | !First conditional: if + jelen, will.
? If I ___ rich, I would travel. | were | am | will be | have been | !Second conditional: if + múlt, would.
? You look ill. You ___ see a doctor. | should | mustn't | can't | would | !should = tanács
? ___ I open the window, please? | May | Must | Should to | Will to | !May I…? udvarias engedélykérés.
? The book ___ by Orwell. | was written | wrote | is write | has wrote | !Szenvedő: was + 3. alak.`);

/* ---------- TÖRTÉNELEM ---------- */
add('tor', 5, 'Őskor és ókori Kelet', `? Mit jelent a zsákmányoló életmód? | vadászat, halászat, gyűjtögetés | földművelés és állattartás | kereskedelem és ipar | városlakó életmód | !A természet kész javaiból éltek.
? Melyik folyó mentén jött létre Egyiptom? | Nílus | Tigris | Indus | Eufrátesz | !Az áradás termékeny iszapot hagyott.
? Hogy hívták Egyiptom uralkodóját? | fáraó | császár | konzul | kán | !Istenként tisztelték.
? Mi volt a piramis? | fáraó sírja | piactér | raktár | királyi lakóház | !A leghíresebbek Gízában állnak.
? Mi a mezopotámiaiak írása? | ékírás | hieroglifa | latin ábécé | rovásírás | !Agyagtáblába nyomták.
? Melyik nép szent könyve beszél Mózesről? | a zsidó nép | a görög nép | a római nép | a perzsa nép | !Az Ószövetség (héber Biblia).
> Tedd időrendbe! | kőkorszak | bronzkor | vaskor`);
add('tor', 5, 'Az ókori görögök', `? Hol rendezték az első olimpiát? | Olümpia | Athén | Spárta | Marathón | !A hagyomány szerint Kr. e. 776-ban.
? Mi volt a polisz? | görög városállam | görög hajó | görög pénz | görög templom | !Ilyen volt Athén és Spárta.
? Ki volt a görög főisten? | Zeusz | Poszeidón | Hádész | Apollón | !Az Olümposzon lakott.
? Kivel vívták a marathóni csatát? | a perzsákkal | a rómaiakkal | az egyiptomiakkal | a karthágóiakkal | !Kr. e. 490
? Miről volt híres Spárta? | szigorú katonai nevelésről | színházairól | filozófusairól | tengeri kereskedelméről | !Innen a „spártai” szó.
? Mit jelent a demokrácia? | népuralom | egyeduralom | papok uralma | gazdagok uralma | !démosz = nép, kratosz = hatalom
? Kinek a hódításai nyomán jött létre óriási birodalom? | Nagy Sándor | Leónidasz | Periklész | Homérosz | !Kr. e. 4. század, makedón király.`);
add('tor', 5, 'Az ókori Róma', `? A monda szerint ki alapította Rómát? | Romulus | Remus | Julius Caesar | Augustus | !Kr. e. 753
? Kivel vívta Róma a pun háborúkat? | Karthágóval | Athénnal | Egyiptommal | a hunokkal | !Hannibál volt a híres pun hadvezér.
? Ki volt az első római császár? | Augustus | Julius Caesar | Nero | Constantinus | !Kr. e. 27-től uralkodott.
? Hogy hívták a mai Dunántúl római tartományát? | Pannonia | Dacia | Gallia | Britannia | !Központja volt Aquincum is.
? Kik küzdöttek az arénában? | gladiátorok | szenátorok | patríciusok | konzulok | !Többnyire rabszolgák voltak.
? Mikor bukott meg a Nyugatrómai Birodalom? | 476 | 1000 | 325 | 753 | !Ekkor kezdődik a középkor.
? Mire szolgált az aquaeductus? | víz szállítására | hajózásra | katonák védelmére | gabona tárolására | !Vízvezeték.`);
add('tor', 6, 'Honfoglalás és Árpád-kor', `= Mikor történt: {}? | Mi történt ekkor: {}? | a honfoglalás kezdete:895;Szent István koronázása:1000 karácsonya vagy 1001 újéve;az Aranybulla kiadása:1222;a tatárjárás:1241–1242;az Árpád-ház kihalása:1301
? Ki vezette a honfoglaló magyarokat? | Árpád | Géza | Taksony | Koppány | !Őt követve Árpád-ház a dinasztia neve.
? Ki volt Szent István apja? | Géza fejedelem | Koppány | Vajk | Szent László | !István pogány neve Vajk volt.
? Ki adta ki az Aranybullát? | II. András | IV. Béla | III. Béla | Könyves Kálmán | !1222-ben.
? Kit neveznek második honalapítónak? | IV. Béla | II. András | Szent László | III. András | !A tatárjárás után újjáépítette az országot.
> Tedd időrendbe! | honfoglalás | államalapítás | Aranybulla | tatárjárás`);
add('tor', 6, 'Anjouk, Hunyadiak', `? Ki veretett aranyforintot 1325-től? | Károly Róbert | Nagy Lajos | Mátyás | Zsigmond | !A körmöci aranybányák tették lehetővé.
? Ki győzött 1456-ban Nándorfehérvárnál? | Hunyadi János | Hunyadi Mátyás | Dózsa György | Kinizsi Pál | !A déli harangszó is erre emlékeztet.
? Mikor lett Mátyás király? | 1458 | 1526 | 1301 | 1490 | !1490-ig uralkodott.
? Hogy hívták Mátyás híres könyvtárát? | Corvina | Vaticana | Széchényi | Somogyi | !A holló latinul corvus.
? Mi volt Mátyás zsoldosserege? | a fekete sereg | a vörös ördögök | a hajdúk | a kurucok | !Hódításaihoz használta.
? Hogy nevezték Mátyás fő adóját? | rendkívüli hadiadó | robot | tized | vám | !Akár évente többször is beszedte.
> Tedd uralkodásuk sorrendjébe! | Károly Róbert | Nagy Lajos | Zsigmond | Mátyás`);
add('tor', 6, 'Török kor és felfedezések', `= Mikor történt: {}? | Mi történt ekkor: {}? | Kolumbusz eléri Amerikát:1492;a mohácsi csata:1526;Buda török kézre kerül:1541;Eger ostroma:1552;Szigetvár ostroma:1566;Buda visszafoglalása:1686
? Ki védte Egert 1552-ben? | Dobó István | Zrínyi Miklós | Szondi György | Jurisics Miklós | !Gárdonyi regénye is erről szól.
? Ki védte Szigetvárt? | Zrínyi Miklós | Dobó István | Losonczy István | Bocskai István | !1566-ban a várból kitörve halt hősi halált.
? Hány részre szakadt az ország 1541 után? | három | kettő | négy | öt | !Királyi Magyarország, Hódoltság, Erdély.
? Ki indította el a reformációt? | Luther Márton | Kálvin János | Kolumbusz Kristóf | Gutenberg János | !1517, Wittenberg.`);
add('tor', 7, 'Rákóczi kora és a reformkor', `? Mikor zajlott a Rákóczi-szabadságharc? | 1703–1711 | 1848–1849 | 1686–1699 | 1604–1606 | !A szatmári béke zárta le.
? Ki alapította a Magyar Tudományos Akadémiát felajánlásával? | Széchenyi István | Kossuth Lajos | Deák Ferenc | Batthyány Lajos | !1825-ben egyévi jövedelmét ajánlotta fel.
? Ki szerkesztette a Pesti Hírlapot 1841-től? | Kossuth Lajos | Széchenyi István | Petőfi Sándor | Jókai Mór | !A reformok fő szószólója.
? Mi épült Széchenyi kezdeményezésére? | a Lánchíd | az Országház | a Margit híd | az Operaház | !1849-ben adták át.
? Melyik uralkodó adta ki a türelmi rendeletet? | II. József | Mária Terézia | I. Lipót | Ferenc József | !1781, „a kalapos király”.
? Melyik év az Urbárium éve? | 1767 | 1703 | 1848 | 1867 | !Mária Terézia rendelete.
? Mikor lett a magyar az államnyelv? | 1844 | 1790 | 1867 | 1920 | !A reformkor egyik eredménye.`);
add('tor', 7, '1848–49', `? Ki volt az első felelős magyar kormány miniszterelnöke? | Batthyány Lajos | Kossuth Lajos | Széchenyi István | Deák Ferenc | !1849. október 6-án végezték ki.
? Melyik verset szavalta Petőfi március 15-én? | Nemzeti dal | Szózat | Himnusz | Szeptember végén | !Kinyomtatták a 12 ponttal együtt.
? Melyik volt a 12 pont egyik követelése? | a sajtó szabadsága | a királyság eltörlése | a főváros áthelyezése | a robot növelése | !Ez volt az első pont.
? Ki volt a honvédsereg egyik legjelentősebb fővezére? | Görgei Artúr | Haynau | Jellasics | Windisch-Grätz | !Ő vezette a tavaszi hadjáratot.
? Hol mondták ki a Habsburg-ház trónfosztását? | Debrecen | Pest | Pozsony | Világos | !1849. április 14.
? Hol volt a fegyverletétel? | Világos | Arad | Isaszeg | Pákozd | !1849. augusztus 13.
? Hol végezték ki a 13 honvédtisztet? | Arad | Világos | Pest | Debrecen | !1849. október 6.
> Tedd időrendbe! | pesti forradalom | pákozdi csata | trónfosztás | világosi fegyverletétel`);
add('tor', 7, 'Kiegyezéstől a világháborúig', `? Mikor jött létre a kiegyezés? | 1867 | 1848 | 1896 | 1914 | !Létrejött az Osztrák–Magyar Monarchia.
? Kit neveztek a haza bölcsének? | Deák Ferenc | Andrássy Gyula | Tisza Kálmán | Eötvös József | !A kiegyezés szellemi atyja.
? Mit ünnepeltek 1896-ban? | a honfoglalás ezredik évfordulóját | az államalapítást | a kiegyezést | Buda visszafoglalását | !Ez volt a millennium.
? Mi volt az I. világháború kirobbantó oka? | a szarajevói merénylet | Lengyelország megtámadása | a trianoni béke | a versailles-i béke | !1914. június 28.
? Meddig tartott az I. világháború? | 1914–1918 | 1939–1945 | 1912–1914 | 1916–1920 | !
? Mikor írták alá a trianoni békét? | 1920 | 1918 | 1938 | 1947 | !1920. június 4.
> Tedd időrendbe! | kiegyezés | millennium | szarajevói merénylet | trianoni béke`);
add('tor', 8, 'A két háború között és a II. világháború', `? Mikor került hatalomra Hitler? | 1933 | 1918 | 1939 | 1929 | !Januárban kancellár lett.
? Mikor kezdődött a nagy gazdasági világválság? | 1929 | 1914 | 1939 | 1945 | !A New York-i tőzsde összeomlásával.
? Mivel kezdődött a II. világháború? | Németország megtámadta Lengyelországot | Japán megtámadta Pearl Harbort | Németország megtámadta Franciaországot | a szarajevói merénylettel | !1939. szeptember 1.
? Mi volt a holokauszt? | az európai zsidóság tömeges elpusztítása | egy tengeri csata | egy békeszerződés | egy gazdasági program | !Mintegy hatmillió zsidó embert gyilkoltak meg.
? Mikor volt a normandiai partraszállás? | 1944. június 6. | 1943. január 12. | 1945. május 8. | 1941. december 7. | !A nyugati szövetségesek új frontot nyitottak.
? Mikor szállták meg a németek Magyarországot? | 1944. március 19. | 1939. szeptember 1. | 1945. április 4. | 1941. június 22. | !
? Ki volt Magyarország kormányzója 1920–1944 között? | Horthy Miklós | Bethlen István | Teleki Pál | Szálasi Ferenc | !`);
add('tor', 8, 'Hidegháború és 1956', `? Melyik két nagyhatalom állt szemben a hidegháborúban? | USA és Szovjetunió | Anglia és Franciaország | Németország és Olaszország | Kína és Japán | !
? Mikor tört ki a magyar forradalom? | 1956. október 23. | 1948. március 15. | 1956. november 4. | 1989. október 23. | !Budapesten tüntetéssel kezdődött.
? Ki volt a miniszterelnök a forradalom napjaiban? | Nagy Imre | Rákosi Mátyás | Kádár János | Gerő Ernő | !1958-ban kivégezték.
? Mikor indult a szovjet támadás Budapest ellen? | 1956. november 4. | 1956. október 23. | 1956. június 16. | 1955. május 14. | !
? Mikor építették a berlini falat? | 1961 | 1945 | 1956 | 1989 | !1989-ben omlott le.
? Mi volt a NATO keleti ellenpárja? | a Varsói Szerződés | az ENSZ | az Európai Unió | a Népszövetség | !1955–1991
? Ki lépett először a Holdra? | Neil Armstrong | Jurij Gagarin | Buzz Aldrin | John Glenn | !1969. július 20.; Gagarin volt az első ember az űrben (1961).`);
add('tor', 8, 'Rendszerváltás és Európa', `? Mikor kiáltották ki a harmadik Magyar Köztársaságot? | 1989. október 23. | 1990. március 25. | 1956. október 23. | 2004. május 1. | !
? Mikor voltak az első szabad választások a rendszerváltáskor? | 1990 | 1989 | 1994 | 1985 | !
? Ki volt az első szabadon választott miniszterelnök 1990-ben? | Antall József | Göncz Árpád | Németh Miklós | Horn Gyula | !Göncz Árpád köztársasági elnök lett.
? Mikor lett Magyarország az EU tagja? | 2004 | 1999 | 1990 | 2007 | !2004. május 1.
? Mikor lett Magyarország a NATO tagja? | 1999 | 2004 | 1990 | 1995 | !
? Melyik évben szűnt meg a Szovjetunió? | 1991 | 1989 | 1985 | 1999 | !
> Tedd időrendbe! | a berlini fal leomlása | a Szovjetunió felbomlása | Magyarország NATO-tagsága | Magyarország EU-tagsága`);

/* ---------- KÖRNYEZETISMERET ---------- */
add('kor', 3, 'Idő, naptár, évszakok', `? Hány nap van egy szokásos évben? | 365 | 366 | 360 | 356 | !Szökőévben 366.
? Melyik hónap a legrövidebb? | február | január | november | április | !28 vagy 29 napos.
? Melyik évszakban van november? | ősz | tél | tavasz | nyár | !Szeptember, október, november.
? Hány hónap van egy évben? | 12 | 10 | 11 | 7 | !
> Tedd sorba! | január | február | március | április | május
? Melyik fa hullatja le télre a levelét? | tölgy | lucfenyő | erdeifenyő | tiszafa | !A tölgy lombhullató.
? Mit csinál télen a sün? | téli álmot alszik | délre repül | fehér bundát növeszt | fákat rág | !Avarban, vackában alszik.`);
add('kor', 3, 'Anyagok és víz', `? Milyen halmazállapotú a jég? | szilárd | folyékony | légnemű | !A megfagyott víz szilárd.
? Hány fokon fagy meg a víz? | 0 °C | 10 °C | 100 °C | −10 °C | !
? Hány fokon forr a víz a tengerszinten? | 100 °C | 50 °C | 0 °C | 200 °C | !
? Mi történik párolgáskor? | a folyadékból gőz lesz | a gőzből folyadék lesz | a jégből víz lesz | a vízből jég lesz | !Így szárad meg a ruha.
? Melyik anyagot vonzza a mágnes? | vas | fa | műanyag | üveg | !
? Mivel mérünk hőmérsékletet? | hőmérővel | mérleggel | vonalzóval | órával | !
? Melyik természetes anyag? | gyapjú | műanyag | nejlon | polietilén | !A birkától származik.`);
add('kor', 3, 'Testünk', `? Melyik szerv pumpálja a vért? | szív | tüdő | gyomor | agy | !
? Mivel lélegzünk? | tüdővel | szívvel | májjal | gyomorral | !
? Mivel érzékeljük az ízeket? | nyelvvel | orral | füllel | bőrrel | !
? Hány érzékszervünk van? | 5 | 3 | 4 | 10 | !Szem, fül, orr, nyelv, bőr.
? Mi védi az agyat? | koponya | bordák | gerinc | csípőcsont | !
? Mikor kell kezet mosni? | étkezés előtt | csak este | csak ha látszik a kosz | csak hétvégén | !A láthatatlan kórokozók miatt.
? Hány tejfoga van egy kisgyereknek? | 20 | 32 | 28 | 10 | !A felnőtté 32.`);
add('kor', 4, 'Magyarország', `? Mi Magyarország fővárosa? | Budapest | Debrecen | Szeged | Pécs | !
? Melyik a legnagyobb tavunk? | Balaton | Velencei-tó | Tisza-tó | Fertő | !
? Melyik két nagy folyónk folyik észak–déli irányban az országon át? | Duna és Tisza | Dráva és Rába | Körös és Maros | Ipoly és Sajó | !
? Mi a legmagasabb hegycsúcsunk? | Kékes | Írott-kő | János-hegy | Csóványos | !1014 méter, a Mátrában.
? Melyik ország NEM szomszédunk? | Csehország | Szlovákia | Szlovénia | Horvátország | !Hét szomszédunk van.
? Melyik folyó partján fekszik Szeged? | Tisza | Duna | Dráva | Rába | !Itt ömlik a Tiszába a Maros.
? Melyik a legnagyobb síkságunk? | Alföld | Kisalföld | Mezőföld | Balaton-felvidék | !`);
add('kor', 4, 'Térkép és irányok', `? Merre kel fel a Nap? | kelet | nyugat | észak | dél | !
? Merre van észak a térképen? | fent | lent | jobbra | balra | !
? Mit jelöl a kék szín a térképen? | vizeket | hegyeket | síkságokat | utakat | !
? Mit jelöl a barna szín a domborzati térképen? | hegységeket | síkságokat | tavakat | erdőket | !
? Melyik eszköz mutatja az északi irányt? | iránytű | hőmérő | mérleg | óra | !
? Ha észak felé nézel, merre van kelet? | jobbra | balra | mögötted | előtted | !
? Melyik mellékvilágtáj van észak és kelet között? | északkelet | délkelet | északnyugat | délnyugat | !`);
add('kor', 4, 'Élőhelyek és táplálékláncok', `? Melyik állat növényevő? | őz | róka | farkas | bagoly | !
? Melyik állat ragadozó? | róka | nyúl | őz | hörcsög | !
? Melyik élőlény él vízben? | ponty | mókus | mezei nyúl | fakopáncs | !
? Melyik a lánc első tagja? | növény | növényevő | ragadozó | csúcsragadozó | !A növény a napfényből készít táplálékot.
> Állítsd össze a táplálékláncot! | fű | sáska | gyík | egerészölyv
> Állítsd össze a táplálékláncot! | búza | mezei pocok | bagoly
? Hány lába van a rovaroknak? | 6 | 8 | 4 | 10 | !A póknak 8, ezért nem rovar.
? Melyik gerinces állat? | béka | csiga | méh | giliszta | !`);

/* ---------- TERMÉSZETTUDOMÁNY ---------- */
add('ter', 5, 'Időjárás', `? Mivel mérjük a légnyomást? | barométerrel | hőmérővel | csapadékmérővel | szélzsákkal | !
? Mi az eső mértékegysége? | milliméter | fok | kilogramm | hektopascal | !1 mm = 1 liter négyzetméterenként.
? Mi a hőingás? | a legmagasabb és legalacsonyabb hőmérséklet különbsége | a napi átlag | a szél erőssége | a páratartalom | !
? Mi a szél? | vízszintesen áramló levegő | függőlegesen lehulló víz | lehűlő talaj | lebegő por | !
? Miből áll a felhő? | apró vízcseppekből, jégkristályokból | füstből | porból | oxigénből | !
? Melyik gáz adja a levegő legnagyobb részét? | nitrogén | oxigén | szén-dioxid | hidrogén | !Kb. 78%.
? Az éghajlat az időjárás … | hosszú távú, jellemző rendszere | pillanatnyi állapota | egynapos változása | heti előrejelzése | !`);
add('ter', 5, 'Növények', `? Melyik növényi rész szívja fel a vizet? | gyökér | virág | termés | levél | !
? Hol zajlik főként a fotoszintézis? | a levélben | a gyökérben | a termésben | a magban | !
? Mit termel a növény fotoszintéziskor az oxigén mellett? | szőlőcukrot | sót | olajat | nitrogént | !
? Mi a burgonya fogyasztott része? | szárgumó | gyökér | termés | mag | !Föld alatti hajtás megvastagodása.
? Melyik gyökérzöldség? | sárgarépa | paradicsom | uborka | paprika | !
? Mi a feladata a szirmoknak? | beporzók csalogatása | víz felszívása | tápanyag raktározása | a növény rögzítése | !
> Tedd sorba a fejlődést! | mag | csíranövény | virágzó növény | termés`);
add('ter', 5, 'Állatok a ház körül', `= Mi a kicsinye: {}? | Melyik állat kicsinye: {}? | ló:csikó;tehén:borjú;juh:bárány;sertés:malac;kecske:gida;tyúk:csibe
? Melyik állat kérődző? | szarvasmarha | ló | sertés | kutya | !Összetett gyomra van.
? Hogyan szaporodnak a madarak? | tojással | elevenszüléssel | osztódással | petecsomóval a vízben | !
? Melyik állat emlős? | denevér | fecske | béka | gyík | !Szőr borítja, szoptat.
? Mi borítja a hal testét? | pikkely | toll | szőr | csupasz bőr | !`);
add('ter', 6, 'Az erdő élővilága', `? Melyik szint a legmagasabb az erdőben? | lombkoronaszint | cserjeszint | gyepszint | avarszint | !
? Melyik gomba halálosan mérgező? | gyilkos galóca | vargánya | csiperke | rókagomba | !Gombát csak szakellenőrzés után együnk.
? Melyik fa termése a makk? | tölgy | akác | nyír | hárs | !
? Mit terjeszthet a kullancs? | Lyme-kórt | influenzát | bárányhimlőt | náthát | !Kirándulás után nézd át a bőröd.
? Mivel takarítja a „fák doktora”, a fakopáncs a fát? | erős csőrével | karmával | szárnyával | farkával | !Rovarokat szed ki.
? Mit esznek a lebontók? | elhalt maradványokat | élő állatokat | napfényt | friss lombot | !Gombák, baktériumok.
> Szintek alulról felfelé! | gyökérszint | gyepszint | cserjeszint | lombkoronaszint`);
add('ter', 6, 'A Föld helyzete', `? Mennyi idő alatt fordul meg a Föld a tengelye körül? | 1 nap | 1 év | 1 hónap | 1 hét | !Ettől van nappal és éjszaka.
? Mennyi idő alatt kerüli meg a Föld a Napot? | 1 év | 1 nap | 1 hónap | 10 év | !
? Mi okozza az évszakokat? | a tengelyferdeség és a keringés | a Föld forgása | a Hold fázisai | a Nap távolsága egyedül | !
? Mi a Föld kísérője? | Hold | Mars | Vénusz | Nap | !
? Hány bolygó van a Naprendszerben? | 8 | 9 | 7 | 10 | !A Plútó törpebolygó.
? Melyik a leghosszabb szélességi kör? | az Egyenlítő | a Ráktérítő | az északi sarkkör | a Baktérítő | !Kb. 40 000 km.
> A Naptól kifelé! | Merkúr | Vénusz | Föld | Mars | Jupiter`);
add('ter', 6, 'Anyag és energia', `? Melyik megújuló energiaforrás? | szélenergia | kőolaj | földgáz | kőszén | !
? Hogyan terjed a hő a fémkanálban? | hővezetéssel | hőáramlással | hősugárzással | párolgással | !
? Mi olvad 0 °C-on? | jég | vas | viasz | cukor | !
? Melyik oldódik vízben? | konyhasó | homok | olaj | vasreszelék | !
? Mivel választható szét homok és víz? | szűréssel | mágnessel | fagyasztással | keveréssel | !
? Mi az áram jó vezetője? | réz | gumi | üveg | száraz fa | !
? Mi a fenntarthatóság lényege? | úgy élünk, hogy a jövő nemzedékeknek is jusson | mindig többet fogyasztunk | semmit nem használunk | mindent elégetünk | !`);

/* ---------- BIOLÓGIA ---------- */
add('bio', 7, 'Biomok', `? Hol találunk zuzmókat, törpefüzeket és rénszarvast? | tundra | szavanna | sivatag | esőerdő | !
? Melyik biomban él az oroszlán és a zebra? | szavanna | tajga | tundra | mérsékelt övi lombhullató erdő | !
? Mi a tajga jellemző növényzete? | tűlevelű erdő | pálmák | kaktuszok | fűfélék | !
? Hol a leggazdagabb az élővilág? | trópusi esőerdő | sivatag | tundra | tajga | !
? Hogyan alkalmazkodik a kaktusz a szárazsághoz? | szárában vizet raktároz | hatalmas leveleket növeszt | télen fejlődik | nincs gyökere | !Levelei tövissé módosultak.
? Hogyan védi a jegesmedvét a hideg ellen a teste? | vastag zsírréteggel és bundával | nagy fülekkel | vékony bőrrel | pikkelyekkel | !
? Hol él a vöröstölgy és az európai bükk? | lombhullató erdőben | tajgán | sivatagban | tundrán | !`);
add('bio', 7, 'Rendszertan', `= Melyik csoportba tartozik: {}? | Melyik tartozik ide: {}? | denevér:emlősök;varangy:kétéltűek;teknős:hüllők;pingvin:madarak;csuka:csontos halak;cápa:porcos halak;keresztespók:pókszabásúak;szarvasbogár:rovarok;éti csiga:puhatestűek;folyami rák:rákok
? Melyik a legkisebb rendszertani egység ezek közül? | faj | nemzetség | család | osztály | !
? Ki alkotta meg a kettős nevezéktant? | Linné | Darwin | Mendel | Pasteur | !Például: Homo sapiens.
? Miért nem növény a gomba? | nem fotoszintetizál | nincs sejtje | mozog | nem szaporodik | !Önálló ország.`);
add('bio', 7, 'Ökológia', `? Mi a populáció? | egy faj együtt élő, szaporodó egyedei | több faj társulása | egyetlen állat | az élettelen környezet | !
? Milyen kapcsolat a méhé és a virágé? | mindkettőnek előnyös | élősködés | ragadozás | versengés | !Szimbiózis jellegű, kölcsönös előny.
? Milyen kapcsolat a kullancsé és a kutyáé? | élősködés | szimbiózis | versengés | ragadozás | !
? Kik a termelők? | zöld növények | növényevők | ragadozók | gombák | !
? Melyik élettelen környezeti tényező? | hőmérséklet | ragadozó | élősködő | versenytárs | !
? Mi az üvegházhatás fokozódásának fő oka? | szén-dioxid-kibocsátás | oxigéntermelés | a Hold vonzása | az árapály | !
? Mi az invazív faj? | behurcolt, tömegesen terjedő faj | kihalt faj | védett őshonos faj | háziállat | !Ilyen a parlagfű.`);
add('bio', 8, 'Keringés és légzés', `? Hány üregű az emberi szív? | 4 | 2 | 3 | 6 | !Két pitvar, két kamra.
? Melyik vérsejt szállítja az oxigént? | vörösvérsejt | fehérvérsejt | vérlemezke | nyiroksejt | !Hemoglobin segítségével.
? Mi a vérlemezkék feladata? | véralvadás | oxigénszállítás | védekezés kórokozók ellen | hormontermelés | !
? Hol történik a gázcsere a tüdőben? | léghólyagocskákban | légcsőben | gégében | orrüregben | !
? Melyik ér viszi a vért a szívből a testbe? | artéria | véna | hajszálér | nyirokér | !
? Mi a légzés legfontosabb izma? | rekeszizom | bicepsz | szívizom | nyakizom | !
> A levegő útja! | orrüreg | garat | gége | légcső | hörgők`);
add('bio', 8, 'Emésztés és táplálkozás', `? Hol kezdődik a keményítő emésztése? | a szájüregben | a gyomorban | a vastagbélben | a nyelőcsőben | !A nyál amiláz enzimje bontja.
? Hol szívódik fel a legtöbb tápanyag? | vékonybél | gyomor | vastagbél | nyelőcső | !A bélbolyhok óriási felületet adnak.
? Mi termeli az epét? | máj | hasnyálmirigy | gyomor | lép | !
? Mely tápanyag építi elsősorban az izmokat? | fehérje | keményítő | rost | só | !
? Melyik vitamin hiánya okoz skorbutot? | C-vitamin | D-vitamin | A-vitamin | K-vitamin | !
? Melyik vitamin képződik bőrünkben napfény hatására? | D-vitamin | C-vitamin | B12-vitamin | E-vitamin | !
> A táplálék útja! | szájüreg | nyelőcső | gyomor | vékonybél | vastagbél`);
add('bio', 8, 'Idegrendszer, érzékszervek, mozgás', `? Hol keletkezik a kép a szemben? | a retinán | a pupillán | a szaruhártyán | a szemlencsén | !
? Melyik agyrész felel az egyensúlyért, mozgásösszehangolásért? | kisagy | nagyagy | nyúltvelő | hipofízis | !
? Mi köti az izmot a csonthoz? | ín | porc | ízületi folyadék | ideg | !
? Milyen ízület a váll? | gömbízület | csuklóízület | forgóízület | varrat | !
? Melyik hormon csökkenti a vércukorszintet? | inzulin | adrenalin | tiroxin | tesztoszteron | !A hasnyálmirigy termeli.
? Hol található a kengyel nevű csont? | a középfülben | a lábfejben | a kézben | a gerincben | !
? Mi az idegsejt másik neve? | neuron | nefron | nukleon | neutron | !`);

/* ---------- FIZIKA ---------- */
add('fiz', 7, 'Mozgás, sebesség', () => { const v = r(4, 24) * 5, t = r(2, 6); return pick([() => num(`Egy autó ${t} óra alatt ${v * t} km-t tesz meg. Mennyi az átlagsebessége km/h-ban?`, v, `v = s : t = ${v * t} : ${t} = ${v} km/h`), () => num(`Hány km-t tesz meg ${t} óra alatt egy ${v} km/h sebességű vonat?`, v * t, `s = v · t = ${v} · ${t} = ${v * t} km`), () => num(`${t * 5} m/s = ? km/h`, t * 18, `3,6-del szorzunk: ${t * 5} · 3,6 = ${t * 18}.`)])(); });
add('fiz', 7, 'Sűrűség és nyomás', () => { const V = r(2, 10), d = pick([2, 3, 8, 11]), A = r(2, 5); return pick([() => num(`Egy test tömege ${d * V} g, térfogata ${V} cm³. Hány g/cm³ a sűrűsége?`, d, `ρ = m : V = ${d * V} : ${V} = ${d} g/cm³`), () => num(`Hány gramm a tömege egy ${V} cm³-es, ${d} g/cm³ sűrűségű testnek?`, d * V, `m = ρ · V = ${d * V} g`), () => num(`${A * V * 100} N erő hat ${A} m²-re. Hány Pa a nyomás?`, V * 100, `p = F : A = ${V * 100} Pa`)])(); });
add('fiz', 7, 'Erők', `? Mi az erő mértékegysége? | newton | joule | watt | pascal | !Jele: N
? Mekkora a nehézségi erő egy 1 kg-os testre kb.? | 10 N | 1 N | 100 N | 0,1 N | !Pontosabban 9,81 N.
? Mi lassítja a jégen csúszó korongot? | súrlódás | gravitáció | tehetetlenség | felhajtóerő | !
? Mitől függ a felhajtóerő? | a kiszorított folyadék súlyától | a test színétől | a test korától | a pohár alakjától | !Arkhimédész törvénye.
? Mit mond ki a tehetetlenség törvénye? | erőhatás nélkül a test megőrzi mozgásállapotát | minden test lefelé esik | az erő mindig gyorsít | a tömeg változik | !Newton I. törvénye.
? Mivel mérünk erőt? | rugós erőmérővel | hőmérővel | stopperrel | ampermérővel | !
? Mi az ellenerő egy könyv asztalra gyakorolt nyomóerejéhez? | az asztal könyvre ható tartóereje | a könyv tömege | a légnyomás | a súrlódás | !Hatás–ellenhatás.`);
add('fiz', 8, 'Ohm törvénye', () => { const R = r(2, 12) * 5, I = r(1, 5); return pick([() => num(`Egy ${R} Ω-os ellenálláson ${I} A áram folyik. Hány V a feszültség?`, R * I, `U = R · I = ${R} · ${I} = ${R * I} V`), () => num(`${R * I} V feszültség, ${R} Ω ellenállás. Hány A az áramerősség?`, I, `I = U : R = ${R * I} : ${R} = ${I} A`), () => num(`${R * I} V feszültségnél ${I} A áram folyik. Hány Ω az ellenállás?`, R, `R = U : I = ${R} Ω`), () => num(`Hány W a teljesítmény, ha U = ${R} V és I = ${I} A?`, R * I, `P = U · I = ${R * I} W`)])(); });
add('fiz', 8, 'Áramkörök és mágnesség', `? Mivel mérünk áramerősséget? | ampermérővel | voltmérővel | barométerrel | erőmérővel | !Sorosan kapcsoljuk.
? Hogyan kapcsoljuk a voltmérőt? | párhuzamosan | sorosan | sehogyan | mágnesesen | !
? Két 10 Ω-os ellenállás sorosan: mennyi az eredő? | 20 Ω | 5 Ω | 10 Ω | 100 Ω | !Sorosan összeadódnak.
? Két 10 Ω-os ellenállás párhuzamosan: mennyi az eredő? | 5 Ω | 20 Ω | 10 Ω | 1 Ω | !
? Mi történik két azonos mágneses pólussal? | taszítják egymást | vonzzák egymást | semmi | kioltják egymást | !
? Mennyi a magyar hálózati feszültség? | 230 V | 110 V | 12 V | 400 V | !Életveszélyes, konnektorba nyúlni tilos.
? Mi keletkezik áram járta tekercs körül? | mágneses mező | fény | hang | gravitáció | !Elektromágnes.`);
add('fiz', 8, 'Fény és hő', `? Mekkora a fény sebessége vákuumban? | kb. 300 000 km/s | kb. 340 m/s | kb. 3000 km/s | kb. 30 km/s | !A 340 m/s a hangé levegőben.
? Mit tudunk a visszaverődésről? | a beesési és visszaverődési szög egyenlő | a visszaverődési szög dupla | a fény elnyelődik | a fény megtörik | !
? Milyen lencse a nagyító? | domború (gyűjtő) | homorú (szóró) | sík | tükröző | !
? Mi a hőmérséklet SI-mértékegysége? | kelvin | joule | watt | celsius-fok | !0 °C ≈ 273 K
? Mi történik a legtöbb anyaggal melegítéskor? | kitágul | összehúzódik | könnyebb lesz | eltűnik | !
? Milyen halmazállapot-változás a párolgás ellentéte? | lecsapódás | olvadás | fagyás | szublimáció | !
? Mi az energia mértékegysége? | joule | newton | pascal | volt | !`);

/* ---------- KÉMIA ---------- */
add('kem', 7, 'Vegyjelek', '= Mi a vegyjele: {}? | Melyik elem vegyjele: {}? | hidrogén:H;oxigén:O;szén:C;nitrogén:N;vas:Fe;réz:Cu;arany:Au;ezüst:Ag;nátrium:Na;kálium:K;kén:S;kalcium:Ca;klór:Cl;hélium:He;alumínium:Al;higany:Hg');
add('kem', 7, 'Keverékek és oldatok', () => { const c = pick([5, 10, 15, 20, 25]), m = r(1, 6) * 100; return r(0, 1) ? num(`Hány gramm só van ${m} g ${c}%-os sóoldatban?`, m * c / 100, `${m} · ${c} : 100 = ${m * c / 100} g`) : pick([() => mc('Mivel választanád szét a vasport és a kénport?', 'mágnessel', ['szűrőpapírral', 'ülepítéssel', 'fagyasztással'], 'A vasat vonzza a mágnes, a ként nem.'), () => mc('Mivel nyerhető vissza a só a sós vízből?', 'bepárlással', ['szűréssel', 'mágnessel', 'keveréssel'], 'A víz elpárolog, a só visszamarad.'), () => mc('Melyik keverék?', 'levegő', ['oxigén', 'víz', 'arany'], 'A levegő főként nitrogén és oxigén keveréke.'), () => mc('Mi történik, ha melegebb vízben oldunk cukrot?', 'több oldódik fel', ['kevesebb oldódik fel', 'nem oldódik', 'kristályossá válik'], 'A cukor oldhatósága nő a hőmérséklettel.')])(); });
add('kem', 7, 'Az atom', `? Melyik részecske pozitív töltésű? | proton | elektron | neutron | foton | !
? Melyik részecske semleges? | neutron | proton | elektron | kation | !
? Hol vannak az elektronok? | az atommag körül | az atommagban | a molekulán kívül | a neutronban | !
? Mit ad meg a rendszám? | a protonok számát | a neutronok számát | az atom tömegét grammban | a molekulák számát | !
? Hány proton van a szénatomban? | 6 | 12 | 8 | 14 | !Rendszáma 6.
? Mi a neutronszám, ha a tömegszám 23, a rendszám 11? | 12 | 34 | 11 | 23 | !23 − 11 = 12
? Hogy hívjuk a pozitív iont? | kation | anion | izotóp | molekula | !`);
add('kem', 8, 'Képletek', '= Mi a képlete: {}? | Melyik anyag képlete: {}? | víz:H₂O;szén-dioxid:CO₂;konyhasó:NaCl;sósav (hidrogén-klorid):HCl;kénsav:H₂SO₄;ammónia:NH₃;metán:CH₄;nátrium-hidroxid:NaOH;mészkő:CaCO₃;szén-monoxid:CO;salétromsav:HNO₃;égetett mész:CaO');
add('kem', 8, 'Savak és bázisok', `? Milyen a 3-as pH-jú oldat? | savas | semleges | lúgos | sós | !7 alatt savas.
? Mennyi a tiszta víz pH-ja? | 7 | 0 | 14 | 1 | !
? Milyen a szappanos víz? | lúgos | savas | semleges | édes | !
? Mi keletkezik sav és bázis közömbösítésekor? | só és víz | oxigén | fém | sav | !HCl + NaOH → NaCl + H₂O
? Milyen színű a lakmusz savban? | piros | kék | zöld | színtelen | !Lúgban kék.
? Melyik sav van az ecetben? | ecetsav | citromsav | kénsav | tejsav | !
? Mit NEM szabad összekeverni? | hipót és sósavas vízkőoldót | vizet és cukrot | sót és borsot | tejet és kakaót | !Mérgező klórgáz keletkezik!`);
add('kem', 8, 'Reakciók, fémek, égés', `? Mi szükséges az égéshez az éghető anyag és a gyulladási hőmérséklet mellett? | oxigén | nitrogén | hélium | víz | !
? Milyen gáz keletkezik a szén tökéletes égésekor? | szén-dioxid | szén-monoxid | hidrogén | metán | !Tökéletlen égéskor mérgező CO.
? Mi a rozsdásodás? | a vas oxidációja | a vas olvadása | a vas oldódása | a vas párolgása | !
? Melyik exoterm folyamat? | égés | jég olvadása | víz párolgása | víz bontása | !Hő szabadul fel.
? Melyik fém folyékony szobahőmérsékleten? | higany | vas | arany | ón | !Gőze mérgező.
? Melyik nemesgáz? | neon | klór | oxigén | hidrogén | !
? Rendezd: H₂ + O₂ → H₂O | 2 H₂ + O₂ → 2 H₂O | H₂ + O₂ → 2 H₂O | H₂ + 2 O₂ → H₂O | 2 H₂ + 2 O₂ → H₂O | !Mindkét oldalon 4 H és 2 O.`);

/* ---------- FÖLDRAJZ ---------- */
add('fol', 7, 'Távoli fővárosok', '= Mi a fővárosa: {}? | Melyik ország fővárosa: {}? | Egyiptom:Kairó;Japán:Tokió;Kína:Peking;Kanada:Ottawa;Ausztrália:Canberra;Brazília:Brazíliaváros;India:Újdelhi;Argentína:Buenos Aires;Mexikó:Mexikóváros;Egyesült Államok:Washington;Kenya:Nairobi;Peru:Lima');
add('fol', 7, 'A Föld szerkezete és kőzetei', `? Mi a Föld legbelső része? | belső mag | köpeny | kéreg | légkör | !
? Milyen kőzet a bazalt? | vulkáni | üledékes | átalakult | szerves | !
? Milyen kőzet a mészkő? | üledékes | vulkáni | mélységi magmás | fémes | !
? Miből lesz a márvány? | mészkőből | gránitból | homokkőből | bazaltból | !Nagy nyomáson, hőn átalakul.
? Hol gyakori a földrengés és a vulkán? | a kőzetlemezek szegélyén | a lemezek közepén | csak sivatagban | csak a sarkokon | !
? Mi a legmagasabb hegycsúcs a tengerszinttől? | Csomolungma (Mount Everest) | K2 | Kilimandzsáró | Mont Blanc | !Kb. 8849 m.
> Kívülről befelé! | földkéreg | földköpeny | külső mag | belső mag`);
add('fol', 7, 'Kontinensek', `? Melyik a legnagyobb kontinens? | Ázsia | Afrika | Észak-Amerika | Európa | !
? Melyik a legnagyobb óceán? | Csendes-óceán | Atlanti-óceán | Indiai-óceán | Jeges-tenger | !
? Hol van a Szahara? | Afrika | Ázsia | Ausztrália | Dél-Amerika | !
? Melyik hegység húzódik Dél-Amerika nyugati partján? | Andok | Himalája | Sziklás-hegység | Atlasz | !
? Melyik kontinensen van az Amazonas? | Dél-Amerika | Afrika | Ázsia | Ausztrália | !
? Melyik kontinens lakatlan állandó népességgel? | Antarktisz | Ausztrália | Afrika | Európa | !Csak kutatók élnek ott ideiglenesen.
? Melyik csatorna köti össze a Földközi- és a Vörös-tengert? | Szuezi-csatorna | Panama-csatorna | La Manche | Korinthoszi-csatorna | !`);
add('fol', 8, 'Európai fővárosok', '= Mi a fővárosa: {}? | Melyik ország fővárosa: {}? | Ausztria:Bécs;Szlovákia:Pozsony;Románia:Bukarest;Szerbia:Belgrád;Horvátország:Zágráb;Szlovénia:Ljubljana;Ukrajna:Kijev;Lengyelország:Varsó;Csehország:Prága;Svájc:Bern;Finnország:Helsinki;Portugália:Lisszabon;Norvégia:Oslo;Bulgária:Szófia');
add('fol', 8, 'Megyeszékhelyek', '= Mi a székhelye: {}? | Melyik vármegye székhelye: {}? | Csongrád-Csanád:Szeged;Baranya:Pécs;Hajdú-Bihar:Debrecen;Győr-Moson-Sopron:Győr;Békés:Békéscsaba;Bács-Kiskun:Kecskemét;Zala:Zalaegerszeg;Vas:Szombathely;Heves:Eger;Tolna:Szekszárd;Somogy:Kaposvár;Nógrád:Salgótarján;Fejér:Székesfehérvár;Komárom-Esztergom:Tatabánya');
add('fol', 8, 'Magyarország és Európa', `? Melyik hegységben van a Kékes? | Mátra | Bükk | Mecsek | Bakony | !
? Hol található Magyarország atomerőműve? | Paks | Százhalombatta | Dunaújváros | Tiszaújváros | !
? Melyik nagytájunk a legnagyobb? | Alföld | Dunántúli-dombság | Északi-középhegység | Kisalföld | !
? Miről híres a magyar altalaj a turizmusban? | hévizekről | gyémántról | kőolajról | sóbányákról | !Magas a geotermikus gradiens.
? Melyik folyó NEM a Tisza mellékfolyója? | Rába | Maros | Körös | Sajó | !A Rába a Dunához (Mosoni-Duna) tart.
? Melyik Európa leghosszabb folyója? | Volga | Duna | Rajna | Tisza | !A Duna a második.
? Milyen éghajlatú a Földközi-tenger vidéke? | mediterrán | óceáni | kontinentális | sarkvidéki | !Forró, száraz nyár, enyhe, esős tél.`);

/* ================= KÖZÉPISKOLA, 9–12. ================= */
SUBJ.dig = ['Digitális kultúra', 'algoritmus, kód, adatok'];
const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
const sg = (n, x = '') => (n < 0 ? '− ' : '+ ') + (x && Math.abs(n) === 1 ? '' : Math.abs(n)) + x; // előjeles tag
const co = n => n === 1 ? '' : n === -1 ? '−' : hu(n);                                             // együttható
const nk = (n, k) => { let x = 1; for (let i = 1; i <= k; i++) x = x * (n - k + i) / i; return x; };
const fak = n => n < 2 ? 1 : n * fak(n - 1);

/* ---------- MATEMATIKA 9–12 ---------- */
add('mat', 9, 'Osztó, többszörös, halmazok', () => { const a = r(2, 9) * 6, b = r(2, 9) * 4, A = r(12, 20), B = r(10, 18), K = r(2, 8); return pick([() => num(`Mennyi ${a} és ${b} legnagyobb közös osztója?`, gcd(a, b), `(${a}; ${b}) = ${gcd(a, b)}`), () => num(`Mennyi ${a} és ${b} legkisebb közös többszöröse?`, a * b / gcd(a, b), `[${a}; ${b}] = ${a} · ${b} : ${gcd(a, b)} = ${a * b / gcd(a, b)}`), () => num(`Az A halmaznak ${A}, a B-nek ${B} eleme van, a metszetüknek ${K}. Hány elemű az unió?`, A + B - K, `|A ∪ B| = ${A} + ${B} − ${K} = ${A + B - K}`)])(); });
add('mat', 9, 'Nevezetes azonosságok', () => { const a = r(2, 9); return pick([() => mc(`Végezd el: (x + ${a})²`, `x² + ${2 * a}x + ${a * a}`, [`x² + ${a * a}`, `x² + ${a}x + ${a * a}`, `x² + ${2 * a}x + ${a * a + a}`], '(a + b)² = a² + 2ab + b²'), () => mc(`Végezd el: (x − ${a})²`, `x² − ${2 * a}x + ${a * a}`, [`x² − ${2 * a}x − ${a * a}`, `x² − ${a * a}`, `x² + ${2 * a}x + ${a * a}`], '(a − b)² = a² − 2ab + b²'), () => mc(`Bontsd szorzattá: x² − ${a * a}`, `(x + ${a})(x − ${a})`, [`(x − ${a})²`, `(x + ${a})²`, `x(x − ${a * a})`], 'a² − b² = (a + b)(a − b)')])(); });
add('mat', 9, 'Hatványok és normálalak', () => { const a = r(2, 5), n = r(1, 3), k = r(3, 7), m = r(11, 98) / 10; return pick([() => mc(`Mennyi ${a}^−${n}?`, `1/${a ** n}`, [`1/${a ** n + 1}`, hu(-(a ** n)), String(a ** n)], 'a⁻ⁿ = 1 osztva aⁿ-nel'), () => mc(`Mi a normálalakja: ${hu(Math.round(m * 10 ** k))}?`, `${hu(m)} · 10^${k}`, [`${hu(m)} · 10^${k + 1}`, `${hu(m)} · 10^${k - 1}`, `${hu(m * 10)} · 10^${k}`], 'Az első tényező 1 és 10 közé esik.'), () => mc(`(${a}^${n + 1})^${k - 1} = ?`, `${a}^${(n + 1) * (k - 1)}`, [`${a}^${n + k}`, `${a}^${(n + 1) * (k - 1) + 1}`, `${a * (k - 1)}^${n + 1}`], 'Hatvány hatványozásakor a kitevőket összeszorozzuk.')])(); });
add('mat', 9, 'Függvények, abszolút érték, sokszögek', () => { const a = r(1, 9), b = r(1, 9), n = r(5, 12); return pick([() => num(`|x − ${a}| = ${b}.  Mennyi a nagyobbik megoldás?`, a + b, `x − ${a} = ${b} vagy x − ${a} = −${b}, a nagyobb: ${a + b}.`), () => num(`Hol van a minimuma az f(x) = (x − ${a})² + ${b} függvénynek? Add meg x értékét!`, a, `A négyzet x = ${a} esetén 0.`), () => num(`Hány fok egy konvex ${n}-szög belső szögeinek összege?`, (n - 2) * 180, `(n − 2) · 180° = ${n - 2} · 180° = ${hu((n - 2) * 180)}°`), () => num(`Hány átlója van egy konvex ${n}-szögnek?`, n * (n - 3) / 2, `n(n − 3) : 2 = ${n * (n - 3) / 2}`)])(); });
add('mat', 10, 'Másodfokú egyenlet', () => { let p = r(-7, 8), q = r(-7, 8); while (p === q || p + q === 0) q = r(-7, 8); const b = -(p + q), c = p * q, e = `x² ${sg(b, 'x')}${c ? ' ' + sg(c) : ''} = 0`; return pick([() => num(`${e}.  Mennyi a nagyobbik gyök?`, Math.max(p, q), `A gyökök: ${hu(p)} és ${hu(q)}.`), () => num(`${e}.  Mennyi a gyökök összege?`, p + q, `Viète: x₁ + x₂ = −b : a = ${hu(p + q)}.`), () => num(`${e}.  Mennyi a diszkrimináns?`, b * b - 4 * c, `D = b² − 4ac = ${b * b - 4 * c}`)])(); });
add('mat', 10, 'Négyzetgyökös kifejezések', () => { const a = r(2, 6), b = pick([2, 3, 5, 7]), c = r(2, 7); return pick([() => mc(`Hozd egyszerűbb alakra: √${a * a * b}`, `${a}√${b}`, [`${b}√${a}`, `${a * a}√${b}`, `${a + 1}√${b}`], `√${a * a * b} = √${a * a} · √${b} = ${a}√${b}`), () => num(`√${b} · √${b * c * c} = ?`, b * c, `√${b * b * c * c} = ${b * c}`), () => mc(`${a}√${b} + ${c}√${b} = ?`, `${a + c}√${b}`, [`${a + c}√${2 * b}`, `${a * c}√${b}`, `${a + c + 1}√${b}`], 'Azonos gyökös tagok összevonhatók.')])(); });
add('mat', 10, 'Hegyesszögek szögfüggvényei', () => { const [p, q, s] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]); const f = pick([['szinusza', `${p}/${s}`, 'szemközti befogó osztva az átfogóval'], ['koszinusza', `${q}/${s}`, 'szomszédos befogó osztva az átfogóval'], ['tangense', `${p}/${q}`, 'szemközti befogó osztva a szomszédossal']]); return mc(`Mennyi a ${p} egység hosszú befogóval szemközti szög ${f[0]}?`, f[1], [`${p}/${s}`, `${q}/${s}`, `${p}/${q}`, `${q}/${p}`], `A definíció: ${f[2]}.`, tri(p, q, s)); });
add('mat', 10, 'Hasonlóság', () => { const k = r(2, 5), a = r(3, 12); return pick([() => num(`Két hasonló háromszög aránya 1 : ${k}. A kisebb egyik oldala ${a} cm. Hány cm a nagyobb megfelelő oldala?`, a * k, `${a} · ${k} = ${a * k} cm`), () => num(`Egy síkidomot ${k}-szoros méretűre nagyítunk. Hányszorosára nő a területe?`, k * k, `A terület a hasonlósági arány négyzetével nő: ${k}² = ${k * k}.`), () => num(`Egy testet ${k}-szoros méretűre nagyítunk. Hányszorosára nő a térfogata?`, k ** 3, `A térfogat az arány köbével nő: ${k}³ = ${k ** 3}.`), () => num(`Egy ${a * 10} cm-es bot árnyéka ${a * 5} cm. Ugyanekkor egy fa árnyéka ${k} m. Hány méter magas a fa?`, 2 * k, 'Az árnyék fele akkora, mint a tárgy.')])(); });
add('mat', 11, 'Logaritmus', () => { const a = pick([2, 3, 5, 10]), n = r(1, a > 3 ? 3 : 5); return pick([() => num(`log${sub(a)} ${a ** n} = ?`, n, `Mert ${a}^${n} = ${hu(a ** n)}.`), () => num(`log${sub(a)} x = ${n}.  Mennyi x?`, a ** n, `x = ${a}^${n} = ${hu(a ** n)}`), () => { const x = pick([1, 2, 4, 5]); return num(`lg ${x * 4} + lg ${hu(100 / (x * 4))} = ?`, 2, 'Azonos alapnál lg a + lg b = lg (a · b) = lg 100 = 2.'); }])(); });
add('mat', 11, 'Exponenciális egyenletek', () => { const a = r(2, 5), n = r(2, 4), b = r(1, 6); return pick([() => num(`${a}^x = ${a ** n}.  Mennyi x?`, n, `${a ** n} = ${a}^${n}`), () => num(`${a}^(x+${b}) = ${a ** n}.  Mennyi x?`, n - b, `x + ${b} = ${n}, tehát x = ${hu(n - b)}.`), () => num(`4^x = ${2 ** (2 * n - 1)}.  Mennyi x?`, n - .5, `2^2x = 2^${2 * n - 1}, tehát x = ${hu(n - .5)}.`)])(); });
add('mat', 11, 'Kombinatorika', () => { const n = r(5, 9), k = r(2, 3), m = r(3, 6); return pick([() => num(`Hányféle sorrendben állhat fel ${m} ember?`, fak(m), `${m}! = ${fak(m)}`), () => num(`${n} tanulóból ${k} fős csapatot választunk. Hányféleképpen?`, nk(n, k), `„${n} alatt a ${k}” = ${nk(n, k)}`), () => num(`${n} versenyzőből hányféleképpen alakulhat az első ${k} hely (sorrend számít)?`, fak(n) / fak(n - k), `${Array.from({ length: k }, (_, i) => n - i).join(' · ')} = ${fak(n) / fak(n - k)}`), () => num(`Hány ${k} jegyű kód készíthető ${m} különböző számjegyből, ha ismétlődhetnek?`, m ** k, `${m}^${k} = ${m ** k}`)])(); });
add('mat', 11, 'Koordinátageometria', () => { const x = r(-6, 6), y = r(-6, 6), [p, q, s] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), m = r(2, 5); return pick([() => num(`A(${hu(x)}; ${hu(y)}) és B(${hu(x + p)}; ${hu(y + q)}). Milyen hosszú az AB szakasz?`, s, `√(${p}² + ${q}²) = ${s}`), () => num(`A(${hu(x)}; ${hu(y)}), B(${hu(x + 2 * m)}; ${hu(y + 4)}). Mennyi az AB felezőpontjának első koordinátája?`, x + m, `A két első koordináta átlaga: ${hu(x + m)}.`), () => num(`Mekkora a meredeksége az A(${hu(x)}; ${hu(y)}) és B(${hu(x + 2)}; ${hu(y + 2 * m)}) ponton átmenő egyenesnek?`, m, `${2 * m} : 2 = ${m}`), () => num(`Mekkora a sugara az (x − ${m})² + (y + ${m + 1})² = ${s * s} egyenletű körnek?`, s, `r² = ${s * s}`), () => num(`a(${hu(x)}; ${m}) és b(${m}; ${hu(y)}) vektorok skaláris szorzata?`, x * m + m * y, `a₁b₁ + a₂b₂ = ${hu(x * m)} ${sg(m * y)} = ${hu(x * m + m * y)}`)])(); });
add('mat', 12, 'Számtani sorozat', () => { const a = r(-5, 12), d = pick([-3, -2, 2, 3, 4, 5]), n = r(8, 20); return pick([() => num(`Számtani sorozat: a₁ = ${hu(a)}, d = ${hu(d)}. Mennyi a(z) ${n}. tag?`, a + (n - 1) * d, `a₁ + (n − 1)d = ${hu(a + (n - 1) * d)}`), () => num(`Számtani sorozat: a₁ = ${hu(a)}, d = ${hu(d)}. Mennyi az első 10 tag összege?`, 10 * a + 45 * d, `S₁₀ = 10 · (a₁ + a₁₀) : 2 = ${hu(10 * a + 45 * d)}`), () => num(`Egy számtani sorozat 3. tagja ${hu(a)}, 7. tagja ${hu(a + 4 * d)}. Mennyi a differencia?`, d, `4d = ${hu(4 * d)}`)])(); });
add('mat', 12, 'Mértani sorozat és kamat', () => { const a = r(1, 6), q = r(2, 3), n = r(4, 6), p = pick([5, 10, 20]), t = r(1, 5) * 100000; return pick([() => num(`Mértani sorozat: a₁ = ${a}, q = ${q}. Mennyi a(z) ${n}. tag?`, a * q ** (n - 1), `${a} · ${q}^${n - 1} = ${hu(a * q ** (n - 1))}`), () => num(`Mértani sorozat: a₁ = ${a}, q = 2. Mennyi az első ${n} tag összege?`, a * (2 ** n - 1), `${a} · (2^${n} − 1) = ${a * (2 ** n - 1)}`), () => num(`${hu(t)} Ft évi ${p}%-kal kamatozik (kamatos kamat). Hány Ft lesz 2 év múlva?`, t * (100 + p) ** 2 / 10000, `${hu(t)} · ${hu(1 + p / 100)}² = ${hu(t * (100 + p) ** 2 / 10000)}`)])(); });
add('mat', 12, 'Térgeometria', () => { const a = r(2, 9), h = r(3, 10), b = r(2, 6); return pick([() => num(`Egy kocka éle ${a} cm. Hány cm² a felszíne?`, 6 * a * a, `6 · ${a}² = ${6 * a * a} cm²`), () => num(`Egy henger alapkörének sugara ${b} cm, magassága ${h} cm. Térfogata hányszorosa π-nek (cm³)?`, b * b * h, `V = r²πm = ${b * b * h}π`), () => num(`Egy gúla alapterülete ${3 * a} cm², magassága ${h} cm. Hány cm³ a térfogata?`, a * h, `V = T · m : 3 = ${a * h} cm³`), () => num(`Egy gömb sugara ${b} cm. Felszíne hányszorosa π-nek (cm²)?`, 4 * b * b, `A = 4r²π = ${4 * b * b}π`)])(); });
add('mat', 12, 'Statisztika, gráfok, valószínűség', () => { const l = Array.from({ length: 7 }, () => r(1, 20)), s = l.slice().sort((a, b) => a - b), n = r(5, 12), e = r(4, 20); return pick([() => num(`Mennyi a mediánja: ${l.join('; ')}?`, s[3], `Sorba rendezve: ${s.join('; ')}. A középső: ${s[3]}.`), () => num(`Mennyi a terjedelme: ${l.join('; ')}?`, s[6] - s[0], `${s[6]} − ${s[0]} = ${s[6] - s[0]}`), () => num(`Hány éle van egy ${n} csúcsú teljes gráfnak?`, n * (n - 1) / 2, `${n} · ${n - 1} : 2 = ${n * (n - 1) / 2}`), () => num(`Egy gráfnak ${e} éle van. Mennyi a fokszámok összege?`, 2 * e, `Minden él két fokszámot ad: 2 · ${e}.`), () => { const k = r(4, 9), c = [0, 0, 1, 2, 3, 4, 5, 6, 5, 4][k]; return mc(`Két szabályos dobókockával dobunk. Mennyi annak a valószínűsége, hogy az összeg ${k}?`, `${c}/36`, [`${c + 1}/36`, `${c - 1}/36`, `${c}/12`, `1/${k + 10}`], `36 egyenlő esélyű kimenetelből ${c} kedvező.`); }])(); });

/* ---------- MAGYAR 9–12 ---------- */
add('mag', 9, 'Ókori irodalom és Biblia', `? Kinek tulajdonítjuk az Iliászt és az Odüsszeiát? | Homérosz | Vergilius | Szophoklész | Horatius | !
? Ki írta az Antigonét? | Szophoklész | Homérosz | Euripidész | Aiszkhülosz | !Kr. e. 5. század.
? Mi az Iliász központi témája? | Akhilleusz haragja | Odüsszeusz hazatérése | Aeneas bolyongása | Trója megalapítása | !
? Milyen versmértékben íródtak a homéroszi eposzok? | hexameter | jambus | felező tizenkettes | szonett | !
? Mi az in medias res? | a dolgok közepébe vágó kezdés | segélykérés a múzsához | állandó jelző | a szereplők felsorolása | !Eposzi kellék.
? Miért temeti el Antigoné Polüneikészt? | az isteni törvényt követi | Kreón parancsára | jutalomért | véletlenül | !Kreón emberi törvényével szemben.
? Melyik a Biblia első könyve? | Mózes első könyve (Teremtés) | Máté evangéliuma | A zsoltárok könyve | Jób könyve | !
? Hány evangélium van az Újszövetségben? | 4 | 3 | 5 | 12 | !Máté, Márk, Lukács, János.`);
add('mag', 9, 'Középkor és reneszánsz', `? Ki írta az Isteni színjátékot? | Dante | Petrarca | Boccaccio | Villon | !Pokol, Purgatórium, Paradicsom.
? Ki vezeti Dantét a Pokolban? | Vergilius | Beatrice | Homérosz | Szent Bernát | !
? Melyik az első fennmaradt összefüggő magyar nyelvű szövegemlék? | Halotti beszéd és könyörgés | Ómagyar Mária-siralom | tihanyi alapítólevél | Himnusz | !Az Ómagyar Mária-siralom az első magyar vers.
? Kihez szólnak Petrarca Daloskönyvének szerelmes versei? | Laurához | Beatricéhez | Júliához | Liviához | !
? Hány sorból áll a szonett? | 14 | 12 | 16 | 10 | !
? Milyen nyelven írt többnyire Janus Pannonius? | latinul | magyarul | görögül | olaszul | !
? Kihez írta Balassi a legtöbb szerelmes versét? | Júliához | Laurához | Lillához | Lédához | !Losonczy Anna volt a múzsa.
? Ki írta a Hamletet? | Shakespeare | Molière | Cervantes | Dante | !`);
add('mag', 9, 'Kommunikáció és hangtan', `? Ki küldi az üzenetet? | feladó | címzett | csatorna | kód | !
? Mi a levegő a beszélgetéskor? | csatorna | kód | zaj | címzett | !
? Melyik nem nyelvi jel? | tekintet | szó | mondat | toldalék | !
? Melyik hangtörvény: „színpad” [szimpad]? | részleges hasonulás | teljes hasonulás | összeolvadás | kiesés | !Képzés helye szerinti: n → m.
? Melyik hangtörvény: „barátság” [baráccság]? | összeolvadás | teljes hasonulás | kiesés | rövidülés | !t + s → cs
? Melyik hangtörvény: „mondd” [mond]? | rövidülés | összeolvadás | részleges hasonulás | nyúlás | !Mássalhangzó után a hosszú hang rövid.
? Melyik hangtörvény: „vízzel” esetében a v → z változás? | írásban jelölt teljes hasonulás | írásban jelöletlen teljes hasonulás | összeolvadás | kiesés | !víz + vel → vízzel
? Milyen a felhívó funkció? | a címzettre akar hatni | csak tájékoztat | a csatornát ellenőrzi | a nyelvről szól | !`);
add('mag', 10, 'Felvilágosodás', `? Ki írta a Lilla-verseket? | Csokonai Vitéz Mihály | Berzsenyi Dániel | Kazinczy Ferenc | Kölcsey Ferenc | !Vajda Julianna volt a múzsa.
? Ki volt a nyelvújítás vezéralakja? | Kazinczy Ferenc | Csokonai Vitéz Mihály | Vörösmarty Mihály | Katona József | !
? Ki írta A magyarokhoz című ódákat? | Berzsenyi Dániel | Csokonai Vitéz Mihály | Batsányi János | Petőfi Sándor | !„Romlásnak indult…” és „Forr a világ…”
? Ki írta a Candide-ot? | Voltaire | Rousseau | Goethe | Swift | !
? Ki írta a Faustot? | Goethe | Schiller | Voltaire | Heine | !
? Ki írta A franciaországi változásokra című verset? | Batsányi János | Berzsenyi Dániel | Kazinczy Ferenc | Arany János | !1789
? Mi a klasszicizmus eszménye? | rend, mértéktartás, antik minták | végletes érzelmek | álomszerűség | hétköznapi szleng | !`);
add('mag', 10, 'Romantika Magyarországon', `? Ki írta a Bánk bánt? | Katona József | Vörösmarty Mihály | Jókai Mór | Madách Imre | !
? Kit öl meg Bánk? | Gertrudis királynét | II. Endrét | Ottót | Melindát | !
? Ki írta a Csongor és Tündét? | Vörösmarty Mihály | Katona József | Kölcsey Ferenc | Kisfaludy Károly | !
? Mikor írta Kölcsey a Himnuszt? | 1823 | 1848 | 1836 | 1802 | !Január 22. a magyar kultúra napja.
? Ki írta Az arany embert? | Jókai Mór | Mikszáth Kálmán | Eötvös József | Kemény Zsigmond | !Főhőse Timár Mihály.
? Melyik Petőfi verse a szerelem és a halál gondolatáról szól? | Szeptember végén | Nemzeti dal | A puszta, télen | Az alföld | !Koltón írta, 1847-ben.
? Melyik jellemző a romantikára? | képzelet, szenvedély, egyéniség | szigorú hármas egység | tudományos leírás | kollázs | !
? Milyen műfajú az Előszó Vörösmartytól? | rapszodikus óda, bölcseleti költemény | népdal | epigramma | eposz | !A szabadságharc bukása után írta.`);
add('mag', 10, 'Stílus és szövegtan', `? Melyik szókép: „Szívem húrja megpendül”? | metafora | hasonlat | metonímia | alliteráció | !A szívet hangszerrel azonosítja.
? Melyik szókép: „az egész osztály kinevette”? | metonímia | metafora | hasonlat | szinesztézia | !Hely helyett a benne lévők.
? Melyik szókép: „hangos színek”? | szinesztézia | megszemélyesítés | hasonlat | metonímia | !Különböző érzékterületeket kapcsol össze.
? Milyen stílusréteg: „A kérelmet a tárgyi hatóság elbírálta.” | hivatalos | társalgási | szépirodalmi | publicisztikai | !
? Mi a szövegkohézió? | a szöveg részeinek összetartó ereje | a szöveg hossza | a szöveg betűtípusa | a hibák száma | !
? Mit jelent az anafora mint alakzat? | sorok elején ismétlődő szó | sorvégi rím | szórendcsere | túlzás | !
? Melyik fordul elő érvelésben? | tétel, érv, cáfolat | expozíció, bonyodalom | versszak, refrén | könyvtárjelzet | !`);
add('mag', 11, 'Arany, Madách, Mikszáth', `? Ki írta Az ember tragédiáját? | Madách Imre | Arany János | Katona József | Vörösmarty Mihály | !
? Hány színből áll Az ember tragédiája? | 15 | 12 | 10 | 5 | !
? Ki kíséri Ádámot a történelmi színekben kételyeivel? | Lucifer | Kepler | Gábor arkangyal | Danton | !
? Melyik Arany-ballada hősnője mossa a fehér leplet? | Ágnes asszony | Szondi két apródja | A walesi bárdok | Tengeri-hántás | !
? Milyen szerkezetű a Szondi két apródja? | párhuzamosan váltakozó szólamok | egyetlen monológ | levélforma | napló | !Az apródok és a török követ szólama.
? Ki írta a Beszterce ostromát? | Mikszáth Kálmán | Jókai Mór | Móricz Zsigmond | Gárdonyi Géza | !Hőse Pongrácz István gróf.
? Melyik Mikszáth két novelláskötete? | Tót atyafiak, A jó palócok | Hét krajcár, Barbárok | Egri csillagok, Láthatatlan ember | Édes Anna, Pacsirta | !`);
add('mag', 11, 'A Nyugat nemzedékei', `= Ki írta: {}? | Melyik művet írta {}? | Góg és Magóg fia vagyok én…:Ady Endre;Hajnali részegség:Kosztolányi Dezső;Barbárok:Móricz Zsigmond;Reménytelenül:József Attila;Esti kérdés:Babits Mihály
? Melyik Ady korszaknyitó kötete? | Új versek (1906) | Vér és arany (1907) | A halottak élén (1918) | Az illés szekerén (1908) | !
? Kihez szólnak Ady korai szerelmes versei? | Lédához | Csinszkához | Flórához | Júliához | !Diósyné Brüll Adél.
? Ki követi el a gyilkosságot az Édes Annában? | Anna, a cseléd | Vizyné | Jancsi | Moviszter doktor | !
? Melyik évben indult a Nyugat? | 1908 | 1900 | 1919 | 1941 | !`);
add('mag', 11, 'Realizmus és századforduló a világirodalomban', '= Ki írta: {}? | Melyik művet írta {}? | Goriot apó:Balzac;Vörös és fekete:Stendhal;Bovaryné:Flaubert;Anyegin:Puskin;A köpönyeg:Gogol;Háború és béke:Tolsztoj;Bűn és bűnhődés:Dosztojevszkij;Sirály:Csehov;A romlás virágai:Baudelaire;Nóra (Babaház):Ibsen');
add('mag', 12, 'József Attila és Radnóti', `? Melyik József Attila-vers szól a szegénységről és az anyáról? | Mama | Óda | Külvárosi éj | A Dunánál | !
? Milyen folyó partján elmélkedik József Attila történelemről és közös múltról? | Duna | Tisza | Maros | Körös | !A Dunánál (1936).
? Melyik verset írta József Attila 32. születésnapjára? | Születésnapomra | Tiszta szívvel | Reménytelenül | Levegőt! | !
? Miért tanácsolták el József Attilát a szegedi egyetemről? | a Tiszta szívvel miatt | a Mama miatt | az Óda miatt | rossz jegyei miatt | !Horger Antal professzor.
? Mely műfajú versei kapcsolják Radnótit Vergiliushoz? | eclogák | szonettek | balladák | epigrammák | !
? Hogyan hívják Radnóti utolsó, a halálmenetben írt négy versét? | Razglednicák | Eclogák | Zsoltárok | Esti dalok | !Szerbül képeslapot jelent.
? Ki volt Radnóti múzsája és felesége? | Gyarmati Fanni | Makai Ödönné | Kozmutza Flóra | Boncza Berta | !`);
add('mag', 12, 'Irodalom 1945 után', `= Ki írta: {}? | Melyik művet írta {}? | Tóték:Örkény István;Sorstalanság:Kertész Imre;Az ajtó:Szabó Magda;Iskola a határon:Ottlik Géza;Apokrif:Pilinszky János;Egy mondat a zsarnokságról:Illyés Gyula;Harmonia caelestis:Esterházy Péter;Tüskevár:Fekete István
? Ki kapott 2002-ben irodalmi Nobel-díjat? | Kertész Imre | Esterházy Péter | Szabó Magda | Nádas Péter | !
? Ki kapott 2025-ben irodalmi Nobel-díjat? | Krasznahorkai László | Nádas Péter | Kertész Imre | Spiró György | !
? Ki a Tóték zsarnokoskodó vendége? | az őrnagy | a postás | a tűzoltó | a plébános | !
? Mi a dobozolás szerepe a Tótékban? | az értelmetlen engedelmesség jelképe | a család megélhetése | karácsonyi szokás | a fiú üzenete | !`);
add('mag', 12, 'Nyelvtörténet és retorika', `? Melyik nyelvcsaládba tartozik a magyar? | uráli (finnugor ág) | indoeurópai | altaji | sémi | !
? Melyik nyelv áll legközelebbi rokonságban a magyarral? | manysi | finn | török | észt | !A hanti és a manysi az obi-ugor nyelvek.
? Melyik oklevélben van a „feheruuaru rea meneh hodu utu rea”? | tihanyi alapítólevél | Halotti beszéd | Aranybulla | Ómagyar Mária-siralom | !1055
? Milyen típusú nyelv a magyar? | agglutináló (ragasztó) | izoláló (elszigetelő) | flektáló (hajlító) | csak képző nélküli | !
? Melyik szláv jövevényszó? | asztal | víz | kéz | hal | !A többi finnugor kori alapszó.
? Mi a szónoki beszéd első része? | bevezetés | cáfolat | bizonyítás | befejezés | !
? Mi a szinkrón nyelvvizsgálat? | egy adott időszak nyelvállapotának leírása | a nyelv változásának követése | két nyelv fordítása | hangok gépi felvétele | !A diakrón a történeti.`);

/* ---------- ANGOL 9–12 ---------- */
add('ang', 9, 'Utazás és közlekedés', W('repülőtér:airport;poggyász:luggage;útlevél:passport;menetjegy:ticket;késés:delay;vágány, peron:platform;utas:passenger;szállás:accommodation;foglalás:booking;határ:border;látnivaló:sight;utazás (hosszú út):journey'));
add('ang', 9, 'Igeidők: múlt és jövő', `? While I ___ TV, the phone rang. | was watching | watched | am watching | have watched | !Folyamatban lévő múltbeli háttér.
? When I arrived, the film ___ already ___. | had … started | has … started | did … start | was … starting | !Past perfect: korábbi múlt.
? Look at the clouds! It ___ rain. | is going to | will be | goes to | shall | !Látható jel → going to.
? The phone is ringing. I ___ it! | 'll answer | 'm going to answer | answer | answered | !Pillanatnyi döntés → will.
? The train ___ at 8:15 tomorrow. (menetrend) | leaves | is leave | left | leaving | !Menetrend → present simple.
? We ___ dinner with Sam tonight. It's arranged. | are having | have had | had | having | !Megbeszélt terv.
? I ___ play football when I was a child. | used to | use to | am used to | was use to | !Régi szokás.`);
add('ang', 10, 'Munka és tanulás', W('állás:job;fizetés:salary;önéletrajz:CV;munkáltató:employer;munkavállaló:employee;tapasztalat:experience;készség:skill;határidő:deadline;ösztöndíj:scholarship;tantárgy:subject;vizsga:exam;szerződés:contract'));
add('ang', 10, 'Szenvedő szerkezet', `? English ___ all over the world. | is spoken | speaks | is speaking | spoke | !Present simple passive.
? The bridge ___ in 1849. | was opened | opened by | is opened | has opened | !Past simple passive.
? The room ___ at the moment. | is being cleaned | is cleaning | is cleaned | was cleaned | !Folyamatos szenvedő.
? The letter ___ already ___. | has … been sent | has … sent | is … sending | have … been sent | !Present perfect passive.
? The results will ___ tomorrow. | be published | publish | published | being published | !will be + 3. alak
? The play was written ___ Shakespeare. | by | from | with | of | !A cselekvő előtt: by.
? I had my hair ___ yesterday. | cut | cutting | to cut | cutted | !Műveltetés: have + tárgy + 3. alak.`);
add('ang', 11, 'Környezet és társadalom', W('szennyezés:pollution;hulladék:waste;éghajlatváltozás:climate change;veszélyeztetett:endangered;megújuló:renewable;szegénység:poverty;egyenlőség:equality;önkéntes:volunteer;kormány:government;törvény:law;újrahasznosít:recycle;aszály:drought'));
add('ang', 11, 'Függő beszéd', `? "I am tired." → He said he ___ tired. | was | is | has been | will be | !Egy igeidőt visszalépünk.
? "I will help." → She said she ___ help. | would | will | can | should have | !will → would
? "I can swim." → He said he ___ swim. | could | can | would | may | !can → could
? "Where do you live?" → She asked me where I ___. | lived | do live | did live | live you | !Egyenes szórend a mellékmondatban.
? "Are you hungry?" → He asked ___ I was hungry. | if | that | what | do | !Eldöntendő kérdés: if / whether.
? "Close the door!" → He told me ___ the door. | to close | close | closing | that close | !told + tárgy + to
? "I saw it yesterday." → He said he had seen it ___. | the day before | yesterday | tomorrow | the next day | !Az időhatározó is változik.`);
add('ang', 12, 'Egészség és életmód', W('betegség:illness;gyógyszer:medicine;kezelés:treatment;műtét:operation;fájdalom:pain;kiegyensúlyozott:balanced;függőség:addiction;sérülés:injury;tünet:symptom;felépül:recover;orvosi recept:prescription;sebész:surgeon'));
add('ang', 12, 'Emelt szintű szerkezetek', `? If I had known, I ___ you. | would have told | would tell | will tell | had told | !Third conditional.
? I wish I ___ more time now. | had | have | would had | have had | !Jelen idejű kívánság: past simple.
? It's no use ___ about it. | crying | to cry | cry | cried | !It's no use + -ing
? I'm looking forward to ___ you. | seeing | see | saw | be seeing | !A to itt elöljáró.
? He must ___ the bus. He's late. | have missed | miss | had missed | missed | !Múltra vonatkozó következtetés.
? The man ___ car was stolen called the police. | whose | who's | which | whom | !Birtokos vonatkozó névmás.
? Not only ___ late, but he also forgot the tickets. | was he | he was | he is | did he | !Fordított szórend.
? ___ it was raining, we went out. | Although | Despite | However | Because of | !Although + mondat, despite + főnév.`);

/* ---------- TÖRTÉNELEM 9–12 ---------- */
add('tor', 9, 'Görög demokrácia és Róma', `? Kinek a nevéhez fűződik az athéni demokrácia virágkora? | Periklész | Drakón | Peiszisztratosz | Szolón | !Kr. e. 5. század.
? Ki vezette be a cserépszavazást a hagyomány szerint? | Kleiszthenész | Periklész | Szolón | Drakón | !A türannisz megelőzésére.
? Mi a consul? | évente választott legfőbb római tisztségviselő | rabszolga | lovas katona | keresztény pap | !Mindig kettő volt.
? Melyik ediktum tette szabaddá a kereszténységet? | milánói (313) | nantes-i (1598) | wormsi (1521) | karthágói | !Nagy Constantinus.
? Ki volt a triumvirátus tagja? | Pompeius | Augustus fia, Tiberius | Hannibál | Traianus | !Caesar, Pompeius, Crassus.
? Mikor volt a szalamiszi csata? | Kr. e. 480 | Kr. e. 490 | Kr. e. 431 | Kr. e. 323 | !
> Tedd időrendbe! | marathóni csata | Nagy Sándor hódításai | Caesar meggyilkolása | milánói ediktum`);
add('tor', 9, 'Középkori Európa', `? Mi volt a hűbériség? | kölcsönös kötelezettség hűbérúr és vazallus között | városok szövetsége | egyházi adó | kereskedelmi szerződés | !
? Mi volt a céh? | azonos mesterséget űző iparosok szervezete | parasztfelkelés | lovagrend | kolostor | !
? Mikor történt a nagy egyházszakadás? | 1054 | 1517 | 1215 | 1453 | !Nyugati és keleti kereszténység.
? Mi volt az első keresztes hadjárat célja? | Jeruzsálem elfoglalása | Róma védelme | Amerika elérése | a hunok legyőzése | !
? Mit korlátozott a Magna Charta? | az angol király hatalmát | a pápa választását | a céhek számát | a francia nemesség jogait | !1215
? Mi pusztított 1347 és 1351 között? | a nagy pestisjárvány | a kolera | a spanyolnátha | a harmincéves háború | !
? Mikor foglalták el az oszmánok Konstantinápolyt? | 1453 | 1526 | 1396 | 1241 | !`);
add('tor', 9, 'Magyarország a középkorban', `? Mi volt a királyi vármegye élén? | ispán | nádor | bíró | bán | !Szent István szervezte meg.
? Melyik jogot rögzítette az Aranybulla záradéka? | ellenállási jog | választójog | sajtószabadság | jobbágyok költözése | !
? Mit írt elő Nagy Lajos 1351-ben? | az ősiség törvényét és a kilencedet | az általános választójogot | a robot eltörlését | a vallásszabadságot | !
? Mi volt a kapuadó? | jobbágytelkek (porták) után fizetett adó | városi vám | egyházi tized | bányabér | !Károly Róbert vezette be.
? Ki lett a német-római császár magyar királyként? | Zsigmond | Károly Róbert | Nagy Lajos | I. Ulászló | !1433-ban.
? Hol halt meg I. Ulászló 1444-ben? | Várna | Mohács | Nikápoly | Nándorfehérvár | !
? Ki vezette az 1514-es parasztháborút? | Dózsa György | Werbőczy István | Budai Nagy Antal | Szapolyai János | !`);
add('tor', 10, 'Kora újkor és felvilágosodás', `? Mit hirdetett Kálvin? | eleve elrendelést | bűnbocsánatot pénzért | a pápa tévedhetetlenségét | sokistenhitet | !
? Melyik béke zárta le a harmincéves háborút? | vesztfáliai (1648) | augsburgi (1555) | utrechti (1713) | versailles-i (1919) | !
? Ki mondta a hagyomány szerint: „Az állam én vagyok”? | XIV. Lajos | XVI. Lajos | Napóleon | I. Péter | !Az abszolutizmus jelképe.
? Ki dolgozta ki a hatalmi ágak megosztásának elméletét? | Montesquieu | Rousseau | Voltaire | Hobbes | !Törvényhozó, végrehajtó, bírói.
? Mikor adták ki a Függetlenségi nyilatkozatot? | 1776 | 1789 | 1689 | 1812 | !Július 4.
? Mikor kezdődött a nagy francia forradalom? | 1789 | 1776 | 1799 | 1815 | !A Bastille ostroma július 14.
? Hol győzték le végleg Napóleont? | Waterloo | Austerlitz | Trafalgar | Lipcse | !1815`);
add('tor', 10, 'Erdély, török kor, 18. század', `? Hol mondták ki 1568-ban négy vallás szabad gyakorlását? | Torda | Debrecen | Kolozsvár | Pozsony | !
? Ki volt az erdélyi aranykor fejedelme? | Bethlen Gábor | Báthory Zsigmond | Apafi Mihály | II. Rákóczi György | !1613–1629
? Melyik béke zárta le Magyarország nagy részének felszabadítását? | karlócai (1699) | szatmári (1711) | zsitvatoroki (1606) | bécsi (1606) | !
? Melyik törvény rögzítette a Habsburg nőági örökösödést? | Pragmatica Sanctio (1723) | Urbárium (1767) | Ratio Educationis (1777) | Aranybulla (1222) | !
? Mit szabályozott a Ratio Educationis? | az oktatást | a vámokat | a hadsereget | a jobbágytelkeket | !1777
? Mit vont vissza halálos ágyán II. József? | rendeleteinek többségét | a türelmi rendeletet | a szatmári békét | az Urbáriumot | !A türelmi és a jobbágyrendelet kivétel volt.
> Tedd időrendbe! | mohácsi csata | drinápolyi béke | Buda visszafoglalása | szatmári béke`);
add('tor', 10, 'Reformkor és szabadságharc', `? Melyik Széchenyi programadó műve? | Hitel (1830) | Balítéletek | Pesti Hírlap | Nemzetgyűlés | !
? Mi volt az érdekegyesítés? | nemesség és jobbágyság közös reformtábora | Ausztria és Oroszország szövetsége | egyházak egyesítése | vámunió Poroszországgal | !
? Mit jelent a közteherviselés? | mindenki arányosan adózik | csak a jobbágy adózik | senki sem adózik | csak a városok adóznak | !
? Mikor szentesítette V. Ferdinánd az áprilisi törvényeket? | 1848. április 11. | 1848. március 15. | 1849. április 14. | 1847. november 7. | !
? Mit töröltek el az áprilisi törvények? | a jobbágyi szolgáltatásokat | a királyságot | a nemzetőrséget | az országgyűlést | !
? Melyik nagyhatalom segítségével verték le a szabadságharcot? | Oroszország | Poroszország | Franciaország | Anglia | !
? Mely csata a tavaszi hadjárat része? | Isaszeg | Pákozd | Segesvár | Temesvár | !`);
add('tor', 11, 'A dualizmus kora', `? Melyek voltak a közös ügyek 1867 után? | külügy, hadügy és ezek pénzügye | oktatás, vallás, posta | mezőgazdaság és ipar | igazságügy és belügy | !
? Ki volt az 1867-es kormány miniszterelnöke? | Andrássy Gyula | Deák Ferenc | Tisza Kálmán | Wekerle Sándor | !
? Mikor született a nemzetiségi törvény? | 1868 | 1848 | 1896 | 1910 | !
? Mikor egyesült Pest, Buda és Óbuda? | 1873 | 1867 | 1896 | 1849 | !
? Ki volt 1875 és 1890 között miniszterelnök? | Tisza Kálmán | Tisza István | Andrássy Gyula | Bánffy Dezső | !
? Melyik ágazat volt a magyar ipar húzóágazata? | élelmiszeripar (malomipar) | autógyártás | hajóépítés | selyemipar | !
? Mi indult el 1896-ban Budapesten? | a kontinens első földalatti vasútja | az első magyar repülőtér | a Lánchíd forgalma | az első villamoserőmű | !`);
add('tor', 11, 'Az első világháború és Trianon', `? Kik alkották az antantot 1914-ben? | Anglia, Franciaország, Oroszország | Németország, Monarchia, Olaszország | USA, Japán, Kína | Törökország, Bulgária, Németország | !
? Mi jellemezte a nyugati frontot? | állóháború | gyors mozgóháború | tengeri csaták | légideszant | !
? Mikor léptek be az USA csapatai a háborúba? | 1917 | 1914 | 1918 | 1941 | !
? Ki lett miniszterelnök az őszirózsás forradalomban? | Károlyi Mihály | Kun Béla | Horthy Miklós | Bethlen István | !1918 októbere.
? Meddig tartott a Tanácsköztársaság? | 133 napig | 1 évig | 30 napig | 3 évig | !1919. március 21. – augusztus 1.
? Területének kb. mekkora részét vesztette el Magyarország Trianonban (Horvátország nélkül)? | kétharmadát | egyharmadát | felét | egytizedét | !
? Ki képviselte a magyar álláspontot Párizsban 1920-ban? | Apponyi Albert | Teleki Pál | Bethlen István | Károlyi Mihály | !`);
add('tor', 11, 'Diktatúrák és a második világháború', `? Mi volt a Gulag? | szovjet kényszermunkatábor-rendszer | német rakéta | olasz párt | spanyol légió | !
? Mi volt a Molotov–Ribbentrop-paktum? | német–szovjet megnemtámadási szerződés | angol–francia szövetség | japán fegyverletétel | olasz–német kulturális egyezmény | !1939. augusztus 23.
? Mit adott vissza az első bécsi döntés (1938)? | a Felvidék déli sávját | Észak-Erdélyt | a Délvidéket | Fiumét | !A második (1940) Észak-Erdélyt.
? Mikor volt a doni katasztrófa? | 1943 januárjában | 1941 júniusában | 1944 márciusában | 1945 áprilisában | !A 2. magyar hadsereget érte.
? Mikor próbált Horthy kiugrani a háborúból? | 1944. október 15. | 1944. március 19. | 1943. február 2. | 1941. április 3. | !Utána Szálasi vette át a hatalmat.
? Kik mentettek zsidó embereket Budapesten? | Raoul Wallenberg és Carl Lutz | Szálasi és Baky | Eichmann és Veesenmayer | Molotov és Berija | !
? Mely városokra dobtak atombombát? | Hirosima és Nagaszaki | Tokió és Oszaka | Hirosima és Kiotó | Berlin és Drezda | !1945. augusztus 6. és 9.`);
add('tor', 12, 'Rákosi-korszak és Kádár-korszak', `? Mit jelentett a szalámitaktika? | az ellenfelek fokozatos kiiktatását | az élelmiszerjegyek rendszerét | a termelőszövetkezetek neve | külkereskedelmi módszert | !
? Mi volt az ÁVH? | politikai rendőrség | ifjúsági szervezet | állami áruház | szakszervezet | !
? Kiket neveztek kuláknak? | a módosnak minősített gazdákat | a gyári munkásokat | a párttitkárokat | a tanárokat | !
? Mikor lett Magyarország népköztársaság? | 1949 | 1945 | 1956 | 1968 | !Szovjet mintájú alkotmánnyal.
? Mikor indult az új gazdasági mechanizmus? | 1968 | 1956 | 1973 | 1989 | !
? Kihez kötik a „három T” kultúrpolitikát? | Aczél György | Révai József | Nyers Rezső | Grósz Károly | !Támogatott, tűrt, tiltott.
? Mi volt a „gulyáskommunizmus”? | viszonylagos jólétre építő Kádár-rendszer | élelmiszerhiány neve | Rákosi beszéde | termelőszövetkezeti mozgalom | !`);
add('tor', 12, 'A kétpólusú világ', `? Mi volt a Truman-elv célja? | a kommunizmus feltartóztatása | a gyarmatok bővítése | az ENSZ feloszlatása | Németország felosztása | !1947
? Mi volt a Marshall-terv? | amerikai segély Európa újjáépítésére | katonai támadási terv | szovjet ötéves terv | atomfegyver-program | !
? Melyik évben volt a kubai rakétaválság? | 1962 | 1956 | 1950 | 1979 | !
? Kinek a nevéhez fűződik a peresztrojka? | Gorbacsov | Hruscsov | Brezsnyev | Jelcin | !Átalakítást jelent.
? Mikor kezdődött a koreai háború? | 1950 | 1945 | 1964 | 1975 | !
? Mikor egyesült Németország? | 1990. október 3. | 1989. november 9. | 1991. december 26. | 1949. október 7. | !
? Ki volt az indiai függetlenségi mozgalom vezéralakja? | Mahátma Gandhi | Indira Gandhi | Ho Si Minh | Nelson Mandela | !1947-ben lett független.`);
add('tor', 12, 'Állam, jog, Európai Unió', `? Mi a neve Magyarország 2012-ben hatályba lépett alkotmányának? | Alaptörvény | Aranybulla | Pragmatica Sanctio | Házszabály | !2012. január 1-jén váltotta fel az 1949-es alkotmányt.
? Ki választja a köztársasági elnököt az Alaptörvény szerint? | az Országgyűlés | a választópolgárok közvetlenül | a miniszterelnök | az Alkotmánybíróság | !
? Hány fős Országgyűlést választottak 2014-ben? | 199 | 386 | 100 | 250 | !
? Melyik szerződés hozta létre az Európai Uniót? | maastrichti | római | lisszaboni | schengeni | !1992-ben írták alá.
? Melyik szerződés alapította az Európai Gazdasági Közösséget? | római (1957) | maastrichti (1992) | nizzai (2001) | párizsi (1951) | !
? Hol van az Európai Parlament hivatalos székhelye? | Strasbourg | Brüsszel | Luxembourg | Frankfurt | !Brüsszelben is ülésezik.
? Mi a schengeni övezet lényege? | nincs rendszeres belső határellenőrzés | közös pénznem | közös hadsereg | közös nyelv | !
? Mit jelent a jogegyenlőség? | a törvény mindenkire egyformán vonatkozik | mindenki egyformán keres | nincs büntetés | csak adófizetők szavaznak | !`);

/* ---------- BIOLÓGIA 9–12 ---------- */
add('bio', 9, 'Baktériumok, növények, gombák', `? Mi hiányzik a baktériumsejtből? | sejtmaghártyával határolt sejtmag | sejthártya | DNS | riboszóma | !Prokarióta.
? Mire hat az antibiotikum? | baktériumokra | vírusokra | minden kórokozóra | gombamérgekre | !Vírusfertőzésre hatástalan.
? Mi a zuzmó? | gomba és alga (vagy kékbaktérium) együttélése | mohafaj | növényi betegség | rovarpete | !
? Melyik szövet szállítja a vizet a gyökértől felfelé? | farész | háncsrész | bőrszövet | osztódószövet | !
? Hol párologtat főleg a növény? | gázcserenyílásokon | gyökérszőrökön | szirmokon | fakérgen | !
? Mi jellemző a zárvatermőkre? | magjuk termésben fejlődik | nincs viráguk | spórával szaporodnak | nincs gyökerük | !
? Melyik mohákra igaz? | spórával szaporodnak | magjuk van | toboztermők | virágot hoznak | !`);
add('bio', 9, 'Az állatok szervezete', `? Melyik állatnak van nyílt keringési rendszere? | cserebogár | földigiliszta | béka | macska | !Az ízeltlábúakra jellemző.
? Hogyan lélegeznek a rovarok? | légcsőrendszerrel | tüdővel | kopoltyúval | bőrön át kizárólag | !
? Melyik állat állandó testhőmérsékletű? | veréb | gyík | varangy | ponty | !
? Hány üregű a kétéltűek szíve? | 3 | 2 | 4 | 1 | !Két pitvar, egy kamra.
? Mi a kitin szerepe? | az ízeltlábúak külső váza | gerincoszlop | emésztőenzim | légzési pigment | !
? Mi a bevésődés? | korai, érzékeny időszakban rögzülő tanulás | feltétlen reflex | véletlen próbálkozás | hallás utáni utánzás felnőttkorban | !Konrad Lorenz libái.
? Melyik öröklött magatartás? | feltétlen reflex | belátásos tanulás | feltételes reflex | megszokás | !`);
add('bio', 10, 'Ökoszisztémák és környezet', `? Kb. mennyi energia jut egyik táplálkozási szintről a következőre? | 10% | 90% | 50% | 100% | !
? Mi a szukcesszió? | életközösségek időbeli egymásutánja | két faj versengése | egyedszám-ingadozás | évszakos vándorlás | !
? Mi az ökológiai niche? | a faj szerepe és igényei a közösségben | fészekrakó hely | táplálék neve | vándorlási útvonal | !
? Mi védi a Földet az UV-sugárzástól? | ózonréteg | troposzféra pora | Hold | mágneses ásványok | !
? Mi az eutrofizáció? | a víz tápanyagdúsulása, algásodása | a talaj kiszáradása | erdőtűz | sólepárlás | !
? Mi a biodiverzitás? | az élővilág sokfélesége | egy faj egyedszáma | talajtípus | éghajlati öv | !
? Melyik folyamat von ki CO₂-t a légkörből? | fotoszintézis | légzés | égés | lebontás | !`);
add('bio', 10, 'Szabályozás és immunrendszer', `? Mely sejtek termelik az ellenanyagot? | plazmasejtek (B-limfociták) | vörösvérsejtek | vérlemezkék | izomsejtek | !
? Mi történik védőoltáskor? | memóriasejtek alakulnak ki | nő a vércukor | antibiotikumot kapunk | csökken a fehérvérsejtek száma véglegesen | !Aktív immunizálás.
? Melyik mirigy termel tiroxint? | pajzsmirigy | mellékvese | hasnyálmirigy | csecsemőmirigy | !
? Mely hormon emeli a vércukorszintet? | glükagon | inzulin | melatonin | kalcitonin | !
? Mi a reflexív első eleme? | receptor | effektor | mozgatóneuron | gerincvelő | !
? Melyik vércsoport az általános véradó (vörösvérsejtre)? | 0 Rh-negatív | AB Rh-pozitív | A Rh-pozitív | B Rh-negatív | !
? A vese működési egysége: | nefron | neuron | léghólyagocska | bélboholy | !`);
add('bio', 11, 'Sejtbiológia és biokémia', `? Hol zajlik a citromsavciklus? | mitokondriumban | sejtmagban | Golgi-készülékben | sejtfalban | !
? Mi a fehérjék építőköve? | aminosav | zsírsav | nukleotid | glükóz | !
? Melyik bázis van csak RNS-ben? | uracil | timin | guanin | citozin | !
? Mivel párosodik az adenin a DNS-ben? | timinnel | guaninnal | citozinnal | uracillal | !
? Hol zajlik a fehérjeszintézis? | riboszómán | lizoszómán | sejthártyán | vakuólumban | !
? Mi a sejt közvetlen energiaforrása? | ATP | DNS | koleszterin | cellulóz | !
? Hol játszódik le a fotoszintézis fényszakasza? | a gránum membránjaiban | a sztrómában | a mitokondriumban | a sejtmagban | !
? Mi az ozmózis? | az oldószer áramlása féligáteresztő hártyán át | sók kristályosodása | fehérjék kicsapódása | gázok égése | !`);
add('bio', 11, 'Sejtosztódás és DNS', `? Hány kromoszóma van az emberi testi sejtben? | 46 | 23 | 48 | 92 | !
? Hány utódsejt keletkezik meiózissal? | 4 | 2 | 1 | 8 | !Haploid sejtek.
? Mi a mitózis eredménye? | két azonos genetikai állományú sejt | négy haploid sejt | egy összeolvadt sejt | két haploid sejt | !
? Mi a transzkripció? | RNS készítése DNS alapján | fehérje készítése RNS alapján | DNS megkettőződése | DNS javítása | !
? Hány nukleotid kódol egy aminosavat? | 3 | 2 | 4 | 1 | !Kodon.
? Mi a mutáció? | a DNS öröklődő megváltozása | sejtek kopása | fehérje emésztése | hormonhatás | !
> A mitózis szakaszai! | profázis | metafázis | anafázis | telofázis`);
add('bio', 12, 'Genetika', () => pick([() => mc('Aa × Aa keresztezés: mekkora a homozigóta recesszív utódok aránya?', '25%', ['50%', '75%', '0%'], 'AA : Aa : aa = 1 : 2 : 1'), () => mc('Aa × aa keresztezés: mekkora a heterozigóta utódok aránya?', '50%', ['25%', '75%', '100%'], 'Aa : aa = 1 : 1'), () => mc('AA × aa keresztezés: milyen az első nemzedék?', 'mind Aa', ['mind AA', 'mind aa', 'fele AA, fele aa'], 'Mendel uniformitási törvénye.'), () => mc('Egy A és egy B vércsoportú (heterozigóta) szülő gyermeke milyen vércsoportú lehet?', 'A, B, AB vagy 0', ['csak AB', 'csak A vagy B', 'csak 0'], 'IᴬI⁰ × IᴮI⁰ mind a négyet adhatja.'), () => mc('Mi dönti el a születendő gyermek nemét?', 'a hímivarsejt X vagy Y kromoszómája', ['a petesejt Y kromoszómája', 'a vércsoport', 'a terhesség hossza'], 'A petesejt mindig X-et hordoz.'), () => mc('Miért gyakoribb a vörös-zöld színtévesztés férfiaknál?', 'X-hez kötött recesszív', ['Y-hoz kötött domináns', 'testi domináns', 'nem öröklődik'], 'Egyetlen X kromoszómájuk van.'), () => mc('Dihibrid AaBb × AaBb keresztezés fenotípusaránya?', '9 : 3 : 3 : 1', ['3 : 1', '1 : 2 : 1', '1 : 1 : 1 : 1'], 'Domináns-recesszív öröklésnél, független géneknél.'), () => { const q = pick([10, 20, 30, 40]); return num(`Hardy–Weinberg-populációban a recesszív allél gyakorisága ${hu(q / 100)}. Hány % a homozigóta recesszív?`, q * q / 100, `q² = ${hu(q * q / 10000)} = ${hu(q * q / 100)}%`); }])());
add('bio', 12, 'Evolúció', `? Ki írta A fajok eredetét? | Charles Darwin | Lamarck | Mendel | Linné | !1859
? Mi a természetes szelekció? | az alkalmasabbak nagyobb eséllyel szaporodnak | minden egyed egyformán szaporodik | egyedek szándékos változása | ember általi tenyésztés | !
? Mi a homológ szerv? | azonos eredetű, eltérő működésű | eltérő eredetű, azonos működésű | csökevényes szövet | azonos méretű | !Ember karja, denevér szárnya.
? Melyik analóg pár? | madárszárny és lepkeszárny | emberi kar és bálnauszony | ló lába és kutya lába | emberi kar és denevérszárny | !
? Mi a genetikai sodródás? | véletlen allélgyakoriság-változás kis populációban | irányított szelekció | mutáció sugárzástól | keresztezés | !
? Hol alakult ki a Homo sapiens? | Afrikában | Európában | Amerikában | Ausztráliában | !
> Tedd időrendbe a megjelenést! | baktériumok | többsejtű állatok | dinoszauruszok | ember`);

/* ---------- FIZIKA 9–12 ---------- */
add('fiz', 9, 'Gyorsuló mozgás, szabadesés', () => { const a = r(2, 5), t = r(2, 8); return pick([() => num(`Álló helyzetből induló test gyorsulása ${a} m/s². Mekkora a sebessége ${t} s múlva (m/s)?`, a * t, `v = a · t = ${a * t} m/s`), () => num(`Álló helyzetből ${a} m/s² gyorsulással hány métert tesz meg a test ${t} s alatt?`, a * t * t / 2, `s = a · t² : 2 = ${hu(a * t * t / 2)} m`), () => num(`Hány métert esik egy test ${t} s alatt szabadon? (g = 10 m/s²)`, 5 * t * t, `s = g · t² : 2 = ${5 * t * t} m`), () => num(`Egy autó ${t} s alatt gyorsul 0-ról ${a * t} m/s-ra. Hány m/s² a gyorsulása?`, a, `a = Δv : Δt = ${a} m/s²`)])(); });
add('fiz', 9, 'Newton-törvények, lendület, munka', () => { const m = r(2, 12), a = r(2, 6), h = r(2, 9); return pick([() => num(`Mekkora erő gyorsít egy ${m} kg-os testet ${a} m/s²-tel (N)?`, m * a, `F = m · a = ${m * a} N`), () => num(`Mekkora egy ${m} kg-os, ${a} m/s sebességű test lendülete (kg·m/s)?`, m * a, `I = m · v = ${m * a}`), () => num(`Hány J munkát végzünk, ha ${m} kg-ot ${h} m magasra emelünk? (g = 10 m/s²)`, m * h * 10, `W = m · g · h = ${m * h * 10} J`), () => num(`Hány J a mozgási energiája egy ${m} kg-os, ${a} m/s sebességű testnek?`, m * a * a / 2, `E = m · v² : 2 = ${m * a * a / 2} J`)])(); });
add('fiz', 10, 'Hőtan és gázok', () => { const p = r(1, 5) * 100, V = r(2, 9), m = r(1, 5), d = r(1, 8) * 5; return pick([() => num(`Hány kJ hő melegít fel ${m} kg vizet ${d} °C-kal? (c = 4,2 kJ/(kg·°C))`, 4.2 * m * d, `Q = c · m · ΔT = ${hu(4.2 * m * d)} kJ`), () => num(`Állandó hőmérsékleten a gáz ${2 * p} kPa nyomáson ${V} liter. Hány liter ${p} kPa-on?`, 2 * V, 'p · V állandó: fele nyomáson kétszeres a térfogat.'), () => num(`Hány kelvin ${d} °C? (0 °C = 273 K)`, 273 + d, `${d} + 273 = ${273 + d} K`), () => num(`A gáz ${m * 100 + 200} J hőt vesz fel, és ${m * 50} J munkát végez. Hány J-lal nő a belső energiája?`, m * 50 + 200, 'Első főtétel: ΔE = Q − W, ahol W a gáz munkája.')])(); });
add('fiz', 10, 'Elektrosztatika és áramkörök', () => { const a = pick([[6, 3, 2], [12, 4, 3], [20, 5, 4], [30, 20, 12], [10, 15, 6]]), R = r(2, 9) * 10, I = r(1, 4), t = r(2, 6); return pick([() => num(`${a[0]} Ω és ${a[1]} Ω párhuzamosan. Hány Ω az eredő?`, a[2], `R = R₁R₂ : (R₁ + R₂) = ${a[2]} Ω`), () => num(`${R} Ω és ${R + 20} Ω sorosan. Hány Ω az eredő?`, 2 * R + 20, `${R} + ${R + 20} = ${2 * R + 20} Ω`), () => num(`Hány kWh-t fogyaszt egy ${I * 500} W-os készülék ${t} óra alatt?`, I * t / 2, `${hu(I / 2)} kW · ${t} h = ${hu(I * t / 2)} kWh`), () => num(`${I} A áram ${t} s alatt hány coulomb töltést szállít?`, I * t, `Q = I · t = ${I * t} C`), () => mc('Két töltés távolságát kétszeresre növeljük. Hogyan változik a köztük ható erő?', 'negyedére csökken', ['felére csökken', 'kétszeresére nő', 'nem változik'], 'Coulomb-törvény: fordítottan arányos a távolság négyzetével.')])(); });
add('fiz', 11, 'Rezgések, hullámok, optika', () => { const f = r(2, 20) * 10, l = r(2, 8), T0 = pick([.1, .2, .5, .25]); return pick([() => num(`Egy hullám frekvenciája ${f} Hz, hullámhossza ${l} m. Hány m/s a sebessége?`, f * l, `c = λ · f = ${hu(f * l)} m/s`), () => num(`A rezgésidő ${hu(T0)} s. Hány Hz a frekvencia?`, 1 / T0, `f = 1 : T = ${1 / T0} Hz`), () => num(`Egy lencse fókusztávolsága ${hu(T0)} m. Hány dioptriás?`, 1 / T0, `D = 1 : f = ${1 / T0}`), () => mc('Melyik transzverzális hullám?', 'fény', ['hang levegőben', 'hang vízben', 'ultrahang levegőben'], 'A hang gázban, folyadékban longitudinális.'), () => mc('Hogyan törik a fény levegőből üvegbe lépve?', 'a beesési merőlegeshez közelebb', ['a merőlegestől távolabb', 'mindig egyenesen halad', 'teljesen visszaverődik'], 'Optikailag sűrűbb közegben lassabb.'), () => mc('Mitől függ a matematikai inga lengésideje?', 'a fonál hosszától és g-től', ['a tömegtől', 'a test színétől', 'a tömegtől és g-től'], 'Kis kitérésnél T = 2π√(l : g).')])(); });
add('fiz', 11, 'Elektromágneses indukció', `? Mi indukál feszültséget egy tekercsben? | a változó mágneses fluxus | az állandó mágneses mező nyugvó mágnessel | a hőmérséklet | a légnyomás | !Faraday törvénye.
? Mit mond ki Lenz törvénye? | az indukált áram akadályozza az őt létrehozó változást | az áram mindig nő | a feszültség állandó | a mágnes elveszti erejét | !
? Mire szolgál a transzformátor? | váltakozó feszültség átalakítására | egyenáram tárolására | fény előállítására | hő mérésére | !
? N₁ = 1000, N₂ = 100, U₁ = 230 V. Mennyi U₂ (ideális transzformátor)? | 23 V | 2300 V | 230 V | 2,3 V | !A feszültségek a menetszámokkal arányosak.
? Mekkora a hálózati áram frekvenciája Európában? | 50 Hz | 60 Hz | 100 Hz | 230 Hz | !
? Miért nagy feszültségen szállítják az áramot? | kisebb a hőveszteség | gyorsabban halad | olcsóbb a mérés | nem kell vezeték | !Kisebb áramerősség elég.
? Kik alkották meg a zárt vasmagú transzformátort? | Déri, Bláthy, Zipernowsky | Jedlik, Eötvös, Neumann | Edison, Tesla, Volta | Puskás, Bánki, Csonka | !1885`);
add('fiz', 12, 'Modern fizika és atommag', () => { const n = r(1, 5), m = r(1, 6) * 64, T = pick([2, 5, 8, 10]); return pick([() => num(`Egy anyag felezési ideje ${T} nap. ${m} g-ból hány gramm marad ${n * T} nap múlva?`, m / 2 ** n, `${n} felezés: ${m} : ${2 ** n} = ${m / 2 ** n} g`), () => mc('Mi az alfa-sugárzás?', 'héliumatommagok árama', ['elektronok árama', 'nagy energiájú fotonok', 'neutronok árama'], '2 proton + 2 neutron.'), () => mc('Mi a gamma-sugárzás?', 'nagy energiájú elektromágneses sugárzás', ['elektronok árama', 'héliumatommagok árama', 'protonok árama'], ''), () => mc('Mit bizonyít a fényelektromos jelenség?', 'a fény részecsketermészetét', ['a fény hullámtermészetét', 'az anyag folytonosságát', 'az éter létét'], 'Einstein magyarázta meg a fotonokkal.'), () => mc('Mi zajlik a Nap belsejében?', 'magfúzió', ['maghasadás', 'kémiai égés', 'radioaktív alfa-bomlás'], 'Hidrogénből hélium lesz.'), () => mc('Ki fedezte fel az atommagot szórási kísérletével?', 'Rutherford', ['Thomson', 'Bohr', 'Curie'], 'Aranyfólia-kísérlet.'), () => mc('Mit fejez ki az E = mc² összefüggés?', 'a tömeg és az energia egyenértékűségét', ['a fény törését', 'a gravitáció erejét', 'az áram munkáját'], 'Einstein, 1905.')])(); });
add('fiz', 12, 'Csillagászat és gravitáció', `? Milyen alakú pályán keringenek a bolygók? | ellipszis | kör | parabola | spirál | !Kepler I. törvénye; a Nap az egyik fókuszban van.
? Mikor mozog a bolygó a leggyorsabban? | napközelben | naptávolban | mindig egyformán | ősszel | !Kepler II. törvénye.
? Mi a fényév? | távolság | idő | sebesség | fényerősség | !Kb. 9,46 billió km.
? Melyik galaxisban élünk? | Tejútrendszer | Androméda | Magellán-felhő | Örvény-köd | !
? Mire utal a galaxisok vöröseltolódása? | az Univerzum tágulására | a csillagok kihűlésére | a Föld forgására | a por színére | !Hubble megfigyelése.
? Kb. hány éves az Univerzum? | 13,8 milliárd | 4,6 milliárd | 65 millió | 100 milliárd | !A Naprendszer 4,6 milliárd éves.
? Hányszorosa a földi nehézségi gyorsulás a holdinak? | kb. 6 | kb. 2 | kb. 10 | kb. 1 | !`);

/* ---------- KÉMIA 9–12 ---------- */
add('kem', 9, 'Anyagmennyiség', () => { const [n, M] = pick([['víz', 18], ['szén-dioxid', 44], ['oxigéngáz (O₂)', 32], ['metán', 16], ['nátrium-hidroxid', 40]]), k = r(2, 6); return pick([() => num(`Hány gramm ${k} mol ${n}? (M = ${M} g/mol)`, k * M, `m = n · M = ${k * M} g`), () => num(`Hány mol ${k * M} g ${n}? (M = ${M} g/mol)`, k, `n = m : M = ${k} mol`), () => num(`Hány dm³ ${k} mol gáz 25 °C-on, standard nyomáson? (Vm = 24,5 dm³/mol)`, 24.5 * k, `V = n · Vm = ${hu(24.5 * k)} dm³`)])(); });
add('kem', 9, 'Kémiai kötések', `= Milyen kötés vagy rács jellemző: {}? | Melyik anyagra jellemző: {}? | nátrium-klorid:ionrács;gyémánt:atomrács;réz:fémrács;szárazjég (CO₂):molekularács
? Milyen a vízmolekula alakja? | V-alakú | lineáris | tetraéderes | síkháromszög | !Poláris molekula.
? Milyen kötés van a N₂ molekulában? | háromszoros kovalens | egyszeres kovalens | ionos | fémes | !
? Melyik a legerősebb másodrendű kötés? | hidrogénkötés | diszperziós | dipólus-dipólus | ionos | !Az ionos elsőrendű kötés.
? Melyik molekula apoláris? | CO₂ | H₂O | NH₃ | HCl | !A poláris kötések hatása kioltja egymást.
? Melyik elem elektronegativitása a legnagyobb? | fluor | oxigén | nátrium | hidrogén | !4,0
? Miért jó áramvezetők a fémek? | elmozdulni képes közös elektronok miatt | ionjaik vándorolnak | nincs elektronjuk | molekulákból állnak | !`);
add('kem', 10, 'Szénhidrogének', '= Mi a képlete: {}? | Melyik szénhidrogén képlete: {}? | metán:CH₄;etán:C₂H₆;propán:C₃H₈;bután:C₄H₁₀;etén:C₂H₄;propén:C₃H₆;etin (acetilén):C₂H₂;benzol:C₆H₆;pentán:C₅H₁₂;oktán:C₈H₁₈');
add('kem', 10, 'Oxigéntartalmú szerves anyagok', `? Mi az alkoholok funkciós csoportja? | hidroxilcsoport (−OH) | karboxilcsoport (−COOH) | aldehidcsoport (−CHO) | aminocsoport (−NH₂) | !
? Mi a karbonsavak funkciós csoportja? | karboxilcsoport (−COOH) | hidroxilcsoport (−OH) | észtercsoport | aminocsoport (−NH₂) | !
? Mi keletkezik alkohol és karbonsav reakciójában? | észter és víz | éter és oxigén | só és hidrogén | alkán | !
? Melyik alkohol erősen mérgező, vakságot okozhat? | metanol | glicerin | etanol | glükóz | !
? Mi mutatja ki az aldehideket? | ezüsttükörpróba | jódpróba | lakmusz | lángfestés | !
? Mi mutatja ki a keményítőt? | jód (kék szín) | brómos víz | réz-szulfát egyedül | fenolftalein | !
? Melyik diszacharid? | répacukor (szacharóz) | glükóz | keményítő | cellulóz | !
? Mi a szappan? | zsírsavak nátrium- vagy káliumsója | tiszta alkohol | fehérje | ásványi olaj | !`);
add('kem', 11, 'Oldatok, pH, egyensúly', () => { const n = r(1, 6), c = r(1, 5) / 10, V = r(1, 5); return pick([() => num(`Mennyi a pH-ja a 10^−${n} mol/dm³ koncentrációjú sósavnak?`, n, `Erős sav: [H⁺] = 10^−${n}, pH = ${n}.`), () => num(`Hány mol oldott anyag van ${V} dm³ ${hu(c)} mol/dm³-es oldatban?`, c * V, `n = c · V = ${hu(c * V)} mol`), () => num(`pH = ${n}. Mennyi a pOH 25 °C-on?`, 14 - n, `14 − ${n} = ${14 - n}`), () => mc('Exoterm egyensúlyi reakcióban növeljük a hőmérsékletet. Merre tolódik az egyensúly?', 'a kiindulási anyagok felé', ['a termékek felé', 'nem változik', 'a reakció leáll'], 'Le Chatelier-elv: a hőelnyelő irány erősödik.'), () => mc('Mit tesz a katalizátor?', 'csökkenti az aktiválási energiát', ['eltolja az egyensúlyt', 'növeli a reakcióhőt', 'elfogy a reakcióban'], 'Az egyensúly helyzetét nem változtatja.')])(); });
add('kem', 11, 'Redoxi és elektrokémia', `? Mi az oxidáció? | elektronleadás | elektronfelvétel | protonfelvétel | neutronleadás | !
? Mi az oxigén oxidációs száma a vízben? | −2 | +2 | 0 | −1 | !
? Mi a mangán oxidációs száma a KMnO₄-ben? | +7 | +4 | +2 | +6 | !
? Melyik elektródon történik az oxidáció? | anódon | katódon | mindkettőn | egyiken sem | !Galvánelemben és elektrolíziskor is.
? Mi a Daniell-elem két féme? | cink és réz | vas és arany | nátrium és klór | ólom és ezüst | !
? Mi válik ki a katódon réz-klorid-oldat elektrolízisekor? | réz | klór | oxigén | hidrogén-klorid | !Az anódon klórgáz.
? Melyik fém NEM fejleszt hidrogént sósavval? | réz | cink | magnézium | vas | !Standardpotenciálja pozitív.`);
add('kem', 12, 'Nemfémes elemek és vegyületeik', `? Mi az ammónia ipari előállításának neve? | Haber–Bosch-eljárás | elektrolízis | kohászat | krakkolás | !N₂ + 3 H₂ ⇌ 2 NH₃
? Melyik gáz okoz savas esőt? | kén-dioxid | nitrogén | hélium | oxigén | !
? Mi az ózon képlete? | O₃ | O₂ | H₂O₂ | O | !
? Melyik szén-módosulat vezeti az áramot? | grafit | gyémánt | egyik sem | mindkettő | !Delokalizált elektronjai vannak.
? Melyik halogén folyékony szobahőmérsékleten? | bróm | klór | jód | fluor | !
? Mi a választóvíz? | tömény salétromsav | tömény sósav | királyvíz | desztillált víz | !Az ezüstöt oldja, az aranyat nem.
? Mi teszi zavarossá a meszes vizet? | szén-dioxid | oxigén | hidrogén | nitrogén | !CaCO₃ csapadék válik ki.`);
add('kem', 12, 'Fémek és vegyületeik', `? Melyik ércből állítanak elő alumíniumot? | bauxit | magnetit | pirit | kalkopirit | !
? Melyik két fém ötvözete a sárgaréz? | réz és cink | réz és ón | vas és szén | arany és ezüst | !A bronz: réz és ón.
? Milyen a nátrium lángfestése? | sárga | fakó ibolya | zöld | téglavörös | !A káliumé fakó ibolya.
? Mi okozza a víz keménységét? | kalcium- és magnéziumionok | nátriumionok | kloridionok egyedül | oldott oxigén | !
? Mi a gipsz fő összetevője? | kalcium-szulfát | kalcium-karbonát | nátrium-klorid | magnézium-oxid | !
? Miért nem korrodál könnyen az alumínium? | összefüggő oxidréteg védi | nemesfém | nem reagál oxigénnel | festik | !
? Mi a nyersvas és az acél közti fő különbség? | a széntartalom | a szín | a mágnesesség | az olvadás módja | !Az acélban kevesebb a szén.`);

/* ---------- FÖLDRAJZ 9–10 ---------- */
add('fol', 9, 'Kőzetburok és légkör', `? Mi történik távolodó óceáni lemezeknél? | új óceáni kéreg képződik | hegység gyűrődik | alábukik a lemez | semmi | !Közép-óceáni hátság.
? Hogyan keletkezett a Himalája? | két szárazföldi lemez ütközésével | egyetlen vulkánból | jégkorszaki lerakódással | meteor becsapódásával | !
? Mely légköri rétegben zajlik az időjárás? | troposzféra | sztratoszféra | mezoszféra | termoszféra | !
? Mennyivel hűl átlagosan a száraz levegő 100 m emelkedéskor? | 1 °C | 0,1 °C | 5 °C | 10 °C | !
? Merre fúj a szél? | magas nyomás felől az alacsony felé | alacsony nyomás felől a magas felé | mindig keletre | mindig a tenger felé | !A Coriolis-erő eltéríti.
? Mi jellemzi a ciklont? | középpontjában alacsony a légnyomás | középpontjában magas a légnyomás | mindig felhőtlen | nincs benne szél | !
? Mely szél fúj nyáron a tenger felől Dél-Ázsiában? | nyári monszun | passzát | főn | bóra | !`);
add('fol', 9, 'Térkép, idő, méretarány', () => { const k = r(2, 9), h = r(1, 9); return pick([() => num(`1 : 100 000 méretarányú térképen ${k} cm hány km a valóságban?`, k, '1 cm = 100 000 cm = 1 km'), () => num(`1 : 50 000 méretarányú térképen ${2 * k} cm hány km?`, k, '1 cm = 0,5 km'), () => num(`Hány óra helyi idő szerint, ha ${15 * h} fokkal keletebbre vagyunk egy olyan helytől, ahol 10 óra van?`, 10 + h, `15 fok = 1 óra, ${15 * h} fok = ${h} óra, keletre több az idő.`), () => num(`Hány percnek felel meg ${h} fok hosszúsági különbség?`, 4 * h, `1 fok = 4 perc, így ${4 * h} perc.`), () => num(`Hány °C van ${k * 1000 / 2} m magasan, ha a tengerszinten 20 °C, és 100 méterenként 0,6 °C-ot hűl?`, 20 - 3 * k, `${hu(k * 5)} · 0,6 = ${3 * k} °C csökkenés`)])(); });
add('fol', 10, 'Népesség és világgazdaság', `? Mit mutat a GDP? | egy ország területén egy év alatt előállított végtermékek és szolgáltatások értékét | a lakosság számát | az államadósságot | az export mennyiségét tonnában | !
? Mi a természetes szaporodás? | születések és halálozások különbsége | be- és kivándorlás különbsége | születések száma | városi lakosok aránya | !
? Mi az agglomeráció? | nagyváros és vele összenőtt települései | elnéptelenedő falu | mezőgazdasági körzet | országhatár | !
? Mi a transznacionális vállalat? | több országban termelő, irányított nagyvállalat | állami hivatal | családi vállalkozás | civil szervezet | !
? Mi az infláció? | az árszínvonal tartós emelkedése | az árak csökkenése | a munkanélküliség | a kamat neve | !
? Milyen a korfa alakja elöregedő társadalomban? | urna alakú | széles alapú piramis | fordított, csúcsán álló háromszög mindig | téglalap mindig | !
? Melyik a tercier szektor? | szolgáltatások | mezőgazdaság | ipar | bányászat | !`);
add('fol', 10, 'Globális kihívások és Európa', `? Mi a fő oka a globális felmelegedésnek napjainkban? | emberi üvegházgáz-kibocsátás | a Föld forgása | a Hold távolodása | a vulkánok száma | !
? Mi a fenntartható fejlődés? | a jövő szükségleteit is tiszteletben tartó fejlődés | leggyorsabb gazdasági növekedés | az ipar teljes leállítása | csak környezetvédelem | !
? Melyik két országot köti össze a Csatorna-alagút? | Anglia és Franciaország | Dánia és Svédország | Spanyolország és Marokkó | Olaszország és Görögország | !
? Melyik ország híres fjordjairól? | Norvégia | Portugália | Hollandia | Lengyelország | !
? Melyik ország területének nagy része van tengerszint alatt vagy közelében? | Hollandia | Svájc | Ausztria | Szlovákia | !
? Mi az elsivatagosodás egyik fő oka? | túllegeltetés, helytelen földhasználat | túl sok eső | jégkorszak | erdősítés | !
? Mi volt a párizsi klímaegyezmény éve? | 2015 | 1997 | 1992 | 2005 | !Az 1997-es a kiotói jegyzőkönyv.`);

/* ---------- DIGITÁLIS KULTÚRA 9–12 ---------- */
add('dig', 9, 'Számrendszerek és mértékegységek', () => { const n = r(5, 63); return pick([() => num(`Írd át tízes számrendszerbe: ${n.toString(2)}₂`, n, `${n.toString(2)}₂ = ${n}`), () => mc(`Mi a(z) ${n} kettes számrendszerben?`, n.toString(2), [(n + 1).toString(2), (n - 1).toString(2), (n + 2).toString(2)], `${n} = ${n.toString(2)}₂`), () => mc(`Mi a(z) ${n + 100} tizenhatos számrendszerben?`, (n + 100).toString(16).toUpperCase(), [(n + 101).toString(16).toUpperCase(), (n + 116).toString(16).toUpperCase(), (n + 99).toString(16).toUpperCase()], '16-tal osztunk, a maradékok adják a számjegyeket.'), () => { const b = r(2, 9); return num(`Hány bit ${b} bájt?`, 8 * b, '1 bájt = 8 bit'); }, () => { const b = r(3, 8); return num(`Hány különböző érték írható le ${b} biten?`, 2 ** b, `2^${b} = ${2 ** b}`); }])(); });
add('dig', 9, 'Hálózat és biztonság', `? Mire való a DNS? | a tartományneveket IP-címre fordítja | vírust keres | képeket tömörít | jelszót tárol | !
? Mi az adathalászat? | megtévesztéssel adatok kicsalása | hálózati kábel fajtája | biztonsági mentés | adatbázis-lekérdezés | !
? Mit jelez a HTTPS? | titkosított kapcsolatot | gyorsabb netet | hogy az oldal biztosan megbízható | ingyenes tartalmat | !A csaló oldal is lehet HTTPS-es.
? Melyik a legerősebb jelszó? | Kek7-lo!Hold_eper | 12345678 | jelszo | Anna2010 | !Hosszú, vegyes, nem kitalálható.
? Mi a kétfaktoros hitelesítés? | két különböző módon igazoljuk magunkat | két jelszót használunk ugyanarra | két gépen lépünk be | kétszer írjuk be a jelszót | !
? Mi a RAM? | a gép működés közbeni, felejtő memóriája | háttértár | processzor | képernyő | !
? Melyik eszköz köti össze a hálózatokat? | router | monitor | szkenner | tápegység | !`);
add('dig', 10, 'Python: mit ír ki?', () => { const a = r(7, 30), b = r(2, 6), n = r(3, 7), s = pick(['alma', 'python', 'iskola', 'szeged', 'kocka']), i = r(0, 3); return pick([() => num(`Mit ír ki? print(${a} // ${b})`, Math.floor(a / b), 'A // egészosztás: elhagyja a törtrészt.'), () => num(`Mit ír ki? print(${a} % ${b})`, a % b, `A % a maradék: ${a} = ${Math.floor(a / b)} · ${b} + ${a % b}.`), () => num(`Hányszor fut le a ciklus? for i in range(${b}, ${b + n}):`, n, `Az értékek: ${Array.from({ length: n }, (_, i) => b + i).join(', ')}. A felső határ nincs benne.`), () => mc(`Mit ír ki? print("${s}"[${i}])`, s[i], [...s, 'hiba'].filter(c => c !== s[i]), 'Az indexelés 0-tól indul.'), () => num(`Mit ír ki? print(len("${s}"))`, s.length, 'A len a karakterek számát adja.'), () => num(`Mit ír ki? print(sum([${a}, ${b}, ${n}]))`, a + b + n, `${a} + ${b} + ${n} = ${a + b + n}`), () => num(`x = ${b}, majd kétszer lefut: x = x * 2. Mennyi lesz x?`, b * 4, `${b} → ${b * 2} → ${b * 4}`), () => mc(`Mit ír ki? print("${b}" + "${n}")`, `${b}${n}`, [b + n, `${b} ${n}`, 'hiba'], 'Szövegeknél a + összefűz.')])(); });
add('dig', 10, 'Algoritmusok és Python-fogalmak', `? Melyik ciklus fut addig, amíg egy feltétel igaz? | while | for | if | def | !
? Mivel definiálunk függvényt Pythonban? | def | func | function | void | !
? Melyik típus: 3.14? | float | int | str | bool | !
? Mit ad vissza az input()? | szöveget (str) | egész számot | listát | logikai értéket | !Számhoz int() vagy float() kell.
? Mivel fűzünk elemet a lista végére? | append() | add() | push() | insertlast() | !
? Mire való a megszámlálás tétele? | hány elem teljesít egy feltételt | mennyi az elemek összege | melyik a legnagyobb | sorba rendezés | !
? Mi a különbség a = és a == között? | az = értéket ad, az == összehasonlít | nincs különbség | az = összehasonlít, az == értéket ad | az == csak szövegre jó | !
> Maximumkeresés lépései! | az első elem a legnagyobb | végigmegyünk a többin | ha nagyobbat találunk, megjegyezzük | kiírjuk az eredményt`);
add('dig', 11, 'Táblázatkezelés', `? Melyik függvény számol átlagot? | ÁTLAG | SZUM | DARAB | MEDIÁN | !
? Mit csinál a DARABTELI? | megszámolja a feltételnek megfelelő cellákat | összead | átlagol | sorba rendez | !
? Melyik összegez feltétel szerint? | SZUMHA | SZUM | DARABTELI | HA | !
? Melyik hivatkozás nem változik másoláskor? | $A$1 | A1 | $A1 | A$1 | !Abszolút hivatkozás.
? =HA(5>3;"igen";"nem") eredménye: | igen | nem | IGAZ | hiba | !
? A B2 cellában =A1 van. Mi lesz, ha C3-ba másoljuk? | =B2 | =A1 | =C3 | =A2 | !Egy oszloppal és egy sorral eltolódik.
? Mi a =MARADÉK(17;5) eredménye? | 2 | 3 | 5 | 3,4 | !17 = 3 · 5 + 2
? Melyik keres értéket egy táblázat első oszlopában? | FKERES | KEREKÍTÉS | ÖSSZEFŰZ | MA | !
? Mit jelez a ##### a cellában? | túl keskeny az oszlop | hibás képlet | üres cella | védett lap | !Negatív dátumnál is előfordul.`);
add('dig', 12, 'Adatbázis és SQL', `? Melyik utasítás kérdez le adatot? | SELECT | UPDATE | DELETE | INSERT | !
? Mivel szűrünk sorokra? | WHERE | ORDER BY | FROM | JOIN | !
? Mivel rendezünk? | ORDER BY | GROUP BY | WHERE | HAVING | !
? Mi az elsődleges kulcs? | egyértelműen azonosítja a rekordot | a tábla jelszava | mindig az első oszlop | a leghosszabb mező | !
? Mivel csoportosítunk? | GROUP BY | ORDER BY | LIMIT | DISTINCT | !
? Mi szűri a csoportokat? | HAVING | WHERE | FROM | ORDER | !
? Mit ad a COUNT(*)? | a sorok számát | az összeget | az átlagot | az oszlopok számát | !
? Hogyan valósítunk meg több-több kapcsolatot? | kapcsolótáblával | közös névvel | egyetlen mezővel | sehogyan | !
> Tedd helyes sorrendbe a lekérdezés részeit! | SELECT | FROM | WHERE | GROUP BY | ORDER BY`);

/* ---------- feldolgozás ---------- */
const parsed = {};
function lines(t) {
  if (parsed[t.id]) return parsed[t.id];
  return parsed[t.id] = t.src.split('\n').map(l => {
    l = l.trim(); const c = l[0], f = l.slice(1).split(' | ').map(x => x.trim());
    if (c === '=') return { c, q1: f[0], q2: f[1], p: f[2].split(';').map(x => { const i = x.lastIndexOf(':'); return [x.slice(0, i), x.slice(i + 1)]; }) };
    let e = ''; if (f[f.length - 1][0] === '!') e = f.pop().slice(1);
    return { c, f, e };
  });
}
function fromLine(t, l) {
  if (l.c === '?') return mc(l.f[0], l.f[1], l.f.slice(2), l.e);
  if (l.c === '>') return { k: 'ord', q: l.f[0], a: l.f.slice(1), o: mix(l.f.slice(1)), e: '' };
  if (r(0, 3) === 0 && l.p.length >= 4) { const p = mix(l.p).slice(0, 4); if (new Set(p.map(x => x[1])).size === 4) return { k: 'pair', q: 'Keresd meg a párokat!', p, l: mix(p.map(x => x[0])), o: mix(p.map(x => x[1])), a: '', e: '' }; }
  const x = pick(l.p), d = r(0, 1), o = mix(l.p.filter(y => y[0] !== x[0] && y[1] !== x[1])).slice(0, 3);
  return mc((d ? l.q2 : l.q1).replace('{}', x[1 - (1 - d)]), x[1 - d], o.map(y => y[1 - d]), `${x[0]} – ${x[1]}`);
}
/* n különböző feladat egy témából */
function draw(t, n) {
  const out = [], seen = new Set(); let g = 0, pool = [];
  while (out.length < n && g++ < 400) {
    let q;
    if (t.gen) q = t.gen(); else { if (!pool.length) { pool = mix(lines(t).flatMap(l => l.c === '=' ? Array(Math.min(8, l.p.length)).fill(l) : [l])); } q = fromLine(t, pool.pop()); }
    const key = q.q + (q.v || '') + (q.k === 'pair' ? q.l.join() : '') + (q.k === 'ord' ? q.a.join() : '') + (q.k === 'mc' ? q.a : '');
    if (seen.has(key) && g < 200) continue;
    seen.add(key); q.t = t.id; out.push(q);
  }
  return out;
}
if (typeof module !== 'undefined') module.exports = { T, SUBJ, draw, lines, JLY };
