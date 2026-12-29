/* Magyar-Pálya – alapadatok, szintek, vizsgák, infó. A leckék az alap.js, kozep.js, emelt.js fájlokban vannak. */
window.COURSE = {
  id: 'magyar',
  name: 'Magyar-Pálya – magyar nyelv és irodalom nulláról az érettségiig',
  icon: '✒️',
  brandHTML: 'Magyar-<b>Pálya</b>',
  goal: 50,
  glossName: 'Fogalomtár',
  datesName: '📅 Évszámok, művek',
  memDatesName: 'Évszám – mű',
  dateQ: 'Melyik évben?',
  dateQ2: 'Mi kapcsolódik ehhez az évszámhoz?',
  orderGameName: 'Irodalmi időrend',
  orderGameDesc: 'Tedd sorba a műveket és eseményeket: mi született előbb?',
  orderQ: 'Tedd időrendbe! (a legkorábbival kezdd)',
  ranks: [[0, 'Olvasó', '🌱'], [200, 'Könyvmoly', '📖'], [600, 'Versfaragó', '✒️'], [1200, 'Műértő', '🎭'], [2500, 'Kritikus', '🧐'], [5000, 'Irodalmár', '🏛️'], [9000, 'Érettségi-bajnok', '👑']],
  levels: [
    { id: 'A', name: 'Alap', sub: 'nulláról indulva · irodalmi és nyelvi alapok', ic: '🌱', col: '#2f9e44' },
    { id: 'K', name: 'Közép', sub: 'középszintű érettségi · kötelező életművek', ic: '🚀', col: '#1971c2' },
    { id: 'E', name: 'Emelt', sub: 'emelt szintű érettségi · elemzés, összevetés', ic: '🏆', col: '#862e9c' }
  ],
  tracks: [],
  examIntro: 'A próbavizsgák a valódi érettségi szerkezetét követik: szövegértés, irodalmi-nyelvi teszt, majd szövegalkotás. A tesztet a gép javítja, a fogalmazást te értékeled a javítási szempontok alapján.',
  examNote: 'Ez gyakorló vizsga: a fogalmazás pontszáma a saját értékelésed. A valódi vizsgán a tanár a hivatalos javítási útmutató szerint pontoz – ha bizonytalan vagy, mutasd meg neki a fogalmazásodat!',
  exams: [
    {
      id: 'vizsga-a', lvl: 'A', ic: '🥉', t: 'Alapszintű próbavizsga', sub: 'Az alap pályák anyagából', time: 60, c2: '#1b4332',
      desc: 'Ellenőrizd, hogy biztosak-e az alapok: műnemek, műfajok, költői eszközök, nyelvtan és helyesírás. A végén egy rövid fogalmazást írsz.',
      grades: [[80, 'Kiváló alapok! Jöhet a közép szint. 🚀'], [60, 'Jó alapok, néhány részt még ismételj át.'], [40, 'Elindultál – ismételd át a gyengébb pályákat.'], [0, 'Nézd át újra az alap leckéket, és próbáld meg ismét!']],
      parts: [
        { kind: 'read', t: 'Szövegértés', short: 'szövegértés', pts: 20, d: 'Rövid ismeretterjesztő szöveg és 8 kérdés.',
          title: 'Miért mesélünk?',
          srcNote: 'A szöveget a Magyar-Pálya szerkesztője írta gyakorlás céljára.',
          text: 'Az ember valószínűleg azóta mesél, amióta beszélni tud. A tűz körül ülő közösségek a történetekben adták tovább, hol van víz, melyik bogyó mérgező, és ki volt a nemzetség bátor őse. A mese tehát kezdetben nemcsak szórakozás volt, hanem a túlélés eszköze is.\n\nA népmesék szerkezete meglepően hasonló a világ különböző tájain. Van egy hős – gyakran a legkisebb fiú vagy egy szegény lány –, akinek próbákat kell kiállnia. A próbák száma sokszor három, és a hős segítőket kap: egy beszélő állatot, egy öregasszonyt vagy egy varázstárgyat. A mese végén a jó elnyeri jutalmát, a rossz pedig megbűnhődik.\n\nA kutatók szerint a mesék azért élnek ilyen sokáig, mert könnyű megjegyezni őket. Az ismétlődő fordulatok – „Hol volt, hol nem volt…” – és a hármas szerkezet segítik a mesélőt és a hallgatót is. A gyerekek számára a mese biztonságot ad: a félelmetes sárkány legyőzhető, a világban van rend és igazság.\n\nMa a mesélés helye megváltozott: könyvekből, filmekből és videojátékokból ismerjük meg a történeteket. A hős útja azonban ugyanaz maradt. Aki figyelmesen nézi a legújabb kalandfilmeket, sokszor a régi népmesék ismerős lépéseire bukkan.',
          q: [
            'A szöveg szerint mi volt a mesélés egyik korai haszna? | Fontos tudást adott tovább a közösségnek | Kizárólag a gyerekeket altatta el | Pénzt lehetett vele keresni | A királyokat dicsőítette',
            'Melyik szám jellemző a népmesék próbáira? | három | kettő | öt | hét',
            'A szöveg szerint a népmesék szerkezete a világ különböző részein nagyon eltérő. | H',
            'Mi segíti a szöveg szerint a mesék megjegyzését? | Az ismétlődő fordulatok és a hármas szerkezet | A rímek és a refrén | A hosszú leírások | Az idegen szavak',
            'A „Hol volt, hol nem volt…” kezdet milyen elem a mesében? | állandó, ismétlődő mesei fordulat | metafora | párbeszéd | csattanó',
            'A szöveg szerint a mese biztonságérzetet adhat a gyerekeknek. | I',
            'Mi a szöveg utolsó bekezdésének fő gondolata? | A hős útja a mai történetekben is megjelenik | A mai filmek semmiben sem hasonlítanak a mesékre | A népmeséket már senki sem olvassa | A videojátékok károsak',
            'Milyen szövegtípusba tartozik ez a szöveg? | ismeretterjesztő szöveg | népmese | ballada | hivatalos levél'
          ] },
        { kind: 'test', t: 'Irodalmi és nyelvi teszt', short: 'teszt', n: 20, pts: 40, d: '20 vegyes kérdés az alap pályákból: műnemek, műfajok, verstan, nyelvtan, helyesírás.' },
        { kind: 'essay', t: 'Rövid fogalmazás', short: 'fogalmazás', pts: 40, words: [120, 220], d: 'Írj rövid, jól szerkesztett fogalmazást a választott témáról!',
          ask: 'Válassz egy témát, és írj róla 120–220 szavas fogalmazást!',
          prompts: [
            { t: 'Melyik az a könyv, film vagy mese, amely a legnagyobb hatással volt rád? Mutasd be, és indokold meg a választásodat!', tips: ['Bevezetés: mi a mű címe, kitől származik, mikor találkoztál vele?', 'Tárgyalás: röviden a története, és **legalább két érv**, miért fontos neked.', 'Befejezés: kinek ajánlanád és miért?'] },
            { t: 'Az olvasás a régi idők szórakozása, vagy ma is szükség van rá? Fejtsd ki a véleményedet érvekkel!', tips: ['Fogalmazz meg egyértelmű álláspontot (tézist)!', 'Hozz legalább két érvet, mindegyikhez példát.', 'Említs egy ellenérvet is, és cáfold!', 'Zárásként foglald össze a véleményedet.'] },
            { t: 'Válassz egy szereplőt egy általad olvasott műből (pl. János vitéz, Toldi, Nemecsek). Jellemezd: milyen ember, és mit tanulhatunk tőle?', tips: ['Mutasd be röviden, melyik műben szerepel, és mi történik vele.', 'Írj legalább két jellemvonásáról, és támaszd alá a műből vett példával!', 'Zárásként: mit tanultál tőle?'] }
          ],
          crit: [['A fogalmazás a választott témáról szól, nem tér el tőle', 6], ['Van bevezetés, tárgyalás és befejezés, jól elkülönülnek (bekezdések)', 6], ['Legalább két jól kifejtett gondolatot / érvet tartalmaz, példákkal', 8], ['A gondolatok logikusan kapcsolódnak, nincs ismétlés, ugrálás', 4], ['Változatos, a témához illő szókincs, igényes mondatok', 4], ['A terjedelem az elvárt kereten belül van', 4], ['Helyesírás: legfeljebb 2–3 hiba (ha több, ne pipáld ki!)', 4], ['Központozás: mondatvégi írásjelek, vesszők rendben', 4]] }
      ]
    },
    {
      id: 'vizsga-k', lvl: 'K', ic: '🥈', t: 'Középszintű érettségi próba', sub: 'A 2024 óta érvényes középszintű írásbeli mintájára', time: 120, c2: '#0b3d91',
      desc: 'A valódi középszintű írásbeli 240 perces: az I. feladatlapon szövegértési-nyelvi feladatsor és irodalmi-kulturális műveltségi teszt, a II. feladatlapon műértelmező vagy témakifejtő szövegalkotás (500–800 szó). Ez a próba ugyanezt a szerkezetet követi, rövidebb formában.',
      grades: [[80, 'Ez jeles szint! 🏆'], [60, 'Ez jó szint – a 4-es körül vagy.'], [40, 'Közepes szint – ismételd át a gyengébb pályákat.'], [25, 'Elégséges körül – van még mit gyakorolni.'], [0, 'Most még kevés – ismételd át a közép pályákat!']],
      parts: [
        { kind: 'read', t: 'I/A. Szövegértési-nyelvi feladatsor', short: 'szövegértés', pts: 25, d: 'Egy ismeretterjesztő szöveg és 10 kérdés (tartalom, szókincs, nyelvtan).',
          title: 'A helyesírás rövid története',
          srcNote: 'A szöveget a Magyar-Pálya szerkesztője írta gyakorlás céljára.',
          text: 'A magyar nyelvet évszázadokon át latin betűkkel kellett leírni, pedig a latin ábécé nem a mi hangjainkra készült. A középkori írnokok ezért találékonyak voltak: a cs, sz, zs vagy ny hangot többféleképpen is jelölték. Ugyanazt a szót egy oklevélben így, egy másikban úgy írták le.\n\nA könyvnyomtatás elterjedése a 16. században új helyzetet teremtett. A nyomdák nagyobb példányszámban dolgoztak, és szükségük volt egységes betűkészletre. A protestáns prédikátorok és nyomdászok, például Heltai Gáspár, saját írásmódjukkal hatottak az olvasókra. Lassan kialakult néhány általánosan elfogadott jelölés.\n\nA nagy fordulatot a 19. század hozta. A nyelvújítás korában ezernyi új szó született, és egyre sürgetőbb lett, hogy legyen közös szabályzat. 1832-ben a Magyar Tudós Társaság, a későbbi Magyar Tudományos Akadémia kiadta első helyesírási szabályzatát. Azóta a szabályokat többször átdolgozták; a jelenlegi, 12. kiadás 2015-ben jelent meg.\n\nSokan legyintenek: miért fontos, hogy egy szót egybe vagy külön írunk? A válasz egyszerű. A helyesírás az írott nyelv közös megállapodása. Ha mindenki betartja, a szöveg gyorsan és félreértés nélkül olvasható – a jó helyesírás tehát az olvasó iránti udvariasság is.',
          q: [
            'Miért okozott gondot a középkorban a magyar szövegek leírása? | Mert a latin ábécé nem a magyar hangokra készült | Mert nem volt papír | Mert tilos volt magyarul írni | Mert a rovásírást kötelező volt használni',
            'A szöveg szerint mi segítette az egységes írásmód kialakulását a 16. században? | A könyvnyomtatás elterjedése | A rádió megjelenése | A nyelvújítás | Az Akadémia szabályzata',
            'Ki volt Heltai Gáspár a szöveg szerint? | nyomdász, aki írásmódjával hatott az olvasókra | a nyelvújítás vezéralakja | középkori király | az Akadémia első elnöke',
            'Mikor adta ki első helyesírási szabályzatát a Magyar Tudós Társaság? | 1832-ben | 1526-ban | 1848-ban | 2015-ben',
            'A jelenlegi helyesírási szabályzat 12. kiadása 2015-ben jelent meg. | I',
            'A szöveg szerint a nyelvújítás korában kevés új szó keletkezett. | H',
            'Melyik szó tartalmaz képzőt? | nyomdász | papír | szó | ma',
            'Milyen szófaj a szövegben a „lassan” szó? | határozószó | melléknév | ige | névutó',
            'Mit jelent a szövegben a „legyintenek” szó? | lekicsinylik, nem tartják fontosnak | dicsérik | tanulmányozzák | elfelejtik',
            'Mi a szöveg végső következtetése? | A helyesírás közös megállapodás, és az olvasó iránti udvariasság | A helyesírás felesleges | Csak a tanároknak fontos a helyesírás | A szabályok soha nem változnak'
          ] },
        { kind: 'test', t: 'I/B. Irodalmi-kulturális műveltségi teszt', short: 'irodalmi teszt', n: 22, pts: 35, d: '22 kérdés: szerzők, művek, korszakok, fogalmak, nyelvtan.' },
        { kind: 'essay', t: 'II. Szövegalkotás', short: 'esszé', pts: 40, words: [500, 800], d: 'A valódi vizsgán egy mű értelmezése vagy egy általános témakifejtő esszé közül lehet választani, 500–800 szóban.',
          ask: 'Válassz: műértelmezés vagy témakifejtő esszé (500–800 szó)!',
          prompts: [
            { t: '**Műértelmezés:** Értelmezd Petőfi Sándor __Szeptember végén__ című versét! Mutasd be, hogyan kapcsolódik össze a versben a természet képe, a szerelem és az elmúlás gondolata!', hint: 'Petőfi: Szeptember végén (1847). A vers a tankönyvi szöveggyűjteményekben megtalálható.', tips: ['Helyezd el a művet: Koltó, 1847 szeptembere, a házasság előtti hetek.', 'Az első versszak természetképe: virágzó völgy – hófödte bérc; nyár és tél egyszerre: a fiatalság és a közelgő öregség/halál.', 'A szerelmi kérdés: hűség a halál után is; a feltételes módú, félő kérdések.', 'A zárókép: az özvegyi fátyol, a sírból kinyúló kéz – a romantikus hűség-motívum.', 'Formai jegyek: anapesztusi lejtésű, hosszú sorok, keresztrím (abab), szabályos versszakok.'] },
            { t: '**Műértelmezés:** Értelmezd Arany János __A walesi bárdok__ című balladáját! Mutasd be a mű szerkezetét és üzenetét a költő korára vonatkoztatva!', hint: 'Arany János: A walesi bárdok (1857, megjelent 1863).', tips: ['Történelmi háttér: I. Edward walesi hódítása – áttételesen a Bach-korszak, Ferenc József 1857-es magyarországi útja.', 'A ballada műfaja: tragédia dalban elbeszélve; sűrítés, párbeszédek, kihagyások.', 'Szerkezet: keretes; a lakoma, a három bárd éneke (fokozás), a máglya, a király lelki összeomlása.', 'Az üzenet: a költő nem szolgálhatja a zsarnokot; a lelkiismeret és a meghurcolt nemzet hangja.'] },
            { t: '**Témakifejtés:** „Az igazi barát az, aki akkor is melletted áll, amikor mindenki más elfordul tőled.” Fejtsd ki a véleményedet a barátságról! Gondolatmenetedben hivatkozz legalább egy irodalmi műre is!', tips: ['Fogalmazz meg tézist: mit jelent számodra a barátság?', 'Építs érvelést: érvek + példák (saját tapasztalat, irodalmi példa, pl. Toldi és Bence, A Pál utcai fiúk).', 'Vegyél figyelembe ellenvéleményt, és reagálj rá!', 'Zárd összegzéssel, ne csak ismételd a bevezetést.'] }
          ],
          crit: [['A feladat megértése: a megadott kérdésre / témára válaszol, nem csak tartalmat mond el', 8], ['Az értelmezés / érvelés mélysége: saját gondolatok, megalapozott állítások', 8], ['Szövegközeliség vagy példák: idézetek, utalások a műre / jól választott példák', 6], ['Szerkezet: bevezetés–tárgyalás–befejezés, bekezdések, logikus gondolatmenet', 6], ['Szakszavak pontos használata (műfaj, motívum, költői kép stb.)', 4], ['Nyelvhasználat: igényes, változatos, a műfajhoz illő stílus', 4], ['Helyesírás és központozás: legfeljebb 3 kisebb hiba', 4]] }
      ]
    },
    {
      id: 'vizsga-e', lvl: 'E', ic: '🥇', t: 'Emelt szintű érettségi próba', sub: 'Elemzés, összevetés, magasabb nyelvi szint', time: 150, c2: '#3b0764',
      desc: 'Az emelt szintű írásbeli is 240 perces és két feladatlapból áll. 2024 óta emelt szinten jelenik meg két mű összehasonlító elemzése vagy két mű értelmezése. Ez a próba nehezebb szövegértéssel és összehasonlító szövegalkotással gyakoroltat.',
      grades: [[80, 'Emelt szinten is kiváló! 👑'], [60, 'Jó emelt szint – így már komoly pontokat hozhatsz.'], [40, 'Közepes emelt szint – az elemzés mélységén még dolgozz!'], [0, 'Ismételd át az emelt pályákat, és próbáld újra!']],
      parts: [
        { kind: 'read', t: 'I/A. Szövegértés és nyelvi elemzés', short: 'szövegértés', pts: 25, d: 'Értekező szöveg, 10 kérdés.',
          title: 'Az olvasó mint társszerző',
          srcNote: 'A szöveget a Magyar-Pálya szerkesztője írta gyakorlás céljára.',
          text: 'Régóta vita tárgya, hol található egy irodalmi mű jelentése. A 19. század életrajzi irodalomszemlélete a szerzőben kereste: aki ismeri a költő életét, az érti a verset. A 20. század közepén a szövegközpontú iskolák fordulatot hoztak. Szerintük a mű önálló nyelvi alkotás, amelyet saját szerkezete, képei és hangzása felől kell megközelíteni – a szerző szándéka ehhez képest másodlagos.\n\nAz utóbbi évtizedekben egyre nagyobb figyelem fordult a harmadik szereplőre: az olvasóra. A befogadás-esztétika szerint a szöveg „üres helyeket” tartalmaz, amelyeket az olvasó tölt ki saját tapasztalataival és elvárásaival. Ugyanaz a ballada másként szól egy tizenhat éves diákhoz, mint egy idős emberhez; és másként szólt a megírásakor, mint ma.\n\nEz nem jelenti azt, hogy bármely értelmezés egyenértékű. A jó értelmezés a szövegből indul ki, és vissza is tér hozzá: állításait idézetekkel, a mű szerkezetére és nyelvére vonatkozó megfigyelésekkel támasztja alá. Az önkényes olvasat ezzel szemben figyelmen kívül hagyja, ami a szövegben valóban ott van.\n\nAz érettségin írt műértelmező esszé is ebben a térben mozog. Az életrajzi és történeti háttér segíthet, de nem helyettesíti a szoros olvasást. A legjobb dolgozatok párbeszédet folytatnak a művel: kérdéseket tesznek fel neki, és a válaszokat a szövegben keresik.',
          q: [
            'Hol kereste a mű jelentését a 19. századi életrajzi szemlélet? | a szerző életében | kizárólag az olvasóban | a nyomdai kiadásban | a kritikusok véleményében',
            'Mi jellemezte a szöveg szerint a 20. század közepének szövegközpontú iskoláit? | A művet önálló nyelvi alkotásként vizsgálták | Csak az életrajzra figyeltek | Elutasították az elemzést | Csak a regényekkel foglalkoztak',
            'Mit jelentenek a befogadás-esztétikában az „üres helyek”? | a szöveg olyan pontjait, amelyeket az olvasó tölt ki | a nyomtatási hibákat | a versszakok közti sorközt | a szerző elhallgatott életrajzi adatait',
            'A szöveg szerint minden értelmezés egyformán helyes. | H',
            'Mi különbözteti meg a szöveg szerint a jó értelmezést az önkényestől? | A jó értelmezés a szövegből indul ki és oda tér vissza | A jó értelmezés rövidebb | Az önkényes olvasat mindig életrajzi | A jó értelmezés nem használ idézeteket',
            'A szöveg szerint az életrajzi háttér helyettesítheti a szoros olvasást. | H',
            'Milyen szövegtípus ez? | értekező (érvelő-magyarázó) szöveg | novella | publicisztikai riport | hivatalos levél',
            'Melyik szó összetett szó a szövegből? | szövegközpontú | olvasó | jelentés | párbeszédet',
            'Mi a „befogadás” szó szófaja? | főnév | ige | melléknév | határozószó',
            'Milyen gondolat zárja a szöveget? | A legjobb dolgozat párbeszédet folytat a művel | Az esszében az életrajz a legfontosabb | Az olvasónak nincs szerepe | Az esszét idézetek nélkül kell írni'
          ] },
        { kind: 'test', t: 'I/B. Irodalmi és nyelvi feladatsor', short: 'teszt', n: 25, pts: 35, d: '25 kérdés a közép és emelt pályák anyagából.' },
        { kind: 'essay', t: 'II. Összehasonlító műértelmezés', short: 'összehasonlító esszé', pts: 40, words: [600, 1000], d: 'Gyakorló keret: 600–1000 szó. Két mű összevetése szempontok mentén.',
          ask: 'Válassz egy összehasonlító feladatot!',
          prompts: [
            { t: 'Hasonlítsd össze Kölcsey Ferenc __Himnusz__ és Vörösmarty Mihály __Szózat__ című művét! Térj ki a művek nemzetképére, időszemléletére és beszédhelyzetére!', tips: ['Kontextus: Himnusz 1823, Szózat 1836 – reformkor, nemzeti sorskérdések.', 'Beszédhelyzet: Himnusz – fohász Istenhez (közösségi ima, „Isten, áldd meg a magyart”); Szózat – szónoki megszólítás a nemzethez („Hazádnak rendületlenül…”).', 'Időszemlélet: a dicső múlt és a bűnös/szenvedő jelen ellentéte; a Szózatban a jövő két lehetősége (jobb kor vagy nagyszerű halál).', 'Szerkezet: a Himnusz keretes (első és utolsó versszak), a Szózat is keretes, retorikus felépítésű.', 'Összegzés: közös a nemzetféltés, eltér a hang (könyörgés vs. buzdítás).'] },
            { t: 'Vesd össze Ady Endre __Góg és Magóg fia vagyok én…__ és József Attila __Ars poetica__ című versét! Hogyan látja a két költő a költő szerepét és viszonyát a közösséghez?', tips: ['Ady (Új versek, 1906): a megújulás programja, „Szabad-e Dévénynél betörnöm”, a költő mint a régi és új határán álló lázadó.', 'József Attila (1937): a költő felelőssége, „a mindenséggel mérd magad!”, a valóság és az értelem szolgálata.', 'Szempontok: beszélő pozíciója, képek, hagyományhoz való viszony, közösség.', 'Mindkettő ars poetica – de az egyik program a modernségért, a másik érett számvetés.'] },
            { t: 'Hasonlítsd össze, hogyan jelenik meg a halál és a számvetés Kosztolányi Dezső __Hajnali részegség__ és Radnóti Miklós __Hetedik ecloga__ című versében!', tips: ['Kosztolányi (1933): a hajnali csillagos ég, a „bál” metafora, rácsodálkozás a létezésre; a zárásban a beszélő egy nagy, ismeretlen Úr vendégének érzi magát.', 'Radnóti (1944, Lager Heidenau): a munkatábor valósága, a hexameter klasszikus rendje a káosz ellenében, a hazavágyás és Fanni.', 'Szempontok: beszédhelyzet, idő- és térszerkezet, versforma, a halál viszonya az élethez.', 'Zárás: az egyik a létezés ünneplése a halál tudatában, a másik a méltóság megőrzése a pusztulás közepén.'] }
          ],
          crit: [['Mindkét művet értelmezi, nem csak az egyikre koncentrál', 6], ['Valódi összevetés: közös és eltérő vonások szempontok mentén', 8], ['Az értelmezés mélysége, önálló, megalapozott állítások', 8], ['Szövegközeliség: pontos idézetek, utalások mindkét műre', 6], ['Szerkezet és gondolatmenet: világos, arányos, logikus', 5], ['Szaknyelv és stílus: pontos fogalomhasználat, igényes nyelv', 4], ['Helyesírás, központozás: legfeljebb 2–3 kisebb hiba', 3]] }
      ]
    }
  ],
  info: `
<h1>ℹ️ A Magyar-Pálya és a magyarérettségi</h1>
<p>Ez az oldal a magyar nyelv és irodalom tantárgyhoz készült: nulláról indulva, három szinten vezet el az érettségiig. Minden szinten pályák vannak, minden pálya rövid leckékből áll. A lecke egy tananyagrészből (fogalmakkal) és egy kb. 10 feladatos gyakorlásból áll. A pálya végén <b>témazáró</b>, a szint végén <b>próbavizsga</b> vár.</p>
<h2>Hogyan haladj?</h2>
<ul><li>Olvasd el a lecke szövegét (ha kell, a 🔊 gombbal fel is olvastathatod).</li><li>Fordítsd meg a fogalomkártyákat, és próbáld fejből elmondani a jelentésüket.</li><li>Indítsd el a gyakorlást. Legalább 50% kell a teljesítéshez, 90% fölött 3 csillagot kapsz.</li><li>A rossz válaszok a gyakorlás végén újra előkerülnek.</li><li>A Játékok és a Fogalomtár segít ismételni.</li></ul>
<h2>Az írásbeli érettségi felépítése (2024-től)</h2>
<div class="scroll"><table><tr><th></th><th>Középszint</th><th>Emelt szint</th></tr>
<tr><td><b>Időtartam</b></td><td>240 perc</td><td>240 perc</td></tr>
<tr><td><b>I. feladatlap</b> (90 perc)</td><td>szövegértési-nyelvi feladatsor (40 pont) és irodalmi-kulturális műveltségi teszt (memoriterek, fogalmak, szerzők, művek)</td><td>hasonló felépítésű, nehezebb feladatlap</td></tr>
<tr><td><b>II. feladatlap</b> (150 perc)</td><td>választás: egy mű értelmezése vagy általános témakifejtő esszé, 500–800 szó</td><td>műértelmezés: két mű összehasonlító elemzése vagy két mű értelmezése</td></tr>
<tr><td><b>Összesen</b></td><td colspan="2">100 pont</td></tr></table></div>
<p>A vizsgán nyomtatott helyesírási szótár használható (teremenként 4 példány), középszinten a II. feladatlaphoz a tankönyvjegyzékben szereplő irodalmi szöveggyűjtemény is.</p>
<h2>Szóbeli</h2>
<p>A szóbelin irodalom- és nyelvtantételekből kell felelni (20 irodalom, 20 nyelvtan tétel). Középszinten <b>kötelező életműtételek</b>: Petőfi Sándor, Arany János, Ady Endre, Babits Mihály, Kosztolányi Dezső, József Attila. Ezekhez a Közép pályán külön leckéket találsz.</p>
<h2>Fontos változások 2024-től</h2>
<ul><li>Középszinten kikerült a rövid gyakorlati szövegalkotás (pl. kérvény), helyette hangsúlyosabb a nyelvtan és az irodalmi műveltségi teszt.</li><li>Az írásbelin <b>memoritereket</b> (kötelezően megtanulandó versrészleteket) is számon kérhetnek.</li><li>A II. feladatlapon középszinten két lehetőség maradt: műértelmezés vagy témakifejtő esszé.</li></ul>
<p class="mut">A pontos, mindig aktuális követelményeket az Oktatási Hivatal (oktatas.hu) teszi közzé – vizsga előtt mindig nézd meg a hivatalos vizsgaleírást is! A próbavizsgák szövegeit és feladatait a Magyar-Pálya készítette gyakorlás céljára.</p>`
};
