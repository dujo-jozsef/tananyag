// Feladatok. Itt lehet új robotpályát, kérdést vagy szöveget felvenni.
// A robotszigetek két részből állnak: 1. blokkok sorba rakása, 2. hiányzó kódrészek pótlása.
// Térkép: S kezdőpont, C cél, k kristály, m szörny, # fal, . járható, szóköz = szakadék. A robot felfelé néz.
// A 2. részben a [[…]] közötti kódrész hiányzik, a pick a megtévesztő darabokat adja hozzá.
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const col = mid => ['C', ...mid, 'S'];
const flip = m => m.map(r => [...r].reverse().join(''));
const some = (n, ch, min, max) => { let a; do a = Array.from({ length: n }, () => Math.random() < .48 ? ch : '.'); while (a.filter(x => x === ch).length < min || a.filter(x => x === ch).length > max); return a; };
function snail() {
  const a = rnd(4, 6), b = rnd(3, 5), c = rnd(2, a - 1), d = rnd(1, b - 2), g = Array.from({ length: 8 }, () => Array(7).fill('#'));
  let x = 0, y = 7; const go = (n, dx, dy) => { while (n--) { x += dx; y += dy; g[y][x] = '.'; } };
  g[y][x] = 'S'; go(a, 0, -1); go(b, 1, 0); go(c, 0, 1); go(d, -1, 0); g[y][x] = 'C'; return g.map(r => r.join(''));
}
const stairs = () => ['   .k', '  .k.', ' .k. ', '.k.  ', 'S.   '];

const ROBOT = {
  r1: {
    title: 'Első lépések', topic: 'utasítások sorrendje',
    hints: ['Kövesd ujjal az utat a robot helyéről! Mikor kell először fordulnia?', 'A Jobbra() és a Balra() csak elfordítja a robotot, utána még lépnie kell.'],
    rounds: [
      { task: 'Rakd sorba a blokkokat, hogy a robot a zászlóhoz érjen!', map: () => ['  C', '...', '. #', 'S  '], sol: 'robot.Lepj();\nrobot.Lepj();\nrobot.Jobbra();\nrobot.Lepj();\nrobot.Lepj();\nrobot.Balra();\nrobot.Lepj();' },
      { task: 'Most a másik irányba kanyarodik az út. Tedd a helyükre a hiányzó utasításokat!', map: () => ['C  ', '...', '# .', '  S'], gap: 'robot.Lepj();\nrobot.Lepj();\n[[robot.Balra();]]\nrobot.Lepj();\nrobot.Lepj();\n[[robot.Jobbra();]]\n[[robot.Lepj();]]', pick: ['robot.VeddFel();'] }]
  },
  r2: {
    title: 'Kristálysor', topic: 'for ciklus',
    hints: ['A { és a } közötti sorok ismétlődnek. A záró } a két ismételt utasítás után jön.', 'Előbb oda kell lépni a kristályhoz, csak utána lehet felvenni. A zászlóig a végén még egy lépés kell.'],
    rounds: [
      { task: 'Hat kristály, egy ciklus. Rakd sorba a blokkokat, hogy a robot mindet felszedje, és a zászlóra álljon!', map: () => col([...'kkkkkk']), sol: 'for (int i = 0; i < 6; i++) {\n    robot.Lepj();\n    robot.VeddFel();\n}\nrobot.Lepj();' },
      { task: 'Számold meg a kristályokat! Meddig menjen a ciklus, és mit ismételjen?', map: () => col([...'kkkk']), gap: 'for (int i = 0; [[i < 4]]; i++) {\n    robot.Lepj();\n    [[robot.VeddFel();]]\n}\n[[robot.Lepj();]]', pick: ['i < 3', 'i <= 4', 'robot.Jobbra();'] }]
  },
  r3: {
    title: 'Szörnyek a folyosón', topic: 'elágazás (if)',
    hints: ['Az if kapcsos zárójelei közti sor csak akkor fut le, ha a feltétel igaz.', 'A robot lépés előtt nézzen maga elé. Ha szörny van ott, üssön, és csak az if lezárása után lépjen.'],
    rounds: [
      { task: 'Minden indításkor máshol állnak a szörnyek. Rakd sorba a blokkokat, hogy a robot csak akkor üssön, amikor kell!', map: () => col(some(7, 'm', 2, 5)), sol: 'for (int i = 0; i < 8; i++) {\n    if (robot.SzornyVan()) {\n        robot.Uss();\n    }\n    robot.Lepj();\n}' },
      { task: 'Mit kell megkérdeznie a robotnak, és mit tegyen, ha igaz a válasz?', map: () => col(some(7, 'm', 2, 5)), gap: 'for (int i = 0; i < 8; i++) {\n    if ([[robot.SzornyVan()]]) {\n        [[robot.Uss();]]\n    }\n    [[robot.Lepj();]]\n}', pick: ['robot.FalVan()', 'robot.VeddFel();'] }]
  },
  r4: {
    title: 'A csigaház', topic: 'while ciklus',
    hints: ['A ! jelentése: nem. A „while (!robot.CelnalVan())” addig ismétel, amíg a robot NINCS a zászlónál.', 'Ha fal van előtte, fordulnia kell. Különben (else) mehet előre.'],
    rounds: [
      { task: 'A folyosó hossza mindig más, de mindig jobbra kanyarodik. Rakd sorba a blokkokat úgy, hogy bármelyiken végigmenjen!', map: snail, sol: 'while (!robot.CelnalVan()) {\n    if (robot.FalVan()) {\n        robot.Jobbra();\n    } else {\n        robot.Lepj();\n    }\n}' },
      { task: 'Ez a csigaház balra kanyarodik. Pótold a hiányzó részeket!', map: () => flip(snail()), gap: 'while ([[!robot.CelnalVan()]]) {\n    if ([[robot.FalVan()]]) {\n        [[robot.Balra();]]\n    } else {\n        [[robot.Lepj();]]\n    }\n}', pick: ['robot.CelnalVan()', 'robot.Jobbra();', 'robot.SzornyVan()'] }]
  },
  r5: {
    title: 'Lépcsőház', topic: 'saját metódus',
    hints: ['A static void Lepcso() utáni kapcsos zárójelek között van, hogyan kell egy lépcsőfokot megmászni. A for ciklus hívja meg négyszer.', 'Egy fok: lépés, fordulás, lépés, kristály, visszafordulás.'],
    rounds: [
      { task: 'Tanítsd meg a robotnak a Lepcso() metódust: egy fok megmászása és egy kristály felvétele. Rakd sorba a blokkokat!', map: stairs, sol: 'static void Lepcso() {\n    robot.Lepj();\n    robot.Jobbra();\n    robot.Lepj();\n    robot.VeddFel();\n    robot.Balra();\n}\nfor (int i = 0; i < 4; i++) {\n    Lepcso();\n}' },
      { task: 'Ez a lépcső balra megy felfelé. Pótold a hiányzó részeket!', map: () => flip(stairs()), gap: 'static void Lepcso() {\n    robot.Lepj();\n    [[robot.Balra();]]\n    robot.Lepj();\n    robot.VeddFel();\n    [[robot.Jobbra();]]\n}\nfor (int i = 0; [[i < 4]]; i++) {\n    [[Lepcso();]]\n}', pick: ['i < 3', 'robot.Lepj();'] }]
  },
  r6: {
    title: 'A Szörnykirály pajzsa', topic: 'számlálás változóval', shoot: true,
    hints: ['A db változó a számláló: a ciklus előtt 0, és minden felvett kristálynál eggyel nő.', 'A robot.Lojj(db) a legvégén jön, amikor a robot már minden kristályt megszámolt.'],
    rounds: [
      { task: 'Számold meg a kristályokat, és a végén lőj pontosan ekkora erővel! A számuk minden indításkor más. Rakd sorba a blokkokat!', map: () => [...some(8, 'k', 2, 6), 'S'], sol: 'int db = 0;\nfor (int i = 0; i < 8; i++) {\n    robot.Lepj();\n    if (robot.KristalyVan()) {\n        robot.VeddFel();\n        db++;\n    }\n}\nrobot.Lojj(db);' },
      { task: 'Még egy lövés, és széttörik a pajzs! Pótold a számláló hiányzó részeit.', map: () => [...some(8, 'k', 2, 6), 'S'], gap: 'int db = [[0]];\nfor (int i = 0; i < 8; i++) {\n    robot.Lepj();\n    if ([[robot.KristalyVan()]]) {\n        robot.VeddFel();\n        [[db++;]]\n    }\n}\nrobot.Lojj([[db]]);', pick: ['8', 'db--;', 'robot.FalVan()'] }]
  }
};
// Rövid magyarázat minden kódsorhoz (futás közben és kijelöléskor látszik)
const EXPLAIN = [
  [/^for \(int i = 0; i < (\d+)/, m => `for: a kapcsos zárójelek közti sorokat ${m[1]}${{ 3: '-szor', 6: '-szor', 8: '-szor', 5: '-ször' }[m[1]] || '-szer'} ismétli`], [/^for/, () => 'for: ismétli a kapcsos zárójelek közti sorokat'],
  [/^while/, () => 'while: addig ismétel, amíg a robot nincs a zászlónál'], [/^\} else/, () => 'else: különben, ha az if feltétele hamis volt'], [/^\}/, () => '} lezárja a hozzá tartozó { részt'],
  [/^if .*Szorny/, () => 'if: ha szörny áll előtte, a belseje lefut'], [/^if .*Fal/, () => 'if: ha fal van előtte, a belseje lefut'], [/^if .*Kristaly/, () => 'if: ha kristályon áll, a belseje lefut'], [/^if/, () => 'if: csak akkor fut a belseje, ha a feltétel igaz'],
  [/^static/, () => 'metódus: megtanít egy új utasítást, de még nem hajtja végre. A void azt jelenti, hogy nem ad vissza értéket'], [/^Lepcso/, () => 'Lepcso(): végrehajtja a saját metódust'],
  [/^int db/, () => 'létrehozza a db nevű, egész számot tároló változót, 0-ról indul'], [/^db\+\+/, () => 'db++: a db értéke eggyel nő'], [/^db--/, () => 'db--: a db értéke eggyel csökken'],
  [/^robot\.Lepj/, () => 'Lepj(): egy mezőt előrelép'], [/^robot\.Jobbra/, () => 'Jobbra(): helyben jobbra fordul'], [/^robot\.Balra/, () => 'Balra(): helyben balra fordul'], [/^robot\.VeddFel/, () => 'VeddFel(): felveszi a kristályt maga alól'], [/^robot\.Uss/, () => 'Uss(): leüti az előtte álló szörnyet'], [/^robot\.Lojj/, () => 'Lojj(erő): ekkora erővel lő a pajzsra']
];
const SENSE = { 'robot.SzornyVan()': 'SzornyVan(): igaz, ha szörny áll a robot előtt', 'robot.FalVan()': 'FalVan(): igaz, ha fal van a robot előtt', 'robot.KristalyVan()': 'KristalyVan(): igaz, ha a robot kristályon áll', 'robot.CelnalVan()': 'CelnalVan(): igaz, ha a robot a zászlón áll', '!robot.CelnalVan()': '!CelnalVan(): igaz, amíg a robot NINCS a zászlón', 'i < 3': 'i < 3: háromszor fut (i = 0, 1, 2)', 'i < 4': 'i < 4: négyszer fut (i = 0, 1, 2, 3)', 'i <= 4': 'i <= 4: ötször fut (i = 0, 1, 2, 3, 4)' };
// A robot C#-utasításai: a pont utáni név párja a játék belső lépése, a CMD az értékek száma
const ACT = { 'robot.Lepj': 'lepj', 'robot.Jobbra': 'jobbra', 'robot.Balra': 'balra', 'robot.VeddFel': 'vedd_fel', 'robot.Uss': 'uss', 'robot.Lojj': 'lojj', 'robot.FalVan': 'fal_van', 'robot.SzornyVan': 'szorny_van', 'robot.KristalyVan': 'kristaly_van', 'robot.CelnalVan': 'cel', 'Console.WriteLine': 'print' };
const CMD = Object.fromEntries(Object.keys(ACT).map(k => [k, /Lojj|Write/.test(k) ? 1 : 0]));

// Logikai sziget: a lapokra lépve kapcsolhatók az értékek
const LOGIC = [
  { t: 'A && !B', f: (a, b) => a && !b, s: [0, 1, 0] },
  { t: '(A || B) && C', f: (a, b, c) => (a || b) && c, s: [0, 0, 0] },
  { t: '!A && B == C', f: (a, b, c) => !a && b === c, s: [1, 1, 0] }
];
const BINARY = [5, 11, 14];

// Kódolvasó sziget: a jó válasz mindig az első
const READ = [
  { c: 'int x = 3;\nx = x + 4;\nConsole.WriteLine(x);', a: ['7', '34', '3'], w: 'Az x 3 volt, ehhez jött 4, tehát 7.' },
  { c: 'Console.WriteLine(17 % 5);', a: ['2', '3', '3,4'], w: 'A % az osztás maradéka: 17 = 3 · 5 + 2.' },
  { c: 'int db = 0;\nfor (int i = 0; i < 4; i++) {\n    db += 2;\n}\nConsole.WriteLine(db);', a: ['8', '6', '4'], w: 'A ciklus négyszer fut, mindig 2-vel nő: 8.' },
  { c: 'for (int i = 0; i < 3; i++) {\n    Console.Write(i + " ");\n}', a: ['0 1 2', '1 2 3', '0 1 2 3'], w: 'Az i 0-ról indul, és 3-nál már megáll: 0, 1, 2.' },
  { c: 'int x = 10;\nif (x > 10) {\n    Console.WriteLine("nagy");\n} else {\n    Console.WriteLine("kicsi");\n}', a: ['kicsi', 'nagy', 'semmit'], w: 'A 10 nem nagyobb 10-nél, ezért az else ág fut.' },
  { c: 'int x = 20;\nwhile (x > 5) {\n    x = x / 2;\n}\nConsole.WriteLine(x);', a: ['5', '10', '2'], w: '20, 10, 5 – az 5 már nem nagyobb 5-nél, megáll.' },
  { c: 'Console.WriteLine("2" + "3");', a: ['23', '5', 'hiba'], w: 'Idézőjelben szövegek vannak, a + összefűzi őket.' },
  { c: 'int[] a = { 4, 7, 9 };\nConsole.WriteLine(a[1]);', a: ['7', '4', '9'], w: 'A tömb indexe 0-tól indul, az 1-es a második elem.' },
  { c: 'int a = 7;\nint b = 2;\nConsole.WriteLine(a / b);', a: ['3', '3,5', '4'], w: 'Két int osztása egész: a 3,5 törtrésze elvész, 3 marad.' }
];
if (typeof module !== 'undefined') module.exports = { ROBOT, CMD, READ };
