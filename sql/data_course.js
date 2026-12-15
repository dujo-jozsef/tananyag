// ===== KURZUS TARTALOM =====
const K = '<span class="lvl k">KÖZÉPSZINT</span>';
const E = '<span class="lvl e">EMELT</span>';
const KE = '<span class="lvl k">KÖZÉPSZINT</span><span class="lvl e">EMELT</span>';

const MODULES = [
// ---------------------------------------------------------------- 1
{
  id: "m1", n: 1, icon: "🗄️", title: "Alapfogalmak", lvl: "K", db: "iskola",
  goal: "Megérted, mi az adatbázis, a tábla, a rekord, a mező és a kulcs.",
  lesson: `
<h2>Mi az adatbázis? ${KE}</h2>
<p>Az <b>adatbázis</b> egymással összefüggő adatok rendezett gyűjteménye. Az adatbázis-kezelő program (pl. <b>MySQL / MariaDB</b>, Access, LibreOffice Base) tárolja, és lekérdezéseket futtat rajta. A lekérdezések nyelve az <b>SQL</b> (Structured Query Language – strukturált lekérdező nyelv).</p>
<p>A <b>relációs adatbázisban</b> az adatok <b>táblákban</b> vannak. Gondolj egy táblázatkezelő munkalapra, de szigorúbb szabályokkal:</p>
<div class="diagram" data-d="anatomy"></div>
<ul>
<li><b>Tábla (reláció)</b>: egy egyedtípus adatai, pl. <code>diakok</code>.</li>
<li><b>Rekord (sor)</b>: egy konkrét egyed, pl. Kovács Anna összes adata.</li>
<li><b>Mező (oszlop, attribútum)</b>: egy tulajdonság, pl. <code>varos</code>. Minden mezőnek van <b>típusa</b>.</li>
<li><b>Mezőérték</b>: egy cella tartalma, pl. <code>'Szeged'</code>.</li>
</ul>
<h3>Adattípusok ${KE}</h3>
<table class="info"><tr><th>Típus</th><th>Mit tárol?</th><th>Példa</th></tr>
<tr><td><code>INT</code></td><td>egész szám</td><td>2010</td></tr>
<tr><td><code>DECIMAL / FLOAT</code></td><td>tört szám</td><td>4.5</td></tr>
<tr><td><code>VARCHAR(n)</code></td><td>szöveg legfeljebb n karakterrel</td><td>'Kovács Anna'</td></tr>
<tr><td><code>DATE</code></td><td>dátum</td><td>'2025-05-13'</td></tr>
<tr><td><code>BOOLEAN</code></td><td>logikai (igaz/hamis)</td><td>TRUE</td></tr></table>
<p class="note">💡 A szöveget és a dátumot SQL-ben <b>aposztrófok</b> közé írjuk: <code>'Szeged'</code>. A számokat nem.</p>
<h3>Kulcsok ${KE}</h3>
<p>Az <b>elsődleges kulcs (PRIMARY KEY, PK)</b> olyan mező, amely minden rekordot egyértelműen azonosít – nem lehet két egyforma, és nem lehet üres. Nálunk ez mindig az <code>id</code>.</p>
<p>Az <b>idegen kulcs (FOREIGN KEY, FK)</b> egy másik tábla elsődleges kulcsára mutat. A <code>jegyek.diakid</code> megmondja, melyik diák kapta a jegyet. Így kapcsolódik össze a két tábla:</p>
<div class="diagram" data-d="er:iskola"></div>
<h3>Kapcsolatok típusai ${E}</h3>
<ul>
<li><b>1:1</b> – egy diáknak egy diákigazolványa van.</li>
<li><b>1:N</b> – egy diáknak sok jegye lehet, de egy jegy egy diákhoz tartozik. (leggyakoribb!)</li>
<li><b>N:M</b> – egy olvasó sok könyvet kölcsönözhet, egy könyvet sok olvasó. Ezt egy <b>kapcsolótáblával</b> oldjuk meg (<code>kolcsonzes</code>):</li>
</ul>
<div class="diagram" data-d="er:konyvtar"></div>
<h3>Miért nem egy nagy táblázat? – redundancia ${E}</h3>
<p>Ha minden jegy mellé újra beírnánk a diák nevét, városát, osztályát, akkor az adat <b>ismétlődne (redundancia)</b>. Ha Anna elköltözik, sok helyen kellene javítani – és ha egy helyen elfelejtjük, ellentmondás keletkezik (<b>módosítási anomália</b>). Ezért bontjuk az adatokat több táblára (<b>normalizálás</b>): minden adatot <i>egyszer</i> tárolunk, és kulcsokkal kötjük össze.</p>
<h3>Az első lekérdezés</h3>
<p>A legegyszerűbb SQL-lekérdezés egy tábla minden sorát és oszlopát kiírja. A <code>*</code> jelentése: „minden oszlop”.</p>
<pre class="ex" data-db="iskola">SELECT * FROM diakok;</pre>
<p class="note">🎓 <b>Érettségin:</b> középszinten az adatbázis-feladat 15 pont (30 perc), emelt szinten 35 pont (70 perc). Emelt szinten <b>csak SQL-lel</b> dolgozhatsz (MySQL/MariaDB, phpMyAdmin), középszinten használhatod a lekérdezéstervező rácsot is – de az SQL ott is működik, és gyorsabb.</p>
`,
  ex: [
    { id:"m1e1", lvl:"K", db:"iskola", title:"Első lekérdezés",
      task:"Írasd ki a <code>diakok</code> tábla összes adatát (minden sort, minden oszlopot)!",
      sol:"SELECT * FROM diakok", ord:false,
      hints:["Az SQL-lekérdezés mindig a SELECT szóval kezdődik.","A „minden oszlop” jele a csillag: *","Szerkezet: SELECT * FROM táblanév"],
      struct:"Ez még nem tartalmaz vezérlési szerkezetet: olyan, mint egy <b>ciklus, amely minden elemet kiír</b> (bejárás). <code>for sor in diakok: print(sor)</code>",
      alt:"Felsorolhatnád az összes oszlopot is: <code>SELECT id, nev, osztaly, ... FROM diakok</code>. Érettségin általában <b>csak a kért mezőket</b> kell megjeleníteni, a <code>*</code> ott gyakran pontlevonást ér!" },
    { id:"m1e2", lvl:"K", db:"iskola", title:"A jegyek tábla",
      task:"Nézd meg a <code>jegyek</code> tábla teljes tartalmát! Figyeld meg a <code>diakid</code> mezőt: ez idegen kulcs.",
      sol:"SELECT * FROM jegyek", ord:false,
      hints:["Ugyanaz a szerkezet, mint az előző feladatban.","Csak a tábla neve más.","SELECT * FROM ..."],
      struct:"Bejárás (minden elem feldolgozása). A <code>diakid</code> értéke egy másik tábla sorára mutat – később ezt kapcsoljuk össze (JOIN).",
      alt:"—" },
    { id:"m1e3", lvl:"K", db:"konyvtar", title:"A kapcsolótábla",
      task:"Adatbázis: <b>könyvtár</b>. Írasd ki a <code>kolcsonzes</code> tábla minden adatát!",
      sol:"SELECT * FROM kolcsonzes", ord:false,
      hints:["Figyelj a tábla nevére: kolcsonzes (ékezet nélkül).","SELECT * FROM ...","Ez a tábla köti össze a könyveket és az olvasókat."],
      struct:"Bejárás. A tábla két idegen kulcsot tartalmaz (<code>konyvid</code>, <code>olvasoid</code>) – ez egy N:M kapcsolat kapcsolótáblája.",
      alt:"—" }
  ],
  quiz: [
    { lvl:"K", q:"Mit nevezünk rekordnak?", a:["A tábla egy oszlopát","A tábla egy sorát","Az adatbázis nevét","Egy lekérdezést"], c:1, ex:"A rekord a tábla egy sora: egy egyed (pl. egy diák) összes adata." },
    { lvl:"K", q:"Mi az elsődleges kulcs?", a:["Az első oszlop","Olyan mező, amely minden rekordot egyértelműen azonosít","A legnagyobb érték","Jelszó az adatbázishoz"], c:1, ex:"Az elsődleges kulcs értéke egyedi és nem lehet üres." },
    { lvl:"K", q:"Hogyan írunk szöveges értéket SQL-ben?", a:["Szeged","\"Szeged\" vagy 'Szeged' – a szabvány az aposztróf","(Szeged)","#Szeged#"], c:1, ex:"A szabványos SQL a szöveget aposztrófok közé teszi: 'Szeged'." },
    { lvl:"E", q:"Egy olvasó sok könyvet kölcsönözhet, egy könyvet sok olvasó. Milyen kapcsolat ez?", a:["1:1","1:N","N:M","Nincs kapcsolat"], c:2, ex:"N:M kapcsolat, amit kapcsolótáblával (kolcsonzes) valósítunk meg." },
    { lvl:"E", q:"Mi a redundancia?", a:["Az adatok felesleges ismétlődése","A lekérdezés gyorsítása","Egy adattípus","Az elsődleges kulcs másik neve"], c:0, ex:"Redundancia = ugyanaz az adat több helyen. Ez módosítási anomáliákhoz vezethet." }
  ],
  test: {
    mc: [
      { lvl:"K", q:"Mi az idegen kulcs?", a:["Egy másik tábla elsődleges kulcsára hivatkozó mező","Egy titkosított mező","Az utolsó oszlop","A tábla neve"], c:0, ex:"Az idegen kulcs kapcsolja össze a táblákat." },
      { lvl:"K", q:"Melyik típus alkalmas a születési év tárolására?", a:["VARCHAR","INT","BOOLEAN","TEXT"], c:1, ex:"Egész szám: INT." },
      { lvl:"E", q:"Mivel oldjuk meg az N:M kapcsolatot?", a:["Két idegen kulcsot tartalmazó kapcsolótáblával","Egy nagy táblával","Nem lehet megoldani","Elsődleges kulcs nélkül"], c:0, ex:"Kapcsolótábla, amely mindkét tábla kulcsára hivatkozik." }
    ],
    sql: [
      { id:"m1t1", lvl:"K", db:"konyvtar", pts:1, task:"Írasd ki az <code>olvasok</code> tábla minden adatát!", sol:"SELECT * FROM olvasok", ord:false },
      { id:"m1t2", lvl:"K", db:"konyvtar", pts:1, task:"Írasd ki a <code>konyvek</code> tábla minden adatát!", sol:"SELECT * FROM konyvek", ord:false }
    ]
  }
},
// ---------------------------------------------------------------- 2
{
  id: "m2", n: 2, icon: "🔎", title: "SELECT – oszlopok kiválasztása", lvl: "K", db: "iskola",
  goal: "Ki tudod választani a szükséges mezőket, át tudod nevezni őket, és számolni is tudsz velük.",
  lesson: `
<h2>Mezők kiválasztása ${KE}</h2>
<p>A <code>SELECT</code> után vesszővel elválasztva soroljuk fel, <b>mely oszlopokat</b> kérjük, a <code>FROM</code> után pedig, <b>melyik táblából</b>.</p>
<pre class="ex" data-db="iskola">SELECT nev, osztaly FROM diakok;</pre>
<p>A sorrend számít: az oszlopok abban a sorrendben jelennek meg, ahogy felsoroltad.</p>
<h3>Oszlop átnevezése – AS ${KE}</h3>
<p>Az <code>AS</code> kulcsszóval <b>álnevet (aliast)</b> adhatsz az oszlopnak. Érettségin gyakran előírják a mező nevét!</p>
<pre class="ex" data-db="iskola">SELECT nev AS diak_neve, atlag AS tanulmanyi_atlag FROM diakok;</pre>
<p class="note">💡 Ha szóközt vagy ékezetet szeretnél az álnévben, MySQL-ben tedd <b>visszafelé dőlő aposztrófok</b> közé (pl. &#96;tanulmányi átlag&#96;). Kezdőként inkább használj ékezet és szóköz nélküli neveket.</p>
<h3>Számított mező ${KE}</h3>
<p>A SELECT után <b>kifejezést</b> is írhatsz: a mezőkkel számolhatsz (<code>+ - * /</code>).</p>
<pre class="ex" data-db="iskola">SELECT nev, 2026 - szulev AS kor FROM diakok;</pre>
<p>Ez olyan, mintha a programodban minden sorra kiszámolnál egy új értéket – egy ciklusban:</p>
<pre class="pseudo">for sor in diakok:
    print(sor.nev, 2026 - sor.szulev)</pre>
<h3>Ismétlődések kiszűrése – DISTINCT ${KE}</h3>
<p>Ha egy érték többször szerepel, a <code>DISTINCT</code> csak egyszer írja ki.</p>
<pre class="ex" data-db="iskola">SELECT DISTINCT varos FROM diakok;</pre>
<p>Programozási párhuzam: ez a <b>kiválogatás ismétlődés nélkül</b> (halmazzá alakítás): <code>set(sor.varos for sor in diakok)</code>.</p>
<h3>A lekérdezés szerkezete</h3>
<div class="diagram" data-d="order"></div>
<p>Ezt a sorrendet <b>meg kell tanulnod</b>: a kulcsszavakat mindig ebben a sorrendben írjuk. A modulokban sorban végigmegyünk mindegyiken.</p>
`,
  ex: [
    { id:"m2e1", lvl:"K", db:"iskola", title:"Név és város",
      task:"Írasd ki a diákok <b>nevét</b> és <b>városát</b> (ebben a sorrendben)!",
      sol:"SELECT nev, varos FROM diakok", ord:false,
      hints:["Ne a * jelet használd, hanem sorold fel a két mezőt.","A mezőket vesszővel választjuk el.","SELECT mező1, mező2 FROM diakok"],
      struct:"Bejárás + <b>projekció</b> (csak bizonyos tulajdonságok kiírása): <code>for s in diakok: print(s.nev, s.varos)</code>",
      alt:"Ha a <code>*</code>-ot használnád, felesleges mezők is megjelennének – érettségin ez hibának számít." },
    { id:"m2e2", lvl:"K", db:"iskola", title:"Álnév használata",
      task:"Írasd ki a diákok nevét <code>tanulo</code>, az osztályát <code>csoport</code> néven!",
      sol:"SELECT nev AS tanulo, osztaly AS csoport FROM diakok", ord:false,
      must:[[/\bAS\b/i,"Használd az AS kulcsszót az átnevezéshez!"]],
      hints:["Az oszlop átnevezéséhez az AS kulcsszó kell.","Minta: mezőnév AS újnév","SELECT nev AS ..., osztaly AS ... FROM diakok"],
      struct:"Bejárás, kiírás más „címkével”. Az AS csak a megjelenített oszlopnevet változtatja meg, az adatot nem.",
      alt:"Az <code>AS</code> elhagyható is (<code>SELECT nev tanulo ...</code>), de olvashatóbb, ha kiírod." },
    { id:"m2e3", lvl:"K", db:"iskola", title:"Életkor számítása",
      task:"Írasd ki a diákok nevét és azt, hány évesek lesznek 2026-ban! Az életkor oszlop neve legyen <code>kor</code>.",
      sol:"SELECT nev, 2026 - szulev AS kor FROM diakok", ord:false,
      hints:["Az életkort a születési évből számolhatod.","Kivonás: 2026 - szulev","Ne felejtsd el elnevezni az új oszlopot: ... AS kor"],
      struct:"<b>Ciklus + számítás minden elemre</b> (leképezés / map). <code>for s in diakok: print(s.nev, 2026 - s.szulev)</code>",
      alt:"MySQL-ben a mai évet a <code>YEAR(CURDATE())</code> adja; érettségin általában rögzített évvel kell számolni, ahogy a feladat kéri." },
    { id:"m2e4", lvl:"K", db:"iskola", title:"Melyik városokból?",
      task:"Mely városokból járnak diákok az iskolába? Minden város <b>csak egyszer</b> szerepeljen!",
      sol:"SELECT DISTINCT varos FROM diakok", ord:false,
      must:[[/\bDISTINCT\b/i,"Itt a DISTINCT kulcsszót kell gyakorolnod (később a GROUP BY is jó lesz rá)."]],
      hints:["Ha simán kiírod a varos mezőt, a városok ismétlődni fognak.","Van egy kulcsszó, ami kiszűri az ismétlődést.","SELECT DISTINCT ..."],
      struct:"<b>Kiválogatás ismétlődés nélkül</b> (halmaz). Programban: egy listába csak akkor teszed be, ha még nincs benne – <code>if v not in lista: lista.append(v)</code>.",
      alt:"Ugyanez <code>GROUP BY varos</code>-szal is megoldható: <code>SELECT varos FROM diakok GROUP BY varos</code> – ezt az 6. modulban tanulod." },
    { id:"m2e5", lvl:"K", db:"konyvtar", title:"Akciós árak",
      task:"Adatbázis: <b>könyvtár</b>. Írasd ki a könyvek címét, árát és a 10%-kal csökkentett árat <code>akcios_ar</code> néven!",
      sol:"SELECT cim, ar, ar * 0.9 AS akcios_ar FROM konyvek", ord:false,
      hints:["A 10%-kal csökkentett ár az eredeti 90%-a.","Szorzás: ar * 0.9 (tizedes PONT!)","SELECT cim, ar, ar * 0.9 AS akcios_ar FROM ..."],
      struct:"Leképezés (minden elemre számítás). Figyelj: SQL-ben a tizedesjel <b>pont</b>, nem vessző!",
      alt:"Írhatnád így is: <code>ar - ar * 0.1</code>. Kerekítéshez: <code>ROUND(ar * 0.9)</code>." }
  ],
  quiz: [
    { lvl:"K", q:"Mit csinál az AS kulcsszó?", a:["Rendez","Álnevet ad egy oszlopnak","Szűr","Összeget számol"], c:1, ex:"Az AS átnevezi a megjelenített oszlopot." },
    { lvl:"K", q:"Mit ír ki: SELECT DISTINCT osztaly FROM diakok?", a:["Minden diák osztályát","Az osztályokat ismétlődés nélkül","Az osztályok számát","Hibát"], c:1, ex:"A DISTINCT kiszűri az ismétlődő értékeket." },
    { lvl:"K", q:"Hogyan választjuk el a kiírandó mezőket?", a:["Pontosvesszővel","Vesszővel","Szóközzel","AND-del"], c:1, ex:"SELECT nev, varos ..." },
    { lvl:"K", q:"Melyik helyes?", a:["SELECT FROM diakok nev","FROM diakok SELECT nev","SELECT nev FROM diakok","SELECT nev, FROM diakok"], c:2, ex:"Először SELECT, aztán FROM. Az utolsó mező után nincs vessző." },
    { lvl:"K", q:"Mi a tizedesjel SQL-ben?", a:["vessző (4,5)","pont (4.5)","pontosvessző","bármelyik"], c:1, ex:"A tizedesjel pont." }
  ],
  test: {
    mc: [
      { lvl:"K", q:"Mit jelent a * a SELECT után?", a:["Szorzás","Minden oszlop","Minden tábla","Semmi"], c:1, ex:"A * minden oszlopot jelent." },
      { lvl:"K", q:"Mi lesz a 2026 - szulev AS kor oszlop neve?", a:["2026 - szulev","szulev","kor","AS"], c:2, ex:"Az AS utáni név lesz az oszlop neve." },
      { lvl:"K", q:"Mire jó a DISTINCT?", a:["Rendezésre","Ismétlődések kiszűrésére","Törlésre","Szűrésre feltétellel"], c:1, ex:"Csak egyszer jelenik meg minden különböző érték." }
    ],
    sql: [
      { id:"m2t1", lvl:"K", db:"konyvtar", pts:2, task:"Írasd ki az olvasók nevét és születési évét!", sol:"SELECT nev, szulev FROM olvasok", ord:false },
      { id:"m2t2", lvl:"K", db:"konyvtar", pts:2, task:"Milyen műfajú könyvek vannak a könyvtárban? Minden műfaj csak egyszer szerepeljen!", sol:"SELECT DISTINCT mufaj FROM konyvek", ord:false }
    ]
  }
},
// ---------------------------------------------------------------- 3
{
  id: "m3", n: 3, icon: "🧹", title: "WHERE – szűrés feltétellel", lvl: "K", db: "iskola",
  goal: "Feltételekkel kiválogatod a sorokat: összehasonlítás, AND, OR, NOT, BETWEEN, IN, LIKE, IS NULL.",
  lesson: `
<h2>Sorok szűrése ${KE}</h2>
<p>A <code>WHERE</code> után egy <b>feltételt</b> adsz meg; csak azok a sorok maradnak, amelyekre a feltétel <b>igaz</b>.</p>
<pre class="ex" data-db="iskola">SELECT nev, atlag FROM diakok WHERE atlag >= 4.5;</pre>
<p>Ez pontosan a programozásból ismert <b>kiválogatás tétele</b>: egy ciklus, benne egy <b>elágazás</b>.</p>
<div class="video" data-v="loop"></div>
<h3>Összehasonlító műveletek</h3>
<table class="info"><tr><th>Jel</th><th>Jelentés</th><th>Példa</th></tr>
<tr><td><code>=</code></td><td>egyenlő (SQL-ben EGY egyenlőségjel!)</td><td><code>varos = 'Szeged'</code></td></tr>
<tr><td><code>&lt;&gt;</code> vagy <code>!=</code></td><td>nem egyenlő</td><td><code>nem &lt;&gt; 'F'</code></td></tr>
<tr><td><code>&lt; &gt; &lt;= &gt;=</code></td><td>kisebb, nagyobb…</td><td><code>szulev &lt; 2009</code></td></tr></table>
<h3>Összetett feltételek: AND, OR, NOT ${KE}</h3>
<ul>
<li><code>AND</code> (és): mindkét feltételnek teljesülnie kell.</li>
<li><code>OR</code> (vagy): legalább az egyiknek.</li>
<li><code>NOT</code> (nem): tagadás.</li>
</ul>
<pre class="ex" data-db="iskola">SELECT nev FROM diakok WHERE osztaly = '9.A' AND nem = 'L';</pre>
<p class="warn">⚠️ <b>Gyakori hiba:</b> az AND erősebb, mint az OR! <code>WHERE varos='Makó' OR varos='Szentes' AND nem='L'</code> jelentése: <i>makói (bármilyen nemű)</i> VAGY <i>szentesi lány</i>. Ha mindkét városból csak lányokat akarsz, <b>zárójelezz</b>: <code>WHERE (varos='Makó' OR varos='Szentes') AND nem='L'</code>.</p>
<h3>Kényelmes rövidítések ${KE}</h3>
<ul>
<li><code>BETWEEN a AND b</code> – a és b között (<b>a határokat is beleértve</b>): <code>szulev BETWEEN 2008 AND 2009</code></li>
<li><code>IN (...)</code> – a felsoroltak egyike: <code>varos IN ('Makó','Szentes')</code> = több OR helyett</li>
<li><code>LIKE</code> – mintaillesztés szövegre: <code>%</code> = tetszőleges sok karakter, <code>_</code> = pontosan egy karakter.<br>
<code>nev LIKE 'K%'</code> → K-val kezdődik; <code>nev LIKE '%a'</code> → a-ra végződik; <code>nev LIKE '%an%'</code> → tartalmazza az „an”-t.</li>
</ul>
<p class="note">💡 Access-ben (középszinten) a LIKE helyettesítő karaktere a <code>*</code> és a <code>?</code>; MySQL-ben (emelt) a <code>%</code> és a <code>_</code>. Ezen a felületen a MySQL-es jelölést használjuk.</p>
<h3>Üres érték: NULL ${KE}</h3>
<p>A <code>NULL</code> azt jelenti: <b>nincs érték</b> (nem 0 és nem üres szöveg!). NULL-t nem lehet <code>=</code>-vel vizsgálni, csak így:</p>
<pre class="ex" data-db="iskola">SELECT nev FROM diakok WHERE email IS NULL;</pre>
<p>Ellenkezője: <code>IS NOT NULL</code>.</p>
`,
  ex: [
    { id:"m3e1", lvl:"K", db:"iskola", title:"Szegedi diákok",
      task:"Írasd ki a <b>szegedi</b> diákok nevét!",
      sol:"SELECT nev FROM diakok WHERE varos = 'Szeged'", ord:false,
      must:[[/\bWHERE\b/i,"A szűréshez WHERE kell."]],
      hints:["Csak bizonyos sorokra van szükség → szűrni kell.","A feltétel a WHERE után jön: WHERE varos = ...","A szöveget aposztrófok közé tedd: 'Szeged'"],
      struct:"<b>Kiválogatás tétele</b>: ciklus + elágazás.<pre class='pseudo'>for s in diakok:\n    if s.varos == 'Szeged':\n        print(s.nev)</pre>A WHERE = az <b>elágazás feltétele</b>.",
      alt:"Ugyanez: <code>WHERE varos LIKE 'Szeged'</code> – de pontos egyezésre az <code>=</code> a helyes." },
    { id:"m3e2", lvl:"K", db:"iskola", title:"Jó tanulók",
      task:"Írasd ki azoknak a diákoknak a nevét és átlagát, akiknek az átlaga <b>legalább 4,5</b>!",
      sol:"SELECT nev, atlag FROM diakok WHERE atlag >= 4.5", ord:false,
      hints:["A „legalább” azt jelenti: nagyobb vagy egyenlő.","Jele: >=","A tizedesjel pont: 4.5"],
      struct:"Kiválogatás. Ha csak a darabszám kellene, az a <b>megszámlálás</b> tétel lenne (COUNT – 5. modul).",
      alt:"<code>WHERE NOT atlag &lt; 4.5</code> ugyanazt adja, de kevésbé olvasható." },
    { id:"m3e3", lvl:"K", db:"iskola", title:"9.A-s lányok",
      task:"Írasd ki a <b>9.A</b> osztályba járó <b>lányok</b> nevét! (A <code>nem</code> mező értéke lányoknál <code>'L'</code>.)",
      sol:"SELECT nev FROM diakok WHERE osztaly = '9.A' AND nem = 'L'", ord:false,
      must:[[/\bAND\b/i,"Két feltételnek egyszerre kell teljesülnie → AND."]],
      hints:["Két feltétel van, mindkettőnek teljesülnie kell.","Az „és” kapcsolat SQL-ben: AND","WHERE osztaly = '9.A' AND nem = ..."],
      struct:"Elágazás <b>összetett feltétellel</b>: <code>if s.osztaly == '9.A' and s.nem == 'L':</code>",
      alt:"Két egymásba ágyazott elágazással is írhatnád a programban – SQL-ben egy AND-del." },
    { id:"m3e4", lvl:"K", db:"iskola", title:"Makó vagy Szentes",
      task:"Írasd ki a <b>makói vagy szentesi</b> diákok nevét és városát!",
      sol:"SELECT nev, varos FROM diakok WHERE varos IN ('Makó','Szentes')", ord:false,
      hints:["Bármelyik városból jöhet → „vagy” kapcsolat.","Megoldás 1: varos = 'Makó' OR varos = 'Szentes'","Megoldás 2 (rövidebb): varos IN ('Makó', 'Szentes')"],
      struct:"Elágazás VAGY-feltétellel. Az <code>IN</code> olyan, mint a Pythonban <code>if s.varos in ['Makó','Szentes']:</code>",
      alt:"<code>WHERE varos = 'Makó' OR varos = 'Szentes'</code> – ugyanaz. Sok érték esetén az IN rövidebb és kevesebb a hibalehetőség." },
    { id:"m3e5", lvl:"K", db:"iskola", title:"Születési év tartomány",
      task:"Írasd ki a <b>2008 és 2009 között</b> (a határokat is beleértve) született diákok nevét és születési évét!",
      sol:"SELECT nev, szulev FROM diakok WHERE szulev BETWEEN 2008 AND 2009", ord:false,
      hints:["Tartomány vizsgálata: két határ.","BETWEEN alsó AND felső – a határokat is beleérti.","Vagy: szulev >= 2008 AND szulev <= 2009"],
      struct:"Elágazás intervallum-feltétellel: <code>if 2008 &lt;= s.szulev &lt;= 2009:</code>",
      alt:"<code>WHERE szulev >= 2008 AND szulev &lt;= 2009</code> – egyenértékű. Vigyázz: a BETWEEN a határokat is tartalmazza!" },
    { id:"m3e6", lvl:"K", db:"iskola", title:"K betűs nevek",
      task:"Írasd ki azoknak a diákoknak a nevét, akiknek a neve <b>K betűvel kezdődik</b>!",
      sol:"SELECT nev FROM diakok WHERE nev LIKE 'K%'", ord:false,
      must:[[/\bLIKE\b/i,"Szövegminta vizsgálatához LIKE kell."]],
      hints:["Szövegminta illesztése: LIKE","A % jel tetszőleges sok karaktert helyettesít.","LIKE 'K%' → K, utána bármi"],
      struct:"Elágazás mintaillesztéssel: <code>if s.nev.startswith('K'):</code>",
      alt:"<code>WHERE LEFT(nev, 1) = 'K'</code> (MySQL) vagy <code>SUBSTRING(nev,1,1) = 'K'</code> – a LIKE a legegyszerűbb." },
    { id:"m3e7", lvl:"K", db:"iskola", title:"Hiányzó e-mail",
      task:"Kiknek <b>nincs</b> megadva e-mail címe? Írasd ki a nevüket és az osztályukat!",
      sol:"SELECT nev, osztaly FROM diakok WHERE email IS NULL", ord:false,
      must:[[/IS\s+NULL/i,"Üres értéket csak IS NULL-lal lehet vizsgálni (= NULL nem működik!)."]],
      hints:["Ha nincs érték, a mező NULL.","A NULL-t nem = jellel vizsgáljuk!","WHERE email IS NULL"],
      struct:"Elágazás: <code>if s.email is None:</code> – a Python <code>None</code> felel meg a NULL-nak.",
      alt:"<code>WHERE email = NULL</code> <b>mindig üres</b> eredményt ad, mert a NULL-lal való összehasonlítás eredménye „ismeretlen”." }
  ],
  quiz: [
    { lvl:"K", q:"Mit ad: WHERE szulev BETWEEN 2008 AND 2010?", a:["Csak a 2009-eseket","2008-at, 2009-et és 2010-et","Csak 2008-at és 2010-et","Hibát"], c:1, ex:"A BETWEEN a határokat is tartalmazza." },
    { lvl:"K", q:"Melyik mintára illeszkedik az 'Anna'? ", a:["LIKE 'n%'","LIKE 'An'","LIKE '_nn_'","LIKE '%b%'"], c:2, ex:"'_nn_': pontosan egy karakter, aztán „nn”, aztán pontosan egy karakter → A-nn-a. A LIKE 'An' csak a pontosan „An” szövegre illeszkedne." },
    { lvl:"K", q:"Hogyan vizsgálod, hogy az email mező üres?", a:["email = NULL","email IS NULL","email = ''","email = 0"], c:1, ex:"NULL-t csak IS NULL-lal lehet vizsgálni." },
    { lvl:"K", q:"varos='Makó' OR varos='Szentes' AND nem='L' – mit jelent?", a:["Makói vagy szentesi lányok","Makóiak (mind) vagy szentesi lányok","Csak lányok","Senki"], c:1, ex:"Az AND erősebb, mint az OR – zárójelezni kell, ha mást akarunk." },
    { lvl:"K", q:"Melyik ekvivalens ezzel: varos IN ('Makó','Szeged')?", a:["varos = 'Makó' AND varos = 'Szeged'","varos = 'Makó' OR varos = 'Szeged'","varos LIKE 'Makó%Szeged'","varos BETWEEN 'Makó' AND 'Szeged'"], c:1, ex:"Az IN több OR rövidítése." }
  ],
  test: {
    mc: [
      { lvl:"K", q:"Melyik programozási tételnek felel meg a WHERE?", a:["Összegzés","Kiválogatás","Rendezés","Maximumkiválasztás"], c:1, ex:"Ciklus + elágazás = kiválogatás." },
      { lvl:"K", q:"Mit jelent a LIKE '%os'?", a:["os-sel kezdődik","os-re végződik","tartalmazza az os-t","pontosan os"], c:1, ex:"% = bármi előtte, utána 'os' a végén." },
      { lvl:"K", q:"Mi a „nem egyenlő” jele SQL-ben?", a:["=/=","<>","><","=!"], c:1, ex:"<> (MySQL-ben a != is működik)." }
    ],
    sql: [
      { id:"m3t1", lvl:"K", db:"konyvtar", pts:2, task:"Írasd ki azoknak a <b>szegedi</b> olvasóknak a nevét, akik <b>2000 után</b> születtek!", sol:"SELECT nev FROM olvasok WHERE varos = 'Szeged' AND szulev > 2000", ord:false },
      { id:"m3t2", lvl:"K", db:"konyvtar", pts:2, task:"Írasd ki a <b>3000 Ft-nál olcsóbb ifjúsági</b> könyvek címét és árát!", sol:"SELECT cim, ar FROM konyvek WHERE ar < 3000 AND mufaj = 'ifjúsági'", ord:false }
    ]
  }
},
// ---------------------------------------------------------------- 4
{
  id: "m4", n: 4, icon: "📶", title: "ORDER BY és LIMIT – rendezés", lvl: "K", db: "iskola",
  goal: "Rendezed az eredményt egy vagy több szempont szerint, és ki tudod választani az első N sort.",
  lesson: `
<h2>Rendezés – ORDER BY ${KE}</h2>
<p>Az <code>ORDER BY</code> után megadott mező(k) szerint rendezi a sorokat. Alapértelmezés: <b>növekvő</b> (<code>ASC</code>). Csökkenő: <code>DESC</code>.</p>
<pre class="ex" data-db="iskola">SELECT nev, atlag FROM diakok ORDER BY atlag DESC;</pre>
<h3>Több rendezési szempont ${KE}</h3>
<p>Ha az első szempont szerint egyenlőek, a második dönt: „osztály szerint, azon belül név szerint”.</p>
<pre class="ex" data-db="iskola">SELECT osztaly, nev FROM diakok ORDER BY osztaly, nev;</pre>
<p class="note">💡 Szöveget ábécérendbe, számot nagyság szerint rendez. Rendezhetsz olyan mező szerint is, amit nem írsz ki, és álnév szerint is (<code>ORDER BY kor</code>).</p>
<h3>Az első N sor – LIMIT ${KE}</h3>
<p>MySQL-ben a <code>LIMIT n</code> az eredmény első n sorát adja. Rendezéssel együtt így kapjuk meg a <b>legjobbat / legrosszabbat</b>:</p>
<pre class="ex" data-db="iskola">SELECT nev, atlag FROM diakok ORDER BY atlag DESC LIMIT 3;</pre>
<p class="note">💡 Access-ben (középszint) ugyanez: <code>SELECT TOP 3 nev, atlag FROM diakok ORDER BY atlag DESC</code>.</p>
<p class="warn">⚠️ <b>Holtverseny!</b> Ha többen is ugyanolyan legjobbak, a <code>LIMIT 1</code> csak az egyiket adja vissza. Ilyenkor a biztos megoldás az <b>allekérdezés</b> (8. modul): <code>WHERE atlag = (SELECT MAX(atlag) FROM diakok)</code> – ez minden holtversenyest kiír. Az érettségi javítókulcsa ezt gyakran figyeli!</p>
<h3>Programozási párhuzam</h3>
<p><code>ORDER BY</code> = <b>rendezés</b> (pl. <code>sorted(diakok, key=lambda s: s.atlag, reverse=True)</code>). <code>ORDER BY … LIMIT 1</code> = egyfajta <b>maximumkiválasztás</b>, csak „drágábban”: rendezés helyett elég lenne egyszer végigmenni (<code>MAX</code>).</p>
`,
  ex: [
    { id:"m4e1", lvl:"K", db:"iskola", title:"Névsor",
      task:"Írasd ki a diákok nevét <b>ábécérendben</b>!",
      sol:"SELECT nev FROM diakok ORDER BY nev", ord:true,
      must:[[/ORDER\s+BY/i,"Rendezéshez ORDER BY kell."]],
      hints:["Rendezni kell → ORDER BY.","Az ábécérend növekvő sorrend (ASC, ez az alapértelmezés).","SELECT nev FROM diakok ORDER BY ..."],
      struct:"<b>Rendezés</b> tétele. Programban: <code>sorted(...)</code> vagy saját buborék/minimumkiválasztásos rendezés.",
      alt:"<code>ORDER BY nev ASC</code> – az ASC kiírása nem kötelező." },
    { id:"m4e2", lvl:"K", db:"iskola", title:"Átlag szerint csökkenő",
      task:"Írasd ki a diákok nevét és átlagát, <b>átlag szerint csökkenő</b> sorrendben!",
      sol:"SELECT nev, atlag FROM diakok ORDER BY atlag DESC", ord:true,
      hints:["Csökkenő sorrend: DESC.","A DESC a rendezési mező UTÁN áll.","ORDER BY atlag DESC"],
      struct:"Rendezés csökkenő kulccsal: <code>sorted(diakok, key=..., reverse=True)</code>",
      alt:"—" },
    { id:"m4e3", lvl:"K", db:"iskola", title:"Osztály, azon belül név",
      task:"Írasd ki a diákok osztályát és nevét: <b>osztály szerint</b>, azon belül <b>név szerint</b> rendezve!",
      sol:"SELECT osztaly, nev FROM diakok ORDER BY osztaly, nev", ord:true,
      hints:["Két rendezési szempont van.","Az ORDER BY után vesszővel sorold fel őket, fontossági sorrendben.","ORDER BY osztaly, nev"],
      struct:"Rendezés <b>összetett kulccsal</b>: <code>key=lambda s: (s.osztaly, s.nev)</code>",
      alt:"Ha fordítva írnád (<code>ORDER BY nev, osztaly</code>), akkor a név lenne az elsődleges szempont – rossz eredmény!" },
    { id:"m4e4", lvl:"K", db:"iskola", title:"A legjobb tanuló",
      task:"Ki a <b>legjobb átlagú</b> diák? Írasd ki a nevét és az átlagát (1 sor)!",
      sol:"SELECT nev, atlag FROM diakok ORDER BY atlag DESC LIMIT 1", ord:true,
      hints:["Ha átlag szerint csökkenőbe rendezed, a legjobb lesz az első.","Csak az első sor kell → LIMIT","ORDER BY atlag DESC LIMIT 1"],
      struct:"<b>Maximumkiválasztás</b> rendezéssel. Hatékonyabb programban: egyszeri bejárás, <code>if s.atlag > max: max = s.atlag</code>.",
      alt:"Holtversenybiztos megoldás allekérdezéssel: <code>SELECT nev, atlag FROM diakok WHERE atlag = (SELECT MAX(atlag) FROM diakok)</code>. Ezt a 8. modulban gyakorlod." },
    { id:"m4e5", lvl:"K", db:"konyvtar", title:"A 3 legdrágább könyv",
      task:"Adatbázis: <b>könyvtár</b>. Írasd ki a <b>3 legdrágább</b> könyv címét és árát, ár szerint csökkenően!",
      sol:"SELECT cim, ar FROM konyvek ORDER BY ar DESC LIMIT 3", ord:true,
      hints:["Rendezd ár szerint csökkenőbe.","Utána vágd le az első 3 sort.","... ORDER BY ar DESC LIMIT 3"],
      struct:"Rendezés + az első k elem kiválasztása.",
      alt:"Access-ben: <code>SELECT TOP 3 cim, ar FROM konyvek ORDER BY ar DESC</code>." }
  ],
  quiz: [
    { lvl:"K", q:"Mi az ORDER BY alapértelmezett iránya?", a:["Csökkenő","Növekvő (ASC)","Véletlen","Nincs alapértelmezés"], c:1, ex:"ASC – növekvő." },
    { lvl:"K", q:"Hová kerül a DESC?", a:["A SELECT után","A rendezési mező után","A FROM elé","A lekérdezés elejére"], c:1, ex:"ORDER BY atlag DESC" },
    { lvl:"E", q:"Mi a gond az ORDER BY ... LIMIT 1 megoldással a „legjobb” keresésénél?", a:["Lassú","Holtverseny esetén csak egy sort ad","Nem működik MySQL-ben","Hibát ad"], c:1, ex:"Több egyforma maximum esetén csak az egyik jelenik meg." },
    { lvl:"K", q:"ORDER BY osztaly, nev – mi az elsődleges szempont?", a:["nev","osztaly","mindkettő egyenrangú","egyik sem"], c:1, ex:"Az első helyen álló mező az elsődleges." },
    { lvl:"K", q:"Mi az Access-beli megfelelője a LIMIT 5-nek?", a:["FIRST 5","TOP 5","MAX 5","ROWS 5"], c:1, ex:"SELECT TOP 5 ..." }
  ],
  test: {
    mc: [
      { lvl:"K", q:"Melyik programozási tétel az ORDER BY?", a:["Kiválogatás","Rendezés","Eldöntés","Megszámlálás"], c:1, ex:"Rendezés." },
      { lvl:"K", q:"Rendezhetsz olyan mező szerint, amit nem írsz ki?", a:["Igen","Nem","Csak számokkal","Csak DESC-cel"], c:0, ex:"Igen, a rendezési mezőt nem kötelező kiírni." },
      { lvl:"E", q:"Melyik ad holtversenyt is kezelő legnagyobb értéket?", a:["ORDER BY x DESC LIMIT 1","WHERE x = (SELECT MAX(x) FROM t)","SELECT TOP 1 x","GROUP BY x"], c:1, ex:"Az allekérdezéses megoldás minden maximális sort visszaad." }
    ],
    sql: [
      { id:"m4t1", lvl:"K", db:"konyvtar", pts:2, task:"Írasd ki a könyvek címét és kiadási évét, <b>kiadási év szerint növekvő</b> sorrendben!", sol:"SELECT cim, kiadev FROM konyvek ORDER BY kiadev", ord:true },
      { id:"m4t2", lvl:"K", db:"konyvtar", pts:2, task:"Melyik a <b>legkevesebb oldalas</b> könyv? Írasd ki a címét és oldalszámát!", sol:"SELECT cim, oldalszam FROM konyvek ORDER BY oldalszam LIMIT 1", ord:true }
    ]
  }
},
// ---------------------------------------------------------------- 5
{
  id: "m5", n: 5, icon: "🧮", title: "Összesítő függvények", lvl: "K", db: "iskola",
  goal: "Megszámolsz, összegzel, átlagot, minimumot és maximumot számolsz.",
  lesson: `
<h2>Összesítés – aggregáló függvények ${KE}</h2>
<p>Ezek a függvények <b>sok sorból egyetlen értéket</b> számolnak. Mindegyik egy-egy programozási tétel!</p>
<table class="info"><tr><th>SQL</th><th>Jelentés</th><th>Programozási tétel</th></tr>
<tr><td><code>COUNT(*)</code></td><td>sorok száma</td><td>megszámlálás</td></tr>
<tr><td><code>COUNT(mező)</code></td><td>nem NULL értékek száma</td><td>megszámlálás feltétellel</td></tr>
<tr><td><code>SUM(mező)</code></td><td>összeg</td><td>összegzés</td></tr>
<tr><td><code>AVG(mező)</code></td><td>átlag</td><td>összegzés ÷ megszámlálás</td></tr>
<tr><td><code>MIN(mező)</code> / <code>MAX(mező)</code></td><td>legkisebb / legnagyobb</td><td>minimum- / maximumkiválasztás</td></tr></table>
<div class="video" data-v="sum"></div>
<pre class="ex" data-db="iskola">SELECT COUNT(*) AS letszam, AVG(atlag) AS atlagok_atlaga, MAX(atlag) AS legjobb FROM diakok;</pre>
<h3>WHERE + összesítés ${KE}</h3>
<p>A WHERE <b>előbb</b> szűr, az összesítés csak a megmaradt sorokra fut:</p>
<pre class="ex" data-db="iskola">SELECT COUNT(*) AS szegedi_diakok FROM diakok WHERE varos = 'Szeged';</pre>
<h3>Kerekítés – ROUND ${KE}</h3>
<p><code>ROUND(érték, tizedesjegyek)</code>: <code>ROUND(AVG(atlag), 2)</code> két tizedesre kerekít.</p>
<p class="warn">⚠️ Ha összesítő függvényt használsz, a SELECT-be <b>nem írhatsz mellé</b> sima mezőt (pl. <code>SELECT nev, MAX(atlag)</code>) – mert melyik név tartozna az egyetlen eredménysorhoz? Erre jó a GROUP BY (következő modul) vagy az allekérdezés (8. modul). MySQL néha nem ad hibát, de <b>értelmetlen</b> eredményt ad!</p>
`,
  ex: [
    { id:"m5e1", lvl:"K", db:"iskola", title:"Hány diák van?",
      task:"Hány diák jár az iskolába? Az oszlop neve legyen <code>letszam</code>.",
      sol:"SELECT COUNT(*) AS letszam FROM diakok", ord:false,
      must:[[/COUNT\s*\(/i,"Megszámláláshoz a COUNT függvény kell."]],
      hints:["Megszámlálás → melyik függvény?","COUNT(*) a sorokat számolja.","SELECT COUNT(*) AS letszam FROM ..."],
      struct:"<b>Megszámlálás tétele</b>:<pre class='pseudo'>db = 0\nfor s in diakok:\n    db += 1</pre>",
      alt:"<code>COUNT(id)</code> is jó, mert az id sosem NULL." },
    { id:"m5e2", lvl:"K", db:"iskola", title:"Iskolai átlag",
      task:"Mennyi a diákok átlagainak átlaga <b>két tizedesre kerekítve</b>? Oszlopnév: <code>iskolai_atlag</code>.",
      sol:"SELECT ROUND(AVG(atlag), 2) AS iskolai_atlag FROM diakok", ord:false,
      hints:["Átlag: AVG(...)","Kerekítés: ROUND(érték, 2)","A függvényeket egymásba ágyazhatod: ROUND(AVG(atlag), 2)"],
      struct:"<b>Összegzés + megszámlálás</b>: átlag = összeg / darab.",
      alt:"<code>ROUND(SUM(atlag) / COUNT(*), 2)</code> ugyanazt adja." },
    { id:"m5e3", lvl:"K", db:"iskola", title:"A legidősebb",
      task:"Melyik évben született a <b>legidősebb</b> diák? (Csak az évszám kell.)",
      sol:"SELECT MIN(szulev) AS szulev FROM diakok", ord:false,
      hints:["A legidősebb a legkorábban született.","A legkisebb évszámot keresed.","MIN(szulev)"],
      struct:"<b>Minimumkiválasztás</b>: <code>if s.szulev &lt; min: min = s.szulev</code>",
      alt:"<code>SELECT szulev FROM diakok ORDER BY szulev LIMIT 1</code> – ugyanaz, de rendezéssel." },
    { id:"m5e4", lvl:"K", db:"iskola", title:"Van e-mail címe",
      task:"Hány diáknak <b>van</b> e-mail címe? Oldd meg úgy, hogy a COUNT a mezőt számolja!",
      sol:"SELECT COUNT(email) AS van_email FROM diakok", ord:false,
      hints:["A COUNT(mező) csak a nem üres (nem NULL) értékeket számolja.","COUNT(email)","Másik megoldás: COUNT(*) ... WHERE email IS NOT NULL"],
      struct:"<b>Megszámlálás feltétellel</b>: <code>if s.email is not None: db += 1</code>",
      alt:"<code>SELECT COUNT(*) FROM diakok WHERE email IS NOT NULL</code> – ugyanazt adja." },
    { id:"m5e5", lvl:"K", db:"konyvtar", title:"Regények összára",
      task:"Adatbázis: <b>könyvtár</b>. Mennyibe kerül összesen az összes <b>regény</b>?",
      sol:"SELECT SUM(ar) AS osszar FROM konyvek WHERE mufaj = 'regény'", ord:false,
      hints:["Összeg: SUM(...)","Csak a regények kellenek → WHERE","SELECT SUM(ar) FROM konyvek WHERE mufaj = 'regény'"],
      struct:"<b>Összegzés feltétellel</b>:<pre class='pseudo'>s = 0\nfor k in konyvek:\n    if k.mufaj == 'regény':\n        s += k.ar</pre>",
      alt:"—" }
  ],
  quiz: [
    { lvl:"K", q:"Melyik programozási tétel a SUM?", a:["Megszámlálás","Összegzés","Kiválogatás","Rendezés"], c:1, ex:"Összegzés." },
    { lvl:"K", q:"Mit számol a COUNT(email)?", a:["Minden sort","A nem NULL e-mail címeket","Az e-mail címek hosszát","Az üres e-maileket"], c:1, ex:"A COUNT(mező) kihagyja a NULL értékeket." },
    { lvl:"K", q:"Mit ad: SELECT MAX(atlag) FROM diakok?", a:["A legjobb diák nevét","A legnagyobb átlagot","Az átlagok összegét","Minden átlagot"], c:1, ex:"Egyetlen számot: a legnagyobb átlagot." },
    { lvl:"K", q:"Mi történik előbb: WHERE vagy COUNT?", a:["COUNT","WHERE","egyszerre","nincs sorrend"], c:1, ex:"Először szűr a WHERE, utána összesít." },
    { lvl:"K", q:"ROUND(3.14159, 2) = ?", a:["3","3.1","3.14","3.15"], c:2, ex:"Két tizedesre: 3.14" }
  ],
  test: {
    mc: [
      { lvl:"K", q:"Melyik függvény adja a legkisebb értéket?", a:["MIN","LOW","SMALL","FIRST"], c:0, ex:"MIN()" },
      { lvl:"K", q:"AVG = ?", a:["SUM / COUNT","MAX - MIN","COUNT / SUM","SUM * COUNT"], c:0, ex:"Átlag = összeg / darabszám." },
      { lvl:"K", q:"Miért hibás: SELECT nev, MAX(atlag) FROM diakok?", a:["Mert a MAX nem létezik","Mert egy sorhoz nem rendelhető egyértelműen név","Mert hiányzik a WHERE","Nem hibás"], c:1, ex:"Összesítés mellett csak csoportosított mező szerepelhet." }
    ],
    sql: [
      { id:"m5t1", lvl:"K", db:"konyvtar", pts:2, task:"Hány olvasója van a könyvtárnak?", sol:"SELECT COUNT(*) FROM olvasok", ord:false },
      { id:"m5t2", lvl:"K", db:"konyvtar", pts:2, task:"Hány oldalas a <b>legvastagabb</b> könyv? (Csak a szám kell.)", sol:"SELECT MAX(oldalszam) FROM konyvek", ord:false }
    ]
  }
},
// ---------------------------------------------------------------- 6
{
  id: "m6", n: 6, icon: "🧺", title: "GROUP BY és HAVING – csoportosítás", lvl: "K", db: "iskola",
  goal: "Csoportonként összesítesz, és a csoportokat is tudod szűrni.",
  lesson: `
<h2>Csoportosítás – GROUP BY ${KE}</h2>
<p>A <code>GROUP BY</code> a sorokat <b>csoportokba</b> rendezi egy mező azonos értékei szerint, és az összesítő függvény <b>csoportonként</b> fut le.</p>
<pre class="ex" data-db="iskola">SELECT osztaly, COUNT(*) AS letszam FROM diakok GROUP BY osztaly;</pre>
<div class="video" data-v="pipeline"></div>
<p><b>Szabály:</b> a SELECT-ben csak olyan mező állhat, amely szerint csoportosítottál, vagy összesítő függvény.</p>
<h3>Csoportok szűrése – HAVING ${KE}</h3>
<p>A <code>WHERE</code> a <b>sorokat</b> szűri <b>csoportosítás előtt</b>. A <code>HAVING</code> a <b>csoportokat</b> szűri <b>csoportosítás után</b> – ezért ott már használhatsz összesítő függvényt.</p>
<pre class="ex" data-db="iskola">SELECT osztaly, COUNT(*) AS letszam
FROM diakok
WHERE nem = 'L'
GROUP BY osztaly
HAVING COUNT(*) >= 2;</pre>
<p>Kiolvasva: „<i>lányok</i> (WHERE) osztályonként (GROUP BY), de csak azok az osztályok, ahol <i>legalább 2</i> lány van (HAVING)”.</p>
<div class="diagram" data-d="order"></div>
<h3>Programozási párhuzam</h3>
<pre class="pseudo">csoportok = {}                   # GROUP BY osztaly
for s in diakok:
    if s.nem == 'L':              # WHERE
        csoportok[s.osztaly] = csoportok.get(s.osztaly, 0) + 1
for o, db in csoportok.items():
    if db >= 2:                   # HAVING
        print(o, db)</pre>
<p>A GROUP BY tehát egy <b>szótárba (dict) gyűjtés</b>: minden kulcshoz egy számláló / összeg tartozik.</p>
`,
  ex: [
    { id:"m6e1", lvl:"K", db:"iskola", title:"Osztálylétszámok",
      task:"Írasd ki osztályonként a diákok számát! Oszlopok: <code>osztaly</code>, <code>letszam</code>.",
      sol:"SELECT osztaly, COUNT(*) AS letszam FROM diakok GROUP BY osztaly", ord:false,
      must:[[/GROUP\s+BY/i,"Csoportonkénti számoláshoz GROUP BY kell."]],
      hints:["„Osztályonként” → csoportosítani kell az osztály szerint.","GROUP BY osztaly","A SELECT-ben: osztaly és COUNT(*)"],
      struct:"<b>Csoportonkénti megszámlálás</b> – egy szótárba gyűjtünk: <code>d[s.osztaly] += 1</code>",
      alt:"Ha csak egy osztály kellene, WHERE-rel is meg lehetne oldani – de mindegyikhez GROUP BY a jó." },
    { id:"m6e2", lvl:"K", db:"iskola", title:"Városonkénti átlag",
      task:"Városonként mennyi a diákok átlagának átlaga <b>két tizedesre kerekítve</b>? Oszlopok: <code>varos</code>, <code>atl</code>.",
      sol:"SELECT varos, ROUND(AVG(atlag), 2) AS atl FROM diakok GROUP BY varos", ord:false,
      hints:["„Városonként” → GROUP BY varos","Átlag: AVG, kerekítés: ROUND(..., 2)","SELECT varos, ROUND(AVG(atlag), 2) AS atl FROM diakok GROUP BY ..."],
      struct:"<b>Csoportonkénti összegzés és megszámlálás</b> (átlag = összeg/darab csoportonként).",
      alt:"—" },
    { id:"m6e3", lvl:"K", db:"konyvtar", title:"Műfajok népszerűsége",
      task:"Adatbázis: <b>könyvtár</b>. Műfajonként hány könyv van? A lista legyen <b>darabszám szerint csökkenő</b>. Oszlopok: <code>mufaj</code>, <code>db</code>.",
      sol:"SELECT mufaj, COUNT(*) AS db FROM konyvek GROUP BY mufaj ORDER BY db DESC", ord:true,
      hints:["Műfajonként → GROUP BY mufaj","A rendezés a csoportosítás UTÁN jön.","... GROUP BY mufaj ORDER BY db DESC (az álnév szerint is rendezhetsz)"],
      struct:"Csoportonkénti megszámlálás + rendezés. A sorrend: GROUP BY → ORDER BY.",
      alt:"<code>ORDER BY COUNT(*) DESC</code> – ugyanaz, álnév nélkül." },
    { id:"m6e4", lvl:"E", db:"iskola", title:"Nagy osztályok",
      task:"Mely osztályokba jár <b>legalább 4</b> diák? Írasd ki az osztályt és a létszámot (<code>letszam</code>)!",
      sol:"SELECT osztaly, COUNT(*) AS letszam FROM diakok GROUP BY osztaly HAVING COUNT(*) >= 4", ord:false,
      must:[[/\bHAVING\b/i,"A csoportok szűréséhez HAVING kell (WHERE-ben nem lehet COUNT)."]],
      hints:["Először csoportosíts osztály szerint.","A csoport méretére vonatkozó feltétel nem mehet WHERE-be!","GROUP BY osztaly HAVING COUNT(*) >= 4"],
      struct:"Csoportonkénti megszámlálás, majd <b>kiválogatás a csoportokon</b> (a HAVING az elágazás a második ciklusban).",
      alt:"Allekérdezéssel (8. modul): <code>SELECT * FROM (SELECT osztaly, COUNT(*) AS letszam FROM diakok GROUP BY osztaly) AS t WHERE letszam >= 4</code>" },
    { id:"m6e5", lvl:"E", db:"konyvtar", title:"Termékeny szerzők",
      task:"Adatbázis: <b>könyvtár</b>. Mely szerzőknek van <b>legalább 2</b> könyve? Írasd ki a szerzőt és a könyvek számát (<code>db</code>)!",
      sol:"SELECT szerzo, COUNT(*) AS db FROM konyvek GROUP BY szerzo HAVING COUNT(*) >= 2", ord:false,
      hints:["Szerzőnként számolj.","A feltétel a csoport méretére vonatkozik → HAVING.","GROUP BY szerzo HAVING COUNT(*) >= 2"],
      struct:"Csoportosítás + csoportszűrés.",
      alt:"MySQL-ben a <code>HAVING db >= 2</code> (álnévvel) is működik." }
  ],
  quiz: [
    { lvl:"K", q:"Mit csinál a GROUP BY osztaly?", a:["Rendez osztály szerint","Az azonos osztályú sorokat egy csoportba vonja","Törli az osztályokat","Szűr"], c:1, ex:"Csoportokat képez, az összesítés csoportonként fut." },
    { lvl:"E", q:"Mi a különbség a WHERE és a HAVING között?", a:["Nincs","WHERE sorokat szűr csoportosítás előtt, HAVING csoportokat utána","HAVING gyorsabb","WHERE csak számokra jó"], c:1, ex:"WHERE → sorok, HAVING → csoportok." },
    { lvl:"E", q:"Melyik HIBÁS?", a:["... GROUP BY osztaly HAVING COUNT(*) > 3","... WHERE COUNT(*) > 3 GROUP BY osztaly","... WHERE nem='L' GROUP BY osztaly","... GROUP BY osztaly ORDER BY COUNT(*)"], c:1, ex:"WHERE-ben nem lehet összesítő függvény." },
    { lvl:"K", q:"Mi a helyes sorrend?", a:["SELECT FROM GROUP BY WHERE","SELECT FROM WHERE GROUP BY HAVING ORDER BY","SELECT WHERE FROM ORDER BY","FROM SELECT HAVING"], c:1, ex:"SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY – LIMIT" },
    { lvl:"K", q:"Milyen Python-adatszerkezethez hasonlít a GROUP BY?", a:["lista","szótár (dict)","halmaz","egész szám"], c:1, ex:"Kulcs → összesített érték." }
  ],
  test: {
    mc: [
      { lvl:"K", q:"SELECT varos, COUNT(*) FROM diakok GROUP BY varos – hány sort ad?", a:["Ahány diák van","Ahány különböző város van","1","0"], c:1, ex:"Csoportonként egy sort." },
      { lvl:"E", q:"Hová írod: „csak azok a városok, ahol az átlag 4 fölött van”?", a:["WHERE AVG(atlag) > 4","HAVING AVG(atlag) > 4","ORDER BY AVG(atlag) > 4","SELECT AVG(atlag) > 4"], c:1, ex:"Csoportra vonatkozó feltétel → HAVING." },
      { lvl:"K", q:"Mi kerülhet GROUP BY mellett a SELECT-be?", a:["Bármilyen mező","Csak csoportosító mező vagy összesítő függvény","Csak *","Csak szám"], c:1, ex:"Csak ezek értelmesek." }
    ],
    sql: [
      { id:"m6t1", lvl:"K", db:"konyvtar", pts:2, task:"Városonként hány olvasó van? Oszlopok: <code>varos</code>, <code>db</code>.", sol:"SELECT varos, COUNT(*) AS db FROM olvasok GROUP BY varos", ord:false },
      { id:"m6t2", lvl:"E", db:"konyvtar", pts:3, task:"Mely műfajokban <b>4000 Ft fölötti</b> a könyvek átlagára? Írasd ki a műfajt és a kerekített (egészre) átlagárat!", sol:"SELECT mufaj, ROUND(AVG(ar)) AS atlagar FROM konyvek GROUP BY mufaj HAVING AVG(ar) > 4000", ord:false }
    ]
  }
},
// ---------------------------------------------------------------- 7
{
  id: "m7", n: 7, icon: "🔗", title: "JOIN – táblák összekapcsolása", lvl: "K", db: "iskola",
  goal: "Két (emelt szinten három vagy több) táblát kapcsolsz össze a kulcsok mentén.",
  lesson: `
<h2>Miért kell összekapcsolni? ${KE}</h2>
<p>A <code>jegyek</code> táblában csak a <code>diakid</code> szerepel, a név nem. Ha a jegy mellé a nevet is ki akarjuk írni, a két táblát össze kell kapcsolnunk: <b>a jegy diakid-je = a diák id-je</b>.</p>
<div class="video" data-v="join"></div>
<h3>INNER JOIN ${KE}</h3>
<pre class="ex" data-db="iskola">SELECT diakok.nev, jegyek.tantargy, jegyek.jegy
FROM diakok INNER JOIN jegyek ON diakok.id = jegyek.diakid;</pre>
<ul><li>Az <code>ON</code> után a <b>kapcsolómezők egyenlősége</b> áll (elsődleges kulcs = idegen kulcs).</li>
<li>Ha két táblában ugyanolyan nevű mező van (pl. <code>id</code>, <code>nev</code>), írd elé a tábla nevét: <code>diakok.nev</code>.</li>
<li>Rövidíthetsz <b>táblaálnévvel</b>: <code>FROM diakok d JOIN jegyek j ON d.id = j.diakid</code>. (A <code>JOIN</code> = <code>INNER JOIN</code>.)</li></ul>
<h3>Régi stílus: WHERE-rel ${KE}</h3>
<p>Ugyanez a kapcsolás a WHERE-be is írható – Access/érettségi megoldókulcsokban gyakran így látod:</p>
<pre class="ex" data-db="iskola">SELECT diakok.nev, jegyek.jegy FROM diakok, jegyek WHERE diakok.id = jegyek.diakid;</pre>
<p class="warn">⚠️ Ha elfelejted a kapcsolófeltételt, <b>minden sort minden sorral</b> párosít (Descartes-szorzat): 20 diák × 44 jegy = 880 sor! Ha gyanúsan sok sort kapsz, ez a hiba.</p>
<h3>Három tábla ${E}</h3>
<p>N:M kapcsolatnál a kapcsolótáblán keresztül két JOIN kell:</p>
<pre class="ex" data-db="konyvtar">SELECT o.nev, k.cim
FROM olvasok o
JOIN kolcsonzes ko ON o.id = ko.olvasoid
JOIN konyvek k ON k.id = ko.konyvid;</pre>
<h3>LEFT JOIN – akiknek nincs párjuk ${E}</h3>
<div class="diagram" data-d="venn"></div>
<p>Az <code>INNER JOIN</code> csak a <b>párosítható</b> sorokat adja. A <code>LEFT JOIN</code> a bal oldali tábla <b>minden</b> sorát megtartja; ahol nincs pár, ott a jobb oldal mezői NULL-ok lesznek. Így kereshetjük meg, kinek <b>nincs</b> jegye:</p>
<pre class="ex" data-db="iskola">SELECT d.nev FROM diakok d LEFT JOIN jegyek j ON d.id = j.diakid WHERE j.id IS NULL;</pre>
<h3>Programozási párhuzam</h3>
<pre class="pseudo">for d in diakok:            # egymásba ágyazott ciklusok
    for j in jegyek:
        if d.id == j.diakid:  # ON feltétel
            print(d.nev, j.jegy)</pre>
<p>A JOIN tehát <b>két egymásba ágyazott ciklus</b> egy elágazással (a valódi adatbázis-kezelő ezt indexekkel sokkal gyorsabban csinálja).</p>
`,
  ex: [
    { id:"m7e1", lvl:"K", db:"iskola", title:"Jegyek névvel",
      task:"Írasd ki minden jegy mellé a diák nevét! Oszlopok: <code>nev</code>, <code>tantargy</code>, <code>jegy</code>.",
      sol:"SELECT diakok.nev, jegyek.tantargy, jegyek.jegy FROM diakok JOIN jegyek ON diakok.id = jegyek.diakid", ord:false,
      hints:["Két tábla adataira van szükség: diakok és jegyek.","A kapcsolat: diakok.id = jegyek.diakid","FROM diakok JOIN jegyek ON diakok.id = jegyek.diakid"],
      struct:"<b>Egymásba ágyazott ciklus + elágazás</b> (lásd a magyarázatot).",
      alt:"WHERE-es kapcsolással: <code>FROM diakok, jegyek WHERE diakok.id = jegyek.diakid</code>." },
    { id:"m7e2", lvl:"K", db:"iskola", title:"Kovács Anna jegyei",
      task:"Milyen jegyeket kapott <b>Kovács Anna</b>? Írasd ki a tantárgyat és a jegyet!",
      sol:"SELECT jegyek.tantargy, jegyek.jegy FROM diakok JOIN jegyek ON diakok.id = jegyek.diakid WHERE diakok.nev = 'Kovács Anna'", ord:false,
      must:[[/Kov[áa]cs Anna/i,"A nevet használd a szűréshez, ne az id-t „kézzel” kikeresve."]],
      hints:["A név a diakok táblában van, a jegy a jegyek táblában → JOIN.","A JOIN után jöhet a WHERE.","... ON diakok.id = jegyek.diakid WHERE diakok.nev = 'Kovács Anna'"],
      struct:"Összekapcsolás + kiválogatás.",
      alt:"Allekérdezéssel: <code>SELECT tantargy, jegy FROM jegyek WHERE diakid = (SELECT id FROM diakok WHERE nev = 'Kovács Anna')</code>. Az <code>WHERE diakid = 1</code> (kézzel kinézett id) érettségin <b>nem fogadható el</b>!" },
    { id:"m7e3", lvl:"K", db:"konyvtar", title:"Novemberi kölcsönzések",
      task:"Adatbázis: <b>könyvtár</b>. Mely könyveket kölcsönözték <b>novemberben</b> (11. hónap)? Írasd ki a könyv címét és a napok számát!",
      sol:"SELECT konyvek.cim, kolcsonzes.napok FROM konyvek JOIN kolcsonzes ON konyvek.id = kolcsonzes.konyvid WHERE kolcsonzes.honap = 11", ord:false,
      hints:["A cím a konyvek, a hónap a kolcsonzes táblában van.","Kapcsolat: konyvek.id = kolcsonzes.konyvid","... WHERE kolcsonzes.honap = 11"],
      struct:"Összekapcsolás + kiválogatás.",
      alt:"—" },
    { id:"m7e4", lvl:"K", db:"iskola", title:"Diákonkénti jegyátlag",
      task:"Írasd ki minden diák nevét és a <b>jegyei átlagát</b> két tizedesre kerekítve (<code>jatl</code>)! Csak azok szerepeljenek, akiknek van jegyük.",
      sol:"SELECT diakok.nev, ROUND(AVG(jegyek.jegy), 2) AS jatl FROM diakok JOIN jegyek ON diakok.id = jegyek.diakid GROUP BY diakok.id, diakok.nev", ord:false,
      hints:["JOIN a két tábla között, aztán csoportosítás.","GROUP BY diakok.nev (vagy biztonságosabban: diakok.id, diakok.nev)","SELECT diakok.nev, ROUND(AVG(jegyek.jegy), 2) AS jatl ... GROUP BY ..."],
      struct:"Összekapcsolás + <b>csoportonkénti átlag</b>.",
      alt:"Ha két azonos nevű diák lenne, a <code>GROUP BY nev</code> összemosná őket – ezért jobb az <code>id</code> szerint (is) csoportosítani." },
    { id:"m7e5", lvl:"E", db:"konyvtar", title:"Ki mit olvasott?",
      task:"Adatbázis: <b>könyvtár</b>. Írasd ki, hogy <b>novemberben</b> ki (olvasó neve) melyik könyvet (cím) vitte ki! Oszlopok: <code>nev</code>, <code>cim</code>.",
      sol:"SELECT o.nev, k.cim FROM olvasok o JOIN kolcsonzes ko ON o.id = ko.olvasoid JOIN konyvek k ON k.id = ko.konyvid WHERE ko.honap = 11", ord:false,
      hints:["Három tábla kell: olvasok – kolcsonzes – konyvek.","Két JOIN: olvasok.id = kolcsonzes.olvasoid és konyvek.id = kolcsonzes.konyvid","Végül WHERE kolcsonzes.honap = 11"],
      struct:"<b>Három egymásba ágyazott ciklus</b> (vagy két egymás utáni összekapcsolás) + elágazás.",
      alt:"WHERE-rel: <code>FROM olvasok, kolcsonzes, konyvek WHERE olvasok.id = kolcsonzes.olvasoid AND konyvek.id = kolcsonzes.konyvid AND honap = 11</code>" },
    { id:"m7e6", lvl:"E", db:"iskola", title:"Akiknek nincs jegyük",
      task:"Mely diákoknak <b>nincs egyetlen jegyük sem</b>? Írasd ki a nevüket!",
      sol:"SELECT nev FROM diakok WHERE id NOT IN (SELECT diakid FROM jegyek)", ord:false,
      hints:["Az INNER JOIN pont őket hagyná ki…","LEFT JOIN: a bal tábla minden sora megmarad, a párnélkülieknél a jegyek mezői NULL-ok.","... LEFT JOIN jegyek j ON d.id = j.diakid WHERE j.id IS NULL"],
      struct:"<b>Eldöntés minden elemre</b>: van-e párja? (<code>if not any(j.diakid == d.id for j in jegyek)</code>)",
      alt:"Allekérdezéssel: <code>SELECT nev FROM diakok WHERE id NOT IN (SELECT diakid FROM jegyek)</code> – ezt a következő modulban tanulod." }
  ],
  quiz: [
    { lvl:"K", q:"Mi kerül az ON után?", a:["A rendezési szempont","A kapcsolómezők egyenlősége","A kiírandó mezők","A tábla neve"], c:1, ex:"pl. ON diakok.id = jegyek.diakid" },
    { lvl:"K", q:"Mi történik, ha elfelejted a kapcsolófeltételt (FROM a, b)?", a:["Hibaüzenet","Minden sort minden sorral párosít","Üres eredmény","Csak az első sor"], c:1, ex:"Descartes-szorzat – nagyon sok sor." },
    { lvl:"E", q:"Mire jó a LEFT JOIN?", a:["Csak a bal tábla mezőit írja ki","A bal tábla pár nélküli sorait is megtartja","Gyorsabb","Rendez"], c:1, ex:"A párnélküli soroknál a jobb oldal NULL." },
    { lvl:"K", q:"Miért írjuk: diakok.nev?", a:["Mert kötelező","Hogy egyértelmű legyen, melyik tábla mezője","Hogy rendezzen","Dísznek"], c:1, ex:"Azonos mezőnevek esetén kötelező, egyébként ajánlott." },
    { lvl:"E", q:"Hány JOIN kell olvasó neve + könyv címe lekérdezéséhez (kapcsolótáblával)?", a:["0","1","2","3"], c:2, ex:"olvasok–kolcsonzes–konyvek: 2 kapcsolat." }
  ],
  test: {
    mc: [
      { lvl:"K", q:"Melyik programozási szerkezet felel meg a JOIN-nak?", a:["Egy ciklus","Egymásba ágyazott ciklusok elágazással","Csak elágazás","Rekurzió"], c:1, ex:"Két ciklus és egy feltétel." },
      { lvl:"K", q:"Mi a JOIN alapértelmezett típusa?", a:["LEFT","INNER","RIGHT","FULL"], c:1, ex:"JOIN = INNER JOIN." },
      { lvl:"E", q:"LEFT JOIN után melyik feltétel adja a pár nélküli sorokat?", a:["WHERE j.id = 0","WHERE j.id IS NULL","WHERE j.id <> NULL","HAVING j.id"], c:1, ex:"A pár nélkülieknél a jobb tábla mezői NULL-ok." }
    ],
    sql: [
      { id:"m7t1", lvl:"K", db:"konyvtar", pts:3, task:"Írasd ki minden kölcsönzésnél az <b>olvasó nevét</b> és azt, <b>hány napig</b> volt kint a könyv!", sol:"SELECT olvasok.nev, kolcsonzes.napok FROM olvasok JOIN kolcsonzes ON olvasok.id = kolcsonzes.olvasoid", ord:false },
      { id:"m7t2", lvl:"K", db:"iskola", pts:3, task:"Írasd ki azoknak a diákoknak a nevét és jegyét, akik <b>matematikából</b> kaptak jegyet!", sol:"SELECT diakok.nev, jegyek.jegy FROM diakok JOIN jegyek ON diakok.id = jegyek.diakid WHERE jegyek.tantargy = 'matematika'", ord:false }
    ]
  }
},
// ---------------------------------------------------------------- 8
{
  id: "m8", n: 8, icon: "🪆", title: "Allekérdezések", lvl: "E", db: "iskola",
  goal: "Lekérdezést ágyazol lekérdezésbe: összehasonlítás átlaggal, maximummal, IN / NOT IN.",
  lesson: `
<h2>Lekérdezés a lekérdezésben ${E}</h2>
<p>Az <b>allekérdezés</b> (subquery) egy zárójelbe tett SELECT, amelynek eredményét a külső lekérdezés felhasználja. Először a <b>belső</b> fut le, aztán a külső.</p>
<div class="video" data-v="sub"></div>
<h3>1. Egyetlen értéket ad (skaláris allekérdezés)</h3>
<pre class="ex" data-db="iskola">SELECT nev, atlag FROM diakok
WHERE atlag > (SELECT AVG(atlag) FROM diakok);</pre>
<p>Nem írhatod helyette, hogy <code>WHERE atlag > AVG(atlag)</code> – a WHERE-ben nem lehet összesítő függvény! És a kiszámolt számot (pl. 3,77) <b>sem írhatod be kézzel</b>: érettségin ez 0 pont, mert az adatok változhatnak.</p>
<h3>2. Holtversenybiztos maximum</h3>
<pre class="ex" data-db="konyvtar">SELECT cim, ar FROM konyvek WHERE ar = (SELECT MAX(ar) FROM konyvek);</pre>
<h3>3. Listát ad – IN, NOT IN</h3>
<pre class="ex" data-db="konyvtar">SELECT nev FROM olvasok
WHERE id IN (SELECT olvasoid FROM kolcsonzes WHERE honap = 9);</pre>
<p>A <code>NOT IN</code> azt adja, akik <b>nincsenek</b> a listában – pl. akik sosem kölcsönöztek.</p>
<h3>4. Táblát ad – allekérdezés a FROM-ban</h3>
<pre class="ex" data-db="iskola">SELECT MAX(letszam) AS legnagyobb_osztaly
FROM (SELECT osztaly, COUNT(*) AS letszam FROM diakok GROUP BY osztaly) AS t;</pre>
<p class="note">💡 MySQL-ben a FROM-beli allekérdezésnek <b>kötelező</b> álnevet adni (<code>AS t</code>).</p>
<h3>Programozási párhuzam</h3>
<pre class="pseudo">atl = sum(s.atlag for s in diakok) / len(diakok)   # belső lekérdezés: összegzés
for s in diakok:                                     # külső: kiválogatás
    if s.atlag > atl:
        print(s.nev)</pre>
<p>Ez <b>két egymás utáni ciklus</b> (nem egymásba ágyazott!): először kiszámoljuk az átlagot, aztán szűrünk vele. Ez a <b>tételek összeépítése</b>.</p>
<h3>Mikor melyik? – döntési segéd</h3>
<table class="info"><tr><th>Kérdés</th><th>Eszköz</th></tr>
<tr><td>„…nál/nél nagyobb, mint az átlag/maximum”</td><td>skaláris allekérdezés</td></tr>
<tr><td>„a legtöbb / legnagyobb” (holtverseny lehet)</td><td><code>= (SELECT MAX …)</code> vagy <code>ORDER BY … LIMIT 1</code></td></tr>
<tr><td>„akik valaha …”</td><td><code>IN (SELECT …)</code> vagy JOIN + DISTINCT</td></tr>
<tr><td>„akik soha / egyszer sem …”</td><td><code>NOT IN (SELECT …)</code> vagy LEFT JOIN … IS NULL</td></tr></table>
`,
  ex: [
    { id:"m8e1", lvl:"E", db:"iskola", title:"Átlag fölött",
      task:"Kiknek <b>jobb</b> az átlaguk az iskolai átlagnál (a diákok átlagainak átlagánál)? Írasd ki a nevüket és az átlagukat!",
      sol:"SELECT nev, atlag FROM diakok WHERE atlag > (SELECT AVG(atlag) FROM diakok)", ord:false,
      must:[[/\(\s*SELECT/i,"Allekérdezéssel számold ki az átlagot – ne írd be kézzel a számot!"]],
      hints:["Először gondold végig: hogyan kapod meg az iskolai átlagot? (AVG)","Ezt az értéket a WHERE-ben kell felhasználni, zárójelben, egy belső SELECT-tel.","WHERE atlag > (SELECT AVG(atlag) FROM diakok)"],
      struct:"<b>Két egymás utáni ciklus</b>: összegzés (átlag), majd kiválogatás. Tételek összeépítése.",
      alt:"Változóval (MySQL): <code>SET @a = (SELECT AVG(atlag) FROM diakok); SELECT nev FROM diakok WHERE atlag > @a;</code> – érettségin az allekérdezés a megszokott." },
    { id:"m8e2", lvl:"E", db:"konyvtar", title:"A legdrágább könyv",
      task:"Melyik a <b>legdrágább</b> könyv? Írasd ki a címét és árát – holtversenybiztos módon, <b>allekérdezéssel</b>!",
      sol:"SELECT cim, ar FROM konyvek WHERE ar = (SELECT MAX(ar) FROM konyvek)", ord:false,
      must:[[/\(\s*SELECT/i,"Ezt a feladatot allekérdezéssel kérjük (MAX a belső SELECT-ben)."]],
      hints:["A legnagyobb árat a MAX(ar) adja.","Azokat a könyveket keresd, amelyeknek az ára EGYENLŐ ezzel.","WHERE ar = (SELECT MAX(ar) FROM konyvek)"],
      struct:"<b>Maximumkiválasztás + kiválogatás</b>: minden olyan elem, amelyik egyenlő a maximummal.",
      alt:"<code>ORDER BY ar DESC LIMIT 1</code> holtverseny esetén csak egy könyvet adna." },
    { id:"m8e3", lvl:"E", db:"konyvtar", title:"Fantasy-olvasók",
      task:"Mely olvasók kölcsönöztek valaha <b>fantasy</b> könyvet? Írasd ki a nevüket (mindenki csak egyszer)!",
      sol:"SELECT nev FROM olvasok WHERE id IN (SELECT olvasoid FROM kolcsonzes WHERE konyvid IN (SELECT id FROM konyvek WHERE mufaj = 'fantasy'))", ord:false,
      hints:["Mely könyvek fantasy-k? → SELECT id FROM konyvek WHERE mufaj = 'fantasy'","Ki vitte ki ezeket? → SELECT olvasoid FROM kolcsonzes WHERE konyvid IN (...)","Végül: SELECT nev FROM olvasok WHERE id IN (...). Egymásba ágyazhatod!"],
      struct:"<b>Keresés / eldöntés</b> minden olvasóra: „van-e olyan kölcsönzése, amely fantasy?” – lépcsőzetes kiválogatás.",
      alt:"JOIN-nal: <code>SELECT DISTINCT o.nev FROM olvasok o JOIN kolcsonzes ko ON o.id = ko.olvasoid JOIN konyvek k ON k.id = ko.konyvid WHERE k.mufaj = 'fantasy'</code> – itt a DISTINCT kell, különben ismétlődnek a nevek!" },
    { id:"m8e4", lvl:"E", db:"konyvtar", title:"Sosem kölcsönzött könyvek",
      task:"Mely könyveket <b>nem kölcsönözték ki egyszer sem</b>? Írasd ki a címüket!",
      sol:"SELECT cim FROM konyvek WHERE id NOT IN (SELECT konyvid FROM kolcsonzes)", ord:false,
      hints:["Melyik könyveket kölcsönözték? Ezek id-i a kolcsonzes.konyvid mezőben vannak.","Azok kellenek, akik NINCSENEK ebben a listában.","WHERE id NOT IN (SELECT konyvid FROM kolcsonzes)"],
      struct:"<b>Eldöntés tagadása</b> minden elemre: <code>if k.id not in kolcsonzott_idk:</code>",
      alt:"<code>SELECT k.cim FROM konyvek k LEFT JOIN kolcsonzes ko ON k.id = ko.konyvid WHERE ko.id IS NULL</code>. Vigyázz: ha az allekérdezés NULL-t is visszaadna, a NOT IN üres eredményt ad!" },
    { id:"m8e5", lvl:"E", db:"iskola", title:"A legnépesebb város",
      task:"Melyik városból jár a <b>legtöbb</b> diák? Írasd ki a várost és a diákok számát (<code>db</code>)!",
      sol:"SELECT varos, COUNT(*) AS db FROM diakok GROUP BY varos ORDER BY db DESC LIMIT 1", ord:true,
      hints:["Városonként számolj (GROUP BY).","Rendezd a darabszám szerint csökkenőbe.","... ORDER BY db DESC LIMIT 1"],
      struct:"Csoportonkénti megszámlálás + <b>maximumkiválasztás</b> a csoportokon.",
      alt:"Holtversenybiztosan: <code>... GROUP BY varos HAVING COUNT(*) = (SELECT MAX(db) FROM (SELECT COUNT(*) AS db FROM diakok GROUP BY varos) AS t)</code>" },
    { id:"m8e6", lvl:"E", db:"konyvtar", title:"A legnépszerűbb könyv",
      task:"Melyik könyvet kölcsönözték a <b>legtöbbször</b>? Írasd ki a címét és a kölcsönzések számát (<code>db</code>)!",
      sol:"SELECT k.cim, COUNT(*) AS db FROM konyvek k JOIN kolcsonzes ko ON k.id = ko.konyvid GROUP BY k.id, k.cim ORDER BY db DESC LIMIT 1", ord:true,
      hints:["A cím a konyvek, a kölcsönzés a kolcsonzes táblában → JOIN.","Könyvenként számolj: GROUP BY k.id, k.cim","Rendezés darabszám szerint csökkenőbe, és csak az első sor."],
      struct:"Összekapcsolás + csoportonkénti megszámlálás + maximumkiválasztás.",
      alt:"Először JOIN nélkül: <code>SELECT konyvid, COUNT(*) ... GROUP BY konyvid</code>, és ezt kapcsolod a konyvek táblához." }
  ],
  quiz: [
    { lvl:"E", q:"Melyik fut le előbb?", a:["A külső lekérdezés","A belső (allekérdezés)","Egyszerre","Véletlenszerű"], c:1, ex:"A belső eredményét használja a külső." },
    { lvl:"E", q:"Miért hibás: WHERE atlag > AVG(atlag)?", a:["Mert az AVG nem létezik","Mert WHERE-ben nem lehet összesítő függvény","Mert hiányzik az AS","Nem hibás"], c:1, ex:"Allekérdezés kell: (SELECT AVG(atlag) FROM diakok)." },
    { lvl:"E", q:"„Akik egyszer sem kölcsönöztek” – mi illik ide?", a:["IN","NOT IN","BETWEEN","LIKE"], c:1, ex:"NOT IN (SELECT olvasoid FROM kolcsonzes)" },
    { lvl:"E", q:"Mi kötelező a FROM-beli allekérdezésnél MySQL-ben?", a:["ORDER BY","Álnév (AS t)","LIMIT","GROUP BY"], c:1, ex:"Every derived table must have its own alias." },
    { lvl:"E", q:"Miért nem írjuk be kézzel az átlag számértékét?", a:["Mert lassú","Mert az adatok változásakor rossz lenne – érettségin 0 pont","Mert nem lehet","Mert szöveg"], c:1, ex:"A lekérdezésnek az adatoktól függetlenül helyesnek kell lennie." }
  ],
  test: {
    mc: [
      { lvl:"E", q:"Mit ad: SELECT nev FROM t WHERE x = (SELECT MIN(x) FROM t)?", a:["A legkisebb x-et","Az összes legkisebb x-ű sor nevét","Egy véletlen nevet","Hibát"], c:1, ex:"Minden minimális sor (holtversenyben is)." },
      { lvl:"E", q:"Mivel helyettesíthető a NOT IN (SELECT …)?", a:["INNER JOIN","LEFT JOIN … WHERE … IS NULL","ORDER BY","DISTINCT"], c:1, ex:"LEFT JOIN + IS NULL." },
      { lvl:"E", q:"Az allekérdezés hány oszlopot adhat vissza IN után?", a:["Bármennyit","Pontosan egyet","Kettőt","Nullát"], c:1, ex:"Az IN egy értéklistát vár: egy oszlop." }
    ],
    sql: [
      { id:"m8t1", lvl:"E", db:"konyvtar", pts:3, task:"Írasd ki azoknak az olvasóknak a nevét, akik <b>soha nem</b> kölcsönöztek!", sol:"SELECT nev FROM olvasok WHERE id NOT IN (SELECT olvasoid FROM kolcsonzes)", ord:false },
      { id:"m8t2", lvl:"E", db:"konyvtar", pts:3, task:"Írasd ki azoknak a könyveknek a címét és árát, amelyek <b>drágábbak az átlagárnál</b>!", sol:"SELECT cim, ar FROM konyvek WHERE ar > (SELECT AVG(ar) FROM konyvek)", ord:false, must:[[/\(\s*SELECT/i,"Az átlagot allekérdezéssel kell kiszámolni."]] }
    ]
  }
},
// ---------------------------------------------------------------- 9
{
  id: "m9", n: 9, icon: "🛠️", title: "Adatmódosítás, táblák, CASE", lvl: "E", db: "konyvtar",
  goal: "Táblát hozol létre, adatot viszel fel, módosítasz, törölsz – és elágazást írsz SQL-ben (CASE).",
  lesson: `
<h2>Nem csak lekérdezés: DDL és DML ${E}</h2>
<p>Az SQL utasítások két nagy csoportja:</p>
<ul><li><b>DDL</b> (adatdefiníció): <code>CREATE TABLE</code>, <code>ALTER TABLE</code>, <code>DROP TABLE</code> – a szerkezetet változtatja.</li>
<li><b>DML</b> (adatkezelés): <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code> (+ <code>SELECT</code>) – az adatokat változtatja.</li></ul>
<p>Emelt szinten előfordul, hogy táblát kell létrehozni, adatot felvinni vagy módosítani (pl. „módosítsa a … értékét”, „törölje azokat, akik …”).</p>
<h3>Tábla létrehozása</h3>
<pre class="ex" data-db="konyvtar">CREATE TABLE tanarok (
  id INT PRIMARY KEY,
  nev VARCHAR(50),
  szak VARCHAR(30)
);
INSERT INTO tanarok (id, nev, szak) VALUES (1, 'Kiss Tamás', 'matematika');
SELECT * FROM tanarok;</pre>
<h3>Adat felvitele – INSERT</h3>
<pre class="sql">INSERT INTO tábla (mező1, mező2, ...) VALUES (érték1, érték2, ...);</pre>
<h3>Módosítás – UPDATE</h3>
<pre class="ex" data-db="konyvtar">UPDATE konyvek SET ar = ar + 100 WHERE mufaj = 'ifjúsági';
SELECT cim, ar FROM konyvek WHERE mufaj = 'ifjúsági';</pre>
<p class="warn">⚠️ Ha az UPDATE-ből vagy a DELETE-ből <b>kimarad a WHERE</b>, az <b>összes sort</b> módosítja / törli! Mindig először írd meg SELECT-ként, nézd meg, mely sorokat érinti, és csak utána alakítsd át.</p>
<h3>Törlés – DELETE</h3>
<pre class="ex" data-db="konyvtar">DELETE FROM kolcsonzes WHERE napok > 25;
SELECT COUNT(*) AS maradt FROM kolcsonzes;</pre>
<p class="note">💡 Ezen a felületen minden futtatás <b>friss adatbázison</b> indul, nyugodtan kísérletezz – semmit nem tudsz elrontani.</p>
<h3>Elágazás SQL-ben: CASE ${E}</h3>
<p>A <code>CASE</code> pontosan olyan, mint a programozásban az <b>if – elif – else</b>:</p>
<pre class="ex" data-db="iskola">SELECT nev, atlag,
  CASE WHEN atlag >= 4.5 THEN 'jeles'
       WHEN atlag >= 3.5 THEN 'jó'
       ELSE 'közepes vagy gyengébb' END AS minosites
FROM diakok;</pre>
<pre class="pseudo">if s.atlag >= 4.5:   m = 'jeles'
elif s.atlag >= 3.5: m = 'jó'
else:                m = 'közepes vagy gyengébb'</pre>
<p>A feltételek <b>sorban</b> értékelődnek ki – az első igaz ág nyer (ezért nem kell a 2. ágba <code>atlag &lt; 4.5</code>). MySQL-ben kétágú elágazásra az <code>IF(feltétel, igaz, hamis)</code> függvény is használható (Access-ben: <code>IIF</code>).</p>
<h3>Vezérlési szerkezetek – összefoglaló táblázat</h3>
<table class="info"><tr><th>Programozás</th><th>SQL</th></tr>
<tr><td>bejárás (ciklus minden elemre)</td><td><code>SELECT … FROM</code></td></tr>
<tr><td>elágazás a ciklusban (kiválogatás)</td><td><code>WHERE</code></td></tr>
<tr><td>if-elif-else egy értékre</td><td><code>CASE WHEN … END</code>, <code>IF()</code></td></tr>
<tr><td>megszámlálás / összegzés / min / max</td><td><code>COUNT / SUM / MIN / MAX</code></td></tr>
<tr><td>szótárba gyűjtés</td><td><code>GROUP BY</code></td></tr>
<tr><td>egymásba ágyazott ciklus</td><td><code>JOIN</code></td></tr>
<tr><td>egymás utáni ciklusok (tételek összeépítése)</td><td>allekérdezés</td></tr>
<tr><td>rendezés</td><td><code>ORDER BY</code></td></tr></table>
<p>Az SQL <b>deklaratív</b> nyelv: azt írod le, <i>mit</i> akarsz, nem azt, <i>hogyan</i>. A ciklusokat az adatbázis-kezelő szervezi meg helyetted.</p>
`,
  ex: [
    { id:"m9e1", lvl:"E", db:"konyvtar", title:"Drágulás",
      task:"A <b>fantasy</b> könyvek ára <b>10%-kal nő</b>. Írd meg a módosító lekérdezést (UPDATE)! Az ellenőrzés a módosítás után lekérdezi a könyvek árát.",
      sol:"UPDATE konyvek SET ar = ar * 1.1 WHERE mufaj = 'fantasy'", check:"SELECT id, ar FROM konyvek", ord:false,
      must:[[/\bUPDATE\b/i,"Módosító lekérdezés kell: UPDATE."],[/\bWHERE\b/i,"WHERE nélkül MINDEN könyv drágulna!"]],
      hints:["UPDATE tábla SET mező = új_érték WHERE feltétel","10%-os növelés: ar * 1.1","UPDATE konyvek SET ar = ar * 1.1 WHERE mufaj = 'fantasy'"],
      struct:"Ciklus + elágazás + <b>értékadás</b>: <code>for k in konyvek: if k.mufaj == 'fantasy': k.ar *= 1.1</code>",
      alt:"<code>SET ar = ar + ar * 0.1</code> ugyanaz. Ha egészre kell kerekíteni: <code>SET ar = ROUND(ar * 1.1)</code>." },
    { id:"m9e2", lvl:"E", db:"konyvtar", title:"Októberi törlés",
      task:"Töröld az <b>októberi</b> (10. hónap) kölcsönzéseket! Az ellenőrzés megszámolja a maradék kölcsönzéseket.",
      sol:"DELETE FROM kolcsonzes WHERE honap = 10", check:"SELECT COUNT(*) FROM kolcsonzes", ord:false,
      must:[[/\bDELETE\b/i,"Törléshez DELETE kell."]],
      hints:["DELETE FROM tábla WHERE feltétel","A hónap mező neve: honap","DELETE FROM kolcsonzes WHERE honap = 10"],
      struct:"Kiválogatás „fordítva”: azokat tartjuk meg, amelyekre a feltétel hamis.",
      alt:"Tipp: előbb <code>SELECT * FROM kolcsonzes WHERE honap = 10</code> – ha ez a jó sorokat mutatja, a SELECT * helyére írd: DELETE." },
    { id:"m9e3", lvl:"E", db:"iskola", title:"Új diák",
      task:"Vedd fel az új diákot: <b>id = 21, Új Ubul, 9.A, F, 2010, Szeged, átlag 4.4, e-mail nincs (NULL)</b>! Az ellenőrzés a 21-es diákot kérdezi le.",
      sol:"INSERT INTO diakok (id, nev, osztaly, nem, szulev, varos, atlag, email) VALUES (21, 'Új Ubul', '9.A', 'F', 2010, 'Szeged', 4.4, NULL)", check:"SELECT * FROM diakok WHERE id = 21", ord:false,
      hints:["INSERT INTO tábla (mezők) VALUES (értékek)","A szövegeket aposztrófba, a számokat nem; az üres értéket NULL-lal adod meg.","INSERT INTO diakok (id, nev, osztaly, nem, szulev, varos, atlag, email) VALUES (21, 'Új Ubul', ...)"],
      struct:"Lista bővítése: <code>diakok.append(...)</code>",
      alt:"Ha minden mezőt megadsz, a mezőlista elhagyható: <code>INSERT INTO diakok VALUES (21, ...)</code> – de a mezőlistával biztonságosabb." },
    { id:"m9e4", lvl:"E", db:"konyvtar", title:"Tanárok tábla",
      task:"Hozd létre a <code>tanarok</code> táblát (<code>id</code> egész, elsődleges kulcs; <code>nev</code> szöveg; <code>szak</code> szöveg), és vidd fel: <b>1, Kiss Tamás, matematika</b> és <b>2, Nagy Éva, informatika</b>!",
      sol:"CREATE TABLE tanarok (id INT PRIMARY KEY, nev VARCHAR(50), szak VARCHAR(30)); INSERT INTO tanarok VALUES (1, 'Kiss Tamás', 'matematika'); INSERT INTO tanarok VALUES (2, 'Nagy Éva', 'informatika')",
      check:"SELECT id, nev, szak FROM tanarok ORDER BY id", ord:true,
      must:[[/CREATE\s+TABLE/i,"A táblát CREATE TABLE-lel hozd létre."]],
      hints:["Először CREATE TABLE tanarok (...); – zárójelben a mezők és típusaik.","Az utasításokat pontosvesszővel válaszd el.","INSERT INTO tanarok VALUES (1, 'Kiss Tamás', 'matematika'); – a második sor ugyanígy."],
      struct:"Adatszerkezet definiálása (mint egy osztály/rekordtípus létrehozása), majd elemek felvétele.",
      alt:"Egy INSERT-tel több sor: <code>INSERT INTO tanarok VALUES (1,'Kiss Tamás','matematika'), (2,'Nagy Éva','informatika');</code>" },
    { id:"m9e5", lvl:"E", db:"iskola", title:"Minősítés CASE-szel",
      task:"Írasd ki a diákok nevét és egy <code>minosites</code> oszlopot: <b>'kitűnő'</b>, ha az átlag legalább 4.5; <b>'jó'</b>, ha legalább 3.5; egyébként <b>'fejlődő'</b>.",
      sol:"SELECT nev, CASE WHEN atlag >= 4.5 THEN 'kitűnő' WHEN atlag >= 3.5 THEN 'jó' ELSE 'fejlődő' END AS minosites FROM diakok", ord:false,
      must:[[/\bCASE\b/i,"Elágazáshoz itt CASE-t használj."]],
      hints:["Ez egy háromágú elágazás → CASE WHEN … THEN … WHEN … THEN … ELSE … END","Az ágak sorrendje számít: a legszigorúbb feltétel legyen elöl.","CASE WHEN atlag >= 4.5 THEN 'kitűnő' WHEN atlag >= 3.5 THEN 'jó' ELSE 'fejlődő' END AS minosites"],
      struct:"<b>Többágú elágazás (if–elif–else)</b> egy ciklus belsejében.",
      alt:"MySQL-ben egymásba ágyazott IF-fel: <code>IF(atlag >= 4.5, 'kitűnő', IF(atlag >= 3.5, 'jó', 'fejlődő'))</code>. Ha fordított sorrendben írnád az ágakat (előbb ≥ 3.5), a jelesek is 'jó'-t kapnának!" }
  ],
  quiz: [
    { lvl:"E", q:"Mi történik: UPDATE konyvek SET ar = 0 (WHERE nélkül)?", a:["Hiba","Minden könyv ára 0 lesz","Semmi","Csak az első könyv ára"], c:1, ex:"WHERE nélkül minden sort módosít." },
    { lvl:"E", q:"Melyik DDL utasítás?", a:["SELECT","UPDATE","CREATE TABLE","DELETE"], c:2, ex:"A DDL a szerkezetet definiálja." },
    { lvl:"E", q:"Melyik programozási szerkezet a CASE WHEN?", a:["Ciklus","Elágazás (if-elif-else)","Függvény","Rekurzió"], c:1, ex:"Többágú elágazás." },
    { lvl:"E", q:"Hogyan adsz meg üres értéket INSERT-ben?", a:["''","0","NULL","-"], c:2, ex:"NULL" },
    { lvl:"E", q:"Mi a biztonságos módszer DELETE előtt?", a:["Nincs ilyen","Előbb SELECT-tel megnézni, mely sorokat érinti","Mindig az egész táblát törölni","LIMIT 0"], c:1, ex:"SELECT * … WHERE … → ha jó, akkor DELETE." }
  ],
  test: {
    mc: [
      { lvl:"E", q:"Melyik utasítás vesz fel új sort?", a:["ADD","INSERT INTO","UPDATE","CREATE ROW"], c:1, ex:"INSERT INTO … VALUES …" },
      { lvl:"E", q:"CASE WHEN x>10 THEN 'A' WHEN x>5 THEN 'B' ELSE 'C' END – mi lesz x=12-re?", a:["A","B","C","A és B"], c:0, ex:"Az első igaz ág nyer." },
      { lvl:"E", q:"Mi az SQL jellege?", a:["Imperatív","Deklaratív – azt írod le, mit akarsz","Gépi kód","Objektumorientált"], c:1, ex:"Deklaratív nyelv." }
    ],
    sql: [
      { id:"m9t1", lvl:"E", db:"konyvtar", pts:3, task:"A <b>kisteleki</b> olvasók Szegedre költöztek. Módosítsd a városukat <b>Szeged</b>-re! (Az ellenőrzés az olvasók városait kérdezi le.)", sol:"UPDATE olvasok SET varos = 'Szeged' WHERE varos = 'Kistelek'", check:"SELECT id, varos FROM olvasok", ord:false },
      { id:"m9t2", lvl:"E", db:"konyvtar", pts:3, task:"Írasd ki a könyvek címét és egy <code>meret</code> oszlopot: <b>'vastag'</b>, ha 500 oldalnál több, egyébként <b>'vékony'</b>!", sol:"SELECT cim, CASE WHEN oldalszam > 500 THEN 'vastag' ELSE 'vékony' END AS meret FROM konyvek", ord:false }
    ]
  }
}
];

// ===== PRÓBAÉRETTSÉGIK =====
const EXAMS = [
  { id:"xk", lvl:"K", title:"Középszintű próbaérettségi – Mozi", db:"mozi", minutes:30, pts:15,
    intro:"Az adatbázis filmeket és rendezőiket tartalmazza. A <code>filmek.rendezoid</code> a <code>rendezok.id</code>-re hivatkozik. Készítse el az alábbi lekérdezéseket! Csak a kért mezők jelenjenek meg. (A nézőszám kitalált adat.)",
    tasks:[
      { id:"xk1", pts:2, lvl:"K", task:"<b>2.</b> Listázza ki a <b>2000 után</b> bemutatott filmek címét és bemutatási évét! A lista legyen év szerint növekvő, azon belül cím szerint rendezett.", sol:"SELECT cim, ev FROM filmek WHERE ev > 2000 ORDER BY ev, cim", ord:true },
      { id:"xk2", pts:2, lvl:"K", task:"<b>3.</b> Hány <b>sci-fi</b> műfajú film van az adatbázisban?", sol:"SELECT COUNT(*) FROM filmek WHERE mufaj = 'sci-fi'", ord:false },
      { id:"xk3", pts:2, lvl:"K", task:"<b>4.</b> Melyik a <b>leghosszabb</b> film? Adja meg a címét és a játékidejét!", sol:"SELECT cim, hossz FROM filmek WHERE hossz = (SELECT MAX(hossz) FROM filmek)", ord:false },
      { id:"xk4", pts:3, lvl:"K", task:"<b>5.</b> Műfajonként adja meg a filmek számát és átlagos hosszát egészre kerekítve!", sol:"SELECT mufaj, COUNT(*), ROUND(AVG(hossz)) FROM filmek GROUP BY mufaj", ord:false },
      { id:"xk5", pts:3, lvl:"K", task:"<b>6.</b> Listázza ki a <b>magyar</b> (Magyarország) rendezők filmjeinek címét a rendező nevével együtt!", sol:"SELECT filmek.cim, rendezok.nev FROM filmek JOIN rendezok ON rendezok.id = filmek.rendezoid WHERE rendezok.orszag = 'Magyarország'", ord:false },
      { id:"xk6", pts:3, lvl:"K", task:"<b>7.</b> Összesen hány ezer néző látta <b>Christopher Nolan</b> filmjeit?", sol:"SELECT SUM(filmek.nezoszam) FROM filmek JOIN rendezok ON rendezok.id = filmek.rendezoid WHERE rendezok.nev = 'Christopher Nolan'", ord:false, must:[[/Nolan/i,"A rendező nevével szűrj, ne kézzel kikeresett azonosítóval!"]] }
    ]},
  { id:"xe", lvl:"E", title:"Emelt szintű próbaérettségi – Futóverseny", db:"verseny", minutes:70, pts:35,
    intro:"Az adatbázis futók, versenyek és eredmények adatait tartalmazza. Az <code>eredmenyek.futoid</code> a <code>futok.id</code>-re, az <code>eredmenyek.versenyid</code> a <code>versenyek.id</code>-re hivatkozik. Az egyéni indulók <code>egyesulet</code> mezője NULL. Készítse el SQL-utasításokkal az alábbi feladatokat! A megoldásban ne használjon kézzel kikeresett azonosítót vagy kiszámolt értéket.",
    tasks:[
      { id:"xe1", pts:3, lvl:"E", task:"<b>2.</b> Listázza ki a <b>szegedi</b> versenyek nevét, évét és távját év, azon belül név szerint rendezve!", sol:"SELECT nev, ev, tav FROM versenyek WHERE varos = 'Szeged' ORDER BY ev, nev", ord:true },
      { id:"xe2", pts:4, lvl:"E", task:"<b>3.</b> Adja meg a <b>női</b> futók nevét és 2026-os életkorát (<code>kor</code>), életkor szerint csökkenő sorrendben!", sol:"SELECT nev, 2026 - szulev AS kor FROM futok WHERE nem = 'N' ORDER BY kor DESC", ord:true },
      { id:"xe3", pts:4, lvl:"E", task:"<b>4.</b> Versenyenként adja meg a verseny nevét, évét és a célba érkezők számát!", sol:"SELECT v.nev, v.ev, COUNT(*) AS letszam FROM versenyek v JOIN eredmenyek e ON v.id = e.versenyid GROUP BY v.id, v.nev, v.ev", ord:false },
      { id:"xe4", pts:4, lvl:"E", task:"<b>5.</b> Ki nyerte a <b>2024-es Tisza-parti futást</b>? Adja meg a nevét és az idejét!", sol:"SELECT f.nev, e.ido FROM futok f JOIN eredmenyek e ON f.id = e.futoid JOIN versenyek v ON v.id = e.versenyid WHERE v.nev = 'Tisza-parti futás' AND v.ev = 2024 AND e.helyezes = 1", ord:false, must:[[/Tisza/i,"A verseny nevével és évével szűrj, ne kikeresett azonosítóval!"]] },
      { id:"xe5", pts:5, lvl:"E", task:"<b>6.</b> Egyesületenként adja meg a futók számát! Az egyéni indulók (NULL) ne szerepeljenek. A lista darabszám szerint csökkenő, azonos darabszám esetén egyesületnév szerint növekvő legyen.", sol:"SELECT egyesulet, COUNT(*) AS db FROM futok WHERE egyesulet IS NOT NULL GROUP BY egyesulet ORDER BY db DESC, egyesulet", ord:true },
      { id:"xe6", pts:5, lvl:"E", task:"<b>7.</b> Ki az a futó, aki <b>egyetlen versenyen sem</b> indult?", sol:"SELECT nev FROM futok WHERE id NOT IN (SELECT futoid FROM eredmenyek)", ord:false },
      { id:"xe7", pts:5, lvl:"E", task:"<b>8.</b> A <b>10 km-es</b> versenyeken mely futások voltak <b>gyorsabbak</b> a 10 km-es versenyek átlagidejénél? Adja meg a futó nevét, a verseny évét és az időt, idő szerint növekvően!", sol:"SELECT f.nev, v.ev, e.ido FROM futok f JOIN eredmenyek e ON f.id = e.futoid JOIN versenyek v ON v.id = e.versenyid WHERE v.tav = 10 AND e.ido < (SELECT AVG(e2.ido) FROM eredmenyek e2 JOIN versenyek v2 ON v2.id = e2.versenyid WHERE v2.tav = 10) ORDER BY e.ido", ord:true, must:[[/\(\s*SELECT/i,"Az átlagidőt allekérdezéssel számold ki!"]] },
      { id:"xe8", pts:5, lvl:"E", task:"<b>9.</b> Kik indultak <b>legalább 3</b> versenyen? Adja meg a nevüket és az indulásaik számát!", sol:"SELECT f.nev, COUNT(*) AS db FROM futok f JOIN eredmenyek e ON f.id = e.futoid GROUP BY f.id, f.nev HAVING COUNT(*) >= 3", ord:false }
    ]}
];
