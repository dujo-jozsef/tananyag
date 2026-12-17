/* Töri-Pálya – alapadatok, szintek, vizsgák, infó. A leckék az alap.js, kozep.js, emelt.js fájlokban vannak. */
window.COURSE = {
  id: 'tortenelem',
  name: 'Töri-Pálya – történelem nulláról az érettségiig',
  icon: '🏛️',
  brandHTML: 'Töri-<b>Pálya</b>',
  goal: 50,
  glossName: 'Fogalomtár',
  datesName: '📅 Évszámok',
  memDatesName: 'Évszám – esemény',
  dateQ: 'Melyik évben történt?',
  dateQ2: 'Mi történt ebben az évben?',
  orderGameName: 'Időrend',
  orderGameDesc: 'Tedd sorba az eseményeket: mi történt előbb?',
  orderQ: 'Tedd időrendbe az eseményeket! (a legkorábbival kezdd)',
  ranks: [[0, 'Kezdő krónikás', '🌱'], [200, 'Kódexmásoló', '📜'], [600, 'Krónikaíró', '🪶'], [1200, 'Levéltáros', '🗄️'], [2500, 'Történész', '🔍'], [5000, 'Professzor', '🎓'], [9000, 'Érettségi-bajnok', '👑']],
  levels: [
    { id: 'A', name: 'Alap', sub: 'nulláról indulva · alapfogalmak, ókor, honfoglalás', ic: '🌱', col: '#2f9e44' },
    { id: 'K', name: 'Közép', sub: 'középszintű érettségi · középkortól napjainkig', ic: '🚀', col: '#1971c2' },
    { id: 'E', name: 'Emelt', sub: 'emelt szintű érettségi · források, összefüggések', ic: '🏆', col: '#862e9c' }
  ],
  tracks: [],
  examIntro: 'A próbavizsgák a valódi történelemérettségi szerkezetét követik: forrásalapú rövid feladatok, majd esszék. A tesztet a gép javítja, az esszét te értékeled a hivatalos szempontokhoz hasonló pontozás alapján.',
  examNote: 'Ez gyakorló vizsga: az esszé pontszáma a saját értékelésed. A valódi vizsgán a tanár a hivatalos javítási útmutató szerint pontoz – ha bizonytalan vagy, mutasd meg neki az esszédet!',
  exams: [
    {
      id: 'vizsga-a', lvl: 'A', ic: '🥉', t: 'Alapszintű próbavizsga', sub: 'Az alap pályák anyagából', time: 60, c2: '#1b4332',
      desc: 'Ellenőrizd, hogy biztosak-e az alapok: időszámítás, korszakok, ókor, a magyarság eredete és a honfoglalás. A végén egy rövid fogalmazást írsz.',
      grades: [[80, 'Kiváló alapok! Jöhet a közép szint. 🚀'], [60, 'Jó alapok, néhány részt még ismételj át.'], [40, 'Elindultál – ismételd át a gyengébb pályákat.'], [0, 'Nézd át újra az alap leckéket, és próbáld meg ismét!']],
      parts: [
        { kind: 'read', t: 'Forráselemzés', short: 'forrás', pts: 20, d: 'Rövid forrásszöveg és 8 kérdés.',
          title: 'Egy athéni polgár napja (Kr. e. 5. század)',
          srcNote: 'A szöveget a Töri-Pálya szerkesztője írta gyakorlás céljára, a korszak ismert tényei alapján.',
          text: 'Periklész korában egy athéni polgár napja hajnalban kezdődött. Ha földje volt a város környékén, először ott nézett szét, majd bement a városba. Az agorán, a piactéren vásárolt, híreket hallott, és vitatkozott barátaival a politikáról.\n\nHa népgyűlés volt, felment a Pnüx-dombra. Itt minden felnőtt, athéni szülőktől született férfi polgár szavazhatott háborúról és békéről, törvényekről. Az asszonyok, a rabszolgák és a városban élő idegenek, a metoikoszok nem vehettek részt a népgyűlésen.\n\nSok tisztséget sorsolással töltöttek be, hogy minél több polgár részt vehessen a közügyekben. Periklész napidíjat vezetett be, így a szegényebbek is vállalhattak hivatalt anélkül, hogy elvesztették volna a keresetüket.\n\nEste a polgár hazatért családjához. A ház az asszonyok birodalma volt: ők irányították a háztartást, de a közéletből ki voltak zárva. Ünnepnapokon a család a színházba ment, ahol tragédiákat és komédiákat néztek – a színház is a közösség életének része volt.',
          q: [
            'Hol vásárolt és beszélgetett az athéni polgár? | az agorán | a Pnüx-dombon | az Akropoliszon | a kikötőben',
            'Kik szavazhattak a népgyűlésen a szöveg szerint? | a felnőtt, athéni szülőktől született férfi polgárok | minden athéni lakos | csak a gazdagok | a nők és a férfiak egyaránt',
            'A metoikoszok részt vehettek a népgyűlésen. | H',
            'Miért töltöttek be sok tisztséget sorsolással? | hogy minél több polgár részt vehessen a közügyekben | hogy a király döntsön | mert senki nem akart hivatalt | hogy csak a gazdagok jussanak hivatalhoz',
            'Kinek a nevéhez köti a szöveg a napidíj bevezetését? | Periklész | Szolón | Kleiszthenész | Nagy Sándor',
            'A napidíj lehetővé tette, hogy a szegényebbek is vállalhassanak hivatalt. | I',
            'Milyen államformát mutat be a szöveg? | demokráciát | királyságot | diktatúrát | császárságot',
            'Mi volt a nők helyzete a szöveg szerint? | a háztartást irányították, de a közéletből ki voltak zárva | szavazhattak a népgyűlésen | hivatalokat viseltek | ők vezették a hadsereget'
          ] },
        { kind: 'test', t: 'Rövid feladatok', short: 'teszt', n: 20, pts: 40, d: '20 vegyes kérdés: fogalmak, évszámok, időrend, személyek.' },
        { kind: 'essay', t: 'Rövid fogalmazás', short: 'fogalmazás', pts: 40, words: [100, 180], d: 'Írj rövid, összefüggő szöveget a választott témáról!',
          ask: 'Válassz egy témát, és írj róla 100–180 szavas szöveget!',
          prompts: [
            { t: 'Mutasd be az athéni demokrácia működését! Térj ki arra, kik vehettek részt benne, és kik nem!', src: 'Segítség: népgyűlés · sorsolás · napidíj · cserépszavazás · Periklész · polgárjog', tips: ['Helyezd el térben és időben: Athén, Kr. e. 5. század, Periklész kora.', 'Népgyűlés: a férfi polgárok döntöttek háborúról, békéről, törvényekről.', 'Sorsolás, napidíj: széles részvétel.', 'Kizártak: nők, rabszolgák, idegenek (metoikoszok).'] },
            { t: 'Mutasd be a magyar honfoglalást! Mikor, honnan és hová érkeztek eleink, és kik vezették őket?', src: 'Segítség: Etelköz · besenyők · Vereckei-hágó · Árpád · vérszerződés · Kárpát-medence', tips: ['Idő: 895 körül (a hagyomány szerint 896).', 'Kiindulás: Etelköz; ok: a besenyő támadás.', 'Útvonal: Vereckei-hágó (a hagyomány szerint), a Kárpát-medencébe.', 'Vezetők: Árpád fejedelem és Kurszán; a hét törzs.'] },
            { t: 'Mutasd be a római köztársaság intézményeit! Hogyan próbálták megakadályozni, hogy egy ember túl nagy hatalomhoz jusson?', src: 'Segítség: szenátus · konzulok · népgyűlés · néptribunus · diktátor · Kr. e. 509', tips: ['Kr. e. 509: a királyság megdöntése után köztársaság.', 'Két konzul, egy évre: egymást ellenőrizték.', 'Szenátus: tapasztalt volt tisztségviselők tanácsa.', 'Néptribunus: a plebejusok védelme, vétójog.', 'Diktátor: csak veszély idején, legfeljebb fél évre.'] }
          ],
          crit: [['A választott témáról szól, nem tér el tőle', 6], ['Helyesen elhelyezi az eseményt térben és időben (évszám, helyszín)', 8], ['Legalább 3 fontos szakkifejezést helyesen használ', 8], ['A lényeges tényeket tartalmazza (személyek, események, okok)', 8], ['Összefüggő, logikus szöveg, nem csak felsorolás', 6], ['Helyesírás és nyelvhelyesség rendben (legfeljebb 2–3 hiba)', 4]] }
      ]
    },
    {
      id: 'vizsga-k', lvl: 'K', ic: '🥈', t: 'Középszintű érettségi próba', sub: 'A középszintű írásbeli mintájára', time: 120, c2: '#0b3d91',
      desc: 'A valódi középszintű írásbeli 180 perces. Az I. részben forrásokra épülő, rövid választ igénylő feladatok vannak; a II. részben négy téma közül kettőt kell kidolgozni: egy rövid (100–130 szó) és egy hosszú (210–260 szó) esszét. Az egyik magyar, a másik egyetemes történelmi, az egyik 1849 előtti, a másik utáni témáról szól.',
      grades: [[80, 'Ez jeles szint! 🏆'], [60, 'Ez jó szint – a 4-es körül vagy.'], [40, 'Közepes szint – ismételd át a gyengébb pályákat.'], [25, 'Elégséges körül – van még mit gyakorolni.'], [0, 'Most még kevés – ismételd át a közép pályákat!']],
      parts: [
        { kind: 'read', t: 'I/A. Forrásalapú feladat', short: 'forrás', pts: 15, d: 'Egy forrásszöveg és 8 kérdés.',
          title: 'Az 1848-as áprilisi törvények főbb rendelkezései',
          srcNote: 'A törvények néhány fő pontja a Töri-Pálya szerkesztőjének összefoglalásában (nem szó szerinti idézet).',
          text: 'Az utolsó rendi országgyűlés 1848 tavaszán Pozsonyban fogadta el azokat a törvényeket, amelyeket V. Ferdinánd király április 11-én szentesített.\n\n- Magyarországon független, felelős minisztérium alakul, amely az országgyűlésnek tartozik felelősséggel. Az első miniszterelnök gróf Batthyány Lajos.\n- Az országgyűlés ezentúl népképviseleti alapon működik; a választójog vagyoni vagy műveltségi feltételhez kötött.\n- Megszűnik az úrbéri szolgáltatás: a jobbágyok saját tulajdonukba kapják úrbéres földjeiket, a földesurak kárpótlását az állam vállalja.\n- Megszűnik az egyházi tized.\n- Mindenkire kiterjed a közteherviselés: a nemesség is adózik.\n- Kimondják Magyarország és Erdély unióját.\n- Az országgyűlés évente Pesten ülésezik.',
          q: [
            'Melyik uralkodó szentesítette az áprilisi törvényeket? | V. Ferdinánd | Ferenc József | Mária Terézia | II. József',
            'Ki lett az első felelős magyar miniszterelnök? | Batthyány Lajos | Kossuth Lajos | Széchenyi István | Deák Ferenc',
            'Kinek tartozott felelősséggel a minisztérium? | az országgyűlésnek | a királynak egyedül | a nádornak | a megyéknek',
            'Az áprilisi törvények megszüntették az úrbéri szolgáltatásokat (jobbágyfelszabadítás). | I',
            'Mi jelenti a közteherviselést? | a nemesség is adózik | csak a jobbágyok adóznak | megszűnik minden adó | az egyház fizet adót helyettük',
            'Ki fizette a földesurak kárpótlását a jobbágyfelszabadítás után? | az állam | a jobbágyok | az egyház | a király saját vagyonából',
            'Az áprilisi törvények szerint a választójog minden felnőtt lakosra feltétel nélkül kiterjedt. | H',
            'Hol ülésezett ezentúl évente az országgyűlés? | Pesten | Pozsonyban | Bécsben | Debrecenben'
          ] },
        { kind: 'test', t: 'I/B. Rövid választ igénylő feladatok', short: 'rövid feladatok', n: 20, pts: 25, d: '20 kérdés: fogalmak, évszámok, időrend, személyek, összefüggések.' },
        { kind: 'essay', t: 'II/A. Rövid esszé (egyetemes)', short: 'rövid esszé', pts: 25, words: [100, 130], d: 'A középszintű rövid esszé terjedelme 100–130 szó.',
          ask: 'Válassz egy egyetemes történelmi témát!',
          prompts: [
            { t: 'Mutassa be a földrajzi felfedezések okait és gazdasági következményeit!', src: 'Forrás-segítség: 1492 – Kolumbusz eléri Amerikát · 1498 – Vasco da Gama eléri Indiát · 1519–1522 – Magellán expedíciója körülhajózza a Földet · a kereskedelem súlypontja a Földközi-tengerről az Atlanti-óceánra kerül · ezüst és arany áramlik Spanyolországba (árforradalom)', tips: ['Okok: nemesfém- és fűszerigény, az oszmán terjeszkedés miatt drága levantei kereskedelem, technikai újítások (karavella, iránytű, asztrolábium).', 'Évszámok: 1492, 1498, 1519–1522.', 'Következmények: a kereskedelmi útvonalak áthelyeződése (Atlanti-óceán), árforradalom, gyarmatbirodalmak, világkereskedelem.'] },
            { t: 'Mutassa be a hidegháború kialakulását és a kétpólusú világrend jellemzőit!', src: 'Forrás-segítség: 1947 – Truman-elv, Marshall-terv · 1948–49 – berlini blokád · 1949 – NATO, NDK és NSZK létrejötte · 1955 – Varsói Szerződés · „vasfüggöny” (Churchill)', tips: ['Két szuperhatalom: USA és Szovjetunió – eltérő ideológia és gazdasági rendszer.', 'Fogalmak: vasfüggöny, feltartóztatás (Truman-elv), Marshall-terv, katonai szövetségek.', 'Német kérdés: két német állam (1949), berlini blokád.', 'Fegyverkezési verseny, közvetlen háború helyett helyi konfliktusok.'] }
          ],
          crit: [['Feladatmegértés: a kérdésre válaszol, a lényegre koncentrál', 2], ['Tájékozódás térben és időben: helyes évszámok, helyszínek', 4], ['Szaktárgyi fogalmak helyes használata (legalább 3)', 4], ['Források használata: a megadott forrásokból érdemi következtetést von le', 4], ['Az eseményeket alakító tényezők (okok, következmények) feltárása', 4], ['Megszerkesztés, nyelvhelyesség: összefüggő, logikus szöveg', 2]] },
        { kind: 'essay', t: 'II/B. Hosszú esszé (magyar)', short: 'hosszú esszé', pts: 35, words: [210, 260], d: 'A középszintű hosszú esszé terjedelme 210–260 szó.',
          ask: 'Válassz egy magyar történelmi témát!',
          prompts: [
            { t: 'Mutassa be az Erdélyi Fejedelemség létrejöttét, és ismertesse az állam működésének főbb jellemzőit (vallási viszonyok, rendek, külpolitikai helyzet)!', src: 'Forrás-segítség: 1541 – Buda török kézre kerül · 1568 – tordai országgyűlés (vallásszabadság) · 1570 – speyeri egyezmény · a „három nemzet”: magyar nemesség, székelyek, szászok · Bethlen Gábor (1613–1629)', tips: ['Létrejötte: 1541 után Szapolyai János Zsigmond területe; 1570 speyeri egyezmény (erdélyi fejedelem cím).', 'Török vazallus, adót fizet, de belügyeiben önálló.', 'Rendi nemzetek: magyar nemesség, székelyek, szászok; négy bevett vallás (katolikus, evangélikus, református, unitárius).', 'Fénykor: Bethlen Gábor – erős fejedelmi hatalom, merkantilista gazdaságpolitika, kultúra támogatása.'] },
            { t: 'Mutassa be a rendszerváltoztatás folyamatát Magyarországon (1988–1990)! Térjen ki politikai és gazdasági vonatkozásaira!', src: 'Forrás-segítség: 1988 – Grósz Károly váltja Kádár Jánost · 1989 – Ellenzéki Kerekasztal, Nemzeti Kerekasztal-tárgyalások · 1989. június 16. – Nagy Imre újratemetése · 1989. október 23. – kikiáltják a Magyar Köztársaságot · 1990 tavasza – szabad választások · Antall József-kormány', tips: ['Előzmények: gazdasági válság, eladósodás; a szovjet befolyás gyengülése (Gorbacsov).', 'Pártok alakulása (MDF, SZDSZ, Fidesz, FKgP), Ellenzéki Kerekasztal; Nemzeti Kerekasztal-tárgyalások.', 'Jelképes események: Nagy Imre újratemetése (1989. június 16.), a Köztársaság kikiáltása (1989. október 23.).', 'Szabad választások (1990), Antall-kormány; gazdaság: piacgazdaságra való átállás, privatizáció, munkanélküliség.'] }
          ],
          crit: [['Feladatmegértés: a kérdésre válaszol, nem tér el a témától', 2], ['Tájékozódás térben és időben: pontos évszámok, helyszínek', 6], ['Szaktárgyi fogalmak helyes, pontos használata', 6], ['Források használata: a megadott forrásokból következtetést von le', 6], ['Az eseményeket alakító tényezők, összefüggések feltárása', 8], ['Megszerkesztés, nyelvhelyesség: logikus felépítés, igényes nyelv', 2]] }
      ]
    },
    {
      id: 'vizsga-e', lvl: 'E', ic: '🥇', t: 'Emelt szintű érettségi próba', sub: 'Források, összefüggések, elemző esszé', time: 150, c2: '#3b0764',
      desc: 'Az emelt szintű írásbeli 240 perces, a II. rész (esszék) 140 perc. Az esszék között komplex, hosszabb időszakot átfogó feladat is szerepel. Ez a próba nehezebb forráselemzéssel és egy elemző esszével gyakoroltat.',
      grades: [[80, 'Emelt szinten is kiváló! 👑'], [60, 'Jó emelt szint – így már komoly pontokat hozhatsz.'], [40, 'Közepes emelt szint – az összefüggések feltárásán még dolgozz!'], [0, 'Ismételd át az emelt pályákat, és próbáld újra!']],
      parts: [
        { kind: 'read', t: 'I/A. Forráselemzés', short: 'forrás', pts: 20, d: 'Hosszabb forrás, 10 kérdés.',
          title: 'A kiegyezés két arca',
          srcNote: 'A szöveget a Töri-Pálya szerkesztője írta gyakorlás céljára, a korszak ismert tényei alapján.',
          text: 'Az 1867-es kiegyezést a kortársak és az utókor is eltérően ítélte meg. Hívei, élükön Deák Ferenccel, arra hivatkoztak, hogy a Habsburg Birodalom a königgrätzi vereség (1866) után rákényszerült a megegyezésre, és Magyarország visszakapta alkotmányosságát: felelős kormányt, saját országgyűlést, önálló belügyeket.\n\nA közös ügyek – a külügy, a hadügy és az ezeket fedező pénzügy – a két állam közös minisztériumaihoz kerültek. A közös kiadásokhoz való hozzájárulás arányát, a kvótát, tízévente újratárgyalták; a gazdasági kiegyezést (vám- és kereskedelmi szövetség) szintén tízévente kellett megújítani.\n\nAz emigrációban élő Kossuth Lajos a Cassandra-levélben élesen bírálta a megállapodást. Szerinte a kiegyezés feladja a független Magyarország eszményét, és az országot egy olyan birodalom sorsához köti, amelynek bukása Magyarországot is magával rántja.\n\nA következő évtizedekben a gazdaság gyorsan fejlődött: kiépült a vasúthálózat, fellendült a malomipar, és 1873-ban Pest, Buda és Óbuda egyesítésével létrejött Budapest. A nemzetiségi kérdés azonban megoldatlan maradt.',
          q: [
            'Ki volt a kiegyezés legfőbb magyar híve a szöveg szerint? | Deák Ferenc | Kossuth Lajos | Széchenyi István | Tisza István',
            'Melyik vereség kényszerítette a Habsburgokat megegyezésre? | a königgrätzi vereség (1866) | a mohácsi vereség | a világosi fegyverletétel | a doberdói csata',
            'Melyik NEM tartozott a közös ügyek közé? | az oktatásügy | a külügy | a hadügy | a közös kiadásokat fedező pénzügy',
            'Mi volt a kvóta? | a közös kiadásokhoz való hozzájárulás aránya | a választójog feltétele | a katonák létszáma | a vámok mértéke',
            'Milyen gyakran tárgyalták újra a kvótát és a gazdasági kiegyezést? | tízévente | évente | ötvenévente | soha',
            'Kossuth Lajos a Cassandra-levélben támogatta a kiegyezést. | H',
            'Mitől tartott Kossuth a szöveg szerint? | hogy a birodalom bukása Magyarországot is magával rántja | hogy Magyarország túl erős lesz | hogy megszűnik a nemesség | hogy Ausztria független lesz',
            'Mikor jött létre Budapest Pest, Buda és Óbuda egyesítésével? | 1873-ban | 1867-ben | 1848-ban | 1896-ban',
            'A szöveg szerint a kiegyezés után megoldódott a nemzetiségi kérdés. | H',
            'Milyen gazdasági fejlődést említ a szöveg? | vasútépítés, malomipar fellendülése | a jobbágyság visszaállítása | a céhek megerősödése | az ipar hanyatlása'
          ] },
        { kind: 'test', t: 'I/B. Rövid és összetett feladatok', short: 'feladatsor', n: 25, pts: 30, d: '25 kérdés a közép és emelt pályák anyagából.' },
        { kind: 'essay', t: 'II. Elemző esszé', short: 'elemző esszé', pts: 50, words: [300, 450], d: 'Gyakorló keret: 300–450 szó. Okok, folyamatok, következmények elemzése.',
          ask: 'Válassz egy elemző esszé-témát!',
          prompts: [
            { t: 'Elemezze az ipari forradalom társadalmi következményeit a 18–19. századi Nagy-Britanniában!', src: 'Forrás-segítség: népességnövekedés · urbanizáció (pl. Manchester gyors növekedése) · munkásnegyedek, gyermekmunka · géprombolók (ludditák) · szakszervezetek, chartista mozgalom · polgárság gazdasági erősödése', tips: ['Okok röviden: mezőgazdasági forradalom, tőke, gyarmatok, szén és vasérc, gőzgép.', 'Társadalom: ipari munkásság és ipari polgárság kialakulása; urbanizáció.', 'Életkörülmények: hosszú munkaidő, gyermek- és női munka, egészségtelen lakások.', 'Válaszok: géprombolás, szakszervezetek, chartizmus, munkásvédelmi törvények.', 'Hosszú távon: életszínvonal-emelkedés, középosztály erősödése.'] },
            { t: 'Elemezze a trianoni békeszerződés okait és Magyarországra gyakorolt következményeit!', src: 'Forrás-segítség: 1920. június 4. – a békeszerződés aláírása · az ország területe kb. kétharmadával, népessége kb. 60%-kal csökkent · kb. 3,3 millió magyar került a határokon kívülre · nemzetiségi elv, győztes nagyhatalmak érdekei · utódállamok: Csehszlovákia, Románia, Szerb–Horvát–Szlovén Királyság, Ausztria', tips: ['Okok: vereség az I. világháborúban, a Monarchia felbomlása, nemzetiségi törekvések, a győztesek érdekei, a nemzetiségi elv következetlen alkalmazása.', 'Területi és népességi veszteségek, magyar kisebbségek az utódállamokban.', 'Gazdasági következmények: nyersanyagforrások, piacok, közlekedési hálózat széttagolódása.', 'Politikai következmények: revíziós politika a két világháború között.'] }
          ],
          crit: [['Feladatmegértés: az esszé a kérdésre fókuszál, elemez, nem csak leír', 4], ['Tájékozódás térben és időben: pontos kronológia és helyszínek', 8], ['Szaknyelv: a szaktárgyi fogalmak pontos, értő használata', 8], ['Források: a forrásokat értelmezi, beépíti az érvelésbe', 8], ['Okok és következmények feltárása, összefüggések elemzése', 14], ['Többszempontú, árnyalt értékelés', 4], ['Megszerkesztés, nyelvhelyesség', 4]] }
      ]
    }
  ],
  info: `
<h1>ℹ️ A Töri-Pálya és a történelemérettségi</h1>
<p>Ez az oldal a történelem tantárgyhoz készült: nulláról indulva, három szinten vezet el az érettségiig. Minden szinten pályák vannak, minden pálya rövid leckékből áll: tananyag + évszámok + fogalmak + gyakorlás. A pálya végén <b>témazáró</b>, a szint végén <b>próbavizsga</b> vár.</p>
<h2>Hogyan haladj?</h2>
<ul><li>Olvasd el a leckét, nézd meg az évszámokat a jobb oldalon.</li><li>Fordítsd meg a fogalomkártyákat.</li><li>Indítsd el a gyakorlást: legalább 50% kell a teljesítéshez, 90% fölött 3 csillag jár.</li><li>Az <b>Időrend</b> játék és a <b>Fogalomtár</b> évszám-listája segít a kronológiában.</li></ul>
<h2>Az írásbeli érettségi felépítése</h2>
<div class="scroll"><table><tr><th></th><th>Középszint</th><th>Emelt szint</th></tr>
<tr><td><b>Időtartam</b></td><td>180 perc</td><td>240 perc</td></tr>
<tr><td><b>I. rész</b></td><td>egyszerű, rövid választ igénylő feladatok források (szöveg, kép, térkép, diagram) alapján</td><td>hasonló, nehezebb feladatok</td></tr>
<tr><td><b>II. rész</b></td><td>négy témából kettő: egy <b>rövid esszé</b> (100–130 szó) és egy <b>hosszú esszé</b> (210–260 szó); az egyik magyar, a másik egyetemes, az egyik 1849 előtti, a másik utáni téma</td><td>szöveges, kifejtendő feladatok (140 perc), köztük hosszabb időszakot átfogó, komplex feladat</td></tr></table></div>
<p>A vizsgán középiskolai történelmi atlasz használható (ha nem tartalmaz kronológiát vagy magyarázó szöveget).</p>
<h2>Mit néznek az esszében?</h2>
<ul><li><b>Feladatmegértés</b> – a kérdésre válaszolsz-e;</li><li><b>Tájékozódás térben és időben</b> – évszámok, helyszínek;</li><li><b>Szaktárgyi fogalmak</b> használata;</li><li><b>Források használata</b> – következtetések a megadott forrásokból;</li><li><b>Az eseményeket alakító tényezők feltárása</b> – okok, következmények;</li><li><b>Megszerkesztés, nyelvhelyesség</b>.</li></ul>
<p>A próbavizsgák önértékelő szempontjai ezekhez a területekhez igazodnak.</p>
<h2>Témaarányok</h2>
<p>A középszintű írásbeli feladatainak kb. 35–45%-a politika-, esemény-, állam-, jog- és intézménytörténet, kb. 17–23%-a társadalom-, életmód-, mentalitás- és művelődéstörténet; a többi gazdaság-, vallás- és eszmetörténet.</p>
<p class="mut">A pontos, mindig aktuális követelményeket az Oktatási Hivatal (oktatas.hu) teszi közzé – vizsga előtt mindig nézd meg a hivatalos vizsgaleírást is! A próbavizsgák szövegeit és feladatait a Töri-Pálya készítette gyakorlás céljára.</p>`
};
