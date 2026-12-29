/* Magyar-Pálya – EMELT szint */
COURSE.tracks.push(
{ id: 'muelemzes', lvl: 'E', ic: '🔎', t: 'Műelemzés mesterfokon', sub: 'Esszé, verselemzés, összehasonlítás', c1: '#862e9c', c2: '#da77f2',
  intro: 'Az emelt szintű írásbeli második része két mű összevetéséről szól. Itt megtanulod a módszert, amellyel bármelyik művet magabiztosan értelmezed.',
  lessons: [
  { t: 'A műértelmező esszé', sub: 'Tézis, szempontok, szövegközeliség', ic: '🧭',
    text: `A **műértelmező esszé** nem tartalommondás, hanem **értelmezés**: kérdésre adott, bizonyított válasz.

## A jó esszé ismérvei
- **Feladatközpontú:** pontosan arra a kérdésre válaszol, amit a feladat kér (pl. „mutasd be a szerelem és az elmúlás viszonyát”).
- **Tézissel indul:** a bevezetés végén megfogalmazod, mi a fő állításod a műről.
- **Szempontok szerint halad:** a tárgyalás minden bekezdése egy szempontot (beszédhelyzet, képek, szerkezet, idő- és térszerkezet, hangnem) bont ki.
- **Szövegközeli:** állításaidat **rövid idézetekkel** vagy pontos utalásokkal bizonyítod; az idézetet mindig értelmezd is!
- **Kontextusba helyez:** a szerző pályája, a korszak, a műfaj segíthet – de csak annyira, amennyire az értelmezést szolgálja.

## Szerkezet
1. **Bevezetés:** a mű elhelyezése (szerző, kor, műfaj) + tézis.
2. **Tárgyalás:** 3–5 bekezdés, mindegyik egy szempont, idézetekkel.
3. **Befejezés:** összegzés – mit jelent a mű egésze; esetleg kitekintés.

> Kerüld: „A vers nagyon szép.” Helyette: „A vers a … kép segítségével azt fejezi ki, hogy…”`,
    terms: `műértelmező esszé | A mű adott szempontú, bizonyított értelmezését nyújtó érvelő szöveg.
szövegközeliség | Az értelmezés a mű szövegére támaszkodik: idézetekkel, pontos utalásokkal.
kontextus | A mű tágabb összefüggései: életmű, korszak, műfaji hagyomány.
értelmezési szempont | Az a nézőpont, amelyből a művet vizsgáljuk (pl. beszédhelyzet, motívumok).
motívum | Egy műben vagy életműben visszatérő kép, helyzet, gondolat.
hangnem | A mű érzelmi alapállása: pl. elégikus, ironikus, emelkedett, szatirikus.`,
    quiz: `Mi a műértelmező esszé legfontosabb jellemzője? | kérdésre adott, bizonyított értelmezés | a tartalom részletes elmondása | a szerző életrajza | minél több idézet magyarázat nélkül
Hol érdemes megfogalmazni a tézist? | a bevezetés végén | csak a befejezésben | sehol | a cím helyén
Hogyan használd az idézetet? | röviden, és mindig értelmezd | hosszan, magyarázat nélkül | egyáltalán ne idézz | csak a mű első sorát idézd
Mi a motívum? | visszatérő kép, helyzet vagy gondolat | a mű címe | a szerző születési helye | egy versforma`,
    tf: `Az emelt szintű esszében a tartalommondás önmagában elég. | H
A szövegközeliség azt jelenti, hogy állításainkat a mű szövegével bizonyítjuk. | I
Az életrajzi háttér csak annyira kell, amennyire az értelmezést szolgálja. | I`
  },
  { t: 'Verselemzés lépésről lépésre', sub: 'Beszédhelyzet, képek, forma', ic: '🪶',
    text: `## 1. Első benyomás és cím
Olvasd el többször! Mit ígér a cím? Milyen a hangulat?

## 2. Beszédhelyzet
Ki beszél (**lírai én**), kihez (megszólított), milyen helyzetben, mikor? Változik-e a vers során? (Pl. monológ, megszólító vers, szerepvers, párbeszédes vers.)

## 3. Szerkezet
Hogyan halad a vers? Milyen egységekre bontható? Van-e **fordulópont**? Tipikus szerkezetek: **keretes**, **ellentétekre épülő**, **fokozó**, **asszociatív**, **időrendi**.

## 4. Képek és alakzatok
Milyen **költői képek** (metafora, szimbólum, megszemélyesítés) és **alakzatok** (ismétlés, ellentét, fokozás) vannak, és mi a **funkciójuk**? Nem a felsorolás, hanem a szerep a lényeg!

## 5. Forma
**Verselés** (ütemhangsúlyos, időmértékes, szimultán, szabadvers), rímek, strófaszerkezet – és ezek összhangja a tartalommal (pl. Radnótinál a szigorú hexameter a káosz ellenpontja).

## 6. Értelmezés és kontextus
Mi a vers „üzenete”? Hogyan kapcsolódik az életműhöz, a korhoz, más művekhez?

> A **szimultán verselés** az ütemhangsúlyos és az időmértékes ritmus egyidejű érvényesülése ugyanabban a versben (pl. Ady, Babits, Kosztolányi verseiben gyakori).`,
    terms: `beszédhelyzet | Ki, kihez, milyen helyzetben, milyen céllal szól a versben.
megszólított | Akihez a lírai én a versben fordul.
fordulópont | A vers szerkezetében az a pont, ahol a hangulat, a gondolatmenet megváltozik.
szimultán verselés | Az ütemhangsúlyos és az időmértékes ritmus egyszerre érvényesül.
szabadvers | Kötött ritmus és rím nélküli vers, amelyet a gondolati, mondatritmus tagol.
asszociatív szerkezet | A gondolatok, képek szabad társítással kapcsolódnak egymáshoz.`,
    quiz: `Mit vizsgálunk a beszédhelyzet elemzésekor? | ki, kihez, milyen helyzetben szól | a rímképletet | a szótagszámot | a kiadás évét
Mi a szimultán verselés? | az ütemhangsúlyos és időmértékes ritmus egyidejű jelenléte | a rímtelen vers | a kétszólamú ballada | a párbeszédes vers
Mi a legfontosabb a költői képek elemzésében? | a képek funkciójának megmutatása | a képek puszta felsorolása | a képek megszámolása | a képek kihagyása
Mi a szabadvers? | kötött ritmus és rím nélküli vers | csak rímelő vers | időmértékes óda | hexameteres eposz`,
    tf: `A fordulópont a vers szerkezetében a gondolatmenet vagy hangulat megváltozása. | I
A versforma elemzése független a tartalomtól, nem kell összekapcsolni. | H | A forma és a tartalom összhangját érdemes megmutatni.
A szerepversben a költő más személy szerepében szólal meg. | I`
  },
  { t: 'Összehasonlító elemzés', sub: 'Két mű – közös és eltérő vonások', ic: '⚖️',
    text: `Az emelt szinten gyakran **két mű** összevetése a feladat. A jó összehasonlítás nem két külön elemzés egymás után!

## Két felépítési lehetőség
- **Szempontonkénti (ajánlott):** minden bekezdés egy szempont, és abban mindkét művet vizsgálod (pl. „A beszédhelyzet a két versben…”).
- **Művenkénti + összevetés:** előbb az egyik, aztán a másik mű, majd egy hosszabb összevető rész. Könnyebb, de veszélyes: könnyen két különálló elemzés lesz belőle.

## Jó szempontok
- **téma és motívumok** (pl. halál, szerelem, haza),
- **beszédhelyzet, lírai én**,
- **idő- és térszerkezet**,
- **képek, hangnem, műfaj**,
- **forma, verselés**,
- **korszak és életmű** (ha releváns).

## Klasszikus párosítások
- Kölcsey: **Himnusz** – Vörösmarty: **Szózat** (nemzeti sorsversek)
- Petőfi: **Szeptember végén** – Ady: **Héja-nász az avaron** (szerelem és halál)
- Berzsenyi: **A közelítő tél** – Kosztolányi: **Hajnali részegség** (elmúlás, számvetés)
- Arany: **Epilógus** – József Attila: **Születésnapomra** (életösszegzés)

> Minden összevetés végén mondd ki a lényeget: mi **közös** és mi **lényegesen más** a két mű világképében!`,
    terms: `összehasonlító elemzés | Két vagy több mű összevetése szempontok mentén, a közös és eltérő vonások kiemelésével.
szempontonkénti összevetés | Felépítés, amelyben minden bekezdés egy szempont szerint mindkét művet vizsgálja.
világkép | A műből kirajzolódó szemlélet a világról, az emberről, az értékekről.
párhuzam | Két mű vagy elem közötti hasonlóság.
ellenpont | Két mű vagy elem közötti szembenállás, amely kiemeli a különbséget.`,
    quiz: `Melyik felépítés ajánlott az összehasonlító esszéhez? | szempontonkénti | csak az egyik mű elemzése | tartalommondás időrendben | idézetek felsorolása
Melyik pár klasszikus nemzeti sorsvers-párosítás? | Himnusz – Szózat | Toldi – Hamlet | Bóbita – Óda | Édes Anna – Anyegin
Mi a világkép? | a műből kirajzolódó szemlélet a világról és az emberről | a mű borítója | a mű megjelenési éve | a szerző lakóhelye
Mire figyelj az összehasonlító esszé végén? | mondd ki a lényegi hasonlóságot és különbséget | kezdj új művet | ismételd meg a bevezetést | sorolj fel életrajzi adatokat`,
    tf: `Az összehasonlítás két egymás után következő, különálló elemzés. | H | Valódi összevetés kell, szempontok mentén.
Az Epilógus és a Születésnapomra egyaránt életösszegző vers. | I
Az összehasonlításban a különbségek is fontosak, nem csak a hasonlóságok. | I`
  } ] },

{ id: 'nagy-muvek', lvl: 'E', ic: '🎭', t: 'A 19. század nagy művei', sub: 'Bánk bán, Az ember tragédiája, Mikszáth, Jókai', c1: '#495057', c2: '#adb5bd',
  intro: 'Nemzeti drámánk, drámai költeményünk és a 19. század nagy prózaírói.',
  lessons: [
  { t: 'Katona József: Bánk bán', sub: 'A nemzeti dráma', ic: '👑',
    text: `**Katona József** (1791–1830) egyetlen jelentős műve a **Bánk bán**, nemzeti drámánk. Végleges változatát **1819**-ben fejezte be, **1821**-ben jelent meg; bemutatására csak **1833-ban, Kassán** került sor. Erkel Ferenc operát írt belőle (1861).

## Történet (13. század eleje, II. Endre kora)
**Endre király** hadjáratra indul, az országot felesége, a merániai **Gertrudis** királyné kormányozza; a királyné idegen udvaroncai elnyomják a magyarokat. **Bánk bán**, az ország nádora, a király helyettese országjárásáról tér haza.
- Az elégedetlen urak (**Petur bán**) összeesküvést szőnek a királyné ellen; Bánk tétovázik.
- Gertrudis öccse, **Ottó** el akarja csábítani Bánk feleségét, **Melindát**; Gertrudis közreműködésével (hallgatólagosan) Ottó meggyalázza Melindát.
- **Tiborc**, a paraszt, a nép nyomorát panaszolja el Bánknak.
- Bánk számon kéri a királynét, a vita hevében leszúrja Gertrudist.
- Melinda megtébolyodik és meghal; a hazatérő Endre király előtt Bánk megtörten áll.

## Értelmezés
Bánk **kettős konfliktusban** áll: **magánéleti** (férj: Melinda becsülete) és **közéleti** (nádor: az ország rendje és a nép sorsa). Hőse nem tud egyszerre minden kötelességének eleget tenni – ezért tragikus.`,
    terms: `Bánk bán | Katona József drámája, nemzeti drámánk; 1833-ban mutatták be Kassán.
nádor | A király után az ország legmagasabb méltósága, a király helyettese.
Gertrudis | II. Endre merániai származású felesége, a Bánk bán királynéja.
Tiborc | A Bánk bán paraszt szereplője, aki a nép nyomorát panaszolja el.
Melinda | Bánk felesége, akit Ottó meggyaláz.
kettős konfliktus | A hős egyszerre magánéleti és közéleti összeütközésben áll.`,
    dates: `1819 | Katona József befejezi a __Bánk bán__ végleges változatát
1821 | A __Bánk bán__ megjelenése
1833 | A __Bánk bán__ ősbemutatója Kassán
1861 | Erkel Ferenc: Bánk bán (opera)`,
    quiz: `Ki a Bánk bánban a nép nyomorát panaszoló paraszt? | Tiborc | Petur | Ottó | Biberach
Kit szúr le Bánk? | Gertrudis királynét | Ottót | Endre királyt | Peturt
Hol volt a Bánk bán ősbemutatója? | Kassán | Pesten | Bécsben | Kolozsváron
Mi Bánk méltósága? | nádor | király | püspök | várkapitány`,
    tf: `A Bánk bán II. Endre király korában játszódik. | I
Melinda a dráma végén boldogan él tovább. | H | Megtébolyodik és meghal.
Bánk kettős – magánéleti és közéleti – konfliktusban áll. | I`
  },
  { t: 'Madách Imre: Az ember tragédiája', sub: 'Drámai költemény az emberiség útjáról', ic: '🍎',
    text: `**Madách Imre** (1823–1864) **1859–1860**-ban írta **Az ember tragédiáját**; **Arany János** javításaival és támogatásával jelent meg (1861). Ősbemutatója **1883**-ban volt a Nemzeti Színházban.

## Műfaj és szerkezet
**Drámai költemény** (emberiség-költemény) **15 színben**:
- **keretszínek:** 1–3. (a mennyben, a paradicsomban, a paradicsomon kívül) és a 15. szín;
- **történelmi színek** (4–14.): Ádám **álmában** bejárja az emberiség történetét, Lucifer kalauzolásával.

## Szereplők
- **Ádám:** a nagy eszmék keresője – minden színben egy új eszme lelkesíti, majd kiábrándul.
- **Éva:** az élet, a szerelem, az ösztönös jóság; a 15. színben ő hozza a hírt, hogy anya lesz.
- **Lucifer:** a tagadás szelleme, az értelem kétkedő hangja.

## A történelmi színek
Egyiptom (fáraó, egyén) – Athén (demokrácia) – Róma (élvezet) – Konstantinápoly (kereszténység) – Prága (tudomány) – Párizs (szabadság, egyenlőség) – London (szabad verseny) – **falanszter** (tudomány uralta, egyformásított jövő) – űr – eszkimó-szín.

## A zárlat
Ádám öngyilkos akar lenni, de Éva anyasága miatt ez értelmetlen. Az Úr szava a mű kulcsmondata: **„Mondottam, ember: küzdj és bízva bízzál!”** – az emberi küzdés értelme maga a küzdés.`,
    terms: `Az ember tragédiája | Madách Imre drámai költeménye (1859–60) az emberiség történelméről.
drámai költemény | Elsősorban olvasásra szánt, filozófiai tartalmú drámai mű.
Lucifer | Az ember tragédiájában a tagadás szelleme, Ádám kalauza.
falanszter | Az ember tragédiája jövőbeli színe: a tudomány uralta, egyéniséget elfojtó társadalom.
keretszín | A történelmi színeket közrefogó bibliai színek (1–3. és 15. szín).
„küzdj és bízva bízzál” | Az Úr zárómondata Az ember tragédiájában: a küzdés maga az értelem.`,
    dates: `1823 | Madách Imre születése
1861 | __Az ember tragédiája__ megjelenése (Arany János támogatásával)
1883 | __Az ember tragédiája__ ősbemutatója a Nemzeti Színházban`,
    quiz: `Hány színből áll Az ember tragédiája? | 15 | 12 | 5 | 10
Ki kalauzolja Ádámot a történelmi színekben? | Lucifer | Éva | az Úr | Kepler
Ki támogatta a mű megjelenését? | Arany János | Petőfi Sándor | Vörösmarty Mihály | Jókai Mór
Mi az Úr zárómondata? | „Mondottam, ember: küzdj és bízva bízzál!” | „Lenni vagy nem lenni” | „Isten, áldd meg a magyart” | „Az életet már megjártam”`,
    tf: `A történelmi színeket Ádám álmában éli át. | I
A falanszter-szín a középkori Prágában játszódik. | H | A falanszter egy jövőbeli, tudomány uralta társadalom.
Az ember tragédiája drámai költemény. | I`
  },
  { t: 'Jókai és Mikszáth', sub: 'Romantikus és realista próza', ic: '📗',
    text: `## Jókai Mór (1825–1904)
A 19. század legnépszerűbb magyar regényírója, a **romantikus próza** mestere. Hősei gyakran eszményítettek, a cselekmény kalandos, fordulatos.
- **A kőszívű ember fiai** (1869): Baradlay Kazimír végakarata ellenére fiai a szabadságharc oldalára állnak.
- **Az arany ember** (1872): **Tímár Mihály** hajóbiztos véletlenül vagyonhoz jut, és dúsgazdag lesz; feleségül veszi **Tímeát**, de nem boldog. A Duna egy szigetén, a **Senki szigetén** **Noémi** mellett találja meg az igazi boldogságot. A „kettős élet” és a lelkiismeret regénye.

## Mikszáth Kálmán (1847–1910)
Az **anekdotikus** elbeszélés mestere; művein a romantika és a **realizmus** keveredik, gyakran **ironikus** hangon.
- **A jó palócok** (1882): novellás kötet a palóc falvak egyszerű embereiről, balladai tömörséggel.
- **Szent Péter esernyője** (1895): egy esernyő körüli kalandos történet, amely Wibra György és Veronka szerelmével zárul.
- **Különös házasság** (1900): Dőry Mária és Buttler János kényszerházassága a 19. század elején – éles társadalomkritika.
- **A Noszty fiú esete Tóth Marival** (1908): a dzsentri erkölcsi hanyatlásának szatirikus rajza.

> **Dzsentri:** elszegényedett, de úri életmódjához ragaszkodó középnemesség – Mikszáth gyakori célpontja.`,
    terms: `romantikus próza | Eszményített hősök, kalandos, fordulatos cselekmény, erős ellentétek.
Az arany ember | Jókai regénye (1872) Tímár Mihály kettős életéről.
Senki szigete | Az arany emberben a Duna szigete, ahol Tímár Noémi mellett boldog.
anekdota | Rövid, csattanós, gyakran humoros történet egy ismert személyről vagy helyzetről.
dzsentri | Elszegényedett, úri életmódjához ragaszkodó középnemesség.
A jó palócok | Mikszáth novellás kötete (1882) a palóc falvak embereiről.`,
    dates: `1869 | Jókai: __A kőszívű ember fiai__
1872 | Jókai: __Az arany ember__
1882 | Mikszáth: __A jó palócok__
1895 | Mikszáth: __Szent Péter esernyője__
1900 | Mikszáth: __Különös házasság__
1908 | Mikszáth: __A Noszty fiú esete Tóth Marival__`,
    quiz: `Ki Az arany ember főhőse? | Tímár Mihály | Baradlay Kazimír | Wibra György | Buttler János
Hol talál boldogságot Tímár Mihály? | a Senki szigetén | Komáromban | Bécsben | a Balatonnál
Melyik Mikszáth novellás kötete a palócokról? | A jó palócok | Különös házasság | Szent Péter esernyője | Az arany ember
Mi a dzsentri? | elszegényedett, úri életmódhoz ragaszkodó középnemesség | gazdag polgárság | parasztság | papság`,
    tf: `Jókai a romantikus próza mestere. | I
A Különös házasság Jókai regénye. | H | Mikszáth regénye.
Mikszáth hangvétele gyakran ironikus, anekdotikus. | I`
  } ] },

{ id: 'kesoi-20', lvl: 'E', ic: '🌌', t: 'A 20. század második fele', sub: 'Weöres, Pilinszky, Ottlik, Kertész', c1: '#212529', c2: '#5c7cfa',
  intro: 'A háború utáni magyar irodalom kiemelkedő alkotói – az emelt szint gyakori témái.',
  lessons: [
  { t: 'Weöres Sándor', sub: 'Játék, zeneiség, mítosz', ic: '🎐',
    text: `**Weöres Sándor** (1913–1989) a magyar líra egyik legsokoldalúbb alkotója: a gyermekversektől a filozófiai költeményekig, a népköltészettől a keleti filozófiáig mindent birtokolt.

## Zeneiség és játék
- **Rongyszőnyeg**, **Magyar etűdök**: rövid, zenei, ritmikus versek. Közülük sok ismert gyermekvers lett (**Bóbita**, **Galagonya**, **Tündér**).
- Weöres a **hangzás** és a **ritmus** mestere: a szavak jelentésén túl a zenéjük is hordoz jelentést.

## Szerepjáték és mítosz
- **Psyché** (1972): egy kitalált 19. század eleji költőnő, **Lónyay Erzsébet** („Psyché”) életművét írta meg – verseivel, leveleivel, korabeli nyelven. Az irodalomtörténet egyik legnagyobb **szerepjátéka**, egyben a korszak (Csokonai, Kazinczy kora) stílusainak bravúros imitációja.
- Filozófiai versei a személyiségen túli, egyetemes létezést keresik (pl. **A teljesség felé**, prózai aforizmák).

> Weöresnél a **gyermekvers** nem „kisebb” műfaj: a nyelv tiszta, ősi játékossága jelenik meg benne.`,
    terms: `Weöres Sándor | 20. századi magyar költő, a zeneiség, a játék és a szerepjáték mestere.
Psyché | Weöres 1972-es műve egy kitalált 19. századi költőnő életművéről.
szerepjáték | Az alkotó egy kitalált személy hangján, nézőpontjából ír.
Bóbita | Weöres Sándor ismert gyermekverse (Rongyszőnyeg).
imitáció | Egy kor vagy szerző stílusának tudatos utánzása.`,
    dates: `1913 | Weöres Sándor születése
1972 | Weöres: __Psyché__
1989 | Weöres Sándor halála`,
    quiz: `Kinek az életművét írja meg Weöres a Psychében? | egy kitalált 19. századi költőnő, Lónyay Erzsébet | Csokonai Vitéz Mihály | Szendrey Júlia | Balassi Bálint
Melyik Weöres-vers ismert gyermekvers? | Bóbita | Hajnali részegség | Apokrif | Óda
Mi jellemzi leginkább Weöres költészetét? | zeneiség, ritmus, játék | kizárólag politikai témák | csak prózai művek | népies életképek
Mi a szerepjáték? | az alkotó egy kitalált személy hangján ír | színházi rendezés | versfordítás | egy versforma`,
    tf: `Weöres Sándor egyaránt írt gyermekverseket és filozófiai költeményeket. | I
Lónyay Erzsébet valóban élt 19. századi költőnő, Weöres csak kiadta a verseit. | H | Kitalált alak, Weöres teremtette meg.
A Psyché 1972-ben jelent meg. | I`
  },
  { t: 'Pilinszky János', sub: 'Harbach 1944, Apokrif', ic: '✝️',
    text: `**Pilinszky János** (1921–1981) katolikus költő, akinek életművét a második világháború és a **koncentrációs táborok** tapasztalata határozza meg. 1944–45-ben katonaként Németországban látta a lágerek pusztítását.

## Jellemzők
- **Tömörség**: kevés szóval hatalmas súlyú képek.
- A **szenvedés** és a **kegyelem**, a magány és a hit kérdései.
- A lágerek szenvedését nem történelmi eseményként, hanem **„botránykőként”**, az emberiség egyetemes tragédiájaként értelmezi.

## Fontos versek
- **Harbach 1944**: a foglyok menetét látomásos, apokaliptikus képekben mutatja meg; az embertelenség és a szenvedés részvéttel teli tanúsága.
- **Négysoros**: rendkívül tömör, a magányról és a szenvedésről.
- **Apokrif**: Pilinszky leghosszabb, egyik legfontosabb verse – a **tékozló fiú** hazatérésének motívuma, a kiűzetés, az ítéletnap, a megszólalás képtelensége („Hazátlanabb az én szavam a szónál!”).

Kötetei: **Trapéz és korlát** (1946), **Harmadnapon** (1959).`,
    terms: `Pilinszky János | 20. századi katolikus költő, a háborús szenvedés és a kegyelem költője.
koncentrációs tábor | A náci Németország fogolytábora, a tömeges elnyomás és megsemmisítés helye.
Apokrif | Pilinszky hosszú verse a kiűzetésről és a tékozló fiú hazatéréséről.
Harbach 1944 | Pilinszky verse a foglyok menetéről.
apokrif | Eredetileg: a Bibliába fel nem vett, „rejtett” irat.
Harmadnapon | Pilinszky 1959-es kötete.`,
    dates: `1921 | Pilinszky János születése
1946 | Pilinszky: __Trapéz és korlát__
1959 | Pilinszky: __Harmadnapon__
1981 | Pilinszky János halála`,
    quiz: `Mi határozza meg alapvetően Pilinszky költészetét? | a háború és a lágerek tapasztalata | a népköltészet | a reformkori eszmék | a városi dzsentri világ
Melyik bibliai motívum jelenik meg az Apokrifban? | a tékozló fiú hazatérése | Jónás és a cethal | Noé bárkája | Dávid és Góliát
Mi jellemzi Pilinszky stílusát? | rendkívüli tömörség | bőbeszédűség | humor | népies nyelv
Mi az apokrif szó eredeti jelentése? | a Bibliába fel nem vett irat | egy versforma | egy ókori város | egy egyházi ének`,
    tf: `Pilinszky katolikus költő volt. | I
A Harbach 1944 egy vidám tájleíró vers. | H
Az Apokrif Pilinszky egyik legfontosabb, hosszabb verse. | I`
  },
  { t: 'Ottlik és Kertész', sub: 'Iskola a határon, Sorstalanság', ic: '🏫',
    text: `## Ottlik Géza: Iskola a határon (1959)
A regény egy **kőszegi katonai alreáliskolában** játszódik a 20-as években. A tízéves fiúk egy kegyetlen, embertelen világba kerülnek, ahol a felsőbb évesek és a parancsnokok erőszakkal tartják fenn a rendet.
- Elbeszélő: **Bébé** (Both Benedek), aki évtizedekkel később próbálja megérteni, mi történt; mellette **Medve Gábor** feljegyzései is részei a szövegnek – a **nézőpontok** és az **emlékezés** szövevénye.
- Fontos szereplő: **Szeredy Dani**.
- Témája: a **szabadság** megőrzése egy zárt, kényszerítő rendszerben; a közösség és a barátság ereje.

## Kertész Imre: Sorstalanság (1975)
Kertész Imre (1929–2016) **2002-ben irodalmi Nobel-díjat** kapott, elsőként a magyar írók közül.
- A regény elbeszélője a 14–15 éves **Köves Gyuri**, akit 1944-ben Budapestről **Auschwitzba**, majd **Buchenwaldba** és **Zeitzbe** deportálnak.
- Különlegessége a **naiv, értetlen elbeszélői nézőpont**: Gyuri a borzalmakat „természetesnek”, logikusnak próbálja látni, ami az olvasóban még erősebb megrendülést kelt.
- Hazatérve Gyuri azt mondja: a táborban is volt „valami boldogságféle” – és nem fogadja el, hogy sorsa ne lett volna; a **sors** és a **szabadság** kérdése a regény középpontjában áll.`,
    terms: `Iskola a határon | Ottlik Géza 1959-es regénye egy kőszegi katonaiskola növendékeiről.
Medve Gábor | Az Iskola a határon szereplője, akinek feljegyzései a regény részét képezik.
Sorstalanság | Kertész Imre 1975-ös regénye egy kamasz fiú deportálásáról.
Köves Gyuri | A Sorstalanság elbeszélője, a deportált kamasz fiú.
naiv elbeszélő | Olyan elbeszélő, aki nem látja át teljesen az eseményeket; nézőpontja ironikus hatást kelt.
Nobel-díj | Nemzetközi elismerés; Kertész Imre 2002-ben irodalmi Nobel-díjat kapott.`,
    dates: `1959 | Ottlik Géza: __Iskola a határon__
1975 | Kertész Imre: __Sorstalanság__
2002 | Kertész Imre irodalmi Nobel-díja`,
    quiz: `Hol játszódik az Iskola a határon? | egy kőszegi katonai alreáliskolában | Budapesten egy gimnáziumban | Auschwitzban | egy falusi iskolában
Ki a Sorstalanság elbeszélője? | Köves Gyuri | Bébé | Medve Gábor | Szeredy Dani
Mikor kapott Kertész Imre Nobel-díjat? | 2002-ben | 1975-ben | 1989-ben | 2016-ban
Mi a Sorstalanság elbeszélői nézőpontjának jellemzője? | naiv, értetlen nézőpont | mindentudó elbeszélő | levélregény | drámai párbeszéd`,
    tf: `Kertész Imre volt az első magyar irodalmi Nobel-díjas. | I
Az Iskola a határon elbeszélője Köves Gyuri. | H | Az elbeszélő Bébé (Both Benedek).
A Sorstalanság hőse Auschwitzba és Buchenwaldba is eljut. | I`
  } ] },

{ id: 'stilisztika', lvl: 'E', ic: '🎨', t: 'Stilisztika és szövegtan', sub: 'Stílusrétegek, szöveg, kommunikáció', c1: '#d9480f', c2: '#ffa94d',
  intro: 'Az emelt szintű nyelvi feladatok és a szóbeli nyelvtantételek mélyebb témái.',
  lessons: [
  { t: 'Kommunikáció', sub: 'Tényezők és funkciók', ic: '📡',
    text: `A **kommunikáció** információcsere jelek segítségével. Roman **Jakobson** modellje szerint hat tényezője van:

- **adó** (feladó): aki az üzenetet küldi;
- **vevő** (címzett): aki fogadja;
- **üzenet**: a közölt tartalom;
- **kód**: a jelrendszer (pl. a magyar nyelv);
- **csatorna**: amin keresztül az üzenet eljut (hang, írás, képernyő);
- **kontextus** (beszédhelyzet, valóság): amire az üzenet vonatkozik.

## Nyelvi funkciók
Mindegyik tényezőhöz egy **funkció** tartozik:
- **ábrázoló (referenciális)** – a valóságról tájékoztat (kontextus);
- **érzelemkifejező (expresszív)** – az adó érzéseit fejezi ki;
- **felhívó (konatív)** – a vevőt cselekvésre készteti (felszólítás, kérdés);
- **kapcsolattartó (fatikus)** – a kapcsolatot tartja fenn („Halló?”, „Ugye?”);
- **metanyelvi** – a kódról, a nyelvről szól („Mit jelent ez a szó?”);
- **poétikai (esztétikai)** – az üzenet formájára irányul (vers, szójáték).

## Nem nyelvi kommunikáció
**Testbeszéd**: mimika, gesztusok, testtartás, térköz (proxemika), tekintet, hanghordozás.`,
    terms: `kommunikáció | Információcsere jelek (nyelvi és nem nyelvi) segítségével.
kód | A kommunikációban használt jelrendszer (pl. egy nyelv).
csatorna | Az út, amelyen az üzenet a vevőhöz jut (hang, írás).
fatikus funkció | Kapcsolattartó funkció: a kommunikációs kapcsolat fenntartása.
konatív funkció | Felhívó funkció: a vevő befolyásolása, cselekvésre késztetése.
metanyelvi funkció | Az üzenet a nyelvről, a kódról szól.
poétikai funkció | Az üzenet formájára, esztétikai hatására irányuló funkció.
proxemika | A térközszabályozás, a beszélők közötti távolság jelentése.`,
    quiz: `„Halló, hallasz?” – Melyik funkció érvényesül? | kapcsolattartó (fatikus) | metanyelvi | poétikai | ábrázoló
„Mit jelent az, hogy szinesztézia?” – Melyik funkció? | metanyelvi | érzelemkifejező | felhívó | fatikus
Melyik tényező a jelrendszer? | kód | csatorna | adó | kontextus
Kinek a modelljén alapul a kommunikáció hat tényezője? | Roman Jakobson | Kazinczy Ferenc | Arisztotelész | Noam Chomsky`,
    tf: `A felhívó funkció célja a vevő befolyásolása. | I
A proxemika a hanghordozás tudománya. | H | A térközszabályozás.
A poétikai funkció az üzenet formájára irányul. | I`
  },
  { t: 'Stílusrétegek és stíluseszközök', sub: 'Társalgási, tudományos, publicisztikai…', ic: '🖌️',
    text: `A **stílus** a nyelvi eszközök célnak és helyzetnek megfelelő megválasztása. A **stílusrétegek** a nyelvhasználat jellegzetes területei:

- **társalgási:** spontán, kötetlen, érzelmi töltésű, sok hiányos mondat, töltelékszó;
- **tudományos:** pontos, tárgyilagos, szakszavak, definíciók, összetett mondatok, személytelen szerkezetek;
- **publicisztikai (sajtó):** tájékoztató és véleményformáló; figyelemfelkeltő címek, aktualitás (műfajai: hír, tudósítás, riport, interjú, jegyzet);
- **hivatalos:** szabályozott, személytelen, állandósult fordulatok (kérvény, jegyzőkönyv, határozat);
- **szónoki:** meggyőző, felhívó, retorikai eszközökkel (megszólítás, költői kérdés, fokozás);
- **egyházi:** archaikus, ünnepélyes, bibliai fordulatok;
- **szépirodalmi:** minden réteg eszközeit felhasználhatja, esztétikai céllal.

## Stílushatás
A szavak **stílusértéke** lehet semleges, választékos (*hölgy*), bizalmas (*csaj*), durva, régies (*vala*), népies (*jószág*). A **szinonimák** közötti választás stílust teremt.

> **Stílustörés:** ha egy szövegben nem illő stílusrétegből kerül elem (pl. hivatalos levélben szleng) – hibás, hacsak nem tudatos humorforrás.`,
    terms: `stílus | A nyelvi eszközök célnak és helyzetnek megfelelő megválasztása.
stílusréteg | A nyelvhasználat jellegzetes területe (pl. társalgási, tudományos, publicisztikai).
publicisztikai stílus | A sajtó tájékoztató és véleményformáló stílusa.
hivatalos stílus | Szabályozott, személytelen, állandósult fordulatokat használó stílus.
stílusérték | A szó stílusbeli hatása (választékos, bizalmas, régies, népies stb.).
stílustörés | Nem illő stílusrétegből származó elem a szövegben.`,
    quiz: `Melyik stílusrétegre jellemzők a szakszavak és definíciók? | tudományos | társalgási | egyházi | szónoki
Melyik publicisztikai műfaj? | riport | kérvény | jegyzőkönyv | óda
Mi a stílustörés? | nem illő stílusrétegből származó elem a szövegben | helyesírási hiba | rím hiánya | túl hosszú mondat
Milyen stílusértékű a „hölgy” szó? | választékos | durva | bizalmas | népies`,
    tf: `A szépirodalmi stílus minden stílusréteg eszközeit felhasználhatja. | I
A hivatalos stílusra a spontán, érzelmes kifejezések jellemzők. | H
A kérvény a hivatalos stílusréteg műfaja. | I`
  },
  { t: 'Szövegtan és nyelvváltozatok', sub: 'Kohézió, tématartás, nyelvjárás, csoportnyelv', ic: '🧵',
    text: `## A szöveg ismérvei
A szöveg több, mint mondatok sora: **egységes jelentésű, összefüggő** nyelvi egész.
- **Grammatikai kapcsolóelemek:** névmások, névelők, kötőszók, ellipszis (kihagyás), egyeztetés.
- **Jelentésbeli kapcsolóelemek:** szóismétlés, szinonimák, fölé- és alárendelt fogalmak (*gyümölcs – alma*), **tématartás**.
- **Téma–réma:** a mondatban a téma az ismert, a réma az új információ; a jó szövegben a réma gyakran a következő mondat témájává válik (**tématartás, témaváltás**).
- **Makroszerkezet:** a szöveg nagy egységei (bevezetés, tárgyalás, befejezés); **mikroszerkezet:** a mondatok közötti kapcsolatok.

## Nyelvváltozatok
A magyar nyelvnek nemcsak egy változata van:
- **Köznyelv:** az egész nyelvközösség által használt, viszonylag egységes változat; ennek igényesebb formája az **irodalmi nyelv**.
- **Területi nyelvváltozatok – nyelvjárások:** pl. palóc, székely, csángó, dunántúli (hangzásbeli, szókincsbeli eltérések: ö-zés, í-zés).
- **Társadalmi nyelvváltozatok:**
  - **szaknyelv:** egy szakma szókincse (orvosi, informatikai);
  - **csoportnyelv:** egy közösség nyelvhasználata (pl. diáknyelv);
  - **szleng:** laza, divatos, gyorsan változó szókincs;
  - **argó:** a társadalom peremén élő csoportok titkos nyelve.`,
    terms: `szöveg | Egységes jelentésű, összefüggő nyelvi egész.
tématartás | A szöveg mondatai ugyanarról a témáról szólnak, összefüggő gondolatmenetet alkotnak.
téma–réma | A mondat ismert (téma) és új (réma) információt hordozó része.
ellipszis | Kihagyás: a már ismert elem elhagyása a szövegben.
köznyelv | Az egész nyelvközösség által használt, viszonylag egységes nyelvváltozat.
nyelvjárás | Területi nyelvváltozat (pl. palóc, székely).
szaknyelv | Egy szakma vagy tudomány sajátos szókincse és kifejezésmódja.
szleng | Laza, divatos, gyorsan változó, főleg fiatalok által használt szókincs.
argó | A társadalom peremén élő csoportok titkos nyelve.`,
    quiz: `Mi a réma? | a mondat új információt hordozó része | a mondat ismert része | a szöveg címe | egy kötőszó
Melyik területi nyelvváltozat? | palóc nyelvjárás | szleng | orvosi szaknyelv | argó
Mi az ellipszis? | a már ismert elem elhagyása | egy stílusréteg | egy versláb | egy helyesírási elv
Mi az argó? | a társadalom peremén élő csoportok titkos nyelve | az irodalmi nyelv | a tudományos stílus | egy nyelvjárás`,
    tf: `A szinonimák a szöveg jelentésbeli kapcsolóelemei közé tartoznak. | I
A köznyelv egyetlen tájegység nyelvhasználata. | H | Az egész nyelvközösség által használt változat.
A szleng gyorsan változó, divatos szókincs. | I`
  } ] },

{ id: 'vilagirodalom-e', lvl: 'E', ic: '🗺️', t: 'Világirodalom emelt szinten', sub: 'Dante, Dosztojevszkij, Kafka', c1: '#087f5b', c2: '#63e6be',
  intro: 'Három mű, amely az európai gondolkodást alapjaiban formálta.',
  lessons: [
  { t: 'Dante: Isteni színjáték', sub: 'Pokol, Purgatórium, Paradicsom', ic: '🔥',
    text: `**Dante Alighieri** (1265–1321) firenzei költő, a középkor és a reneszánsz határán álló alkotó. Politikai harcai miatt száműzték szülővárosából.

## Isteni színjáték (kb. 1307–1321)
Eredeti címe **Commedia** (a „divina”, isteni jelzőt az utókor adta hozzá). A mű **toszkán (olasz) nyelven** íródott – ezzel Dante az olasz irodalmi nyelv megteremtője lett.

## Szerkezet
- Három rész: **Pokol**, **Purgatórium**, **Paradicsom**; mindegyik **33 ének**, plusz egy bevezető ének = **100 ének**.
- Versformája a **tercina**: háromsoros strófák láncrímmel (aba bcb cdc…).
- A hármas szám (Szentháromság) és a tökéletes 100 szerkezetszervező jelentőségű.

## Történet
1300 nagypéntekjén a 35 éves Dante eltéved egy **sötét erdőben** („Az emberélet útjának felén…”). **Vergilius**, a római költő vezeti végig a Poklon és a Purgatóriumon; a Paradicsomban **Beatrice**, Dante ifjúkori, korán elhunyt szerelme kalauzolja Isten színe elé.
A **Pokol** tölcsér alakú, kilenc körből áll: lefelé haladva egyre súlyosabb bűnök büntetései, a legmélyén Lucifer.

Magyarra **Babits Mihály** fordította.`,
    terms: `Isteni színjáték | Dante főműve (kb. 1307–1321) a túlvilági utazásról: Pokol, Purgatórium, Paradicsom.
tercina | Háromsoros versszak láncrímmel (aba bcb cdc…), Dante versformája.
Vergilius | Római költő, aki Dantét a Poklon és a Purgatóriumon át vezeti.
Beatrice | Dante ifjúkori szerelme, aki a Paradicsomban kalauzolja.
Purgatórium | A tisztítótűz helye, ahol a lelkek megtisztulnak.
Commedia | Dante művének eredeti címe.`,
    dates: `1265 | Dante születése
1300 | Az Isteni színjáték cselekményének időpontja (nagypéntek)
1321 | Dante halála; az Isteni színjáték befejezése`,
    quiz: `Ki vezeti Dantét a Poklon át? | Vergilius | Beatrice | Homérosz | Szent Péter
Hány énekből áll az Isteni színjáték? | 100 | 33 | 99 | 15
Mi a tercina rímképlete? | aba bcb cdc | abab cdcd | aabb | abba
Ki fordította magyarra az Isteni színjátékot? | Babits Mihály | Arany János | Kosztolányi Dezső | Weöres Sándor`,
    tf: `Az Isteni színjáték három részből áll: Pokol, Purgatórium, Paradicsom. | I
Dante latinul írta az Isteni színjátékot. | H | Toszkán (olasz) nyelven.
A Paradicsomban Beatrice kalauzolja Dantét. | I`
  },
  { t: 'Dosztojevszkij: Bűn és bűnhődés', sub: 'Raszkolnyikov elmélete', ic: '🪓',
    text: `**Fjodor Mihajlovics Dosztojevszkij** (1821–1881) orosz regényíró, a **lélektani** és **filozófiai** regény mestere. Ifjúkorában halálra ítélték, de az utolsó pillanatban kegyelmet kapott, és szibériai kényszermunkára küldték.

## Bűn és bűnhődés (1866)
**Raszkolnyikov**, a szegény pétervári joghallgató egy **elméletet** dolgoz ki: az emberiség két részre oszlik, a „közönséges” emberekre és a **„rendkívüli” emberekre** (mint Napóleon), akik a nagy célok érdekében átléphetik az erkölcsi határokat, akár ölhetnek is.
- Hogy bebizonyítsa, ő is „rendkívüli”, megöli az öreg **uzsorásasszonyt** – és a váratlanul belépő húgát, **Lizavetát** is.
- A gyilkosság után nem érez diadalt: **lelkiismeret-furdalás**, láz, elszigeteltség gyötri.
- **Porfirij Petrovics** vizsgálóbíró lélektani csapdákkal szorongatja.
- **Szonya Marmeladova**, a családja megmentéséért prostituálttá lett mélyen hívő lány a szeretet és az alázat útját mutatja. Neki vall először.
- Raszkolnyikov feladja magát; **Szibériába** száműzik, Szonya követi. A regény végén megkezdődik **lelki újjászületése**.

> A regény címe pontosan jelöli a két részt: a „bűn” a gyilkosság, a „bűnhődés” elsősorban a **belső**, lelki büntetés.`,
    terms: `Bűn és bűnhődés | Dosztojevszkij 1866-os regénye Raszkolnyikov bűnéről és lelki büntetéséről.
Raszkolnyikov | A Bűn és bűnhődés főhőse, aki „rendkívüli ember” elmélete nevében gyilkol.
Szonya Marmeladova | A szeretet és alázat megtestesítője, akinek Raszkolnyikov bevallja bűnét.
Porfirij Petrovics | Vizsgálóbíró, aki lélektani módszerekkel szorongatja Raszkolnyikovot.
lélektani regény | A szereplők belső világát, lelki folyamatait középpontba állító regény.
„rendkívüli ember” | Raszkolnyikov elméletében az a kiválasztott, aki átléphet az erkölcsi határokon.`,
    dates: `1821 | Dosztojevszkij születése
1866 | Dosztojevszkij: __Bűn és bűnhődés__
1881 | Dosztojevszkij halála`,
    quiz: `Kit öl meg Raszkolnyikov? | egy uzsorásasszonyt és a húgát | a vizsgálóbírót | Szonyát | a barátját
Kinek vallja be először bűnét? | Szonyának | Porfirijnek | az anyjának | a rendőrségnek
Melyik történelmi személy példája jelenik meg Raszkolnyikov elméletében? | Napóleon | Nagy Péter | Julius Caesar | Lenin
Hová száműzik Raszkolnyikovot? | Szibériába | Párizsba | Moszkvába | a Kaukázusba`,
    tf: `A regényben a bűnhődés elsősorban belső, lelki büntetés. | I
Raszkolnyikov a gyilkosság után diadalt és megkönnyebbülést érez. | H
Szonya követi Raszkolnyikovot Szibériába. | I`
  },
  { t: 'Kafka: Az átváltozás', sub: 'A modern próza abszurd világa', ic: '🪲',
    text: `**Franz Kafka** (1883–1924) prágai, németül író zsidó író; a 20. századi modern próza egyik legnagyobb hatású alakja. Életében kevés műve jelent meg; barátja, Max Brod – Kafka kérése ellenére – kiadta hagyatékát.

## Az átváltozás (1915)
**Gregor Samsa**, a családját eltartó utazó ügynök egy reggel arra ébred, hogy **hatalmas féreggé (bogárrá) változott**. Az abszurd az, hogy a csodát senki nem kérdőjelezi meg: Gregort csak az aggasztja, hogy elkésik a munkából.
- A család kezdetben sajnálja, majd egyre inkább **teherként**, szégyenként kezeli.
- Apja almákkal dobálja meg, egy alma beleragad a hátába.
- Húga, Grete, aki eleinte gondozza, végül kimondja: meg kell szabadulni tőle.
- Gregor elpusztul; a család megkönnyebbülten kirándulni indul.

## Értelmezés
- Az **elidegenedés**: az ember, akit csak hasznossága miatt értékelnek, elveszíti emberi mivoltát.
- A **kafkai** világ: hétköznapi, bürokratikus pontossággal leírt **abszurd** helyzet, amelyből nincs kiút.
- Más fontos műve: **A per** (posztumusz, 1925) – Josef K.-t ismeretlen bűnnel vádolják, és soha nem tudja meg, mivel.`,
    terms: `Az átváltozás | Kafka 1915-ös elbeszélése Gregor Samsáról, aki féreggé változik.
Gregor Samsa | Az átváltozás hőse, a családját eltartó utazó ügynök.
elidegenedés | Az ember eltávolodása önmagától, a többiektől, a munkájától; a modern ember válsága.
kafkai | Abszurd, nyomasztó, kiúttalan, bürokratikusan működő világ jelzője.
A per | Kafka posztumusz regénye (1925) Josef K.-ról, akit ismeretlen bűnnel vádolnak.
abszurd | Képtelen, értelmetlen helyzet, amely a világ ésszerűtlenségét mutatja.`,
    dates: `1883 | Kafka születése (Prága)
1915 | Kafka: __Az átváltozás__
1924 | Kafka halála
1925 | Kafka: __A per__ (posztumusz)`,
    quiz: `Mivé változik Gregor Samsa? | hatalmas féreggé, bogárrá | madárrá | kővé | kutyává
Mi Gregor első gondja az átváltozás után? | hogy elkésik a munkából | hogy orvoshoz kell mennie | hogy éhes | hogy visszaváltozzon
Melyik nyelven írt Kafka? | németül | csehül | jiddisül | franciául
Mit jelent az elidegenedés? | az ember eltávolodása önmagától és a többiektől | egy versforma | egy utazás | egy ünnep`,
    tf: `Az átváltozás végén a család megkönnyebbül Gregor halála után. | I
Kafka minden művét saját maga adta ki életében. | H | Hagyatékát barátja, Max Brod adta ki.
A per hőse, Josef K. soha nem tudja meg, mivel vádolják. | I`
  } ] }
);
