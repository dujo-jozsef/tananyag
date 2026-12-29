/* Bio-Pálya – EMELT szint */
COURSE.tracks.push(
{ id: 'biotech', lvl: 'E', ic: '🧪', t: 'Molekuláris biológia és biotechnológia', sub: 'Génszabályozás, mutáció, géntechnológia', c1: '#862e9c', c2: '#da77f2',
  intro: 'Hogyan kapcsolódnak be és ki a gének, mi történik, ha hiba csúszik a DNS-be, és hogyan használja ezt a tudást a biotechnológia?',
  lessons: [
  { t: 'A génműködés szabályozása', sub: 'Operon, sejtdifferenciálódás', ic: '🎛️',
    text: `A testünk minden sejtjében (néhány kivétellel) ugyanaz a DNS van, mégis más egy idegsejt és egy májsejt. Ennek oka: a sejtekben **más-más gének működnek**.

## Prokarióták: az operon
A baktériumokban az együtt szükséges gének egy egységet, **operont** alkotnak, amelyet közös szabályozó szakasz irányít.
- A **laktóz-operon** (Jacob és Monod): ha nincs laktóz, egy **represszor fehérje** a **operátor** szakaszhoz kötődik, és gátolja az átírást. Ha van laktóz, az a represszorhoz kapcsolódik, az leválik, és megindul a laktózbontó enzimek génjeinek átírása. Ez **indukálható** szabályozás: a sejt csak akkor termeli az enzimet, ha szükség van rá.

## Eukarióták
- Szabályozás több szinten: a **DNS feltekeredettsége** (a szorosan csomagolt DNS nem íródik át), **transzkripciós faktorok**, az **mRNS érése** (az **intronok** kivágása, az **exonok** összeillesztése), az mRNS élettartama, a fehérje módosítása.
- **Sejtdifferenciálódás:** az egyedfejlődés során a sejtek specializálódnak, mert eltérő génkészletük kapcsol be.
- **Őssejtek:** még nem differenciálódott sejtek, amelyekből többféle sejttípus kialakulhat (embrionális és felnőtt őssejtek).`,
    terms: `operon | A prokarióták közösen szabályozott génjeinek egysége.
represszor | Az operátorhoz kötődve az átírást gátló szabályozó fehérje.
operátor | Az operon szabályozó DNS-szakasza, amelyhez a represszor kötődik.
intron | Az eukarióta gén nem kódoló szakasza, amelyet az mRNS éréskor kivágnak.
exon | Az eukarióta gén kódoló szakasza.
sejtdifferenciálódás | A sejtek eltérő irányú specializálódása eltérő génműködés révén.
őssejt | Nem differenciálódott, többféle sejttípussá alakulni képes sejt.
transzkripciós faktor | A gének átírását szabályozó fehérje.`,
    dates: `1961 | Jacob és Monod: az operon-modell`,
    quiz: `Mi történik a laktóz-operonnal, ha van laktóz a környezetben? | a represszor leválik, megindul az átírás | a represszor erősebben kötődik | a gének elpusztulnak | semmi nem változik
Mi az intron? | kivágódó, nem kódoló génszakasz | kódoló génszakasz | egy RNS-polimeráz | egy hormon
Miért különbözik egy idegsejt egy májsejttől, ha DNS-ük azonos? | más gének működnek bennük | más a DNS-ük | eltérő számú kromoszómájuk van | eltérő a genetikai kódjuk
Mi az őssejt? | nem differenciálódott, többféle sejttá alakulni képes sejt | érett idegsejt | vörösvértest | ivarsejt`,
    tf: `Az eukarióta mRNS érésekor az exonokat vágják ki. | H | Az intronokat vágják ki, az exonokat illesztik össze.
A szorosan feltekeredett DNS-szakaszok általában nem íródnak át. | I
A laktóz-operon indukálható szabályozás példája. | I`
  },
  { t: 'Mutációk és genetikai betegségek', sub: 'Pontmutáció, kromoszómamutáció', ic: '⚠️',
    text: `A **mutáció** az örökítőanyag megváltozása. Lehet **spontán** (pl. replikációs hiba) vagy **indukált** (mutagén hatásra: UV- és radioaktív sugárzás, egyes vegyszerek).

## Típusai
- **Génmutáció (pontmutáció):** egy vagy néhány bázis változása.
  - **Báziscsere:** pl. a **sarlósejtes vérszegénység** oka a hemoglobin génjében egyetlen báziscsere, amely egy aminosav cseréjét okozza.
  - **Bázisbeékelődés vagy -kiesés:** eltolja a leolvasási keretet – általában súlyos következményű.
- **Kromoszómamutáció:** a kromoszóma szerkezetének változása (szakasz kiesése, megkettőződése, áthelyeződése).
- **Genommutáció:** a kromoszómaszám változása – pl. **Down-szindróma** (a **21-es kromoszóma** háromszor van jelen: triszómia), Turner-szindróma (X0), Klinefelter-szindróma (XXY).

## Hatásuk
A mutációk többsége semleges vagy káros, de néhány **előnyös** lehet – ez az **evolúció nyersanyaga**. Az ivarsejtekben bekövetkező mutáció öröklődhet, a testi sejtekben bekövetkező nem (de daganatot okozhat).

## Öröklődő betegségek
- **Autoszomális recesszív:** pl. **cisztás fibrózis**, **fenilketonúria** (PKU – újszülöttkori szűréssel kimutatható, diétával kezelhető).
- **Autoszomális domináns:** pl. **Huntington-kór**.
- **X-hez kötött recesszív:** vérzékenység (hemofília), színtévesztés.`,
    terms: `mutáció | Az örökítőanyag (DNS) megváltozása.
mutagén | Mutációt kiváltó tényező (pl. UV-sugárzás, egyes vegyszerek).
pontmutáció | Egy vagy néhány bázist érintő génmutáció.
genommutáció | A kromoszómaszám megváltozása (pl. triszómia).
triszómia | Egy kromoszóma háromszoros jelenléte (pl. Down-szindróma: 21-es triszómia).
sarlósejtes vérszegénység | A hemoglobin génjének báziscseréje okozta öröklődő betegség.
fenilketonúria | Autoszomális recesszív anyagcsere-betegség, diétával kezelhető.`,
    quiz: `Melyik kromoszóma triszómiája okozza a Down-szindrómát? | a 21-es | az X | az Y | az 1-es
Milyen mutáció okozza a sarlósejtes vérszegénységet? | báziscsere a hemoglobin génjében | kromoszómaszám-változás | az X-kromoszóma hiánya | egy teljes kromoszóma kiesése
Melyik mutagén tényező? | UV-sugárzás | látható fény | víz | oxigén
Melyik mutáció öröklődhet az utódokra? | az ivarsejtekben bekövetkező | a bőrsejtekben bekövetkező | a májsejtekben bekövetkező | egyik sem`,
    tf: `Minden mutáció káros. | H | Lehetnek semlegesek és ritkán előnyösek is.
A fenilketonúria diétával kezelhető. | I
A Klinefelter-szindrómás egyed kromoszómái: XXY. | I`
  },
  { t: 'Géntechnológia', sub: 'Restrikciós enzim, PCR, CRISPR, GMO', ic: '✂️',
    text: `A **géntechnológia** (génsebészet) a DNS célzott módosítása, átvitele egyik élőlényből a másikba.

## Eszközei
- **Restrikciós enzimek:** baktériumokból származó „molekuláris ollók”, amelyek a DNS-t meghatározott bázissorrendnél vágják el.
- **Ligáz:** összeragasztja a DNS-darabokat.
- **Vektor:** a gént a gazdasejtbe juttató hordozó, pl. **plazmid** vagy vírus.
- **PCR (polimeráz-láncreakció):** a DNS egy szakaszának gyors, milliószoros felszaporítása kémcsőben (Kary Mullis, 1983) – igazságügyi vizsgálatok, diagnosztika, fertőzések kimutatása.
- **CRISPR–Cas9:** precíz génszerkesztő módszer (Charpentier és Doudna, 2012; Nobel-díj 2020).

## Alkalmazások
- **Rekombináns fehérjék:** baktériumokkal termeltetett emberi **inzulin**, növekedési hormon.
- **Genetikailag módosított (GM) növények:** pl. kártevőknek ellenálló kukorica. Az EU-ban szigorú szabályozás alatt állnak; Magyarország Alaptörvénye GMO-mentes mezőgazdaságot rögzít.
- **Génterápia:** hibás gén pótlása vagy javítása.
- **Klónozás:** genetikailag azonos egyed létrehozása – **Dolly**, a bárány (1996) volt az első felnőtt testi sejtből klónozott emlős.
- **Humán Genom Program:** 2003-ra feltérképezték az emberi genom bázissorrendjét.

> A biotechnológia etikai kérdéseket is felvet (pl. emberi embriók génszerkesztése) – az érettségin érdemes több szempontot mérlegelni.`,
    terms: `géntechnológia | A DNS célzott módosítása és átvitele élőlények között.
restrikciós enzim | Meghatározott bázissorrendnél a DNS-t elvágó bakteriális enzim.
vektor | A gént a gazdasejtbe juttató hordozó (pl. plazmid, vírus).
PCR | Polimeráz-láncreakció: egy DNS-szakasz gyors felszaporítása.
CRISPR–Cas9 | Pontos génszerkesztő módszer.
GMO | Genetikailag módosított szervezet.
klónozás | Genetikailag azonos egyed vagy sejt létrehozása.
génterápia | Betegségek kezelése a hibás gén pótlásával vagy javításával.`,
    dates: `1983 | Kary Mullis kidolgozza a PCR-t
1996 | Megszületik Dolly, a klónozott bárány
2003 | Befejeződik a Humán Genom Program
2012 | A CRISPR–Cas9 génszerkesztés leírása`,
    quiz: `Mi a restrikciós enzim szerepe? | a DNS elvágása meghatározott helyen | a DNS felszaporítása | a fehérjék lebontása | az RNS átírása
Mire való a PCR? | egy DNS-szakasz felszaporítására | a fehérjék szétválasztására | a sejtek számolására | a vércukor mérésére
Mi volt Dolly? | az első felnőtt testi sejtből klónozott emlős | az első GM-növény | egy vírus | egy PCR-készülék
Mi a vektor a géntechnológiában? | a gént a sejtbe juttató hordozó | egy restrikciós enzim | egy mutáció | egy hormon`,
    tf: `Az emberi inzulint ma géntechnológiával, baktériumokkal is termelik. | I
A ligáz enzim elvágja a DNS-t. | H | A ligáz összekapcsolja a DNS-darabokat.
A Humán Genom Program 2003-ra fejeződött be. | I`
  } ] },

{ id: 'evolucio', lvl: 'E', ic: '🦕', t: 'Evolúció', sub: 'Darwin, populációgenetika, az ember eredete', c1: '#5c940d', c2: '#c0eb75',
  intro: 'Az evolúció a biológia egyesítő elmélete: nélküle semmi sem érthető igazán az élővilágban.',
  lessons: [
  { t: 'Darwin és a természetes szelekció', sub: 'Az evolúció bizonyítékai', ic: '🐢',
    text: `**Charles Darwin** (1809–1882) a **Beagle** hajóval tett világkörüli útja (1831–1836) során – többek közt a **Galápagos-szigeteken** – gyűjtött megfigyeléseire alapozta elméletét. Fő műve: **A fajok eredete** (1859). Hasonló következtetésre jutott **Alfred Russel Wallace** is.

## A természetes szelekció elve
1. Az élőlények **több utódot** hoznak létre, mint amennyi életben maradhat.
2. Az egyedek **változatosak**, és a változatosság egy része **öröklődik**.
3. A létért folyó küzdelemben a környezethez **jobban alkalmazkodott** egyedek nagyobb eséllyel maradnak életben és szaporodnak.
4. Így a kedvező tulajdonságok generációról generációra elterjednek – a populáció **alkalmazkodik**.

(Ma tudjuk: a változatosság forrása a **mutáció** és az ivaros szaporodás során a **rekombináció**.)

## Az evolúció bizonyítékai
- **Ősmaradványok (fosszíliák)** és **átmeneti formák** (pl. *Archaeopteryx* – hüllő- és madárjegyek).
- **Homológ szervek:** azonos eredetűek, eltérő funkciójúak (ember karja, denevér szárnya, bálna úszója) – közös ősre utalnak.
- **Analóg szervek:** eltérő eredetű, hasonló funkciójú szervek (madár és rovar szárnya) – hasonló környezethez alkalmazkodás.
- **Csökevényes szervek** (pl. féregnyúlvány, farokcsigolyák).
- **Molekuláris bizonyítékok:** a DNS- és fehérjesorrendek hasonlósága tükrözi a rokonságot.
- **Megfigyelhető evolúció:** antibiotikum-rezisztencia, a nyírfaaraszoló színváltozása az ipari forradalom idején.`,
    terms: `evolúció | Az élőlények populációinak nemzedékeken át tartó, öröklődő változása.
természetes szelekció | A környezethez jobban alkalmazkodott egyedek nagyobb túlélési és szaporodási esélye.
alkalmazkodás | Adaptáció: a környezethez való illeszkedést segítő öröklődő tulajdonság.
fosszília | Ősmaradvány: régi korok élőlényeinek kőzetekben megőrződött maradványa.
homológ szerv | Azonos eredetű, de eltérő funkciójú szerv (pl. ember karja – denevér szárnya).
analóg szerv | Eltérő eredetű, de hasonló funkciójú szerv (pl. madár- és rovarszárny).
csökevényes szerv | Eredeti funkcióját elvesztett, visszafejlődött szerv.`,
    dates: `1831 | Darwin elindul a Beagle fedélzetén
1859 | Darwin: __A fajok eredete__`,
    quiz: `Melyik Darwin fő műve? | A fajok eredete | Systema Naturae | Micrographia | A kettős spirál
Melyik pár homológ szerv? | ember karja és bálna úszója | madár szárnya és lepke szárnya | halak kopoltyúja és ember tüdeje | rovar szárnya és denevér szárnya
Mi a változatosság forrása a mai tudás szerint? | mutáció és rekombináció | a szervek használata | a környezet közvetlen hatása az utódokra | a véletlen teremtés
Melyik átmeneti forma hordoz hüllő- és madárjegyeket? | Archaeopteryx | Tyrannosaurus | mamut | Neander-völgyi ember`,
    tf: `A természetes szelekció a jobban alkalmazkodott egyedeknek kedvez. | I
Az analóg szervek azonos eredetűek. | H | Eltérő eredetűek, hasonló funkciójúak.
Az antibiotikum-rezisztencia a megfigyelhető evolúció példája. | I`
  },
  { t: 'Populációgenetika', sub: 'Génállomány, Hardy–Weinberg, sodródás', ic: '📊',
    text: `Az evolúció egysége a **populáció**: az evolúció a populáció **génállományának** (az összes allél összességének) megváltozása.

## A Hardy–Weinberg-egyensúly
Egy **ideális populációban** az allélgyakoriságok nemzedékről nemzedékre **változatlanok**. Feltételek: nagyon nagy populáció, véletlenszerű párválasztás, nincs mutáció, nincs szelekció, nincs be- és kivándorlás.
Ha egy gén két allélja **A** (gyakorisága **p**) és **a** (gyakorisága **q**), akkor:
- **p + q = 1**
- a genotípusok gyakorisága: **AA = p²**, **Aa = 2pq**, **aa = q²** (p² + 2pq + q² = 1).
**Példa:** ha a recesszív betegség (aa) gyakorisága 1/10 000, akkor q² = 0,0001 → q = 0,01; p = 0,99; a **hordozók** (Aa) aránya 2pq ≈ **0,0198 ≈ 2%** – tehát sokkal több a tünetmentes hordozó, mint a beteg!

## Az evolúciós tényezők (amelyek megbontják az egyensúlyt)
- **mutáció**,
- **természetes szelekció**,
- **génsodródás (genetikai drift):** kis populációkban a véletlen miatt változik az allélgyakoriság (pl. **alapító hatás**, **palacknyak-hatás**),
- **génáramlás** (be- és kivándorlás),
- **nem véletlenszerű párválasztás** (pl. ivari szelekció).

## Fajképződés
Új faj akkor jön létre, ha a populációk között **szaporodási izoláció** alakul ki. Gyakori útja a **földrajzi elszigetelődés** (pl. szigeteken), amely után a két populáció külön fejlődik.`,
    terms: `génállomány | Egy populáció összes egyedének összes allélja.
allélgyakoriság | Egy allél aránya a populáció génállományában.
Hardy–Weinberg-egyensúly | Ideális populációban az allél- és genotípus-gyakoriságok nemzedékről nemzedékre állandók.
génsodródás | Genetikai drift: az allélgyakoriság véletlenszerű változása, főleg kis populációkban.
palacknyak-hatás | A populáció drasztikus lecsökkenése miatti génállomány-elszegényedés.
alapító hatás | Kevés alapító egyedből létrejött populáció eltérő génállománya.
szaporodási izoláció | Két populáció egyedei nem tudnak szaporodóképes utódot létrehozni egymással.`,
    quiz: `Ha q = 0,1, mennyi a heterozigóták gyakorisága (2pq)? | 0,18 | 0,01 | 0,81 | 0,1
Mi NEM feltétele a Hardy–Weinberg-egyensúlynak? | erős természetes szelekció | nagyon nagy populáció | véletlenszerű párválasztás | nincs mutáció
Mi a génsodródás? | véletlenszerű allélgyakoriság-változás kis populációkban | a gének átkerülése a mitokondriumba | a mutációk javítása | a DNS megkettőződése
Mi kell az új faj kialakulásához? | szaporodási izoláció | azonos élőhely és párzás | a mutációk teljes hiánya | nagyon nagy populáció`,
    tf: `p + q = 1, ha egy génnek két allélja van. | I
A recesszív betegségek hordozói általában ritkábbak, mint a betegek. | H | A hordozók sokkal gyakoribbak.
A földrajzi elszigetelődés gyakori útja a fajképződésnek. | I`
  },
  { t: 'Az ember evolúciója', sub: 'Homininák, Homo sapiens', ic: '🦴',
    text: `Az ember a **főemlősök** rendjébe tartozik; legközelebbi élő rokonaink a **csimpánzok** és a bonobók – velük kb. 6–7 millió éve volt közös ősünk. (Az ember tehát nem a csimpánztól származik, hanem közös őstől.)

## Fontos állomások
- **Két lábon járás:** az egyik legkorábbi emberi jelleg (pl. *Australopithecus* – a híres „**Lucy**”, kb. 3,2 millió éves lelet, Etiópia).
- **Homo habilis** (kb. 2,4–1,4 millió éve): **eszközkészítés** (kőeszközök).
- **Homo erectus**: a **tűz használata**, Afrikából való első kirajzás Eurázsiába. Magyarországi lelet: **Vértesszőlős** („Samu”, kb. 350 ezer éves).
- **Homo neanderthalensis** (Neander-völgyi ember): Európában és Nyugat-Ázsiában élt, kb. 40 ezer éve kihalt; génjei kis arányban a mai emberekben is megtalálhatók.
- **Homo sapiens**: **Afrikában** jelent meg kb. 300 ezer éve, majd benépesítette a Földet („Afrikából kiindulás” elmélete).

## Az emberi evolúció fő trendjei
két lábon járás → a kéz felszabadulása, eszközhasználat → az **agytérfogat** növekedése → nyelv, kultúra, társas együttműködés.

> Fontos: az evolúció nem „lépcső”, hanem elágazó **családfa** – egy időben több emberféle is élt.`,
    terms: `főemlősök | Az emlősök rendje, ide tartoznak a majmok és az ember.
hominina | Az emberi fejlődési ág tagjai (az ember és kihalt rokonai).
Australopithecus | Két lábon járó korai hominina; híres lelete „Lucy”.
Homo erectus | Tüzet használó, Afrikából kirajzó előember; magyar lelete Vértesszőlősön.
Neander-völgyi ember | Kihalt emberfaj Európában és Nyugat-Ázsiában.
Homo sapiens | A mai ember faja, Afrikában jelent meg kb. 300 ezer éve.`,
    quiz: `Kik a legközelebbi élő rokonaink? | a csimpánzok és bonobók | a gorillák | a makákók | a gibbonok
Hol jelent meg a Homo sapiens? | Afrikában | Európában | Ázsiában | Ausztráliában
Melyik faj magyarországi lelete a vértesszőlősi „Samu”? | Homo erectus | Homo sapiens | Australopithecus | Homo habilis
Mi volt az egyik legkorábbi emberi jelleg? | két lábon járás | nagy agytérfogat | írás | földművelés`,
    tf: `Az ember a csimpánztól származik. | H | Közös ősünk volt, de nem tőle származunk.
A Neander-völgyi ember génjei kis arányban a mai emberekben is megtalálhatók. | I
Az emberi evolúció elágazó családfa, nem egyenes lépcső. | I`
  } ] },

{ id: 'okologia-e', lvl: 'E', ic: '🌎', t: 'Ökológia és környezetvédelem', sub: 'Ökoszisztémák, globális problémák, természetvédelem', c1: '#087f5b', c2: '#63e6be',
  intro: 'Az ökoszisztémák működése és az ember hatása a bolygóra.',
  lessons: [
  { t: 'Az ökoszisztéma működése', sub: 'Produkció, anyagforgalom, szukcesszió', ic: '♻️',
    text: `## Produkció
- **Bruttó primer produkció:** a termelők által fotoszintézissel megkötött összes energia (szerves anyag).
- **Nettó primer produkció:** ebből a termelők saját légzése után megmaradó rész – ez jut tovább a fogyasztóknak.
- Szintenként a felvett energia kb. **10%-a** épül be (a többi légzéssel hővé alakul, illetve emésztetlenül távozik) – ezért a **produkciós piramis** mindig felfelé szűkül.

## Biogeokémiai ciklusok
- **Szén:** fotoszintézis ↔ légzés, lebontás, égés; tárolók: légkör, óceán, fosszilis tüzelőanyagok.
- **Nitrogén:** a légköri N₂-t csak **nitrogénkötő baktériumok** (pl. pillangósok gyökérgümőiben) tudják megkötni; a **nitrifikáló** baktériumok ammóniából nitrátot, a **denitrifikálók** nitrátból N₂-t képeznek.
- **Foszfor:** nincs jelentős légköri szakasza; a túlzott foszfát **eutrofizációt** okoz.

## Szukcesszió
Az életközösségek **időbeli változása**: pl. egy felhagyott szántón gyomnövények → gyep → cserjés → erdő. A végállapot az adott éghajlaton a **klimaxtársulás** (Magyarországon jellemzően lomberdő; az Alföld egyes részein erdőssztyepp).
- **Elsődleges szukcesszió:** élettelen felszínen indul (pl. csupasz sziklán zuzmókkal).
- **Másodlagos:** meglévő talajon, zavarás után.

## Biomok
Nagy, éghajlat által meghatározott életközösség-típusok: trópusi esőerdő, szavanna, sivatag, mérsékelt övi lomberdő, füves puszta (sztyepp), tajga, tundra.`,
    terms: `bruttó primer produkció | A termelők által fotoszintézissel megkötött összes energia.
nettó primer produkció | A bruttó produkció a termelők légzésével csökkentve.
nitrogénkötő baktérium | A légköri nitrogént megkötni képes baktérium.
denitrifikáció | Nitrát átalakítása légköri nitrogénné baktériumok által.
szukcesszió | Az életközösségek időbeli, egymást követő változása.
klimaxtársulás | A szukcesszió végállapota az adott éghajlaton.
biom | Nagy, éghajlat által meghatározott életközösség-típus (pl. tajga, tundra).`,
    quiz: `Mi a nettó primer produkció? | a bruttó produkció a termelők légzésével csökkentve | a fogyasztók összes energiája | a lebontók produkciója | a napsugárzás teljes energiája
Melyik baktériumok kötik meg a légköri nitrogént? | a nitrogénkötő baktériumok | a denitrifikálók | a tejsavbaktériumok | az ecetsavbaktériumok
Mi a klimaxtársulás? | a szukcesszió végállapota | az első gyomtársulás | egy sivatagi társulás | egy vízi tápláléklánc
Hol indul elsődleges szukcesszió? | élettelen felszínen, pl. csupasz sziklán | felhagyott szántón | leégett erdő talaján | kaszált réten`,
    tf: `A produkciós piramis felfelé mindig szűkül. | I
A foszfornak jelentős légköri szakasza van. | H | A foszforciklusnak nincs jelentős légköri szakasza.
A szukcesszió az életközösségek időbeli változása. | I`
  },
  { t: 'Globális környezeti problémák', sub: 'Klímaváltozás, ózonréteg, biodiverzitás', ic: '🌡️',
    text: `## Az üvegházhatás és a klímaváltozás
A légkör egyes gázai (**CO₂**, **metán**, vízgőz, dinitrogén-oxid) visszatartják a Föld által kisugárzott hő egy részét – ez a természetes **üvegházhatás**, nélküle a Föld átlaghőmérséklete fagypont alatti lenne. Az ember a fosszilis tüzelőanyagok égetésével és erdőirtással **növeli** az üvegházgázok koncentrációját → **globális felmelegedés**: szélsőséges időjárás, a jégtakarók olvadása, tengerszint-emelkedés, fajok elterjedésének változása.

## Az ózonréteg elvékonyodása
A sztratoszféra **ózonrétege** elnyeli az UV-sugárzás nagy részét. A **freonok (CFC-k)** bontják az ózont („ózonlyuk” a sarkok felett). A **montreali jegyzőkönyv** (1987) betiltotta ezeket az anyagokat – az ózonréteg lassan regenerálódik.

## Savas eső
A kén-dioxid és a nitrogén-oxidok vízzel savakat képeznek: károsítják az erdőket, a tavakat, az épületeket.

## A biológiai sokféleség csökkenése
Okai: **élőhelyek pusztítása** (a legfőbb ok), túlhalászás, túlvadászat, szennyezés, **inváziós (özön)fajok** (pl. parlagfű, selyemkóró), klímaváltozás.

## Egyéb
Műanyagszennyezés (mikroműanyagok), vízhiány, talajpusztulás, fényszennyezés.

> **Fenntartható fejlődés:** a jelen igényeinek kielégítése úgy, hogy a jövő nemzedékek lehetőségei ne csorbuljanak.`,
    terms: `üvegházhatás | A légkör egyes gázainak hővisszatartó hatása.
globális felmelegedés | A Föld átlaghőmérsékletének emelkedése az üvegházgázok növekedése miatt.
ózonréteg | A sztratoszféra UV-sugárzást elnyelő rétege.
freon | CFC: ózonbontó vegyület, a montreali jegyzőkönyv betiltotta.
savas eső | Kén- és nitrogén-oxidokból keletkező savas csapadék.
inváziós faj | Özönfaj: idegen, terjeszkedő, az őshonos élővilágot veszélyeztető faj.
biodiverzitás | Biológiai sokféleség: gének, fajok és életközösségek változatossága.
fenntartható fejlődés | A jelen igényeinek kielégítése a jövő nemzedékek lehetőségeinek csorbítása nélkül.`,
    dates: `1987 | A montreali jegyzőkönyv az ózonbontó anyagokról`,
    quiz: `Melyik gáz bontja az ózonréteget? | freonok (CFC) | szén-dioxid | oxigén | nitrogén
Mi a biológiai sokféleség csökkenésének legfőbb oka? | az élőhelyek pusztítása | a fotoszintézis | a vulkánkitörések | a mutációk
Melyik inváziós faj Magyarországon? | parlagfű | kocsányos tölgy | gyöngyvirág | erdei fenyő
Mit tiltott be a montreali jegyzőkönyv? | az ózonbontó anyagokat | a szén-dioxid kibocsátását | a műanyagokat | a vadászatot`,
    tf: `A természetes üvegházhatás nélkül a Föld sokkal hidegebb lenne. | I
A savas esőt főként a freonok okozzák. | H | Kén-dioxid és nitrogén-oxidok okozzák.
A mikroműanyagok a műanyagszennyezés részei. | I`
  },
  { t: 'Természetvédelem Magyarországon', sub: 'Nemzeti parkok, védett fajok', ic: '🦅',
    text: `## A természetvédelem szintjei
- **Fajvédelem:** a veszélyeztetett fajok védelme (védett és **fokozottan védett** fajok; **Vörös Könyv** / vörös lista).
- **Élőhely-védelem:** a fajok csak élőhelyükkel együtt őrizhetők meg.
- **Génmegőrzés:** génbankok, **őshonos háziállatfajták** megőrzése (pl. **szürke marha**, **racka**, **mangalica**, **magyar vizsla**, **puli**).

## Védett területek
- **Nemzeti park:** nagy kiterjedésű, országos jelentőségű természeti érték. Magyarországon **10 nemzeti park** van; az első a **Hortobágyi Nemzeti Park** (1973), amely a világörökség része is.
- **Tájvédelmi körzet**, **természetvédelmi terület**, **Natura 2000** (az EU védett területeinek hálózata), **bioszféra-rezervátum**.
- A **barlangok** és **források** törvény erejénél fogva védettek („ex lege” védett értékek), ahogy a láp, szikes tó, kunhalom, földvár is.

## Néhány fokozottan védett faj
**Parlagi sas**, **túzok** (Európa egyik legnagyobb testű repülni képes madara), **rákosi vipera** (endemikus, csak a Kárpát-medencében), **kerecsensólyom**, **magyar tarsza**.

## Mit tehetsz?
Szelektív hulladékgyűjtés, energiatakarékosság, helyi termékek választása, a védett területek szabályainak betartása.`,
    terms: `nemzeti park | Nagy kiterjedésű, országos jelentőségű, védett természeti terület.
Natura 2000 | Az Európai Unió védett természeti területeinek hálózata.
fokozottan védett faj | A legszigorúbb védelem alatt álló faj.
endemikus faj | Bennszülött faj: csak egy meghatározott területen fordul elő.
ex lege védett | Törvény erejénél fogva védett természeti érték (pl. barlang, forrás).
őshonos háziállat | Hosszú ideje egy területen tenyésztett, hagyományos fajta (pl. szürke marha).
génbank | Fajták és fajok genetikai anyagának megőrzésére szolgáló gyűjtemény.`,
    dates: `1973 | Megalakul a Hortobágyi Nemzeti Park, Magyarország első nemzeti parkja`,
    quiz: `Melyik Magyarország első nemzeti parkja? | Hortobágyi Nemzeti Park | Balaton-felvidéki Nemzeti Park | Kiskunsági Nemzeti Park | Bükki Nemzeti Park
Hány nemzeti park van Magyarországon? | 10 | 5 | 15 | 3
Melyik faj endemikus a Kárpát-medencében? | rákosi vipera | házi veréb | vörös róka | fekete rigó
Melyik őshonos magyar háziállatfajta? | szürke marha | holstein-fríz | merinó | angus`,
    tf: `A barlangok törvény erejénél fogva védettek Magyarországon. | I
A Natura 2000 az ENSZ hálózata. | H | Az Európai Unió hálózata.
A túzok fokozottan védett madár. | I`
  } ] },

{ id: 'szabalyozas-e', lvl: 'E', ic: '🌱', t: 'Növényélettan és viselkedés', sub: 'Növényi hormonok, homeosztázis, etológia', c1: '#d9480f', c2: '#ffa94d',
  intro: 'Hogyan „döntenek” a növények, hogyan tartja egyensúlyban magát a szervezet, és miért viselkednek úgy az állatok, ahogy?',
  lessons: [
  { t: 'Növényi hormonok és mozgások', sub: 'Auxin, tropizmusok', ic: '🌻',
    text: `A növények is érzékelik a környezetet és válaszolnak rá – főleg **növekedéssel**, amelyet **növényi hormonok** (fitohormonok) szabályoznak.

## Fontos növényi hormonok
- **Auxin:** a **szárcsúcsban** termelődik; serkenti a sejtek megnyúlását; felelős a **csúcsdominanciáért** (a csúcsrügy gátolja az oldalrügyek kihajtását – ezért bokrosodik a növény, ha visszavágjuk); gyökeresedést serkent (dugványozás).
- **Gibberellin:** szárnövekedés, a magvak csírázásának serkentése.
- **Citokinin:** sejtosztódás serkentése, az öregedés lassítása.
- **Abszcizinsav:** „stresszhormon” – szárazságban zárja a **gázcserenyílásokat**, nyugalmi állapotot (rügy, mag) idéz elő.
- **Etilén:** gáz halmazállapotú hormon, **a termések érését** gyorsítja (ezért érik gyorsabban a banán mellett az alma).

## Növényi mozgások
- **Tropizmusok:** az inger irányától függő **növekedési** mozgások:
  - **fototropizmus:** a hajtás a fény felé nő – mert az auxin a **fénytől távolabbi oldalra** vándorol, ott nagyobb a megnyúlás, így a hajtás a fény felé hajlik;
  - **gravitropizmus:** a gyökér lefelé, a hajtás felfelé nő.
- **Nasztiák:** az inger irányától független mozgások (pl. a **tulipán** virágának nyílása melegben, a **mimóza** levélkéinek összecsukódása érintésre).

## Fotoperiodizmus
A virágzást a nappalok hossza szabályozza: **rövidnappalos** (pl. krizantém) és **hosszúnappalos** (pl. búza) növények.`,
    terms: `auxin | Növényi hormon: a sejtek megnyúlását serkenti, csúcsdominanciát okoz.
csúcsdominancia | A csúcsrügy gátolja az oldalrügyek kihajtását (auxin hatására).
etilén | Gáz halmazállapotú növényi hormon, a termésérést gyorsítja.
abszcizinsav | Növényi stresszhormon, szárazságban zárja a gázcserenyílásokat.
tropizmus | Az inger irányától függő növekedési mozgás (pl. fototropizmus).
nasztia | Az inger irányától független növényi mozgás (pl. virágnyílás).
fotoperiodizmus | A növények reakciója a nappalok hosszára (pl. virágzás).`,
    quiz: `Miért hajlik a hajtás a fény felé? | az auxin az árnyékos oldalon gyűlik össze, ott jobban nyúlnak a sejtek | a fény oldalán nő gyorsabban | a gyökér húzza | a víz miatt
Melyik hormon gyorsítja a termések érését? | etilén | auxin | citokinin | gibberellin
Mi a csúcsdominancia? | a csúcsrügy gátolja az oldalrügyek kihajtását | a gyökér csúcsa nő a leggyorsabban | a levelek a csúcson nagyobbak | a virág a csúcson nyílik
Milyen mozgás a mimóza levélkéinek összecsukódása érintésre? | nasztia | fototropizmus | gravitropizmus | fotoperiodizmus`,
    tf: `Az abszcizinsav szárazságban zárja a gázcserenyílásokat. | I
A gyökér gravitropizmusa miatt felfelé nő. | H | A gyökér lefelé nő.
A tropizmus az inger irányától függő mozgás. | I`
  },
  { t: 'Homeosztázis a gyakorlatban', sub: 'Vércukor, testhőmérséklet, folyadékháztartás', ic: '⚖️',
    text: `A **homeosztázis** a belső környezet (vér, szövetnedv) viszonylagos állandósága, amelyet az **ideg- és hormonrendszer** közösen biztosít, főleg **negatív visszacsatolással**.

## A vércukorszint szabályozása (kb. 4–6 mmol/l éhgyomorra)
- Étkezés után emelkedik → a hasnyálmirigy **inzulint** választ ki → a sejtek (izom, zsír) felveszik a glükózt, a máj és az izom **glikogént** raktároz → a vércukorszint csökken.
- Éhezéskor, munkavégzéskor csökken → **glukagon** (és stresszben **adrenalin**) → a máj glikogénbontása, glükózleadás → a vércukorszint emelkedik.

## A testhőmérséklet szabályozása (kb. 37 °C)
A szabályozó központ a **hipotalamuszban** van.
- **Melegben:** a bőr erei **kitágulnak** (több hő ad le), **izzadás** (a párolgás hűt).
- **Hidegben:** a bőr erei **összeszűkülnek**, **izomremegés** (didergés) hőt termel, „libabőr”; tartósan a pajzsmirigyhormonok fokozzák az anyagcserét.

## A víz- és sóháztartás
Ha kevés vizet iszunk, nő a vér ozmotikus koncentrációja → a hipotalamusz érzékeli → **szomjúság** és **ADH**-kiválasztás → a vese több vizet szív vissza → kevesebb, töményebb vizelet.

## Láz
A láz nem a szabályozás „elromlása”: a hipotalamusz **magasabb alapértékre állítja** a testhőt, ami segíti a kórokozók elleni védekezést.`,
    terms: `homeosztázis | A belső környezet viszonylagos állandósága.
hipotalamusz | A köztiagy része, a testhő, a vízháztartás és a hormonrendszer egyik fő szabályozó központja.
negatív visszacsatolás | A kimenet visszahat és csökkenti a változást kiváltó folyamatot.
izzadás | A bőr verejtékmirigyeinek működése; a párolgás hűti a testet.
érszűkület | Az erek összehúzódása; hidegben csökkenti a hőleadást.
láz | A testhő szabályozott emelkedése a hipotalamusz magasabb alapértékre állításával.`,
    quiz: `Melyik hormon hat a máj glikogénbontására éhezéskor? | glukagon | inzulin | ADH | tiroxin
Hol van a testhőmérséklet szabályozó központja? | a hipotalamuszban | a kisagyban | a gerincvelőben | a vesében
Mi történik a bőr ereivel melegben? | kitágulnak | összeszűkülnek | elzáródnak | nem változnak
Mi történik, ha keveset iszunk? | ADH-kiválasztás, töményebb vizelet | több, hígabb vizelet | csökken az ADH | megáll a vese`,
    tf: `A láz a hőszabályozás teljes elromlását jelenti. | H | A hipotalamusz magasabb alapértékre állítja a testhőt.
Az izomremegés hőt termel. | I
A homeosztázist az ideg- és a hormonrendszer közösen biztosítja. | I`
  },
  { t: 'Etológia – az állatok viselkedése', sub: 'Öröklött és tanult viselkedés', ic: '🐦',
    text: `Az **etológia** az állatok viselkedését vizsgáló tudomány. Megalapítói: **Konrad Lorenz**, **Niko Tinbergen** és **Karl von Frisch** – 1973-ban közösen kaptak Nobel-díjat.

## Öröklött viselkedés
- **Feltétlen reflex:** egyszerű, gyors válasz (pl. pislogás).
- **Öröklött mozgásmintázat (öröklött cselekvéssor):** bonyolult, a faj minden egyedénél azonos lefolyású viselkedés (pl. a pók hálószövése, a szürke lúd tojásvisszagörgető mozgása). **Kulcsinger** (jelinger) indítja be: pl. a tüskés pikó hímje a **piros hasú** tárgyakat támadja.

## Tanult viselkedés
- **Bevésődés (imprinting):** egy rövid, érzékeny időszakban rögzülő tanulás – a kikelt kislibák az első mozgó tárgyat (Lorenz kísérletében magát Lorenzt) követik anyjukként.
- **Hozzászokás (habituáció):** az ismétlődő, következmény nélküli ingerre adott válasz gyengül.
- **Feltételes reflex** (klasszikus kondicionálás, Pavlov).
- **Operáns tanulás** (próba–szerencse, jutalom és büntetés alapján).
- **Utánzás**, **belátásos tanulás** (pl. a csimpánz ládákat rak egymásra, hogy elérje a banánt).

## Társas viselkedés
**Rangsor (dominanciahierarchia)**, **territórium** (terület) védelme, **kommunikáció** (pl. méhtánc, madárének), **önfeláldozó (altruista)** viselkedés a rokonok javára.`,
    terms: `etológia | Az állatok viselkedését vizsgáló tudomány.
öröklött mozgásmintázat | A faj egyedeinél azonos lefolyású, öröklött, bonyolult viselkedéssor.
kulcsinger | Jelinger: az öröklött viselkedést beindító, jellegzetes inger.
bevésődés | Imprinting: egy érzékeny időszakban gyorsan rögzülő, tartós tanulás.
habituáció | Hozzászokás: az ismétlődő, következmény nélküli ingerre adott válasz gyengülése.
operáns tanulás | Tanulás a cselekvés következményei (jutalom, büntetés) alapján.
territórium | Az állat által védett terület.
altruizmus | Önfeláldozó viselkedés, amely más (gyakran rokon) egyedeknek kedvez.`,
    dates: `1973 | Lorenz, Tinbergen és von Frisch közös Nobel-díja`,
    quiz: `Ki írta le a kislibák bevésődését? | Konrad Lorenz | Pavlov | Darwin | Mendel
Mi a habituáció? | az ismétlődő, következmény nélküli ingerre adott válasz gyengülése | egy öröklött reflex | a bevésődés másik neve | a territórium védelme
Mi indítja be a tüskés pikó hímjének támadását? | a piros has mint kulcsinger | a kék szín | a hang | a hőmérséklet
Melyik a belátásos tanulás példája? | a csimpánz ládákat rak egymásra a banánért | a pók hálószövése | a pislogás | a kislibák követése`,
    tf: `A bevésődés bármikor, az élet bármely szakaszában egyformán könnyen létrejön. | H | Rövid, érzékeny időszakhoz kötött.
A pók hálószövése öröklött viselkedés. | I
Az etológia megalapítói 1973-ban Nobel-díjat kaptak. | I`
  } ] }
);
