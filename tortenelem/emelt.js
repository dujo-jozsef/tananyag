/* Töri-Pálya – EMELT szint */
COURSE.tracks.push(
{ id: 'forras-essze', lvl: 'E', ic: '🔎', t: 'Források és esszéírás', sub: 'Forráselemzés, esszé, ok-okozat', c1: '#862e9c', c2: '#da77f2',
  intro: 'Az emelt szint lényege nem több évszám, hanem mélyebb gondolkodás: források értelmezése, összefüggések feltárása.',
  lessons: [
  { t: 'Forráselemzés', sub: 'Szöveg, statisztika, térkép, karikatúra', ic: '🗺️',
    text: `Az érettségi feladatai szinte mindig **forrásokra** épülnek. A forrás nem díszlet: belőle kell következtetni.

## Minden forrásnál kérdezd meg:
- **Ki** készítette, **mikor**, **milyen céllal**, **kinek**? (pl. propagandaplakát, törvény, magánlevél)
- Mi a forrás **műfaja**, és ez hogyan befolyásolja a tartalmát?
- Mit állít **közvetlenül**, és mire lehet **következtetni** belőle?

## Forrástípusok és buktatók
- **Írott szöveg:** keresd a kulcsszavakat, a szerző álláspontját; különítsd el a tényt és a véleményt.
- **Statisztika, diagram:** figyelj a mértékegységre, a kiinduló évre, az arányokra (abszolút szám vagy százalék?); keresd a **változás irányát** és **ütemét**.
- **Térkép:** jelmagyarázat, időpont, határok változása, irányok (hadjáratok, vándorlás).
- **Képi forrás, karikatúra:** jelképek, túlzások, a készítő szándéka; a karikatúra mindig véleményt fejez ki.

## A forrás és a tudás összekapcsolása
A jó válasz a forrásból kiolvasott információt **saját ismereteiddel** köti össze: „A forrás szerint a búza ára… ez összefügg a… (pl. az árforradalommal).”

> Gyakori hiba: a forrás puszta **lemásolása** vagy épp **figyelmen kívül hagyása**. Mindkettő pontveszteség!`,
    terms: `forráskritika | A forrás keletkezési körülményeinek, szerzőjének, céljának és hitelességének vizsgálata.
propaganda | Tudatos, egyoldalú befolyásolás egy eszme vagy politika érdekében.
karikatúra | Túlzásokkal élő, véleményt kifejező gúnyrajz.
abszolút szám | Tényleges mennyiség (pl. lakosok száma).
relatív érték | Arányt kifejező érték (pl. százalék).
jelmagyarázat | A térképen használt jelek és színek magyarázata.`,
    quiz: `Mi a karikatúra legfontosabb jellemzője? | túlzásokkal véleményt fejez ki | tárgyilagos, semleges ábrázolás | mindig statisztikai adatot közöl | hivatalos dokumentum
Mire figyelj elsősorban egy diagramnál? | a mértékegységre, az időszakra és a változás irányára | csak a színekre | a betűtípusra | a diagram méretére
Mi a jó forrásfelhasználás lényege? | a forrás információit saját ismeretekkel összekapcsolni | a forrást szó szerint lemásolni | a forrást figyelmen kívül hagyni | csak a forrás címét idézni
Mi a különbség az abszolút szám és a relatív érték között? | az abszolút szám tényleges mennyiség, a relatív arány | nincs különbség | a relatív mindig nagyobb | az abszolút szám mindig százalék`,
    tf: `A propagandaplakát tárgyilagos, semleges forrás. | H | Szándékosan egyoldalú.
A forrásnál a szerző szándékát is vizsgálni kell. | I
A térkép elemzésekor fontos a jelmagyarázat és az időpont. | I`
  },
  { t: 'Az esszé felépítése', sub: 'Értékelési szempontok, komplex esszé', ic: '✍️',
    text: `A történelmi esszé **érvelő, elemző szöveg**, amely a feladat kérdésére válaszol a források és a saját tudás alapján.

## Az értékelés fő szempontjai
- **Feladatmegértés:** a kérdésre válaszolsz-e, nem térsz-e el tőle.
- **Tájékozódás térben és időben:** pontos **évszámok**, **helyszínek**, korszakhatárok.
- **Szaktárgyi fogalmak:** a kor és a téma fogalmainak pontos használata (pl. jobbágyfelszabadítás, közteherviselés).
- **Források használata:** a mellékelt forrásokból levont **következtetések**.
- **Az eseményeket alakító tényezők:** **okok, következmények**, szereplők szándékai, összefüggések.
- **Megszerkesztés, nyelvhelyesség:** logikus szerkezet, igényes nyelv.

## Szerkezet
1. **Bevezetés:** helyezd el a témát időben és térben, jelöld meg a fő problémát.
2. **Kifejtés:** szempontonként (pl. politikai – gazdasági – társadalmi), minden bekezdésben forrás + saját tudás + következtetés.
3. **Összegzés:** értékelés, hosszabb távú jelentőség.

## Komplex esszé (emelt)
Hosszabb időszakot átfogó, **összehasonlító** vagy **folyamatelemző** feladat (pl. a magyar parasztság helyzetének változása a 13–19. században). Itt a **változás és a folytonosság** bemutatása a lényeg.

> Ne mesélj! Az esszé nem a tankönyv újramondása, hanem **elemzés**: miért, hogyan, mi következett belőle?`,
    terms: `esszé | Érvelő, elemző szöveg, amely a feladat kérdésére válaszol források és saját tudás alapján.
feladatmegértés | Az esszé értékelési szempontja: a vizsgázó a kitűzött kérdésre válaszol-e.
komplex esszé | Hosszabb időszakot átfogó, folyamatelemző vagy összehasonlító emelt szintű esszé.
szaktárgyi fogalom | A történelemtudomány pontos szakkifejezése (pl. hűbériség, közteherviselés).
folyamatelemzés | Egy jelenség hosszabb időn át tartó változásának bemutatása.`,
    quiz: `Melyik NEM esszé-értékelési szempont? | a kézírás szépsége | tájékozódás térben és időben | források használata | szaktárgyi fogalmak
Mi a komplex esszé jellemzője? | hosszabb időszakot átfogó, folyamatelemző feladat | csak egy év eseményei | csak felsorolás | csak forrásmásolás
Mi az esszé legfontosabb célja? | elemzés: okok, összefüggések, következmények | a tankönyv szó szerinti felmondása | minél több évszám felsorolása | a források lemásolása
Mit tartalmazzon egy jó bekezdés? | forrás + saját tudás + következtetés | csak évszámokat | csak idézetet | csak a szerző véleményét`,
    tf: `Az esszében a források felhasználása külön értékelési szempont. | I
A jó esszé a tankönyv szövegének újramondása. | H
A komplex esszében a változás és a folytonosság bemutatása a lényeg. | I`
  },
  { t: 'Ok-okozat és összehasonlítás', sub: 'Történelmi gondolkodás', ic: '🧠',
    text: `## Okok
Egy történelmi esemény mögött szinte mindig **több ok** áll:
- **hosszú távú (mélyebb) okok:** gazdasági, társadalmi folyamatok (pl. az első világháború előtt a nagyhatalmi versengés, a szövetségi rendszerek);
- **rövid távú okok:** közvetlen feszültségek (pl. a balkáni válságok);
- **közvetlen ok (ürügy, kiváltó ok):** az esemény, amely elindítja a folyamatot (pl. a szarajevói merénylet).
Ne keverd össze az **előzményt** (ami előtte történt) az **okkal** (ami miatt történt)!

## Következmények
Lehetnek **rövid** és **hosszú távúak**, **szándékoltak** és **nem szándékoltak** (pl. a földrajzi felfedezések célja a fűszer volt, egyik következménye az árforradalom).

## Összehasonlítás
Két jelenség összevetésekor (pl. athéni és spártai állam, angol és francia forradalom):
- válassz **közös szempontokat** (államszervezet, társadalom, gazdaság, eredmény);
- mondd ki a **hasonlóságokat** és a **különbségeket**;
- magyarázd meg, **miért** térnek el.

## Változás és folytonosság
Egy korszakhatáron sem változik meg minden: pl. **1848** után a jobbágyság megszűnt, de a nagybirtok és a társadalmi különbségek sokáig megmaradtak.`,
    terms: `hosszú távú ok | Mélyebb gazdasági, társadalmi, politikai folyamat, amely egy eseményhez vezet.
közvetlen ok | Az esemény kiváltója, ürügye (pl. a szarajevói merénylet).
előzmény | Az esemény előtt történt dolog, amely nem feltétlenül oka.
nem szándékolt következmény | Olyan hatás, amelyre a cselekvők nem törekedtek.
folytonosság | Ami egy változás ellenére tovább él (pl. intézmények, társadalmi viszonyok).
anakronizmus | Kortévesztés: egy dolog nem a saját korába helyezése.`,
    quiz: `Mi volt az első világháború közvetlen oka? | a szarajevói merénylet | a nagyhatalmi versengés | a gyarmatosítás | a fegyverkezési verseny
Mi a különbség az előzmény és az ok között? | az előzmény csak korábban történt, az ok elő is idézte az eseményt | nincs különbség | az ok mindig később történik | az előzmény mindig fontosabb
Mi az anakronizmus? | kortévesztés | egy versforma | egy forrástípus | egy államforma
Mi a nem szándékolt következmény példája? | a felfedezések nyomán kialakult árforradalom | Kolumbusz célja, hogy Indiába jusson | Luther célja az egyház megújítására | Mátyás célja a központosításra`,
    tf: `Egy történelmi eseménynek általában több oka van. | I
1848 után minden társadalmi különbség egyik napról a másikra megszűnt. | H
Az összehasonlításhoz közös szempontokat kell választani. | I`
  } ] },

{ id: 'gazdasag-eszmek', lvl: 'E', ic: '⚙️', t: 'Gazdaság, társadalom, eszmék', sub: 'Ipari forradalmak, népesedés, ideológiák', c1: '#5c940d', c2: '#a9e34b',
  intro: 'A 18–19. század nagy átalakulásai, amelyek a modern világot formálták.',
  lessons: [
  { t: 'Az ipari forradalmak', sub: 'Gőzgép, gyáripar, elektromosság', ic: '🏭',
    text: `## Az első ipari forradalom (18. század második fele, Anglia)
**Miért Angliában?** Mezőgazdasági fejlődés (bekerítések, új vetésforgó) – munkaerő és élelem; **tőke** a gyarmatokból és a kereskedelemből; **szén és vasérc**; stabil alkotmányos rendszer; nagy belső és gyarmati **piac**.
- A **textilipar** gépesítése (fonó- és szövőgépek).
- **James Watt** tökéletesítette a **gőzgépet** (szabadalom: 1769) – új energiaforrás, a gyárak már nem a folyók mellé települtek.
- **Gyáripar:** a manufaktúrák helyett gépekkel termelő gyárak.
- **Közlekedés:** **gőzmozdony** (Stephenson), **vasút** (1825: Stockton–Darlington), gőzhajó.

## A második ipari forradalom (19. század utolsó harmada)
- Új energiaforrás: **elektromosság** (dinamó, villanymotor, izzó – **Edison**), **kőolaj**, **robbanómotor** (autó).
- Új iparágak: **vegyipar**, **elektrotechnika**, acélgyártás.
- **Futószalag** (Henry Ford, 1913) – tömegtermelés.
- Nagyvállalatok, **monopóliumok**, bankok szerepének növekedése.
- Magyar találmányok: Bláthy–Déri–Zipernowsky **transzformátor**, Kandó Kálmán **villanymozdony**, Puskás Tivadar **telefonhírmondó**.`,
    terms: `ipari forradalom | A kézi munkát gépi nagyiparral felváltó gazdasági-technikai átalakulás.
gyáripar | Gépekkel, nagy tömegben termelő üzemi termelés.
manufaktúra | Részfolyamatokra bontott, kézi munkán alapuló nagyobb üzem.
bekerítés | Angliában a közös legelők magánbirtokká alakítása, amely munkaerőt szabadított fel.
monopólium | Egy piacot uraló nagyvállalat vagy vállalatcsoport.
futószalag | A tömegtermelés eszköze, Henry Ford vezette be 1913-ban.
transzformátor | Feszültségátalakító berendezés; a Bláthy–Déri–Zipernowsky hármas találmánya.`,
    dates: `1769 | James Watt gőzgép-szabadalma
1825 | Az első gőzvasút (Stockton–Darlington)
1913 | Henry Ford bevezeti a futószalagot`,
    quiz: `Melyik országban kezdődött az ipari forradalom? | Angliában | Franciaországban | Németországban | az USA-ban
Ki tökéletesítette a gőzgépet? | James Watt | Thomas Edison | Henry Ford | George Stephenson
Mi jellemzi a második ipari forradalmat? | elektromosság, vegyipar, robbanómotor | a gőzgép feltalálása | a céhek megerősödése | a jobbágyság visszaállítása
Mit vezetett be Henry Ford 1913-ban? | a futószalagot | a gőzmozdonyt | a villanyizzót | a telefont`,
    tf: `A bekerítések munkaerőt szabadítottak fel az ipar számára. | I
A transzformátort Edison találta fel egyedül. | H | A Bláthy–Déri–Zipernowsky hármas munkája.
Az első gőzvasút 1825-ben indult Angliában. | I`
  },
  { t: 'Népesedés és társadalmi változások', sub: 'Urbanizáció, munkáskérdés', ic: '👥',
    text: `## Demográfiai forradalom
A 18–19. században Európa népessége gyorsan nőtt: a jobb táplálkozás, a higiénia és az orvostudomány (pl. **himlőoltás**) miatt a **halandóság csökkent**, a **születések száma** egy ideig magas maradt. Később a születések száma is csökkent – ez a **demográfiai átmenet**.

## Urbanizáció
Az emberek tömegesen költöztek a **városokba**, ahol munkát találtak a gyárakban. Gyorsan nőttek az ipari városok (pl. Manchester), de a **munkásnegyedek** zsúfoltak, egészségtelenek voltak.

## Új társadalmi csoportok
- **Ipari polgárság (burzsoázia):** gyár- és bankbirtokosok – gazdasági és politikai befolyásuk nőtt.
- **Ipari munkásság (proletariátus):** hosszú munkaidő (14–16 óra), alacsony bér, **gyermek- és női munka**, munkanélküliség veszélye.
- **Középrétegek:** értelmiség, hivatalnokok, kistulajdonosok.

## A munkáskérdés megoldási kísérletei
- **Géprombolók (ludditák)** – a gépeket okolták.
- **Szakszervezetek:** bérekért, rövidebb munkaidőért.
- **Chartista mozgalom** (Anglia, 1830–40-es évek): általános választójogért.
- **Munkásvédelmi törvények:** a gyermekmunka korlátozása, munkaidő-szabályozás, betegség- és balesetbiztosítás (Bismarck, 1880-as évek).
- Tömeges **kivándorlás** az amerikai kontinensre.`,
    terms: `demográfiai átmenet | A népesség növekedésének változása: előbb a halandóság, majd a születésszám csökken.
urbanizáció | Városiasodás: a városi népesség arányának növekedése.
burzsoázia | Ipari és pénzügyi polgárság.
proletariátus | Bérmunkából élő ipari munkásság.
szakszervezet | A munkások érdekvédelmi szervezete.
chartista mozgalom | 19. századi angol munkásmozgalom az általános választójogért.
luddita | Géprombolók: a munkanélküliségért a gépeket okoló munkások.`,
    quiz: `Mi a demográfiai átmenet első szakaszának jellemzője? | csökken a halandóság, a születésszám magas marad | csökken a születésszám, a halandóság nő | mindkettő nő | semmi nem változik
Mi az urbanizáció? | városiasodás | iparosítás | kivándorlás | gyarmatosítás
Mit követeltek a chartisták? | általános választójogot | a gépek betiltását | a jobbágyság visszaállítását | a monarchia eltörlését
Kik voltak a ludditák? | géprombolók | szakszervezeti vezetők | gyárosok | parasztok`,
    tf: `A 19. században a gyári munkaidő gyakran 14–16 óra volt. | I
Bismarck vezette be Németországban a munkásbiztosítás rendszerét. | I
Az urbanizáció során a városi népesség aránya csökkent. | H`
  },
  { t: 'A modern eszmék', sub: 'Liberalizmus, konzervativizmus, nacionalizmus, szocializmus', ic: '💭',
    text: `A 19. századi politikai gondolkodás nagy irányzatai ma is hatnak.

- **Liberalizmus:** az egyén **szabadsága** és **jogai** (szólás-, vallás-, gyülekezési szabadság), **jogegyenlőség**, alkotmányosság, **szabad verseny**, a magántulajdon védelme; az állam szerepe korlátozott. Magyarországon a reformkor eszméje.
- **Konzervativizmus:** a **hagyományok**, a vallás, a fokozatos, szerves fejlődés tisztelete; a forradalmi változások elutasítása (**Edmund Burke**).
- **Nacionalizmus:** a **nemzet** mint legfőbb közösség; a nemzeti egység és függetlenség igénye (pl. **német** és **olasz egység**, 1871 és 1861). Lehet szabadságeszme, de túlzó formában más népek elnyomásához is vezethet.
- **Szocializmus:** a társadalmi **egyenlőség** és a munkások helyzetének javítása. **Marx** és **Engels**: **Kommunista kiáltvány** (1848) – osztályharc, a magántulajdon megszüntetése, forradalom. A **szociáldemokraták** reformokkal, parlamenti úton akartak változást.
- **Keresztényszocializmus:** az egyház válasza a munkáskérdésre – **XIII. Leó** pápa **Rerum novarum** kezdetű enciklikája (1891): a magántulajdon tisztelete mellett igazságos bér, szolidaritás.`,
    terms: `liberalizmus | Az egyéni szabadságot, jogegyenlőséget, alkotmányosságot és szabad versenyt hirdető eszme.
konzervativizmus | A hagyományokat, a fokozatos fejlődést tisztelő, a forradalmat elutasító eszme.
nacionalizmus | A nemzetet legfőbb közösségnek tekintő, nemzeti egységet, függetlenséget hirdető eszme.
szocializmus | A társadalmi egyenlőséget és a munkások helyzetének javítását célzó eszme.
Kommunista kiáltvány | Marx és Engels 1848-as műve az osztályharcról és a forradalomról.
szociáldemokrácia | Parlamenti úton, reformokkal a munkások érdekeit képviselő irányzat.
keresztényszocializmus | Keresztény alapú társadalmi tanítás a munkáskérdés megoldására (Rerum novarum, 1891).`,
    dates: `1848 | Marx–Engels: __Kommunista kiáltvány__
1861 | Az egységes Olaszország létrejötte
1871 | A Német Császárság létrejötte
1891 | XIII. Leó pápa: Rerum novarum enciklika`,
    quiz: `Melyik eszme hirdeti elsősorban az egyén szabadságát és a szabad versenyt? | liberalizmus | konzervativizmus | szocializmus | nacionalizmus
Kik írták a Kommunista kiáltványt? | Marx és Engels | Lenin és Sztálin | Burke és Locke | Kossuth és Széchenyi
Melyik pápai enciklika foglalkozott a munkáskérdéssel 1891-ben? | Rerum novarum | Humanae vitae | Pacem in terris | Unam sanctam
Mikor jött létre a Német Császárság? | 1871 | 1848 | 1861 | 1914`,
    tf: `A konzervativizmus a fokozatos, szerves fejlődést tartja helyesnek. | I
A szociáldemokraták kizárólag fegyveres forradalommal akartak változást. | H | Reformokkal, parlamenti úton.
A Kommunista kiáltvány 1848-ban jelent meg. | I`
  } ] },

{ id: 'vilag-1945-utan', lvl: 'E', ic: '🌐', t: 'A világ 1945 után', sub: 'Hidegháború, dekolonizáció, európai integráció', c1: '#1864ab', c2: '#4dabf7',
  intro: 'A kétpólusú világ, a gyarmatbirodalmak felbomlása és az egyesülő Európa.',
  lessons: [
  { t: 'A hidegháború', sub: 'Kétpólusú világ, válságok', ic: '🧊',
    text: `A második világháború után két **szuperhatalom** maradt: az **USA** és a **Szovjetunió**. Ideológiájuk és gazdasági rendszerük szemben állt egymással – közvetlen háború helyett „**hidegháború**” alakult ki.

## Kialakulás
- **1946**: **Churchill** fultoni beszéde: „**vasfüggöny** ereszkedett le” Európára.
- **1947**: **Truman-elv** (a kommunizmus **feltartóztatása**), **Marshall-terv** (amerikai gazdasági segély Nyugat-Európának).
- **1948–49**: **berlini blokád** – légihíd.
- **1949**: **NATO**; létrejön az **NSZK** és az **NDK**; a Szovjetunió atombombát robbant; KGST.
- **1955**: **Varsói Szerződés**.

## Válságok és háborúk
- **Koreai háború** (1950–1953).
- **1961**: a **berlini fal** felépítése.
- **1962**: **kubai rakétaválság** – a világ legközelebb az atomháborúhoz.
- **Vietnami háború** (az USA részvételével a 60–70-es években).
- **Fegyverkezési** és **űrverseny** (1957: Szputnyik; 1961: Gagarin; 1969: holdraszállás).

## Enyhülés és vége
**Enyhülés** (70-es évek), majd **Gorbacsov** reformjai (peresztrojka, glasznoszty); **1989**: a berlini fal leomlása, a kelet-közép-európai rendszerváltások; **1991**: a **Szovjetunió felbomlása** – vége a hidegháborúnak.`,
    terms: `hidegháború | A két szuperhatalom közvetlen háború nélküli, ideológiai, politikai, katonai szembenállása (1947–1991).
vasfüggöny | Churchill kifejezése a Nyugat- és Kelet-Európát elválasztó határra.
feltartóztatás | A Truman-elv politikája: a kommunizmus terjedésének megállítása.
Marshall-terv | Amerikai gazdasági segélyprogram Nyugat-Európa újjáépítésére.
NATO | Észak-atlanti Szerződés Szervezete (1949), nyugati katonai szövetség.
kubai rakétaválság | 1962-es amerikai–szovjet válság a Kubába telepített szovjet rakéták miatt.
peresztrojka | Gorbacsov átalakítási politikája a Szovjetunióban.`,
    dates: `1946 | Churchill fultoni beszéde
1947 | A Truman-elv és a Marshall-terv
1949 | A NATO megalakulása; az NSZK és az NDK létrejötte
1955 | A Varsói Szerződés
1961 | A berlini fal felépítése
1962 | A kubai rakétaválság
1989 | A berlini fal leomlása
1991 | A Szovjetunió felbomlása`,
    quiz: `Ki mondta, hogy „vasfüggöny ereszkedett le” Európára? | Churchill | Truman | Sztálin | Kennedy
Mikor alakult meg a NATO? | 1949 | 1955 | 1945 | 1961
Mikor volt a kubai rakétaválság? | 1962 | 1956 | 1949 | 1989
Mikor bomlott fel a Szovjetunió? | 1991 | 1989 | 1985 | 1956`,
    tf: `A hidegháborúban a két szuperhatalom közvetlen, nagy háborút vívott egymással. | H | Közvetlen háború helyett helyi konfliktusok, fegyverkezés.
A Marshall-terv amerikai gazdasági segély volt Nyugat-Európának. | I
A berlini falat 1961-ben építették fel. | I`
  },
  { t: 'A gyarmatbirodalmak felbomlása', sub: 'Dekolonizáció, harmadik világ, Közel-Kelet', ic: '🌍',
    text: `A második világháború után a gyarmattartó európai hatalmak meggyengültek, a gyarmati népekben megerősödött a **függetlenségi** törekvés – megkezdődött a **dekolonizáció**.

## Ázsia
- **India** **1947**-ben vált függetlenné (Nagy-Britanniától) – **Gandhi** **erőszakmentes** ellenállása (polgári engedetlenség) nagy szerepet játszott. A függetlenséggel egy időben kettévált: India és **Pakisztán**.
- **Kína:** **1949**-ben a polgárháborúban győztes kommunisták (**Mao Ce-tung**) kikiáltották a Kínai Népköztársaságot.
- **Indokína:** francia vereség (1954), majd a vietnami háború.

## Afrika
- **1960**: „**Afrika éve**” – 17 afrikai ország vált függetlenné.
- Algéria hosszú háború után 1962-ben lett független Franciaországtól.
- Dél-Afrikában az **apartheid** (faji elkülönítés) rendszere 1994-ig, **Nelson Mandela** elnökké választásáig tartott.

## A Közel-Kelet
**1948**-ban létrejött **Izrael** állama; az arab államok megtámadták – kezdetét vette az **arab–izraeli konfliktus**, amely több háborút hozott (1956, 1967, 1973), és máig megoldatlan.

## A „harmadik világ”
Az újonnan függetlenné vált országok nagy része **szegénységgel**, eladósodással, polgárháborúkkal küzdött; sokan az **el nem kötelezettek mozgalmához** csatlakoztak a két tömb között.`,
    terms: `dekolonizáció | A gyarmatbirodalmak felbomlása, a gyarmatok függetlenné válása.
erőszakmentes ellenállás | Gandhi módszere: tiltakozás erőszak nélkül, polgári engedetlenséggel.
apartheid | Faji elkülönítés rendszere Dél-Afrikában (1948–1994).
Afrika éve | 1960, amikor 17 afrikai ország lett független.
harmadik világ | A hidegháború idején a két tömbön kívüli, többnyire fejlődő országok.
el nem kötelezettek mozgalma | A két szuperhatalmi tömbhöz nem csatlakozó államok együttműködése.`,
    dates: `1947 | India függetlensége
1948 | Izrael állam létrejötte
1949 | A Kínai Népköztársaság kikiáltása
1960 | Afrika éve
1994 | Nelson Mandela elnökké választása, az apartheid vége`,
    quiz: `Ki volt az erőszakmentes ellenállás vezetője Indiában? | Gandhi | Nehru | Mandela | Mao Ce-tung
Mikor lett független India? | 1947 | 1960 | 1949 | 1962
Mi volt az apartheid? | faji elkülönítés Dél-Afrikában | egy indiai párt | egy afrikai ország | egy kereskedelmi szövetség
Miért nevezik 1960-at Afrika évének? | 17 afrikai ország lett független | Afrika egyesült | véget ért az apartheid | Algéria független lett`,
    tf: `Izrael állam 1948-ban jött létre. | I
India függetlenségével egy időben létrejött Pakisztán is. | I
Kínában 1949-ben a nacionalisták győztek a polgárháborúban. | H | A kommunisták (Mao Ce-tung) győztek.`
  },
  { t: 'Az európai integráció', sub: 'Az ESZAK-tól az Európai Unióig', ic: '🇪🇺',
    text: `A második világháború után Nyugat-Európa vezetői úgy gondolták: a tartós béke záloga a **gazdasági együttműködés**, különösen Franciaország és Németország között.

## Lépések
- **1950**: **Schuman-nyilatkozat** (május 9., ma Európa-nap): a szén- és acéltermelés közös irányítása.
- **1951**: **Európai Szén- és Acélközösség (ESZAK)** – hat alapító: Franciaország, NSZK, Olaszország, Belgium, Hollandia, Luxemburg.
- **1957**: **római szerződések** – **Európai Gazdasági Közösség (EGK)**, „Közös Piac”, és az Euratom.
- Bővülések: 1973 (Nagy-Britannia, Írország, Dánia), 1981 (Görögország), 1986 (Spanyolország, Portugália), 1995 (Ausztria, Finnország, Svédország).
- **1992**: **maastrichti szerződés** – létrejön az **Európai Unió**; a cél a gazdasági és pénzügyi unió, közös kül- és biztonságpolitika.
- **1999/2002**: a közös pénz, az **euró** (2002-től készpénzként).
- **Schengeni egyezmény:** a belső határellenőrzés megszüntetése.

## Magyarország útja
- **1999**: Magyarország a **NATO** tagja lett (Csehországgal és Lengyelországgal együtt).
- **2004. május 1.**: Magyarország további kilenc országgal az **Európai Unió** tagja lett.
- **2007** végén csatlakozott a **schengeni övezethez**.`,
    terms: `európai integráció | Az európai országok gazdasági és politikai egységesülésének folyamata.
Schuman-nyilatkozat | 1950. május 9-i javaslat a szén- és acéltermelés közös irányítására.
ESZAK | Európai Szén- és Acélközösség (1951), az integráció első intézménye.
római szerződések | 1957-es szerződések az Európai Gazdasági Közösség létrehozásáról.
maastrichti szerződés | 1992-es szerződés, amely létrehozta az Európai Uniót.
schengeni övezet | Belső határellenőrzés nélküli európai térség.
euró | Az Európai Unió közös pénzneme (készpénzként 2002-től).`,
    dates: `1950 | A Schuman-nyilatkozat (május 9.)
1951 | Az ESZAK megalakulása
1957 | A római szerződések – EGK
1992 | A maastrichti szerződés – Európai Unió
1999 | Magyarország NATO-tag lesz
2004 | Magyarország EU-csatlakozása (május 1.)
2007 | Magyarország csatlakozik a schengeni övezethez`,
    quiz: `Melyik szerződés hozta létre az Európai Uniót? | a maastrichti | a római | a párizsi | a lisszaboni
Mikor lett Magyarország az EU tagja? | 2004. május 1. | 1999. március 12. | 2007. december | 1992
Hány alapító tagja volt az ESZAK-nak? | hat | tizenkettő | három | huszonnyolc
Mikor lett Magyarország a NATO tagja? | 1999 | 2004 | 1991 | 1956`,
    tf: `Az európai integráció egyik fő célja a francia–német megbékélés és a tartós béke volt. | I
Az euró 1957-től közös készpénz. | H | Készpénzként 2002-től.
Május 9. az Európa-nap a Schuman-nyilatkozat emlékére. | I`
  } ] },

{ id: 'magyar-20-melyen', lvl: 'E', ic: '🔭', t: 'Magyarország a 20. században – mélyebben', sub: 'Társadalom, kisebbségek, rendszerváltás után', c1: '#d9480f', c2: '#ffa94d',
  intro: 'Társadalomtörténet, a határon túli magyarság sorsa és a rendszerváltás utáni évtizedek – emelt szintű összefüggések.',
  lessons: [
  { t: 'Társadalom a dualizmustól a Horthy-korszakig', sub: 'Rétegek, életmód, mentalitás', ic: '🎩',
    text: `A dualizmus kori gyors modernizáció ellenére a magyar társadalom **kettős szerkezetű** maradt: a modern polgári rétegek mellett erősen éltek a rendi hagyományok.

## Rétegek
- **Arisztokrácia:** nagybirtokosok (hitbizományok), politikai befolyással.
- **Dzsentri:** elszegényedett középnemesség, amely a közigazgatásban, a hivatalokban keresett megélhetést; ragaszkodott az úri életmódhoz.
- **Polgárság:** jelentős részben **német** és **zsidó** eredetű, gyorsan asszimilálódó, a gazdasági modernizáció motorja (ipar, bank, kereskedelem, szabadfoglalkozású értelmiség).
- **Parasztság:** a legnagyobb réteg; óriási különbségek a gazdag parasztok és a **törpebirtokosok**, valamint a föld nélküli **agrárproletárok** (cselédek, napszámosok) között. A súlyos földhiány miatt a „**hárommillió koldus országa**” kifejezés is elterjedt a két világháború között.
- **Munkásság:** a városokban, főleg Budapesten nőtt gyorsan.

## A Horthy-korszak társadalma
- **Úri középosztály:** tisztviselők, katonatisztek; erős **címkórság** (méltóságos, nagyságos…).
- Elmaradt a nagyobb **földreform** (a Nagyatádi-féle reform szerény volt).
- A **népi írók** (pl. Illyés Gyula: Puszták népe, 1936) bemutatták a falusi szegénység valóságát.
- A **numerus clausus** és a zsidótörvények egyre jobban kirekesztették a zsidó polgárságot.`,
    terms: `dzsentri | Elszegényedett, úri életmódjához ragaszkodó középnemesség, gyakran hivatalnok.
asszimiláció | Beolvadás: egy kisebbség átveszi a többség nyelvét, kultúráját.
agrárproletár | Föld nélküli mezőgazdasági bérmunkás (cseléd, napszámos).
hitbizomány | Fel nem osztható, egy örökösre szálló nagybirtok.
népi írók | A két világháború közötti írócsoport, amely a parasztság helyzetét mutatta be (pl. Illyés Gyula).
címkórság | A rangok, címek túlzott jelentősége a Horthy-kori társadalomban.`,
    dates: `1936 | Illyés Gyula: __Puszták népe__`,
    quiz: `Kik voltak az agrárproletárok? | föld nélküli mezőgazdasági bérmunkások | gazdag parasztok | gyárosok | nagybirtokosok
Mi a hitbizomány? | fel nem osztható, egy örökösre szálló nagybirtok | egy bank | egy parasztlázadás | egy választójogi törvény
Melyik mű mutatta be a pusztai cselédek életét? | Illyés Gyula: Puszták népe | Mikszáth: A jó palócok | Jókai: Az arany ember | Kertész: Sorstalanság
Mi jellemezte a dzsentrit? | elszegényedett, de úri életmódhoz ragaszkodó középnemesség | gazdag ipari polgárság | szegény parasztság | katolikus papság`,
    tf: `A dualizmus kori polgárság jelentős része német és zsidó eredetű volt. | I
A Horthy-korszakban nagy, radikális földreformot hajtottak végre. | H | A földreform szerény maradt.
A népi írók a falusi szegénység valóságát mutatták be. | I`
  },
  { t: 'A határon túli magyarság', sub: 'Kisebbségi sors 1920 után', ic: '🧩',
    text: `**Trianon** után mintegy **3,3 millió magyar** került kisebbségbe a szomszédos államokban (Csehszlovákia, Románia, Jugoszlávia, Ausztria).

## A két világháború között
Az utódállamok **nemzetállamként** határozták meg magukat; a magyar kisebbségek **iskolái**, egyházai, földjei (földreformok) gyakran hátrányos helyzetbe kerültek. A **Népszövetség** kisebbségvédelmi rendszere kevés tényleges védelmet nyújtott.

## A második világháború után
- **Csehszlovákia:** a **Beneš-dekrétumok** (1945) a magyarokat és a németeket **kollektíven bűnösnek** nyilvánították, megfosztották állampolgárságuktól; **lakosságcsere** (1947–48) és kitelepítések, „reszlovakizáció”.
- **Jugoszlávia (Vajdaság):** 1944–45-ben a partizánok megtorlásában sok magyar civil vesztette életét.
- **Románia:** rövid ideig magyar autonómia (Magyar Autonóm Tartomány, 1952–1968), majd a **Ceaușescu**-diktatúra erőltetett homogenizáló politikája.
- **Magyarország** is kitelepítette német lakosságának jelentős részét (1946-tól), a kollektív bűnösség elve alapján.

## A rendszerváltás után
A határon túli magyarság ügye a magyar politika fontos kérdése lett: kisebbségi pártok, oktatási és kulturális intézmények; **1993**-ban Magyarországon elfogadták a **nemzeti és etnikai kisebbségek jogairól** szóló törvényt. Az EU-tagság (Szlovákia, Románia, Szlovénia, Horvátország) és a schengeni övezet könnyítette a kapcsolattartást.`,
    terms: `kisebbség | Egy állam területén élő, a többségtől nyelvében, kultúrájában eltérő népcsoport.
Beneš-dekrétumok | 1945-ös csehszlovák elnöki rendeletek, amelyek a magyarokat és németeket kollektíven bűnösnek nyilvánították.
kollektív bűnösség | Egy egész népcsoport felelőssé tétele egyes tagjai tetteiért.
lakosságcsere | Népcsoportok kölcsönös, államközi megállapodáson alapuló áttelepítése.
Magyar Autonóm Tartomány | Romániában 1952–1968 között létező, magyar többségű közigazgatási egység.
kitelepítés | Lakosság erőszakos eltávolítása lakóhelyéről.`,
    dates: `1920 | A trianoni béke – kb. 3,3 millió magyar kisebbségbe kerül
1945 | A Beneš-dekrétumok
1946 | A magyarországi németek kitelepítésének kezdete
1947–1948 | Csehszlovák–magyar lakosságcsere
1993 | A nemzeti és etnikai kisebbségek jogairól szóló törvény`,
    quiz: `Mit mondtak ki a Beneš-dekrétumok? | a magyarok és németek kollektív bűnösségét | a magyarok autonómiáját | a határok módosítását | a lakosságcsere tilalmát
Mi a kollektív bűnösség elve? | egy egész népcsoport felelőssé tétele | egyéni felelősség | bírósági ítélet | nemzetközi szerződés
Melyik országban létezett 1952–1968 között Magyar Autonóm Tartomány? | Romániában | Csehszlovákiában | Jugoszláviában | Ausztriában
Mikor fogadták el Magyarországon a kisebbségi törvényt? | 1993 | 1945 | 1968 | 2004`,
    tf: `A Népszövetség kisebbségvédelmi rendszere hatékony védelmet nyújtott. | H | Kevés tényleges védelmet nyújtott.
1946-tól Magyarországról is kitelepítették a német lakosság jelentős részét. | I
A lakosságcsere Csehszlovákia és Magyarország között zajlott. | I`
  },
  { t: 'Magyarország a rendszerváltás után', sub: 'Demokrácia, piacgazdaság, integráció', ic: '🏛️',
    text: `## Az új alkotmányos rend
- **1989**: az alkotmány átfogó módosítása (október 23.): **parlamentáris köztársaság**, hatalommegosztás, **Alkotmánybíróság**, többpártrendszer.
- **1990**: az első szabad választások; **Antall József** (MDF) koalíciós kormánya. A köztársasági elnök **Göncz Árpád** lett.
- A választások ezután **négyévente** zajlanak; azóta többször is kormányváltásra került sor.

## Gazdasági átalakulás
- Átmenet a tervgazdaságból a **piacgazdaságba**: **privatizáció** (az állami vállalatok magánkézbe adása), külföldi tőke beáramlása.
- **Átmeneti visszaesés:** a keleti piacok összeomlása, sok gyár bezárt, **munkanélküliség** (a 90-es évek elején), magas infláció.
- **1995**: stabilizációs csomag a pénzügyi egyensúly helyreállítására.
- A 90-es évek végétől gazdasági növekedés, új iparágak (pl. autóipar).

## Nemzetközi integráció
- **1991**: a szovjet csapatok kivonulása; a KGST és a Varsói Szerződés megszűnése.
- **1999**: **NATO**-tagság.
- **2004. május 1.**: **Európai Uniós** tagság.
- **2011**: az Országgyűlés elfogadta az új **Alaptörvényt** (2012. január 1-jén lépett hatályba); az állam neve **Magyarország**.

> A rendszerváltás utáni évtizedek értékelése ma is vita tárgya – az érettségin a **tények** pontos ismerete és a különböző nézőpontok bemutatása a fontos.`,
    terms: `parlamentáris köztársaság | Államforma, amelyben a kormány a parlamentnek felelős, az államfő választott elnök.
Alkotmánybíróság | Az alaptörvénnyel ellentétes jogszabályokat megsemmisítő bíróság; 1989-ben hozták létre, 1990-től működik.
privatizáció | Az állami tulajdon magánkézbe adása.
piacgazdaság | A kereslet és kínálat által szabályozott, magántulajdonon alapuló gazdaság.
munkanélküliség | Az a helyzet, amikor a munkát keresők nem találnak állást.
Alaptörvény | Magyarország 2011-ben elfogadott, 2012-ben hatályba lépett alkotmánya.`,
    dates: `1989 | Az alkotmány átfogó módosítása (október 23.)
1990 | Az első szabad választások; Antall-kormány
1991 | A szovjet csapatok kivonulása
1999 | NATO-tagság
2004 | EU-tagság (május 1.)
2011 | Az Alaptörvény elfogadása`,
    quiz: `Ki lett 1990-ben a köztársasági elnök? | Göncz Árpád | Antall József | Németh Miklós | Horn Gyula
Mi a privatizáció? | az állami tulajdon magánkézbe adása | a gyárak államosítása | az adók emelése | a határok lezárása
Mikor fogadták el az Alaptörvényt? | 2011 | 1989 | 2004 | 1990
Mi jellemezte a 90-es évek elejének gazdaságát? | átmeneti visszaesés, munkanélküliség, magas infláció | gyors, válságmentes növekedés | teljes foglalkoztatottság | tervgazdaság`,
    tf: `Az Alkotmánybíróság a rendszerváltás idején jött létre. | I
A rendszerváltás után a választások hétévente zajlanak. | H | Négyévente.
Magyarország 2004. május 1-jén lett az EU tagja. | I`
  } ] }
);
