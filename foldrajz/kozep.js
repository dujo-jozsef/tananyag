/* Föci-Pálya – KÖZÉP szint */
COURSE.tracks.push(
{ id: 'kozetburok', lvl: 'K', ic: '🌋', t: 'A kőzetburok folyamatai', sub: 'Lemeztektonika, vulkánok, földrengések, felszínformálás', c1: '#e8590c', c2: '#ffc078',
  intro: 'Miért vannak hegységek, vulkánok és földrengések éppen ott, ahol vannak? A lemeztektonika elmélete mindezt megmagyarázza.',
  lessons: [
  { t: 'Lemeztektonika', sub: 'Mozgó kőzetlemezek és lemezhatárok', ic: '🧩',
    text: `**Alfred Wegener** 1912-ben vetette fel a **kontinensvándorlás** elméletét: a kontinensek egykor egyetlen őskontinenst (**Pangea**) alkottak, majd szétváltak. Bizonyítékai: a partvonalak illeszkedése (Dél-Amerika és Afrika), azonos kőzetek és ősmaradványok az óceánok két partján, egykori jégkorszak nyomai ma trópusi területeken.
Az elméletet az 1960-as években a **lemeztektonika** váltotta fel, amely a mozgás okát is megmagyarázza.

## A mozgás oka
A kőzetburok (litoszféra) kb. 7 nagy és sok kisebb **kőzetlemezre** tagolódik. Ezek évente néhány cm-t mozdulnak el. A mozgást a köpenyben zajló **hőáramlás (konvekció)** és a lemezek saját súlya hajtja.

## A lemezhatárok típusai
**1. Távolodó (széttartó) lemezszegély** – a lemezek eltávolodnak egymástól; a résen magma nyomul fel, **új óceáni kéreg** keletkezik.
- Óceán közepén: **óceánközépi hátság** (pl. Közép-atlanti-hátság, rajta **Izland**).
- Szárazföldön: **hasadékvölgy** (pl. Kelet-afrikai-árokrendszer).

**2. Közeledő (ütköző) lemezszegély** – a lemezek egymásnak ütköznek.
- **Óceáni + szárazföldi:** a nehezebb óceáni lemez a szárazföldi alá bukik (**alábukás, szubdukció**) → **mélytengeri árok** és **vulkáni hegység** (pl. Andok, Perui-árok).
- **Óceáni + óceáni:** alábukás → mélytengeri árok + **szigetív** (pl. Japán, Mariana-árok – a Föld legmélyebb pontja, kb. 11 km).
- **Szárazföldi + szárazföldi:** egyik sem bukik alá, a kéreg feltorlódik → **gyűrthegység** (pl. **Himalája**: az Indiai-lemez ütközik az Eurázsiai-lemezzel).

**3. Elcsúszó (transzform) lemezszegély** – a lemezek elcsúsznak egymás mellett; kéreg nem keletkezik és nem is semmisül meg, de erős **földrengések** vannak (pl. **Szent András-törésvonal**, Kalifornia).`,
    terms: `kontinensvándorlás | Wegener elmélete, mely szerint a kontinensek egykor egy őskontinenst alkottak, majd szétváltak.
Pangea | Az egykori, egyetlen őskontinens.
lemeztektonika | Az elmélet, amely szerint a kőzetburok lemezekre tagolódik, és ezek a köpeny áramlásai miatt mozognak.
kőzetlemez | A litoszféra egy nagy, merev darabja, amely az asztenoszférán mozog.
távolodó lemezszegély | Ahol a lemezek eltávolodnak egymástól, és új óceáni kéreg keletkezik.
óceánközépi hátság | Az óceánok közepén húzódó, vulkanikus hegyvonulat a távolodó lemezszegély mentén.
alábukás (szubdukció) | Az óceáni lemez lebukása egy másik lemez alá.
mélytengeri árok | Az alábukási zónában kialakuló, keskeny, nagyon mély mélyedés az óceánban.
gyűrthegység | Kőzetrétegek feltorlódásával, gyűrődésével keletkezett hegység (pl. Himalája, Alpok).
transzform lemezszegély | Ahol a lemezek egymás mellett elcsúsznak.`,
    quiz: `Ki fogalmazta meg a kontinensvándorlás elméletét? | Alfred Wegener | Charles Darwin | Isaac Newton | Alexander von Humboldt
Hol keletkezik új óceáni kéreg? | az óceánközépi hátságokon | a mélytengeri árkokban | a gyűrthegységekben | a transzform vetőknél
Hogyan keletkezett a Himalája? | két szárazföldi lemez ütközésével | két lemez távolodásával | forrópont fölött | elcsúszó lemezszegélyen
Mi történik az óceáni és a szárazföldi lemez ütközésekor? | az óceáni lemez alábukik | a szárazföldi lemez alábukik | mindkettő feltorlódik | semmi
Melyik ország fekszik az óceánközépi hátságon? | Izland | Japán | Nagy-Britannia | Madagaszkár
Mi hajtja a kőzetlemezek mozgását? | a köpeny hőáramlása | a Hold vonzása | a szél | a tengeráramlások
Melyik elcsúszó lemezszegély? | Szent András-törésvonal | Közép-atlanti-hátság | Mariana-árok | Kelet-afrikai-árok`,
    tf: `A Föld legmélyebb pontja a Mariana-árokban van. | I
Az Andok két szárazföldi lemez ütközésével keletkezett. | H | Az óceáni Nazca-lemez a Dél-amerikai-lemez alá bukik.
A kőzetlemezek évente néhány centimétert mozdulnak el. | I`,
    dates: `1912 | Wegener közzéteszi a kontinensvándorlás elméletét`
  },
  { t: 'Vulkánosság és földrengések', sub: 'Működés, típusok, veszélyek', ic: '🌋',
    text: `## A vulkánok
A **vulkán** a felszínre törő magma (a felszínen: **láva**) és törmelék által felépített hegy. Részei: **magmakamra, kürtő, kráter**; kitörésekor láva, **vulkáni hamu, gázok** távoznak.

**Típusok a magma jellege szerint:**
- **Hasadékvulkán / pajzsvulkán:** híg, bázikus (bazaltos) láva, csendes kiömlés, lapos lejtő (pl. **Hawaii – Mauna Loa**, Izland).
- **Rétegvulkán (sztratovulkán):** sűrű, savanyú (andezites) magma, sok gáz, **robbanásos** kitörés; láva- és hamurétegek váltakoznak, meredek kúp (pl. **Vezúv, Etna, Fuji, Mount St. Helens**).

**Hol vannak vulkánok?** Főleg a lemezszegélyeken: a **Csendes-óceáni Tűzgyűrű** mentén (alábukás), az óceánközépi hátságokon (távolodás), valamint a **forrópontok** felett a lemezek belsejében (Hawaii).
**Utóvulkáni működés:** gejzír, hévforrás, szénsavas forrás, mofetta (pl. Izland, Yellowstone; Magyarországon a Mátrában mofetta).

## Földrengések
A kőzetlemezek mozgása miatt a kőzetekben feszültség halmozódik fel, majd hirtelen elmozdulással kioldódik. A rengés kiindulópontja a mélyben a **rengésfészek (hipocentrum)**, a felette lévő felszíni pont a **rengésközpont (epicentrum)**.
- **Erősség (magnitúdó):** a felszabaduló energia, **Richter-skála** (minden egész fok kb. 32-szeres energiát jelent).
- **Hatás (intenzitás):** a pusztítás mértéke, pl. 12 fokozatú Mercalli-skála.
- A tengerfenék elmozdulásakor **cunami** (szökőár) keletkezhet: hatalmas, a parton akár több tíz méter magasra felcsapó hullám (pl. 2004 Indiai-óceán, 2011 Japán).

> Magyarországon is vannak kisebb földrengések; a legismertebb az 1956-os dunaharaszti rengés.`,
    terms: `vulkán | A felszínre törő magma és vulkáni törmelék által felépített hegy.
láva | A felszínre jutott magma.
pajzsvulkán | Híg, bazaltos lávából felépült, lapos lejtőjű vulkán (pl. Mauna Loa).
rétegvulkán | Láva- és hamurétegekből felépülő, meredek kúpú, robbanásos kitörésű vulkán (pl. Vezúv).
forrópont | A köpenyből feláramló forró anyag felszíni megjelenése a lemezek belsejében (pl. Hawaii).
Csendes-óceáni Tűzgyűrű | A Csendes-óceánt körülvevő, sok vulkánnal és földrengéssel jellemezhető övezet.
rengésfészek (hipocentrum) | A földrengés kiindulópontja a mélyben.
rengésközpont (epicentrum) | A rengésfészek feletti felszíni pont.
magnitúdó | A földrengés során felszabaduló energia mértéke (Richter-skála).
cunami | Tenger alatti földrengés vagy vulkánkitörés által keltett hatalmas hullám.`,
    quiz: `Melyik robbanásos kitörésű rétegvulkán? | Vezúv | Mauna Loa | Kilauea | Hekla hasadék
Mi az epicentrum? | a rengésfészek feletti felszíni pont | a rengés kiindulópontja a mélyben | a vulkán krátere | a lemezhatár
Melyik skála a földrengés magnitúdóját méri? | Richter-skála | Mercalli-skála | Beaufort-skála | Celsius-skála
Hol alakult ki Hawaii? | egy forrópont felett | két lemez ütközésénél | óceánközépi hátságon | gyűrthegységben
Mi a cunami? | tenger alatti rengés keltette óriáshullám | heves trópusi vihar | vulkáni hamufelhő | áradás a folyón
Miért robbanásos a rétegvulkánok kitörése? | sűrű, gázdús magma | híg bazaltláva | kevés gáz | víz alatti kitörés`,
    tf: `A legtöbb vulkán a lemezszegélyek mentén található. | I
A Richter-skálán minden egész fok kb. 32-szeres energiát jelent. | I
A gejzír a rétegvulkánok kitörésének egyik fázisa. | H | Utóvulkáni működés: forró víz és gőz időszakos feltörése.`,
    dates: `79 | A Vezúv kitörése elpusztítja Pompejit
1883 | A Krakatau vulkán kitörése
2004 | Indiai-óceáni földrengés és cunami
2011 | Tóhokui földrengés és cunami, fukusimai atombaleset`
  },
  { t: 'A felszín formálása', sub: 'Mállás, folyók, jég, szél, karszt', ic: '🏜️',
    text: `A felszínt **belső erők** (lemezmozgás, vulkánosság, hegységképződés) emelik, a **külső erők** (víz, jég, szél, gravitáció) pedig lepusztítják. A külső erők energiaforrása a **Nap**.

## Mállás
A kőzetek helyben történő aprózódása és átalakulása.
- **Fizikai (aprózódás):** hőingás (sivatagokban), **fagyaprózódás** (a repedésben megfagyó víz kitágul).
- **Kémiai mállás:** pl. a mészkő oldódása szénsavas vízben – ez a **karsztosodás**.

## A folyóvíz munkája
**Felső szakasz:** nagy esés, **bevágódás** → V alakú völgy, vízesés, zuhatag.
**Középső szakasz:** oldalazó erózió, **kanyarulatok (meanderek)**.
**Alsó szakasz:** kis esés, **feltöltés (akkumuláció)** → árterek, **delta** (pl. Nílus, Duna) vagy **tölcsértorkolat** (ahol erős az árapály, pl. Temze, Elba).

## A jég munkája
A **gleccserek (jégárak)** U alakú völgyeket (**teknővölgy**) vájnak, és **morénát** (jég által szállított törmeléket) raknak le. Tenger által elárasztott teknővölgy a **fjord** (Norvégia).

## A szél munkája
Száraz területeken a szél **kifúj, koptat** és **felhalmoz**: **homokdűnék** (Szahara; Magyarországon a Duna–Tisza közén és a Nyírségben); a finom port lerakva **löszt** hoz létre.

## Karsztjelenségek
A mészkő oldódásával: **víznyelő, töbör, barlang, cseppkő** (felülről lelógó: **függőcseppkő**, alulról növő: **állócseppkő**). Magyarországon: **Aggteleki-karszt (Baradla-barlang, világörökség)**, Bükk, Mecsek, Budai-hegység.`,
    terms: `belső erők | A Föld belső energiájából eredő, felszínt emelő, alakító erők (lemezmozgás, vulkánosság).
külső erők | A Nap energiájából eredő, felszínt pusztító és feltöltő erők (víz, jég, szél).
mállás | A kőzetek helyben történő aprózódása és kémiai átalakulása.
fagyaprózódás | A repedésekben megfagyó víz kitágulása szétfeszíti a kőzetet.
bevágódás | A folyó mélyíti a medrét (főleg a felső szakaszon).
meander | A folyó kanyarulata a kis esésű szakaszon.
delta | A folyó torkolatánál lerakott hordalékból épülő, ágakra szakadó síkság.
teknővölgy | A gleccser által kivájt U alakú völgy.
fjord | Tenger által elárasztott, egykori gleccservölgy.
karsztosodás | A mészkő szénsavas vízben történő oldódása és az így keletkező felszínformák kialakulása.
cseppkő | A barlangban a csepegő vízből kiváló mészkőképződmény.`,
    quiz: `Milyen alakú völgyet váj a gleccser? | U alakú | V alakú | S alakú | lapos
Mi a fjord? | elárasztott gleccservölgy | folyódelta | homokdűne | vulkáni kráter
Melyik szakaszon jellemző a bevágódás? | felső szakasz | középső szakasz | alsó szakasz | torkolat
Melyik kőzet karsztosodik? | mészkő | gránit | bazalt | homokkő
Hogyan hívjuk az alulról felfelé növő cseppkövet? | állócseppkő | függőcseppkő | sztalaktit | töbör
Mi a külső erők energiaforrása? | a Nap | a Föld belső hője | a Hold | a mágneses tér
Hol van a Baradla-barlang? | Aggteleki-karszt | Bükk | Mecsek | Bakony`,
    tf: `A Duna a Fekete-tengerbe deltával torkollik. | I
A fagyaprózódás kémiai mállás. | H | Fizikai mállás (aprózódás).
A lösz a szél által lerakott üledék. | I`
  } ] },

{ id: 'legkor', lvl: 'K', ic: '🌬️', t: 'A légkör', sub: 'Hőmérséklet, légnyomás, szelek, időjárás', c1: '#1c7ed6', c2: '#a5d8ff',
  intro: 'Miért fúj a szél, honnan jön az eső, és miért meleg az Egyenlítő? A légkör folyamatait értve az időjárás-jelentés is mást mond majd.',
  lessons: [
  { t: 'A légkör felmelegedése', sub: 'Sugárzás, hőmérséklet, üvegházhatás', ic: '🌡️',
    text: `## A légkör energiaforrása
A légkör a **Nap** sugárzásából kapja az energiát, de nem közvetlenül: a napsugárzás nagy része áthalad a levegőn, és a **földfelszínt** melegíti fel. A felszín **hősugárzást** bocsát ki, ezt nyeli el a levegő. Ezért a levegő **alulról melegszik**, és a troposzférában felfelé haladva hűl (kb. **0,6 °C / 100 m**).

## Mitől függ a hőmérséklet?
- **Napsugarak hajlásszöge** – minél meredekebben érkeznek, annál jobban melegítenek (Egyenlítő ↔ sarkok; nyár ↔ tél).
- **Tengerszint feletti magasság** – felfelé hűvösebb.
- **A felszín anyaga és színe** – a világos felszín (hó, jég) sokat **visszaver** (nagy az **albedója**), a sötét elnyel.
- **Szárazföld vagy víz** – a víz lassan melegszik és lassan hűl → a tengerpart éghajlata **kiegyenlített (óceáni)**; a szárazföld gyorsan melegszik és hűl → **szélsőséges (kontinentális)**.
- **Tengeráramlások** (pl. a meleg Golf-áramlat Nyugat-Európát melegíti).

## Hőmérsékleti adatok
- **Napi középhőmérséklet**, **évi középhőmérséklet**.
- **Hőingás:** a legmagasabb és a legalacsonyabb hőmérséklet különbsége (napi vagy évi). Pl. ha a júliusi átlag 21 °C, a januári −2 °C → évi közepes hőingás 23 °C.
- **Izoterma:** az azonos hőmérsékletű pontokat összekötő vonal.

## Az üvegházhatás
A légkör egyes gázai (**vízgőz, szén-dioxid, metán**) átengedik a napsugárzást, de a felszín hősugárzásának egy részét elnyelik és visszasugározzák. E **természetes üvegházhatás** nélkül a Föld átlaghőmérséklete kb. −18 °C lenne a mai kb. +15 °C helyett. Az emberi kibocsátás ezt **erősíti** → globális felmelegedés.`,
    terms: `hősugárzás | A felmelegedett földfelszín által kibocsátott (infravörös) sugárzás, amely a levegőt melegíti.
albedó | A felszín fényvisszaverő képessége; a hó és a jég albedója nagy.
hőingás | A legmagasabb és a legalacsonyabb hőmérséklet különbsége egy időszakban.
izoterma | Az azonos hőmérsékletű pontokat összekötő vonal a térképen.
óceáni éghajlat | Kiegyenlített, kis hőingású, csapadékos éghajlat a tengerek hatására.
kontinentális éghajlat | Szélsőséges, nagy hőingású, szárazabb éghajlat a kontinensek belsejében.
üvegházhatás | Egyes légköri gázok visszatartják a felszín hősugárzását, ezáltal melegítik a légkört.
üvegházgázok | A hősugárzást elnyelő gázok: vízgőz, szén-dioxid, metán, dinitrogén-oxid.`,
    quiz: `Mi melegíti közvetlenül a levegőt? | a földfelszín hősugárzása | a napsugárzás közvetlenül | a Föld belső hője | a szél
Mennyivel hűl a levegő 100 m emelkedéskor a troposzférában? | kb. 0,6 °C | kb. 6 °C | kb. 0,1 °C | kb. 1,5 °C
Ha a júliusi átlag 22 °C, a januári −3 °C, mennyi az évi hőingás? | 25 °C | 19 °C | 22 °C | 3 °C
Melyik felszín albedója a legnagyobb? | friss hó | erdő | tenger | aszfalt
Mi az izoterma? | azonos hőmérsékletű pontokat összekötő vonal | azonos magasságú pontokat összekötő vonal | azonos légnyomású pontokat összekötő vonal | azonos csapadékú pontokat összekötő vonal
Melyik NEM üvegházgáz? | nitrogén | szén-dioxid | metán | vízgőz
Mekkora lenne a Föld átlaghőmérséklete természetes üvegházhatás nélkül? | kb. −18 °C | kb. +15 °C | kb. 0 °C | kb. −50 °C`,
    tf: `A tengerparton kisebb az évi hőingás, mint a kontinensek belsejében. | I
A Golf-áramlat hideg tengeráramlás. | H | Meleg áramlás, Nyugat- és Észak-Európát melegíti.
Az üvegházhatás teljesen az ember által okozott jelenség. | H | Természetes jelenség, az ember csak erősíti.`
  },
  { t: 'Légnyomás és szelek', sub: 'Ciklonok, anticiklonok, általános légkörzés', ic: '💨',
    text: `## Légnyomás
A légnyomás a levegőoszlop súlyából származó nyomás. Tengerszinten átlagosan kb. **1013 hPa**; felfelé csökken. Az azonos légnyomású pontokat összekötő vonal az **izobár**.
- Ahol a levegő **felmelegszik**, ott kitágul és **felemelkedik** → **alacsony nyomás**.
- Ahol **lehűl**, ott **leszáll** → **magas nyomás**.

## A szél
A **szél** a levegő vízszintes mozgása a **magasabb nyomású helyről az alacsonyabb felé**. Minél nagyobb a nyomáskülönbség, annál erősebb. A Föld forgása miatt (Coriolis-erő) az északi félgömbön **jobbra** térül.

## Ciklon és anticiklon
- **Ciklon (alacsony nyomású légörvény):** a levegő befelé áramlik és **felemelkedik** → felhőképződés, **csapadék**, borult idő. Az északi félgömbön az óramutató járásával **ellentétesen** forog.
- **Anticiklon (magas nyomású légörvény):** a levegő **leszáll** és kifelé áramlik → **derült, száraz** idő (nyáron meleg, télen hideg). Az északi félgömbön az óramutató járásával **megegyezően** forog.

## Az általános légkörzés
- Az Egyenlítőn a felmelegedő levegő felszáll → **egyenlítői alacsony nyomás**, sok csapadék.
- A térítők táján (kb. 30°) a levegő leszáll → **térítői magas nyomás** → itt vannak a nagy **sivatagok**.
- A térítőktől az Egyenlítő felé fúj a **passzátszél** (az északi félgömbön északkeletről).
- A térítőktől a sarkok felé fúj a **nyugati szél** (mérsékelt öv: ciklonok, változékony idő).
- A sarkok fölött hideg, magas nyomás, onnan **sarki keleti szél** fúj.

## Helyi szelek és monszun
- **Parti szél:** nappal a tenger felől, éjjel a szárazföld felől fúj.
- **Hegy-völgyi szél:** nappal felfelé (völgyi), éjjel lefelé (hegyi).
- **Monszun:** évszakosan irányt váltó szél (Dél- és Kelet-Ázsia): **nyáron** az óceán felől, nedves, nagy esőzések; **télen** a szárazföld felől, száraz.`,
    terms: `légnyomás | A levegőoszlop súlyából származó nyomás; tengerszinten átlagosan kb. 1013 hPa.
izobár | Az azonos légnyomású pontokat összekötő vonal.
szél | A levegő vízszintes áramlása a magasabb nyomású területről az alacsonyabb felé.
ciklon | Alacsony nyomású légörvény; felhős, csapadékos időt hoz.
anticiklon | Magas nyomású légörvény; derült, száraz időt hoz.
passzátszél | A térítői magas nyomású övből az Egyenlítő felé fújó állandó szél.
nyugati szél | A mérsékelt övben uralkodó, nyugatról fújó szél, amely ciklonokat szállít.
monszun | Évszakosan irányt váltó szél; nyáron az óceán felől esőt hoz.
parti szél | Nappal a tenger felől, éjjel a szárazföld felől fújó helyi szél.`,
    quiz: `Honnan hová fúj a szél? | a magasabb nyomású helyről az alacsonyabb felé | az alacsonyabb nyomású helyről a magasabb felé | mindig nyugatról keletre | a hidegebb helyről a melegebb felé mindig felfelé
Milyen időt hoz az anticiklon? | derült, száraz | esős, borult | viharos, havas | ködös, párás mindig
Mi az átlagos légnyomás tengerszinten? | kb. 1013 hPa | kb. 100 hPa | kb. 760 hPa | kb. 500 hPa
Melyik szél fúj a térítőktől az Egyenlítő felé? | passzátszél | nyugati szél | sarki keleti szél | monszun télen
Miért vannak sivatagok a térítők környékén? | leszálló levegő, magas nyomás | felszálló levegő | hideg tengeráramlás mindenhol | magas hegységek
Mikor fúj a parti szél a tenger felől? | nappal | éjjel | csak télen | csak viharban
Milyen szél hozza a nagy esőzéseket nyáron Indiában? | nyári monszun | passzát | főn | bóra`,
    tf: `A ciklon az északi félgömbön az óramutató járásával ellentétesen forog. | I
Az izobár az azonos hőmérsékletű pontokat köti össze. | H | Az azonos légnyomásúakat.
A mérsékelt övben a nyugati szelek uralkodnak. | I`
  },
  { t: 'Felhők, csapadék, időjárási frontok', sub: 'Páratartalom, front, előrejelzés', ic: '🌧️',
    text: `## Páratartalom és felhőképződés
A levegő vízgőzt tartalmaz. Minél **melegebb** a levegő, annál **több vízgőzt** képes befogadni. Ha a levegő **lehűl**, a **harmatpont** alatt a vízgőz kicsapódik: apró vízcseppek, jégkristályok jönnek létre → **felhő, köd**.
- **Abszolút páratartalom:** g/m³-ben mért vízgőzmennyiség.
- **Relatív páratartalom:** a tényleges vízgőzmennyiség a lehetséges legnagyobbhoz képest, %-ban. 100% = **telített** levegő.

A levegő leggyakrabban **felemelkedéskor** hűl le: felmelegedéskor (zivatarfelhő), hegyoldalon felfelé kényszerülve (**domborzati csapadék**: a szél felőli oldal csapadékos, a szélárnyékos száraz) vagy front mentén.

## Csapadékfajták
**Hulló:** eső, hó, jégeső, ónos eső. **Talajmenti (lecsapódó):** harmat, dér, zúzmara, köd.
A csapadékot mm-ben mérjük (1 mm = 1 liter/m²).

## Légtömegek és frontok
**Légtömeg:** nagy kiterjedésű, egységes hőmérsékletű és páratartalmú levegő. A különböző légtömegek határa a **front**.
- **Hidegfront:** hideg levegő nyomul be, és a meleget hirtelen felemeli → heves zivatar, záporok, szél, majd **lehűlés** és kitisztulás.
- **Melegfront:** meleg levegő csúszik fel lassan a hidegre → hosszan tartó, csendes eső, majd **felmelegedés**.

## Időjárás-előrejelzés
Meteorológiai állomások, **műholdak**, **radarok**, időjárási ballonok adatait számítógépes modellek dolgozzák fel. Az előrejelzés néhány napra megbízható.

## Éghajlati elemek
Hőmérséklet, csapadék, napsütéses órák száma, szél, légnyomás, páratartalom. Ezeket ábrázolja a **klímadiagram** (oszlop: havi csapadék; vonal: havi középhőmérséklet).`,
    terms: `harmatpont | Az a hőmérséklet, amelyre lehűlve a levegő telítetté válik, és a vízgőz kicsapódik.
relatív páratartalom | A levegő tényleges vízgőztartalma a telítettséghez viszonyítva, %-ban.
domborzati csapadék | Hegység szél felőli oldalán, a levegő felemelkedése és lehűlése miatt hulló csapadék.
szélárnyék | A hegység szélárnyékos, száraz oldala.
légtömeg | Nagy kiterjedésű, egységes hőmérsékletű és páratartalmú levegőtömeg.
front | Két különböző légtömeg határfelülete.
hidegfront | Betörő hideg levegő; heves zivatarokkal és lehűléssel jár.
melegfront | Lassan felsikló meleg levegő; tartós csendes esővel és felmelegedéssel jár.
klímadiagram | Egy hely havi középhőmérsékletét és csapadékát ábrázoló grafikon.`,
    quiz: `Mi történik, ha a levegő a harmatpont alá hűl? | a vízgőz kicsapódik | a levegő felmelegszik | a nyomás nő | semmi
Hány liter víz hullik egy négyzetméterre 1 mm csapadéknál? | 1 liter | 10 liter | 0,1 liter | 100 liter
Milyen időt hoz a hidegfront? | heves zivatar, majd lehűlés | tartós csendes eső, majd felmelegedés | derült idő | ködös, szélcsendes idő
Melyik talajmenti csapadék? | dér | hó | jégeső | ónos eső
Melyik oldal a csapadékosabb egy hegységnél? | a szél felőli | a szélárnyékos | mindkettő egyforma | a déli mindig
Mit mutat az oszlop a klímadiagramon? | a havi csapadékot | a havi középhőmérsékletet | a napsütést | a szélsebességet`,
    tf: `A melegebb levegő több vízgőzt tud befogadni. | I
A melegfront heves, rövid záporokat hoz. | H | Tartós, csendes esőt.
100%-os relatív páratartalomnál a levegő telített. | I`
  } ] },

{ id: 'vizburok', lvl: 'K', ic: '🌊', t: 'A vízburok', sub: 'Tengerek, folyók, tavak, felszín alatti vizek', c1: '#0b7285', c2: '#66d9e8',
  intro: 'A víz körforgása összeköti a gömbhéjakat. Megismered a tengerek mozgásait, a folyók vízjárását és a felszín alatti vizeket.',
  lessons: [
  { t: 'Az óceánok és tengerek', sub: 'Sótartalom, hullám, árapály, áramlások', ic: '🐋',
    text: `## A világtenger
Az óceánok és tengerek összefüggő vízfelülete. **Óceánok:** **Csendes-** (a legnagyobb és legmélyebb), **Atlanti-**, **Indiai-**, **Déli-** és **Jeges-tenger** (Északi-sarki-óceán).
**Tengertípusok:** **peremtenger** (az óceán széle, szigetek határolják, pl. Északi-tenger), **beltenger** (szárazföldbe mélyen benyúló, szűk szoros köti az óceánhoz, pl. **Földközi-tenger, Balti-tenger, Fekete-tenger**).

## Sótartalom
Átlagosan **35 ‰** (35 g só / 1 kg víz). **Magasabb**, ahol erős a párolgás és kevés a csapadék és a befolyás (pl. Vörös-tenger ~40 ‰). **Alacsonyabb**, ahol sok a folyóvíz és kicsi a párolgás (pl. **Balti-tenger** néhány ‰).

## A tengervíz mozgásai
- **Hullámzás:** a **szél** kelti. A vízrészecskék körpályán mozognak, a víz nem halad előre.
- **Árapály (dagály–apály):** főként a **Hold** (kisebb részben a Nap) **vonzása** okozza; naponta kétszer dagály, kétszer apály. A legnagyobb szintkülönbség (kb. 15–16 m) a kanadai **Fundy-öbölben**.
- **Tengeráramlások:** a tartós szelek és a sűrűségkülönbség hajtja őket.
  - **Meleg áramlás** (az Egyenlítőtől a sarkok felé): pl. **Golf-áramlat** – az enyhe nyugat-európai teleket okozza, Norvégia kikötői télen sem fagynak be.
  - **Hideg áramlás** (a sarkok felől az Egyenlítő felé): pl. **Humboldt-** (Peru-) áramlat, **Benguela-**, **Kanári-**, **Kaliforniai-áramlás** – mentük gyakran **parti sivatag** alakul ki (Atacama, Namib), mert a hideg víz felett nem képződik csapadék. Ugyanakkor halban gazdag vizek.

## Az El Niño
Néhány évente a Csendes-óceán keleti részén felmelegszik a víz, gyengül a hideg áramlás → Peruban esőzések, halfogás csökkenése; Ausztráliában, Indonéziában aszály.`,
    terms: `világtenger | Az óceánok és tengerek összefüggő vízfelülete.
peremtenger | Az óceán szélén elhelyezkedő, szigetekkel, félszigetekkel elválasztott tenger (pl. Északi-tenger).
beltenger | Szárazföldbe mélyen benyúló tenger, amelyet szűk szoros köt az óceánhoz (pl. Földközi-tenger).
sótartalom | Az 1 kg tengervízben oldott sók mennyisége; átlagosan 35 ‰.
árapály | A tengerszint napi kétszeri emelkedése és süllyedése, főként a Hold vonzása miatt.
tengeráramlás | Tartósan azonos irányban mozgó tengervíztömeg.
meleg tengeráramlás | Az Egyenlítő felől a sarkok felé áramló víz, amely melegíti a partvidéket (pl. Golf-áramlat).
hideg tengeráramlás | A sarkok felől áramló víz; partvidékén gyakran sivatag alakul ki (pl. Humboldt-áramlás).
El Niño | A Csendes-óceán keleti részének időszakos felmelegedése, amely világszerte időjárási anomáliákat okoz.`,
    quiz: `Mi okozza az árapályt? | főként a Hold vonzása | a szél | a Föld belső hője | a tengeráramlások
Mennyi a világtenger átlagos sótartalma? | 35 ‰ | 3,5 ‰ | 350 ‰ | 10 ‰
Melyik a legnagyobb óceán? | Csendes-óceán | Atlanti-óceán | Indiai-óceán | Jeges-tenger
Melyik tenger sótartalma nagyon alacsony? | Balti-tenger | Vörös-tenger | Holt-tenger | Földközi-tenger
Melyik hideg tengeráramlás? | Humboldt-áramlás | Golf-áramlat | Kuro-Sio | Brazil-áramlás
Mi alakul ki gyakran a hideg tengeráramlások menti partokon? | parti sivatag | esőerdő | tajga | fjordok
Mi kelti a hullámzást? | a szél | a Hold | a földrengés mindig | a Coriolis-erő`,
    tf: `A Földközi-tenger beltenger. | I
Hullámzáskor a víz nagy sebességgel halad előre a part felé a nyílt tengeren. | H | A vízrészecskék körpályán mozognak.
A Golf-áramlat miatt Norvégia kikötői télen sem fagynak be. | I`
  },
  { t: 'Folyók és tavak', sub: 'Vízgyűjtő, vízjárás, tótípusok', ic: '🏞️',
    text: `## A folyók
A **vízfolyás** a gravitáció hatására lejtőn mozgó víz. A **folyó** forrásától a **torkolatáig** halad. **Mellékfolyóival** együtt **folyórendszert** alkot. Az a terület, amelynek vizét összegyűjti: **vízgyűjtő terület**; a szomszédos vízgyűjtőket a **vízválasztó** határolja.

**Vízhozam:** az egy másodperc alatt a mederkeresztmetszeten átfolyó víz mennyisége (m³/s). A legnagyobb vízhozamú folyó az **Amazonas**; a leghosszabb a **Nílus** (kb. 6650 km) vagy az Amazonas – a mérés módjától függően.

**Vízjárás:** a vízszint és a vízhozam időbeli változása. Függ a **táplálástól**:
- **esővíz** (pl. trópusi folyók: esős évszakban árad);
- **hóolvadás** (tavaszi árvíz, pl. Szibéria folyói);
- **gleccserolvadás** (nyári árvíz, pl. Rhône).
A **Duna** és a **Tisza** évente kétszer árad: **tavaszi (jeges) ár** – hóolvadás; **kora nyári (zöld) ár** – az Alpokban, Kárpátokban olvadó hó és a májusi–júniusi esők.

## A tavak keletkezése
- **Tektonikus:** árokban, süllyedékben (pl. **Bajkál** – a legmélyebb tó, kb. 1640 m; Tanganyika).
- **Vulkáni:** kráterben (Szent Anna-tó, Kárpátok).
- **Glaciális (jég által vájt):** pl. finn tavak, Nagy-tavak (Észak-Amerika), alpesi tavak.
- **Karsztos:** oldódás miatt.
- **Morotva (holtág):** levágott folyókanyarulat.
- **Mesterséges:** gátakkal (Tisza-tó, Asszuáni-tó).
A tavak **feltöltődnek** és elláposodnak: a tó → láp → mocsár → szárazulat.
**Lefolyástalan tavak** vize sós (pl. **Kaszpi-tenger** – a legnagyobb tó; Holt-tenger).`,
    terms: `vízgyűjtő terület | Az a terület, amelynek vizét egy folyó és mellékfolyói összegyűjtik.
vízválasztó | A szomszédos vízgyűjtő területeket elválasztó vonal.
vízhozam | Az időegység alatt a meder keresztmetszetén átfolyó víz mennyisége (m³/s).
vízjárás | A folyó vízszintjének és vízhozamának időbeli változása.
tavaszi (jeges) ár | A hóolvadás okozta árhullám kora tavasszal.
zöld ár | Kora nyári árhullám a magashegységi hóolvadás és az esők miatt.
morotva | Levágott folyókanyarulatból keletkezett tó (holtág).
tektonikus tó | Kéregmozgással létrejött árokban, süllyedékben kialakult tó (pl. Bajkál).
lefolyástalan tó | Folyó által le nem vezetett tó; vize párolgással távozik, gyakran sós.`,
    quiz: `Melyik a legmélyebb tó? | Bajkál | Kaszpi-tenger | Balaton | Viktória-tó
Mi a morotva? | levágott folyókanyarulat | vulkáni kráter tava | mesterséges tó | gleccsertó
Melyik folyó vízhozama a legnagyobb? | Amazonas | Nílus | Duna | Mississippi
Mi okozza a tavaszi jeges árt? | hóolvadás | gleccserolvadás nyáron | trópusi esőzés | árapály
Mi választja el a vízgyűjtő területeket? | vízválasztó | delta | meder | ártér
Melyik a legnagyobb tó? | Kaszpi-tenger | Felső-tó | Bajkál | Viktória-tó
Mi a vízhozam mértékegysége? | m³/s | km/h | mm | ‰`,
    tf: `A Bajkál tektonikus eredetű tó. | I
A Holt-tenger vize édes. | H | Lefolyástalan, rendkívül sós tó.
A tavak idővel feltöltődnek és elláposodnak. | I`
  },
  { t: 'Felszín alatti vizek és a jég', sub: 'Talajvíz, rétegvíz, karsztvíz, gleccserek', ic: '🧊',
    text: `## Felszín alatti vizek
A csapadék egy része **beszivárog** a talajba. Ennek mértéke a kőzetek **vízáteresztő** képességétől függ (homok, kavics jól áteresztő; agyag **vízzáró**).
- **Talajvíz:** az első vízzáró réteg felett. Szintje az időjárás szerint ingadozik; könnyen **szennyeződik** (műtrágya, szennyvíz).
- **Rétegvíz:** két vízzáró réteg között. Tisztább; ha nyomás alatt van, magától feltör: **artézi víz**.
- **Karsztvíz:** mészkő és dolomit repedéseiben, üregeiben (Dunántúli-középhegység, Bükk).
- **Hévíz (termálvíz):** 30 °C-nál melegebb felszín alatti víz.
- **Ásványvíz:** literenként legalább 1000 mg oldott ásványi anyagot tartalmaz (vagy élettanilag hatásos).
- **Forrás:** ahol a felszín alatti víz természetes úton a felszínre lép.

## A jég
A szárazföldek kb. **10%-át** borítja jég. A Föld **édesvízkészletének kb. kétharmada** jégben van.
- **Belföldi jégtakaró:** hatalmas, a felszínt beborító jégpáncél – **Antarktisz** (a legnagyobb), **Grönland**.
- **Gleccser (hegyi jégár):** a **hóhatár** felett felhalmozódó hó **firnné**, majd **jéggé** tömörül, és lassan lefelé mozog a völgyben. A hóhatár az Egyenlítő felé magasabb, a sarkok felé alacsonyabb.
- **Tengeri jég (úszó jég):** a tengervíz megfagyásával; **jéghegy:** a jégtakaróról letört, úszó jégtömb (csak kb. 1/9–1/10 része látszik ki a vízből).
- **Állandóan fagyott talaj (permafroszt):** Szibéria, Kanada északi része; nyáron csak a felső réteg enged ki.

> A **jégkorszakokban** (legutóbb kb. 12 ezer éve ért véget a legutóbbi eljegesedés) a jég Észak-Európa és Észak-Amerika nagy részét borította, és formálta a felszínt (glaciális tavak, morénák, fjordok).`,
    terms: `vízzáró réteg | Olyan kőzetréteg (pl. agyag), amelyen a víz nem tud átszivárogni.
talajvíz | Az első vízzáró réteg felett elhelyezkedő felszín alatti víz.
rétegvíz | Két vízzáró réteg között elhelyezkedő felszín alatti víz.
artézi víz | Nyomás alatt álló rétegvíz, amely fúráskor magától a felszínre tör.
karsztvíz | A karsztosodó kőzetek (mészkő, dolomit) üregeiben tárolt víz.
ásványvíz | Literenként legalább 1000 mg oldott ásványi anyagot tartalmazó felszín alatti víz.
hóhatár | Az a magasság, amely felett a hó egész évben megmarad.
gleccser | A hóhatár felett képződő, a völgyben lassan lefelé mozgó jégár.
belföldi jégtakaró | Nagy szárazföldi területet beborító jégpáncél (Antarktisz, Grönland).
permafroszt | Állandóan fagyott talaj, amelynek csak a felső része enged fel nyáron.`,
    quiz: `Hol helyezkedik el a talajvíz? | az első vízzáró réteg felett | két vízzáró réteg között | mészkő üregeiben | a tengerfenék alatt
Mi az artézi víz? | nyomás alatt álló, magától feltörő rétegvíz | szennyezett talajvíz | sós tengervíz | jégből olvadt víz
Hol van a legnagyobb belföldi jégtakaró? | Antarktisz | Grönland | Alpok | Szibéria
Melyik réteg vízzáró? | agyag | homok | kavics | mészkő repedései
Hány °C felett nevezzük a felszín alatti vizet hévíznek? | 30 °C | 10 °C | 50 °C | 100 °C
Melyik víztípus szennyeződik a legkönnyebben? | talajvíz | rétegvíz | artézi víz | karsztvíz a mélyben
Mi a permafroszt? | állandóan fagyott talaj | gleccser | tengeri jég | hóhatár`,
    tf: `A Föld édesvízkészletének nagy része jégben található. | I
A hóhatár a sarkok felé haladva egyre magasabbra kerül. | H | Egyre alacsonyabbra kerül.
A jéghegyeknek csak kis része látszik ki a vízből. | I`
  } ] },

{ id: 'ovezetek', lvl: 'K', ic: '🌴', t: 'Földrajzi övezetesség', sub: 'Forró, mérsékelt, hideg övezet; függőleges övezetesség', c1: '#2b8a3e', c2: '#b2f2bb',
  intro: 'Az éghajlat, a talaj és az élővilág az Egyenlítőtől a sarkok felé szabályosan változik. Ez a földrajzi övezetesség.',
  lessons: [
  { t: 'A forró övezet', sub: 'Egyenlítői, átmeneti, térítői öv', ic: '🌴',
    text: `A **földrajzi övezetesség** oka a napsugarak beesési szögének változása a szélességgel. **Övezetek:** forró, mérsékelt, hideg; ezek **övekre**, azok **területekre** tagolódnak.
A **forró övezet** a két térítő között húzódik; évi középhőmérséklet **20 °C felett**, a napsugarak beesési szöge mindig nagy.

## 1. Egyenlítői öv
- **Éghajlat:** egész évben meleg (kb. 25–28 °C), kicsi az évi hőingás (a napi nagyobb!), egész évben sok csapadék (2000 mm felett), délutáni **zenitális esők** (felszálló légáramlás).
- **Élővilág:** **trópusi esőerdő** – szintekben épül, fajokban a leggazdagabb életközösség (Amazonas-medence, Kongó-medence, Indonézia).
- **Talaj:** vörös, **laterit** talaj – a heves esők kimossák a tápanyagot, ezért **terméketlen**; a tápanyag az élővilágban van. Kivágás után gyorsan tönkremegy.
- **Gazdálkodás:** **égetéses-vándorló** földművelés, ültetvények (kakaó, olajpálma, kaucsuk, banán).

## 2. Átmeneti (szavanna) öv
- **Éghajlat:** egy **esős** (nyári) és egy **száraz** évszak. Minél távolabb az Egyenlítőtől, annál hosszabb a száraz évszak.
- **Élővilág:** **szavanna** – magas fű, szétszórt fák (akácia, majomkenyérfa); nagytestű növényevők és ragadozók (Kelet-Afrika: Serengeti).
- **Talaj:** vörösesbarna szavannatalaj.
- **Gazdálkodás:** legeltető állattartás, földművelés; a túllegeltetés **elsivatagosodáshoz** vezet (Száhel-öv).

## 3. Térítői öv
- **Éghajlat:** leszálló légáramlás (magas nyomás) → **igen kevés csapadék** (<250 mm), nagy **napi hőingás** (nappal 40 °C felett, éjjel fagy is lehet).
- **Élővilág:** **sivatag** – gyér növényzet; a növények mélyre hatoló gyökérrel, vastag kutikulával, víztároló szövettel alkalmazkodnak. **Oázisok** ott, ahol felszín alatti víz van.
- **Példák:** **Szahara** (a legnagyobb forró sivatag), Arab-sivatag, Kalahári, Ausztrál-sivatag, parti sivatagok (Atacama, Namib).
- **Gazdálkodás:** oázisgazdálkodás (datolyapálma), nomád pásztorkodás; kőolaj és földgáz (Arab-félsziget, Észak-Afrika).`,
    terms: `földrajzi övezetesség | A természeti jellemzők (éghajlat, talaj, élővilág) szabályos változása az Egyenlítőtől a sarkok felé.
zenitális eső | Az egyenlítői övben a délutáni órákban, felszálló légáramlás miatt hulló heves eső.
trópusi esőerdő | Az egyenlítői öv fajgazdag, szintezett, örökzöld erdője.
laterit | A trópusokon kialakuló vörös, tápanyagszegény, kilúgozott talaj.
égetéses-vándorló földművelés | Az erdő felégetése után néhány évig művelt terület, majd továbbköltözés.
szavanna | Esős és száraz évszakkal jellemzett terület magas füves, ligetes növényzete.
elsivatagosodás | Félszáraz területek sivataggá válása, gyakran túllegeltetés és erdőirtás miatt.
oázis | Sivatagban, felszín alatti víz közelében kialakuló növényzettel borított, megművelt terület.`,
    quiz: `Melyik övben van egész évben sok csapadék? | egyenlítői öv | átmeneti öv | térítői öv | mediterrán öv
Miért terméketlen az esőerdő talaja? | a heves esők kimossák a tápanyagot | túl hideg | túl sós | fagyott
Melyik öv jellemzője az esős és a száraz évszak váltakozása? | átmeneti (szavanna) öv | egyenlítői öv | térítői öv | sarkköri öv
Mi okozza a térítői öv szárazságát? | a leszálló levegő (magas nyomás) | a felszálló levegő | a hideg | a nyugati szelek
Melyik a legnagyobb forró sivatag? | Szahara | Góbi | Atacama | Kalahári
Hol alakult ki elsivatagosodás a túllegeltetés miatt? | Száhel-öv | Amazonas-medence | Szibéria | Alpok
Melyik ültetvényes növény jellemző az egyenlítői övre? | kakaó | rozs | árpa | cukorrépa`,
    tf: `Az egyenlítői övben nagyobb a napi hőingás, mint az évi. | I
A sivatagokban kicsi a napi hőingás. | H | Igen nagy, mert a felhőtlen ég mellett éjjel gyorsan hűl a felszín.
Az esőerdők a Föld fajokban leggazdagabb életközösségei. | I`
  },
  { t: 'A mérsékelt övezet', sub: 'Meleg mérsékelt, valódi mérsékelt, hideg mérsékelt öv', ic: '🍂',
    text: `A mérsékelt övezetben határozott **évszakok** vannak. Itt él az emberiség nagy része.

## 1. Meleg mérsékelt öv
- **Mediterrán terület** (a kontinensek nyugati partján, pl. Földközi-tenger vidéke, Kalifornia, Közép-Chile): **forró, száraz nyár** (térítői magas nyomás), **enyhe, csapadékos tél** (nyugati szelek, ciklonok). Növényzet: **keménylombú erdő, macchia** (olajfa, babér, parafatölgy). Gazdálkodás: olajbogyó, szőlő, citrusfélék, idegenforgalom.
- **Monszun terület** (a kontinensek keleti partján, pl. Kína keleti része, Japán déli része): csapadékos nyár, enyhe, szárazabb tél; rizs, tea.

## 2. Valódi mérsékelt öv
Három terület, nyugatról keletre haladva egyre csökken a csapadék és nő a hőingás (**óceánitól a kontinentálisig**):
- **Óceáni terület** (pl. Nagy-Britannia, Franciaország nyugati része): hűvös nyár, enyhe tél, egész évben csapadék. Növényzet: **lombhullató erdő** (bükk, tölgy), rét.
- **Mérsékelten szárazföldi (nedves kontinentális) terület** (pl. Közép-Európa, **Magyarország**): meleg nyár, hideg tél, közepes csapadék (nyár eleji maximum). Növényzet: **lombhullató erdő** (tölgy, bükk), **erdőssztyepp**. Talaj: **barna erdőtalaj**.
- **Szárazföldi terület** (pl. Ukrajna, Kazahsztán, a Préri): forró nyár, nagyon hideg tél, kevés csapadék. Növényzet: **füves puszta (sztyepp, préri, pampa)**. Talaj: **mezőségi talaj (csernozjom)** – a világ legtermékenyebb talaja → **gabonatermesztés** (búza, kukorica).
- **Mérsékelt övi sivatagok** a kontinensek belsejében, a tengertől távol (Góbi, Turáni-alföld).

## 3. Hideg mérsékelt öv
- **Éghajlat:** rövid, hűvös nyár, hosszú, nagyon hideg tél (Szibéria: Ojmjakon környéke a „hideg pólus”, −67 °C-ot is mértek).
- **Növényzet:** **tajga** – tűlevelű erdő (lucfenyő, erdeifenyő, vörösfenyő). Talaj: savanyú, kilúgozott **podzol**.
- **Előfordulás:** csak az északi félgömbön (Kanada, Skandinávia, Oroszország) – a déli félgömbön ezen a szélességen tenger van.
- **Gazdálkodás:** fakitermelés, papíripar, bányászat.`,
    terms: `mediterrán éghajlat | Forró, száraz nyárral és enyhe, csapadékos téllel jellemzett éghajlat.
macchia | A mediterrán terület örökzöld, keménylombú bozótos növényzete.
óceáni terület | Kiegyenlített, egész évben csapadékos éghajlatú terület a kontinensek nyugati részén.
lombhullató erdő | Télen lombjukat hullató fákból (tölgy, bükk) álló erdő a valódi mérsékelt övben.
sztyepp (füves puszta) | Mérsékelt övi, fátlan, füves terület a kontinensek belsejében; Észak-Amerikában préri, Dél-Amerikában pampa.
mezőségi talaj (csernozjom) | Vastag humuszrétegű, rendkívül termékeny talaj a füves puszták alatt.
barna erdőtalaj | A lombhullató erdők alatt kialakuló, közepesen termékeny talaj.
tajga | A hideg mérsékelt öv tűlevelű erdője.
podzol | A tajga alatti savanyú, kilúgozott, terméketlen talaj.`,
    quiz: `Milyen a mediterrán terület nyara? | forró és száraz | hűvös és csapadékos | monszunos | hideg
Melyik a legtermékenyebb talaj? | mezőségi talaj (csernozjom) | podzol | laterit | tundratalaj
Milyen növényzet jellemző a tajgára? | tűlevelű erdő | lombhullató erdő | macchia | szavanna
Melyik területen fekszik Magyarország? | mérsékelten szárazföldi | óceáni | mediterrán | hideg mérsékelt
Hogyan hívják Észak-Amerikában a füves pusztát? | préri | pampa | szavanna | tundra
Miért nincs tajga a déli félgömbön? | ezen a szélességen ott tenger van | túl meleg | túl száraz | ott hegységek vannak
Melyik növény jellemző a mediterrán vidékre? | olajfa | lucfenyő | rizs | zuzmó`,
    tf: `Az óceáni területről kelet felé haladva csökken a csapadék. | I
A podzol termékeny talaj. | H | Savanyú, kilúgozott, terméketlen.
A tajga csak az északi félgömbön fordul elő. | I`
  },
  { t: 'A hideg övezet és a függőleges övezetesség', sub: 'Sarkköri öv, tundra, magashegységek', ic: '🏔️',
    text: `## A hideg övezet
A sarkkörökön túl. Hosszú, nagyon hideg tél, rövid, hűvös nyár; kevés a csapadék (a hideg levegő kevés vizet tartalmaz).

**1. Sarkköri öv – tundra**
- A legmelegebb hónap középhőmérséklete 0–10 °C; az **állandóan fagyott talaj** miatt a nyári olvadékvíz nem tud beszivárogni → **mocsaras** felszín.
- **Növényzet:** fátlan **tundra** – mohák, zuzmók, törpecserjék (törpenyír). Állatok: rénszarvas, sarki róka, lemming; nyáron sok vonuló madár.
- **Gazdálkodás:** rénszarvastartás, halászat, bányászat (kőolaj, földgáz – Szibéria, Alaszka).

**2. Sarki öv – állandó jég**
- Minden hónap középhőmérséklete **0 °C alatt** → állandó jég- és hótakaró (Antarktisz, Grönland belseje, Jeges-tenger).
- A legalacsonyabb hőmérsékletet az Antarktiszon mérték (kb. −89 °C, Vosztok állomás).
- Élővilág: a tengerparton pingvinek (déli), jegesmedve (északi), fókák.

## A függőleges övezetesség
A **magashegységekben** felfelé haladva a hőmérséklet csökken (kb. 0,6 °C / 100 m), ezért az övezetek a magassággal is váltakoznak – hasonlóan, mintha az Egyenlítőtől a sarkok felé haladnánk.
**Példa: Alpok** – a hegylábnál lombhullató erdő → feljebb tűlevelű erdő → **erdőhatár** (kb. 1800–2000 m) → törpefenyő, **havasi rét (alpesi rét)** → sziklák → a **hóhatár** (kb. 2800–3000 m) felett **örök hó és jég (gleccserek)**.
- Minél közelebb van a hegység az Egyenlítőhöz, annál **több** övezet jelenik meg, és annál **magasabban** van a hóhatár (pl. az Andokban az Egyenlítő közelében kb. 4500–5000 m).
- **Gazdálkodás:** **havasi legeltetés** (nyáron a magasabb legelőkre hajtják az állatokat), téli sportok, vízenergia.`,
    terms: `tundra | A sarkköri öv fátlan, mohákból, zuzmókból és törpecserjékből álló növénytakarója.
sarkköri öv | A hideg övezet része, rövid, hűvös nyárral; jellemző növényzete a tundra.
sarki öv | Állandó jég- és hótakaróval borított terület, ahol minden hónap középhőmérséklete 0 °C alatt van.
függőleges övezetesség | Az éghajlat és a növényzet övezetes változása a tengerszint feletti magassággal.
erdőhatár | Az a magasság, amely felett a hegyekben már nem él meg zárt erdő.
havasi rét | Az erdőhatár feletti magashegységi füves terület.
havasi legeltetés | Az állatok nyári legeltetése a magashegységi réteken.`,
    quiz: `Miért mocsaras nyáron a tundra? | a fagyott talaj miatt nem szivárog el a víz | sok a csapadék | sok folyó van | a tenger elönti
Melyik növény jellemző a tundrára? | zuzmó | lucfenyő | tölgy | olajfa
Hol mérték a legalacsonyabb hőmérsékletet a Földön? | Antarktisz | Szibéria | Grönland | Alaszka
Mi következik az Alpokban az erdőhatár felett? | havasi rét, törpefenyő | lombhullató erdő | tajga | sivatag
Hol van magasabban a hóhatár? | az Egyenlítő közelében | a sarkok közelében | mindenhol azonos | a tengerparton
Melyik állat él a déli sarkvidéken? | pingvin | jegesmedve | rénszarvas | lemming`,
    tf: `A sarki övben minden hónap középhőmérséklete 0 °C alatt van. | I
A függőleges övezetesség oka a magassággal csökkenő hőmérséklet. | I
A jegesmedve az Antarktiszon él. | H | Az északi sarkvidéken él.`
  } ] },

{ id: 'nepesseg', lvl: 'K', ic: '👥', t: 'Népesség és települések', sub: 'Népességrobbanás, korfa, migráció, városodás', c1: '#862e9c', c2: '#e599f7',
  intro: 'Hányan vagyunk, hol élünk, miért vándorolunk, és hogyan nőnek a városok? A társadalomföldrajz első nagy témája.',
  lessons: [
  { t: 'A népesség száma és változása', sub: 'Születés, halálozás, demográfiai átmenet', ic: '📈',
    text: `## A népesség növekedése
A Föld népessége **2022 végén érte el a 8 milliárdot**. Hosszú ideig lassan nőtt, majd a 20. században **népességrobbanás** következett be.

## A népesedés mutatói
- **Születési arányszám:** 1000 lakosra jutó élveszületések száma egy év alatt (‰).
- **Halálozási arányszám:** 1000 lakosra jutó halálozások száma (‰).
- **Természetes szaporodás (vagy fogyás)** = születési arányszám − halálozási arányszám.
- **Termékenység:** egy nőre jutó gyermekek átlagos száma. A népesség szinten tartásához kb. **2,1** kell.
- **Várható élettartam:** hány évet élhet átlagosan egy újszülött.

## A demográfiai átmenet
1. **Hagyományos szakasz:** magas születés, magas halálozás → lassú növekedés.
2. **Átmenet eleje:** az orvoslás, a higiénia és az élelmezés javulásával **csökken a halálozás**, de a születés még magas → **népességrobbanás** (ma pl. a Szaharától délre fekvő Afrika).
3. **Átmenet vége:** a születés is csökken (városiasodás, nők iskolázottsága, családtervezés).
4. **Modern szakasz:** alacsony születés és halálozás → lassú növekedés vagy **fogyás**, **öregedés** (pl. Európa, Japán, **Magyarország**).

## A korfa (népességpiramis)
A népesség **kor és nem szerinti** megoszlását mutatja.
- **Piramis alakú** (széles alap): fiatal, gyorsan növekvő népesség – fejlődő országok.
- **Harang alakú:** stagnáló népesség.
- **Urna alakú** (alul keskenyedő): öregedő, fogyó népesség – fejlett országok.

> A legnépesebb országok: **India** (2023-ban megelőzte Kínát), **Kína**, az **USA**, **Indonézia**, **Pakisztán**.`,
    terms: `népességrobbanás | A népesség rendkívül gyors növekedése a halálozás csökkenése és a magas születésszám miatt.
születési arányszám | Az 1000 lakosra jutó élveszületések száma egy év alatt (‰).
halálozási arányszám | Az 1000 lakosra jutó halálozások száma egy év alatt (‰).
természetes szaporodás | A születések és halálozások különbsége, ha a születés a több.
termékenység | Az egy nőre jutó gyermekek átlagos száma.
várható élettartam | Az az átlagos életkor, ameddig egy újszülött a jelenlegi viszonyok mellett élhet.
demográfiai átmenet | A születési és halálozási arányszámok magas szintről alacsonyra csökkenésének folyamata.
korfa | A népesség kor és nem szerinti megoszlását ábrázoló diagram.
elöregedés | Az idős korosztály arányának növekedése a népességen belül.`,
    quiz: `Mikor érte el a Föld népessége a 8 milliárdot? | 2022 | 2000 | 2011 | 1987
Melyik a legnépesebb ország ma? | India | Kína | USA | Indonézia
Mi okozza a népességrobbanást? | csökkenő halálozás, magas születésszám | magas halálozás | alacsony születésszám | kivándorlás
Milyen alakú egy fiatal, gyorsan növő népesség korfája? | piramis | urna | harang | téglalap
Születési arányszám 12 ‰, halálozási 15 ‰. Mi a természetes szaporodás? | −3 ‰ (fogyás) | +3 ‰ | +27 ‰ | 0 ‰
Hány gyermek kell egy nőre a népesség szinten tartásához? | kb. 2,1 | kb. 1,5 | kb. 4 | kb. 1
Hol tart a demográfiai átmenet modern szakaszában a népesség? | Európában | a Száhel-övben | Nigériában | Afganisztánban`,
    tf: `Az urna alakú korfa öregedő népességre utal. | I
A demográfiai átmenet második szakaszában a születésszám csökken először. | H | A halálozás csökken először.
India 2023-ban megelőzte Kínát a népességszámban. | I`,
    dates: `1987 | A Föld népessége eléri az 5 milliárdot
2011 | A Föld népessége eléri a 7 milliárdot
2022 | A Föld népessége eléri a 8 milliárdot
2023 | India a legnépesebb ország lesz`
  },
  { t: 'A népesség eloszlása és vándorlása', sub: 'Népsűrűség, migráció, nyelvek, vallások', ic: '🧳',
    text: `## A népesség eloszlása
**Népsűrűség** = lakosság ÷ terület (fő/km²). A Föld átlagos népsűrűsége kb. 60 fő/km².
- **Sűrűn lakott területek:** **Kelet-Ázsia** (Kína keleti része, Japán), **Dél-Ázsia** (Gangesz-síkság), **Európa**, az USA északkeleti része, a Nílus völgye. Okai: kedvező éghajlat, termékeny folyóvölgyek, tengerpart, ipar.
- **Gyéren lakott területek:** sivatagok, sarkvidékek, magashegységek, esőerdők, tajga.
- A legsűrűbben lakott ország **Monaco**, nagy országok közül **Banglades**.

## Vándorlás (migráció)
- **Okai:** **taszító tényezők** (szegénység, munkanélküliség, háború, üldöztetés, természeti katasztrófa, éghajlatváltozás) és **vonzó tényezők** (munka, magasabb bér, biztonság, oktatás, rokonok).
- **Fajtái:** belső (országon belüli, pl. falu → város) és nemzetközi; önkéntes és kényszer; ideiglenes és végleges.
- A **menekült** üldöztetés vagy háború elől menekül. A **gazdasági migráns** jobb megélhetést keres.
- **Fő célterületek:** Nyugat-Európa, USA, Kanada, Ausztrália, az Öböl-menti olajállamok.

## Nyelvek, vallások
- Legtöbb anyanyelvi beszélő: **kínai (mandarin)**, majd spanyol, angol, hindi. A legelterjedtebb közvetítő nyelv az **angol**.
- A **magyar** a **finnugor** (uráli) nyelvcsalád tagja, rokonai a finn és az észt.
- **Világvallások:** **kereszténység** (a legtöbb hívő), **iszlám**, **hinduizmus** (főleg India), **buddhizmus** (Kelet- és Délkelet-Ázsia).`,
    terms: `népsűrűség | Az egy négyzetkilométerre jutó lakosok száma (fő/km²).
migráció | A népesség lakóhely-változtatással járó térbeli mozgása.
taszító tényező | Az a körülmény, amely miatt az emberek elhagyják lakóhelyüket (pl. háború, szegénység).
vonzó tényező | Az a körülmény, amely vonzza a vándorlókat egy területre (pl. munka, biztonság).
menekült | Üldöztetés, háború vagy erőszak elől lakóhelyét elhagyni kényszerülő ember.
gazdasági migráns | Jobb megélhetés reményében vándorló ember.
finnugor nyelvcsalád | Az uráli nyelvcsalád ága, amelybe a magyar, a finn és az észt tartozik.`,
    quiz: `Hogyan számítjuk a népsűrűséget? | lakosság ÷ terület | terület ÷ lakosság | születés − halálozás | lakosság × terület
Melyik gyéren lakott terület? | Szahara | Gangesz-síkság | Nílus völgye | Japán tengerpartja
Melyik taszító tényező? | háború | magas bér | biztonság | jó iskolák
Melyik nyelvnek van a legtöbb anyanyelvi beszélője? | kínai (mandarin) | angol | spanyol | arab
Melyik nyelvcsaládba tartozik a magyar? | finnugor (uráli) | indoeurópai | szláv | török
Melyik vallásnak van a legtöbb híve? | kereszténység | iszlám | hinduizmus | buddhizmus
Egy ország területe 50 000 km², lakossága 5 millió. Mennyi a népsűrűség? | 100 fő/km² | 10 fő/km² | 1000 fő/km² | 250 fő/km²`,
    tf: `A Gangesz-síkság a Föld egyik legsűrűbben lakott területe. | I
A falusiak városba költözése nemzetközi vándorlás. | H | Belső (országon belüli) vándorlás.
A hinduizmus elsősorban Indiában elterjedt vallás. | I`
  },
  { t: 'Települések és városodás', sub: 'Falu, város, urbanizáció, agglomeráció', ic: '🏙️',
    text: `## Településtípusok
- **Falu:** kisebb népességű, hagyományosan **mezőgazdasági** jellegű település.
- **Tanya:** a magyar Alföldre jellemző, a földeken szétszórt, magányos település.
- **Város:** nagyobb, sűrűn beépített település, **központi szerepkörrel** (közigazgatás, kereskedelem, oktatás, egészségügy) – vonzáskörzetet lát el.
- **Városi funkciók:** ipari, kereskedelmi, közlekedési, közigazgatási, kulturális, idegenforgalmi.

## Városodás (urbanizáció)
A városi népesség arányának növekedése és a városi életmód terjedése. **2007 óta** a Föld népességének **több mint fele** városban él.
**Szakaszai a fejlett országokban:**
1. **Városrobbanás:** gyors városba áramlás az iparosodás idején.
2. **Szuburbanizáció:** a jómódúak a város környéki zöldövezetbe költöznek → kialakul az **agglomeráció** (a nagyváros és a vele összenőtt környező települések).
3. **Dezurbanizáció:** a nagyvárosok népessége csökken.
4. **Reurbanizáció:** a belvárosok felújítása (dzsentrifikáció), visszaköltözés.

**A fejlődő országokban** a városba áramlás gyorsabb, mint ahogyan munkahely és lakás teremthető → nyomornegyedek (**slum, favella**) a városok szélén.

## Nagyvárosi formák
- **Agglomeráció:** egy nagyváros és összenőtt környéke (pl. budapesti agglomeráció).
- **Konurbáció:** több, közel azonos jelentőségű város összenövése (pl. **Ruhr-vidék**).
- **Megalopolisz:** több agglomeráció hatalmas városövezete (pl. Boston–Washington, Tokió–Oszaka).
- **Világváros:** globális gazdasági és pénzügyi irányító központ (pl. **New York, London, Tokió**).
- **Megaváros:** 10 millió fő feletti városi agglomeráció (pl. Tokió, Delhi, Sanghaj, São Paulo, Kairó).`,
    terms: `falu | Kisebb népességű, hagyományosan mezőgazdasági jellegű település.
tanya | Az Alföldre jellemző, szétszórt, magányos mezőgazdasági település.
vonzáskörzet | Az a terület, amelyet egy város szolgáltatásaival ellát.
urbanizáció | A városi népesség arányának növekedése és a városi életmód terjedése.
szuburbanizáció | A népesség kiköltözése a nagyváros környéki településekre.
agglomeráció | Egy nagyváros és a vele szorosan összenőtt környező települések együttese.
konurbáció | Több, közel azonos jelentőségű város összenövése (pl. Ruhr-vidék).
megalopolisz | Több agglomeráció összenövéséből kialakult óriási városövezet.
világváros | Globális gazdasági, pénzügyi irányító szerepű nagyváros (pl. New York, London, Tokió).
slum (nyomornegyed) | Fejlődő országok nagyvárosainak szegény, rendezetlen, infrastruktúra nélküli negyede.`,
    quiz: `Mióta él a Föld népességének több mint fele városban? | 2007 óta | 1950 óta | 1900 óta | 2020 óta
Mi a szuburbanizáció? | kiköltözés a város környékére | beköltözés a belvárosba | falvak elnéptelenedése | ipar betelepülése
Mi a Ruhr-vidék? | konurbáció | megalopolisz | világváros | tanyavilág
Melyik világváros? | London | Debrecen | Kairó külvárosa | Graz
Mi a tanya? | szétszórt, magányos mezőgazdasági település | nagyváros | ipari központ | üdülőtelep
Hol jellemzők a nyomornegyedek (favellák)? | a fejlődő országok nagyvárosaiban | a skandináv falvakban | az amerikai elővárosokban | a tundrán
Mi a megaváros? | 10 millió fő feletti városi agglomeráció | bármely főváros | 100 ezer fős város | ipari központ`,
    tf: `A budapesti agglomeráció népessége növekszik. | I
A konurbáció egyetlen nagyváros és kisebb elővárosai. | H | Az az agglomeráció; a konurbáció több azonos rangú város összenövése.
A fejlődő országokban gyorsabb a városba áramlás, mint a munkahelyteremtés. | I`
  } ] },

{ id: 'gazdasag', lvl: 'K', ic: '🏭', t: 'A világgazdaság alapjai', sub: 'Szektorok, mezőgazdaság, ipar, szolgáltatások', c1: '#5c940d', c2: '#c0eb75',
  intro: 'Mit termelünk, hol és miért? Megismered a gazdasági ágazatokat és a fejlettség mérésének módját.',
  lessons: [
  { t: 'Gazdasági szektorok és fejlettség', sub: 'GDP, HDI, gazdasági szerkezet', ic: '💹',
    text: `## A gazdasági szektorok
- **Primer (első) szektor:** mezőgazdaság, erdőgazdálkodás, halászat, **bányászat** – nyersanyagot termel.
- **Szekunder (második) szektor:** **ipar** és **építőipar** – feldolgoz.
- **Tercier (harmadik) szektor:** **szolgáltatások** (kereskedelem, közlekedés, turizmus, egészségügy, oktatás, pénzügy).
- **Kvaterner (negyedik) szektor:** tudásalapú szolgáltatások: kutatás-fejlesztés, informatika, tanácsadás.

A gazdaság fejlődésével a foglalkoztatottak és a termelés súlypontja **áthelyeződik**: agrárgazdaság → ipari gazdaság → **szolgáltató (posztindusztriális) gazdaság**. A fejlett országokban a foglalkoztatottak kb. **70%-a** a szolgáltatásokban dolgozik, a mezőgazdaságban csak néhány százalék.

## A fejlettség mérése
- **GDP (bruttó hazai termék):** egy országban egy év alatt előállított végső termékek és szolgáltatások értéke. Összehasonlításra az **egy főre jutó GDP**-t használjuk, gyakran **vásárlóerő-paritáson (PPP)**, amely figyelembe veszi az árszínvonal különbségeit.
- **GNI (bruttó nemzeti jövedelem):** a GDP + a külföldről kapott – a külföldre fizetett jövedelmek.
- **HDI (emberi fejlettségi index):** három tényező alapján: **várható élettartam, iskolázottság, egy főre jutó jövedelem**. 0 és 1 közötti szám.

## Országcsoportok
- **Fejlett (centrum) országok:** USA, Nyugat-Európa, Japán, Ausztrália.
- **Feltörekvő (félperiféria) országok:** pl. **Kína, India, Brazília** (a **BRICS** csoport tagjai).
- **Fejlődő, legkevésbé fejlett (periféria) országok:** pl. a Száhel-öv államai.

## Pénz és árfolyam
Az országok saját **valutával** fizetnek; az **árfolyam** megmutatja, mennyit ér egy pénznem egy másikban. Ha a forint **gyengül** (pl. több forint kell 1 euróért), az **exportnak kedvez** (olcsóbb külföldön a magyar termék), a behozatal viszont drágul.`,
    terms: `primer szektor | A gazdaság nyersanyag-termelő ága: mezőgazdaság, erdőgazdálkodás, halászat, bányászat.
szekunder szektor | A feldolgozó ipar és az építőipar.
tercier szektor | A szolgáltatások ága (kereskedelem, közlekedés, turizmus, egészségügy stb.).
kvaterner szektor | Tudásalapú szolgáltatások: kutatás-fejlesztés, informatika, tanácsadás.
GDP | Egy országban egy év alatt előállított végső termékek és szolgáltatások összértéke.
vásárlóerő-paritás (PPP) | Az árszínvonal különbségeit kiegyenlítő átszámítás, amellyel a GDP összehasonlítható.
HDI | Emberi fejlettségi index: várható élettartam, iskolázottság és jövedelem alapján számított mutató.
posztindusztriális gazdaság | A szolgáltatások túlsúlyával jellemezhető fejlett gazdaság.
árfolyam | Egy pénznem értéke egy másik pénznemben kifejezve.
BRICS | Feltörekvő országok csoportja (eredetileg Brazília, Oroszország, India, Kína, Dél-Afrika).`,
    quiz: `Melyik szektorba tartozik a bányászat? | primer | szekunder | tercier | kvaterner
Melyik szektorba tartozik az idegenforgalom? | tercier | primer | szekunder | egyikbe sem
Mit mér a HDI? | élettartam, iskolázottság, jövedelem | csak a GDP-t | a népsűrűséget | az ipari termelést
Mi a GDP? | egy év alatt előállított termékek és szolgáltatások értéke | a lakosság száma | az export értéke | az állam adóssága
Melyik feltörekvő ország? | Brazília | Japán | Svájc | Norvégia
Ha a forint gyengül az euróval szemben, mi történik? | a magyar export versenyképesebb lesz | a behozatal olcsóbb lesz | semmi | csökken a GDP azonnal
Hol dolgozik a fejlett országokban a legtöbb ember? | szolgáltatások | mezőgazdaság | bányászat | építőipar`,
    tf: `A kutatás-fejlesztés a kvaterner szektorba sorolható. | I
A fejlett országokban a foglalkoztatottak többsége a mezőgazdaságban dolgozik. | H | A szolgáltatásokban.
A vásárlóerő-paritás figyelembe veszi az országok közötti árkülönbségeket. | I`
  },
  { t: 'Mezőgazdaság és élelmezés', sub: 'Termelési típusok, növények, állatok', ic: '🌾',
    text: `## A mezőgazdaság feltételei
**Természeti:** éghajlat (hőmérséklet, csapadék, tenyészidőszak hossza), talaj, domborzat, víz.
**Társadalmi-gazdasági:** tőke, gépesítés, öntözés, műtrágya, szakértelem, piacok, közlekedés.

## Termelési típusok
- **Önellátó (hagyományos):** a család saját szükségletére termel, kézi munkával (égetéses-vándorló földművelés, nomád pásztorkodás) – fejlődő országok.
- **Árutermelő, belterjes (intenzív):** kis területen, sok tőkével, gépekkel, vegyszerekkel, nagy hozammal (Nyugat-Európa, Japán).
- **Árutermelő, külterjes (extenzív):** nagy területen, kevés munkaerővel, kisebb terméshozam egy hektáron (pl. az USA, Kanada, Ausztrália gabonaföldjei és legelői).
- **Ültetvényes gazdálkodás:** trópusi országokban, egy-egy exportnövény (kávé, kakaó, tea, banán, cukornád) nagy táblákon – gyakran **monokultúra**.

## Fontos növények és termőhelyük
- **Búza:** mérsékelt öv (Kína, India, Oroszország, USA, Ukrajna).
- **Rizs:** monszun Ázsia, sok víz kell (Kína, India).
- **Kukorica:** meleg nyár (USA a legnagyobb termelő, Kína, Brazília; Magyarországon is fontos).
- **Kávé:** trópusi hegyvidékek (Brazília, Vietnam, Kolumbia, Etiópia); **kakaó:** Elefántcsontpart, Ghána; **tea:** India, Kína, Srí Lanka.

## Élelmezési gondok
A Földön elegendő élelmiszer terem, mégis százmilliók éheznek – főként a szegénység, a háborúk és az egyenlőtlen elosztás miatt. A **zöld forradalom** (1960-as évektől: nagy hozamú fajták, öntözés, műtrágya) Ázsiában jelentősen növelte a termelést.`,
    terms: `önellátó gazdálkodás | Saját szükségletre, kézi munkával folytatott hagyományos mezőgazdaság.
belterjes (intenzív) gazdálkodás | Kis területen sok tőkével, gépekkel, vegyszerekkel, nagy hozammal folytatott termelés.
külterjes (extenzív) gazdálkodás | Nagy területen, kevés munkával és tőkével, kisebb területi hozammal folytatott termelés.
ültetvényes gazdálkodás | Trópusi exportnövények nagyüzemi termesztése.
monokultúra | Egyetlen növény termesztése egy területen hosszú időn át.
zöld forradalom | Nagy hozamú fajták, öntözés és műtrágya bevezetése a fejlődő országokban az 1960-as évektől.
tenyészidőszak | Az év azon része, amikor a növények fejlődéséhez elég meleg van.`,
    quiz: `Melyik növény termesztéséhez kell a legtöbb víz? | rizs | búza | árpa | rozs
Melyik ország a legnagyobb kukoricatermelő? | USA | Magyarország | Japán | Egyiptom
Melyik a belterjes gazdálkodás jellemzője? | kis területen nagy hozam | nagy területen kis munkával | kézi munka saját célra | vándorló művelés
Hol termelik a legtöbb kakaót? | Elefántcsontpart | Brazília | Kanada | India
Mi a zöld forradalom? | nagy hozamú fajták, öntözés, műtrágya bevezetése | a bio gazdálkodás terjedése | erdőtelepítés | a vegetarianizmus terjedése
Mi a monokultúra? | egy növény hosszú távú termesztése egy területen | sokféle növény váltogatása | állattartás | vadgyűjtés`,
    tf: `Az éhezés fő oka, hogy a Földön nem terem elég élelmiszer. | H | Elég terem; a szegénység, háborúk, elosztás a fő ok.
Az ültetvényes gazdálkodás jellemzően exportra termel. | I
A tea fontos termelője Srí Lanka. | I`
  },
  { t: 'Ipar, energia, szolgáltatások', sub: 'Ipari forradalmak, energiahordozók, közlekedés, turizmus', ic: '⚡',
    text: `## Az ipar fejlődése
1. **Első ipari forradalom** (18. sz. vége, **Anglia**): gőzgép, textilipar, szén és vas → nehézipari körzetek a szénmedencék mellett (Ruhr-vidék, Midlands).
2. **Második ipari forradalom** (19. sz. vége): villamos energia, belső égésű motor, kőolaj, vegyipar, autógyártás.
3. **Harmadik (tudományos-technikai) forradalom** (20. sz. második fele): elektronika, számítógép, atomenergia, űrkutatás.
4. **Negyedik ipari forradalom (Ipar 4.0)** (napjaink): digitalizáció, robotika, mesterséges intelligencia, a gépek hálózati összekapcsolása.

**Telepítő tényezők:** nyersanyag, energia, munkaerő (olcsó vagy képzett), piac, közlekedés, tőke, állami támogatás. Ma a **munkaerő ára és képzettsége** a döntő → a munkaigényes ipar a fejlődő országokba települ (**iparáttelepülés**, pl. Kína, Délkelet-Ázsia).

## Energiahordozók
- **Nem megújuló (fosszilis):** **kőszén** (Kína, India, USA, Ausztrália), **kőolaj** (Szaúd-Arábia, USA, Oroszország), **földgáz** (USA, Oroszország, Irán, Katar); valamint az **urán** (atomenergia).
- **Megújuló:** víz-, szél-, nap-, geotermikus energia, biomassza.
A fosszilis energiahordozók elégetése szén-dioxidot bocsát ki → **éghajlatváltozás**.

## Szolgáltatások
- **Közlekedés:** a **tengeri hajózás** szállítja a világkereskedelem árumennyiségének nagy részét (konténerhajók). Fontos csatornák: **Szuezi-csatorna** (Földközi-tenger – Vörös-tenger), **Panama-csatorna** (Atlanti- – Csendes-óceán).
- **Turizmus:** a világ egyik legnagyobb ágazata; legtöbb látogatót **Franciaország, Spanyolország, az USA, Olaszország** fogadja.
- **Pénzügyi szolgáltatások:** bankok, tőzsdék (New York, London, Tokió).`,
    terms: `ipari forradalom | A termelés technikájának gyökeres átalakulása (gőzgép, villamosság, elektronika, digitalizáció).
telepítő tényező | Az a körülmény, amely meghatározza, hová települ egy üzem (nyersanyag, munkaerő, piac stb.).
iparáttelepülés | A munkaigényes iparágak áttelepülése olcsóbb munkaerejű országokba.
fosszilis energiahordozó | Egykori élőlények maradványaiból keletkezett, nem megújuló energiaforrás (szén, kőolaj, földgáz).
megújuló energiaforrás | Folyamatosan újratermelődő energiaforrás (nap, szél, víz, geotermikus, biomassza).
Szuezi-csatorna | A Földközi-tengert a Vörös-tengerrel összekötő csatorna Egyiptomban.
Panama-csatorna | Az Atlanti- és a Csendes-óceánt összekötő csatorna Közép-Amerikában.
Ipar 4.0 | A digitalizációra, robotikára és hálózatba kapcsolt gépekre épülő negyedik ipari forradalom.`,
    quiz: `Hol kezdődött az első ipari forradalom? | Anglia | Németország | USA | Franciaország
Melyik megújuló energiaforrás? | szélenergia | földgáz | kőszén | urán
Mit köt össze a Szuezi-csatorna? | a Földközi-tengert és a Vörös-tengert | az Atlanti- és a Csendes-óceánt | a Balti- és az Északi-tengert | a Fekete- és a Kaszpi-tengert
Melyik jellemző a második ipari forradalomra? | villamos energia, belső égésű motor | gőzgép | számítógép | mesterséges intelligencia
Miért települ a munkaigényes ipar a fejlődő országokba? | olcsóbb a munkaerő | ott vannak a legjobb egyetemek | hidegebb az éghajlat | kevesebb a nyersanyag
Melyik közlekedési ág szállítja a világkereskedelem legtöbb áruját? | tengeri hajózás | légi közlekedés | vasút | közút
Melyik ország Európa legnépszerűbb turisztikai célpontja? | Franciaország | Ausztria | Lengyelország | Finnország`,
    tf: `A kőolaj megújuló energiaforrás. | H | Fosszilis, nem megújuló.
A Panama-csatorna az Atlanti- és a Csendes-óceánt köti össze. | I
Az első ipari forradalom nehézipari körzetei a szénmedencék mellett alakultak ki. | I`,
    dates: `1769 | Watt szabadalmaztatja továbbfejlesztett gőzgépét
1869 | Megnyitják a Szuezi-csatornát
1914 | Megnyitják a Panama-csatornát`
  } ] }
);
