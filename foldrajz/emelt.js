/* Föci-Pálya – EMELT szint */
COURSE.tracks.push(
{ id: 'foldtortenet-mo', lvl: 'E', ic: '🦕', t: 'Földtörténet és Magyarország természeti földrajza', sub: 'Földtörténeti idők, a Kárpát-medence kialakulása', c1: '#a61e4d', c2: '#faa2c1',
  intro: 'Hogyan alakult ki a Föld felszíne és benne a Kárpát-medence? Emelt szinten a folyamatokat és az összefüggéseket kell érteni.',
  lessons: [
  { t: 'A Föld története', sub: 'Földtörténeti idők és események', ic: '⏳',
    text: `A Föld kb. **4,6 milliárd éve** keletkezett. A földtörténetet **eónokra, idökra, időszakokra** osztjuk. A kőzetek korát **relatív** módon (a rétegek sorrendje, **szintjelző ősmaradványok**) és **abszolút** módon (radioaktív bomlás alapján, pl. urán-ólom, szén-14) határozzuk meg.

## A földtörténet főbb szakaszai
- **Ősidő (archaikum) és előidő (proterozoikum)** – kb. 4600–541 millió éve: a szilárd kéreg, az ősóceán és az első élőlények (kb. 3,5–3,8 milliárd éve) kialakulása; kékbaktériumok fotoszintézise → **oxigéndús légkör**; ősi **pajzsok** (Balti-, Kanadai-pajzs).
- **Óidő (paleozoikum)** – 541–252 millió éve: az élet robbanásszerű fejlődése, a szárazföld meghódítása; **kaledóniai** és **variszkuszi hegységképződés**; a karbon időszak mocsárerdőiből **kőszén**; a végén kialakul a **Pangea**. A perm végén a legnagyobb **tömeges kihalás**.
- **Középidő (mezozoikum)** – 252–66 millió éve: a **dinoszauruszok** kora; a Pangea szétesik, megnyílik az Atlanti-óceán; a **Tethys-óceánban** vastag mészkő- és dolomitrétegek rakódnak le (Dunántúli-középhegység!). A kréta végén aszteroida-becsapódás → kihalás.
- **Újidő (kainozoikum)** – 66 millió évtől: az emlősök kora; az **alpi–himalájai hegységképződés** (Alpok, Kárpátok, Himalája); **Pannon-tenger**, vulkánosság a Kárpát-medencében; a **negyedidőszakban** (kb. 2,6 millió évtől) **jégkorszakok** és megjelenik az **ember**.

## Hegységtípusok kor szerint
- **Röghegység:** idős, lepusztult, majd vetődésekkel kiemelt hegység (pl. Harz, Fekete-erdő, Urál részben, Dunántúli-középhegység rögei).
- **Lánchegység (fiatal gyűrthegység):** az alpi hegységképződésben gyűrődött, magas, meredek (Alpok, Kárpátok, Andok, Himalája).`,
    terms: `relatív kormeghatározás | A kőzetek korának megállapítása egymáshoz viszonyítva (rétegtani sorrend, ősmaradványok).
abszolút kormeghatározás | A kőzetek korának évben megadása radioaktív izotópok bomlása alapján.
szintjelző ősmaradvány | Rövid ideig, de széles területen élt élőlény maradványa, amely a réteg korát jelzi.
pajzs | Ősidőben keletkezett, lepusztult, stabil kéregdarab (pl. Balti-, Kanadai-pajzs).
variszkuszi hegységképződés | Óidő végi hegységképződés, amelynek maradványai a mai röghegységek Európában.
Tethys-óceán | A középidőben Eurázsia és Afrika között húzódó óceán, üledékeiből épültek az Alpok és a Dunántúli-középhegység kőzetei.
alpi–himalájai hegységképződés | Az újidőben zajló hegységképződés (Alpok, Kárpátok, Himalája).
röghegység | Lepusztult, majd vetődések mentén kiemelkedett idős hegység.
lánchegység | Fiatal, magas, gyűrődéssel kialakult hegység.
negyedidőszak | A földtörténet legfiatalabb időszaka (kb. 2,6 millió évtől), a jégkorszakok és az ember kora.`,
    quiz: `Kb. mennyi idős a Föld? | 4,6 milliárd év | 4,6 millió év | 13,8 milliárd év | 460 millió év
Melyik földtörténeti időben éltek a dinoszauruszok? | középidő | óidő | újidő | ősidő
Melyik időszak mocsárerdőiből keletkezett a kőszén nagy része? | karbon | kréta | negyedidőszak | jura
Melyik fiatal lánchegység? | Alpok | Harz | Urál | Skandináv-hegység
Miben rakódtak le a Dunántúli-középhegység mészkő- és dolomitrétegei? | a Tethys-óceánban | a Pannon-tengerben | gleccserek alatt | sivatagban
Mikor jelent meg az ember? | a negyedidőszakban | a középidőben | az óidőben | a karbonban
Melyik módszer abszolút kormeghatározás? | radioaktív izotópok bomlása | rétegek sorrendje | szintjelző ősmaradványok | kőzetek színe`,
    tf: `A Pangea az óidő végére jött létre. | I
A Kárpátok az óidőben keletkezett röghegység. | H | Az újidei alpi hegységképződés során keletkezett lánchegység.
Az oxigéndús légkör a fotoszintetizáló élőlények tevékenységével alakult ki. | I`,
    dates: `66 millió éve | Kihalnak a dinoszauruszok, véget ér a középidő
252 millió éve | Véget ér az óidő, a legnagyobb tömeges kihalás
2,6 millió éve | Kezdődik a negyedidőszak, a jégkorszakok kora`
  },
  { t: 'A Kárpát-medence kialakulása', sub: 'Pannon-tenger, vulkánosság, feltöltődés', ic: '🏔️',
    text: `## Szerkezeti egységek
A Kárpát-medencét a **Kárpátok** (újidei lánchegység) íve, az **Alpok** és a **Dinári-hegység** zárja körül. A medence **aljzata** különböző eredetű **kéregdarabokból (mikrolemezekből)** áll, amelyek az Afrikai- és Eurázsiai-lemez ütközése során kerültek ide.

## A kialakulás fő lépései (újidő)
1. **Süllyedés:** a kéreg kivékonyodott és megsüllyedt (ezért **vékony a kéreg**, nagy a hőáram → **hévizek**!).
2. **Vulkánosság (miocén):** a medence peremén és belsejében heves vulkáni működés – **andezit** vulkánok: **Visegrádi-hegység, Börzsöny, Mátra, Tokaji-hegység**; riolit és tufa a Bükkalján.
3. **Pannon-tenger, majd Pannon-tó:** a medencét elöntő, fokozatosan kiédesedő víz üledékei (agyag, homok) – benne **kőolaj, földgáz**, lignit.
4. **Bazaltvulkánosság (pliocén):** a **Tapolcai-medence tanúhegyei** (Badacsony, Szent György-hegy), Kemenesalja (Ság-hegy), **Tihanyi-félsziget** gejzírkúpjai.
5. **Feltöltődés (negyedidőszak):** a folyók hordalékkal töltik fel a medencét → **Alföld**, **Kisalföld**; a szél **futóhomokot** (Duna–Tisza köze, Nyírség) és **löszt** (Mezőföld, Tolnai-hegyhát) rak le. A jégkorszakban a hegyekben **fagyaprózódás**.

## A Dunántúli-középhegység és az Északi-középhegység összevetése
| Tulajdonság | Dunántúli-középhegység | Északi-középhegység
| Fő kőzet | mészkő, dolomit (üledékes, Tethys) | andezit, riolit (vulkáni), a Bükkben mészkő
| Szerkezet | rögös szerkezet, kiemelt rögök | vulkáni hegységek
| Kincsei | bauxit (Bakony, Vértes – egykor), karsztvíz, mangánérc | ércek (Recsk, Gyöngyösoroszi – egykor), tűzálló kő

## Éghajlati különbségek
Nyugaton **óceáni** hatás (Alpokalja: legcsapadékosabb, 800 mm felett), délen **mediterrán** hatás (Mecsek, Villány: enyhe, napfényes), az Alföld közepén **kontinentális** (500 mm alatt, aszályok, nagy hőingás, legtöbb napsütés: Szeged környéke).`,
    terms: `Kárpát-medence aljzata | A medence mélyén lévő, különböző eredetű kéregdarabokból összeállt alapkőzet.
Pannon-tenger | Az újidőben a Kárpát-medencét elöntő, fokozatosan kiédesedő víz, üledékeiben szénhidrogének keletkeztek.
tanúhegy | A környezeténél ellenállóbb (pl. bazalt) fedőréteg miatt megmaradt hegy, a lepusztult felszín tanúja (Badacsony).
gejzírkúp | Utóvulkáni forrásokból kivált kőzetből épült kúp (Tihanyi-félsziget).
futóhomok | Szél által mozgatott és lerakott homok (Duna–Tisza köze, Nyírség).
bauxit | Az alumíniumgyártás érce; mészkő-dolomit felszínen, trópusi éghajlaton keletkezett mállástermék.
rögös szerkezet | Vetődések mentén kiemelt és süllyedt kéregdarabok mozaikja.`,
    quiz: `Miért vékony a földkéreg a Kárpát-medencében? | mert a kéreg kivékonyodott és megsüllyedt | mert itt vannak a legmagasabb hegyek | mert itt ütköznek a lemezek | mert a Pannon-tenger elmosta
Milyen kőzetből állnak a Tapolcai-medence tanúhegyeinek fedőrétegei? | bazalt | andezit | mészkő | homokkő
Melyik hegység andezit vulkáni eredetű? | Börzsöny | Bakony | Mecsek | Vértes
Mi keletkezett a Pannon-tenger üledékeiben? | kőolaj, földgáz | bauxit | márvány | gránit
Hol van futóhomok Magyarországon? | Duna–Tisza köze, Nyírség | Bakony | Mátra | Zemplén
Melyik tájon van a legtöbb napsütés? | Szeged környéke | Alpokalja | Bükk fennsík | Zemplén
Melyik ércet bányászták egykor a Bakonyban? | bauxit | vasérc | aranyat | rézércet csak`,
    tf: `A Tihanyi-félsziget gejzírkúpjai utóvulkáni működés emlékei. | I
A Dunántúli-középhegység fő kőzete az andezit. | H | Mészkő és dolomit; az andezit az Északi-középhegységre jellemző.
Az Alföld a folyók hordalékából töltődött fel. | I`
  },
  { t: 'Magyarország gazdasága', sub: 'Ágazatok, energia, területi különbségek', ic: '🏭',
    text: `## Gazdasági szerkezet
Magyarország **nyitott, exportorientált** gazdaság, amelyben a **külföldi működőtőke** (multinacionális vállalatok) szerepe nagy. A foglalkoztatottak kb. **2/3-a** a szolgáltatásokban dolgozik.

## Mezőgazdaság
Kedvező adottságok: termékeny talajok (mezőségi talaj, barna erdőtalaj), sok napsütés, síkságok. Hátrány: **aszályok**, öntözés hiánya.
- **Gabona:** kukorica, búza (Alföld, Mezőföld); napraforgó, repce.
- **Kertészet:** gyümölcs (Szabolcs: alma; Kecskemét: barack), zöldség (Szentes: hajtatás geotermikus energiával), **fűszerpaprika** (Kalocsa, Szeged).
- **Szőlő és bor:** 22 borvidék, pl. **Tokaj**, Eger, Villány, Szekszárd, Balaton-felvidék.

## Ipar
- **Járműipar (a legfontosabb exportágazat):** **Győr** (Audi), **Kecskemét** (Mercedes), **Esztergom** (Suzuki), **Szentgotthárd** (Opel), **Debrecen** (BMW); akkumulátorgyárak.
- **Elektronika:** pl. Tatabánya, Székesfehérvár.
- **Vegyipar, gyógyszeripar:** **Százhalombatta** (kőolaj-finomító), **Tiszaújváros** (műanyag), **Kazincbarcika**; gyógyszeripar Budapest és környékén.
- **Élelmiszeripar:** szinte minden megyében.

## Energiagazdálkodás
Az ország energiahordozókban **szegény**: kőolajat és földgázt nagyrészt importálunk (főként Oroszországból, vezetéken). Villamos energia: **Paksi Atomerőmű** (a hazai termelés közel fele), gázerőművek, gyorsan bővülő **napenergia**, kevés vízenergia; a **Mátrai Erőmű** (lignit) szerepe csökken.

## Területi különbségek
- **Budapest és agglomerációja** a legfejlettebb (a GDP kb. 40%-a).
- **Észak-nyugati megyék** (Győr-Moson-Sopron, Vas, Komárom-Esztergom): fejlett ipar, osztrák piac közelsége.
- **Észak-Magyarország és az Észak-Alföld** egyes részei elmaradottak: egykori nehézipar hanyatlása (Miskolc, Ózd), munkanélküliség.
- **Kelet–nyugati lejtő:** a fejlettség általában nyugatról kelet felé csökken.`,
    terms: `exportorientált gazdaság | Olyan gazdaság, amely termelésének jelentős részét külföldön értékesíti.
működőtőke | Külföldi befektetés, amely termelő vállalat létrehozására vagy működtetésére irányul.
multinacionális vállalat | Több országban leányvállalatokkal termelő nagyvállalat.
Paksi Atomerőmű | Magyarország egyetlen atomerőműve, a hazai villamosenergia-termelés közel felét adja.
kelet–nyugati lejtő | Magyarország fejlettségi különbsége: nyugatról kelet felé csökkenő fejlettség.
hungarikum | Kiemelkedő, jellegzetesen magyar érték (pl. tokaji aszú, kalocsai fűszerpaprika).`,
    quiz: `Melyik városban gyárt autót az Audi? | Győr | Kecskemét | Esztergom | Debrecen
Melyik a legfontosabb magyar exportágazat? | járműipar | bányászat | textilipar | hajóépítés
Hol van kőolaj-finomító? | Százhalombatta | Paks | Hévíz | Szentes
Kb. mekkora részét adja Paks a hazai villamosenergia-termelésnek? | közel felét | 5%-át | teljes egészét | egytizedét
Melyik a fűszerpaprika termőterülete? | Kalocsa és Szeged környéke | Tokaj | Nyírség | Bakony
Melyik tájon jellemző az almatermesztés? | Szabolcs (Nyírség) | Bakony | Hortobágy | Zemplén csak
Melyik régió elmaradottabb? | Észak-Magyarország | Győr-Moson-Sopron vármegye | Budapest | Vas vármegye`,
    tf: `Magyarország földgázszükségletének nagy részét importálja. | I
A fejlettség Magyarországon keletről nyugatra csökken. | H | Nyugatról kelet felé csökken.
Debrecenben a BMW épített autógyárat. | I`
  } ] },

{ id: 'europa', lvl: 'E', ic: '🇪🇺', t: 'Európa', sub: 'Az Európai Unió és Európa térségei', c1: '#1864ab', c2: '#74c0fc',
  intro: 'Európa természeti és társadalmi földrajza, az EU működése, és a legfontosabb országok – a középszintű és emelt vizsga állandó témája.',
  lessons: [
  { t: 'Európa természeti földrajza és az EU', sub: 'Tájak, éghajlat, integráció', ic: '🌍',
    text: `## Természeti földrajz
- **Tagolt partvonal:** sok félsziget (Skandináv-, Ibériai-, Appennini-, Balkán-félsziget), sziget (Nagy-Britannia, Izland, Szicília) és beltenger.
- **Felszín:** **Kelet-európai-síkság** (a legnagyobb); **Alpok** (Mont Blanc, 4808 m), **Kárpátok**, **Pireneusok**; a **Kaukázusban** az Elbrusz (5642 m). Röghegységek Közép-Európában (Harz, Cseh-medence peremhegységei).
- **Éghajlat:** nyugaton óceáni (Golf-áramlat), keleten kontinentális, délen mediterrán, északon hideg mérsékelt és sarkköri.
- **Folyók:** **Volga** (Európa leghosszabb folyója, a Kaszpi-tengerbe ömlik), **Duna**, Rajna, Elba, Odera, Visztula, Loire, Rhône.

## Az Európai Unió
**Előzmények:** 1951: Európai Szén- és Acélközösség; **1957: Római szerződés** – Európai Gazdasági Közösség (6 alapító: Franciaország, NSZK, Olaszország, Belgium, Hollandia, Luxemburg). **1992: Maastrichti szerződés** – létrejön az Európai Unió.
**Bővítések:** Magyarország **2004. május 1-jén** csatlakozott (10 új taggal). Az Egyesült Királyság **2020-ban kilépett (Brexit)**. Jelenleg **27 tagállam**.
**A négy szabadság:** az **áruk, a szolgáltatások, a tőke és a személyek** szabad mozgása (egységes belső piac).
- **Schengeni övezet:** belső határellenőrzés nélküli térség (Magyarország 2007 óta tagja).
- **Euró:** közös pénz (1999: számlapénz, 2002: készpénz); Magyarország nem vezette be.
**Intézmények:** Európai Bizottság (Brüsszel), Európai Parlament (Strasbourg, Brüsszel), Európai Unió Tanácsa, Európai Tanács, Európai Unió Bírósága (Luxembourg), Európai Központi Bank (Frankfurt).
**Kohéziós politika:** a fejletlenebb régiók felzárkóztatása az EU közös költségvetéséből (strukturális alapok).`,
    terms: `Római szerződés | 1957-ben aláírt szerződés, amely létrehozta az Európai Gazdasági Közösséget.
Maastrichti szerződés | 1992-ben aláírt szerződés, amely létrehozta az Európai Uniót.
négy szabadság | Az áruk, szolgáltatások, tőke és személyek szabad mozgása az EU belső piacán.
schengeni övezet | Belső határellenőrzés nélküli európai térség.
euróövezet | Az EU-tagállamok közül azok, amelyek közös pénzként az eurót használják.
Brexit | Az Egyesült Királyság kilépése az Európai Unióból (2020).
kohéziós politika | Az EU fejletlenebb régióinak felzárkóztatását segítő támogatási politika.
Volga | Európa leghosszabb folyója, a Kaszpi-tengerbe ömlik.`,
    quiz: `Mikor csatlakozott Magyarország az EU-hoz? | 2004 | 1995 | 2007 | 1989
Melyik NEM tartozik a négy szabadság közé? | a fegyverek szabad mozgása | az áruk szabad mozgása | a tőke szabad mozgása | a személyek szabad mozgása
Melyik Európa leghosszabb folyója? | Volga | Duna | Rajna | Dnyeper
Melyik város az Európai Bizottság székhelye? | Brüsszel | Strasbourg | Luxembourg | Frankfurt
Melyik szerződés hozta létre az EU-t? | Maastrichti | Római | Lisszaboni | Párizsi
Hány tagállama van ma az EU-nak? | 27 | 28 | 25 | 30
Melyik az Alpok legmagasabb csúcsa? | Mont Blanc | Elbrusz | Matterhorn | Zugspitze`,
    tf: `Magyarország az euróövezet tagja. | H | Forintot használ.
Az Egyesült Királyság 2020-ban kilépett az EU-ból. | I
A schengeni övezeten belül nincs rendszeres határellenőrzés. | I`,
    dates: `1951 | Megalakul az Európai Szén- és Acélközösség
1957 | Római szerződés, Európai Gazdasági Közösség
1992 | Maastrichti szerződés, létrejön az Európai Unió
2002 | Bevezetik az euró készpénzt
2004 | Magyarország csatlakozik az EU-hoz
2020 | Az Egyesült Királyság kilép az EU-ból`
  },
  { t: 'Nyugat- és Észak-Európa', sub: 'Németország, Franciaország, Egyesült Királyság, Skandinávia', ic: '🏰',
    text: `## Németország
Az EU **legnépesebb** és **legnagyobb gazdaságú** tagja. Fővárosa **Berlin**. Erős **ipar**: **járműipar** (Wolfsburg – Volkswagen, München – BMW, Stuttgart – Mercedes), gépipar, vegyipar (**Rajna mente**). A **Ruhr-vidék** egykori szén- és acélipari körzete **szerkezetváltáson** ment át (szolgáltatások, kultúra, tudásipar). Pénzügyi központ: **Frankfurt** (Európai Központi Bank). Az ország az **energiaátmenet** élén jár (szél- és napenergia; 2023-ban leállította utolsó atomerőműveit). A **Rajna** Európa legforgalmasabb vízi útja, torkolatánál **Rotterdam** (Hollandia) Európa legnagyobb kikötője.

## Franciaország
Fővárosa **Párizs** – világváros, az ország **központosított** (centralizált) szerkezetének központja. **Mezőgazdasága** az EU-ban a legnagyobb (búza – Párizsi-medence, bor – Bordeaux, Champagne, Burgundia). Az áramtermelés kb. kétharmada **atomenergia**. Fejlett **repülőgépipar** (Toulouse – Airbus), gyorsvasút (**TGV**). A világ egyik legnépszerűbb **turisztikai** célpontja (Párizs, Côte d'Azur, Alpok).

## Egyesült Királyság
Fővárosa **London** – világváros, a világ egyik legnagyobb **pénzügyi központja** (City). Az **első ipari forradalom** hazája. **Északi-tengeri kőolaj és földgáz**. Az iparból mára a **szolgáltatások** (pénzügy, oktatás, kreatív ipar) váltak meghatározóvá. 2020-ban kilépett az EU-ból.

## Észak-Európa (Skandinávia)
- **Norvégia:** fjordok, **kőolaj és földgáz** az Északi-tengerből, **vízenergia** (áramtermelése szinte teljes egészében), halászat (lazactenyésztés). Nem tagja az EU-nak.
- **Svédország:** vasérc (Kiruna), fa- és papíripar, gépipar, járműipar.
- **Finnország:** „ezer tó országa”, tajga → fa- és papíripar, elektronika.
- **Izland:** geotermikus energia és vízenergia, alumíniumkohászat.
Az északi országok magas életszínvonalú **jóléti államok**.`,
    terms: `szerkezetváltás | Egy gazdaság vagy térség hagyományos (pl. nehézipari) ágazatainak leépülése és új ágazatok megjelenése.
Ruhr-vidék | Németország egykori legnagyobb szén- és acélipari körzete, ma szerkezetváltó térség.
Rotterdam | Hollandiai kikötőváros a Rajna torkolatánál, Európa legnagyobb kikötője.
City | London pénzügyi negyede, a világ egyik legnagyobb pénzügyi központja.
centralizált szerkezet | Olyan térszerkezet, amelyben egyetlen központ (főváros) dominál.
jóléti állam | Magas adókkal fejlett szociális, egészségügyi és oktatási rendszert fenntartó állam.
energiaátmenet | A fosszilis energiahordozókról a megújulók felé való áttérés.`,
    quiz: `Melyik város a Volkswagen központja? | Wolfsburg | München | Stuttgart | Hamburg
Melyik Európa legnagyobb kikötője? | Rotterdam | Hamburg | Marseille | Antwerpen
Melyik ország áramtermelésének kb. kétharmada atomenergia? | Franciaország | Németország | Norvégia | Ausztria
Melyik ország állítja elő áramának szinte teljes egészét vízenergiából? | Norvégia | Hollandia | Lengyelország | Dánia
Hol van az Airbus repülőgépgyár központja? | Toulouse | Lyon | Hamburg | Bordeaux
Mi a Ruhr-vidék mai jellemzője? | szerkezetváltáson átesett egykori nehézipari körzet | mezőgazdasági terület | turistaparadicsom tengerparton | sivatag
Melyik ország NEM tagja az EU-nak? | Norvégia | Svédország | Finnország | Dánia`,
    tf: `Az első ipari forradalom Angliában kezdődött. | I
Franciaország gazdasága decentralizált, sok egyenrangú központtal. | H | Erősen Párizs-központú (centralizált).
Svédország Kiruna környékén vasércet bányászik. | I`
  },
  { t: 'Közép-, Dél- és Kelet-Európa', sub: 'Szomszédaink, a mediterrán országok, Oroszország', ic: '🏛️',
    text: `## Szomszédaink
- **Ausztria:** Alpok – **idegenforgalom** (téli sportok), vízenergia; Bécs világváros, nemzetközi szervezetek székhelye.
- **Szlovákia:** gyorsan fejlődő **járműipar** (Pozsony – Volkswagen, Nyitra, Zsolna, Nagyszombat) – egy főre jutó autógyártásban világelső.
- **Románia:** kőolaj, földgáz; Erdély (sok magyar él itt), a Duna-delta (világörökség); fővárosa Bukarest.
- **Szerbia, Horvátország, Szlovénia:** Horvátország – **tengerparti turizmus** (Adria), euróövezet és schengen tagja 2023-tól; Szlovénia – fejlett, kis ország, Koper kikötője.
- **Ukrajna:** termékeny **mezőségi talaj** → gabona, napraforgó („Európa éléskamrája”); Donyec-medence (szén, nehézipar). 2022 óta Oroszország háborút folytat ellene.
- **Lengyelország:** népes (kb. 37 millió), dinamikusan fejlődő gazdaság; **kőszén** (Felső-Sziléziai-medence).
- **Csehország:** gépipar, járműipar (Škoda – Mladá Boleslav), sörfőzés.

## Dél-Európa (mediterrán országok)
- **Olaszország:** gazdag észak (Pó-síkság: Milánó, Torinó – Fiat; ipar, divat) ↔ szegényebb dél (**Mezzogiorno**). Turizmus (Róma, Velence, Firenze).
- **Spanyolország:** turizmus, olajbogyó (első a világon), zöldség-gyümölcs üvegházakban (Almería), járműipar; Madrid, Barcelona.
- **Görögország:** turizmus, hajózás (a világ egyik legnagyobb kereskedelmi flottája), olívaolaj.
- **Portugália:** parafa, bor (portói), turizmus.

## Oroszország
A **legnagyobb területű** ország (kb. 17 millió km²), két kontinensen (az **Urál** a határ). Óriási **nyersanyagkincs**: **földgáz** (Nyugat-Szibéria), **kőolaj**, szén, fa, ércek. Gazdasága nagymértékben a **nyersanyagexportra** épül. Népessége főleg az európai részen él; Moszkva, Szentpétervár. A **Transzszibériai vasút** köti össze Moszkvát Vlagyivosztokkal.`,
    terms: `Mezzogiorno | Olaszország elmaradottabb déli része.
Pó-síkság | Észak-Olaszország iparilag fejlett, termékeny síksága.
Felső-Sziléziai-medence | Lengyelország legfontosabb kőszénbányászati és ipari körzete.
Transzszibériai vasút | A Moszkvát Vlagyivosztokkal összekötő, a világ leghosszabb vasútvonala.
nyersanyag-exportáló gazdaság | Olyan gazdaság, amelynek bevételei főleg nyersanyagok (kőolaj, földgáz) eladásából származnak.
Duna-delta | A Duna torkolatvidéke Romániában, értékes vizes élőhely, világörökség.`,
    quiz: `Melyik ország gyárt egy főre vetítve a legtöbb autót a világon? | Szlovákia | Németország | Japán | Ausztria
Mi a Mezzogiorno? | Olaszország elmaradottabb déli része | egy olasz autómárka | a Pó-síkság | egy tenger
Melyik ország a legnagyobb olívabogyó-termelő? | Spanyolország | Görögország | Olaszország | Törökország
Mi választja el Oroszország európai és ázsiai részét? | Urál | Kaukázus | Volga | Jenyiszej
Melyik a legnagyobb területű ország? | Oroszország | Kanada | Kína | USA
Hol van Lengyelország legfontosabb kőszénmedencéje? | Felső-Szilézia | Pomeránia | Mazúria | Kárpátok
Melyik ország híres a parafa termeléséről? | Portugália | Norvégia | Ukrajna | Csehország`,
    tf: `Horvátország 2023-ban bevezette az eurót. | I
Oroszország gazdasága főleg az elektronikai exportra épül. | H | A nyersanyagexportra (földgáz, kőolaj).
Ukrajna mezőségi talajai miatt fontos gabonatermelő. | I`
  } ] },

{ id: 'kontinensek', lvl: 'E', ic: '🌏', t: 'A Föld nagy térségei', sub: 'Ázsia, Amerika, Afrika, Ausztrália', c1: '#e67700', c2: '#ffd43b',
  intro: 'A világgazdaság erőközpontjai és a fejlődő térségek: Kína, Japán, India, az USA, Latin-Amerika, Afrika és Ausztrália.',
  lessons: [
  { t: 'Ázsia', sub: 'Kína, Japán, India, Délkelet-Ázsia, Közel-Kelet', ic: '🏯',
    text: `## Kína
A világ második legnépesebb országa (kb. 1,4 milliárd fő) és **második legnagyobb gazdasága**. Az 1978-as **reformok** óta (Teng Hsziao-ping) gyors fejlődés: **különleges gazdasági övezetek** a tengerparton (Sencsen), „a **világ gyára**”. A népesség és a gazdaság a **keleti partvidéken** összpontosul (Sanghaj, Peking, Kanton – Gyöngy-folyó deltája), a nyugati belső területek elmaradottak → **regionális különbségek**. Energiaellátás: **kőszén** túlsúlya, de a nap- és szélenergia terén is világelső; Három-szurdok-gát (Jangce) – a világ legnagyobb vízerőműve. Az **egykepolitika** (1979–2015) miatt az idős népesség aránya gyorsan nő.

## Japán
Szigetország a Csendes-óceáni Tűzgyűrűn: **földrengések, cunamik, vulkánok**. Szegény nyersanyagokban, ezért **nyersanyagot importál, késztermékeket exportál**. Világszínvonalú **járműipar** (Toyota), **elektronika**, robotika. A népesség a tengerparti síkságokon, a **Tokió–Oszaka megalopoliszban** zsúfolódik. A világ egyik **legöregebb** társadalma, népessége fogy.

## India
A legnépesebb ország (2023 óta). Monszun éghajlat, mezőgazdaság (rizs, búza, tea, gyapot); a **zöld forradalom** révén önellátó lett gabonából. Ma gyorsan fejlődő **informatikai szolgáltatások** (Bengaluru – „India Szilícium-völgye”), gyógyszeripar. Nagy társadalmi különbségek; sok a szegény.

## Délkelet-Ázsia
Ültetvények (rizs, kaucsuk, olajpálma), az olcsó munkaerő miatt **iparáttelepülés** (Vietnam, Indonézia, Thaiföld, Malajzia); **Szingapúr**: fejlett kikötő- és pénzügyi központ.

## Délnyugat-Ázsia (Közel-Kelet)
Sivatagok, de óriási **kőolaj- és földgázkészletek** a **Perzsa-öböl** térségében (Szaúd-Arábia, Irán, Irak, Kuvait, Egyesült Arab Emírségek, Katar). Az **OPEC** országai. Vízhiány, politikai konfliktusok.`,
    terms: `különleges gazdasági övezet | Kínai tengerparti térség, ahol kedvezményekkel vonzották a külföldi tőkét (pl. Sencsen).
egykepolitika | Kínában 1979–2015 között érvényes szabályozás, amely családonként egy gyermeket engedélyezett.
Három-szurdok-gát | A Jangcén épült gát és a világ legnagyobb vízerőműve.
megalopolisz | Több agglomeráció összenövéséből létrejött városövezet (pl. Tokió–Oszaka).
OPEC | Kőolaj-exportáló országok szervezete.
Perzsa-öböl | A Föld legnagyobb kőolaj- és földgázkészleteit rejtő térség Délnyugat-Ázsiában.`,
    quiz: `Mikor kezdődtek a kínai gazdasági reformok? | 1978 | 1949 | 1989 | 2001
Melyik folyón épült a Három-szurdok-gát? | Jangce | Huangho | Gangesz | Mekong
Miért importál nyersanyagokat Japán? | mert szegény nyersanyagokban | mert túl sok van belőlük | mert olcsóbb az export | mert nincs ipara
Melyik város India informatikai központja? | Bengaluru | Mumbai | Kolkata | Delhi
Melyik térségben vannak a legnagyobb kőolajkészletek? | Perzsa-öböl | Délkelet-Ázsia | Japán | Szibéria északi része
Hol összpontosul Kína népessége és gazdasága? | a keleti partvidéken | Tibetben | a Góbi-sivatagban | Hszincsiangban
Melyik Délkelet-Ázsia fejlett kikötő- és pénzügyi központja? | Szingapúr | Hanoi | Manila | Dakka`,
    tf: `Japán a Csendes-óceáni Tűzgyűrűn fekszik. | I
Kínában ma is az egykepolitika van érvényben. | H | 2015-ben eltörölték.
India a zöld forradalom révén gabonából önellátóvá vált. | I`,
    dates: `1978 | Kínában megkezdődnek a gazdasági reformok
1960 | Megalakul az OPEC
2015 | Kína eltörli az egykepolitikát`
  },
  { t: 'Amerika', sub: 'USA, Kanada, Latin-Amerika', ic: '🗽',
    text: `## Amerikai Egyesült Államok
A világ **legnagyobb gazdasága**, kb. 335 millió lakossal. Kedvező adottságok: hatalmas terület, változatos éghajlat, nyersanyagok, nagy belső piac, bevándorlás, innováció.
**Gazdasági körzetek:**
- **Északkelet (Manufacturing Belt)**: az egykori ipari öv (Chicago, Detroit – autóipar, Pittsburgh – acél) – szerkezetváltás, „rozsdaövezet”; a **Boston–Washington megalopolisz** (New York – világváros, Wall Street).
- **Napfényövezet (Sun Belt)**: déli és nyugati államok, ahol új iparágak települtek: **Kalifornia – Szilícium-völgy** (informatika), Seattle (repülőgépgyártás, informatika), Texas (kőolaj, vegyipar, űripar – Houston).
- **Mezőgazdasági övezetek (beltek):** **kukoricaöv** (Corn Belt), búzaöv (Préri), gyapotöv a délen, tejgazdasági öv az északkeleten; magasan gépesített, nagy farmok.
A dollár a világ legfontosabb **tartalékvalutája**; a palagáz- és palaolaj-kitermelés révén a világ legnagyobb kőolaj- és földgáztermelője.

## Kanada
Második legnagyobb területű ország, gyér népesség (az USA-határ mentén él a többség). Nyersanyagok (kőolaj – olajhomok, Alberta; ércek), erdő, vízenergia, gabona (préri).

## Latin-Amerika
- Spanyol és portugál gyarmatosítás nyomai (nyelv, vallás); nagy társadalmi különbségek, gyors városodás, **favellák**.
- **Brazília:** a legnagyobb ország, feltörekvő gazdaság; kávé, szója, cukornád (**bioetanol**), vasérc; az **amazóniai esőerdő irtása** súlyos környezeti probléma.
- **Mexikó:** kőolaj, az USA közelsége miatt összeszerelő üzemek (maquiladora).
- **Chile:** rézérc (a világ legnagyobb termelője), lítium; **Argentína:** pampa – gabona, marhatartás; **Venezuela:** kőolaj.`,
    terms: `Manufacturing Belt | Az USA északkeleti, egykori ipari öve (rozsdaövezet).
Napfényövezet (Sun Belt) | Az USA déli és nyugati, új iparágakkal gyorsan fejlődő államai.
Szilícium-völgy | Kalifornia informatikai és csúcstechnológiai központja.
kukoricaöv (Corn Belt) | Az USA középnyugati, kukoricatermesztő és állattartó mezőgazdasági övezete.
tartalékvaluta | A nemzetközi kereskedelemben és a jegybankok tartalékaiban használt erős pénznem (pl. dollár).
bioetanol | Növényekből (pl. cukornád, kukorica) előállított üzemanyag.
maquiladora | Mexikói, főként az USA-határ közelében működő összeszerelő üzem.`,
    quiz: `Hol van a Szilícium-völgy? | Kalifornia | Texas | New York | Florida
Melyik ország a legnagyobb rézérctermelő? | Chile | Brazília | Kanada | Mexikó
Mi a Manufacturing Belt? | az USA egykori északkeleti ipari öve | egy mezőgazdasági övezet | Kalifornia neve | egy kanadai tartomány
Miből állít elő Brazília bioetanolt? | cukornád | kőolaj | kávé | vasérc
Melyik város a Napfényövezet kőolaj- és űripari központja? | Houston | Detroit | Pittsburgh | Boston
Mi az amazóniai esőerdő legnagyobb fenyegetése? | erdőirtás | túl sok csapadék | lehűlés | jégkorszak
Hol él Kanada népességének többsége? | az USA-határ mentén | a sarkvidéken | a Sziklás-hegységben | a Hudson-öböl partján`,
    tf: `Detroit az autóipar egykori központja. | I
Az USA mezőgazdasága kis, kézi munkás gazdaságokra épül. | H | Nagy, magasan gépesített farmokra.
Argentína pampáin jelentős a gabonatermesztés és a marhatartás. | I`
  },
  { t: 'Afrika és Ausztrália', sub: 'Fejlődési gondok, nyersanyagok, Óceánia', ic: '🦘',
    text: `## Afrika
**Természeti földrajz:** a kontinens nagy része a forró övezetben fekszik: **egyenlítői esőerdő** (Kongó-medence), **szavanna**, **Szahara**, mediterrán peremek. Folyók: **Nílus**, Kongó, Niger. **Kelet-afrikai-árokrendszer** (Kilimandzsáró – 5895 m, Viktória-tó, Tanganyika-tó).

**Társadalmi jellemzők:**
- A legtöbb ország a 20. század közepén (főleg 1960 körül) vált függetlenné; a gyarmati határok sokszor etnikai konfliktusokat okoznak.
- A **leggyorsabban növő népesség** (népességrobbanás), fiatal korfa; gyors városodás (Lagos, Kinshasa, Kairó).
- A gazdaság sokszor **egy-két exporttermékre** (nyersanyag vagy ültetvényes termék) épül → kiszolgáltatottság a világpiaci áraknak.
- Gondok: szegénység, éhezés, járványok, **elsivatagosodás** (Száhel), politikai instabilitás, eladósodás.
**Nyersanyagok:** kőolaj (Nigéria, Algéria, Líbia, Angola), arany, gyémánt, platina (**Dél-afrikai Köztársaság**), réz, kobalt (Kongói Demokratikus Köztársaság – az akkumulátorgyártás fontos nyersanyaga), foszfát (Marokkó).
**Észak-Afrika:** arab, iszlám kultúra; **Egyiptom** – a népesség a **Nílus völgyében és deltájában** él; **Asszuáni-gát**, Szuezi-csatorna, turizmus.
**Dél-afrikai Köztársaság:** a kontinens legfejlettebb gazdasága; bányászat, ipar.

## Ausztrália és Óceánia
- **Ausztrália:** a legkisebb kontinens, a legszárazabb lakott kontinens (belsejében sivatagok); a népesség a délkeleti partvidéken él (Sydney, Melbourne). Fejlett ország: hatalmas **nyersanyagexport** (vasérc, kőszén, bauxit, arany, lítium), **juhtenyésztés** (gyapjú), búza. Egyedülálló élővilág (erszényesek: kenguru, koala). **Nagy-korallzátony** – a világ legnagyobb korallzátonya, a felmelegedés veszélyezteti.
- **Új-Zéland:** vulkánok, gejzírek, gleccserek; juh- és szarvasmarha-tenyésztés, turizmus.`,
    terms: `Kelet-afrikai-árokrendszer | Kelet-Afrikán végighúzódó hasadékvölgy-rendszer, távolodó lemezszegély.
egytermékes gazdaság | Olyan gazdaság, amelynek exportja egy-két termékre (nyersanyag, ültetvényes termény) épül.
Száhel-öv | A Szahara déli peremén húzódó félszáraz terület, ahol erős az elsivatagosodás.
Asszuáni-gát | A Níluson épült nagy gát és víztározó Egyiptomban.
kobalt | Az akkumulátorgyártás fontos nyersanyaga, főleg a Kongói DK bányássza.
Nagy-korallzátony | Ausztrália északkeleti partjai mentén húzódó, a világ legnagyobb korallzátonya.
erszényesek | Főként Ausztráliában élő emlőscsoport, kicsinyeiket erszényben nevelik (kenguru, koala).`,
    quiz: `Melyik Afrika legmagasabb hegye? | Kilimandzsáró | Atlasz | Kenya-hegy | Drakensberg
Hol él Egyiptom népességének nagy része? | a Nílus völgyében és deltájában | a Szaharában | a Vörös-tenger partján egyenletesen | a Sínai-félszigeten
Melyik ország a kontinens legfejlettebb gazdasága? | Dél-afrikai Köztársaság | Csád | Szomália | Niger
Melyik a legkisebb kontinens? | Ausztrália | Európa | Antarktisz | Dél-Amerika
Melyik nyersanyagot bányássza főleg a Kongói DK, ami az akkumulátorokhoz kell? | kobalt | bauxit | kőszén | urán
Miért kiszolgáltatottak sok afrikai ország gazdaságai? | egy-két exporttermékre épülnek | túl sok iparáguk van | nincs nyersanyaguk | túl hideg az éghajlat
Hol él Ausztrália népességének többsége? | a délkeleti partvidéken | a belső sivatagban | a Nagy-korallzátonyon | Tasmániában`,
    tf: `Afrika népessége növekszik a leggyorsabban a kontinensek közül. | I
Ausztrália belseje csapadékos esőerdő. | H | Nagyrészt sivatag és félsivatag.
A Kelet-afrikai-árokrendszer távolodó lemezszegély. | I`,
    dates: `1960 | „Afrika éve”: számos afrikai gyarmat függetlenné válik
1970 | Elkészül az Asszuáni-gát`
  } ] },

{ id: 'globalis', lvl: 'E', ic: '🌡️', t: 'Globális kihívások', sub: 'Éghajlatváltozás, környezetvédelem, globalizáció', c1: '#495057', c2: '#ced4da',
  intro: 'Az emelt szintű esszék kedvelt témái: hogyan hat az ember a Földre, és hogyan kapcsolódik össze a világ?',
  lessons: [
  { t: 'Az éghajlatváltozás', sub: 'Okok, következmények, nemzetközi egyezmények', ic: '🔥',
    text: `## Az okok
Az ipari forradalom óta a légkör **szén-dioxid**-koncentrációja kb. 280 ppm-ről **420 ppm fölé** nőtt. Fő források: a **fosszilis energiahordozók elégetése** (energiatermelés, közlekedés, ipar), az **erdőirtás**, a mezőgazdaság (**metán** – rizsföldek, kérődző állatok). Az erősödő **üvegházhatás** miatt a Föld átlaghőmérséklete már kb. **1,1–1,3 °C-kal** magasabb, mint az ipari forradalom előtt.

## A következmények
- **Olvadó gleccserek és jégtakarók**, fogyó tengeri jég az Északi-sarkvidéken.
- **Tengerszint-emelkedés** (a víz hőtágulása és a szárazföldi jég olvadása miatt) → veszélyben a tengerparti alföldek és szigetek (Banglades, Hollandia, Maldív-szigetek).
- Gyakoribb **szélsőséges időjárás**: hőhullámok, aszályok, heves esőzések, erdőtüzek.
- Az **övezetek eltolódása**, fajok kihalása; **korallfehéredés** (Nagy-korallzátony).
- **Óceánok savasodása** (a víz több CO₂-t nyel el).
- **Klímamenekültek**, élelmezési gondok.
- **Magyarországon:** több hőségnap, gyakoribb aszály (Duna–Tisza köze: **homokhátsági vízhiány**), heves zivatarok, a kártevők és allergén növények (parlagfű) terjedése.

## Válaszok
- **Mérséklés (mitigáció):** a kibocsátás csökkentése – megújuló energia, energiahatékonyság, elektromos közlekedés, erdőtelepítés.
- **Alkalmazkodás (adaptáció):** gátak, öntözés, szárazságtűrő fajták, hőségriasztás.
**Nemzetközi egyezmények:**
- **1992 – Rio de Janeiro:** ENSZ Környezet és Fejlődés Konferencia, **fenntartható fejlődés**, éghajlatvédelmi keretegyezmény.
- **1997 – Kiotói jegyzőkönyv:** a fejlett országok kibocsátás-csökkentési vállalásai.
- **2015 – Párizsi megállapodás:** cél a felmelegedést **jóval 2 °C alatt**, lehetőleg **1,5 °C-on** tartani.
- Az EU célja a **karbonsemlegesség 2050-re**.`,
    terms: `éghajlatváltozás | A Föld éghajlatának hosszú távú megváltozása, ma főként az emberi üvegházgáz-kibocsátás miatt.
globális felmelegedés | A Föld átlaghőmérsékletének emelkedése az erősödő üvegházhatás miatt.
tengerszint-emelkedés | A tengervíz hőtágulása és a szárazföldi jég olvadása miatti vízszintnövekedés.
óceánok savasodása | A tengervíz pH-jának csökkenése a több elnyelt szén-dioxid miatt.
mitigáció | Az éghajlatváltozás mérséklése a kibocsátás csökkentésével.
adaptáció | Alkalmazkodás az éghajlatváltozás már elkerülhetetlen hatásaihoz.
Párizsi megállapodás | 2015-ös egyezmény: a felmelegedés jóval 2 °C alatt, lehetőleg 1,5 °C-on tartása.
karbonsemlegesség | A nettó üvegházgáz-kibocsátás nullára csökkentése.
fenntartható fejlődés | Olyan fejlődés, amely kielégíti a jelen szükségleteit anélkül, hogy veszélyeztetné a jövő nemzedékekét.`,
    quiz: `Mi a légköri szén-dioxid legnagyobb emberi forrása? | fosszilis energiahordozók elégetése | vulkánkitörések | óceánok párolgása | atomerőművek
Melyik egyezmény célja a felmelegedés 1,5 °C-on tartása? | Párizsi megállapodás | Kiotói jegyzőkönyv | Római szerződés | Montreali jegyzőkönyv
Mi okozza a tengerszint emelkedését? | hőtágulás és a szárazföldi jég olvadása | a tengeri jég olvadása egyedül | több csapadék | földrengések
Melyik az adaptáció példája? | szárazságtűrő fajták termesztése | szénerőmű bezárása | napelemek telepítése | elektromos autó
Hol tartották 1992-ben az ENSZ környezetvédelmi konferenciáját? | Rio de Janeiro | Kiotó | Párizs | Stockholm
Melyik ország különösen veszélyeztetett a tengerszint-emelkedés miatt? | Banglades | Svájc | Mongólia | Magyarország
Melyik gáz forrása a rizsföld és a kérődző állatok? | metán | ózon | nitrogén | oxigén`,
    tf: `A Föld átlaghőmérséklete már több mint 1 °C-kal magasabb, mint az ipari forradalom előtt. | I
Az úszó tengeri jég olvadása jelentősen emeli a tengerszintet. | H | Az úszó jég olvadása alig hat a szintre; a szárazföldi jég és a hőtágulás a fő ok.
Az EU célja, hogy 2050-re karbonsemleges legyen. | I`,
    dates: `1992 | Riói ENSZ Környezet és Fejlődés Konferencia
1997 | Kiotói jegyzőkönyv
2015 | Párizsi éghajlatvédelmi megállapodás`
  },
  { t: 'Környezeti problémák', sub: 'Levegő, víz, talaj, élővilág, hulladék', ic: '♻️',
    text: `## A levegő szennyezése
- **Szmog:** **londoni (téli) szmog** – füst, korom, kén-dioxid, ködös, hideg időben; **Los Angeles-i (nyári, fotokémiai) szmog** – a gépjárművek kipufogógázaiból napfény hatására, ózon keletkezik.
- **Savas eső:** a kén-dioxid és a nitrogén-oxidok vízzel savakat képeznek → erdőpusztulás, tavak elsavanyodása, épületek károsodása.
- **Az ózonréteg elvékonyodása:** a **freonok** (CFC-gázok) bontják a sztratoszférikus ózont (**ózonlyuk** az Antarktisz felett). A **Montreali jegyzőkönyv (1987)** betiltotta a freonokat – az ózonréteg lassan regenerálódik: sikeres nemzetközi összefogás.
- **Szálló por (PM10, PM2,5):** fűtés, közlekedés – egészségügyi kockázat (Magyarországon télen gyakori).

## A vizek szennyezése és a vízhiány
- **Eutrofizáció:** a mezőgazdaságból bemosódó műtrágya (nitrát, foszfát) és a szennyvíz miatt elszaporodnak az algák → oxigénhiány, halpusztulás (pl. a Balaton egykori problémája, Kis-Balaton védőrendszer).
- **Tengeri szennyezés:** olajkatasztrófák, **műanyag hulladék** (óceáni szemétszigetek, mikroműanyag).
- **Vízhiány:** az **Aral-tó kiszáradása** – a tóba ömlő folyók (Amu-darja, Szir-darja) vizét gyapotföldek öntözésére vezették el → a tó nagy része eltűnt, sós porviharok, egészségügyi problémák.
- **Magyarország:** 2000-ben a **tiszai ciánszennyezés** (romániai aranybánya), 2010-ben a **kolontári vörösiszap-katasztrófa**.

## Talaj és élővilág
- **Talajpusztulás:** erózió (erdőirtás, rossz művelés), **szikesedés** (helytelen öntözés), **elsivatagosodás**.
- **Erdőirtás:** az esőerdők pusztulása (Amazónia, Indonézia – olajpálma) → fajok kihalása, CO₂-kibocsátás, a vízháztartás romlása.
- **Biológiai sokféleség csökkenése** – élőhelyek pusztulása, idegenhonos invazív fajok (pl. parlagfű, selyemkóró).

## Hulladékgazdálkodás
Megelőzés → újrahasználat → **újrahasznosítás (szelektív gyűjtés)** → energetikai hasznosítás → lerakás. **Körforgásos gazdaság:** a termékek és anyagok minél tovább használatban maradnak.`,
    terms: `londoni szmog | Téli, füstből, koromból és kén-dioxidból álló szennyezett, ködös levegő.
fotokémiai szmog | Nyári, a kipufogógázokból napfény hatására keletkező, ózontartalmú szmog (Los Angeles-típusú).
savas eső | Kén-dioxid és nitrogén-oxidok vízzel képzett savait tartalmazó csapadék.
ózonlyuk | Az ózonréteg erős elvékonyodása az Antarktisz felett, főként a freonok miatt.
Montreali jegyzőkönyv | 1987-es egyezmény az ózonréteget károsító anyagok (freonok) betiltásáról.
eutrofizáció | A vizek tápanyagdúsulása, amely algásodáshoz és oxigénhiányhoz vezet.
Aral-tó kiszáradása | A Közép-ázsiai tó zsugorodása, mert befolyóinak vizét öntözésre használták.
szikesedés | A talaj sótartalmának növekedése, gyakran helytelen öntözés miatt.
körforgásos gazdaság | Olyan gazdasági modell, amelyben az anyagok és termékek minél tovább használatban maradnak.`,
    quiz: `Mi bontja a sztratoszféra ózonrétegét? | freonok | szén-dioxid | oxigén | vízgőz
Melyik egyezmény tiltotta be a freonokat? | Montreali jegyzőkönyv | Kiotói jegyzőkönyv | Párizsi megállapodás | Római szerződés
Mi az eutrofizáció következménye? | algásodás, oxigénhiány | a víz kitisztulása | a vízszint emelkedése | a víz elsavasodása csak
Miért száradt ki az Aral-tó? | befolyóinak vizét öntözésre vezették el | vulkánkitörés miatt | túl sok csapadék miatt | földrengés miatt
Melyik szennyezőanyagok okozzák a savas esőt? | kén-dioxid és nitrogén-oxidok | szén-dioxid és metán | ózon és oxigén | freonok
Mikor történt a kolontári vörösiszap-katasztrófa? | 2010 | 2000 | 1986 | 2020
Melyik a nyári, fotokémiai szmog fő forrása? | gépjárművek kipufogógáza | széntüzelés | vulkánok | erdőtüzek`,
    tf: `Az ózonréteg a Montreali jegyzőkönyv óta lassan regenerálódik. | I
A londoni szmog nyáron, erős napsütésben alakul ki. | H | Télen, ködös, hideg időben.
A szelektív hulladékgyűjtés az újrahasznosítást segíti. | I`,
    dates: `1987 | Montreali jegyzőkönyv az ózonréteg védelméről
2000 | Ciánszennyezés a Tiszán
2010 | Kolontári vörösiszap-katasztrófa`
  },
  { t: 'Globalizáció és világgazdaság', sub: 'Multinacionális vállalatok, kereskedelem, pénzügyek', ic: '🌐',
    text: `## A globalizáció
A világ gazdasági, társadalmi és kulturális **összekapcsolódása**. Hajtóerői: a közlekedés és a **távközlés (internet)** fejlődése, a kereskedelmi korlátok lebontása, a **tőke szabad áramlása**.

## Multinacionális (transznacionális) vállalatok
Több országban működő nagyvállalatok (pl. Apple, Toyota, Volkswagen, Shell). A termelést oda telepítik, ahol a legkedvezőbb (olcsó munkaerő, alacsony adók, piac közelsége) → a termékek **globális értékláncokban** készülnek (tervezés az USA-ban, alkatrészek Ázsiában, összeszerelés pl. Kínában). Előnyük: munkahelyek, tőke, technológia; hátrányuk: kiszolgáltatottság, profit kiáramlása.

## A világkereskedelem és szervezetei
- **WTO (Kereskedelmi Világszervezet):** a szabadkereskedelem előmozdítása.
- **Regionális integrációk:** **EU**, **USMCA** (USA–Mexikó–Kanada, a NAFTA utódja), **ASEAN** (Délkelet-Ázsia), **MERCOSUR** (Dél-Amerika).
- A **legnagyobb kereskedő országok:** Kína (legnagyobb exportőr), USA, Németország.

## Nemzetközi pénzügyek
- **IMF (Nemzetközi Valutaalap):** a pénzügyi stabilitásért felel, válságban lévő országoknak hitelez.
- **Világbank:** fejlesztési hitelek a fejlődő országoknak.
- **Tőzsde:** értékpapírok (részvények, kötvények) adásvételének helyszíne (New York – Wall Street, London, Tokió).
- **Eladósodás:** sok fejlődő ország adósságterhe gátolja a fejlődést.
- **Pénzügyi válságok** gyorsan terjednek a világon (pl. **2008-as világgazdasági válság**, amely az amerikai jelzálogpiacról indult).
- **Jegybank:** a pénz kibocsátója, a kamatlábbal az inflációt szabályozza (Magyar Nemzeti Bank, Európai Központi Bank).

## A globalizáció hatásai
**Előnyök:** gyorsabb gazdasági növekedés, olcsóbb termékek, információáramlás, kulturális kapcsolatok. **Hátrányok:** a különbségek nőnek gazdag és szegény között, kulturális egységesedés, környezeti terhelés (szállítás), válságok gyors terjedése. A **glokalizáció**: globális termék helyi igényekhez igazítva.`,
    terms: `globalizáció | A világ gazdasági, társadalmi és kulturális összekapcsolódásának folyamata.
transznacionális vállalat | Több országban termelő és értékesítő nagyvállalat.
globális értéklánc | Egy termék előállításának több országra szétosztott lépései.
WTO | Kereskedelmi Világszervezet, a szabadkereskedelem előmozdítója.
IMF | Nemzetközi Valutaalap; a pénzügyi stabilitásért felel, válságban lévő országoknak hitelez.
Világbank | Fejlesztési hiteleket nyújtó nemzetközi pénzintézet.
tőzsde | Értékpapírok adásvételének szervezett piaca.
jegybank | Az ország pénzkibocsátó bankja, amely a kamatlábbal szabályozza az inflációt.
infláció | Az általános árszínvonal emelkedése, a pénz vásárlóértékének csökkenése.
glokalizáció | Globális termékek, szolgáltatások helyi igényekhez igazítása.`,
    quiz: `Melyik szervezet hitelez a pénzügyi válságban lévő országoknak? | IMF | WTO | ASEAN | OPEC
Melyik dél-amerikai integráció? | MERCOSUR | ASEAN | USMCA | EU
Honnan indult a 2008-as világgazdasági válság? | az amerikai jelzálogpiacról | a kínai tőzsdéről | az olajárak zuhanásából | az EU-ból
Melyik ország a legnagyobb exportőr? | Kína | Japán | Franciaország | Brazília
Mi a jegybank egyik fő eszköze az infláció szabályozására? | a kamatláb | az adók | a vámok | a bérek
Mi a glokalizáció? | globális termék helyi igényekhez igazítása | a globalizáció tilalma | a helyi termékek exportja | egy multinacionális vállalat neve
Melyik a globalizáció egyik hátránya? | nőnek a különbségek gazdag és szegény között | olcsóbb termékek | gyorsabb információáramlás | kulturális kapcsolatok`,
    tf: `A WTO a szabadkereskedelem előmozdításával foglalkozik. | I
A transznacionális vállalatok csak egy országban termelnek. | H | Több országban termelnek.
Az USMCA a NAFTA utódja. | I`,
    dates: `1995 | Megalakul a Kereskedelmi Világszervezet (WTO)
2008 | Kitör a világgazdasági válság`
  } ] }
);
