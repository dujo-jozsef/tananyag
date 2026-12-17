/* Föci-Pálya – alapadatok, szintek, vizsgák, archívum, infó.
   Leckék: alap.js, kozep.js, emelt.js · Térkép, 3D labor, kísérletek, videók: labor.js */
window.COURSE = {
  id: 'foldrajz',
  name: 'Föci-Pálya – földrajz nulláról az érettségiig',
  icon: '🌍',
  brandHTML: 'Föci-<b>Pálya</b>',
  goal: 50,
  glossName: 'Fogalomtár',
  datesName: '📅 Évszámok',
  memDatesName: 'Évszám – esemény',
  dateQ: 'Melyik évben történt?',
  dateQ2: 'Mi történt ebben az évben?',
  orderGameName: 'Időrend',
  orderGameDesc: 'Felfedezések, katasztrófák, egyezmények – mi történt előbb?',
  ranks: [[0, 'Turista', '🎒'], [200, 'Túrázó', '🥾'], [600, 'Térképész', '🗺️'], [1200, 'Expedíciós tag', '🧭'], [2500, 'Kutató', '🔭'], [5000, 'Professzor', '🎓'], [9000, 'Érettségi-bajnok', '👑']],
  levels: [
    { id: 'A', name: 'Alap', sub: 'nulláról indulva · Föld, térkép, Magyarország', ic: '🌱', col: '#2f9e44' },
    { id: 'K', name: 'Közép', sub: 'középszintű érettségi · geoszférák, népesség, gazdaság', ic: '🚀', col: '#1971c2' },
    { id: 'E', name: 'Emelt', sub: 'emelt szintű érettségi · régiók, Magyarország, globális kérdések', ic: '🏆', col: '#862e9c' }
  ],
  tracks: [],
  extraNav: [{ hash: 'terkep', label: '🗺️ Térkép' }, { hash: 'labor', label: '🧪 Labor' }, { hash: 'videok', label: '🎬 Videók' }],
  examIntro: 'A próbavizsgák a földrajzérettségi szerkezetét követik: topográfiai (vaktérképes) rész, adat- és forráselemzés, vegyes feladatok. A térképes és a tesztrészt a gép javítja, a kifejtős részt te értékeled. Lent megtalálod az előző évek hivatalos feladatsorait is.',
  examNote: 'Ez gyakorló vizsga: a kifejtős rész pontszáma a saját értékelésed. Ha bizonytalan vagy, mutasd meg a tanárodnak!',
  exams: [
    {
      id: 'vizsga-a', lvl: 'A', ic: '🥉', t: 'Alapszintű próbavizsga', sub: 'Az alap pályák anyagából', time: 60, c2: '#1b4332',
      desc: 'A Föld mozgásai, térképismeret, kőzetek és Magyarország földrajza – ellenőrizd az alapokat, mielőtt a közép szintre lépsz.',
      grades: [[80, 'Kiváló alapok! Jöhet a közép szint. 🚀'], [60, 'Jó alapok, néhány részt még ismételj át.'], [40, 'Elindultál – ismételd át a gyengébb pályákat.'], [0, 'Nézd át újra az alap leckéket!']],
      parts: [
        { kind: 'topo', t: 'Topográfia: Magyarország', short: 'térkép', pts: 25, n: 8, regions: ['hu'], d: '8 vaktérképes kérdés Magyarországról.' },
        { kind: 'test', t: 'Vegyes feladatok', short: 'teszt', n: 20, pts: 45, d: '20 kérdés az alap pályák anyagából.' },
        { kind: 'essay', t: 'Rövid kifejtés', short: 'kifejtés', pts: 30, words: [80, 160], d: 'Írj rövid, szakszerű magyarázatot!',
          ask: 'Válassz egy témát, és fejtsd ki 80–160 szóban!',
          prompts: [
            { t: 'Magyarázd meg, miért váltakoznak az évszakok a Földön!', tips: ['A Föld forgástengelye kb. 23,5°-kal ferde a keringés síkjának merőlegeséhez képest, és iránya állandó.', 'Keringés közben hol az északi, hol a déli félteke fordul jobban a Nap felé.', 'Ettől változik a napsugarak hajlásszöge és a nappalok hossza.', 'Nem a Nap–Föld távolság okozza (az északi félteke telén van a Föld közelebb a Naphoz).'] },
            { t: 'Mutasd be Magyarország egyik nagytáját (pl. az Alföldet vagy a Dunántúli-középhegységet)!', tips: ['Elhelyezkedés, felszín (síkság, hegység), kőzetek.', 'Éghajlati jellemzők, vizek.', 'Gazdasági hasznosítás (mezőgazdaság, ipar, turizmus).', 'Legalább 3 helyes földrajzi név (város, hegy, folyó).'] }
          ],
          crit: [['A témáról szól, szakszerű', 6], ['Legalább 4 helyes szakkifejezést használ', 8], ['Pontos tények, nincs tárgyi tévedés', 8], ['Ok-okozati összefüggéseket is megmutat', 4], ['Érthető, rendezett szöveg', 4]] }
      ]
    },
    {
      id: 'vizsga-k', lvl: 'K', ic: '🥈', t: 'Középszintű érettségi próba', sub: 'Topográfia + földrajzi ismeretek', time: 120, c2: '#0b3d91',
      desc: 'A valódi középszintű írásbeli 120 perces. Az I. feladatlap 20 perces topográfiai rész, segédeszköz nélkül. A II. feladatlap 100 perces földrajzi ismeretekről szóló rész, ahol már használható a középiskolai földrajzi atlasz, a számológép és a vonalzó. Ez a próba ugyanezt a szerkezetet követi.',
      grades: [[80, 'Ez jeles szint! 🏆'], [60, 'Ez jó szint – a 4-es körül vagy.'], [40, 'Közepes szint – ismételd át a gyengébb pályákat.'], [25, 'Elégséges körül – van még mit gyakorolni.'], [0, 'Most még kevés – ismételd át a közép pályákat!']],
      parts: [
        { kind: 'topo', t: 'I. Topográfiai feladatlap', short: 'topográfia', pts: 25, n: 12, regions: ['hu', 'eu', 'world'], d: '12 vaktérképes kérdés: Magyarország, Európa, a világ.' },
        { kind: 'read', t: 'II/A. Adatelemzés: Magyarország népessége', short: 'adatelemzés', pts: 20, d: 'Szöveg és adatok, 8 kérdés.',
          title: 'Fogyó és öregedő népesség',
          srcNote: 'A szöveget a Föci-Pálya szerkesztője írta; a számok kerekítettek, a KSH népszámlálási adatai nyomán.',
          text: 'Magyarország népessége 1980-ban érte el a csúcsát, kb. 10,7 millió fővel. Azóta a népesség folyamatosan csökken: a 2022-es népszámlálás szerint kb. 9,6 millióan éltek az országban.\n\nA csökkenés fő oka a természetes fogyás: évtizedek óta több ember hal meg, mint ahány születik. A születésszám alacsony, egy nőre átlagosan 2-nél kevesebb gyermek jut, holott a népesség szinten tartásához kb. 2,1 kellene. A halálozás magas szintje részben a szív- és érrendszeri betegségekkel, valamint az életmóddal függ össze.\n\nA népesség öregszik: nő a 65 év felettiek, csökken a 15 év alattiak aránya. A korfa (népességpiramis) ezért alul keskenyedő, „urna” alakú. Ez hosszú távon kihívást jelent a nyugdíjrendszer és az egészségügy számára.\n\nA népesség területi eloszlása is egyenlőtlen: a budapesti agglomeráció népessége nő, míg sok kistelepülés – különösen az ország keleti és délnyugati részén – elnéptelenedik. A belföldi vándorlás iránya jellemzően a nagyobb városok és a főváros környéke felé mutat.',
          q: [
            'Mikor volt Magyarország népessége a legnagyobb? | 1980 körül | 1920-ban | 2022-ben | 1945-ben',
            'Mi a népességfogyás fő oka? | a természetes fogyás | a nagyarányú bevándorlás | a magas születésszám | a háború',
            'Mit jelent a természetes fogyás? | több a halálozás, mint a születés | több a születés, mint a halálozás | sokan vándorolnak ki | sokan vándorolnak be',
            'Hány gyermek kellene átlagosan egy nőre a népesség szinten tartásához? | kb. 2,1 | kb. 1,2 | kb. 3,5 | kb. 5',
            'Milyen alakú egy öregedő népesség korfája? | alul keskenyedő, urna alakú | széles alapú piramis | téglalap | fordított T alakú',
            'A szöveg szerint a budapesti agglomeráció népessége csökken. | H',
            'Melyik korcsoport aránya nő egy öregedő társadalomban? | a 65 év felettieké | a 15 év alattiaké | a 20–30 éveseké | egyik sem',
            'A 2022-es népszámlálás szerint kb. 9,6 millióan éltek Magyarországon. | I'
          ] },
        { kind: 'test', t: 'II/B. Földrajzi ismeretek', short: 'ismeretek', n: 24, pts: 55, d: '24 kérdés: természet- és társadalomföldrajz, számítások, fogalmak.' }
      ]
    },
    {
      id: 'vizsga-e', lvl: 'E', ic: '🥇', t: 'Emelt szintű érettségi próba', sub: 'Atlasz nélkül, egy feladatsorban', time: 180, c2: '#3b0764',
      desc: 'Az emelt szintű írásbeli 240 perces, egyben kapod meg a feladatsort, és atlasz nem használható. Kb. 20%-a topográfia, emellett zárt és nyílt végű feladatok, esszé és rajzos feladatok is lehetnek. Ez a próba topográfiával, forráselemzéssel, vegyes feladatokkal és esszével gyakoroltat.',
      grades: [[80, 'Emelt szinten is kiváló! 👑'], [60, 'Jó emelt szint – így már komoly pontokat hozhatsz.'], [40, 'Közepes emelt szint – az összefüggéseken még dolgozz!'], [0, 'Ismételd át az emelt pályákat, és próbáld újra!']],
      parts: [
        { kind: 'topo', t: '1. Topográfia', short: 'topográfia', pts: 20, n: 15, regions: ['hu', 'eu', 'world'], d: '15 vaktérképes kérdés.' },
        { kind: 'read', t: '2. Forráselemzés: az energiaátmenet', short: 'forrás', pts: 20, d: 'Szöveg, 10 kérdés.',
          title: 'Szél, Nap és atom: az áram jövője',
          srcNote: 'A szöveget a Föci-Pálya szerkesztője írta gyakorlás céljára.',
          text: 'A világ villamosenergia-termelésének nagy része még mindig fosszilis tüzelőanyagokból – szénből és földgázból – származik. Elégetésük szén-dioxidot juttat a légkörbe, amely a legfontosabb, ember által kibocsátott üvegházgáz. Ezért sok ország tűzte ki célul a karbonsemlegességet: azt, hogy kibocsátását nettó nullára csökkenti.\n\nA megújuló energiaforrások – a nap-, szél-, víz- és geotermikus energia, valamint a biomassza – kibocsátása működés közben elhanyagolható. A nap- és szélenergia ára az elmúlt évtizedben jelentősen csökkent, ám termelésük időjárásfüggő: éjszaka nincs napenergia, szélcsendben nem forognak a turbinák. Ezért fontos az energiatárolás (akkumulátorok, szivattyús tározók) és a fejlett, összekapcsolt villamosenergia-hálózat.\n\nA vízenergia ott jelentős, ahol nagy esésű és vízhozamú folyók vannak (pl. Norvégia, Brazília). A geotermikus energiát vulkanikus területeken, például Izlandon hasznosítják széles körben. Magyarország geotermikus adottságai is kedvezőek, mert a földkéreg itt vékonyabb az átlagosnál, ezért a hőmérséklet a mélységgel gyorsan nő.\n\nAz atomenergia nem bocsát ki szén-dioxidot, és időjárástól függetlenül termel, de hosszú távon megoldandó a radioaktív hulladék elhelyezése, és a balesetek (Csernobil 1986, Fukusima 2011) a biztonság kérdésére is felhívták a figyelmet. Magyarországon a Paksi Atomerőmű termeli az áram jelentős részét.',
          q: [
            'Melyik a legfontosabb, ember által kibocsátott üvegházgáz a szöveg szerint? | szén-dioxid | oxigén | nitrogén | ózon',
            'Mit jelent a karbonsemlegesség? | a nettó kibocsátás nullára csökkentését | a szénbányák bezárását | csak atomenergia használatát | a szén importját',
            'Mi a nap- és szélenergia legfőbb hátránya a szöveg szerint? | időjárásfüggő a termelésük | nagyon drágák | sok CO₂-t bocsátanak ki | radioaktív hulladékot termelnek',
            'Hol jelentős a vízenergia? | ahol nagy esésű és vízhozamú folyók vannak | sivatagokban | sík vidékeken, kis folyóknál | csak tengerparton',
            'Miért kedvezőek Magyarország geotermikus adottságai? | a földkéreg itt vékonyabb, a hőmérséklet gyorsan nő a mélységgel | sok vulkán működik | sok gleccser van | a tenger közel van',
            'Az atomerőművek működés közben sok szén-dioxidot bocsátanak ki. | H',
            'Melyik országban hasznosítják széles körben a geotermikus energiát a szöveg szerint? | Izland | Hollandia | Egyiptom | Lengyelország',
            'Melyik évben történt a csernobili baleset? | 1986 | 2011 | 1979 | 1957',
            'Mire szolgál a szivattyús tározó? | energiatárolásra | ivóvíz tisztítására | árvízvédelemre kizárólag | szén szállítására',
            'A szöveg szerint a nap- és szélenergia ára jelentősen csökkent. | I'
          ] },
        { kind: 'test', t: '3. Feladatsor', short: 'feladatsor', n: 26, pts: 40, d: '26 kérdés a közép és emelt pályák anyagából.' },
        { kind: 'essay', t: '4. Esszé', short: 'esszé', pts: 20, words: [200, 400], d: 'Gyakorló esszé: folyamatok, okok és következmények bemutatása.',
          ask: 'Válassz egy esszétémát!',
          prompts: [
            { t: '**A monszun.** Mutasd be a monszun kialakulásának okát és hatását Dél- és Délkelet-Ázsia mezőgazdaságára és népességére!', tips: ['Ok: a szárazföld és az óceán eltérő felmelegedése → nyáron a szárazföld fölött alacsony, télen magas légnyomás.', 'Nyári monszun: az óceán felől nedves légtömegek, bőséges csapadék; téli monszun: száraz szél a szárazföld felől.', 'A domborzat (Himalája) szerepe a csapadékban.', 'Hatás: rizstermesztés (öntözéses), nagy népsűrűség, árvizek és aszályok kockázata.'] },
            { t: '**A Duna.** Mutasd be a Duna jelentőségét Magyarország és Európa számára (vízrajz, közlekedés, energia, idegenforgalom, környezeti kérdések)!', tips: ['Vízrajz: Fekete-erdőben ered, a Fekete-tengerbe ömlik; Európa második leghosszabb folyója (kb. 2850 km).', 'Szakaszjelleg: felső, középső, alsó szakasz; Visegrádi-szoros (Duna-kanyar).', 'Közlekedés: Rajna–Majna–Duna-csatorna – Északi-tenger–Fekete-tenger vízi út.', 'Energia: vízerőművek (pl. Vaskapu), hűtővíz (Paks).', 'Idegenforgalom: Budapest, Duna-kanyar; környezet: árvizek, kotrás, szennyezés.'] }
          ],
          crit: [['Feladatmegértés: a kérdésre fókuszál', 2], ['A fő folyamatok, okok és következmények hiánytalanok', 8], ['Szakkifejezések és földrajzi nevek pontos használata', 4], ['Összefüggések feltárása (természeti ↔ társadalmi)', 4], ['Felépítés, nyelvi kifejezés', 2]] }
      ]
    }
  ],
  examExtraHTML: `
<h2 class="sec">🗂️ Előző évek érettségi feladatsorai</h2>
<div class="card info">
<p>Az Oktatási Hivatal minden korábbi érettségi feladatsort közzétesz a <b>javítási-értékelési útmutatóval</b> együtt. Oldd meg őket időre – középszinten az I. feladatlapot 20 perc alatt, atlasz nélkül –, majd javítsd ki az útmutató alapján!</p>
<ul>
<li>🔎 <a href="https://dari.oktatas.hu/erett_ut_keres" target="_blank" rel="noopener"><b>Az Oktatási Hivatal érettségi feladatsor-keresője</b></a> – válaszd a <i>Földrajz</i> tárgyat, a szintet és a vizsgaidőszakot.</li>
<li>📰 <a href="https://eduline.hu/erettsegi-felveteli/20250516_foldrajzerettsegi-hivatalos-megoldasok-erettsegi-2025" target="_blank" rel="noopener">2025. május – közép és emelt feladatsor + hivatalos megoldás (Eduline)</a></li>
<li>📰 <a href="https://eduline.hu/erettsegi_felveteli/20240517_foldrajzerettsegi_2024_kozepszint_emelt_szint_feladatsor" target="_blank" rel="noopener">2024. május – feladatsorok és hivatalos megoldások (Eduline)</a></li>
</ul>
<h3>Néhány korábbi középszintű téma</h3>
<div class="scroll"><table>
<tr><th>Vizsga</th><th>Néhány téma</th><th>Hol gyakorolhatod?</th></tr>
<tr><td>2023. május</td><td>egy nyugat-európai ország vaktérképe, világörökség, geoláda</td><td>🗺️ Térkép (Európa), Európa regionális földrajza</td></tr>
<tr><td>2022. május</td><td>Ausztrália, Skandinávia és Magyarország vaktérképe</td><td>🗺️ Térkép, Kontinensek, Magyarország</td></tr>
<tr><td>2021. május</td><td>Golf-áramlat, sarkköri öv, anyakőzet</td><td>Vízburok, Földrajzi övezetesség, Kőzetek</td></tr>
<tr><td>2011. május</td><td>valutaárfolyamok, gazdasági szektorok, a Föld és a légkör szerkezete</td><td>Világgazdaság, Légkör, A Föld szerkezete</td></tr>
</table></div>
<p class="mut">A témákat sajtóbeszámolók alapján gyűjtöttük.</p>
</div>`,
  info: `
<h1>ℹ️ A Föci-Pálya és a földrajzérettségi</h1>
<p>Nulláról indulva, három szinten vezet el az érettségiig. A <b>🗺️ Térkép</b> menüben vaktérképes topográfiai gyakorlót, a <b>🧪 Labor</b> menüben forgatható 3D modelleket és virtuális kísérleteket, a <b>🎬 Videók</b> menüben animált magyarázókat találsz.</p>
<h2>Az írásbeli érettségi</h2>
<div class="scroll"><table><tr><th></th><th>Középszint</th><th>Emelt szint</th></tr>
<tr><td><b>Időtartam</b></td><td>120 perc</td><td>240 perc</td></tr>
<tr><td><b>Felépítés</b></td><td>I. feladatlap: topográfia, 20 perc, segédeszköz nélkül · II. feladatlap: földrajzi ismeretek, 100 perc</td><td>egy feladatsor, kb. 20%-a topográfia; zárt és nyílt végű feladatok, esszé, rajzos feladatok</td></tr>
<tr><td><b>Segédeszköz</b></td><td>a II. feladatlaphoz középiskolai földrajzi atlasz, zsebszámológép, vonalzó</td><td>számológép, körző, vonalzó – atlasz NEM használható</td></tr></table></div>
<p>A pontos, aktuális követelményeket mindig nézd meg az Oktatási Hivatal honlapján (oktatas.hu)!</p>
<h2>Tippek</h2>
<ul><li>A topográfiát naponta 5 percet gyakorold a Térkép menüben – ez biztos pont.</li><li>Az atlaszt a vizsga előtt lapozd át: tudd, mit hol találsz benne.</li><li>Számítási feladatnál írd le a mértékegységet (km, °C, mm, fő/km²).</li></ul>
<p class="mut">A térképek a Natural Earth nyilvános adatain alapuló world-atlas csomagból készülnek.</p>`
};
