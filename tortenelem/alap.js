/* Töri-Pálya – ALAP szint */
COURSE.tracks.push(
{ id: 'alapok', lvl: 'A', ic: '🧭', t: 'Történelmi alapok', sub: 'Források, időszámítás, korszakok', c1: '#2f9e44', c2: '#8ce99a',
  intro: 'Mielőtt elindulunk az időben, megtanuljuk a történész „szerszámait”: a forrásokat, az időszámítást és a nagy korszakokat.',
  lessons: [
  { t: 'Mi a történelem?', sub: 'Források és a történész munkája', ic: '🔍',
    text: `A **történelem** a múlt eseményeinek, az emberi közösségek életének és változásainak tudománya. A történész nem találgat: **forrásokból** dolgozik.

## A források fajtái
- **Írott források:** oklevelek, krónikák, levelek, törvények, újságok, naplók.
- **Tárgyi források:** régészeti leletek, eszközök, épületek, pénzérmék, fegyverek.
- **Képi források:** festmények, fényképek, térképek, plakátok.
- **Szóbeli források:** visszaemlékezések, interjúk, mondák.

## Elsődleges és másodlagos
- **Elsődleges forrás:** az adott korban keletkezett (pl. egy 1848-as röplap).
- **Másodlagos forrás (feldolgozás):** későbbi szerző munkája a korról (pl. egy mai tankönyv).

## Forráskritika
Minden forrást meg kell vizsgálni: **ki** írta, **mikor**, **milyen céllal**, **kinek**? Egy uralkodót dicsőítő krónika nem ugyanúgy írja le a csatát, mint az ellenfél beszámolója.

> A **régészet** az anyagi (tárgyi) források feltárásával foglalkozik – különösen azoknál a korszakoknál fontos, amelyekből nincs írásos emlék.`,
    terms: `történelem | A múlt eseményeinek, az emberi közösségek életének és változásainak tudománya.
történelmi forrás | Minden, ami a múltról információt hordoz: írott, tárgyi, képi vagy szóbeli emlék.
elsődleges forrás | Az adott korban, az eseményekkel egy időben keletkezett forrás.
másodlagos forrás | Később keletkezett feldolgozás egy korszakról (pl. szakkönyv, tankönyv).
forráskritika | A forrás hitelességének, szerzőjének, céljának vizsgálata.
régészet | A tárgyi források feltárásával és értelmezésével foglalkozó tudomány.
krónika | Az eseményeket időrendben elbeszélő történeti mű.`,
    quiz: `Melyik elsődleges forrás? | egy 1848-ban nyomtatott röplap | egy 2020-as tankönyv | egy mai történelmi film | egy Wikipédia-cikk
Mivel foglalkozik a régészet? | a tárgyi források feltárásával | csak az oklevelek olvasásával | a jövő előrejelzésével | a csillagok vizsgálatával
Mit vizsgál a forráskritika? | ki, mikor, milyen céllal készítette a forrást | a forrás színét | csak a forrás hosszát | a forrás árát
Melyik képi forrás? | egy korabeli festmény | egy oklevél | egy kőbalta | egy visszaemlékezés`,
    tf: `A krónika az eseményeket időrendben beszéli el. | I
A mai tankönyv elsődleges forrás a középkorról. | H | Másodlagos forrás (feldolgozás).
Minden forrást kritikusan kell kezelni. | I`
  },
  { t: 'Időszámítás', sub: 'Kr. e., Kr. u., évszázadok', ic: '⏳',
    text: `A mi időszámításunk **Jézus Krisztus** feltételezett születésétől számol.
- **Kr. e.** = Krisztus előtt; **Kr. u.** = Krisztus után.
- Nincs nulladik év: Kr. e. 1 után közvetlenül Kr. u. 1 következik.
- Kr. e. visszafelé számolunk: Kr. e. 776 **korábban** volt, mint Kr. e. 509.

## Évszázadok
Egy évszázad 100 év. A **20. század** 1901-től 2000-ig tart (a 2000-es év még a 20. század része!), a **21. század** 2001-től.
- Ökölszabály: vedd az évszám első két számjegyét, és adj hozzá egyet – *1848 → 18 + 1 = 19. század*. (Kerek évszázadoknál vigyázz: 1900 még a 19. század.)
- Kr. e. is így működik: *Kr. e. 776 → Kr. e. 8. század*.

## Évezredek
Az évezred 1000 év: a 2. évezred 1001–2000, a 3. évezred 2001-től.

## Más időszámítások
Az ókori **rómaiak** Róma alapításától (Kr. e. 753) számoltak; a **muszlimok** Mohamed Mekkából Medinába költözésétől, a **hidzsrától** (622). Az ókori görögök az első olimpiától (Kr. e. 776) számolták az éveket.`,
    terms: `Kr. e. | Krisztus előtt; az időszámításunk kezdete előtti évek jelölése.
Kr. u. | Krisztus után; az időszámításunk kezdetét követő évek jelölése.
évszázad | 100 év; pl. a 20. század 1901-től 2000-ig tart.
évezred | 1000 év; pl. a 3. évezred 2001-ben kezdődött.
hidzsra | Mohamed Mekkából Medinába költözése (622), a muszlim időszámítás kezdete.
kronológia | Az események időrendje; az időszámítással foglalkozó tudomány.`,
    dates: `Kr. e. 776 | Az első feljegyzett olimpiai játékok
Kr. e. 753 | Róma alapítása (a hagyomány szerint)
622 | A hidzsra, a muszlim időszámítás kezdete`,
    quiz: `Melyik században van az 1848-as év? | 19. század | 18. század | 20. század | 17. század
Melyik volt korábban? | Kr. e. 776 | Kr. e. 509 | Kr. u. 476 | Kr. e. 44
Melyik század része a 2000-es év? | 20. század | 21. század | 19. század | egyik sem
Mitől számolták az éveket a rómaiak? | Róma alapításától | az első olimpiától | a hidzsrától | Jézus születésétől`,
    tf: `Időszámításunkban van nulladik év. | H | Kr. e. 1 után Kr. u. 1 következik.
Kr. e. 776 a Kr. e. 8. századba esik. | I
A 21. század 2001-ben kezdődött. | I`
  },
  { t: 'A nagy korszakok', sub: 'Őskor, ókor, középkor, újkor, jelenkor', ic: '🗂️',
    text: `A történészek a múltat nagy **korszakokra** osztják. A határok mindig jelképes, fontos eseményekhez kötődnek.

- **Őskor:** az ember megjelenésétől az írás feltalálásáig (kb. Kr. e. 3500). Részei: **kőkorszak** (pattintott, majd csiszolt kőeszközök) és **fémkorszak** (réz, bronz, vas).
- **Ókor:** az írás megjelenésétől **476-ig**, a **Nyugatrómai Birodalom bukásáig**. Az ókori Kelet (Egyiptom, Mezopotámia), a görögök és a rómaiak kora.
- **Középkor:** 476-tól **1492-ig**, **Amerika felfedezéséig** (más felosztás szerint a 15. század végéig, vagy Konstantinápoly elestéig, 1453). A magyar történelemben gyakran **1526**, a mohácsi csata a határ.
- **Újkor:** 1492-től (illetve 1789-től, a francia forradalomtól) – a felfedezések, a reformáció, a forradalmak és az ipari forradalom kora. Szokás kora újkorra (1492–1789) és újkorra (1789–1914) bontani.
- **Jelenkor (legújabb kor):** az **első világháborútól** (1914) napjainkig.

## A neolitikus forradalom
A **csiszolt kőkorszakban** (újkőkor) az ember áttért a vadászó-gyűjtögető életmódról a **földművelésre és állattartásra**: letelepedett, falvakat épített. Ez a **neolitikus (mezőgazdasági) forradalom**.`,
    terms: `őskor | Az ember megjelenésétől az írás feltalálásáig tartó korszak.
ókor | Az írás megjelenésétől a Nyugatrómai Birodalom bukásáig (476) tartó korszak.
középkor | 476-tól a 15. század végéig (1492) tartó korszak.
újkor | A földrajzi felfedezésektől (1492) induló korszak.
neolitikus forradalom | Áttérés a vadászó-gyűjtögető életmódról a földművelésre és állattartásra.
pattintott kőkorszak | Az őskor legkorábbi szakasza, pattintott kőeszközökkel, vadászó-gyűjtögető életmóddal.`,
    dates: `Kr. e. 3500 k. | Az írás megjelenése (Mezopotámia) – az ókor kezdete
476 | A Nyugatrómai Birodalom bukása – a középkor kezdete
1453 | Konstantinápoly eleste
1492 | Kolumbusz eléri Amerikát – az újkor kezdete
1914 | Az első világháború kitörése – a jelenkor kezdete`,
    quiz: `Melyik esemény zárja le az ókort? | a Nyugatrómai Birodalom bukása (476) | Amerika felfedezése | az első olimpia | Róma alapítása
Mi a neolitikus forradalom? | áttérés a földművelésre és állattartásra | az írás feltalálása | egy francia forradalom | a gőzgép feltalálása
Melyik eseménnyel kezdődik általában az újkor? | Amerika felfedezésével (1492) | Mohács (1526) | 476 | 1914
Mettől számítjuk a jelenkort? | az első világháborútól | a honfoglalástól | 1945-től | 1492-től`,
    tf: `Az őskor az írás feltalálásáig tartott. | I
A magyar történelemben a középkor végét gyakran 1526-hoz kötik. | I
A neolitikus forradalom idején az ember vándorló vadász lett. | H | Letelepedett, földművelő és állattartó lett.`
  } ] },

{ id: 'okori-kelet-gorog', lvl: 'A', ic: '🏺', t: 'Ókori Kelet és a görögök', sub: 'Egyiptom, Mezopotámia, Athén, Spárta', c1: '#e67700', c2: '#ffc078',
  intro: 'Az első államok a nagy folyók mentén jöttek létre. Utána a görögök kis városállamai megteremtették a demokráciát.',
  lessons: [
  { t: 'Egyiptom és Mezopotámia', sub: 'Folyammenti civilizációk', ic: '🐫',
    text: `Az első **államok** nagy folyók mentén jöttek létre, mert az áradások termékeny iszapot hoztak, de a víz hasznosításához **öntözőrendszerek** kellettek – ehhez szervezett, összehangolt munka, vezetés kellett.

## Mezopotámia (Tigris és Eufrátesz között)
- Itt alakult ki az **ékírás** (Kr. e. 3500 körül), agyagtáblákra írtak.
- **Hammurapi** babiloni király törvénykönyve (Kr. e. 18. század) – a „szemet szemért, fogat fogért” elve (**talio**).
- Városállamok, majd birodalmak (Babilon, Asszíria).

## Egyiptom (a Nílus völgye)
- „Egyiptom a Nílus ajándéka” (Hérodotosz): az évenkénti áradás tette termővé a földet.
- Az uralkodó a **fáraó**, akit istenként tiszteltek – istenkirályság.
- Írásuk a **hieroglif írás** (képírás); papiruszra is írtak.
- Hitték a túlvilági életet: a holttestet **mumifikálták**; a fáraóknak **piramisokat** építettek (gízai piramisok, Kr. e. 3. évezred).

## Közös vonások
**Öntözéses földművelés**, erős központi hatalom, papság, írásbeliség, sokistenhit (**politeizmus**).`,
    terms: `öntözéses földművelés | Csatornák, gátak segítségével a folyó vizét a földekre vezető gazdálkodás.
ékírás | Mezopotámiai írás, ék alakú jelekkel agyagtáblákra.
hieroglif írás | Az ókori egyiptomiak képírása.
fáraó | Az ókori Egyiptom istenként tisztelt uralkodója.
piramis | A fáraók gúla alakú sírépítménye.
Hammurapi törvényei | Babiloni törvénykönyv (Kr. e. 18. sz.), a „szemet szemért” elvével.
politeizmus | Többistenhit.
mumifikálás | A holttest tartósítása a túlvilági élet hite miatt.`,
    dates: `Kr. e. 3500 k. | Az ékírás kialakulása Mezopotámiában
Kr. e. 18. század | Hammurapi törvénykönyve`,
    quiz: `Melyik két folyó között feküdt Mezopotámia? | Tigris és Eufrátesz | Nílus és Jordán | Duna és Tisza | Indus és Gangesz
Mi volt az egyiptomiak írása? | hieroglif írás | ékírás | latin betűs írás | rovásírás
Ki volt Hammurapi? | babiloni király, törvényalkotó | egyiptomi fáraó | görög filozófus | római császár
Miért jöttek létre az első államok a folyók mentén? | az öntözéshez szervezett közös munka kellett | mert ott voltak hegyek | mert ott nem volt víz | mert ott éltek a görögök`,
    tf: `A fáraót az egyiptomiak istenként tisztelték. | I
Az ékírást papiruszra írták az egyiptomiak. | H | Az ékírás mezopotámiai, agyagtáblákra írták.
A piramisok a fáraók sírjai voltak. | I`
  },
  { t: 'Athén és a demokrácia', sub: 'Szolón, Kleiszthenész, Periklész', ic: '🏛️',
    text: `Görögország hegyes vidékén nem egy nagy birodalom, hanem sok kis **városállam (polisz)** jött létre. A legismertebb **Athén**.

## Az athéni demokrácia kialakulása
- **Szolón** (Kr. e. 594): eltörölte az **adósrabszolgaságot**, a polgárokat vagyon szerint osztályokba sorolta.
- **Kleiszthenész** (Kr. e. 508): a **demokrácia megalapozója**; területi alapon szervezte újra a polgárokat, bevezette a **cserépszavazást (osztrakiszmosz)**: évente egyszer száműzhettek valakit, aki veszélyes lehetett a demokráciára.
- **Periklész** (Kr. e. 5. század közepe): Athén fénykora; bevezette a **napidíjat**, megépült a Parthenón az Akropoliszon.

## Hogyan működött?
- **Népgyűlés:** minden felnőtt, athéni szülőktől született **férfi polgár** szavazhatott.
- Sok tisztséget **sorsolással** töltöttek be.
- Nem lehettek polgárok: a **nők**, a **rabszolgák** és az idegenek (**metoikoszok**).

## Görög–perzsa háborúk
A perzsák többször megtámadták Görögországot: **Marathón** (Kr. e. 490) – athéni győzelem; **Szalamisz** (Kr. e. 480) – tengeri győzelem **Themisztoklész** vezetésével.`,
    terms: `polisz | Görög városállam: egy város és a környező terület önálló állama.
demokrácia | Népuralom: a polgárok közössége hozza a döntéseket.
népgyűlés | Az athéni demokrácia legfőbb döntéshozó szerve, a férfi polgárok gyűlése.
cserépszavazás | Osztrakiszmosz: a demokráciára veszélyesnek tartott polgár száműzése cserépre írt szavazással.
metoikosz | Athénban élő, de polgárjoggal nem rendelkező idegen.
adósrabszolgaság | Az adósság miatt rabszolgává válás; Szolón eltörölte.
Akropolisz | Athén fellegvára, ahol a Parthenón áll.`,
    dates: `Kr. e. 594 | Szolón reformjai
Kr. e. 508 | Kleiszthenész reformjai – az athéni demokrácia megalapozása
Kr. e. 490 | A marathóni csata
Kr. e. 480 | A szalamiszi csata`,
    quiz: `Ki vezette be a cserépszavazást? | Kleiszthenész | Szolón | Periklész | Leonidász
Ki törölte el az adósrabszolgaságot Athénban? | Szolón | Periklész | Kleiszthenész | Themisztoklész
Kik nem vehettek részt a népgyűlésen? | a nők, a rabszolgák és a metoikoszok | a férfi polgárok | a szegény polgárok | az idős polgárok
Melyik csata volt Kr. e. 490-ben? | Marathón | Szalamisz | Thermopülai | Plataiai`,
    tf: `Periklész idején épült a Parthenón. | I
Az athéni demokráciában a nők is szavazhattak. | H
Görögország sok kis városállamból (poliszból) állt. | I`
  },
  { t: 'Spárta és a görög kultúra', sub: 'Katonaállam, olimpia, filozófia', ic: '🏅',
    text: `## Spárta – a katonaállam
A Peloponnészoszi-félszigeten fekvő **Spárta** egészen más volt, mint Athén.
- A teljes jogú **spártai polgárok** élete a katonáskodásról szólt; a fiúkat 7 éves koruktól állami nevelésben, kemény katonai kiképzésben részesítették.
- A földet a **helóták** (állami rabszolgák) művelték; a **perioikoszok** (körüllakók) kereskedtek, iparral foglalkoztak, de politikai joguk nem volt.
- Az államot két király, a vének tanácsa és a népgyűlés irányította – **arisztokratikus** jellegű állam.
- Leghíresebb hőstette: **Thermopülai** (Kr. e. 480), ahol **Leonidász** király 300 spártaival a perzsák ellen harcolva hősi halált halt.

## A görög kultúra öröksége
- **Olimpiai játékok:** Kr. e. 776-tól négyévente rendezték **Olümpiában**, Zeusz tiszteletére.
- **Filozófia:** **Szókratész**, **Platón**, **Arisztotelész** – a világ és az ember értelmes magyarázata.
- **Történetírás:** **Hérodotosz** („a történetírás atyja”).
- **Színház:** tragédia és komédia; **építészet:** oszloprendek (dór, ión, korinthoszi).

## Peloponnészoszi háború (Kr. e. 431–404)
Athén és Spárta harca a görög világ vezetéséért – **Spárta győzött**, de a háború az egész görög világot meggyengítette.`,
    terms: `helóta | Spártában a földet megművelő állami rabszolga.
perioikosz | Spárta körüllakója; szabad, de politikai jogok nélküli kereskedő, iparos.
olimpiai játékok | Az ókori görögök négyévente Olümpiában rendezett sportversenye Zeusz tiszteletére.
filozófia | „A bölcsesség szeretete”; a világ és az ember értelmes magyarázatára törekvő gondolkodás.
peloponnészoszi háború | Athén és Spárta háborúja (Kr. e. 431–404), Spárta győzelmével.
arisztokrácia | A legjobbak (előkelők) uralma.`,
    dates: `Kr. e. 776 | Az első olimpiai játékok
Kr. e. 480 | Thermopülai – Leonidász és a 300 spártai
Kr. e. 431–404 | A peloponnészoszi háború`,
    quiz: `Kik művelték a földet Spártában? | a helóták | a spártai polgárok | a metoikoszok | a filozófusok
Ki volt a spártai király Thermopülainál? | Leonidász | Periklész | Szolón | Nagy Sándor
Ki győzött a peloponnészoszi háborúban? | Spárta | Athén | Perzsia | Róma
Kit neveznek „a történetírás atyjának”? | Hérodotoszt | Platónt | Homéroszt | Szókratészt`,
    tf: `Az olimpiai játékokat Zeusz tiszteletére rendezték. | I
Spártában a fiúk nevelése a családban, a katonáskodástól távol folyt. | H | Állami, katonai nevelést kaptak.
A peloponnészoszi háború Athén és Spárta között zajlott. | I`
  } ] },

{ id: 'roma', lvl: 'A', ic: '🦅', t: 'Róma', sub: 'Köztársaság, császárság, kereszténység', c1: '#c92a2a', c2: '#ff8787',
  intro: 'Egy kis itáliai városból világbirodalom lett, amelynek jogát, nyelvét és útjait ma is őrzi Európa.',
  lessons: [
  { t: 'A római köztársaság', sub: 'Szenátus, konzulok, hódítások', ic: '⚖️',
    text: `A hagyomány szerint Rómát **Kr. e. 753**-ban alapította **Romulus**. Kezdetben királyok uralkodtak, de **Kr. e. 509**-ben elűzték az utolsó királyt, és **köztársaság** (res publica = „közügy”) jött létre.

## A köztársaság intézményei
- **Két konzul:** a legfőbb tisztségviselők, **egy évre** választották őket, és egymás döntéseit megvétózhatták – így senki sem lehetett egyeduralkodó.
- **Szenátus:** a volt tisztségviselőkből álló tanács, a legnagyobb tekintélyű testület.
- **Népgyűlés:** a polgárok választották a tisztségviselőket.
- **Néptribunus:** a plebejusok (köznép) védelmére; **vétójoga** volt.
- **Diktátor:** csak rendkívüli veszély idején, **legfeljebb fél évre**.

## Patríciusok és plebejusok
A **patríciusok** az előkelő ősi családok, a **plebejusok** a köznép. Hosszú küzdelemben a plebejusok is jogokat szereztek (pl. **tizenkét táblás törvények**, Kr. e. 450 körül – írásba foglalt jog).

## Hódítások
Róma meghódította Itáliát, majd a **pun háborúkban** legyőzte **Karthágót** (Hannibál átkelése az Alpokon). A Földközi-tenger lett a „Mare Nostrum” (a mi tengerünk).`,
    terms: `köztársaság | Államforma, amelyben a hatalmat választott, időben korlátozott tisztségviselők gyakorolják.
konzul | A római köztársaság két, évente választott legfőbb tisztségviselője.
szenátus | A római volt tisztségviselőkből álló, nagy tekintélyű tanács.
néptribunus | A plebejusok érdekeit védő tisztségviselő, vétójoggal.
patrícius | Az előkelő, ősi római családok tagja.
plebejus | A római köznép tagja.
pun háborúk | Róma és Karthágó háborúi a Földközi-tenger nyugati részének uralmáért.`,
    dates: `Kr. e. 753 | Róma alapítása (a hagyomány szerint)
Kr. e. 509 | A köztársaság kikiáltása
Kr. e. 450 k. | A tizenkét táblás törvények`,
    quiz: `Mennyi időre választották a konzulokat? | egy évre | életük végéig | tíz évre | öt évre
Kit védett a néptribunus? | a plebejusokat | a patríciusokat | a királyt | a rabszolgákat
Melyik várossal vívta Róma a pun háborúkat? | Karthágó | Athén | Spárta | Babilon
Mikor lett Róma köztársaság? | Kr. e. 509 | Kr. e. 753 | Kr. e. 44 | 476`,
    tf: `A diktátort csak rendkívüli helyzetben, legfeljebb fél évre választották. | I
A két konzul megvétózhatta egymás döntését. | I
A patríciusok a római köznép tagjai voltak. | H | A plebejusok voltak a köznép.`
  },
  { t: 'A császárság kora', sub: 'Caesar, Augustus, a birodalom', ic: '👑',
    text: `A Kr. e. 1. században a köztársaság válságba került: polgárháborúk dúltak a hadvezérek között.

## Julius Caesar
Kiváló hadvezér, meghódította **Galliát**. Kr. e. 49-ben átkelt a **Rubiconon** („A kocka el van vetve”), és megszerezte a hatalmat; **örökös diktátor** lett. A köztársaság hívei **Kr. e. 44**-ben (március 15.) a szenátusban megölték (Brutus, Cassius).

## Augustus és a principátus
Caesar fogadott fia, **Octavianus** legyőzte riválisait (Antonius és Kleopátra, Actium, Kr. e. 31). **Kr. e. 27**-ben a szenátus az **Augustus** („magasztos”) címet adta neki. Megőrizte a köztársasági intézmények látszatát, de valójában egyeduralkodó volt – ez a **principátus** (princeps = első polgár). Uralma alatt kezdődött a **római béke (Pax Romana)**.

## A birodalom
- A **provinciák**ban római utak, városok, vízvezetékek épültek; a latin nyelv elterjedt.
- **Pannónia** (a mai Dunántúl) is provincia volt: városai pl. **Aquincum** (Óbuda), Savaria (Szombathely), Sopianae (Pécs).
- A birodalom határa, a **limes** a Duna vonalán is húzódott.`,
    terms: `principátus | Augustus által létrehozott államforma: köztársasági látszat mögött egyeduralom.
provincia | Róma Itálián kívüli, meghódított, helytartó által kormányzott tartománya.
Pax Romana | Római béke: a birodalom belső békéjének hosszú korszaka Augustustól.
limes | A Római Birodalom megerősített határvonala.
Pannónia | Római provincia a mai Dunántúl területén.
Aquincum | Pannónia egyik fontos városa, a mai Óbuda területén.`,
    dates: `Kr. e. 49 | Caesar átkel a Rubiconon
Kr. e. 44 | Julius Caesar meggyilkolása (március 15.)
Kr. e. 31 | Az actiumi csata
Kr. e. 27 | Octavianus megkapja az Augustus címet – a principátus kezdete`,
    quiz: `Mikor ölték meg Julius Caesart? | Kr. e. 44 | Kr. e. 27 | Kr. e. 509 | Kr. u. 476
Mit jelent a principátus? | köztársasági látszat mögötti egyeduralom | népuralom | királyság nélküli anarchia | a pápa uralma
Melyik mai magyar város területén állt Aquincum? | Budapest (Óbuda) | Pécs | Szombathely | Debrecen
Melyik terület volt római provincia a mai Magyarország területén? | Pannónia | Gallia | Dácia | Britannia`,
    tf: `Augustus nyíltan eltörölte a köztársasági intézményeket. | H | Megőrizte a látszatukat.
Caesar meghódította Galliát. | I
A limes a birodalom megerősített határa volt. | I`
  },
  { t: 'A kereszténység és Róma bukása', sub: 'Az új vallás, 476', ic: '✝️',
    text: `## A kereszténység
A kereszténység a Kr. u. 1. században, a római **Júdea** provinciában született, **Jézus** tanításaiból. Az **egyistenhit** (monoteizmus), a szeretet és a felebaráti szolidaritás tanítása gyorsan terjedt, főleg a szegények és a városi lakosság körében – **Pál apostol** térítő útjai segítették.
- A keresztényeket sokáig **üldözték**, mert nem voltak hajlandók a császárt istenként tisztelni.
- **313**: **Constantinus** (Nagy Konstantin) császár a **milánói ediktummal** engedélyezte a keresztény vallás szabad gyakorlását.
- **380/391**: Theodosius alatt **államvallás** lett.

## A birodalom kettéválása és bukása
- **395**-ben a birodalom végleg kettévált: **Nyugatrómai** és **Keletrómai (Bizánci) Birodalom**.
- A **népvándorlás** korában germán népek (gótok, vandálok) törtek be; **410**-ben a gótok kifosztották Rómát.
- **476**-ban **Odoaker** germán vezér letette az utolsó nyugatrómai császárt (Romulus Augustulust) – ez a **Nyugatrómai Birodalom bukása**, az ókor vége.
- A Keletrómai (Bizánci) Birodalom egészen **1453**-ig, Konstantinápoly török elfoglalásáig fennmaradt.`,
    terms: `kereszténység | Jézus tanításain alapuló, egyistenhívő világvallás.
monoteizmus | Egyistenhit.
milánói ediktum | Constantinus 313-as rendelete, amely engedélyezte a keresztény vallás szabad gyakorlását.
népvándorlás | A 4–6. századi nagy népmozgások, amelyek során germán és más népek a Római Birodalomba vándoroltak.
Bizánci Birodalom | A Keletrómai Birodalom, amely 1453-ig fennállt.
Odoaker | Germán vezér, aki 476-ban letette az utolsó nyugatrómai császárt.`,
    dates: `313 | A milánói ediktum
395 | A Római Birodalom kettéválása
410 | A gótok kifosztják Rómát
476 | A Nyugatrómai Birodalom bukása`,
    quiz: `Melyik császár engedélyezte a kereszténységet 313-ban? | Constantinus | Augustus | Nero | Caesar
Mikor bukott el a Nyugatrómai Birodalom? | 476 | 395 | 313 | 1453
Ki volt Odoaker? | germán vezér, aki letette az utolsó nyugatrómai császárt | római konzul | bizánci császár | keresztény apostol
Miért üldözték eleinte a keresztényeket? | nem tisztelték istenként a császárt | túl gazdagok voltak | nem fizettek adót | idegen nyelvet beszéltek`,
    tf: `A Keletrómai Birodalom 1453-ig fennmaradt. | I
A Római Birodalom 395-ben végleg kettévált. | I
A milánói ediktum betiltotta a kereszténységet. | H`
  } ] },

{ id: 'magyar-ostortenet', lvl: 'A', ic: '🏹', t: 'A magyarság eredete és a honfoglalás', sub: 'Őstörténet, honfoglalás, kalandozások', c1: '#5f3dc4', c2: '#b197fc',
  intro: 'Honnan jöttek eleink, és hogyan lett otthonuk a Kárpát-medence?',
  lessons: [
  { t: 'A magyarság őstörténete', sub: 'Nyelvrokonság, vándorlás, életmód', ic: '🐎',
    text: `## Eredet
A magyar nyelv a **finnugor (uráli)** nyelvcsaládba tartozik; legközelebbi nyelvrokonaink a **manysik (vogulok)** és a **hantik (osztjákok)**. Az **őshaza** valahol az **Urál-hegység** két oldalán lehetett.
A nyelvrokonság nem jelenti azt, hogy a népek „vérrokonok”: a magyarság a vándorlás során sok más néppel (pl. **türk** népekkel) keveredett.

## Vándorlás
- Eleink a vándorlás során délre, a **steppei övezetbe** költöztek, ahol a lovas nomád népektől átvették a **nagyállattartó, lovas** életmódot.
- Fontos szállásterületek: **Magna Hungaria** (Volga–Káma vidéke), **Levédia**, majd **Etelköz** (a Dnyeper és az Al-Duna között).
- A **Kazár Birodalom** befolyása alatt is éltek; ekkor csatlakoztak hozzájuk a **kabarok**.

## Életmód és társadalom
- **Félnomád** életmód: télen állandó szálláson, nyáron vándorló legeltetés.
- **Törzsszövetség:** **hét törzs** (Megyer, Nyék, Kürt-Gyarmat, Tarján, Jenő, Kér, Keszi); vezetőik a **kende** (szakrális fejedelem) és a **gyula** (hadvezér).
- Írásuk: a **rovásírás**.
- Hitvilág: **sámánizmus**, az ősök és a természet tisztelete; a **csodaszarvas-monda** és a **turulmonda**.`,
    terms: `finnugor nyelvcsalád | Az uráli nyelvcsalád ága, amelybe a magyar nyelv tartozik.
őshaza | Az a terület, ahol egy nép (nyelv) kialakult; a magyarságé az Urál-hegység vidéke lehetett.
félnomád életmód | Télen állandó szálláson, nyáron vándorló állattartó életmód.
Etelköz | A magyarság utolsó szállásterülete a honfoglalás előtt, a Dnyeper és az Al-Duna között.
kende | A honfoglalás kori magyar szakrális (vallási) fejedelem.
gyula | A honfoglalás kori magyarok hadvezére, a második méltóság.
rovásírás | A régi magyarok jelekből álló, fába rótt írása.
kabarok | A Kazár Birodalomból kivált, a magyarokhoz csatlakozó törzsek.`,
    quiz: `Kik a magyarok legközelebbi nyelvrokonai? | a manysik és a hantik | a finnek | a törökök | a szlávok
Mi volt a magyarság utolsó szállásterülete a honfoglalás előtt? | Etelköz | Magna Hungaria | Levédia | Pannónia
Ki volt a kende? | a szakrális fejedelem | a hadvezér | a sámán | a törzsfő felesége
Hány törzs alkotta a magyar törzsszövetséget? | hét | három | tizenkettő | kettő`,
    tf: `A nyelvrokonság azt jelenti, hogy a népek biztosan vérrokonok. | H | A nyelvrokonság nyelvi kapcsolat; a népek sokféle hatással keveredtek.
A rovásírás a régi magyarok írása volt. | I
A kabarok a Kazár Birodalomból csatlakoztak a magyarokhoz. | I`
  },
  { t: 'A honfoglalás', sub: '895–900, Árpád', ic: '⛰️',
    text: `## Okok
A magyarok már a 9. század végén ismerték a **Kárpát-medencét**, mert szövetségesként többször jártak ott. **895** körül a **besenyők** (bolgár szövetségben) megtámadták az Etelközben maradt szállásokat, miközben a fegyveresek egy hadjáraton voltak. Ez felgyorsította a kivonulást.

## A honfoglalás menete
- **895**-ben a magyarok a **Kárpátok hágóin** át (a hagyomány szerint a **Vereckei-hágón**) beköltöztek a Kárpát-medencébe; először a Felső-Tisza vidékét és Erdélyt szállták meg.
- **900**-ra elfoglalták a **Dunántúlt** (Pannóniát) is.
- A hagyomány a honfoglalást **896**-hoz köti (ezért ünnepelték 1896-ban a **millenniumot**).
- Vezetőik: **Árpád** (gyula) és **Kurszán** (kende). Kurszán 904-es halála után Árpád lett az egyedüli fejedelem; tőle származik az **Árpád-ház**.

## A vérszerződés
**Anonymus** krónikája (Gesta Hungarorum, 1200 körül) szerint a hét vezér **vérszerződést** kötött: Álmos és utódai lesznek a vezetők, a zsákmányon közösen osztoznak – a monda a közösség egységét fejezi ki.

## A Kárpát-medence előnyei
Természetes védelmet adó hegykoszorú, változatos táj, legelők, folyók – jó hely a letelepedésre.`,
    terms: `honfoglalás | A magyarság beköltözése és letelepedése a Kárpát-medencében (895–900).
besenyők | Steppei nomád nép, amelynek 895-ös támadása siettette a honfoglalást.
Árpád | Honfoglaló fejedelem, az Árpád-ház megalapítója.
vérszerződés | A hét vezér szövetségkötése Anonymus krónikája szerint.
Anonymus | III. Béla király névtelen jegyzője, a Gesta Hungarorum szerzője.
millennium | A honfoglalás ezeréves évfordulójának ünnepe 1896-ban.
Vereckei-hágó | A hagyomány szerint ezen át érkeztek a honfoglalók.`,
    dates: `895 | A honfoglalás kezdete
896 | A honfoglalás hagyományos dátuma
900 | A Dunántúl elfoglalása – a honfoglalás befejezése
904 | Kurszán halála`,
    quiz: `Melyik nép támadása gyorsította fel a honfoglalást? | a besenyőké | a frankoké | a mongoloké | a rómaiaké
Mikor kezdődött a honfoglalás? | 895 | 1000 | 955 | 1241
Ki írta a Gesta Hungarorumot? | Anonymus | Kézai Simon | Hérodotosz | Szent István
Melyik évben ünnepelték a millenniumot? | 1896 | 1900 | 1867 | 1848`,
    tf: `Árpádtól származik az Árpád-ház. | I
A honfoglalók először a Dunántúlt szállták meg. | H | Először a Felső-Tisza vidékét és Erdélyt; a Dunántúlt 900-ra.
A hagyomány a honfoglalást 896-hoz köti. | I`
  },
  { t: 'Kalandozások és a fejedelemség', sub: 'Augsburg, Géza fejedelem', ic: '🛡️',
    text: `## A kalandozások (899–970)
A honfoglalás után a magyarok több mint fél évszázadon át **hadjáratokat** vezettek Európa különböző részeibe (Itália, német területek, Franciaország, Bizánc). Céljuk a **zsákmány** és az **adó** (évi adó a béke fejében) volt; sokszor szövetségesként, meghívásra harcoltak.
- Sikerüket a **könnyűlovas** harcmodor adta: gyors mozgás, **színlelt megfutamodás**, nyílzápor.
- **933**: Merseburgnál vereség I. Henrik német királytól.
- **955**: **Augsburg (Lech-mező)** – súlyos vereség **I. Ottó** német királytól. Ezután a nyugati kalandozások megszűntek.
- **970**: Arkadiopolisznál vereség Bizánctól – a déli kalandozások vége is.

## Taksony és Géza
A vereségek után világossá vált: a magyarság csak úgy maradhat fenn, ha **letelepedik**, beilleszkedik a keresztény Európába.
- **Géza fejedelem** (972–997) erős kézzel egyesítette a törzseket, és **kapcsolatot keresett a Német-római Birodalommal**: 973-ban követeket küldött Quedlinburgba I. Ottóhoz, és **térítőket hívott** az országba.
- Fia, **Vajk** megkeresztelkedett (István), és feleségül vette a bajor hercegnőt, **Gizellát** – ez megalapozta a keresztény királyságot.`,
    terms: `kalandozások | A magyarok 899–970 közötti hadjáratai Európa különböző részeibe.
színlelt megfutamodás | Könnyűlovas harcmodor: a sereg megfutást színlel, majd a követő ellenséget visszafordulva megtámadja.
augsburgi csata | 955-ös súlyos magyar vereség I. Ottó német királytól, a nyugati kalandozások vége.
Géza fejedelem | 972–997 között uralkodó fejedelem, aki megkezdte a keresztény Európához való csatlakozást.
térítés | Más vallású népek keresztény hitre való megtérítése.`,
    dates: `899 | A kalandozások kezdete (itáliai hadjárat)
933 | A merseburgi vereség
955 | Az augsburgi (Lech-mezei) vereség
970 | Az arkadiopoliszi vereség
973 | Géza követei Quedlinburgban`,
    quiz: `Ki győzte le a magyarokat 955-ben Augsburgnál? | I. Ottó | I. Henrik | Nagy Károly | Szent István
Mi volt a kalandozások fő célja? | zsákmány és adó szerzése | új haza keresése | a kereszténység terjesztése | kereskedelem
Ki hívott térítőket Magyarországra a 10. században? | Géza fejedelem | Árpád | Kurszán | Taksony
Kit vett feleségül Vajk (István)? | Gizella bajor hercegnőt | Adelheidet | Sarolt hercegnőt | Annát`,
    tf: `A színlelt megfutamodás a könnyűlovas harcmodor eleme volt. | I
Az augsburgi vereség után a nyugati kalandozások megszűntek. | I
Géza fejedelem elutasította a keresztény Európával való kapcsolatot. | H`
  } ] }
);
