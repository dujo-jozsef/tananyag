// A Kódcsengő JavaScript-változata: leckék, megoldások és a futtató. A történet, a kérdések és a pályák a ../kodcsengo/ mappából jönnek.
{
const LOG=x=>`console.log(${x});`;
const ANYAG={
matek:{tema:'Kiírás, változók, műveletek',lecke:[
  ['Kiírás','A `console.log()` írja ki az eredményt. Szöveg idézőjelbe kerül, szám nem. Az utasítás végére pontosvesszőt teszünk.','console.log("Szia!");\nconsole.log(3 + 4);'],
  ['Változó','A `let` készít új változót: egy felcímkézett dobozt, amelynek a nevével később előveheted az értékét.','let kor = 15;\nconsole.log(kor + 1);'],
  ['Műveletek','`+ - *` a szokásos, `%` a maradék, `**` a hatvány. A `/` tizedes törtet is adhat, a `Math.floor()` lefelé kerekíti.','console.log(17 / 5);              // 3.4\nconsole.log(Math.floor(17 / 5));  // 3\nconsole.log(17 % 5);              // 2']],
 f:[{sol:LOG('2 * (a + b)'),h:['A kerület a négy oldal összege: kétszer a két oldal összege.','A zárójel fontos: `2 * (a + b)`. Tedd bele egy `console.log()`-ba.'],why:'A zárójel miatt előbb az összeadás történik meg. Zárójel nélkül csak az `a` duplázódna.'},
  {sol:LOG('Math.floor(cukorka / gyerek)')+'\n'+LOG('cukorka % gyerek'),h:['Két művelet kell: a lefelé kerekített osztás és a maradék.','`Math.floor(cukorka / gyerek)` és `cukorka % gyerek`. Két `console.log()` két sort ír.'],why:'A `29 / 6` JavaScriptben 4,83..., ezért kell a `Math.floor()`. A `%` a maradékot adja.'},
  {sol:LOG('n ** 2, n ** 3'),h:['A hatványozás jele két csillag: `**`.','A `console.log()`-ban vesszővel több értéket is felsorolhatsz, közéjük szóköz kerül.'],why:'A `console.log(x, y)` egy sorba írja a két értéket, és magától szóközt tesz közéjük.'},
  {sol:LOG('"A harmadik szög:", 180 - alfa - beta, "fok"'),h:['A háromszög belső szögeinek összege 180 fok.','Vesszővel keverheted a szöveget és a számolást: `console.log("szöveg:", számolás, "fok")`.'],why:'Az idézőjelben lévő rész betűről betűre kiíródik, a képletet viszont kiszámolja a gép.'}]},
kemia:{tema:'Elágazás: if, else if, else',lecke:[
  ['Ha ... akkor','Az `if` után zárójelben áll a feltétel. Ami a kapcsos zárójelek között van, csak akkor fut le, ha a feltétel igaz.','let fok = 35;\nif (fok > 30) {\n    console.log("meleg");\n}'],
  ['Több lehetőség','Az `else if` újabb feltétel, az `else` minden más eset. Csak az első igaz ág fut le.','let ho = 12;\nif (ho > 30) {\n    console.log("meleg");\n} else if (ho > 10) {\n    console.log("kellemes");\n} else {\n    console.log("hideg");\n}'],
  ['Összehasonlítás','`<  >  <=  >=` ismerős. Egyenlő: `===`, nem egyenlő: `!==`. Egyetlen `=` értéket ad!','let x = 5;              // értékadás\nconsole.log(x === 5);   // true']],
 f:[{sol:LOG('mol * (2 * H + O)'),h:['Egy mol vízben két mol hidrogénatom és egy mol oxigénatom van.','Egy mol tömege `2 * H + O`. Ezt szorozd meg a `mol` értékével.']},
  {start:'if (ph < 7) {\n    console.log("savas");\n}',sol:'if (ph < 7) {\n    console.log("savas");\n} else if (ph === 7) {\n    console.log("semleges");\n} else {\n    console.log("lúgos");\n}',h:['Az első eset kész. Folytasd `else if`-fel, majd `else`-szel.','Egyenlőséget három egyenlőségjellel vizsgálsz: `else if (ph === 7)`']},
  {sol:'if (fok < 0) {\n    console.log("szilárd");\n} else if (fok < 100) {\n    console.log("folyékony");\n} else {\n    console.log("légnemű");\n}',h:['Három ág kell: `if`, `else if`, `else`. Kezdd a leghidegebbel.','Az `else if (fok < 100)` ágba csak az jut el, ami már nem 0 alatti.']},
  {sol:'let neutron = tomegszam - rendszam;\nconsole.log(neutron);\nif (neutron === rendszam) {\n    console.log("egyenlő");\n} else {\n    console.log("eltérő");\n}',h:['Előbb számold ki a `neutron` változót (`let`), és írd ki.','Utána: `if (neutron === rendszam)` és egy `else` ág.']}]},
magyar:{tema:'Szövegek kezelése',lecke:[
  ['Betűk sorszáma','A szöveg betűit 0-tól számozzuk, ezért az utolsó sorszáma eggyel kisebb a hossznál.','let szo = "iskola";\nconsole.log(szo[0]);               // i\nconsole.log(szo[szo.length - 1]);  // a'],
  ['Hossz és átalakítás','A `.length` a betűk száma (zárójel nélkül!). A `.toUpperCase()` nagybetűssé tesz.','console.log("iskola".length);         // 6\nconsole.log("iskola".toUpperCase());  // ISKOLA'],
  ['Vizsgálat és darabolás','A `.startsWith()` megnézi, mivel kezdődik a szöveg. A `.split(" ")` a szóközöknél szavakra vágja.','console.log("kisautó".startsWith("kis"));\nconsole.log("jó reggelt".split(" "));']],
 f:[{sol:LOG('szo[0], szo[szo.length - 1]'),h:['Az első betű sorszáma 0, nem 1.','Az utolsó betű sorszáma `szo.length - 1`.'],why:'Egy 4 betűs szó sorszámai 0, 1, 2, 3, ezért kell a hosszból egyet levonni.'},
  {sol:LOG('cim.length')+'\n'+LOG('cim.toUpperCase()'),h:['A hossz: `cim.length`.','A nagybetűs változat: `cim.toUpperCase()`. Itt kell a zárójel!'],why:'A `length` tulajdonság, ezért nincs zárójele. A `toUpperCase()` művelet, ezért van.'},
  {sol:'if (ige.startsWith("meg")) {\n    console.log("meg igekötős");\n} else {\n    console.log("más");\n}',h:['A `.startsWith("meg")` igazat vagy hamisat ad. Mehet az `if` zárójelébe.','`if (ige.startsWith("meg"))` és utána egy `else` ág.']},
  {sol:LOG('mondat.split(" ").length'),h:['A `mondat.split(" ")` egy tömböt ad a szavakkal.','A tömb hosszát is a `.length` adja meg: `mondat.split(" ").length`.'],why:'Balról jobbra olvasd: előbb szavakra vágunk, aztán megszámoljuk a darabokat.'}]},
tori:{tema:'Összetett feltételek, tömbök',lecke:[
  ['És, vagy','Az `&&` (és) akkor igaz, ha mindkét feltétel az, a `||` (vagy) akkor, ha legalább az egyik.','let ev = 1050;\nif (ev >= 1001 && ev <= 1100) {\n    console.log("11. század");\n}'],
  ['Számok között','A `1000 <= x < 1100` alak JavaScriptben hibás eredményt ad! Két feltétel kell, `&&` jellel.','let x = 1050;\nconsole.log(x >= 1000 && x < 1100);  // true'],
  ['Tömb','A tömb több értéket tárol sorban. Ugyanúgy sorszámozzuk, mint a szöveg betűit.','let varak = ["Eger", "Buda", "Szeged"];\nconsole.log(varak[0]);      // Eger\nconsole.log(varak.length);  // 3']],
 f:[{sol:LOG('veg - kezdet, "évig tartott"'),h:['A nagyobb évszámból vond ki a kisebbet.','`console.log(veg - kezdet, "évig tartott")`: vessző a számolás és a szöveg között.'],why:'A megjegyzés (`//`) az embernek szól, a gép átugorja.'},
  {sol:LOG('Math.floor((ev - 1) / 100) + 1'),h:['Az `ev / 100` egész része plusz egy majdnem jó, csak a kerek százasoknál téved.','Vonj ki előbb egyet: `Math.floor((ev - 1) / 100) + 1`.']},
  {sol:'if (ev >= 476 && ev < 1492) {\n    console.log("középkor");\n} else {\n    console.log("más kor");\n}',h:['Két feltételnek kell egyszerre teljesülnie.','`if (ev >= 476 && ev < 1492)`'],why:'A határokon dől el a pontosság: a `>=` beleveszi a 476-ot, a `<` kihagyja az 1492-t.'},
  {sol:LOG('kiralyok[0]')+'\n'+LOG('kiralyok[kiralyok.length - 1]')+'\n'+LOG('kiralyok.length'),h:['A tömb elemeit is 0-tól számozzuk.','`kiralyok[0]`, `kiralyok[kiralyok.length - 1]` és `kiralyok.length`.'],why:'A tömb és a szöveg sok mindenben egyforma: sorszám, `length`. Amit az egyiknél megtanultál, a másiknál is jó.'}]},
biosz:{tema:'Ismétlés: for ciklus',lecke:[
  ['Ismétlés','A `for` fejében három rész van: honnan indulunk, meddig megyünk, mennyivel lépünk. Az `i++` eggyel növel.','for (let i = 0; i < 3; i++) {\n    console.log("kelj fel!");\n}'],
  ['Végigmenni valamin','A `for ... of` végigmegy egy szöveg betűin vagy egy tömb elemein.','for (const betu of "DNS") {\n    console.log(betu);\n}'],
  ['Gyűjtés','Kell egy változó a ciklus előtt. A ciklusban növeled, utána kiírod.','let db = 0;\nfor (const betu of "banán") {\n    if (betu === "n") {\n        db++;\n    }\n}\nconsole.log(db);   // 2']],
 f:[{start:'let sejt = 1;\nfor (let i = 0; i < kor; i++) {\n    \n}',sol:'let sejt = 1;\nfor (let i = 0; i < kor; i++) {\n    sejt = sejt * 2;\n    console.log(sejt);\n}',h:['A ciklusban két dolog történik: duplázás, aztán kiírás.','`sejt = sejt * 2;`, alatta: `console.log(sejt);`. Mindkettő a kapcsos zárójelek közé kerül.']},
  {start:'let db = 0;\n',sol:'let db = 0;\nfor (const b of dns) {\n    if (b === "G") {\n        db++;\n    }\n}\nconsole.log(db);',h:['Menj végig a betűkön: `for (const b of dns)`','A ciklusban: `if (b === "G")`, azon belül `db++`. A kiírás a ciklus záró kapcsos zárójele után jön.'],why:'Ha a kiírás a cikluson belül lenne, minden betűnél írna. A `db++` ugyanaz, mint a `db = db + 1`.'},
  {start:'let par = "";\n',sol:'let par = "";\nfor (const b of dns) {\n    if (b === "A") {\n        par = par + "T";\n    } else if (b === "T") {\n        par = par + "A";\n    } else if (b === "G") {\n        par = par + "C";\n    } else {\n        par = par + "G";\n    }\n}\nconsole.log(par);',h:['Ciklus kell a betűkre, benne négy eset: A, T, G és C.','Minden ágban a párját told hozzá: `par = par + "T"`. A végén, a cikluson kívül: `console.log(par)`.']},
  {sol:'let osszeg = 0;\nfor (const p of pulzus) {\n    osszeg = osszeg + p;\n}\nconsole.log(osszeg / pulzus.length);',h:['Átlag = összeg osztva a darabszámmal.','Gyűjtsd össze egy `osszeg` változóba, majd `osszeg / pulzus.length`.'],why:'A darabszámot a `length` adja, így bármilyen hosszú tömbre jó.'}]},
foldrajz:{tema:'Tömbök feldolgozása',lecke:[
  ['Legnagyobb, legkisebb','A `Math.max()` a legnagyobbat, a `Math.min()` a legkisebbet adja. A tömb elé három pont kell: ez kibontja az elemeit.','let t = [4, 9, 2];\nconsole.log(Math.max(...t), Math.min(...t));'],
  ['Szűrés','Ciklus és elágazás együtt: csak azzal foglalkozol, ami megfelel.','for (const x of [4, 9, 2]) {\n    if (x > 3) {\n        console.log(x);\n    }\n}'],
  ['Hányadik?','Az `.indexOf()` megmondja egy elem sorszámát.','let napok = ["H", "K", "Sze"];\nconsole.log(napok.indexOf("K"));   // 1']],
 f:[{sol:LOG('Math.max(...magassag)')+'\n'+LOG('Math.min(...magassag)'),h:['Két beépített függvény elég: `Math.max()` és `Math.min()`.','`console.log(Math.max(...magassag))`. A három pont kibontja a tömböt.'],why:'Az első adatok között a Kékes (1014 m) a legmagasabb. A három pont nélkül `NaN` lenne az eredmény.'},
  {sol:LOG('Math.max(...homerseklet) - Math.min(...homerseklet)'),h:['A hőingás a legnagyobb és a legkisebb érték különbsége.','A `Math.max(...)` és a `Math.min(...)` eredményével rögtön számolhatsz is.'],why:'9 − (−3) = 12. A negatív számokkal a gép magától helyesen bánik.'},
  {sol:'let db = 0;\nfor (const n of nepesseg) {\n    if (n > 100000) {\n        db++;\n    }\n}\nconsole.log(db);',h:['Számláló kell: `let db = 0;` a ciklus előtt.','`for (const n of nepesseg)`, benne `if (n > 100000)`, benne `db++`. Kiírás a végén.']},
  {sol:'let legtobb = Math.max(...csapadek);\nlet hely = csapadek.indexOf(legtobb);\nconsole.log(honap[hely]);',h:['Keresd meg a legnagyobb értéket, majd azt, hányadik helyen áll.','`let hely = csapadek.indexOf(legtobb);`, és utána `honap[hely]`.'],why:'A közös sorszám köti össze a két tömböt: az egyikben megkeresed, a másikban felhasználod.'}]},
fizika:{tema:'Saját függvények',lecke:[
  ['Függvény','A `function` egy saját parancsot készít. A zárójelben kapja az adatokat, a `return` adja vissza az eredményt.','function dupla(x) {\n    return x * 2;\n}\nconsole.log(dupla(4));    // 8'],
  ['Használat','A nevével hívod meg. Többször is, más-más adattal.','function terulet(a, b) {\n    return a * b;\n}\nconsole.log(terulet(3, 4), terulet(5, 5));'],
  ['Nem kiírás!','A `return` visszaadja az értéket, a `console.log` csak kiírja. Ezeken a feladatokon `return` kell, a kiírást a játék végzi.','function osszeg(a, b) {\n    return a + b;\n}']],
 f:[{start:'function sebesseg(s, t) {\n    \n}',sol:'function sebesseg(s, t) {\n    return s / t;\n}',h:['A sebesség az út és az idő hányadosa.','`return s / t;` a kapcsos zárójelek között.']},
  {sol:'function ellenallas(u, i) {\n    return u / i;\n}',h:['R = U / I','A fejléc: `function ellenallas(u, i) {`']},
  {sol:'function energia(m, v) {\n    return m * v ** 2 / 2;\n}',h:['A négyzet: `v ** 2`.','`return m * v ** 2 / 2;`']},
  {sol:'function gyorshajto(ut, ido, hatar) {\n    let v = ut / ido;\n    if (v > hatar) {\n        return "lassíts";\n    } else {\n        return "rendben";\n    }\n}',start:'function gyorshajto(ut, ido, hatar) {\n    \n}',h:['Előbb a sebesség: `let v = ut / ido;`. Utána elágazás.','`if (v > hatar)` alatt `return "lassíts";`, az `else` alatt `return "rendben";`.']}]},
info:{tema:'while ciklus, érettségi típusú feladat',lecke:[
  ['Amíg ...','A `while` addig ismétel, amíg a feltétel igaz. Mindig legyen benne valami, ami közelebb visz a végéhez!','let n = 3;\nwhile (n > 0) {\n    console.log(n);\n    n = n - 1;\n}'],
  ['Szövegből szám','A `Number()` számmá alakít. Enélkül a `+` egymás mellé írná a jegyeket!','console.log("5" + 1);          // 51\nconsole.log(Number("5") + 1);  // 6'],
  ['Összetett sor','A `.split(";")` a pontosvesszőknél vágja szét a szöveget. Az érettségi adatfájljai is ilyenek.','let reszek = "Anna;5".split(";");\nconsole.log(reszek[0]);          // Anna\nconsole.log(Number(reszek[1]));  // 5']],
 f:[{start:'while (n > 0) {\n    \n}',sol:'while (n > 0) {\n    console.log(n);\n    n = n - 1;\n}\nconsole.log("Csengetés!");',h:['A ciklusban írd ki `n`-et, aztán csökkentsd eggyel.','`n = n - 1;` nélkül sosem áll meg. A `Csengetés!` a záró kapcsos zárójel után jön.']},
  {start:'let kettes = "";\n',sol:'let kettes = "";\nwhile (szam > 0) {\n    kettes = szam % 2 + kettes;\n    szam = Math.floor(szam / 2);\n}\nconsole.log(kettes);',h:['Oszd mindig 2-vel, és gyűjtsd a maradékokat a szöveg elejére.','`kettes = szam % 2 + kettes;`, majd `szam = Math.floor(szam / 2);`. A végén kiírás.'],why:'Az első maradék az utolsó számjegy, ezért kerül az új mindig az elejére. Szám és szöveg között a `+` összefűz.'},
  {start:'let vanSzam = false;\n',sol:'let vanSzam = false;\nfor (const k of jelszo) {\n    if (k >= "0" && k <= "9") {\n        vanSzam = true;\n    }\n}\nif (jelszo.length >= 8 && vanSzam) {\n    console.log("erős");\n} else {\n    console.log("gyenge");\n}',h:['Menj végig a karaktereken. Ha `k >= "0" && k <= "9"`, akkor `vanSzam = true;`.','A végén: `if (jelszo.length >= 8 && vanSzam)`']},
  {start:'let osszeg = 0;\nlet legjobb = 0;\nlet nev = "";\n',sol:'let osszeg = 0;\nlet legjobb = 0;\nlet nev = "";\nfor (const sor of adatok) {\n    let reszek = sor.split(";");\n    let jegy = Number(reszek[1]);\n    osszeg = osszeg + jegy;\n    if (jegy > legjobb) {\n        legjobb = jegy;\n        nev = reszek[0];\n    }\n}\nconsole.log("Átlag:", osszeg / adatok.length);\nconsole.log("Legjobb:", nev);',h:['Menj végig a sorokon, vágd szét őket (`split(";")`), és a jegyet alakítsd számmá (`Number`).','Add az összeghez, és ha `jegy > legjobb`, jegyezd meg a jegyet és a nevet. A ciklus után két kiírás.']}]}};
for(const t of TERMEK){const a=ANYAG[t.id];t.tema=a.tema;t.lecke=a.lecke;t.f.forEach((f,i)=>{f.q=f.q.replace(/\blista\b/g,'tömb').replace('Átlag: 4.0','Átlag: 4');f.start='';Object.assign(f,a.f[i]);
  f.pre=f.pre?.map(p=>p.split('\n').map(s=>s.replace(/^(\w+) = (.*?)(\s+#\s*(.*))?$/,(m,n,e,_,k)=>`let ${n} = ${e};${k?'   // '+k:''}`)).join('\n'));f.post=f.post?.map(p=>p.replace(/^print\((.*)\)$/,'console.log($1);'))})}

const ELO='"use strict";(()=>{let h=0;const f=(x,b)=>Array.isArray(x)?"["+x.map(y=>f(y,1)).join(", ")+"]":typeof x==="string"?(b?JSON.stringify(x):x):x&&typeof x==="object"?JSON.stringify(x):String(x);self.console={log(...a){const s=a.map(x=>f(x)).join(" ")+"\\n";h+=s.length;if(h>8000){postMessage({sok:1});for(;;);}postMessage({s})}}})();\n';
const futtat=kod=>new Promise(kesz=>{let ki='',w,url;const veg=r=>{clearTimeout(ido);w?.terminate();URL.revokeObjectURL(url);kesz({ki,...r})};
  const ido=setTimeout(()=>veg({e:{uz:'IDO',sor:0}}),2500);
  try{url=URL.createObjectURL(new Blob([ELO+kod+'\n;postMessage({kesz:1})'],{type:'text/javascript'}));w=new Worker(url)}catch(e){return veg({hiba:'Ez a böngésző nem engedi futtatni a kódot.'})}
  w.onmessage=({data:d})=>{if(d.s!=null)ki+=d.s;else if(d.sok)veg({e:{uz:'IDO',sor:0}});else veg({})};w.onerror=e=>{e.preventDefault();veg({e:{uz:e.message||'',sor:(e.lineno||1)-1}})}});
const HIBAK=[[/^IDO$/,'A program nem áll meg. Nézd meg, hogy a ciklus feltétele egyszer hamis lesz-e!'],
  [/(?:variable: |ReferenceError: )(\w+)/,m=>m[1]==='print'||m[1]==='Console'?'JavaScriptben a kiírás `console.log(...)`, csupa kisbetűvel.':`Ezt a nevet nem ismeri a JavaScript: \`${m[1]}\`. Elírtad, lemaradt az idézőjel, vagy hiányzik előle a \`let\`?`],
  [/already been declared|twice|redeclaration/i,'Ez a változó már létezik. A `let` csak az első alkalommal kell, utána elég a neve.'],
  [/constant|readonly/i,'A `const` változó nem kaphat új értéket. Használj `let`-et!'],
  [/is not a function/,'Ezt nem lehet függvényként meghívni. Elírtad a nevét, vagy hiányzik egy szorzásjel a zárójel elől?'],
  [/of undefined|of null|not an object/,'Itt nincs érték (`undefined`). Létezik az a sorszám vagy változó, amit használsz?'],
  [/not iterable/,'Ezen nem lehet végigmenni ciklussal: csak szövegen vagy tömbön.'],
  [/end of (input|script)|missing \} |Unexpected EOF/i,'Hiányzik egy záró kapcsos zárójel `}` vagy egy zárójel `)` a program végéről.'],
  [/missing \)/,'Hiányzik egy záró zárójel, vagy két érték közül egy vessző vagy műveleti jel.'],
  [/left-hand side|Left side/i,'Az `=` bal oldalán változónak kell állnia. Összehasonlítani `===` jellel lehet.'],
  [/Invalid or unexpected|unterminated|EOF/i,'Hiányzik egy záró idézőjel, vagy olyan jel van itt, amit a JavaScript nem ismer.'],
  [/Syntax/,'Ezt a sort nem érti a JavaScript. Hiányzik egy zárójel, idézőjel, vessző vagy műveleti jel?']];
const tanacs=kod=>{const s=kod.split('\n');for(let i=0;i<s.length;i++){const x=s[i].replace(/\/\/.*/,'').replace(/"[^"]*"|'[^']*'/g,'""'),n=`${i+1}. sor: `;let m;
  if(m=x.match(/^\s*(?:let\s+)?([A-Za-z_]\w*)\s*===?/))return n+`az \`===\` összehasonlít. Ha a \`${m[1]}\` változónak értéket adsz, egyetlen \`=\` jel kell.`;
  if(m=x.match(/(^|[^\w.])(\d+)\s*\(/))return n+`a \`${m[2]}\` és a zárójel közül hiányzik a szorzásjel: \`${m[2]} * (\`.`;
  if(/\belif\b/.test(x))return n+'JavaScriptben `elif` helyett `else if` kell.';
  if(/^\s*(\}\s*)?(else )?(if|while|for)\b\s*[^\s(]/.test(x))return n+'a feltételt zárójelbe kell tenni: `if (feltétel) {`.';
  if(/\b(if|while)\s*\([^=<>!]*[^=<>!]=[^=]/.test(x))return n+'feltételben az egyenlőséget `===` vizsgálja, nem egyetlen `=`.'}return''};
window.NYELV={id:'js',nev:'JavaScript',kulcs:'kodcsengo-js1',nyit:/\{\s*$/,futtat,tanacs,
  zar:(k,s)=>/\{\s*$/.test(s)&&k.value.split('{').length>k.value.split('}').length?'\n'+s.match(/^ */)[0]+'}':'',
  hiba:(e,elt,kod)=>{const t=e.uz==='IDO'?'':tanacs(kod);if(t)return t+'\u0000'+e.uz.replace(/^Uncaught /,'');const h=HIBAK.find(r=>r[0].test(e.uz)),l=e.sor-elt,m=h&&(typeof h[1]==='string'?h[1]:h[1](e.uz.match(h[0])));return(l>0&&l<=kod.split('\n').length?l+'. sor: ':'')+(m||'Hiba történt.')+'\u0000'+(e.uz==='IDO'?'':e.uz.replace(/^Uncaught /,''))},
  kimenet:(ki,kod)=>/\bNaN\b/.test(ki||'')?'A `NaN` azt jelzi, hogy olyasmivel számoltál, ami nem szám.':/\bundefined\b/.test(ki||'')?'Az `undefined` azt jelzi, hogy nincs ott érték: rossz sorszám, elírt név vagy hiányzó `return`?':tanacs(kod)};
}
