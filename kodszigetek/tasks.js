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
    hints: ['Kövesd ujjal az utat a robot helyéről! Mikor kell először fordulnia?', 'A jobbra() és a balra() csak elfordítja a robotot, utána még lépnie kell.'],
    rounds: [
      { task: 'Rakd sorba a blokkokat, hogy a robot a zászlóhoz érjen!', map: () => ['  C', '...', '. #', 'S  '], sol: 'lepj()\nlepj()\njobbra()\nlepj()\nlepj()\nbalra()\nlepj()' },
      { task: 'Most a másik irányba kanyarodik az út. Tedd a helyükre a hiányzó utasításokat!', map: () => ['C  ', '...', '# .', '  S'], gap: 'lepj()\nlepj()\n[[balra()]]\nlepj()\nlepj()\n[[jobbra()]]\n[[lepj()]]', pick: ['vedd_fel()'] }]
  },
  r2: {
    title: 'Kristálysor', topic: 'for ciklus',
    hints: ['A for alatti, beljebb kezdődő sorok ismétlődnek.', 'Előbb oda kell lépni a kristályhoz, csak utána lehet felvenni. A zászlóig a végén még egy lépés kell.'],
    rounds: [
      { task: 'Hat kristály, egy ciklus. Rakd sorba a blokkokat, hogy a robot mindet felszedje, és a zászlóra álljon!', map: () => col([...'kkkkkk']), sol: 'for i in range(6):\n    lepj()\n    vedd_fel()\nlepj()' },
      { task: 'Számold meg a kristályokat! Hányszor ismételjen a ciklus, és mit?', map: () => col([...'kkkk']), gap: 'for i in [[range(4)]]:\n    lepj()\n    [[vedd_fel()]]\n[[lepj()]]', pick: ['range(3)', 'range(5)', 'jobbra()'] }]
  },
  r3: {
    title: 'Szörnyek a folyosón', topic: 'elágazás (if)',
    hints: ['Az if alatti, beljebb kezdődő sor csak akkor fut le, ha a feltétel igaz.', 'A robot lépés előtt nézzen maga elé. Ha szörny van ott, üssön, és csak utána lépjen.'],
    rounds: [
      { task: 'Minden indításkor máshol állnak a szörnyek. Rakd sorba a blokkokat, hogy a robot csak akkor üssön, amikor kell!', map: () => col(some(7, 'm', 2, 5)), sol: 'for i in range(8):\n    if szorny_van():\n        uss()\n    lepj()' },
      { task: 'Mit kell megkérdeznie a robotnak, és mit tegyen, ha igaz a válasz?', map: () => col(some(7, 'm', 2, 5)), gap: 'for i in range(8):\n    if [[szorny_van()]]:\n        [[uss()]]\n    [[lepj()]]', pick: ['fal_van()', 'vedd_fel()'] }]
  },
  r4: {
    title: 'A csigaház', topic: 'while ciklus',
    hints: ['A „while not cel():” addig ismétel, amíg a robot a zászlóhoz nem ér.', 'Ha fal van előtte, fordulnia kell. Különben (else) mehet előre.'],
    rounds: [
      { task: 'A folyosó hossza mindig más, de mindig jobbra kanyarodik. Rakd sorba a blokkokat úgy, hogy bármelyiken végigmenjen!', map: snail, sol: 'while not cel():\n    if fal_van():\n        jobbra()\n    else:\n        lepj()' },
      { task: 'Ez a csigaház balra kanyarodik. Pótold a hiányzó részeket!', map: () => flip(snail()), gap: 'while [[not cel()]]:\n    if [[fal_van()]]:\n        [[balra()]]\n    else:\n        [[lepj()]]', pick: ['cel()', 'jobbra()', 'szorny_van()'] }]
  },
  r5: {
    title: 'Lépcsőház', topic: 'saját függvény (def)',
    hints: ['A def alatti sorok adják meg, hogyan kell egy lépcsőfokot megmászni. A for ciklus hívja meg négyszer.', 'Egy fok: lépés, fordulás, lépés, kristály, visszafordulás.'],
    rounds: [
      { task: 'Tanítsd meg a robotnak a lepcso() függvényt: egy fok megmászása és egy kristály felvétele. Rakd sorba a blokkokat!', map: stairs, sol: 'def lepcso():\n    lepj()\n    jobbra()\n    lepj()\n    vedd_fel()\n    balra()\nfor i in range(4):\n    lepcso()' },
      { task: 'Ez a lépcső balra megy felfelé. Pótold a hiányzó részeket!', map: () => flip(stairs()), gap: 'def lepcso():\n    lepj()\n    [[balra()]]\n    lepj()\n    vedd_fel()\n    [[jobbra()]]\nfor i in [[range(4)]]:\n    [[lepcso()]]', pick: ['range(3)', 'lepj()'] }]
  },
  r6: {
    title: 'A Szörnykirály pajzsa', topic: 'számlálás változóval', shoot: true,
    hints: ['A db változó a számláló: a ciklus előtt 0, és minden felvett kristálynál eggyel nő.', 'A lojj(db) a legvégén jön, amikor a robot már minden kristályt megszámolt.'],
    rounds: [
      { task: 'Számold meg a kristályokat, és a végén lőj pontosan ekkora erővel! A számuk minden indításkor más. Rakd sorba a blokkokat!', map: () => [...some(8, 'k', 2, 6), 'S'], sol: 'db = 0\nfor i in range(8):\n    lepj()\n    if kristaly_van():\n        vedd_fel()\n        db = db + 1\nlojj(db)' },
      { task: 'Még egy lövés, és széttörik a pajzs! Pótold a számláló hiányzó részeit.', map: () => [...some(8, 'k', 2, 6), 'S'], gap: 'db = [[0]]\nfor i in range(8):\n    lepj()\n    if [[kristaly_van()]]:\n        vedd_fel()\n        db = [[db + 1]]\nlojj([[db]])', pick: ['8', 'db - 1', 'fal_van()'] }]
  }
};
// Rövid magyarázat minden kódsorhoz (futás közben és kijelöléskor látszik)
const EXPLAIN = [
  [/^for .*range\((\d+)\)/, m => `for: a beljebb lévő sorokat ${m[1]}-szer ismétli`.replace(/(\d+)-szer/, (_, n) => n + ({ 3: '-szor', 6: '-szor', 8: '-szor', 5: '-ször' }[n] || '-szer'))],
  [/^while not cel/, () => 'while: ismétli a beljebb lévő sorokat, amíg nincs a célban'], [/^while/, () => 'while: addig ismétel, amíg a feltétel igaz'],
  [/^if szorny/, () => 'if: ha szörny áll előtte, a beljebb lévő sor jön'], [/^if fal/, () => 'if: ha fal van előtte, a beljebb lévő sor jön'], [/^if kristaly/, () => 'if: ha kristályon áll, a beljebb lévő sorok jönnek'], [/^if/, () => 'if: csak akkor futnak a beljebb lévő sorok, ha a feltétel igaz'],
  [/^else/, () => 'else: különben, ha az if feltétele hamis volt'], [/^def/, () => 'def: megtanít egy új utasítást, de még nem hajtja végre'], [/^lepcso/, () => 'lepcso(): végrehajtja a saját függvényt'],
  [/^db = db \+ 1/, () => 'a db értéke eggyel nő'], [/^db = 0/, () => 'a db változó 0-ról indul'], [/^db =/, () => 'új értéket ad a db változónak'],
  [/^lepj/, () => 'lepj(): egy mezőt előrelép'], [/^jobbra/, () => 'jobbra(): helyben jobbra fordul'], [/^balra/, () => 'balra(): helyben balra fordul'], [/^vedd_fel/, () => 'vedd_fel(): felveszi a kristályt maga alól'], [/^uss/, () => 'uss(): leüti az előtte álló szörnyet'], [/^lojj/, () => 'lojj(erő): ekkora erővel lő a pajzsra']
];
const CMD = { lepj: 0, jobbra: 0, balra: 0, vedd_fel: 0, uss: 0, lojj: 1, fal_van: 0, szorny_van: 0, kristaly_van: 0, cel: 0 };

// Logikai sziget: a lapokra lépve kapcsolhatók az értékek
const LOGIC = [
  { t: 'A and not B', f: (a, b) => a && !b, s: [0, 1, 0] },
  { t: '(A or B) and C', f: (a, b, c) => (a || b) && c, s: [0, 0, 0] },
  { t: 'not A and B == C', f: (a, b, c) => !a && b === c, s: [1, 1, 0] }
];
const BINARY = [5, 11, 14];

// Kódolvasó sziget: a jó válasz mindig az első
const READ = [
  { c: 'x = 3\nx = x + 4\nprint(x)', a: ['7', '34', '3'], w: 'Az x 3 volt, ehhez jött 4, tehát 7.' },
  { c: 'print(17 % 5)', a: ['2', '3', '3.4'], w: 'A % az osztás maradéka: 17 = 3 · 5 + 2.' },
  { c: 'db = 0\nfor i in range(4):\n    db = db + 2\nprint(db)', a: ['8', '6', '4'], w: 'A ciklus négyszer fut, mindig 2-vel nő: 8.' },
  { c: 'for i in range(3):\n    print(i)', a: ['0 1 2', '1 2 3', '0 1 2 3'], w: 'A range(3) értékei 0, 1, 2.' },
  { c: 'x = 10\nif x > 10:\n    print("nagy")\nelse:\n    print("kicsi")', a: ['kicsi', 'nagy', 'semmit'], w: 'A 10 nem nagyobb 10-nél, ezért az else ág fut.' },
  { c: 'x = 20\nwhile x > 5:\n    x = x // 2\nprint(x)', a: ['5', '10', '2'], w: '20, 10, 5 – az 5 már nem nagyobb 5-nél, megáll.' },
  { c: 'print("2" + "3")', a: ['23', '5', 'hiba'], w: 'Idézőjelben szövegek vannak, a + összefűzi őket.' },
  { c: 'a = [4, 7, 9]\nprint(a[1])', a: ['7', '4', '9'], w: 'A lista számozása 0-tól indul, az 1-es a második elem.' }
];
if (typeof module !== 'undefined') module.exports = { ROBOT, CMD };
