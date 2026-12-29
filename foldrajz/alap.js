/* Föci-Pálya – ALAP szint */
COURSE.tracks.push(
{ id: 'fold-urben', lvl: 'A', ic: '🪐', t: 'A Föld a világegyetemben', sub: 'Naprendszer, a Föld alakja és mozgásai', c1: '#2f9e44', c2: '#8ce99a',
  intro: 'Hol van a Föld a világegyetemben, milyen alakú, és hogyan mozog? Ezekből fakad a nappalok, éjszakák és az évszakok váltakozása.',
  lessons: [
  { t: 'A Naprendszer', sub: 'A Nap és bolygói', ic: '☀️',
    text: `A **Naprendszer** középpontjában a **Nap** áll: egy közepes méretű, sárga csillag, amely a Naprendszer tömegének kb. 99,8%-át adja. A Nap energiáját a belsejében zajló **magfúzió** termeli: hidrogénből hélium keletkezik.

## A bolygók
A Nap körül nyolc bolygó kering, a Naptól kifelé haladva:
**Merkúr, Vénusz, Föld, Mars** – ezek a **kőzetbolygók** (Föld típusú bolygók): kicsik, nagy sűrűségűek, szilárd felszínűek.
**Jupiter, Szaturnusz, Uránusz, Neptunusz** – ezek az **óriásbolygók** (Jupiter típusú bolygók): nagyok, kis sűrűségűek, főként gázokból (hidrogén, hélium) és jégből állnak, sok holdjuk és gyűrűjük van.

## A Naprendszer kisebb égitestjei
- **Holdak:** bolygók körül keringő égitestek. A Föld egyetlen természetes kísérője a **Hold**.
- **Kisbolygók (aszteroidák):** főként a Mars és a Jupiter pályája között, a **kisbolygóövben**.
- **Üstökösök:** jégből és porból álló égitestek; a Nap közelében csóvát növesztenek.
- **Meteorok:** a légkörbe belépő, ott felizzó kis testek („hullócsillag”). Ha egy darabjuk eléri a felszínt: **meteorit**.

> Bolygó: a Nap körül kering, gömb alakú, és kitisztította a pályája környezetét. A **Plútó** ezért 2006 óta **törpebolygó**.

## Távolságok
A Föld közepes távolsága a Naptól kb. **150 millió km** – ez a **csillagászati egység (CSE)**. A fény ezt kb. 8 perc 20 másodperc alatt teszi meg. A csillagok közötti távolságot **fényévben** mérjük: ennyi utat tesz meg a fény egy év alatt.`,
    terms: `Naprendszer | A Napból és a körülötte keringő bolygókból, holdakból, kisbolygókból, üstökösökből álló rendszer.
csillag | Saját fénnyel rendelkező, belsejében magfúzióval energiát termelő gázgömb (pl. a Nap).
bolygó | Csillag körül keringő, gömb alakú, saját fénnyel nem rendelkező égitest, amely kitisztította pályája környezetét.
kőzetbolygók | Merkúr, Vénusz, Föld, Mars: kicsi, nagy sűrűségű, szilárd felszínű bolygók.
óriásbolygók | Jupiter, Szaturnusz, Uránusz, Neptunusz: nagy, kis sűrűségű, gázokból és jégből álló bolygók.
kisbolygóöv | A Mars és a Jupiter pályája közötti terület, ahol a legtöbb kisbolygó kering.
üstökös | Jégből és porból álló kis égitest, amely a Nap közelében csóvát fejleszt.
meteorit | A légkörön áthaladva a földfelszínt elérő kőzet- vagy fémdarab.
csillagászati egység | A Föld közepes Nap-távolsága, kb. 150 millió km.
fényév | Az a távolság, amelyet a fény egy év alatt megtesz (kb. 9,5 billió km).`,
    quiz: `Melyik bolygó a Naphoz legközelebbi? | Merkúr | Vénusz | Mars | Neptunusz
Melyik kőzetbolygó? | Mars | Jupiter | Szaturnusz | Uránusz
Hol található a kisbolygóöv? | a Mars és a Jupiter pályája között | a Föld és a Mars között | a Neptunuszon túl | a Nap és a Merkúr között
Mi termeli a Nap energiáját? | magfúzió | égés | radioaktív bomlás | súrlódás
Mekkora a csillagászati egység? | kb. 150 millió km | kb. 384 ezer km | kb. 1 fényév | kb. 40 ezer km
Mi a Plútó besorolása 2006 óta? | törpebolygó | kisbolygó | üstökös | óriásbolygó
Mit mér a fényév? | távolságot | időt | fényességet | sebességet`,
    tf: `A Jupiter a legnagyobb bolygó a Naprendszerben. | I
A meteorit a légkörben teljesen elégő kis test. | H | Az a meteor; ami a felszínt eléri, az a meteorit.
A Hold saját fénnyel világít. | H | A Nap fényét veri vissza.`,
    dates: `1543 | Kopernikusz kiadja a napközéppontú világképet leíró művét
1610 | Galilei távcsővel felfedezi a Jupiter négy nagy holdját
2006 | A Plútót törpebolygóvá minősítik át`
  },
  { t: 'A Föld alakja és a fokhálózat', sub: 'Szélesség, hosszúság, helymeghatározás', ic: '🌐',
    text: `A Föld nem tökéletes gömb: a forgás miatt a sarkoknál kissé lapult, az Egyenlítőnél kidudorodik. Ez a forgási ellipszoid; a valódi, szabálytalan alak neve **geoid**. A mindennapi számításokhoz gömbnek tekintjük, sugara kb. **6370 km**, az Egyenlítő hossza kb. **40 000 km**.

## A fokhálózat
A Föld felszínén egy pont helyét két szögadattal adjuk meg.
- **Szélességi körök:** az Egyenlítővel párhuzamos körök. A **földrajzi szélesség** az Egyenlítőtől északra vagy délre mért szögtávolság, **0°-tól 90°-ig** (É vagy D). Az Egyenlítő a 0°, a sarkpontok 90°-on vannak.
- **Hosszúsági körök (délkörök):** a két sarkot összekötő félkörök. A **földrajzi hosszúság** a **kezdő délkörtől** (Greenwich, London) keletre vagy nyugatra mért szög, **0°-tól 180°-ig** (K vagy Ny).

## Nevezetes szélességi körök
- **Egyenlítő** – 0°
- **Ráktérítő** (É 23,5°) és **Baktérítő** (D 23,5°): itt delel a Nap a nyári, illetve a téli napfordulón merőlegesen.
- **Északi és déli sarkkör** (66,5°): ezeken túl van **sarki nappal** és **sarki éjszaka**.

> Budapest kb. **é. sz. 47,5°** és **k. h. 19°** körül fekszik.

## Égtájak és tájékozódás
Fő égtájak: **észak, kelet, dél, nyugat**. A térképek általában északra tájoltak. Terepen az **iránytű** mágnestűje a mágneses északi pólus felé mutat, amely nem esik pontosan egybe a földrajzi északi sarkkal. Éjszaka a **Sarkcsillag** jelzi az északi irányt.`,
    terms: `geoid | A Föld valódi, szabálytalan alakja (a nyugalmi tengerszint kiterjesztése a szárazföldek alá).
fokhálózat | A szélességi és hosszúsági körök hálózata, amellyel a földfelszíni pontok helye megadható.
szélességi kör | Az Egyenlítővel párhuzamos kör a földgömbön.
földrajzi szélesség | Egy pont Egyenlítőtől mért szögtávolsága északra vagy délre (0–90°).
hosszúsági kör | A két sarkpontot összekötő félkör (délkör).
földrajzi hosszúság | Egy pont kezdő délkörtől mért szögtávolsága keletre vagy nyugatra (0–180°).
kezdő délkör | A londoni Greenwichen áthaladó 0°-os hosszúsági kör.
térítők | A Ráktérítő (é. sz. 23,5°) és a Baktérítő (d. sz. 23,5°): itt delelhet a Nap legdélebbi/legészakibb helyzetben merőlegesen.
sarkkörök | A 66,5°-os szélességi körök; ezeken túl előfordul sarki nappal és sarki éjszaka.`,
    quiz: `Mekkora a földrajzi szélesség legnagyobb értéke? | 90° | 180° | 360° | 66,5°
Melyik városon halad át a kezdő délkör? | Greenwich (London) | Párizs | Róma | Budapest
Hol van a Ráktérítő? | é. sz. 23,5°-on | d. sz. 23,5°-on | é. sz. 66,5°-on | az Egyenlítőn
Mi a földrajzi szélessége az Egyenlítőnek? | 0° | 90° | 23,5° | 180°
Kb. mekkora az Egyenlítő hossza? | 40 000 km | 6370 km | 12 700 km | 150 millió km
Melyik félgömbön van Budapest? | északi és keleti | déli és keleti | északi és nyugati | déli és nyugati`,
    tf: `A Föld tökéletes gömb alakú. | H | A sarkoknál lapult forgási ellipszoid, valódi alakja a geoid.
A földrajzi hosszúság 0°-tól 180°-ig terjed kelet és nyugat felé. | I
A sarkkörökön túl előfordulhat, hogy a Nap egész nap nem nyugszik le. | I`
  },
  { t: 'A Föld forgása és keringése', sub: 'Napszakok, évszakok, időzónák', ic: '🔄',
    text: `## A tengely körüli forgás
A Föld nyugatról keletre forog a tengelye körül; egy teljes fordulat kb. **24 óra** (csillagnap: 23 óra 56 perc). Következményei:
- a **nappalok és éjszakák váltakozása**;
- a Nap látszólagos mozgása keletről nyugatra;
- az **eltérítő erő (Coriolis-erő):** a mozgó testek az északi félgömbön jobbra, a délin balra térülnek ki – ez alakítja a szelek és tengeráramlások irányát.

## Helyi idő és zónaidő
A Föld 24 óra alatt 360°-ot fordul, tehát **15° = 1 óra**, **1° = 4 perc**. Keletebbre később van, nyugatabbra korábban. A **helyi idő** minden délkörön más, ezért a Földet **24 időzónára** osztották; egy zónán belül azonos a **zónaidő**. Magyarország a **közép-európai időt** (UTC+1) használja, nyáron a nyári időszámítással UTC+2-t.
A **dátumválasztó vonal** nagyjából a 180°-os délkör mentén húzódik: nyugat felé átlépve egy nappal előre, kelet felé egy nappal vissza kell lapozni a naptárban.

## Keringés a Nap körül
A Föld kb. **365,25 nap** alatt kerüli meg a Napot, enyhén elliptikus pályán. A forgástengely kb. **23,5°-kal** hajlik el a pályasík merőlegesétől, és iránya keringés közben állandó. Ezért:
- változik a **napsugarak beesési szöge** és a **nappalok hossza** → **évszakok**;
- a **napfordulók** (jún. 21. körül, dec. 21. körül) és a **napéjegyenlőségek** (márc. 21., szept. 23. körül) jelölik a csillagászati évszakok határát.

> Nem a Nap–Föld távolság okozza az évszakokat: a Föld január elején van a legközelebb a Naphoz, amikor az északi félgömbön tél van!`,
    terms: `tengely körüli forgás | A Föld nyugatról keletre történő forgása; egy fordulat kb. 24 óra.
Coriolis-erő | A Föld forgásából adódó eltérítő hatás: az északi félgömbön jobbra, a délin balra téríti a mozgó testeket.
helyi idő | Az adott délkörön a Nap delelése alapján számított idő.
zónaidő | Egy időzónán belül egységesen használt idő.
dátumválasztó vonal | A 180°-os délkör közelében húzódó vonal, ahol a naptári nap változik.
keringés | A Föld Nap körüli mozgása; egy keringés kb. 365,25 nap.
napforduló | A Nap merőleges delelése valamelyik térítőn (jún. 21. és dec. 21. körül).
napéjegyenlőség | A Nap az Egyenlítőn delel merőlegesen; mindenhol 12 órás a nappal (márc. 21., szept. 23. körül).`,
    quiz: `Hány fok elfordulás felel meg 1 órának? | 15° | 1° | 4° | 30°
Merre forog a Föld? | nyugatról keletre | keletről nyugatra | északról délre | délről északra
Mi okozza az évszakok váltakozását? | a ferde forgástengely és a keringés | a Nap–Föld távolság változása | a Hold vonzása | a Föld forgása
Merre téríti el a Coriolis-erő a szeleket az északi félgömbön? | jobbra | balra | felfelé | nem téríti el
Ha Greenwichben dél van, mennyi a helyi idő a k. h. 30°-on? | 14 óra | 10 óra | 12 óra 30 perc | 13 óra
Mikor van a nyári napforduló az északi félgömbön? | június 21. körül | március 21. körül | december 21. körül | szeptember 23. körül`,
    tf: `Nyugatabbra a helyi idő korábbi. | I
Napéjegyenlőségkor a Föld minden pontján kb. 12 órás a nappal. | I
A Föld januárban van a legtávolabb a Naptól. | H | Január elején van a legközelebb (napközel).`
  } ] },

{ id: 'terkep-alap', lvl: 'A', ic: '🗺️', t: 'Térképismeret', sub: 'Méretarány, jelek, domborzat', c1: '#1c7ed6', c2: '#74c0fc',
  intro: 'A térkép a földrajz nyelve. Megtanulod a méretarány használatát, a jelkulcsot és a domborzat ábrázolását.',
  lessons: [
  { t: 'A térkép és a méretarány', sub: 'Kicsinyítés, mérés a térképen', ic: '📏',
    text: `A **térkép** a Föld felszínének vagy egy részének **kicsinyített, síkban ábrázolt, jelekkel magyarázott** képe. Mivel a gömb alakú Földet torzítás nélkül nem lehet síkba teríteni, minden térkép valamilyen **vetülettel** készül, és valamilyen torzítással jár.

## A méretarány
Megmutatja, hányszorosára kicsinyítették a valóságot. Formái:
- **számaránymérték**, pl. **1 : 100 000** – a térképen 1 cm a valóságban 100 000 cm = **1 km**;
- **vonalas aránymérték** – beosztott vonal, amelyről leolvasható a távolság.

**Átváltás:** 1 km = 1000 m = 100 000 cm. Tehát az 1 : 100 000-es térképen 1 cm = 1 km, az 1 : 1 000 000-esen 1 cm = 10 km.

## Számítás lépései
1. Mérd meg a távolságot a térképen (cm).
2. Szorozd meg a méretarány nevezőjével → valóságos távolság cm-ben.
3. Váltsd át km-re (oszd 100 000-rel).

> Példa: 1 : 500 000-es térképen 6 cm → 6 × 500 000 = 3 000 000 cm = **30 km**.

## Nagy és kis méretarány
- **Nagy méretarányú** térkép: kicsi a nevező (pl. 1 : 10 000) – kis területet ábrázol részletesen (várostérkép, turistatérkép).
- **Kis méretarányú** térkép: nagy a nevező (pl. 1 : 50 000 000) – nagy területet ábrázol kevés részlettel (világtérkép).`,
    terms: `térkép | A földfelszín kicsinyített, síkban ábrázolt, jelekkel magyarázott képe.
vetület | Az a módszer, amellyel a gömbfelület pontjait a síkra visszük át.
méretarány | Megmutatja, hányszoros a kicsinyítés a valósághoz képest.
számaránymérték | A méretarány tört formában, pl. 1 : 100 000.
vonalas aránymérték | Beosztott vonal a térképen, amelyről a valódi távolság leolvasható.
nagy méretarányú térkép | Kis területet ábrázol részletesen; kicsi a méretarány nevezője.
kis méretarányú térkép | Nagy területet ábrázol kevés részlettel; nagy a méretarány nevezője.`,
    quiz: `Az 1 : 100 000-es térképen mennyi 1 cm a valóságban? | 1 km | 100 m | 10 km | 100 km
1 : 200 000-es térképen 5 cm hány km a valóságban? | 10 km | 1 km | 100 km | 40 km
Melyik a legnagyobb méretarányú? | 1 : 10 000 | 1 : 100 000 | 1 : 1 000 000 | 1 : 50 000 000
Hány cm 1 km? | 100 000 cm | 1000 cm | 10 000 cm | 1 000 000 cm
Mi a vetület? | a gömbfelület síkra vetítésének módszere | a térkép jelkulcsa | a domborzat színezése | az égtájak jelölése
1 : 1 000 000-es térképen 7 cm hány km? | 70 km | 7 km | 700 km | 0,7 km`,
    tf: `A világtérkép nagy méretarányú. | H | Kis méretarányú, mert nagy a nevező.
Minden térkép torzít valamit. | I
Az 1 : 50 000-es térkép részletesebb, mint az 1 : 500 000-es. | I`
  },
  { t: 'Domborzatábrázolás és jelkulcs', sub: 'Szintvonal, színfokozat, jelek', ic: '⛰️',
    text: `## A jelkulcs
A térkép **jelkulcsa (magyarázata)** megmutatja, mit jelentenek az alkalmazott jelek és színek. Fajtái:
- **pontszerű jelek** (település, bánya, csúcs),
- **vonalas jelek** (folyó, út, határ),
- **felületi jelek** (erdő, mocsár, tó).

## A domborzat ábrázolása
- **Szintvonalak:** az azonos tengerszint feletti magasságú pontokat összekötő vonalak. Ahol **sűrűn** futnak, ott **meredek** a lejtő; ahol **ritkán**, ott **lankás**.
- **Színfokozatos ábrázolás:** a magasságokat színek jelzik a domborzati térképen: **zöld** – alföld (0–200 m), **sárga** – dombság (200–500 m), **világosbarna, barna** – hegység; **kék** árnyalatai – tengermélység.
- **Magassági pont:** egy pont pontos magassága számmal, pl. Kékes 1014 m.

## Tengerszint feletti és viszonylagos magasság
- **Abszolút (tengerszint feletti) magasság:** a tenger közepes szintjétől mérve. Magyarországon a **balti alapszintet** használjuk.
- **Relatív (viszonylagos) magasság:** két pont magasságának különbsége, pl. egy hegy mennyivel magasabb a lábánál fekvő völgynél.

## A térképek fajtái tartalom szerint
- **Domborzati (általános földrajzi) térkép:** felszín, vizek, települések.
- **Tematikus térkép:** egy témát mutat (éghajlat, népsűrűség, ipar…).
- **Topográfiai térkép:** nagy méretarányú, pontos, részletes térkép terepi tájékozódáshoz.`,
    terms: `jelkulcs | A térkép jeleinek és színeinek magyarázata.
szintvonal | Az azonos tengerszint feletti magasságú pontokat összekötő vonal.
színfokozatos ábrázolás | A magasságok jelölése színekkel (zöld alföld, sárga dombság, barna hegység).
abszolút magasság | A tengerszint felett mért magasság.
relatív magasság | Két pont magasságkülönbsége.
tematikus térkép | Egy témát (pl. éghajlat, népsűrűség) bemutató térkép.
topográfiai térkép | Nagy méretarányú, részletes, pontos térkép a terep ábrázolására.`,
    quiz: `Mit jelent, ha a szintvonalak sűrűn futnak? | meredek a lejtő | lapos a terület | víz van ott | erdő van ott
Milyen színű a domborzati térképen az alföld? | zöld | barna | sárga | kék
Mi a relatív magasság? | két pont magasságkülönbsége | a tengerszint feletti magasság | a tenger mélysége | a hegy szélessége
Melyik vonalas jel? | folyó | bánya | erdő | település
Melyik térkép mutat egyetlen témát, pl. a népsűrűséget? | tematikus térkép | domborzati térkép | topográfiai térkép | földgömb
Milyen alapszintet használ Magyarország a magasságméréshez? | balti | adriai | atlanti | fekete-tengeri`,
    tf: `A domborzati térképen a barna szín hegységet jelöl. | I
A szintvonal az azonos hőmérsékletű pontokat köti össze. | H | Az azonos magasságú pontokat; az azonos hőmérsékletűeket az izoterma.
A Kékes magassága 1014 m. | I`
  },
  { t: 'Tájékozódás és helymeghatározás', sub: 'GPS, földrajzi koordináták, térképolvasás', ic: '🧭',
    text: `## Tájékozódás a terepen
- **Iránytű:** a mágnestű észak felé mutat. A térképet úgy **tájoljuk**, hogy a térkép északi iránya egybeessen a valóságos északkal.
- **A Nap járása:** délben az északi félgömbön a Nap **délen** delel.
- **Sarkcsillag:** éjjel az északi irányt jelzi.

## Koordináták felírása
Egy pont helye: **földrajzi szélesség + földrajzi hosszúság**, pl. Budapest ≈ **é. sz. 47,5°, k. h. 19°**. Fokon belül: 1° = 60′ (szögperc).
Két pont között az **észak–déli távolság** a szélességkülönbségből számolható: a délkörök mentén **1° ≈ 111 km**.

> Példa: két pont ugyanazon a délkörön, az egyik é. sz. 40°, a másik é. sz. 50° → 10° × 111 km ≈ **1110 km**.

## Műholdas helymeghatározás
A **GPS** (és az európai **Galileo**) műholdakról érkező jelek alapján a vevő kiszámítja a saját helyét. Ehhez legalább **4 műhold** jele kell. A **térinformatika (GIS)** a helyhez kötött adatokat számítógépen tárolja és elemzi (pl. navigáció, katasztrófavédelem).

## Távérzékelés
Műholdakról vagy repülőgépről készült felvételekkel vizsgálják a felszínt: időjárás-előrejelzés, erdőtüzek, jégtakaró, városok növekedése.`,
    terms: `tájolás | A térkép elforgatása úgy, hogy égtájai egybeessenek a valóságos égtájakkal.
iránytű | Mágnestűs eszköz, amely a mágneses északi irányt mutatja.
földrajzi koordináták | Egy pont földrajzi szélessége és hosszúsága.
GPS | Műholdas helymeghatározó rendszer; legalább 4 műhold jele kell a pontos helyhez.
GIS (térinformatika) | Helyhez kötött adatok számítógépes tárolása, elemzése és megjelenítése.
távérzékelés | A földfelszín vizsgálata távolból, műholdas vagy légi felvételekkel.`,
    quiz: `Kb. hány km 1 szélességi fok a délkör mentén? | 111 km | 40 km | 15 km | 1000 km
Hány műhold jele kell a pontos GPS-helymeghatározáshoz? | legalább 4 | 1 | 2 | 12
Merre delel a Nap délben Magyarországon? | délen | északon | keleten | nyugaton
Hány szögperc 1 fok? | 60 | 100 | 24 | 360
Mi a GIS? | térinformatikai rendszer | műhold neve | iránytű típusa | vetület
Két pont: é. sz. 45° és é. sz. 47° ugyanazon a délkörön. Kb. mekkora a távolság? | 222 km | 111 km | 2 km | 450 km`,
    tf: `Az európai műholdas helymeghatározó rendszer neve Galileo. | I
A Sarkcsillag a déli irányt jelzi. | H | Az északi irányt.
A távérzékeléssel az erdőtüzek is megfigyelhetők. | I`
  } ] },

{ id: 'geoszferak-alap', lvl: 'A', ic: '🌋', t: 'A Föld gömbhéjai', sub: 'Kőzet, levegő, víz, élővilág – áttekintés', c1: '#e8590c', c2: '#ffa94d',
  intro: 'A Föld egymásba ágyazódó gömbhéjakból áll. Itt megismered a belső szerkezetet és a külső szférák alapjait.',
  lessons: [
  { t: 'A Föld belső szerkezete', sub: 'Kéreg, köpeny, mag', ic: '🥚',
    text: `A Föld belsejét közvetlenül nem láthatjuk: a legmélyebb fúrás is csak kb. 12 km mély. Szerkezetéről a **földrengéshullámok** terjedéséből tudunk: a hullámok sebessége és iránya megváltozik a különböző anyagú rétegek határán.

## A gömbhéjak
- **Földkéreg:** a legkülső, szilárd réteg. **Óceáni kéreg** 5–10 km vastag, főleg bazalt; **szárazföldi kéreg** átlagosan 30–40 km, a hegységek alatt 60–70 km is lehet, felső része gránitos.
- **Földköpeny:** kb. 2900 km mélységig. Anyaga forró, a felső köpeny egy részében (az **asztenoszférában**) képlékeny, lassan áramlik.
- **Külső mag:** kb. 2900–5100 km között, **folyékony** vas és nikkel. Áramlása hozza létre a Föld **mágneses terét**.
- **Belső mag:** kb. 5100 km-től a középpontig (kb. 6370 km), a hatalmas nyomás miatt **szilárd** vas-nikkel; hőmérséklete 5000 °C körüli.

## Kőzetburok (litoszféra)
A **földkéreg és a felső köpeny legfelső, merev része** együtt a **kőzetburok (litoszféra)**. Ez darabokra, **kőzetlemezekre** tagolódik, amelyek az alattuk lévő képlékeny asztenoszférán mozognak.

> A mélységgel nő a hőmérséklet: ez a **geotermikus gradiens**, átlagosan kb. 3 °C / 100 m. Magyarországon nagyobb (kb. 5–6 °C / 100 m), ezért gazdag hévizekben.`,
    terms: `földkéreg | A Föld legkülső, szilárd gömbhéja; óceáni és szárazföldi típusa van.
földköpeny | A kéreg alatti, kb. 2900 km mélységig tartó gömbhéj.
asztenoszféra | A felső köpeny képlékeny, lassan áramló része, amelyen a kőzetlemezek mozognak.
külső mag | Folyékony vas-nikkel réteg; áramlása kelti a Föld mágneses terét.
belső mag | A Föld szilárd, vas-nikkel anyagú központi része.
kőzetburok (litoszféra) | A földkéreg és a felső köpeny legfelső, merev része együtt.
geotermikus gradiens | A hőmérséklet mélységgel történő növekedése (átlagosan kb. 3 °C/100 m).`,
    quiz: `Melyik réteg folyékony? | külső mag | belső mag | földkéreg | litoszféra
Miből tudunk a Föld belső szerkezetéről? | a földrengéshullámok terjedéséből | mélyfúrásokból a magig | a vulkánokból kiömlő vasból | műholdfotókból
Milyen vastag átlagosan a szárazföldi kéreg? | 30–40 km | 5–10 km | 2900 km | 1 km
Mi alkotja a kőzetburkot? | a földkéreg és a felső köpeny merev része | csak a kéreg | a köpeny és a mag | a külső és a belső mag
Mi hozza létre a Föld mágneses terét? | a külső mag áramlása | a Hold | a kőzetlemezek | a légkör
Milyen kőzet építi főleg az óceáni kérget? | bazalt | gránit | mészkő | homokkő`,
    tf: `A belső mag a nagy nyomás miatt szilárd. | I
A litoszféra azonos a földkéreggel. | H | A litoszférához a felső köpeny legfelső, merev része is hozzátartozik.
Magyarországon az átlagosnál gyorsabban nő a hőmérséklet a mélységgel. | I`
  },
  { t: 'Kőzetek és ásványok', sub: 'Magmás, üledékes, átalakult', ic: '🪨',
    text: `Az **ásvány** meghatározott kémiai összetételű, többnyire kristályos, természetes szilárd anyag (pl. kvarc, kalcit, földpát). A **kőzet** egy vagy több ásvány természetes halmaza.

## A kőzetek csoportjai keletkezés szerint
**1. Magmás kőzetek** – a magma megszilárdulásával:
- **mélységi magmás** (lassan, a mélyben hűl ki, nagy kristályok): pl. **gránit**;
- **kiömlési (vulkáni)** (gyorsan, a felszínen hűl ki, apró kristályok): pl. **bazalt**, **andezit**, **riolit**.

**2. Üledékes kőzetek** – a felszínen, lerakódással:
- **törmelékes:** homok → **homokkő**, kavics → **konglomerátum**, **lösz**, agyag;
- **vegyi (kémiai):** **mészkő**, **dolomit**, kősó;
- **szerves (biogén):** **kőszén**, kőolaj; mészvázas élőlényekből is keletkezhet mészkő.

**3. Átalakult (metamorf) kőzetek** – meglévő kőzetből nagy nyomáson és hőmérsékleten: **mészkő → márvány**, homokkő → **kvarcit**, agyag → palák, gránit → **gneisz**.

## A kőzetek körforgása
A kőzetek folyamatosan átalakulnak: a felszínen **lepusztulnak**, az üledék kőzetté válik, a mélybe süllyedve **átalakul** vagy megolvad, majd magmaként újra megszilárdul.

> Magyarországi példák: andezit – Mátra, Visegrádi-hegység; bazalt – Tapolcai-medence tanúhegyei; mészkő és dolomit – Dunántúli-középhegység; lösz – Mezőföld.`,
    terms: `ásvány | Meghatározott kémiai összetételű, természetes, többnyire kristályos szilárd anyag.
kőzet | Egy vagy több ásvány természetes halmaza.
magmás kőzet | A magma megszilárdulásával keletkezett kőzet (pl. gránit, bazalt).
mélységi magmás kőzet | A mélyben lassan kihűlt, nagy kristályos magmás kőzet (pl. gránit).
kiömlési kőzet | A felszínen gyorsan megszilárdult vulkáni kőzet (pl. bazalt, andezit).
üledékes kőzet | Lerakódott anyagokból a felszínen keletkezett kőzet (pl. mészkő, homokkő).
átalakult (metamorf) kőzet | Meglévő kőzetből nagy nyomáson és hőmérsékleten keletkezett kőzet (pl. márvány).
lösz | Szél által lerakott, sárgás, finomszemcsés üledék; termékeny talajok alapkőzete.`,
    quiz: `Melyik mélységi magmás kőzet? | gránit | bazalt | mészkő | márvány
Miből keletkezik a márvány? | mészkőből | gránitból | homokból | agyagból
Melyik szerves eredetű üledékes kőzet? | kőszén | gránit | andezit | gneisz
Milyen kőzetből állnak a Tapolcai-medence tanúhegyei (felső részükön)? | bazalt | gránit | lösz | márvány
Miért nagyok a gránit kristályai? | mert a mélyben lassan hűlt ki | mert gyorsan hűlt ki | mert a víz rakta le | mert szerves eredetű
Melyik kőzetet rakja le a szél? | lösz | mészkő | bazalt | kvarcit`,
    tf: `Az andezit kiömlési magmás kőzet. | I
A kőszén átalakult kőzet. | H | Szerves eredetű üledékes kőzet.
A kőzetek körforgásában egy kőzet idővel másik típusú kőzetté alakulhat. | I`
  },
  { t: 'Légkör, vízburok, élővilág', sub: 'A külső gömbhéjak áttekintése', ic: '🌦️',
    text: `## A légkör (atmoszféra)
Gázburok a Föld körül. Összetétele (száraz levegő): **78% nitrogén, 21% oxigén**, 0,9% argon, kb. 0,04% **szén-dioxid**, továbbá változó mennyiségű **vízgőz**.
Rétegei alulról: **troposzféra** (kb. 8–18 km-ig; itt zajlik az **időjárás**, felfelé 100 m-enként kb. 0,6 °C-kal hűl), **sztratoszféra** (itt van az **ózonréteg**, amely elnyeli a káros UV-sugárzást), mezoszféra, termoszféra.

**Időjárás:** a légkör pillanatnyi állapota egy adott helyen. **Éghajlat:** egy terület hosszú idő (legalább 30 év) alatt jellemző időjárása.

## A vízburok (hidroszféra)
A Föld felszínének kb. **71%-át** víz borítja. A vízkészlet kb. **97%-a sós** tengervíz; az édesvíz nagy része jégben (sarki jégtakarók, gleccserek) és felszín alatti vízben van – a folyók, tavak vize ennek csak kis töredéke.
A víz **körforgása:** párolgás → páralecsapódás (felhő) → csapadék → lefolyás és beszivárgás → vissza a tengerbe. A körforgást a **Nap energiája** és a **gravitáció** hajtja.

## Az élővilág és a talaj
- **Bioszféra:** a Föld élőlények által benépesített része (a légkör alsó része, a vizek, a talaj).
- **Talaj:** a földfelszín legfelső, laza, **termékeny** rétege. A termékenység azt jelenti, hogy a növényeket vízzel és tápanyaggal látja el. A talaj a kőzet mállásából és a lebontott szerves anyagból (**humusz**) jön létre.`,
    terms: `légkör (atmoszféra) | A Földet körülvevő gázburok.
troposzféra | A légkör legalsó rétege, itt zajlik az időjárás.
ózonréteg | A sztratoszférában lévő réteg, amely elnyeli az UV-sugárzás nagy részét.
időjárás | A légkör pillanatnyi állapota egy adott helyen.
éghajlat | Egy terület hosszú idő (legalább 30 év) alatt jellemző időjárása.
vízburok (hidroszféra) | A Föld vizeinek összessége (tengerek, felszíni és felszín alatti vizek, jég).
víz körforgása | A víz folyamatos mozgása párolgás, kicsapódás, csapadék és lefolyás útján.
talaj | A földfelszín legfelső, laza, termékeny rétege.
humusz | A talaj elbomlott, átalakult szerves anyaga.`,
    quiz: `Mennyi a légkör oxigéntartalma? | kb. 21% | kb. 78% | kb. 1% | kb. 50%
Melyik légköri rétegben zajlik az időjárás? | troposzféra | sztratoszféra | mezoszféra | termoszféra
Hol található az ózonréteg? | a sztratoszférában | a troposzférában | a termoszférában | a talajban
A Föld vízkészletének kb. hány százaléka sós víz? | 97% | 50% | 71% | 3%
Mi a talaj legfontosabb tulajdonsága? | termékenység | keménység | színe | sótartalma
Mi hajtja a víz körforgását? | a Nap energiája és a gravitáció | a Hold | a Föld mágneses tere | a szél egyedül`,
    tf: `Az éghajlat egy terület pillanatnyi időjárási állapota. | H | Az az időjárás; az éghajlat hosszú távon jellemző.
A troposzférában felfelé haladva általában csökken a hőmérséklet. | I
A Föld felszínének nagyobbik részét víz borítja. | I`
  } ] },

{ id: 'magyarorszag-alap', lvl: 'A', ic: '🇭🇺', t: 'Magyarország alapjai', sub: 'Fekvés, nagytájak, vizek, megyék', c1: '#c92a2a', c2: '#ff8787',
  intro: 'Saját hazánk földrajza minden érettségin szerepel. Itt az alapokat tanulod: hol vagyunk, milyen tájaink és vizeink vannak.',
  lessons: [
  { t: 'Fekvés és nagytájak', sub: 'A Kárpát-medence közepén', ic: '🏞️',
    text: `Magyarország **Közép-Európában**, a **Kárpát-medence** közepén fekszik. Területe kb. **93 000 km²**. Tengerpartja nincs.
**Szomszédai (7):** Ausztria, Szlovákia, Ukrajna, Románia, Szerbia, Horvátország, Szlovénia.

## A hat nagytáj
1. **Alföld** – az ország legnagyobb nagytája (kb. a terület fele); folyók által feltöltött síkság. Itt van az ország legalacsonyabb pontja: a Tisza mentén, **Szeged közelében (Gyálarét) kb. 76 m**.
2. **Kisalföld** – az északnyugati síkság, a Duna és a Rába hordalékkúpja.
3. **Nyugat-magyarországi peremvidék** – az Alpok előtere (Soproni- és Kőszegi-hegység: itt vannak az ország legidősebb, átalakult kőzetei).
4. **Dunántúli-dombság** – Mecsek, Villányi-hegység, Zselic, Somogyi-dombság.
5. **Dunántúli-középhegység** – Keszthelyi-hegység, Bakony, Vértes, Gerecse, Budai-hegység; főleg mészkő és dolomit.
6. **Északi-középhegység** – Visegrádi-hegység, Börzsöny, Cserhát, **Mátra** (Kékes, **1014 m**, az ország legmagasabb pontja), Bükk, Zempléni-hegység; főleg vulkáni (andezit) eredetű.

## Éghajlat dióhéjban
**Mérsékelt övezet, kontinentális (nedves kontinentális)** éghajlat, három hatás keveredik: **óceáni** (nyugatról, kiegyenlítő, csapadékos), **kontinentális** (keletről, szélsőséges, száraz), **mediterrán** (délről, nyári szárazság, őszi csapadék). Évi középhőmérséklet kb. 10–11 °C, évi csapadék kb. 500–800 mm; a legszárazabb az Alföld közepe, a legcsapadékosabb a nyugati határszél.`,
    terms: `Kárpát-medence | A Kárpátok, az Alpok és a Dinári-hegység által körülzárt medence, közepén Magyarország.
Alföld | Magyarország legnagyobb nagytája, folyók által feltöltött síkság.
Kisalföld | Északnyugat-magyarországi síkság, a Duna és a Rába hordalékkúpja.
Dunántúli-középhegység | Főleg mészkőből és dolomitból felépülő hegységsor (Bakony, Vértes, Gerecse, Budai-hegység).
Északi-középhegység | Főleg vulkáni eredetű hegységsor (Börzsöny, Mátra, Bükk, Zempléni-hegység).
Kékes | Magyarország legmagasabb pontja (1014 m) a Mátrában.
kontinentális éghajlat | Szélsőséges, nagy évi hőingású, viszonylag száraz éghajlat a kontinensek belsejében.`,
    quiz: `Melyik Magyarország legnagyobb nagytája? | Alföld | Kisalföld | Dunántúli-dombság | Északi-középhegység
Melyik hegységben van a Kékes? | Mátra | Bükk | Bakony | Mecsek
Hány országgal határos Magyarország? | 7 | 5 | 6 | 9
Melyik NEM szomszédunk? | Csehország | Ausztria | Szlovénia | Ukrajna
Melyik hegység a Dunántúli-középhegység része? | Bakony | Börzsöny | Mecsek | Zempléni-hegység
Kb. mekkora Magyarország területe? | 93 000 km² | 930 000 km² | 9300 km² | 300 000 km²
Melyik éghajlati hatás hoz nyári szárazságot és őszi csapadékmaximumot? | mediterrán | óceáni | kontinentális | sarki`,
    tf: `Az Északi-középhegység nagyrészt vulkáni eredetű. | I
A Mecsek a Dunántúli-középhegység része. | H | A Dunántúli-dombság része.
Magyarország legcsapadékosabb vidéke a nyugati határszél. | I`
  },
  { t: 'Vizeink', sub: 'Duna, Tisza, Balaton, hévizek', ic: '🌊',
    text: `Magyarország a Kárpát-medence legmélyebb részén fekszik, ezért vizeink nagy része **külföldről érkezik** (kb. 95%). Minden folyónk a **Dunába** ömlik, és a **Fekete-tengerbe** jut.

## Folyók
- **Duna:** Európa 2. leghosszabb folyója (kb. 2850 km), a Fekete-erdőben ered. Magyarországi szakasza kb. 417 km. Fontos vízi út; a **Visegrádi-szorosban** (Duna-kanyar) a hegyek közé vágódik.
- **Tisza:** a leghosszabb, teljes egészében a Kárpát-medencében folyó folyó (kb. 960 km). Az Északkeleti-Kárpátokban ered, Titelnél (Szerbia) ömlik a Dunába. A 19. századi **Tisza-szabályozás** (Vásárhelyi Pál tervei, Széchenyi István kezdeményezésére) során kanyarulatait átvágták, mellette gátakat építettek.
- Más folyók: Dráva, Rába, Sió, Zagyva, Körösök, Maros, Szamos, Bodrog, Sajó.

## Tavak
- **Balaton:** Közép-Európa legnagyobb tava (kb. 594 km²), átlagos mélysége kb. 3 m. Legfontosabb befolyója a **Zala**, lefolyása a **Sió**. A **Tihanyi-félsziget** (Tihany) mellett a legkeskenyebb.
- **Velencei-tó**, **Fertő-tó** (Ausztriával közös, sekély, szikes), **Tisza-tó** (mesterséges víztározó).
- **Hévízi-tó:** a világ egyik legnagyobb természetes, biológiailag aktív termálvizű tava.

## Felszín alatti vizek
Talajvíz, rétegvíz, karsztvíz, **hévíz (termálvíz)**. Az ország gazdag hévizekben, mert vékony a kéreg, és nagy a geotermikus gradiens → fürdőturizmus (Hévíz, Hajdúszoboszló, Bük, Zalakaros, Harkány).`,
    terms: `Duna | Európa második leghosszabb folyója (kb. 2850 km); a Fekete-erdőben ered, a Fekete-tengerbe ömlik.
Tisza | A Kárpát-medence leghosszabb folyója; az Északkeleti-Kárpátokban ered, a Dunába ömlik.
Tisza-szabályozás | 19. századi vízrendezés: kanyarulatok átvágása, gátépítés (Vásárhelyi Pál).
Balaton | Közép-Európa legnagyobb tava; befolyója a Zala, lefolyása a Sió.
hévíz (termálvíz) | 30 °C-nál melegebb felszín alatti víz.
karsztvíz | Mészkő vagy dolomit repedéseiben, üregeiben tárolt víz.
Visegrádi-szoros | Szűk völgyszakasz, ahol a Duna a Visegrádi-hegység és a Börzsöny közé vágódik (Duna-kanyar).`,
    quiz: `Melyik folyó a Balaton legfontosabb befolyója? | Zala | Sió | Rába | Kapos
Hová jut végül minden magyarországi folyó vize? | a Fekete-tengerbe | az Adriai-tengerbe | az Északi-tengerbe | a Balti-tengerbe
Ki készítette a Tisza-szabályozás terveit? | Vásárhelyi Pál | Kossuth Lajos | Eötvös Loránd | Teleki Pál
Melyik tó közös Ausztriával? | Fertő-tó | Velencei-tó | Balaton | Tisza-tó
Melyik tó mesterséges víztározó? | Tisza-tó | Balaton | Hévízi-tó | Fertő-tó
Hol ered a Duna? | Fekete-erdő | Alpok | Kárpátok | Dinári-hegység`,
    tf: `Magyarország vizeinek nagy része külföldről érkezik. | I
A Balaton átlagos mélysége kb. 30 m. | H | Kb. 3 m: nagyon sekély tó.
A hévizekben való gazdagság oka a vékony földkéreg. | I`,
    dates: `1846 | Megkezdődik a Tisza-szabályozás
1879 | A Tisza árvize elpusztítja Szeged nagy részét
1973 | Elkészül a kiskörei vízlépcső, létrejön a Tisza-tó`
  },
  { t: 'Közigazgatás és népesség röviden', sub: 'Megyék, régiók, nagyvárosok', ic: '🏙️',
    text: `## Közigazgatás
Magyarország **19 vármegyére** és a fővárosra, **Budapestre** tagolódik (2023 óta a hivatalos elnevezés *vármegye*). A települések: **főváros, megyei jogú városok, városok, nagyközségek, községek**.

## Népesség
A népesség kb. **9,6 millió fő** (2022-es népszámlálás), és **csökken**: több a halálozás, mint a születés (**természetes fogyás**). A népesség **öregszik**.
A népsűrűség átlagosan kb. **103 fő/km²**.

## A legnagyobb városok
1. **Budapest** (kb. 1,7 millió) – a főváros; az ország gazdasági, kulturális, közlekedési központja, a Duna két partján (Buda és Pest 1873-ban egyesült Óbudával).
2. **Debrecen** – az Alföld legnagyobb városa, egyetemi város, újabban járműipar.
3. **Szeged** – a Tisza partján, egyetemi város, lézerkutatóközpont (ELI-ALPS).
4. **Miskolc** – az Északi-középhegység peremén, egykori nehézipari központ.
5. **Pécs** – a Mecsek lábánál, egyetemi és kulturális központ (2010-ben Európa Kulturális Fővárosa).
6. **Győr** – a Kisalföldön, a járműipar központja (Audi).

## Nemzetiségek
A magyarok mellett **13 elismert nemzetiség** él az országban, köztük a legnagyobbak a **romák** és a **németek**.`,
    terms: `vármegye | Magyarország középszintű közigazgatási egysége (19 vármegye + Budapest).
megyei jogú város | Kiemelt jogállású nagyobb város, amely megyei feladatokat is ellát.
természetes fogyás | Ha a halálozások száma meghaladja a születésekét.
népsűrűség | Az egy négyzetkilométerre jutó lakosok száma (fő/km²).
népszámlálás | A teljes népesség adatainak időszakos, teljes körű felmérése.`,
    quiz: `Hány vármegyére tagolódik Magyarország? | 19 | 20 | 7 | 23
Melyik az Alföld legnagyobb városa? | Debrecen | Szeged | Kecskemét | Szolnok
Melyik város a járműipar központja a Kisalföldön? | Győr | Pécs | Miskolc | Eger
Kb. hány lakosa van Magyarországnak a 2022-es népszámlálás szerint? | 9,6 millió | 10,7 millió | 7,5 millió | 12 millió
Mikor egyesült Buda, Pest és Óbuda? | 1873 | 1848 | 1920 | 1956
Melyik város volt 2010-ben Európa Kulturális Fővárosa? | Pécs | Debrecen | Veszprém | Győr`,
    tf: `Magyarország népessége évtizedek óta csökken. | I
Szeged a Duna partján fekszik. | H | A Tisza partján.
Magyarországon 13 elismert nemzetiség él. | I`,
    dates: `1873 | Buda, Pest és Óbuda egyesítésével létrejön Budapest
2010 | Pécs Európa Kulturális Fővárosa
2022 | Népszámlálás Magyarországon`
  } ] }
);
