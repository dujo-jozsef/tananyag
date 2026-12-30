// Feladatok. Minden rúnakőnél két rész van: 1. blokkok sorba rakása (sol), 2. hiányzó részek pótlása (gap, a [[…]] hiányzik).
// Szarvasos pálya (map): S kezdőpont, C cél, r rúna, # fal, . járható, szóköz = szakadék. A szarvas felfelé néz.
// Rúnaoszlopos pálya (arr): az oszlopok számai a runak tömb elemei; a check dönti el, jó-e a végeredmény.
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const flipMap = m => m.map(r => [...r].reverse().join(''));
const nums = (n, ok) => () => { let a; do a = Array.from({ length: n }, () => ri(1, 9)); while (!ok(a)); return a; };
function snail() {
  const a = ri(3, 5), b = ri(3, 5), c = ri(2, a - 1), d = ri(1, b - 2), g = Array.from({ length: 7 }, () => Array(7).fill('#'));
  let x = 0, y = 6; const go = (n, dx, dy) => { while (n--) { x += dx; y += dy; g[y][x] = '.'; } };
  g[y][x] = 'S'; go(a, 0, -1); go(b, 1, 0); go(c, 0, 1); go(d, -1, 0); g[y][x] = 'C'; return g.map(r => r.join(''));
}
const same = (lit, a, f) => a.every((x, i) => lit.has(i) === f(x));
const TASKS = [
  { name: 'A Csodaszarvas nyoma', topic: 'utasítások sorrendje', gift: ['Rúnapenge', 'A kardod erősebbet üt.'],
    hints: ['Kövesd az utat a szarvas helyéről! Mikor kell először fordulnia?', 'A Jobbra() és a Balra() csak elfordítja a szarvast, utána még lépnie kell.'],
    rounds: [
      { task: 'Vezesd a Csodaszarvast a fénykapuhoz! Rakd sorba a C#-utasításokat.', map: () => ['  C', '  .', '...', 'S  '], sol: 'szarvas.Lepj();\nszarvas.Jobbra();\nszarvas.Lepj();\nszarvas.Lepj();\nszarvas.Balra();\nszarvas.Lepj();\nszarvas.Lepj();' },
      { task: 'Most balra vezet az út. Tedd a helyükre a hiányzó utasításokat!', map: () => ['C  ', '.  ', '...', '  S'], gap: 'szarvas.Lepj();\n[[szarvas.Balra();]]\nszarvas.Lepj();\nszarvas.Lepj();\n[[szarvas.Jobbra();]]\nszarvas.Lepj();\n[[szarvas.Lepj();]]', pick: ['szarvas.Gyujts();'] }] },
  { name: 'Öt rúna ösvénye', topic: 'for ciklus', gift: ['Kardhullám', 'Új képesség: a kardod fényhullámot lő.'],
    hints: ['A { és a } közötti sorok ismétlődnek. A ciklus zárójele a két ismételt utasítás után jön.', 'Előbb lépni kell a rúnához, utána felvenni. A végén még egy lépés kell a kapuig.'],
    rounds: [
      { task: 'Öt rúna, egy ciklus. A szarvas szedje fel mindet, és álljon a kapuba!', map: () => ['C', 'r', 'r', 'r', 'r', 'r', 'S'], sol: 'for (int i = 0; i < 5; i++) {\n    szarvas.Lepj();\n    szarvas.Gyujts();\n}\nszarvas.Lepj();' },
      { task: 'Számold meg a rúnákat! Meddig menjen a ciklus, és mit ismételjen?', map: () => ['C', 'r', 'r', 'r', 'S'], gap: 'for (int i = 0; [[i < 3]]; i++) {\n    szarvas.Lepj();\n    [[szarvas.Gyujts();]]\n}\n[[szarvas.Lepj();]]', pick: ['i < 4', 'i <= 3', 'szarvas.Jobbra();'] }] },
  { name: 'Erős rúnák', topic: 'tömb, if és számlálás', gift: ['Lángpenge', 'A kardod lángol, nagyobbat sebez.'],
    hints: ['Az első elem indexe 0, a runak.Length az elemek száma.', 'A db a ciklus előtt 0. Csak az if belsejében nő, és a legvégén kerül a kardba.'],
    rounds: [
      { task: 'Gyújtsd meg az 5-nél nagyobb rúnákat, számold meg őket, és a végén töltsd a kardba a darabszámot!', arr: nums(6, a => { const k = a.filter(x => x > 5).length; return k > 1 && k < 5; }), sol: 'int db = 0;\nfor (int i = 0; i < runak.Length; i++) {\n    if (runak[i] > 5) {\n        Gyujtsd(i);\n        db++;\n    }\n}\nkard.Toltes(db);', check: (a, lit, c) => !same(lit, a, x => x > 5) ? 'Nem pontosan az 5-nél nagyobb rúnák égnek.' : c !== a.filter(x => x > 5).length ? 'A kardba nem a helyes darabszám került.' : '' },
      { task: 'Most csak a páros rúnákat gyújtsd meg! Mi a feltétel?', arr: nums(6, a => { const k = a.filter(x => x % 2 === 0).length; return k > 1 && k < 5 && a.some(x => x % 2 && x > 5); }), gap: 'for (int i = 0; i < [[runak.Length]]; i++) {\n    if ([[runak[i] % 2 == 0]]) {\n        [[Gyujtsd(i);]]\n    }\n}', pick: ['runak[i] > 5', 'runak[i] % 2 == 1', '5'], check: (a, lit) => same(lit, a, x => x % 2 === 0) ? '' : 'Nem pontosan a páros rúnák égnek.' }] },
  { name: 'A jégútvesztő', topic: 'while ciklus és else', gift: ['Táltoserő', 'Új képesség: ha megtelt a kék csík, rövid időre legyőzhetetlen erőd lesz.'],
    hints: ['A ! jelentése: nem. Addig ismétel, amíg a szarvas NINCS a kapunál.', 'Ha fal van előtte, forduljon. Különben (else) lépjen.'],
    rounds: [
      { task: 'Az útvesztő hossza mindig más, de mindig jobbra kanyarodik. Írányítsd ki a szarvast bármelyikből!'.replace('Írá', 'Irá'), map: snail, sol: 'while (!szarvas.CelnalVan()) {\n    if (szarvas.FalVan()) {\n        szarvas.Jobbra();\n    } else {\n        szarvas.Lepj();\n    }\n}' },
      { task: 'Ez az útvesztő balra kanyarodik. Pótold a hiányzó részeket!', map: () => flipMap(snail()), gap: 'while ([[!szarvas.CelnalVan()]]) {\n    if ([[szarvas.FalVan()]]) {\n        [[szarvas.Balra();]]\n    } else {\n        [[szarvas.Lepj();]]\n    }\n}', pick: ['szarvas.CelnalVan()', 'szarvas.Jobbra();'] }] },
  { name: 'A legerősebb rúna', topic: 'maximumkeresés és összegzés', gift: ['Vasakarat', 'Több életerőd van.'],
    hints: ['A max először a legelső elem. Utána végignézzük a többit.', 'Ha találunk nagyobbat, az lesz az új max. A kardba a végén kerül.'],
    rounds: [
      { task: 'Keresd meg a legnagyobb rúnát, és töltsd az erejét a kardba!', arr: nums(6, a => { const m = Math.max(...a); return a[0] !== m && a[5] !== m && a.filter(x => x === m).length === 1; }), sol: 'int max = runak[0];\nfor (int i = 1; i < runak.Length; i++) {\n    if (runak[i] > max) {\n        max = runak[i];\n    }\n}\nkard.Toltes(max);', check: (a, l, c) => c === Math.max(...a) ? '' : `A kardba ${c ?? 'semmi'} került, de a legnagyobb rúna ${Math.max(...a)}.` },
      { task: 'Most az összes rúna ereje kell egyszerre. Add össze őket!', arr: nums(5, () => true), gap: 'int osszeg = [[0]];\nfor (int i = 0; i < runak.Length; i++) {\n    osszeg [[+=]] runak[i];\n}\nkard.Toltes([[osszeg]]);', pick: ['1', '=', '-=', 'runak.Length'], check: (a, l, c) => c === a.reduce((x, y) => x + y) ? '' : `A kardba ${c ?? 'semmi'} került, de az összeg ${a.reduce((x, y) => x + y)}.` }] },
  { name: 'A táltos igéje', topic: 'saját metódus', gift: ['Sárkányölő', 'A kardod átüti a sárkány pikkelyeit.'],
    hints: ['A metódus fejléce alatt a return adja vissza az eredményt, utána jön a záró }.', 'Az osszes a foreach előtt 0, benne minden rúna kétszeres erejével nő, és a végén kerül a kardba.'],
    rounds: [
      { task: 'Írj metódust, ami megszorozza a rúna erejét, és gyűjtsd össze minden rúna kétszeres erejét a kardba!', arr: nums(4, () => true), sol: 'static int Csapas(int ero, int szorzo) {\n    return ero * szorzo;\n}\nint osszes = 0;\nforeach (int r in runak) {\n    osszes += Csapas(r, 2);\n}\nkard.Toltes(osszes);', check: (a, l, c) => c === 2 * a.reduce((x, y) => x + y) ? '' : `A kardba ${c ?? 'semmi'} került, de ${2 * a.reduce((x, y) => x + y)} kellene.` },
      { task: 'Az Eros() metódus mondja meg, hogy egy rúna erősebb-e 6-nál. Pótold a hiányzó részeket!', arr: nums(6, a => { const k = a.filter(x => x > 6).length; return k > 1 && k < 5 && a.some(x => x < 6); }), gap: 'static bool Eros(int x) {\n    return [[x > 6]];\n}\nfor (int i = 0; i < runak.Length; i++) {\n    if ([[Eros(runak[i])]]) {\n        [[Gyujtsd(i);]]\n    }\n}', pick: ['x < 6', 'Eros(i)', 'runak[i]'], check: (a, lit) => same(lit, a, x => x > 6) ? '' : 'Nem pontosan a 6-nál erősebb rúnák égnek.' }] }
];
const HOST = { 'szarvas.Lepj': 0, 'szarvas.Jobbra': 0, 'szarvas.Balra': 0, 'szarvas.Gyujts': 0, 'szarvas.FalVan': 0, 'szarvas.CelnalVan': 0, Gyujtsd: 1, 'kard.Toltes': 1, 'Console.WriteLine': 1 };
// Magyar magyarázat az éppen futó vagy kijelölt sorhoz
const EXPLAIN = [
  [/^for \(int i = 0; i < 5/, 'for: a kapcsos zárójelek közti sorokat 5-ször ismétli (i = 0, 1, 2, 3, 4)'], [/^for \(int i = 1/, 'for: végigmegy a tömbön a második elemtől (az index 1)'], [/^for .*Length/, 'for: végigmegy a tömb összes elemén, i az index'], [/^for/, 'for: ismétli a kapcsos zárójelek közti sorokat'],
  [/^foreach/, 'foreach: egyenként sorra veszi a tömb elemeit, az aktuális neve r'], [/^while/, 'while: addig ismétel, amíg a szarvas nincs a kapunál'], [/^\} else/, 'else: különben ez az ág fut'],
  [/^if .*FalVan/, 'if: ha fal van a szarvas előtt'], [/^if .*> 5/, 'if: ha az i. rúna nagyobb 5-nél'], [/^if .*% 2 == 0/, 'if: ha az i. rúna páros (2-vel osztva 0 a maradék)'], [/^if .*> max/, 'if: ha az i. rúna nagyobb az eddigi legnagyobbnál'], [/^if .*Eros/, 'if: ha az Eros() metódus igazat ad vissza'], [/^if/, 'if: csak akkor fut a belseje, ha a feltétel igaz'],
  [/^static/, 'metódus: saját utasítás, a zárójelben a bemenetei'], [/^return/, 'return: ezt az értéket adja vissza a metódus'], [/^\}/, '} lezárja a hozzá tartozó { részt'],
  [/^int (db|osszeg|osszes)/, 'létrehoz egy egész számot tároló változót, 0-ról indul'], [/^int max/, 'max: eddig az első rúna a legnagyobb'], [/^max =/, 'megvan az új legnagyobb'], [/^db\+\+/, 'a db értéke eggyel nő'], [/^osszeg/, 'hozzáadja az i. rúna erejét'], [/^osszes/, 'hozzáadja a metódus eredményét'],
  [/Lepj/, 'Lepj(): egy mezőt előrelép'], [/Jobbra/, 'Jobbra(): helyben jobbra fordul'], [/Balra/, 'Balra(): helyben balra fordul'], [/Gyujts\(/, 'Gyujts(): felveszi a rúnát maga alól'], [/Gyujtsd/, 'Gyujtsd(i): meggyújtja az i. rúnaoszlopot'], [/Toltes/, 'Toltes(): ezt az értéket tölti a kardba'],
  [/^!szarvas/, 'igaz, amíg a szarvas NINCS a kapunál'], [/CelnalVan/, 'igaz, ha a szarvas a kapunál van'], [/FalVan/, 'igaz, ha fal van a szarvas előtt'], [/^runak\.Length/, 'a tömb elemeinek száma'], [/^runak\[i\] % 2 == 0/, 'igaz, ha az i. rúna páros'], [/^runak\[i\] % 2 == 1/, 'igaz, ha az i. rúna páratlan'], [/^\+=/, '+= hozzáad a változóhoz'], [/^-=/, '-= kivon a változóból'], [/^=$/, '= felülírja a változót']
];
if (typeof module !== 'undefined') module.exports = { TASKS, HOST };
