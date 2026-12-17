/* Bio-Pálya – alapadatok, szintek, vizsgák, archívum, infó.
   Leckék: alap.js, kozep.js, emelt.js · 3D labor, kísérletek, videók: labor.js */
window.COURSE = {
  id: 'biologia',
  name: 'Bio-Pálya – biológia nulláról az érettségiig',
  icon: '🧬',
  brandHTML: 'Bio-<b>Pálya</b>',
  goal: 50,
  glossName: 'Fogalomtár',
  datesName: '📅 Felfedezések',
  memDatesName: 'Évszám – felfedezés',
  dateQ: 'Melyik évben történt?',
  dateQ2: 'Mi kapcsolódik ehhez az évszámhoz?',
  orderGameName: 'Tudománytörténeti időrend',
  orderGameDesc: 'Tedd sorba a nagy biológiai felfedezéseket!',
  ranks: [[0, 'Csíra', '🌱'], [200, 'Sejt', '🦠'], [600, 'Szövet', '🧫'], [1200, 'Szerv', '🫀'], [2500, 'Kutató', '🔬'], [5000, 'Professzor', '🎓'], [9000, 'Érettségi-bajnok', '👑']],
  levels: [
    { id: 'A', name: 'Alap', sub: 'nulláról indulva · sejt, molekulák, ökológia', ic: '🌱', col: '#2f9e44' },
    { id: 'K', name: 'Közép', sub: 'középszintű érettségi · anyagcsere, genetika, ember', ic: '🚀', col: '#1971c2' },
    { id: 'E', name: 'Emelt', sub: 'emelt szintű érettségi · molekuláris biológia, evolúció', ic: '🏆', col: '#862e9c' }
  ],
  tracks: [],
  extraNav: [{ hash: 'labor', label: '🧪 Labor' }, { hash: 'videok', label: '🎬 Videók' }],
  examIntro: 'A próbavizsgák a biológia-érettségi feladattípusait követik: szöveg- és ábraelemzés, vegyes feladatok, kifejtés. A tesztet a gép javítja, a kifejtős részt te értékeled a megadott szempontok alapján. Lent megtalálod az előző évek hivatalos feladatsorait is.',
  examNote: 'Ez gyakorló vizsga: a kifejtős rész pontszáma a saját értékelésed. Ha bizonytalan vagy, mutasd meg a tanárodnak!',
  exams: [
    {
      id: 'vizsga-a', lvl: 'A', ic: '🥉', t: 'Alapszintű próbavizsga', sub: 'Az alap pályák anyagából', time: 60, c2: '#1b4332',
      desc: 'Sejt, biológiai molekulák, élővilág, ökológia – ellenőrizd az alapokat, mielőtt a közép szintre lépsz.',
      grades: [[80, 'Kiváló alapok! Jöhet a közép szint. 🚀'], [60, 'Jó alapok, néhány részt még ismételj át.'], [40, 'Elindultál – ismételd át a gyengébb pályákat.'], [0, 'Nézd át újra az alap leckéket!']],
      parts: [
        { kind: 'read', t: 'Szövegelemzés', short: 'szöveg', pts: 20, d: 'Ismeretterjesztő szöveg és 8 kérdés.',
          title: 'A Balaton kékalgái',
          srcNote: 'A szöveget a Bio-Pálya szerkesztője írta gyakorlás céljára.',
          text: 'Forró, szélcsendes nyarakon a tavak vize néha zöldes, zavaros lesz. Ilyenkor gyakran a cianobaktériumok, népszerű nevükön kékalgák szaporodnak el. Bár algának hívjuk őket, valójában baktériumok: sejtjükben nincs valódi sejtmag, mégis képesek fotoszintézisre, ugyanúgy, mint a növények.\n\nA tömeges elszaporodást vízvirágzásnak nevezik. Leggyakoribb oka, hogy a vízbe a mezőgazdaságból és a szennyvízből sok foszfát és nitrát kerül. Ezek a tápanyagok a fotoszintetizáló szervezetek gyors növekedését segítik. A folyamatot eutrofizációnak nevezzük.\n\nA vízvirágzás veszélyes is lehet. Amikor a sok alga elpusztul, a lebontásukat végző baktériumok rengeteg oxigént fogyasztanak, így a halak fulladhatnak. Egyes cianobaktériumok mérgező anyagokat is termelnek.\n\nA Balatonon az 1980-as évek elején súlyos vízminőségi problémák jelentkeztek. A Kis-Balaton védőrendszer kiépítése és a szennyvíztisztítás javítása óta a tó vize sokat javult: a Zala folyó hordalékának és tápanyagainak egy része a Kis-Balaton mocsárvilágában rakódik le, mielőtt a tóba érne.',
          q: [
            'Milyen élőlények a kékalgák valójában? | baktériumok | növények | gombák | állatok',
            'A kékalgák sejtjében valódi sejtmag van. | H',
            'Mit nevezünk vízvirágzásnak? | az algák tömeges elszaporodását | a vízinövények virágzását | a víz felmelegedését | a halak ívását',
            'Mi okozza leggyakrabban az eutrofizációt? | a vízbe jutó sok foszfát és nitrát | a túl hideg víz | a halak túlszaporodása | a sok csapadék',
            'Miért pusztulhatnak el a halak vízvirágzás után? | a lebontó baktériumok elfogyasztják az oxigént | a víz túl sós lesz | elfogy a táplálékuk | a víz befagy',
            'A kékalgák képesek fotoszintézisre. | I',
            'Mi a Kis-Balaton szerepe a szöveg szerint? | a Zala hordalékának és tápanyagainak egy része ott rakódik le | ott termelik a halakat | ott van a Balaton forrása | ott tisztítják a szennyvizet vegyszerekkel',
            'Melyik szó jelenti a tápanyagokban való feldúsulást? | eutrofizáció | fotoszintézis | erjedés | ozmózis'
          ] },
        { kind: 'test', t: 'Vegyes feladatok', short: 'teszt', n: 22, pts: 50, d: '22 kérdés az alap pályák anyagából.' },
        { kind: 'essay', t: 'Rövid kifejtés', short: 'kifejtés', pts: 30, words: [80, 160], d: 'Írj rövid, szakszerű magyarázatot!',
          ask: 'Válassz egy témát, és fejtsd ki 80–160 szóban!',
          prompts: [
            { t: 'Hasonlítsd össze a növényi és az állati sejtet! Mi bennük a közös, és miben térnek el?', tips: ['Közös: sejthártya, sejtmag, citoplazma, mitokondrium, riboszóma, ER, Golgi.', 'Csak növényi: sejtfal (cellulóz), zöld színtest, nagy központi sejtüreg (vakuólum).', 'Állati: centriólum, kisebb vakuólumok; nincs sejtfal.', 'Kapcsold a különbséget az életmódhoz (pl. fotoszintézis – színtest).'] },
            { t: 'Mutasd be egy tetszőleges tápláléklánc példáján a termelők, fogyasztók és lebontók szerepét!', tips: ['Termelők: fotoszintézissel szervetlen anyagból szerves anyagot állítanak elő (pl. fű).', 'Fogyasztók: első-, másod-, harmadrendű (pl. sáska → béka → gólya).', 'Lebontók: baktériumok, gombák – visszajuttatják az anyagokat a talajba.', 'Az energia szintenként csökken (kb. 10%-a jut tovább).'] }
          ],
          crit: [['A témáról szól, szakszerű', 6], ['Legalább 4 helyes szakkifejezést használ', 8], ['A lényeges tényeket tartalmazza, hibátlanul', 8], ['Összefüggéseket is megmutat (szerkezet–funkció, ok–okozat)', 4], ['Érthető, rendezett szöveg, helyes nyelvhasználat', 4]] }
      ]
    },
    {
      id: 'vizsga-k', lvl: 'K', ic: '🥈', t: 'Középszintű érettségi próba', sub: 'A középszintű írásbeli feladattípusaival', time: 120, c2: '#0b3d91',
      desc: 'A valódi középszintű írásbelin 6–12 többrészes feladat van 100 pontért: választásos, asszociációs, ábraelemző, rövid válaszos feladatok és egyszerű számítások. Ez a próba hasonló feladattípusokat gyakoroltat.',
      grades: [[80, 'Ez jeles szint! 🏆'], [60, 'Ez jó szint – a 4-es körül vagy.'], [40, 'Közepes szint – ismételd át a gyengébb pályákat.'], [25, 'Elégséges körül – van még mit gyakorolni.'], [0, 'Most még kevés – ismételd át a közép pályákat!']],
      parts: [
        { kind: 'read', t: '1. Esettanulmány: Szívgyógyszerek', short: 'esettanulmány', pts: 20, d: 'Szöveg és 8 kérdés a keringés témaköréből.',
          title: 'Hogyan segítenek a szívgyógyszerek?',
          srcNote: 'A szöveget a Bio-Pálya szerkesztője írta, a 2024. májusi középszintű feladatsor egyik témája (szívgyógyszerek) nyomán. Nem orvosi tanács.',
          text: 'A szív a keringési rendszer pumpája: a bal kamra a testbe, a jobb kamra a tüdőbe pumpálja a vért. A szívizom összehúzódását a szinuszcsomóban keletkező ingerület indítja el; a szív tehát saját ingerképző rendszerrel rendelkezik. A szívizom maga is folyamatos oxigénellátást igényel, amelyet a koszorúerek biztosítanak.\n\nHa a koszorúerek fala megvastagszik és beszűkül (érelmeszesedés), a szívizom egy része kevesebb oxigént kap. Ilyenkor terheléskor mellkasi fájdalom jelentkezhet. Ha egy koszorúér teljesen elzáródik, az ellátatlan szívizomrész elhal – ez a szívinfarktus.\n\nA szívgyógyszerek többféleképpen hatnak. Egyes szerek tágítják az ereket, így csökken a vérnyomás és a szív munkája. Mások lassítják a szívfrekvenciát, így csökken a szív oxigénigénye. Vannak olyan készítmények is, amelyek a vérlemezkék összecsapódását gátolják, így csökkentik a vérrögképződés esélyét.\n\nA gyógyszer azonban nem helyettesíti az egészséges életmódot: a rendszeres mozgás, a dohányzás elhagyása és a kevés telített zsírt tartalmazó étrend a megelőzés alapja.',
          q: [
            'Melyik szívüreg pumpálja a vért a testbe? | bal kamra | jobb kamra | bal pitvar | jobb pitvar',
            'Hol keletkezik a szívösszehúzódást elindító ingerület? | a szinuszcsomóban | az agyban | a gerincvelőben | a koszorúerekben',
            'Mi látja el oxigénnel a szívizmot? | a koszorúerek | a tüdővénák | a nyaki verőér | az alsó üres visszér',
            'A szív saját ingerképző rendszerrel rendelkezik. | I',
            'Mi a szívinfarktus? | a szívizom egy részének elhalása egy koszorúér elzáródása miatt | a szívbillentyű gyulladása | a vérnyomás csökkenése | a szívfrekvencia növekedése',
            'Miért csökkenti a szív oxigénigényét a szívfrekvenciát lassító szer? | mert a szív kevesebb munkát végez | mert több vér jut a tüdőbe | mert nő a vérnyomás | mert gyorsul a légzés',
            'Melyik véralkotó vesz részt a vérrögképződésben? | a vérlemezkék | a vörösvértestek | a fehérvérsejtek | a vérplazma fehérjéi nem vesznek részt',
            'A szöveg szerint a gyógyszer teljesen helyettesíti az egészséges életmódot. | H'
          ] },
        { kind: 'test', t: '2. Vegyes érettségi feladatok', short: 'feladatok', n: 26, pts: 60, d: '26 kérdés: egyszerű és összetett választás, fogalmak, időrend, igaz–hamis.' },
        { kind: 'essay', t: '3. Rövid kifejtés', short: 'kifejtés', pts: 20, words: [120, 220], d: 'Gyakorló kifejtős feladat a magyarázó válaszokhoz.',
          ask: 'Válassz egy kérdést, és válaszolj szakszerűen!',
          prompts: [
            { t: 'Hasonlítsd össze a mitózist és a meiózist! (Cél, utódsejtek száma, kromoszómaszám, genetikai azonosság, előfordulás.)', tips: ['Mitózis: testi sejtek, 2 utódsejt, a kromoszómaszám nem változik (2n → 2n), az utódsejtek genetikailag azonosak.', 'Meiózis: ivarsejtképzés, 2 osztódás, 4 utódsejt, a kromoszómaszám feleződik (2n → n), az utódsejtek különbözőek (crossing over, független szétválás).', 'Jelentőség: növekedés, regeneráció – ill. ivaros szaporodás, változatosság.'] },
            { t: 'Írd le a vér útját a nagy- és a kisvérkörben! Nevezd meg a szívüregeket és a fő ereket!', tips: ['Nagyvérkör: bal kamra → aorta → artériák → hajszálerek (gázcsere a szövetekben) → vénák → üres visszerek → jobb pitvar.', 'Kisvérkör: jobb kamra → tüdőartéria → tüdő hajszálerei (CO₂ le, O₂ fel) → tüdővénák → bal pitvar.', 'Billentyűk: vitorlás (pitvar–kamra), zsebes (kamra–nagy erek).'] }
          ],
          crit: [['A kérdésre válaszol, nem tér el', 3], ['A fő lépések / szempontok hiánytalanok', 6], ['A szakkifejezések pontosak', 5], ['Nincs tárgyi tévedés', 4], ['Logikus, áttekinthető felépítés', 2]] }
      ]
    },
    {
      id: 'vizsga-e', lvl: 'E', ic: '🥇', t: 'Emelt szintű érettségi próba', sub: 'Feladatsor + esszé', time: 180, c2: '#3b0764',
      desc: 'A valódi emelt szintű írásbeli 240 perces: 8–10 többpontos feladat 80 pontért, és egy esszé 20 pontért. Ez a próba nehezebb esettanulmánnyal, vegyes feladatokkal és esszével gyakoroltat.',
      grades: [[80, 'Emelt szinten is kiváló! 👑'], [60, 'Jó emelt szint – így már komoly pontokat hozhatsz.'], [40, 'Közepes emelt szint – az összefüggéseken még dolgozz!'], [0, 'Ismételd át az emelt pályákat, és próbáld újra!']],
      parts: [
        { kind: 'read', t: '1. Esettanulmány: Antibiotikum-rezisztencia', short: 'esettanulmány', pts: 20, d: 'Hosszabb szöveg, 10 kérdés.',
          title: 'Hogyan lesznek ellenállók a baktériumok?',
          srcNote: 'A szöveget a Bio-Pálya szerkesztője írta gyakorlás céljára.',
          text: 'Az antibiotikumok a baktériumok számára létfontosságú folyamatokat gátolnak: egyesek a sejtfal felépítését, mások a bakteriális riboszómák működését, azaz a fehérjeszintézist. Mivel az emberi sejteknek nincs sejtfala, és riboszómáik eltérnek a baktériumokétól, a jól megválasztott antibiotikum a kórokozót pusztítja, a gazdaszervezetet alig károsítja. Vírusos fertőzések ellen viszont hatástalanok, hiszen a vírusoknak sincs saját anyagcseréjük és riboszómájuk.\n\nEgy nagy baktériumpopulációban a véletlenszerű mutációk miatt mindig akadhat néhány sejt, amely valamilyen okból ellenáll a szernek. Antibiotikum jelenlétében az érzékeny sejtek elpusztulnak, a rezisztensek túlélnek és szaporodnak: a környezet szelektál. A baktériumok ráadásul plazmidok révén – vízszintes géntranszferrel – egymásnak is átadhatják a rezisztenciagéneket, akár más fajoknak is.\n\nA rezisztencia terjedését gyorsítja, ha antibiotikumot fölöslegesen, például vírusos megfázásra szednek, ha a kúrát idő előtt abbahagyják, vagy ha az állattartásban tömegesen használják. A kórházakban így olyan törzsek jelenhetnek meg, amelyek több szerrel szemben is ellenállók.\n\nA megoldás a felelős antibiotikum-használat, a fertőzések megelőzése (higiénia, védőoltások) és új hatóanyagok kutatása. A rezisztencia kialakulása az evolúció működésének közvetlenül megfigyelhető példája.',
          q: [
            'Miért nem károsítja a jól megválasztott antibiotikum az emberi sejteket? | az emberi sejtnek nincs sejtfala, és riboszómái eltérnek a baktériumokétól | az emberi sejtnek nincs DNS-e | az emberi sejt gyorsabban osztódik | az emberi sejtnek nincs sejthártyája',
            'Miért hatástalan az antibiotikum a vírusok ellen? | a vírusoknak nincs saját anyagcseréjük és riboszómájuk | a vírusok túl nagyok | a vírusoknak vastag sejtfaluk van | a vírusok mindig rezisztensek',
            'A rezisztens baktériumok a szer hatására keletkeznek, a szer „megtanítja” őket. | H',
            'Mi a szelekció szerepe a rezisztencia kialakulásában? | az érzékeny sejtek elpusztulnak, a rezisztensek túlélnek és szaporodnak | minden sejt egyformán elpusztul | a szelekció a mutációkat okozza | a szelekció csak a vírusokra hat',
            'Mi a plazmid? | a baktérium kis, gyűrű alakú, kromoszómán kívüli DNS-e | a baktérium sejtfala | egy antibiotikum neve | a vírus fehérjeburka',
            'Mit jelent a vízszintes géntranszfer? | gének átadása nem utódnak, hanem más sejtnek, akár más fajnak | gének öröklése szülőről utódra | mutáció a DNS-ben | a DNS megkettőződése',
            'Melyik gyorsítja a rezisztencia terjedését? | az antibiotikum szedése vírusos megfázásra | a rendszeres kézmosás | a védőoltások | az új hatóanyagok kutatása',
            'A kúra idő előtti abbahagyása növelheti a rezisztencia kialakulásának esélyét. | I',
            'Mely bakteriális folyamatot gátolja a riboszómára ható antibiotikum? | a fehérjeszintézist | a DNS-replikációt | a sejtfal felépítését | a fotoszintézist',
            'Mire példa a szöveg szerint a rezisztencia kialakulása? | az evolúció közvetlenül megfigyelhető működésére | a fotoszintézisre | a sejtlégzésre | a meiózisra'
          ] },
        { kind: 'test', t: '2. Feladatsor', short: 'feladatsor', n: 30, pts: 60, d: '30 kérdés a közép és emelt pályák anyagából.' },
        { kind: 'essay', t: '3. Esszé', short: 'esszé', pts: 20, words: [250, 450], d: 'Az emelt szintű esszé 20 pontot ér; tartalmi elemeket és a felépítést, nyelvi kifejezést értékelik.',
          ask: 'Válassz egy esszétémát!',
          prompts: [
            { t: '**A fehérjeszintézis.** Mutasd be a fehérjeszintézis lépéseit a génről a kész fehérjéig! Térj ki a résztvevő molekulákra, a sejten belüli helyszínekre és a genetikai kód tulajdonságaira!', tips: ['Transzkripció: a sejtmagban, RNS-polimeráz, a DNS egyik szála alapján mRNS készül (U a T helyett).', 'Eukariótáknál érés: intronok kivágása (splicing).', 'Transzláció: a citoplazmában, riboszómán; tRNS-ek antikodonja a kodonhoz kapcsolódik, aminosavat szállít.', 'Start (AUG – metionin) és stop kodonok; peptidkötés.', 'Genetikai kód: hármas (triplet), átfedésmentes, degenerált (redundáns), majdnem univerzális.'] },
            { t: '**Az immunrendszer működése.** Mutasd be a nem specifikus és a specifikus immunválaszt! Térj ki a sejtes és a humorális immunválaszra, valamint a védőoltás elvére!', tips: ['Nem specifikus: bőr, nyálkahártya, falósejtek (makrofágok), gyulladás, láz.', 'Specifikus: antigénfelismerés; B-limfociták → plazmasejtek → ellenanyag (humorális); T-limfociták (ölő T-sejtek: sejtes).', 'Memóriasejtek → gyorsabb másodlagos válasz.', 'Aktív immunizálás (védőoltás): legyengített/elölt kórokozó vagy antigén → memóriasejtek; passzív: kész ellenanyag.'] },
            { t: '**Fotoszintézis és sejtlégzés.** Hasonlítsd össze a két folyamatot! Térj ki a helyszínekre, a kiindulási és végtermékekre, az energiaátalakításra és a két folyamat kapcsolatára!', tips: ['Fotoszintézis: színtest; fényszakasz (tilakoid: vízbontás, O₂, ATP, NADPH) és sötétszakasz (sztróma: Calvin-ciklus, CO₂ megkötése).', 'Sejtlégzés: citoplazma (glikolízis) + mitokondrium (citromsavciklus, terminális oxidáció); O₂ felhasználás, CO₂ és víz, sok ATP.', 'Energia: fényenergia → kémiai energia; ill. kémiai energia → ATP.', 'Kapcsolat: egymás termékeit használják; a bioszféra anyag- és energiaforgalma.'] }
          ],
          crit: [['Tartalmi elemek: a fő lépések / folyamatok hiánytalanok', 8], ['A szakkifejezések pontosak, nincs tárgyi tévedés', 4], ['Összefüggések: szerkezet és funkció, ok és következmény', 4], ['Felépítés: logikus, tagolt, arányos', 2], ['Nyelvi kifejezés: szabatos, érthető', 2]] }
      ]
    },
    {
      id: 'archiv-2024', lvl: 'K', ic: '🗂️', t: 'Archív témák: keringés és ökológia', sub: 'Korábbi érettségik témái nyomán', time: 45, c2: '#1864ab',
      desc: 'Gyakorló feladatsor olyan témákból, amelyek a korábbi középszintű érettségiken szerepeltek (pl. szívgyógyszerek, komplex viszonyok, gombák, méhek). A feladatokat a Bio-Pálya írta; az eredeti feladatsorokat lent, az archívumban találod.',
      parts: [
        { kind: 'read', t: 'Komplex viszonyok – a méhek és a virágok', short: 'szöveg', pts: 40, d: 'Szöveg és 9 kérdés.',
          title: 'A méhek és a virágok kapcsolata',
          srcNote: 'A szöveget a Bio-Pálya szerkesztője írta gyakorlás céljára.',
          text: 'A háziméh (Apis mellifera) társas rovar: egy családban egy királynő, néhány száz here és több tízezer dolgozó él. A dolgozók nőstények, de nem petéznek; ők gyűjtik a virágport és a nektárt, építik a lépet és gondozzák a lárvákat. A herék a királynő megtermékenyítésében vesznek részt.\n\nA virágos növények és a beporzó rovarok kapcsolata kölcsönösen előnyös, azaz mutualizmus: a méh táplálékot kap, a növény virágporát pedig a méh egy másik virágra viszi, ezzel megtörténik a beporzás. A színes sziromlevelek, az illat és a nektár a beporzók „csalogatására” alakultak ki az evolúció során.\n\nA felderítő méhek táncnyelvvel tájékoztatják társaikat a táplálékforrásról: a körtánc közeli, a farriszálótánc távolabbi forrást jelez, a tánc iránya pedig a nap állásához viszonyított irányt mutatja. Ezt a viselkedést Karl von Frisch írta le, munkájáért 1973-ban Nobel-díjat kapott.\n\nA méhcsaládok pusztulásának okai között szerepelnek a növényvédő szerek, a kórokozók és élősködők (pl. a varroa atka), valamint az élőhelyek elszegényedése.',
          q: [
            'Milyen kapcsolat van a méhek és a virágos növények között? | mutualizmus | parazitizmus | versengés | ragadozás',
            'Kik a méhcsaládban a nem petéző nőstények? | a dolgozók | a herék | a királynő | a lárvák',
            'Mi a herék feladata? | a királynő megtermékenyítése | a nektárgyűjtés | a lép építése | a kaptár védelme',
            'A farriszálótánc közeli táplálékforrást jelez. | H',
            'Ki írta le a méhek táncnyelvét? | Karl von Frisch | Konrad Lorenz | Charles Darwin | Gregor Mendel',
            'Mi a beporzás? | a virágpor eljutása a bibére | a mag kicsírázása | a nektár termelése | a levelek lehullása',
            'Melyik élősködő veszélyezteti a méhcsaládokat? | a varroa atka | a galandféreg | a maláriát okozó egysejtű | a mételyek',
            'A virágok színe és illata a beporzók csalogatására alakult ki. | I',
            'Milyen állat a háziméh? | társas rovar | magányos pók | rákféle | puhatestű'
          ] },
        { kind: 'test', t: 'Vegyes feladatok', short: 'teszt', n: 20, pts: 60, d: '20 kérdés a közép pályákból.' }
      ]
    }
  ],
  examExtraHTML: `
<h2 class="sec">🗂️ Előző évek érettségi feladatsorai</h2>
<div class="card info">
<p>Az Oktatási Hivatal minden korábbi érettségi feladatsort közzétesz, a <b>javítási-értékelési útmutatóval</b> együtt. Ezek a legjobb gyakorlóanyagok: oldd meg őket időre, majd javítsd ki magad az útmutató alapján!</p>
<ul>
<li>🔎 <a href="https://dari.oktatas.hu/erett_ut_keres" target="_blank" rel="noopener"><b>Az Oktatási Hivatal érettségi feladatsor-keresője</b></a> – válaszd a <i>Biológia</i> tárgyat, a szintet és a vizsgaidőszakot.</li>
<li>📰 <a href="https://eduline.hu/erettsegi_felveteli/20250513_biologiaerettsegi_2025_feladatlap" target="_blank" rel="noopener">A 2025. májusi középszintű feladatsor (Eduline)</a></li>
<li>📝 <a href="https://biologia.apaczai.elte.hu/erettsegi/feladatok/2024/k_bio_24maj_ut.pdf" target="_blank" rel="noopener">A 2024. májusi középszintű javítási útmutató (PDF)</a></li>
</ul>
<h3>Néhány korábbi középszintű téma</h3>
<div class="scroll"><table>
<tr><th>Vizsga</th><th>Néhány téma</th><th>Bio-Pálya pálya, ahol gyakorolhatod</th></tr>
<tr><td>2024. május</td><td>szívgyógyszerek, komplex (élőlények közötti) viszonyok</td><td>Az ember II. (keringés), Ökológia</td></tr>
<tr><td>2023. május</td><td>gombák, méhek, fogalmak, a méh (anyaméh) és a szaporodás</td><td>Élővilág, Az ember IV. (szaporodás)</td></tr>
<tr><td>2021. május</td><td>erdők és mezők életközösségei, a férfi nemi szervek</td><td>Ökológia, Az ember IV.</td></tr>
<tr><td>2018. május</td><td>kanyaró, vércsoportok, öröklött esélyek</td><td>Az ember III. (immunitás), Genetika</td></tr>
</table></div>
<p class="mut">A témákat sajtóbeszámolók és a hivatalos útmutatók alapján gyűjtöttük. Az „Archív témák” próbavizsga ilyen témákból készült saját gyakorló feladatsor.</p>
</div>`,
  info: `
<h1>ℹ️ A Bio-Pálya és a biológia-érettségi</h1>
<p>Nulláról indulva, három szinten vezet el az érettségiig. A pályák leckékből állnak (tananyag, fogalmak, gyakorlás), a végén témazáró, a szint végén próbavizsga. A <b>🧪 Labor</b> menüben forgatható 3D modelleket és virtuális kísérleteket, a <b>🎬 Videók</b> menüben animált magyarázó videókat találsz.</p>
<h2>Az írásbeli érettségi (2024-től)</h2>
<div class="scroll"><table><tr><th></th><th>Középszint</th><th>Emelt szint</th></tr>
<tr><td><b>Időtartam</b></td><td>150 perc</td><td>240 perc</td></tr>
<tr><td><b>Felépítés</b></td><td>6–12 többrészes feladat, összesen 100 pont</td><td>8–10 többpontos feladat (80 pont) + esszé (20 pont)</td></tr>
<tr><td><b>Feladattípusok</b></td><td colspan="2">egyszerű és összetett választás, asszociáció, szerkezet–funkció és ábraelemzés, illesztés, rövid válasz, ábrakészítés vagy -kiegészítés, egyszerű számítás</td></tr>
<tr><td><b>Segédeszköz</b></td><td colspan="2">szöveg tárolására nem alkalmas zsebszámológép</td></tr></table></div>
<p>A szóbelin is vizsgáznak (középszinten 50 pont). A pontos, aktuális követelményeket mindig nézd meg az Oktatási Hivatal honlapján (oktatas.hu)!</p>
<h2>Tippek</h2>
<ul><li>Az ábrákat mindig nézd meg alaposan: a feliratok, nyilak, mértékegységek sokat elárulnak.</li><li>Számítási feladatnál írd le a gondolatmenetet és a mértékegységet.</li><li>Az emelt esszében a tartalmi elemek a legfontosabbak: készíts vázlatot!</li></ul>`
};
