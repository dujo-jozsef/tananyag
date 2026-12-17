/* ============ ALAP SZINT: nulláról, az általános iskolai alapok ============ */
'use strict';
T({ id: 'szam', lvl: 'A', t: 'Számok és műveletek', sub: 'műveleti sorrend, negatív számok, törtek, hatványok', ic: '🔢', col: ['#2e9d5b', '#7cb342'], lessons: [
  L('Műveleti sorrend', '➗',
    M`<p>Egy kifejezésben a műveleteket mindig ugyanabban a sorrendben végezzük:</p>
<ol><li><b>Zárójel</b> – először a zárójelen belül számolunk.</li><li><b>Hatványozás</b>.</li><li><b>Szorzás és osztás</b> – balról jobbra haladva.</li><li><b>Összeadás és kivonás</b> – balról jobbra haladva.</li></ol>`
    + box(M`$12 - 3 \cdot 2 = 12 - 6 = 6$, de $(12 - 3) \cdot 2 = 9 \cdot 2 = 18$`)
    + tip('A szorzás „erősebb”, mint az összeadás: előbb a szorzásokat végezd el, csak utána adj össze.'),
    [[M`$20 - 12 : 4 + 2 \cdot 3$`, M`$12 : 4 = 3$ és $2 \cdot 3 = 6$, így $20 - 3 + 6 = 23$.`],
     [M`$(7 + 5) \cdot 3 - 2^3$`, M`$12 \cdot 3 - 8 = 36 - 8 = 28$.`]],
    [() => { const a = R(5, 30), b = R(2, 9), c = R(2, 9); return Q(M`Számítsd ki: $${a} + ${b} \cdot ${c}$`, a + b * c, M`Előbb szorzunk: $${b} \cdot ${c} = ${b * c}$, majd $${a} + ${b * c} = ${a + b * c}$.`); },
     () => { const a = R(2, 12), b = R(2, 12), c = R(2, 6); return Q(M`Számítsd ki: $(${a} + ${b}) \cdot ${c}$`, (a + b) * c, M`Zárójel: $${a} + ${b} = ${a + b}$, majd $${a + b} \cdot ${c} = ${(a + b) * c}$.`); },
     () => { const c = R(2, 9), q = R(2, 9), b = c * q, a = R(q + 1, 40); return Q(M`Számítsd ki: $${a} - ${b} : ${c}$`, a - q, M`Előbb osztunk: $${b} : ${c} = ${q}$, majd $${a} - ${q} = ${a - q}$.`); },
     () => { const a = R(2, 5), e = 2, b = R(2, 9), c = R(1, 9); return Q(M`Számítsd ki: $${b} \cdot ${a}^${e} - ${c}$`, b * a * a - c, M`Hatvány: $${a}^2 = ${a * a}$, szorzás: $${b} \cdot ${a * a} = ${b * a * a}$, kivonás: $${b * a * a} - ${c} = ${b * a * a - c}$.`); }]),
  L('Negatív számok', '🌡️',
    M`<p>A számegyenesen a 0-tól balra vannak a <b>negatív</b> számok. Két szám közül az a nagyobb, amelyik jobbra van.</p>
<ul><li>Összeadás negatív számmal: $5 + (-8) = 5 - 8 = -3$.</li><li>Negatív szám kivonása: $3 - (-4) = 3 + 4 = 7$.</li><li>Szorzás, osztás előjelszabálya: <b>azonos</b> előjel → pozitív, <b>különböző</b> → negatív.</li></ul>`
    + box(M`$(-3) \cdot (-4) = 12 \qquad (-12) : 3 = -4 \qquad (-2)^3 = -8$`)
    + tip('Hőmérőn gondolkodj: −3 °C-ról 5 fokot emelkedve +2 °C lesz.'),
    [[M`$-7 + 12 - (-5)$`, M`$-7 + 12 = 5$, majd $5 - (-5) = 5 + 5 = 10$.`],
     [M`$(-6) \cdot 4 : (-8)$`, M`$(-6) \cdot 4 = -24$, $(-24) : (-8) = 3$.`]],
    [() => { const a = RN(-20, 20), b = RN(-20, -1); return Q(M`Számítsd ki: $${tx(a)} + (${b})$`, a + b, M`Negatív szám hozzáadása = kivonás: $${tx(a)} - ${-b} = ${tx(a + b)}$.`); },
     () => { const a = RN(-15, 15), b = RN(-15, -1); return Q(M`Számítsd ki: $${tx(a)} - (${b})$`, a - b, M`Negatív szám kivonása = hozzáadás: $${tx(a)} + ${-b} = ${tx(a - b)}$.`); },
     () => { const a = RN(-12, 12), b = RN(-12, 12); return Q(M`Számítsd ki: $${signed(a)} \cdot ${signed(b)}$`, a * b, M`Az előjelek ${a * b > 0 ? 'azonosak, az eredmény pozitív' : 'különbözők, az eredmény negatív'}: $${tx(a * b)}$.`); },
     () => { const q = RN(-9, 9), b = RN(-9, 9), a = q * b; return Q(M`Számítsd ki: $${signed(a)} : ${signed(b)}$`, q, M`$${Math.abs(a)} : ${Math.abs(b)} = ${Math.abs(q)}$, az előjel ${q > 0 ? 'pozitív' : 'negatív'}: $${tx(q)}$.`); },
     () => { const t = RN(-12, 5), d = R(3, 15); return Q(`Reggel ${fmt(t)} °C volt, délre ${d} fokkal melegebb lett. Hány fok volt délben?`, t + d, M`$${tx(t)} + ${d} = ${tx(t + d)}$ °C.`, { unit: '°C' }); }]),
  L('Törtek egyszerűsítése, összeadása', '🍕',
    M`<p>A tört $\frac{\text{számláló}}{\text{nevező}}$: a nevező mutatja, hány részre osztottuk az egészet, a számláló, hogy hányat veszünk belőle.</p>
<ul><li><b>Egyszerűsítés:</b> számlálót és nevezőt ugyanazzal a számmal osztjuk: $\frac{12}{18} = \frac{2}{3}$ (6-tal osztottunk).</li><li><b>Bővítés:</b> ugyanazzal a számmal szorzunk: $\frac{2}{3} = \frac{8}{12}$.</li><li><b>Összeadás:</b> közös nevezőre hozzuk, aztán a számlálókat összeadjuk.</li></ul>`
    + box(M`$\frac{1}{4} + \frac{2}{3} = \frac{3}{12} + \frac{8}{12} = \frac{11}{12}$`)
    + tip('Törtet így írhatsz be: <b>11/12</b>. A válasz legyen egyszerűsítve – de a gép a nem egyszerűsített alakot is elfogadja.'),
    [[M`Egyszerűsítsd: $\frac{24}{36}$`, M`A legnagyobb közös osztó 12: $\frac{24}{36} = \frac{2}{3}$.`],
     [M`$\frac{5}{6} - \frac{1}{4}$`, M`Közös nevező 12: $\frac{10}{12} - \frac{3}{12} = \frac{7}{12}$.`]],
    [() => { let p, q; do { p = R(1, 9); q = R(p + 1, 12); } while (gcd(p, q) !== 1); const k = R(2, 8); return Q(M`Egyszerűsítsd a törtet: $\frac{${p * k}}{${q * k}}$`, p / q, M`Számlálót és nevezőt is ${k}-vel osztjuk: $\frac{${p}}{${q}}$.`, { tol: 1e-4, ad: frS(p, q) }); },
     () => { const b = R(2, 9), d = R(2, 9), a = R(1, b - 1 || 1), c = R(1, d - 1 || 1), n = a * d + c * b, m = b * d; return Q(M`Számítsd ki: $\frac{${a}}{${b}} + \frac{${c}}{${d}}$`, n / m, M`Közös nevező: $${lcm(b, d)}$. $\frac{${a}}{${b}} + \frac{${c}}{${d}} = ${frT(n, m)}$.`, { tol: 1e-4, ad: frS(n, m) }); },
     () => { const b = R(2, 9), d = R(2, 9), a = R(2, 9), c = R(1, 9); const n = a * d - c * b, m = b * d; return Q(M`Számítsd ki: $\frac{${a}}{${b}} - \frac{${c}}{${d}}$`, n / m, M`Közös nevezőre hozva: $\frac{${a * d}}{${m}} - \frac{${c * b}}{${m}} = ${frT(n, m)}$.`, { tol: 1e-4, ad: frS(n, m) }); },
     () => { let q, p; do { q = pick1([2, 3, 4, 5, 6, 8, 10]); p = R(1, q - 1); } while (gcd(p, q) !== 1); const w = R(q, 60) * q; return Q(M`Mennyi $${w}$-nak a $\frac{${p}}{${q}}$ része?`, w / q * p, M`$${w} : ${q} = ${w / q}$, majd $${w / q} \cdot ${p} = ${w / q * p}$.`); }]),
  L('Törtek szorzása, osztása, tizedes törtek', '✖️',
    M`<ul><li><b>Szorzás:</b> számláló a számlálóval, nevező a nevezővel: $\frac{2}{3} \cdot \frac{5}{7} = \frac{10}{21}$.</li><li><b>Osztás:</b> az osztó <b>reciprokával</b> szorzunk: $\frac{3}{4} : \frac{2}{5} = \frac{3}{4} \cdot \frac{5}{2} = \frac{15}{8}$.</li><li><b>Tizedes tört:</b> $0{,}25 = \frac{25}{100} = \frac{1}{4}$. Szorzásnál a tizedesjegyek száma összeadódik: $0{,}3 \cdot 0{,}2 = 0{,}06$.</li></ul>`
    + tip('Tizedes törtet írhatsz vesszővel vagy ponttal is: 0,06 vagy 0.06.'),
    [[M`$\frac{4}{9} \cdot \frac{3}{8}$`, M`Egyszerűsítve szorzunk: $\frac{4 \cdot 3}{9 \cdot 8} = \frac{12}{72} = \frac{1}{6}$.`],
     [M`$2{,}5 \cdot 1{,}2$`, M`$25 \cdot 12 = 300$, két tizedesjegy: $3{,}00 = 3$.`]],
    [() => { let a, b, c, d; do { a = R(1, 9); b = R(2, 9); c = R(1, 9); d = R(2, 9); } while (a === b || c === d); return Q(M`Számítsd ki: $\frac{${a}}{${b}} \cdot \frac{${c}}{${d}}$`, a * c / (b * d), M`$\frac{${a} \cdot ${c}}{${b} \cdot ${d}} = ${frT(a * c, b * d)}$.`, { tol: 1e-4, ad: frS(a * c, b * d) }); },
     () => { let a, b, c, d; do { a = R(1, 9); b = R(2, 9); c = R(1, 9); d = R(2, 9); } while (a === b || c === d); return Q(M`Számítsd ki: $\frac{${a}}{${b}} : \frac{${c}}{${d}}$`, a * d / (b * c), M`Reciprokkal szorzunk: $\frac{${a}}{${b}} \cdot \frac{${d}}{${c}} = ${frT(a * d, b * c)}$.`, { tol: 1e-4, ad: frS(a * d, b * c) }); },
     () => { const a = R(11, 99) / 10, b = R(2, 9) / 10; return Q(M`Számítsd ki: $${tx(a)} \cdot ${tx(b)}$`, rnd(a * b, 4), M`Tizedesvessző nélkül szorzunk, majd visszahelyezzük: $${tx(rnd(a * b, 4))}$.`); },
     () => { const a = R(11, 99) / 10, b = R(11, 99) / 100; return Q(M`Számítsd ki: $${tx(a)} + ${tx(b)}$`, rnd(a + b, 4), M`Helyiérték szerint egymás alá írva: $${tx(rnd(a + b, 4))}$.`); },
     () => { const p = pick1([[1, 2, '0,5'], [1, 4, '0,25'], [3, 4, '0,75'], [1, 5, '0,2'], [2, 5, '0,4'], [1, 8, '0,125'], [3, 5, '0,6'], [7, 10, '0,7']]); return MC(M`Melyik tizedes tört egyenlő a $\frac{${p[0]}}{${p[1]}}$ törttel?`, p[2], shuffle(['0,5', '0,25', '0,75', '0,2', '0,4', '0,125', '0,6', '0,7', '0,35']).filter(x => x !== p[2]).slice(0, 3), M`$${p[0]} : ${p[1]} = ${p[2].replace(',', '{,}')}$.`); }]),
  L('Hatványok és négyzetgyök', '²',
    M`<p>A <b>hatvány</b> ismételt szorzás: $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$. Itt 2 az <b>alap</b>, 5 a <b>kitevő</b>.</p>
<ul><li>$a^1 = a$, $a^0 = 1$ (ha $a \neq 0$).</li><li>$(-2)^2 = 4$, de $-2^2 = -4$ (itt csak a 2-t emeljük négyzetre).</li><li>A <b>négyzetgyök</b> a négyzetre emelés fordítottja: $\sqrt{49} = 7$, mert $7^2 = 49$ és $7 \geq 0$.</li></ul>`
    + box(M`Négyzetszámok: $1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225$`),
    [[M`$3^4$`, M`$3 \cdot 3 \cdot 3 \cdot 3 = 81$.`], [M`$\sqrt{144} + 2^3$`, M`$12 + 8 = 20$.`]],
    [() => { const a = R(2, 6), e = a <= 3 ? R(2, 5) : R(2, 3); return Q(M`Számítsd ki: $${a}^${e}$`, Math.pow(a, e), M`$${Array(e).fill(a).join(' \\cdot ')} = ${Math.pow(a, e)}$.`); },
     () => { const a = R(2, 15); return Q(M`Számítsd ki: $\sqrt{${a * a}}$`, a, M`$${a}^2 = ${a * a}$, ezért $\sqrt{${a * a}} = ${a}$.`); },
     () => { const a = R(2, 5); return MC(M`Mennyi $-${a}^2$?`, String(-a * a).replace('-', '−'), [String(a * a), String(2 * a), String(-2 * a).replace('-', '−')], M`Csak a ${a}-t emeljük négyzetre, az előjel marad: $-${a}^2 = -${a * a}$. (Ha zárójel lenne: $(-${a})^2 = ${a * a}$.)`); },
     () => { const a = R(2, 12), b = R(1, 4); return Q(M`Számítsd ki: $\sqrt{${a * a}} \cdot ${b} + ${b}^2$`, a * b + b * b, M`$${a} \cdot ${b} + ${b * b} = ${a * b + b * b}$.`); },
     () => { const a = R(2, 99); return Q(M`Számítsd ki: $${a}^0 + 1^{${R(5, 99)}}$`, 2, M`Bármely nem nulla szám nulladik hatványa 1, és 1 bármely hatványa 1: $1 + 1 = 2$.`); }]),
] });

T({ id: 'szazalek', lvl: 'A', t: 'Arány és százalék', sub: 'arányosság, százalékszámítás, mértékegységek', ic: '💯', col: ['#00897b', '#4db6ac'], lessons: [
  L('Egyenes és fordított arányosság', '⚖️',
    M`<p><b>Egyenes arányosság:</b> ha az egyik mennyiség kétszeresére nő, a másik is (pl. ár és mennyiség). A hányadosuk állandó.</p>
<p><b>Fordított arányosság:</b> ha az egyik kétszeresére nő, a másik a felére csökken (pl. munkások száma és a munka ideje). A szorzatuk állandó.</p>`
    + box(M`Egyenes: $\frac{y_1}{x_1} = \frac{y_2}{x_2}$ &nbsp;&nbsp; Fordított: $x_1 \cdot y_1 = x_2 \cdot y_2$`)
    + tip('Mindig kérdezd meg magadtól: ha az egyik nő, a másik nő vagy csökken?'),
    [['3 kg alma 960 Ft. Mennyibe kerül 5 kg?', M`1 kg ára $960 : 3 = 320$ Ft, így 5 kg $5 \cdot 320 = 1600$ Ft.`],
     ['6 munkás 10 nap alatt végez. Hány nap alatt végezne 4 munkás?', M`A munka $6 \cdot 10 = 60$ munkásnap, $60 : 4 = 15$ nap.`]],
    [() => { const u = R(3, 40) * 10, a = R(2, 6), b = R(2, 12); return Q(`${a} kg narancs ${u * a} Ft. Mennyibe kerül ${b} kg?`, u * b, M`1 kg: $${u * a} : ${a} = ${u}$ Ft, ${b} kg: $${b} \cdot ${u} = ${u * b}$ Ft.`, { unit: 'Ft' }); },
     () => { let a, d, b; do { a = R(2, 12); d = R(2, 20); b = R(2, 12); } while ((a * d) % b || a === b); return Q(`${a} munkás ${d} nap alatt fest ki egy épületet. Hány nap alatt végezne ${b} munkás (ugyanolyan tempóban)?`, a * d / b, M`Fordított arányosság: $${a} \cdot ${d} = ${a * d}$ munkásnap, $${a * d} : ${b} = ${a * d / b}$ nap.`, { unit: 'nap' }); },
     () => { const v = R(4, 12) * 10, t = R(2, 6), v2 = pick1([v / 2, v * 2].filter(x => Number.isInteger(x) && x <= 150)); return Q(`Egy autó ${v} km/h sebességgel ${t} óra alatt ér célba. Hány óra alatt érne oda ${v2} km/h-val?`, v * t / v2, M`Az út: $${v} \cdot ${t} = ${v * t}$ km, ${v2} km/h-val $${v * t} : ${v2} = ${fmt(v * t / v2)}$ óra.`, { unit: 'óra' }); },
     () => { const a = R(2, 9), b = R(2, 9), s = (a + b) * R(2, 30); return Q(`${s} Ft-ot ${a} : ${b} arányban osztanak el két testvér között. Mennyit kap az, aki kevesebbet kap?`, s / (a + b) * Math.min(a, b), M`Összesen $${a} + ${b} = ${a + b}$ rész, 1 rész $${s} : ${a + b} = ${s / (a + b)}$ Ft. A kisebb rész: $${Math.min(a, b)} \cdot ${s / (a + b)} = ${s / (a + b) * Math.min(a, b)}$ Ft.`, { unit: 'Ft' }); }]),
  L('Százalékszámítás', '%',
    M`<p>1% = egy század rész: $1\% = \frac{1}{100} = 0{,}01$.</p>
<p>Három mennyiség: <b>alap</b> (az egész), <b>százalékláb</b> ($p\%$), <b>százalékérték</b> (a rész).</p>`
    + box(M`$\text{százalékérték} = \text{alap} \cdot \frac{p}{100} \qquad \text{alap} = \frac{\text{érték}}{p/100} \qquad p = \frac{\text{érték}}{\text{alap}} \cdot 100$`)
    + tip('Fejben: 10% = tizedrész, 50% = fele, 25% = negyede, 1% = század rész.'),
    [['Mennyi 240-nek a 15%-a?', M`$240 \cdot 0{,}15 = 36$.`], ['Melyik számnak a 20%-a 46?', M`$46 : 0{,}2 = 230$.`], ['Hány százaléka 18 a 72-nek?', M`$18 : 72 = 0{,}25 = 25\%$.`]],
    [() => { const p = pick1([5, 10, 12, 15, 20, 25, 30, 40, 60, 75]), a = R(2, 40) * 20; return Q(`Mennyi a(z) ${a} ${p}%-a?`, a * p / 100, M`$${a} \cdot ${tx(p / 100)} = ${tx(a * p / 100)}$.`); },
     () => { const p = pick1([5, 10, 20, 25, 40, 50]), a = R(2, 40) * 20, v = a * p / 100; return Q(`Melyik számnak a ${p}%-a ${fmt(v)}?`, a, M`$\text{alap} = ${tx(v)} : ${tx(p / 100)} = ${a}$.`); },
     () => { const a = R(2, 20) * 20, p = pick1([5, 10, 15, 20, 25, 30, 45, 60, 80]), v = a * p / 100; return Q(`Az alap ${a}, a százalékérték ${fmt(v)}. Hány százalék a százalékláb?`, p, M`$${tx(v)} : ${a} = ${tx(p / 100)}$, azaz $${p}\%$.`, { unit: '%' }); },
     () => { const n = R(20, 35), k = R(3, n - 3); return Q(`Egy ${n} fős osztályból ${k} tanuló szemüveges. Az osztály hány százaléka szemüveges? (Egy tizedesjegyre kerekítve.)`, rnd(100 * k / n, 1), M`$\frac{${k}}{${n}} \cdot 100 \approx ${tx(rnd(100 * k / n, 1))}\%$.`, { unit: '%', tol: 0.051 }); }]),
  L('Százalékos változás', '📈',
    M`<ul><li>$p\%$-os <b>növelés</b>: szorzás $\left(1 + \frac{p}{100}\right)$-dal, pl. 20%-os áremelés: $\cdot 1{,}2$.</li><li>$p\%$-os <b>csökkentés</b>: szorzás $\left(1 - \frac{p}{100}\right)$-dal, pl. 15%-os leértékelés: $\cdot 0{,}85$.</li><li>Egymás után több változás: a szorzókat összeszorozzuk.</li></ul>`
    + warn('10%-os emelés, majd 10%-os csökkentés <b>nem</b> adja vissza az eredeti árat: $1{,}1 \cdot 0{,}9 = 0{,}99$, azaz 1%-kal kevesebb lesz!'),
    [['Egy 8000 Ft-os cipőt 25%-kal leértékelnek. Mennyi az új ár?', M`$8000 \cdot 0{,}75 = 6000$ Ft.`], ['Egy ár 1200 Ft-ról 1500 Ft-ra nőtt. Hány százalékos a növekedés?', M`$1500 : 1200 = 1{,}25$, tehát 25%-kal nőtt.`]],
    [() => { const a = R(10, 80) * 100, p = pick1([10, 15, 20, 25, 30, 40]); return Q(`Egy ${fmt(a)} Ft-os kabát árát ${p}%-kal csökkentik. Mennyi az új ár?`, a * (100 - p) / 100, M`$${a} \cdot ${tx(1 - p / 100)} = ${a * (100 - p) / 100}$ Ft.`, { unit: 'Ft' }); },
     () => { const a = R(10, 80) * 100, p = pick1([5, 10, 12, 20, 25, 50]); return Q(`Egy ${fmt(a)} Ft-os termék árát ${p}%-kal emelik. Mennyi az új ár?`, a * (100 + p) / 100, M`$${a} \cdot ${tx(1 + p / 100)} = ${tx(a * (100 + p) / 100)}$ Ft.`, { unit: 'Ft' }); },
     () => { const a = R(4, 40) * 100, p = pick1([10, 20, 25, 30, 40, 50]), up = Math.random() < 0.5, b = up ? a * (100 + p) / 100 : a * (100 - p) / 100; return Q(`Egy ár ${fmt(a)} Ft-ról ${fmt(b)} Ft-ra ${up ? 'nőtt' : 'csökkent'}. Hány százalékkal ${up ? 'nőtt' : 'csökkent'}?`, p, M`$${tx(b)} : ${a} = ${tx(b / a)}$, a változás ${p}%.`, { unit: '%' }); },
     () => { const p = pick1([10, 20, 25, 50]); const f = (1 + p / 100) * (1 - p / 100); return Q(`Egy termék árát először ${p}%-kal emelték, majd az új árat ${p}%-kal csökkentették. Hány százalékkal kevesebb a végső ár az eredetinél?`, rnd(100 - 100 * f, 4), M`$${tx(1 + p / 100)} \cdot ${tx(1 - p / 100)} = ${tx(f)}$, tehát ${fmt(rnd(100 - 100 * f, 2))}%-kal kevesebb.`, { unit: '%', tol: 0.01 }); }]),
  L('Mértékegységek átváltása', '📏',
    M`<table class="mtab"><tr><th>Hosszúság</th><td>1 km = 1000 m, 1 m = 10 dm = 100 cm = 1000 mm</td></tr><tr><th>Terület</th><td>1 m² = 100 dm² = 10 000 cm², 1 ha = 10 000 m²</td></tr><tr><th>Térfogat</th><td>1 m³ = 1000 dm³, 1 dm³ = 1 liter = 1000 cm³</td></tr><tr><th>Tömeg</th><td>1 t = 1000 kg, 1 kg = 1000 g</td></tr><tr><th>Idő</th><td>1 óra = 60 perc = 3600 s, 1 nap = 24 óra</td></tr></table>`
    + tip('Területnél a váltószám négyzetre, térfogatnál köbre emelődik: 1 m = 10 dm, így 1 m² = 100 dm², 1 m³ = 1000 dm³.'),
    [['Hány cm² 0,35 m²?', M`$0{,}35 \cdot 10\,000 = 3500$ cm².`], ['Hány liter 2,4 m³?', M`$2{,}4 \cdot 1000 = 2400$ dm³ = 2400 liter.`]],
    [() => { const v = R(12, 950) / 10; return Q(`Hány cm ${fmt(v)} m?`, rnd(v * 100, 4), M`$${tx(v)} \cdot 100 = ${tx(rnd(v * 100, 2))}$ cm.`, { unit: 'cm' }); },
     () => { const v = R(150, 9800); return Q(`Hány km ${fmt(v)} m?`, v / 1000, M`$${v} : 1000 = ${tx(v / 1000)}$ km.`, { unit: 'km' }); },
     () => { const v = R(2, 95) / 100; return Q(`Hány cm² ${fmt(v)} m²?`, rnd(v * 10000, 4), M`1 m² = 10 000 cm², így $${tx(v)} \cdot 10\,000 = ${tx(v * 10000)}$ cm².`, { unit: 'cm²' }); },
     () => { const v = R(12, 95) / 10; return Q(`Hány liter ${fmt(v)} m³?`, rnd(v * 1000, 4), M`1 m³ = 1000 dm³ = 1000 liter, így $${tx(v * 1000)}$ liter.`, { unit: 'l' }); },
     () => { const h = R(1, 4), m = pick1([15, 30, 45, 12, 6, 48]); return Q(`Hány perc ${h} óra ${m} perc? `, h * 60 + m, M`$${h} \cdot 60 + ${m} = ${h * 60 + m}$ perc.`, { unit: 'perc' }); },
     () => { const m = pick1([15, 30, 45, 6, 12, 36, 48, 90, 150]); return Q(`Hány óra ${m} perc? (Tizedes törtként add meg.)`, m / 60, M`$${m} : 60 = ${tx(m / 60)}$ óra.`, { unit: 'óra' }); }]),
] });

T({ id: 'algebra0', lvl: 'A', t: 'Az algebra alapjai', sub: 'kifejezések, egyenletek, szöveges feladatok', ic: '🔤', col: ['#5e35b1', '#9575cd'], lessons: [
  L('Betűs kifejezések, helyettesítés', '🔣',
    M`<p>A betűk (változók) helyére számokat írhatunk. A <b>helyettesítési érték</b> az, amit így kapunk.</p>`
    + box(M`Ha $x = -2$: $\;3x^2 - 4x + 1 = 3 \cdot (-2)^2 - 4 \cdot (-2) + 1 = 12 + 8 + 1 = 21$`)
    + tip('Negatív számot mindig zárójelben helyettesíts be!'),
    [[M`$2a + 3b$, ha $a = 4$ és $b = -1$`, M`$2 \cdot 4 + 3 \cdot (-1) = 8 - 3 = 5$.`]],
    [() => { const a = RN(-5, 5), b = R(-9, 9), x = RN(-5, 5); return Q(M`Mennyi $${poly([a, b])}$ értéke, ha $x = ${tx(x)}$?`, a * x + b, M`$${tx(a)} \cdot ${signed(x)} ${plusC(b)} = ${tx(a * x + b)}$.`); },
     () => { const a = RN(-3, 3), b = R(-6, 6), c = R(-9, 9), x = RN(-4, 4); return Q(M`Mennyi $${poly([a, b, c])}$ értéke, ha $x = ${tx(x)}$?`, a * x * x + b * x + c, M`$${tx(a)} \cdot ${signed(x)}^2 ${b ? (b > 0 ? '+' : '-') + ' ' + Math.abs(b) + ' \\cdot ' + signed(x) : ''} ${plusC(c)} = ${tx(a * x * x + b * x + c)}$.`); },
     () => { const a = RN(-5, 5), b = RN(-5, 5), p = R(2, 5), q = RN(-4, 4); return Q(M`Mennyi $${p}a - ${q < 0 ? '(' + q + ')' : q} \cdot b$ értéke, ha $a = ${tx(a)}$ és $b = ${tx(b)}$?`, p * a - q * b, M`$${p} \cdot ${signed(a)} - ${signed(q)} \cdot ${signed(b)} = ${tx(p * a)} - ${signed(q * b)} = ${tx(p * a - q * b)}$.`); }]),
  L('Összevonás, zárójelbontás', '🧱',
    M`<ul><li><b>Egynemű</b> tagokat vonhatunk össze (ugyanaz a betű, ugyanazon a hatványon): $5x + 3x = 8x$, de $5x + 3x^2$ nem vonható össze.</li><li><b>Zárójelbontás:</b> a zárójel előtti szorzóval minden tagot megszorzunk: $3(2x - 5) = 6x - 15$.</li><li>Ha a zárójel előtt <b>mínusz</b> áll, minden tag előjele megfordul: $-(x - 4) = -x + 4$.</li></ul>`
    + box(M`$4(x + 2) - 2(3x - 1) = 4x + 8 - 6x + 2 = -2x + 10$`),
    [[M`$7a - 2b + 3a + 5b$`, M`$10a + 3b$`], [M`$5(2x - 3) - (x + 4)$`, M`$10x - 15 - x - 4 = 9x - 19$`]],
    [() => { const a = RN(-6, 6), b = RN(-9, 9), c = RN(-6, 6), d = RN(-9, 9); return QF(M`Vond össze: $${poly([a, b])} ${c > 0 ? '+' : '-'} ${poly([Math.abs(c), Math.abs(c) === c ? d : -d])}$. Az eredmény $px + q$ alakú – add meg $p$-t és $q$-t!`, [['p =', a + c], ['q =', b + d]], M`$x$-es tagok: $${tx(a)} ${c > 0 ? '+' : '-'} ${Math.abs(c)} = ${tx(a + c)}$; számok: $${tx(b)} ${plusC(d)} = ${tx(b + d)}$. Eredmény: $${poly([a + c, b + d])}$.`); },
     () => { const k = RN(-5, 5), a = RN(-6, 6), b = RN(-9, 9), m = RN(-4, 4), c = RN(-5, 5), d = RN(-9, 9); return QF(M`Bontsd fel a zárójeleket és vond össze: $${k}(${poly([a, b])}) ${m > 0 ? '+' : '-'} ${Math.abs(m)}(${poly([c, d])})$. Az eredmény $px + q$ alakú.`, [['p =', k * a + m * c], ['q =', k * b + m * d]], M`$${poly([k * a, k * b])} ${m * c >= 0 ? '+' : '-'} ${poly([Math.abs(m * c), m * c >= 0 ? m * d : -m * d])} = ${poly([k * a + m * c, k * b + m * d])}$.`); },
     () => { const a = RN(-5, 5), b = RN(-9, 9); const r = poly([-a, -b]); return MC(M`Melyik egyenlő ezzel: $-(${poly([a, b])})$?`, '$' + r + '$', ['$' + poly([-a, b]) + '$', '$' + poly([a, -b]) + '$', '$' + poly([a, b]) + '$'], M`A mínusz minden tag előjelét megfordítja: $${r}$.`); }]),
  L('Elsőfokú egyenletek', '⚖️',
    M`<p>Az egyenlet olyan, mint egy kétkarú mérleg: ha mindkét oldalon <b>ugyanazt a műveletet</b> végezzük, az egyensúly megmarad.</p>
<ol><li>Bontsd fel a zárójeleket.</li><li>Rendezd az $x$-es tagokat az egyik, a számokat a másik oldalra.</li><li>Oszd el mindkét oldalt $x$ együtthatójával.</li><li><b>Ellenőrizz</b> visszahelyettesítéssel!</li></ol>`
    + box(M`$5x - 7 = 2x + 8 \;\Rightarrow\; 3x = 15 \;\Rightarrow\; x = 5$`),
    [[M`$3(x - 2) = x + 10$`, M`$3x - 6 = x + 10 \Rightarrow 2x = 16 \Rightarrow x = 8$. Ellenőrzés: $3 \cdot 6 = 18 = 8 + 10$ ✓`]],
    [() => { const x = RN(-9, 9), a = RN(-6, 6), b = R(-15, 15); return Q(M`Oldd meg: $${poly([a, b])} = ${tx(a * x + b)}$`, x, M`$${tx(a)}x = ${tx(a * x + b)} ${b > 0 ? '-' : '+'} ${Math.abs(b)} = ${tx(a * x)}$, így $x = ${tx(x)}$.`, { l: 'x =' }); },
     () => { const x = RN(-9, 9); let a, c; do { a = RN(-7, 7); c = RN(-7, 7); } while (a === c); const b = R(-15, 15), d = (a - c) * x + b; return Q(M`Oldd meg: $${poly([a, b])} = ${poly([c, d])}$`, x, M`$${tx(a)}x ${c > 0 ? '-' : '+'} ${Math.abs(c)}x = ${tx(d)} ${b > 0 ? '-' : '+'} ${Math.abs(b)}$, azaz $${tx(a - c)}x = ${tx(d - b)}$, így $x = ${tx(x)}$.`, { l: 'x =' }); },
     () => { const x = RN(-8, 8), k = R(2, 5), a = R(-6, 6), m = R(1, 5); const rhs = k * (x + a) - m * x; return Q(M`Oldd meg: $${k}(x ${plusC(a)}) = ${m === 1 ? '' : m}x ${plusC(rhs)}$`, x, M`$${k}x ${plusC(k * a)} = ${m === 1 ? '' : m}x ${plusC(rhs)}$, tehát $${k - m}x = ${tx(rhs - k * a)}$, $x = ${tx(x)}$.`, { l: 'x =' }); },
     () => { const x = R(-6, 9) * 2, d = 2, b = R(1, 9); return Q(M`Oldd meg: $\frac{x}{${d}} + ${b} = ${tx(x / d + b)}$`, x, M`$\frac{x}{2} = ${tx(x / d)}$, így $x = ${tx(x)}$.`, { l: 'x =' }); }]),
  L('Szöveges feladatok', '📝',
    M`<p>A szöveges feladat megoldásának lépései:</p><ol><li>Mi az ismeretlen? Jelöld $x$-szel!</li><li>Fejezd ki a többi mennyiséget $x$-szel.</li><li>Írd fel az egyenletet a szöveg alapján, és oldd meg.</li><li>Ellenőrizd a <b>szöveg</b> alapján, és válaszolj mondatban.</li></ol>`
    + box(M`„Három egymást követő egész szám összege 72.” $\;x + (x+1) + (x+2) = 72 \Rightarrow 3x + 3 = 72 \Rightarrow x = 23$`),
    [['Anna 3-szor annyi idős, mint Bence. Együtt 32 évesek. Hány éves Bence?', M`$x + 3x = 32 \Rightarrow x = 8$. Bence 8 éves.`]],
    [() => { const x = R(5, 60); return Q(`Három egymást követő egész szám összege ${3 * x + 3}. Mi a legkisebb szám?`, x, M`$x + (x+1) + (x+2) = ${3 * x + 3} \Rightarrow 3x = ${3 * x} \Rightarrow x = ${x}$.`); },
     () => { const x = R(4, 15), k = R(2, 5), s = x * (k + 1); return Q(`Egy apa ${k}-szor annyi idős, mint a fia. Együtt ${s} évesek. Hány éves a fiú?`, x, M`$x + ${k}x = ${s} \Rightarrow ${k + 1}x = ${s} \Rightarrow x = ${x}$.`, { unit: 'év' }); },
     () => { const a = R(3, 9) * 10, b = a + R(1, 6) * 10, n = R(10, 30), x = R(2, n - 2), tot = x * b + (n - x) * a; return Q(`Egy pénztárban ${a} Ft-os és ${b} Ft-os bélyegekből összesen ${n} darabot vettünk ${fmt(tot)} Ft-ért. Hány darab ${b} Ft-os bélyeget vettünk?`, x, M`$${b}x + ${a}(${n} - x) = ${tot} \Rightarrow ${b - a}x = ${tot - a * n} \Rightarrow x = ${x}$.`, { unit: 'db' }); },
     () => { const w = R(3, 20), l = w + R(2, 12); return Q(`Egy téglalap egyik oldala ${l - w} cm-rel hosszabb a másiknál, kerülete ${2 * (l + w)} cm. Mekkora a rövidebb oldal?`, w, M`$2(x + x + ${l - w}) = ${2 * (l + w)} \Rightarrow 4x + ${2 * (l - w)} = ${2 * (l + w)} \Rightarrow x = ${w}$ cm.`, { unit: 'cm' }); }]),
  L('Egyenlőtlenségek', '↔️',
    M`<p>Az egyenlőtlenséget ugyanúgy rendezzük, mint az egyenletet, <b>egy kivétellel</b>:</p>`
    + warn('Ha negatív számmal szorzunk vagy osztunk, a relációs jel megfordul! $-2x &lt; 6 \\Rightarrow x &gt; -3$')
    + box(M`$3x - 4 \le 11 \Rightarrow 3x \le 15 \Rightarrow x \le 5$ &nbsp; (megoldás: minden 5-nél nem nagyobb szám)`),
    [[M`$5 - 2x > 13$`, M`$-2x > 8 \Rightarrow x < -4$ (negatívval osztottunk, megfordult a jel).`]],
    [() => { const x0 = RN(-8, 8), a = R(2, 6), b = R(-10, 10), c = a * x0 + b; return Q(M`Mi a legnagyobb egész szám, amely megoldása ennek: $${poly([a, b])} \le ${tx(c)}$?`, x0, M`$${a}x \le ${tx(c - b)} \Rightarrow x \le ${tx(x0)}$, a legnagyobb egész megoldás $${tx(x0)}$.`); },
     () => { const x0 = RN(-8, 8), a = R(2, 6), b = R(-10, 10), c = -a * x0 + b; return Q(M`Mi a legkisebb egész szám, amely megoldása ennek: $${poly([-a, b])} \le ${tx(c)}$?`, x0, M`$${-a}x \le ${tx(c - b)}$. Negatívval osztunk, a jel megfordul: $x \ge ${tx(x0)}$. A legkisebb egész: $${tx(x0)}$.`); },
     () => { const x0 = RN(-6, 6), a = R(2, 5), b = R(-9, 9), c = a * x0 + b; return MC(M`Melyik a $${poly([-a, b])} > ${tx(-c + 2 * b)}$ egyenlőtlenség megoldása?`, M`$x < ${tx(x0)}$`, [M`$x > ${tx(x0)}$`, M`$x < ${tx(-x0)}$`, M`$x > ${tx(-x0)}$`], M`$-${a}x > ${tx(-c + b)}$, osztás $-${a}$-vel, a jel megfordul: $x < ${tx(x0)}$.`); }]),
] });

T({ id: 'geo0', lvl: 'A', t: 'Geometria alapjai', sub: 'szögek, kerület, terület, Pitagorasz, testek', ic: '📐', col: ['#ef6c00', '#ffa726'], lessons: [
  L('Szögek', '📐',
    M`<ul><li>Teljesszög: 360°, egyenesszög: 180°, derékszög: 90°.</li><li><b>Pótszögek:</b> összegük 90°. <b>Kiegészítő szögek:</b> összegük 180°.</li><li><b>Csúcsszögek</b> egyenlők, <b>mellékszögek</b> összege 180°.</li><li>A háromszög belső szögeinek összege <b>180°</b>, a négyszögé <b>360°</b>, az $n$-szögé $(n-2) \cdot 180°$.</li></ul>`,
    [['Egy háromszög két szöge 48° és 77°. Mekkora a harmadik?', M`$180° - 48° - 77° = 55°$.`]],
    [() => { const a = R(20, 90), b = R(20, 160 - a); return Q(`Egy háromszög két szöge ${a}° és ${b}°. Hány fokos a harmadik szöge?`, 180 - a - b, M`$180° - ${a}° - ${b}° = ${180 - a - b}°$.`, { unit: '°' }); },
     () => { const a = R(5, 85); return Q(`Mekkora a ${a}°-os szög pótszöge?`, 90 - a, M`$90° - ${a}° = ${90 - a}°$.`, { unit: '°' }); },
     () => { const a = R(10, 170); return Q(`Mekkora a ${a}°-os szög mellékszöge (kiegészítő szöge)?`, 180 - a, M`$180° - ${a}° = ${180 - a}°$.`, { unit: '°' }); },
     () => { const n = R(5, 12); return Q(`Mekkora egy ${n}-szög belső szögeinek összege?`, (n - 2) * 180, M`$(${n} - 2) \cdot 180° = ${(n - 2) * 180}°$.`, { unit: '°' }); },
     () => { const a = R(20, 80); return Q(`Egy egyenlő szárú háromszög alapon fekvő szögei ${a}°-osak. Mekkora a szárak által bezárt szög?`, 180 - 2 * a, M`$180° - 2 \cdot ${a}° = ${180 - 2 * a}°$.`, { unit: '°' }); }]),
  L('Kerület és terület', '⬛',
    M`<table class="mtab"><tr><th>Négyzet</th><td>$K = 4a$, $T = a^2$</td></tr><tr><th>Téglalap</th><td>$K = 2(a+b)$, $T = a \cdot b$</td></tr><tr><th>Háromszög</th><td>$T = \frac{a \cdot m_a}{2}$ (oldal · hozzá tartozó magasság / 2)</td></tr><tr><th>Paralelogramma</th><td>$T = a \cdot m_a$</td></tr><tr><th>Trapéz</th><td>$T = \frac{(a+c) \cdot m}{2}$</td></tr></table>`
    + tip('A kerület hosszúság (cm), a terület négyzetes egység (cm²).'),
    [['Egy téglalap oldalai 7 cm és 12 cm. Kerülete és területe?', M`$K = 2 \cdot 19 = 38$ cm, $T = 84$ cm².`]],
    [() => { const a = R(3, 25), b = R(3, 25); return QF(`Egy téglalap oldalai ${a} cm és ${b} cm. Mekkora a kerülete és a területe?`, [['K =', 2 * (a + b), null, null, 'cm'], ['T =', a * b, null, null, 'cm²']], M`$K = 2(${a} + ${b}) = ${2 * (a + b)}$ cm, $T = ${a} \cdot ${b} = ${a * b}$ cm².`); },
     () => { const a = R(3, 20), m = R(2, 15) * 2; return Q(`Egy háromszög egyik oldala ${m} cm, a hozzá tartozó magasság ${a} cm. Mekkora a területe?`, m * a / 2, M`$T = \frac{${m} \cdot ${a}}{2} = ${m * a / 2}$ cm².`, { unit: 'cm²' }); },
     () => { const a = R(6, 20), c = R(2, a - 1), m = R(2, 12); return Q(`Egy trapéz párhuzamos oldalai ${a} cm és ${c} cm, magassága ${m} cm. Mekkora a területe?`, (a + c) * m / 2, M`$T = \frac{(${a} + ${c}) \cdot ${m}}{2} = ${tx((a + c) * m / 2)}$ cm².`, { unit: 'cm²' }); },
     () => { const a = R(2, 15); return Q(`Egy négyzet területe ${a * a} cm². Mekkora a kerülete?`, 4 * a, M`$a = \sqrt{${a * a}} = ${a}$ cm, $K = 4 \cdot ${a} = ${4 * a}$ cm.`, { unit: 'cm' }); }]),
  L('A kör', '⭕',
    M`<p>A kör pontjai a középponttól $r$ (sugár) távolságra vannak. Az átmérő $d = 2r$.</p>`
    + box(M`$K = 2r\pi \qquad T = r^2\pi \qquad \pi \approx 3{,}14$`)
    + tip('A számológép π gombját használd! A válaszokat két tizedesjegyre kerekítve add meg (a gép kis eltérést elfogad).'),
    [['Egy kör sugara 5 cm. Kerülete és területe?', M`$K = 10\pi \approx 31{,}42$ cm, $T = 25\pi \approx 78{,}54$ cm².`]],
    [() => { const r = R(2, 20); return Q(`Egy kör sugara ${r} cm. Mekkora a kerülete? (2 tizedesjegyre)`, rnd(2 * r * Math.PI, 2), M`$K = 2 \cdot ${r} \cdot \pi \approx ${tx(rnd(2 * r * Math.PI, 2))}$ cm.`, { unit: 'cm', tol: 0.02 }); },
     () => { const r = R(2, 15); return Q(`Egy kör sugara ${r} cm. Mekkora a területe? (2 tizedesjegyre)`, rnd(r * r * Math.PI, 2), M`$T = ${r}^2 \cdot \pi \approx ${tx(rnd(r * r * Math.PI, 2))}$ cm².`, { unit: 'cm²', tol: 0.02 }); },
     () => { const d = R(2, 20) * 2; return Q(`Egy kör átmérője ${d} cm. Mekkora a területe? (2 tizedesjegyre)`, rnd(d * d / 4 * Math.PI, 2), M`$r = ${d / 2}$ cm, $T = ${d / 2}^2\pi \approx ${tx(rnd(d * d / 4 * Math.PI, 2))}$ cm².`, { unit: 'cm²', tol: 0.02 }); },
     () => { const r = R(2, 30); return Q(`Egy kör kerülete ${fmt(rnd(2 * r * Math.PI, 2))} cm. Mekkora a sugara? (egészre kerekítve)`, r, M`$r = \frac{K}{2\pi} \approx ${r}$ cm.`, { unit: 'cm', tol: 0.05 }); }]),
  L('Pitagorasz-tétel', '📐',
    M`<p>Derékszögű háromszögben a két <b>befogó</b> ($a$, $b$) négyzetösszege egyenlő az <b>átfogó</b> ($c$, a derékszöggel szemközti, leghosszabb oldal) négyzetével:</p>`
    + box(M`$a^2 + b^2 = c^2 \qquad c = \sqrt{a^2 + b^2} \qquad a = \sqrt{c^2 - b^2}$`)
    + triFig(4, 3, 5, { a: 'a', b: 'b', c: 'c' }, 'C') + tip('Nevezetes pitagoraszi számhármasok: 3–4–5, 5–12–13, 8–15–17, 7–24–25.'),
    [['Egy derékszögű háromszög befogói 6 cm és 8 cm. Mekkora az átfogó?', M`$c = \sqrt{36 + 64} = \sqrt{100} = 10$ cm.`]],
    [() => { const [p, q, r] = pick1([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20]]); return Q(`Egy derékszögű háromszög befogói ${p} cm és ${q} cm. Mekkora az átfogója?`, r, M`$c = \sqrt{${p}^2 + ${q}^2} = \sqrt{${p * p + q * q}} = ${r}$ cm.`, { unit: 'cm', fig: triFig(q, p, r, { a: q + ' cm', b: p + ' cm', c: '?' }, 'C') }); },
     () => { const [p, q, r] = pick1([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [20, 21, 29]]); return Q(`Egy derékszögű háromszög átfogója ${r} cm, egyik befogója ${p} cm. Mekkora a másik befogó?`, q, M`$b = \sqrt{${r}^2 - ${p}^2} = \sqrt{${r * r - p * p}} = ${q}$ cm.`, { unit: 'cm', fig: triFig(q, p, r, { a: '?', b: p + ' cm', c: r + ' cm' }, 'C') }); },
     () => { const a = R(2, 12), b = R(2, 12), c = Math.hypot(a, b); return Q(`Egy téglalap oldalai ${a} cm és ${b} cm. Milyen hosszú az átlója? (2 tizedesjegyre)`, rnd(c, 2), M`$d = \sqrt{${a}^2 + ${b}^2} = \sqrt{${a * a + b * b}} \approx ${tx(rnd(c, 2))}$ cm.`, { unit: 'cm', tol: 0.011 }); },
     () => { const l = R(3, 8), h = R(l + 1, 14); return Q(`Egy ${h} m hosszú létra alja ${l} m-re van a faltól. Milyen magasan éri el a falat? (2 tizedesjegyre)`, rnd(Math.sqrt(h * h - l * l), 2), M`$\sqrt{${h}^2 - ${l}^2} = \sqrt{${h * h - l * l}} \approx ${tx(rnd(Math.sqrt(h * h - l * l), 2))}$ m.`, { unit: 'm', tol: 0.011 }); }]),
  L('Testek: kocka, téglatest', '🧊',
    M`<table class="mtab"><tr><th>Kocka</th><td>$V = a^3$, $A = 6a^2$</td></tr><tr><th>Téglatest</th><td>$V = abc$, $A = 2(ab + bc + ac)$</td></tr><tr><th>Hasáb</th><td>$V = T_{\text{alap}} \cdot m$</td></tr></table>`
    + tip('A térfogat köbös egység (cm³), a felszín négyzetes (cm²). 1 dm³ = 1 liter.'),
    [['Egy téglatest élei 3, 4 és 5 cm. Térfogata és felszíne?', M`$V = 60$ cm³, $A = 2(12 + 20 + 15) = 94$ cm².`]],
    [() => { const a = R(2, 12); return QF(`Egy kocka éle ${a} cm. Mekkora a térfogata és a felszíne?`, [['V =', a ** 3, null, null, 'cm³'], ['A =', 6 * a * a, null, null, 'cm²']], M`$V = ${a}^3 = ${a ** 3}$ cm³, $A = 6 \cdot ${a}^2 = ${6 * a * a}$ cm².`); },
     () => { const a = R(2, 10), b = R(2, 10), c = R(2, 10); return Q(`Egy téglatest élei ${a} cm, ${b} cm és ${c} cm. Mekkora a térfogata?`, a * b * c, M`$V = ${a} \cdot ${b} \cdot ${c} = ${a * b * c}$ cm³.`, { unit: 'cm³' }); },
     () => { const a = R(2, 10), b = R(2, 10), c = R(2, 10); return Q(`Egy téglatest élei ${a} cm, ${b} cm és ${c} cm. Mekkora a felszíne?`, 2 * (a * b + b * c + a * c), M`$A = 2(${a * b} + ${b * c} + ${a * c}) = ${2 * (a * b + b * c + a * c)}$ cm².`, { unit: 'cm²' }); },
     () => { const a = R(2, 8) * 10, b = R(2, 6) * 10, c = R(2, 5) * 10; return Q(`Egy akvárium belső méretei ${a} cm × ${b} cm × ${c} cm. Hány liter víz fér bele?`, a * b * c / 1000, M`$V = ${a * b * c}$ cm³ $= ${tx(a * b * c / 1000)}$ dm³ $= ${tx(a * b * c / 1000)}$ liter.`, { unit: 'l' }); }]),
] });

T({ id: 'stat0', lvl: 'A', t: 'Adatok és esélyek', sub: 'átlag, medián, diagramok, egyszerű valószínűség', ic: '📊', col: ['#c2185b', '#f06292'], lessons: [
  L('Átlag', '⚖️',
    M`<p>Az <b>átlag</b> (számtani közép): az adatok összege osztva az adatok számával.</p>`
    + box(M`$\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}$`)
    + tip('Ha az átlagot és a darabszámot ismered, az összeg: átlag · darabszám.'),
    [['Jegyek: 5, 3, 4, 4, 2. Átlag?', M`$\frac{18}{5} = 3{,}6$.`]],
    [() => { const n = R(4, 7), xs = Array.from({ length: n }, () => R(1, 5)), s = xs.reduce((a, b) => a + b, 0); return Q(`Egy tanuló jegyei: ${xs.join(', ')}. Mennyi az átlaga? (2 tizedesjegyre)`, rnd(s / n, 2), M`$\frac{${xs.join(' + ')}}{${n}} = \frac{${s}}{${n}} \approx ${tx(rnd(s / n, 2))}$.`, { tol: 0.006 }); },
     () => { const n = R(4, 6), xs = Array.from({ length: n }, () => R(10, 40)), s = xs.reduce((a, b) => a + b, 0); return Q(`Egy hét ${n} napján ennyi percet tanult Dóri: ${xs.join(', ')}. Átlagosan hány percet tanult naponta? (2 tizedesjegyre)`, rnd(s / n, 2), M`$${s} : ${n} \approx ${tx(rnd(s / n, 2))}$ perc.`, { tol: 0.006 }); },
     () => { const n = R(3, 5), avg = R(3, 4), xs = Array.from({ length: n }, () => R(2, 5)), s = xs.reduce((a, b) => a + b, 0), need = avg * (n + 1) - s; if (need < 1 || need > 5) return Q(`Három szám átlaga ${avg * 2}. Mennyi az összegük?`, avg * 6, M`$3 \cdot ${avg * 2} = ${avg * 6}$.`); return Q(`Peti jegyei: ${xs.join(', ')}. Hányast kell kapnia a következő dolgozatra, hogy az átlaga pontosan ${avg} legyen?`, need, M`${n + 1} jegy összege $${n + 1} \cdot ${avg} = ${avg * (n + 1)}$ kell legyen, eddig ${s}, tehát $${need}$-öst kell kapnia.`); }]),
  L('Medián és módusz', '📍',
    M`<ul><li><b>Módusz:</b> a leggyakoribb adat.</li><li><b>Medián:</b> a nagyság szerint <b>sorba rendezett</b> adatok közül a középső. Páros darabszámnál a két középső átlaga.</li><li><b>Terjedelem:</b> legnagyobb − legkisebb.</li></ul>`
    + box(M`2, 3, 3, 5, 8, 9 → medián $= \frac{3 + 5}{2} = 4$, módusz = 3, terjedelem = 7`),
    [['Adatok: 7, 2, 9, 4, 4. Medián, módusz?', 'Sorba rendezve: 2, 4, 4, 7, 9 → medián 4, módusz 4.']],
    [() => { const n = pick1([5, 7, 9]), xs = Array.from({ length: n }, () => R(1, 20)), s = xs.slice().sort((a, b) => a - b); return Q(`Mennyi a mediánja ezeknek az adatoknak: ${xs.join(', ')}?`, s[(n - 1) / 2], `Sorba rendezve: ${s.join(', ')} → a középső (${(n + 1) / 2}.) adat: ${s[(n - 1) / 2]}.`); },
     () => { const n = pick1([4, 6, 8]), xs = Array.from({ length: n }, () => R(1, 20)), s = xs.slice().sort((a, b) => a - b), m = (s[n / 2 - 1] + s[n / 2]) / 2; return Q(`Mennyi a mediánja ezeknek az adatoknak: ${xs.join(', ')}?`, m, `Sorba rendezve: ${s.join(', ')} → a két középső átlaga: (${s[n / 2 - 1]} + ${s[n / 2]}) / 2 = ${fmt(m)}.`); },
     () => { const mo = R(1, 9); let xs = [mo, mo, mo]; while (xs.length < 8) { const v = R(1, 9); if (xs.filter(x => x === v).length < 2 && v !== mo) xs.push(v); } xs = shuffle(xs); return Q(`Mi a módusza ezeknek az adatoknak: ${xs.join(', ')}?`, mo, `A(z) ${mo} fordul elő a legtöbbször (3-szor).`); },
     () => { const xs = Array.from({ length: R(5, 8) }, () => R(-5, 30)); return Q(`Mennyi a terjedelme ezeknek a hőmérsékleti adatoknak (°C): ${xs.map(fmt).join('; ')}?`, Math.max(...xs) - Math.min(...xs), M`$${Math.max(...xs)} - ${signed(Math.min(...xs))} = ${Math.max(...xs) - Math.min(...xs)}$.`, { unit: '°C' }); }]),
  L('Diagramok olvasása', '📊',
    M`<p>Az <b>oszlopdiagram</b> az adatok nagyságát oszlopok magasságával mutatja. Mindig nézd meg a tengely <b>beosztását</b> és mértékegységét!</p><p>A <b>kördiagramon</b> a körcikk szöge arányos az adattal: egy adat szöge $= \frac{\text{adat}}{\text{összeg}} \cdot 360°$.</p>`,
    [['Egy osztályban 30 tanulóból 12 fiú. Kördiagramon mekkora szög tartozik a fiúkhoz?', M`$\frac{12}{30} \cdot 360° = 144°$.`]],
    [() => { const L2 = ['H', 'K', 'Sze', 'Cs', 'P'], v = L2.map(() => R(1, 9) * 2), i = R(0, 4); return Q(`A diagram egy könyvtár napi kölcsönzéseit mutatja. Hány könyvet kölcsönöztek összesen a héten?`, v.reduce((a, b) => a + b, 0), M`$${v.join(' + ')} = ${v.reduce((a, b) => a + b, 0)}$.`, { fig: bars(L2, v, { step: 2, showVals: false, max: 20 }) }); },
     () => { const L2 = ['jan', 'feb', 'márc', 'ápr', 'máj'], v = L2.map(() => R(2, 18)); const mx = Math.max(...v); const i = v.indexOf(mx); return MC(`Melyik hónapban volt a legtöbb esős nap?`, L2[i], L2.filter((x, k) => k !== i).slice(0, 3), `A(z) ${L2[i]} oszlopa a legmagasabb (${mx} nap).`, { fig: bars(L2, v, { step: 2, max: 20, showVals: true }) }); },
     () => { const tot = pick1([20, 24, 30, 36, 40, 60]), k = R(1, tot - 1); return Q(`Egy ${tot} fős csoportból ${k}-en járnak sportkörre. Kördiagramon hány fokos körcikk tartozik hozzájuk?`, k / tot * 360, M`$\frac{${k}}{${tot}} \cdot 360° = ${tx(k / tot * 360)}°$.`, { unit: '°' }); },
     () => { const vals = [R(2, 8), R(2, 8), R(2, 8), R(2, 8)], L2 = ['kutya', 'macska', 'hal', 'egyéb'], s = vals.reduce((a, b) => a + b, 0); const i = R(0, 3); return Q(`A kördiagram egy osztály kedvenc háziállatait mutatja (${L2.map((l, k) => l + ': ' + vals[k] + ' fő').join(', ')}). Az osztály hány százaléka választotta a(z) „${L2[i]}” választ? (1 tizedesjegyre)`, rnd(100 * vals[i] / s, 1), M`$\frac{${vals[i]}}{${s}} \cdot 100 \approx ${tx(rnd(100 * vals[i] / s, 1))}\%$.`, { unit: '%', tol: 0.051, fig: pie(L2, vals) }); }]),
  L('Esélyek: egyszerű valószínűség', '🎲',
    M`<p>Ha minden kimenetel egyformán esélyes (pl. szabályos kocka), akkor egy esemény valószínűsége:</p>`
    + box(M`$P = \frac{\text{kedvező esetek száma}}{\text{összes eset száma}}$, &nbsp; $0 \le P \le 1$`)
    + tip('A valószínűséget törtként (pl. 1/6), tizedes törtként vagy százalékban is megadhatjuk – itt törtet vagy tizedes törtet írj.'),
    [['Mekkora a valószínűsége, hogy kockadobásnál páros számot dobunk?', M`Kedvező: 2, 4, 6 → $\frac{3}{6} = \frac{1}{2}$.`]],
    [() => { const opts = [['páros számot', 3], ['5-nél nagyobb számot', 1], ['3-nál nagyobb számot', 3], ['prímszámot', 3], ['legalább 5-öt', 2], ['hárommal osztható számot', 2], ['1-est', 1]], o = pick1(opts); return Q(`Egy szabályos dobókockával dobunk. Mennyi a valószínűsége, hogy ${o[0]} dobunk?`, o[1] / 6, M`$\frac{${o[1]}}{6}${o[1] > 1 ? ' = ' + frT(o[1], 6) : ''}$.`, { tol: 0.002, ad: frS(o[1], 6) }); },
     () => { const p = R(2, 8), k = R(2, 8), z = R(1, 6), tot = p + k + z; return Q(`Egy dobozban ${p} piros, ${k} kék és ${z} zöld golyó van. Véletlenszerűen kihúzunk egyet. Mennyi a valószínűsége, hogy kék?`, k / tot, M`$\frac{${k}}{${tot}}$.`, { tol: 0.002, ad: frS(k, tot) }); },
     () => { const n = R(20, 40), k = R(1, n - 1); return Q(`Egy osztályba ${n} tanuló jár, közülük ${k} lány. Véletlenszerűen kisorsolnak egy tanulót. Mennyi a valószínűsége, hogy fiú?`, (n - k) / n, M`Fiúk száma $${n - k}$, így $P = \frac{${n - k}}{${n}}$.`, { tol: 0.002, ad: frS(n - k, n) }); },
     () => { const k = R(1, 9); return Q(`Az 1, 2, …, ${10 * k} számok közül véletlenszerűen választunk egyet. Mennyi a valószínűsége, hogy 10-zel osztható?`, k / (10 * k), M`$\frac{${k}}{${10 * k}} = \frac{1}{10}$.`, { tol: 0.002, ad: '1/10' }); }]),
] });

T({ id: 'fv0', lvl: 'A', t: 'Koordináták és függvények', sub: 'koordináta-rendszer, értéktáblázat, lineáris függvény', ic: '📈', col: ['#1565c0', '#42a5f5'], lessons: [
  L('A koordináta-rendszer', '🗺️',
    M`<p>Egy pont helyét két szám adja meg: $P(x;\,y)$. Az első az $x$ (vízszintes), a második az $y$ (függőleges) koordináta.</p><ul><li>I. síknegyed: $x > 0, y > 0$; II.: $x < 0, y > 0$; III.: $x < 0, y < 0$; IV.: $x > 0, y < 0$.</li><li>Két pont $A(x_1;y_1)$, $B(x_2;y_2)$ <b>felezőpontja</b>: $F\left(\frac{x_1+x_2}{2};\,\frac{y_1+y_2}{2}\right)$.</li></ul>`,
    [['Melyik síknegyedben van a P(−3; 2) pont?', 'x negatív, y pozitív → II. síknegyed.']],
    [() => { const x = RN(-5, 5), y = RN(-5, 5); return QF(`Olvasd le a P pont koordinátáit!`, [['x =', x], ['y =', y]], M`$P(${tx(x)};\,${tx(y)})$.`, { fig: plot({ xr: [-6, 6], yr: [-6, 6], pts: [{ x, y, lab: 'P' }], w: 300, h: 300 }) }); },
     () => { const x = RN(-9, 9), y = RN(-9, 9), q = x > 0 ? (y > 0 ? 'I.' : 'IV.') : (y > 0 ? 'II.' : 'III.'); return MC(`Melyik síknegyedben van a P(${fmt(x)}; ${fmt(y)}) pont?`, q, ['I.', 'II.', 'III.', 'IV.'], `x ${x > 0 ? 'pozitív' : 'negatív'}, y ${y > 0 ? 'pozitív' : 'negatív'} → ${q} síknegyed.`); },
     () => { const a = [RN(-8, 8), RN(-8, 8)], b = [RN(-8, 8), RN(-8, 8)]; return QF(`Add meg az A(${fmt(a[0])}; ${fmt(a[1])}) és B(${fmt(b[0])}; ${fmt(b[1])}) pontok felezőpontjának koordinátáit!`, [['x =', (a[0] + b[0]) / 2], ['y =', (a[1] + b[1]) / 2]], M`$F\left(\frac{${tx(a[0])} + ${signed(b[0])}}{2};\,\frac{${tx(a[1])} + ${signed(b[1])}}{2}\right) = F(${tx((a[0] + b[0]) / 2)};\,${tx((a[1] + b[1]) / 2)})$.`); }]),
  L('Függvény és értéktáblázat', '🧮',
    M`<p>A <b>függvény</b> egy hozzárendelés: minden $x$-hez pontosan egy $f(x)$ értéket rendel. Pl. $f(x) = 2x - 1$ esetén $f(3) = 2 \cdot 3 - 1 = 5$.</p><p>Az <b>értéktáblázat</b> néhány $x$-hez kiszámolt $f(x)$ értéket mutat; ezekből pontokat rajzolhatunk a koordináta-rendszerbe.</p>`,
    [[M`$f(x) = x^2 - 3$, mennyi $f(-2)$?`, M`$(-2)^2 - 3 = 4 - 3 = 1$.`]],
    [() => { const a = RN(-4, 4), b = R(-6, 6), x = RN(-5, 5); return Q(M`Legyen $f(x) = ${poly([a, b])}$. Mennyi $f(${tx(x)})$?`, a * x + b, M`$f(${tx(x)}) = ${tx(a)} \cdot ${signed(x)} ${plusC(b)} = ${tx(a * x + b)}$.`); },
     () => { const c = R(-5, 5), x = RN(-4, 4); return Q(M`Legyen $g(x) = x^2 ${plusC(c)}$. Mennyi $g(${tx(x)})$?`, x * x + c, M`$${signed(x)}^2 ${plusC(c)} = ${tx(x * x + c)}$.`); },
     () => { const a = RN(-4, 4), b = R(-6, 6), y = R(-10, 10) * 1; const x = (y - b) / a; if (!Number.isInteger(x)) { const xx = RN(-5, 5); return Q(M`Legyen $f(x) = ${poly([a, b])}$. Melyik $x$-re lesz $f(x) = ${tx(a * xx + b)}$?`, xx, M`$${poly([a, b])} = ${tx(a * xx + b)} \Rightarrow x = ${tx(xx)}$.`, { l: 'x =' }); } return Q(M`Legyen $f(x) = ${poly([a, b])}$. Melyik $x$-re lesz $f(x) = ${tx(y)}$?`, x, M`$${poly([a, b])} = ${tx(y)} \Rightarrow x = ${tx(x)}$.`, { l: 'x =' }); }]),
  L('A lineáris függvény', '📏',
    M`<p>Az $f(x) = mx + b$ alakú függvény grafikonja <b>egyenes</b>.</p><ul><li>$m$ a <b>meredekség</b>: ha $x$ 1-gyel nő, $f(x)$ ennyivel változik. $m > 0$: nő, $m < 0$: csökken.</li><li>$b$ a <b>tengelymetszet</b>: itt metszi az egyenes az $y$ tengelyt, a $(0;\,b)$ pontban.</li></ul>`
    + box(M`Két pontból: $m = \frac{y_2 - y_1}{x_2 - x_1}$`) + plot({ fns: [{ f: x => 0.5 * x + 1, lab: 'f(x) = 0,5x + 1' }], w: 300, h: 300 }),
    [[M`Mi az $f(x) = -2x + 3$ meredeksége és tengelymetszete?`, M`$m = -2$ (csökkenő), $b = 3$.`]],
    [() => { const m = RN(-3, 3), b = R(-4, 4); return QF(`Olvasd le a grafikonról az egyenes meredekségét (m) és tengelymetszetét (b)!`, [['m =', m], ['b =', b]], M`Az $y$ tengelyt $${tx(b)}$-nél metszi, és 1 lépés jobbra ${m > 0 ? m + ' lépés fel' : -m + ' lépés le'}: $f(x) = ${poly([m, b])}$.`, { fig: plot({ fns: [x => m * x + b], w: 300, h: 300, pts: [{ x: 0, y: b }] }) }); },
     () => { const m = RN(-4, 4), b = R(-5, 5); return MC(M`Melyik állítás igaz az $f(x) = ${poly([m, b])}$ függvényre?`, m > 0 ? 'szigorúan monoton nő' : 'szigorúan monoton csökken', [m > 0 ? 'szigorúan monoton csökken' : 'szigorúan monoton nő', 'konstans', 'a grafikonja parabola'], M`A meredekség $${tx(m)}$, ami ${m > 0 ? 'pozitív, tehát nő' : 'negatív, tehát csökken'}.`); },
     () => { const x1 = R(-4, 1), x2 = x1 + R(1, 4), m = RN(-3, 3), b = R(-4, 4), y1 = m * x1 + b, y2 = m * x2 + b; return Q(`Egy egyenes átmegy az A(${fmt(x1)}; ${fmt(y1)}) és B(${fmt(x2)}; ${fmt(y2)}) pontokon. Mekkora a meredeksége?`, m, M`$m = \frac{${tx(y2)} - ${signed(y1)}}{${tx(x2)} - ${signed(x1)}} = \frac{${tx(y2 - y1)}}{${x2 - x1}} = ${tx(m)}$.`, { l: 'm =' }); }]),
  L('Zérushely, metszéspontok', '🎯',
    M`<p>A függvény <b>zérushelye</b> az az $x$, ahol $f(x) = 0$ – itt metszi a grafikon az $x$ tengelyt.</p>`
    + box(M`$f(x) = 2x - 6 = 0 \Rightarrow x = 3$ &nbsp; (az $x$ tengelyt a $(3;\,0)$ pontban metszi)`)
    + tip('Két egyenes metszéspontját úgy kapod, hogy a két kifejezést egyenlővé teszed.'),
    [[M`Hol metszi egymást $y = x + 1$ és $y = -x + 5$?`, M`$x + 1 = -x + 5 \Rightarrow x = 2$, $y = 3$: $M(2;\,3)$.`]],
    [() => { const z = RN(-6, 6), m = RN(-4, 4); return Q(M`Hol van az $f(x) = ${poly([m, -m * z])}$ függvény zérushelye?`, z, M`$${poly([m, -m * z])} = 0 \Rightarrow x = ${tx(z)}$.`, { l: 'x =' }); },
     () => { const x = RN(-4, 4), y = R(-4, 4); let m1, m2; do { m1 = RN(-3, 3); m2 = RN(-3, 3); } while (m1 === m2); const b1 = y - m1 * x, b2 = y - m2 * x; return QF(M`Add meg az $y = ${poly([m1, b1])}$ és az $y = ${poly([m2, b2])}$ egyenesek metszéspontját!`, [['x =', x], ['y =', y]], M`$${poly([m1, b1])} = ${poly([m2, b2])} \Rightarrow ${tx(m1 - m2)}x = ${tx(b2 - b1)} \Rightarrow x = ${tx(x)}$, $y = ${tx(y)}$.`, { fig: plot({ fns: [x2 => m1 * x2 + b1, x2 => m2 * x2 + b2], w: 300, h: 300, xr: [-7, 7], yr: [-7, 7] }) }); },
     () => { const m = RN(-3, 3), b = R(-5, 5); return Q(M`Hol metszi az $f(x) = ${poly([m, b])}$ grafikonja az $y$ tengelyt? (Add meg az $y$ koordinátát.)`, b, M`$x = 0$-nál $f(0) = ${tx(b)}$.`, { l: 'y =' }); }]),
] });

EXAMS.push({ id: 'vizsga-a', lvl: 'A', ic: '🌱', t: 'Alapozó próbaérettségi', sub: '9–10. osztályos alapok · 16 feladat · 90 perc', time: 90,
  parts: [{ t: 'Alapfeladatok', note: 'Minden feladatot oldj meg. A végeredményt írd be; a megoldásokat beadás után látod.', tasks: [
    ['szam-1', 2], ['szam-2', 2], ['szam-3', 3], ['szam-5', 2], ['szazalek-2', 3], ['szazalek-3', 3], ['szazalek-4', 2], ['algebra0-2', 3], ['algebra0-3', 4], ['algebra0-4', 4], ['geo0-1', 2], ['geo0-2', 3], ['geo0-4', 4], ['stat0-2', 3], ['stat0-4', 3], ['fv0-3', 4]] }] });
