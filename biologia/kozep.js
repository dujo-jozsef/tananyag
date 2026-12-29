/* Bio-Pálya – KÖZÉP szint */
COURSE.tracks.push(
{ id: 'anyagcsere', lvl: 'K', ic: '⚡', t: 'Sejtanyagcsere', sub: 'Enzimek, fotoszintézis, sejtlégzés', c1: '#e67700', c2: '#ffd43b',
  intro: 'Hogyan nyernek a sejtek energiát, és hogyan építik fel saját anyagaikat? Próbáld ki a Laborban az enzim- és a fotoszintézis-kísérletet!',
  lessons: [
  { t: 'Enzimek és az ATP', sub: 'Biokatalizátorok, energiavaluta', ic: '🔑',
    text: `## Az ATP – a sejt energiavalutája
Az **ATP** (adenozin-trifoszfát) nagy energiájú foszfátkötéseket tartalmaz. Amikor ATP → ADP + foszfát bomlás történik, energia szabadul fel, amit a sejt munkára (szintézis, mozgás, aktív transzport) fordít. Az ATP-t a sejtlégzés és a fotoszintézis fényszakasza termeli újra.

## Enzimek
Az **enzimek** biokatalizátorok: **csökkentik a reakció aktiválási energiáját**, így felgyorsítják a reakciót, de maguk nem változnak meg.
- **Szubsztrátspecifikusak:** az enzim **aktív centrumához** csak a megfelelő alakú **szubsztrát** illeszkedik („kulcs–zár” elv).
- **Hatásspecifikusak:** egy enzim csak egyféle átalakítást végez.

## Mi befolyásolja működésüket?
- **Hőmérséklet:** a reakció a hőmérséklet emelésével gyorsul az **optimumig** (emberben kb. 37 °C), afölött az enzim **denaturálódik**, aktivitása gyorsan csökken.
- **pH:** minden enzimnek saját pH-optimuma van (pl. a gyomor **pepszinje** savas, kb. pH 2; a vékonybél enzimjei enyhén lúgos közegben működnek).
- **Szubsztrátkoncentráció**, **enzimkoncentráció**, **gátlószerek** (pl. nehézfémek).

> 🧪 Laborkísérlet: állítsd a hőmérsékletet és a pH-t, és figyeld a reakciósebességet!`,
    terms: `ATP | Adenozin-trifoszfát: a sejt általános energiahordozó molekulája.
aktiválási energia | Az az energia, amely egy reakció beindításához szükséges.
szubsztrát | Az az anyag, amelyet az enzim átalakít.
aktív centrum | Az enzim azon része, amelyhez a szubsztrát kapcsolódik.
kulcs–zár elv | Az enzim és szubsztrát alakbeli illeszkedésének modellje.
pepszin | Savas közegben működő, fehérjebontó gyomorenzim.
optimum | Az a hőmérséklet vagy pH, amelyen az enzim a leggyorsabban működik.`,
    quiz: `Hogyan gyorsítják az enzimek a reakciókat? | csökkentik az aktiválási energiát | növelik a hőmérsékletet | elfogynak a reakcióban | megváltoztatják a termékeket
Mi történik az emberi enzimekkel 60 °C-on? | denaturálódnak, aktivitásuk csökken | gyorsabban működnek | nem változnak | megkettőződnek
Milyen pH-n működik legjobban a pepszin? | savas (kb. pH 2) | semleges (pH 7) | erősen lúgos (pH 12) | bármilyen pH-n
Mi az ATP szerepe? | energiahordozó molekula | örökítőanyag | sejtfalanyag | hormon`,
    tf: `Az enzim a reakció végén változatlan marad. | I
Egy enzim bármilyen szubsztrátot átalakíthat. | H | Az enzimek szubsztrátspecifikusak.
Az emberi enzimek hőmérsékleti optimuma kb. 37 °C. | I`
  },
  { t: 'Fotoszintézis', sub: 'Fényszakasz, sötétszakasz', ic: '☀️',
    text: `A **fotoszintézis** során a zöld növények, algák és cianobaktériumok a **fény energiáját** felhasználva **szén-dioxidból és vízből** **szőlőcukrot** állítanak elő, közben **oxigén** szabadul fel:
**6 CO₂ + 6 H₂O + fényenergia → C₆H₁₂O₆ + 6 O₂**

Helye a **zöld színtest**; a fényt a **klorofill** nyeli el (főleg a vörös és kék fényt; a zöldet visszaveri).

## Fényszakasz (a tilakoidmembránokon)
- A klorofill elnyeli a fényt.
- **Vízbontás (fotolízis):** a víz bomlik, **oxigén** szabadul fel – a légköri oxigén innen származik!
- **ATP** és **NADPH** keletkezik.

## Sötétszakasz (a sztrómában, Calvin-ciklus)
- A **CO₂ megkötése**: ATP és NADPH felhasználásával szőlőcukor (és más szerves anyag) képződik.
- Nem a sötétben zajlik, csak közvetlenül nem igényel fényt.

## Mi befolyásolja?
**Fényerősség**, **CO₂-koncentráció**, **hőmérséklet**, víz. Egy határon túl a fényerősség növelése nem gyorsítja tovább (**telítődés**) – ilyenkor más tényező (pl. CO₂) a limitáló.

> 🧪 Laborkísérlet: számold a vízipestis buborékait különböző fényerősségnél!`,
    terms: `fotoszintézis | Fényenergia felhasználásával szén-dioxidból és vízből szerves anyag előállítása, oxigén felszabadulásával.
fényszakasz | A fotoszintézis fényt igénylő része: fényelnyelés, vízbontás, ATP és NADPH képzése.
sötétszakasz | Calvin-ciklus: a CO₂ megkötése és szerves anyaggá alakítása.
fotolízis | A víz fény hatására történő bontása a fotoszintézis során.
tilakoid | A színtest belső, lapos hártyazsákja, a fényszakasz helye.
sztróma | A színtest alapállománya, a sötétszakasz helye.`,
    dates: `1771 | Joseph Priestley: a növény „megjavítja” a levegőt
1950-es évek | Melvin Calvin leírja a sötétszakasz (Calvin-ciklus) folyamatát`,
    quiz: `Honnan származik a fotoszintézis során felszabaduló oxigén? | a vízből | a szén-dioxidból | a szőlőcukorból | a klorofillból
Hol zajlik a fényszakasz? | a tilakoidmembránokon | a sztrómában | a mitokondriumban | a sejtmagban
Mi kötődik meg a sötétszakaszban? | szén-dioxid | oxigén | nitrogén | víz
Milyen színű fényt ver vissza a klorofill? | zöldet | vöröset | kéket | ibolyát`,
    tf: `A sötétszakasz csak éjszaka, sötétben zajlik. | H | Nem igényel közvetlenül fényt, de nappal is zajlik.
A fotoszintézis a zöld színtestben zajlik. | I
A fényerősség növelése egy határon túl már nem gyorsítja a fotoszintézist. | I`
  },
  { t: 'Sejtlégzés és erjedés', sub: 'Glikolízis, citromsavciklus, terminális oxidáció', ic: '🔥',
    text: `A **sejtlégzés** során a sejt a szerves anyagok (főleg a glükóz) energiáját **ATP** formájában hasznosítja:
**C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energia (kb. 30–38 ATP)**

## Szakaszai
1. **Glikolízis** – a **sejtplazmában**: a glükóz két **piroszőlősavra** bomlik; kevés ATP (2) keletkezik; oxigént nem igényel.
2. **Citromsavciklus** (Krebs-ciklus) – a **mitokondrium** alapállományában: a szénatomok **CO₂** formájában távoznak, hidrogénszállító molekulák (NADH) keletkeznek.
3. **Terminális oxidáció** – a mitokondrium **belső membránján**: a hidrogén az **oxigénnel vízzé** egyesül, közben sok **ATP** képződik.

## Erjedés (fermentáció) – oxigén nélkül
Ha nincs oxigén, a glikolízis után a piroszőlősav átalakul, és csak **2 ATP** keletkezik glükózonként:
- **Alkoholos erjedés** (élesztőgomba): etil-alkohol + CO₂ – kenyérsütés, borkészítés.
- **Tejsavas erjedés** (tejsavbaktériumok, és az **izmainkban** nagy terheléskor): tejsav – joghurt, savanyú káposzta; az izomláz egyik tényezője.

> A fotoszintézis és a sejtlégzés egymás „tükörképe”: az egyik terméke a másik kiindulási anyaga.`,
    terms: `sejtlégzés | A szerves anyagok oxigén jelenlétében történő lebontása, ATP-termeléssel.
glikolízis | A glükóz két piroszőlősavra bontása a sejtplazmában, oxigén nélkül.
citromsavciklus | Krebs-ciklus: a mitokondriumban zajló, CO₂-t felszabadító lebontó folyamat.
terminális oxidáció | A sejtlégzés utolsó szakasza: a hidrogén oxigénnel vízzé egyesül, sok ATP keletkezik.
erjedés | Fermentáció: oxigén nélküli lebontás, kevés ATP-vel (alkoholos, tejsavas).
alkoholos erjedés | Az élesztőgomba oxigén nélküli lebontása: etil-alkohol és CO₂ keletkezik.
tejsavas erjedés | Oxigén nélküli lebontás, amelynek terméke tejsav (tejsavbaktériumok, izom).`,
    dates: `1937 | Hans Krebs leírja a citromsavciklust`,
    quiz: `Hol zajlik a glikolízis? | a sejtplazmában | a mitokondriumban | a színtestben | a sejtmagban
Melyik szakaszban keletkezik a legtöbb ATP? | terminális oxidáció | glikolízis | citromsavciklus | erjedés
Mi keletkezik alkoholos erjedéskor? | etil-alkohol és CO₂ | tejsav | oxigén | glükóz
Mi keletkezik az izmainkban oxigénhiány esetén? | tejsav | alkohol | glükóz | oxigén`,
    tf: `A sejtlégzés oxigént használ fel és szén-dioxidot termel. | I
Az erjedés során glükózonként több ATP keletkezik, mint a sejtlégzésben. | H | Csak 2 ATP keletkezik.
A citromsavciklus a mitokondriumban zajlik. | I`
  } ] },

{ id: 'genetika', lvl: 'K', ic: '🧬', t: 'Öröklődés és genetika', sub: 'DNS, osztódás, Mendel', c1: '#5f3dc4', c2: '#b197fc',
  intro: 'Hogyan adódik át a tulajdonság szülőről utódra? Nézd meg a Videókban a mitózist és a fehérjeszintézist, a Laborban pedig készíts Punnett-táblát!',
  lessons: [
  { t: 'DNS-replikáció és fehérjeszintézis', sub: 'Génről fehérjére', ic: '📜',
    text: `## A gén
A **gén** a DNS egy szakasza, amely egy fehérje (vagy RNS) felépítésének információját hordozza. Az emberi sejtmagban a DNS **46 kromoszómában** (23 pár) található.

## A DNS megkettőződése (replikáció)
Sejtosztódás előtt a DNS megkettőződik: a két szál szétválik, és mindkét szál mellé enzimek (**DNS-polimeráz**) a **komplementer** bázispárosodás szerint új szálat építenek. Minden új DNS-molekula egy régi és egy új szálból áll – ez a **szemikonzervatív** megkettőződés.

## Fehérjeszintézis
1. **Átírás (transzkripció)** – a **sejtmagban**: a DNS egyik szála alapján **mRNS** készül (RNS-polimeráz).
2. **Fordítás (transzláció)** – a **riboszómán**, a citoplazmában: a riboszóma az mRNS **kodonjait** (bázishármasait) „olvassa”, a **tRNS**-ek a megfelelő **aminosavakat** szállítják (az antikodon párosodik a kodonnal), és az aminosavak **peptidkötéssel** lánccá kapcsolódnak.

## A genetikai kód
- **Hármas (triplet):** egy kodon = 3 bázis = 1 aminosav;
- 64 kodon, ebből 61 aminosavat kódol, 3 **stop** kodon; az **AUG** a start kodon;
- **degenerált:** egy aminosavat több kodon is kódolhat;
- **univerzális:** szinte minden élőlényben azonos.`,
    terms: `gén | A DNS egy szakasza, amely egy fehérje (vagy RNS) szerkezetét kódolja.
kromoszóma | A sejtmagban található, DNS-ből és fehérjékből álló képlet; az emberben 46 van.
replikáció | A DNS megkettőződése sejtosztódás előtt.
szemikonzervatív | A replikáció módja: az új DNS egy régi és egy új szálból áll.
transzkripció | Átírás: mRNS készítése a DNS alapján a sejtmagban.
transzláció | Fordítás: fehérje felépítése az mRNS alapján a riboszómán.
kodon | Az mRNS három egymást követő bázisa, amely egy aminosavat (vagy stop jelet) kódol.
tRNS | Szállító RNS: a megfelelő aminosavat viszi a riboszómához.`,
    quiz: `Hol zajlik a transzkripció az eukarióta sejtben? | a sejtmagban | a riboszómán | a mitokondrium belső hártyáján | a Golgi-készülékben
Hány bázisból áll egy kodon? | 3 | 2 | 4 | 64
Mi szállítja az aminosavakat a riboszómához? | a tRNS | az mRNS | a DNS | a lizoszóma
Hány kromoszóma van egy emberi testi sejtben? | 46 | 23 | 48 | 92`,
    tf: `A genetikai kód szinte minden élőlényben azonos. | I
A replikáció során mindkét DNS-szál teljesen új lesz. | H | Szemikonzervatív: egy régi és egy új szál.
Az AUG a start kodon. | I`
  },
  { t: 'Mitózis és meiózis', sub: 'Testi sejtek és ivarsejtek', ic: '✂️',
    text: `## A sejtciklus
A sejt életének két fő része: a **nyugalmi szakasz (interfázis)** – növekedés és a **DNS megkettőződése** – és az **osztódás**.

## Számtartó osztódás: mitózis
A testi sejtek osztódása (növekedés, sebgyógyulás, regeneráció). Szakaszai:
1. **Előszakasz (profázis):** a kromoszómák feltekeredve láthatóvá válnak, a maghártya eltűnik, kialakul a húzófonal (osztódási orsó).
2. **Középszakasz (metafázis):** a kromoszómák az **egyenlítői síkba** rendeződnek.
3. **Utószakasz (anafázis):** a kromoszómák két testvérkromatidája szétválik, a sarkok felé húzódik.
4. **Végszakasz (telofázis):** új maghártyák alakulnak, a sejtplazma kettéválik.
Eredmény: **2 utódsejt**, **azonos kromoszómaszámmal (2n → 2n)** és **azonos genetikai állománnyal**.

## Számfelező osztódás: meiózis
Az **ivarsejtek** képzése. **Két egymást követő osztódás** → **4 utódsejt**, **fele kromoszómaszámmal (2n → n)**.
- Az első osztódásban a **homológ kromoszómák** párba állnak, és darabokat cserélhetnek: ez az **átkereszteződés (crossing over)**.
- A homológ kromoszómák véletlenszerűen válnak szét.
Ezért az utódsejtek **genetikailag különbözőek** – ez az ivaros szaporodás **változatosságának** forrása.

> 🎬 Nézd meg a **Mitózis** animációt a Videók menüben!`,
    terms: `interfázis | A sejtciklus osztódások közötti szakasza, amelyben a DNS megkettőződik.
mitózis | Számtartó sejtosztódás: két genetikailag azonos utódsejt keletkezik.
meiózis | Számfelező sejtosztódás: négy, fele kromoszómaszámú, különböző ivarsejt keletkezik.
homológ kromoszómák | Az anyától és apától származó, azonos géneket hordozó kromoszómapár.
crossing over | Átkereszteződés: homológ kromoszómák közötti szakaszcsere a meiózisban.
diploid | Kétszeres kromoszómaszámú (2n), mint a testi sejtek.
haploid | Egyszeres kromoszómaszámú (n), mint az ivarsejtek.
metafázis | A mitózis középszakasza: a kromoszómák az egyenlítői síkba rendeződnek.`,
    quiz: `Hány utódsejt keletkezik a meiózis végén? | 4 | 2 | 1 | 8
Melyik szakaszban rendeződnek a kromoszómák az egyenlítői síkba? | középszakasz (metafázis) | előszakasz | utószakasz | végszakasz
Mi a crossing over? | szakaszcsere a homológ kromoszómák között | a DNS megkettőződése | a sejtplazma kettéválása | a maghártya eltűnése
Hány kromoszómát tartalmaz egy emberi ivarsejt? | 23 | 46 | 92 | 22`,
    tf: `A mitózis utódsejtjei genetikailag azonosak az anyasejttel. | I
A meiózis a testi sejtek osztódása. | H | A meiózis az ivarsejtek képzése.
A DNS megkettőződése az interfázisban történik. | I`
  },
  { t: 'Mendel és az öröklődés szabályai', sub: 'Domináns, recesszív, vércsoportok, nemhez kötött öröklődés', ic: '🫛',
    text: `**Gregor Mendel** (1822–1884) borsókísérleteivel fedezte fel az öröklődés alapszabályait (1865).

## Alapfogalmak
- **Allél:** egy gén változata (pl. „sárga” és „zöld” borsószín).
- **Genotípus:** az allélok összetétele (pl. AA, Aa, aa); **fenotípus:** a megjelenő tulajdonság.
- **Homozigóta:** két azonos allél (AA vagy aa); **heterozigóta:** két különböző allél (Aa).
- **Domináns** allél (A): heterozigótában is megnyilvánul; **recesszív** (a): csak homozigótában (aa).

## Mendel szabályai
- **Egyformaság szabálya:** két homozigóta (AA × aa) utódai egyformák (Aa).
- **Hasadás szabálya:** két heterozigóta (Aa × Aa) utódaiban a fenotípusok aránya **3 : 1**, a genotípusoké **1 : 2 : 1**.
- **Független öröklődés:** különböző kromoszómákon lévő gének egymástól függetlenül öröklődnek (dihibrid: **9 : 3 : 3 : 1**).

## Más öröklődésmenetek
- **Intermedier öröklődés:** a heterozigóta köztes (pl. piros × fehér csodatölcsér → rózsaszín).
- **Kodominancia – ABO vércsoport:** az **Iᴬ** és **Iᴮ** allél egyaránt megnyilvánul (AB vércsoport), az **i** recesszív (0-s vércsoport = ii).
- **Nemhez kötött öröklődés:** a gén az **X-kromoszómán** van, pl. **vörös–zöld színtévesztés**, **vérzékenység**. A fiúk (XY) X-kromoszómájukat az anyjuktól kapják, ezért náluk gyakoribb.

> 🧪 Készíts **Punnett-táblát** a Laborban!`,
    terms: `allél | Egy gén változata.
genotípus | Az egyed génjeinek (alléljainak) összessége egy tulajdonságra nézve.
fenotípus | A megjelenő, megfigyelhető tulajdonság.
homozigóta | Egy génre nézve két azonos allélt hordozó egyed (AA vagy aa).
heterozigóta | Egy génre nézve két különböző allélt hordozó egyed (Aa).
domináns | Heterozigóta állapotban is megnyilvánuló allél.
recesszív | Csak homozigóta állapotban megnyilvánuló allél.
kodominancia | Mindkét allél teljes mértékben megnyilvánul (pl. AB vércsoport).
nemhez kötött öröklődés | Az X-kromoszómán lévő gének öröklődése (pl. színtévesztés).`,
    dates: `1865 | Mendel bemutatja borsókísérleteinek eredményét
1901 | Karl Landsteiner felfedezi az AB0 vércsoportrendszert`,
    quiz: `Aa × Aa keresztezésnél milyen a fenotípus-arány teljes dominancia esetén? | 3 : 1 | 1 : 1 | 1 : 2 : 1 | 9 : 3 : 3 : 1
Milyen genotípusú a 0-s vércsoportú ember? | ii | IᴬIᴮ | Iᴬi | IᴮIᴮ
Miért gyakoribb a színtévesztés a fiúknál? | egyetlen X-kromoszómájuk van | két X-kromoszómájuk van | a gén az Y-on van | a lányoknak nincs X-kromoszómájuk
Mit jelent a heterozigóta? | két különböző allélt hordoz | két azonos allélt hordoz | csak recesszív allélt hordoz | nincs allélja`,
    tf: `A recesszív tulajdonság heterozigóta állapotban is megjelenik. | H | Csak homozigóta (aa) állapotban.
Az AB vércsoport kodominancia példája. | I
Mendel borsóval kísérletezett. | I`
  } ] },

{ id: 'ember-1', lvl: 'K', ic: '🫁', t: 'Az emberi test I.', sub: 'Táplálkozás, légzés, keringés', c1: '#c92a2a', c2: '#ff8787',
  intro: 'A tápanyag és az oxigén útja a sejtekig. Nézd meg a Videókban a szívciklust!',
  lessons: [
  { t: 'Táplálkozás és emésztés', sub: 'Tápanyagok, emésztőrendszer', ic: '🍎',
    text: `## Tápanyagok
**Szénhidrátok** (fő energiaforrás), **zsírok** (energia, zsírban oldódó vitaminok), **fehérjék** (építőanyag, esszenciális aminosavak), **vitaminok**, **ásványi anyagok**, **víz**, **rostok** (bélműködés).
- Zsírban oldódó vitaminok: **A, D, E, K**; vízben oldódók: **B-vitaminok, C-vitamin**. A C-vitamint **Szent-Györgyi Albert** azonosította (Nobel-díj, 1937).

## Az emésztőrendszer útja
**szájüreg → garat → nyelőcső → gyomor → vékonybél → vastagbél → végbél**
- **Szájüreg:** a nyál **amiláza** megkezdi a keményítő bontását.
- **Gyomor:** **sósav** (fertőtlenít, savas közeg) és **pepszin** (fehérjebontás).
- **Vékonybél:** a fő emésztés és **felszívódás** helye. Ide ömlik a **hasnyál** (szénhidrát-, fehérje- és zsírbontó enzimek) és az **epe** (a májból; a zsírokat apró cseppekre bontja – **emulgeálja**, de nem enzim). A **bélbolyhok** hatalmas felszívó felületet adnak.
- **Vastagbél:** **vízvisszaszívás**, a bélbaktériumok K-vitamint is termelnek.

## A máj
A legnagyobb mirigyünk: **epét** termel, **glikogént** raktároz, méregtelenít, fehérjéket szintetizál.`,
    terms: `emésztés | A tápanyagok felszívható, kis molekulákra bontása enzimekkel.
amiláza | A keményítőt bontó enzim (nyálban, hasnyálban).
epe | A máj által termelt, a zsírokat emulgeáló (apró cseppekre bontó) váladék; nem enzim.
bélboholy | A vékonybél nyálkahártyájának ujjszerű nyúlványa, a felszívó felület növelése.
felszívódás | A megemésztett tápanyagok bejutása a vérbe vagy a nyirokba.
esszenciális aminosav | Olyan aminosav, amelyet a szervezet nem tud előállítani, táplálékkal kell bevinni.
hasnyál | A hasnyálmirigy emésztőnedve, többféle emésztőenzimmel.`,
    dates: `1937 | Szent-Györgyi Albert Nobel-díja (C-vitamin)`,
    quiz: `Hol zajlik a tápanyagok felszívódásának nagy része? | a vékonybélben | a gyomorban | a vastagbélben | a nyelőcsőben
Mi az epe szerepe? | a zsírok emulgeálása | a fehérjék bontása | a keményítő bontása | a víz visszaszívása
Melyik vitamin zsírban oldódó? | D-vitamin | C-vitamin | B1-vitamin | B12-vitamin
Melyik enzim kezdi meg a keményítő bontását a szájban? | amiláza | pepszin | lipáz | tripszin`,
    tf: `Az epe emésztőenzimeket tartalmaz. | H | Az epe nem enzim; a zsírokat emulgeálja.
A vastagbél fő feladata a víz visszaszívása. | I
A máj glikogént raktároz. | I`
  },
  { t: 'Légzés', sub: 'Légutak, gázcsere', ic: '💨',
    text: `## A légzőrendszer
**orrüreg → garat → gége → légcső → hörgők → hörgőcskék → léghólyagocskák (alveolusok)**
- Az **orrüreg** a levegőt **megszűri, felmelegíti, párásítja**.
- A **gégében** vannak a **hangszalagok**; a **gégefedő** nyeléskor lezárja a gégét.
- A légcső és a hörgők falát **porcgyűrűk** merevítik, belső felszínüket **csillós hám** borítja, amely kifelé sodorja a port.

## Gázcsere
A tüdő kb. 300–500 millió **léghólyagocskájának** fala igen vékony, és hajszálerek hálózzák be. Itt **diffúzióval** zajlik a gázcsere: az **oxigén** a levegőből a vérbe, a **szén-dioxid** a vérből a levegőbe jut.
Az oxigént a vérben a vörösvértestek **hemoglobinja** szállítja.

## Légzőmozgások
- **Belégzés:** a **rekeszizom** összehúzódik és lesüllyed, a külső bordaközi izmok emelik a bordákat → a mellüreg tágul, a tüdő kitágul, a levegő beáramlik. Aktív folyamat.
- **Kilégzés:** nyugalomban passzív – az izmok elernyednek.
- A légzést a **nyúltvelő** légzőközpontja szabályozza, főleg a vér **CO₂-szintje** alapján.

> Az egészséget veszélyezteti a dohányzás: a kátrány és a füst rombolja a csillós hámot és a léghólyagocskákat.`,
    terms: `léghólyagocska | Alveolus: a tüdő vékony falú, hajszálerekkel behálózott gázcserélő egysége.
gázcsere | Az oxigén és szén-dioxid diffúziója a léghólyagocskák és a vér között.
rekeszizom | A mell- és hasüreget elválasztó izom, a belégzés fő izma.
gégefedő | Nyeléskor a gége bejáratát elzáró porcos lemez.
hemoglobin | A vörösvértestek vastartalmú, oxigénszállító fehérjéje.
csillós hám | Csillókkal borított hámszövet, amely a légutakból kifelé sodorja a szennyeződéseket.
légzőközpont | A nyúltvelőben lévő idegközpont, amely a légzést szabályozza.`,
    quiz: `Hol zajlik a gázcsere a tüdőben? | a léghólyagocskákban | a légcsőben | a gégében | a hörgőkben
Mi a belégzés fő izma? | a rekeszizom | a szívizom | a nyelv | a hasizom
Mi alapján szabályozza főleg a légzőközpont a légzést? | a vér CO₂-szintje alapján | a vércukorszint alapján | a testhő alapján | a fényerősség alapján
Hol vannak a hangszalagok? | a gégében | a légcsőben | a garatban | az orrüregben`,
    tf: `A gázcsere diffúzióval történik. | I
A nyugodt kilégzés aktív izommunkát igényel. | H | Nyugalomban passzív.
Az orrüreg megszűri, felmelegíti és párásítja a levegőt. | I`
  },
  { t: 'Keringés és vér', sub: 'Szív, erek, vér', ic: '🫀',
    text: `## A vér
- **Vérplazma** (kb. 55%): víz, fehérjék, tápanyagok, ionok, hormonok.
- **Vörösvértestek:** sejtmag nélküliek, **hemoglobinnal** oxigént szállítanak.
- **Fehérvérsejtek:** a **védekezés** sejtjei.
- **Vérlemezkék:** a **véralvadásban** vesznek részt.

## A szív
Négyüregű: **két pitvar** és **két kamra**. A **billentyűk** biztosítják az egyirányú áramlást: **vitorlás billentyűk** (pitvar és kamra között), **zsebes (félhold) billentyűk** (a kamrák és a nagy erek között). A szív saját **ingerképző rendszere** (szinuszcsomó) indítja az összehúzódást.
**Szívciklus:** pitvari összehúzódás → **kamrai összehúzódás (szisztolé)** → elernyedés (**diasztolé**).

## A két vérkör
- **Nagyvérkör:** **bal kamra → aorta → artériák → hajszálerek** (gázcsere a szövetekben) **→ vénák → üres visszerek → jobb pitvar**.
- **Kisvérkör:** **jobb kamra → tüdőartéria → tüdő** (O₂ fel, CO₂ le) **→ tüdővénák → bal pitvar**.

## Erek
- **Artéria (verőér):** a szívtől elvisz, vastag, rugalmas, izmos fal.
- **Véna (visszér):** a szívhez visz, vékonyabb fal, **zsebes billentyűk**.
- **Hajszálér:** egyetlen sejtréteg vastag fal – itt zajlik az anyagcsere.

**William Harvey** írta le a vérkeringést (1628).

> 🎬 Videó: **A szívciklus**.`,
    terms: `pitvar | A szív vért fogadó ürege (bal és jobb pitvar).
kamra | A szív vért kipumpáló ürege (bal és jobb kamra).
vitorlás billentyű | A pitvar és kamra közötti billentyű.
zsebes billentyű | A kamrák és a nagy artériák (és a vénák) billentyűje.
szisztolé | A szívizom összehúzódási szakasza.
diasztolé | A szívizom elernyedési szakasza.
nagyvérkör | A bal kamrától a test szövetein át a jobb pitvarig tartó vérkör.
kisvérkör | A jobb kamrától a tüdőn át a bal pitvarig tartó vérkör.
artéria | Verőér: a szívtől elvezető ér.
véna | Visszér: a szívhez vezető ér.`,
    dates: `1628 | William Harvey leírja a vérkeringést`,
    quiz: `Melyik szívüregből indul a nagyvérkör? | bal kamra | jobb kamra | bal pitvar | jobb pitvar
Milyen vért szállítanak a tüdővénák? | oxigéndús vért | oxigénszegény vért | nyirkot | csak plazmát
Melyik véralkotó vesz részt a véralvadásban? | vérlemezke | vörösvértest | fehérvérsejt | plazma vize
Mi a szisztolé? | a szívizom összehúzódása | a szívizom elernyedése | a billentyűk záródása | a vérnyomás csökkenése`,
    tf: `Az artériák mindig a szívtől vezetik el a vért. | I
A vörösvértesteknek sejtmagjuk van az emberben. | H | Az érett emberi vörösvértest sejtmag nélküli.
A hajszálerek fala egyetlen sejtrétegből áll. | I`
  } ] },

{ id: 'ember-2', lvl: 'K', ic: '🧠', t: 'Az emberi test II.', sub: 'Kiválasztás, idegrendszer, hormonok', c1: '#364fc7', c2: '#91a7ff',
  intro: 'A szervezet szabályozása és tisztántartása. Forgasd meg a Laborban a neuron 3D modelljét!',
  lessons: [
  { t: 'Kiválasztás', sub: 'A vese működése', ic: '🫘',
    text: `A **kiválasztás** a szervezet anyagcseréjében keletkező **bomlástermékek** (főleg a fehérjebontásból származó **karbamid**), a felesleges víz és ionok eltávolítása. A kiválasztás fő szerve a **vese**.

## A kiválasztó szervrendszer
**vese → húgyvezeték → húgyhólyag → húgycső**

## A vese működése
A vese működési egysége a **nefron** (veseként kb. 1 millió). Szakaszai:
1. **Szűrés:** a **vesetestecske** hajszálérgomolyagában a vérnyomás hatására a vérplazma nagy része (sejtek és nagy fehérjék nélkül) kiszűrődik → **szűrlet (elsődleges szűrlet)** – naponta kb. **150–180 liter**!
2. **Visszaszívás:** a **vesecsatornácskákban** a hasznos anyagok (glükóz, aminosavak, ionok) és a víz **99%-a** visszajut a vérbe.
3. **Kiválasztás:** egyes anyagok a vérből aktívan a csatornácskába kerülnek.
Végeredmény: kb. **1,5 liter vizelet** naponta.

## Szabályozás
Az **antidiuretikus hormon (ADH)** a vízvisszaszívást fokozza (ha keveset iszunk, kevesebb, töményebb vizelet képződik).

> A vese a **homeosztázis** fontos szerve: szabályozza a víz- és ionháztartást és a vér pH-ját.`,
    terms: `kiválasztás | A bomlástermékek, felesleges víz és ionok eltávolítása a szervezetből.
karbamid | A fehérjebontásból származó nitrogéntartalmú bomlástermék, a vizelet fő alkotója.
nefron | A vese működési egysége.
szűrlet | A vesetestecskében a vérplazmából kiszűrődő folyadék (napi 150–180 liter).
visszaszívás | A hasznos anyagok és a víz visszajuttatása a szűrletből a vérbe.
ADH | Antidiuretikus hormon: fokozza a vese vízvisszaszívását.
húgyvezeték | A vesétől a húgyhólyagig vezető cső.`,
    quiz: `Mennyi elsődleges szűrlet képződik naponta? | 150–180 liter | 1,5 liter | 15 liter | 500 liter
Mi a vese működési egysége? | a nefron | a neuron | az alveolus | a bélboholy
Mi a karbamid? | a fehérjebontás nitrogéntartalmú bomlásterméke | egy hormon | egy emésztőenzim | egy vitamin
Mi az ADH hatása? | fokozza a vízvisszaszívást | csökkenti a vércukorszintet | növeli a szívfrekvenciát | serkenti az emésztést`,
    tf: `A szűrletben normális esetben nincsenek vérsejtek. | I
A szűrlet nagy része a vizelettel távozik. | H | Kb. 99%-a visszaszívódik.
A vizelet útja: vese → húgyvezeték → húgyhólyag → húgycső. | I`
  },
  { t: 'Az idegrendszer', sub: 'Neuron, ingerület, reflex', ic: '⚡',
    text: `## Az idegsejt (neuron)
Részei: **sejttest**, rövid, elágazó **dendritek** (ingerületet fogadnak) és egy hosszú **axon (idegrost)**, amely az ingerületet továbbítja. Sok axont **velőshüvely** (mielin) borít, amely gyorsítja az ingerületvezetést.

## Az ingerület
- Nyugalomban a sejthártya két oldala között **feszültségkülönbség** van (**nyugalmi potenciál**, belül negatív).
- Ingerlésre ionok (Na⁺ be, K⁺ ki) áramlanak, és **akciós potenciál** fut végig az axonon.
- Két idegsejt találkozása a **szinapszis**: itt **ingerületátvivő anyagok** (pl. acetilkolin) továbbítják a jelet.

## Felépítés
- **Központi idegrendszer:** **agy** és **gerincvelő**.
- **Környéki idegrendszer:** idegek, dúcok.
- Az agy részei: **nagyagy** (tudat, gondolkodás, akaratlagos mozgás, érzékelés), **kisagy** (mozgáskoordináció, egyensúly), **agytörzs** (nyúltvelő: légzés, keringés szabályozása).
- **Vegetatív idegrendszer:** a belső szervek működése – **szimpatikus** (aktivizál: „harcolj vagy menekülj”) és **paraszimpatikus** (nyugalom, emésztés).

## A reflex
Ingerre adott, idegrendszer által közvetített válasz. A **reflexív**: **receptor → érző (afferens) idegsejt → idegközpont → mozgató (efferens) idegsejt → végrehajtó szerv**.
- **Feltétlen reflex:** veleszületett (pl. térdreflex, pislogás).
- **Feltételes reflex:** tanult (Pavlov kutyakísérletei).`,
    terms: `neuron | Idegsejt: sejttestből, dendritekből és axonból álló, ingerületvezetésre specializált sejt.
axon | Az idegsejt hosszú nyúlványa, amely az ingerületet a sejttesttől elvezeti.
velőshüvely | Mielinhüvely: az axont borító, ingerületvezetést gyorsító réteg.
szinapszis | Két idegsejt (vagy idegsejt és izom) kapcsolódási helye.
akciós potenciál | Az ingerület során kialakuló, tovaterjedő feszültségváltozás.
reflexív | A reflex útja: receptor → érző neuron → központ → mozgató neuron → végrehajtó.
feltételes reflex | Tanulással kialakuló reflex (Pavlov).
szimpatikus idegrendszer | A vegetatív idegrendszer aktivizáló része („harcolj vagy menekülj”).`,
    dates: `1903 | Pavlov bemutatja a feltételes reflexekről szóló kutatásait`,
    quiz: `Melyik agyrész felel a mozgáskoordinációért és az egyensúlyért? | a kisagy | a nagyagy | a nyúltvelő | a gerincvelő
Mi a velőshüvely szerepe? | gyorsítja az ingerületvezetést | lassítja az ingerületet | tápanyagot termel | hormont választ ki
Mi a szinapszis? | két idegsejt kapcsolódási helye | az idegsejt sejtteste | egy agyrész | egy hormon
Melyik feltétlen reflex? | térdreflex | a csengőszóra való nyálelválasztás tanulás után | a biciklizés | az olvasás`,
    tf: `A paraszimpatikus idegrendszer a nyugalmi, építő folyamatokat segíti. | I
A dendrit az ingerületet a sejttesttől elvezető hosszú nyúlvány. | H | Ez az axon; a dendritek fogadják az ingerületet.
A légzés és keringés központja a nyúltvelőben van. | I`
  },
  { t: 'A hormonrendszer', sub: 'Belső elválasztású mirigyek', ic: '💉',
    text: `A **hormonok** a **belső elválasztású mirigyek** által a **vérbe** juttatott jelzőanyagok, amelyek a célsejtekre hatnak. Hatásuk lassabb, de tartósabb, mint az idegrendszeré.

## Fontos mirigyek és hormonok
- **Hipotalamusz és agyalapi mirigy:** a hormonrendszer irányítója; az agyalapi mirigy **növekedési hormont** és más mirigyeket serkentő hormonokat termel; az ADH is innen kerül a vérbe.
- **Pajzsmirigy:** **tiroxin** – az alapanyagcsere fokozása; felépítéséhez **jód** kell.
- **Hasnyálmirigy (Langerhans-szigetek):** **inzulin** (csökkenti a vércukorszintet: a sejtek felveszik a glükózt, a máj glikogént raktároz) és **glukagon** (emeli a vércukorszintet). A két hormon **ellentétes hatású** (antagonista).
- **Mellékvese:** **adrenalin** (stresszhormon: gyorsítja a szívműködést, emeli a vércukorszintet), **kortizol**.
- **Ivarmirigyek:** **tesztoszteron** (here), **ösztrogén** és **progeszteron** (petefészek).

## Negatív visszacsatolás
A hormonszint szabályozásának fő elve: ha egy hormon hatása elérte a célt, ez visszahat, és csökkenti a további termelést (pl. a vércukorszint csökkenése mérsékli az inzulintermelést).

> **Cukorbetegség (diabétesz):** az inzulin hiánya vagy hatástalansága miatt magas a vércukorszint. Az inzulint **Banting és Best** izolálta (1921).`,
    terms: `hormon | Belső elválasztású mirigy által a vérbe juttatott, célsejtekre ható jelzőanyag.
belső elválasztású mirigy | Kivezetőcső nélküli mirigy, amely váladékát (hormonját) a vérbe juttatja.
inzulin | A hasnyálmirigy hormonja, amely csökkenti a vércukorszintet.
glukagon | A hasnyálmirigy hormonja, amely emeli a vércukorszintet.
tiroxin | A pajzsmirigy jódtartalmú hormonja, fokozza az alapanyagcserét.
adrenalin | A mellékvese stresszhormonja.
negatív visszacsatolás | Szabályozás, amelyben a hatás visszahat és csökkenti az őt kiváltó folyamatot.
antagonista hormonok | Ellentétes hatású hormonok (pl. inzulin és glukagon).`,
    dates: `1921 | Banting és Best izolálja az inzulint`,
    quiz: `Melyik hormon csökkenti a vércukorszintet? | inzulin | glukagon | adrenalin | tiroxin
Melyik elem szükséges a pajzsmirigyhormon felépítéséhez? | jód | vas | kalcium | nátrium
Melyik mirigy termeli az adrenalint? | a mellékvese | a pajzsmirigy | a hasnyálmirigy | az agyalapi mirigy
Mi a negatív visszacsatolás lényege? | a hatás csökkenti az őt kiváltó folyamatot | a hatás felerősíti önmagát | a hormonok nem hatnak | az idegrendszer kikapcsol`,
    tf: `Az inzulin és a glukagon ellentétes hatású hormonok. | I
A hormonok kivezetőcsövön át jutnak a célsejtekhez. | H | A vérbe kerülnek.
A cukorbetegség oka az inzulin hiánya vagy hatástalansága. | I`
  } ] },

{ id: 'ember-3', lvl: 'K', ic: '🛡️', t: 'Az emberi test III.', sub: 'Immunrendszer, szaporodás, érzékszervek', c1: '#0b7285', c2: '#3bc9db',
  intro: 'Védekezés, új élet, és hogyan érzékeljük a világot.',
  lessons: [
  { t: 'Az immunrendszer', sub: 'Védekezés, védőoltás', ic: '🦠',
    text: `## Nem specifikus (veleszületett) védekezés
- **Fizikai és kémiai gátak:** bőr, nyálkahártyák, gyomorsav, könny (lizozim).
- **Falósejtek (makrofágok, granulociták):** bekebelezik (**fagocitózis**) a kórokozókat.
- **Gyulladás** (bőrpír, duzzanat, meleg, fájdalom) és **láz**.

## Specifikus (szerzett) védekezés
A **limfociták** felismerik az idegen anyagokat (**antigéneket**):
- **B-limfociták** → **plazmasejtek** → **ellenanyagok (antitestek)**: a vérben keringő fehérjék, amelyek az antigénhez kötődnek – **humorális** immunválasz.
- **T-limfociták:** az **ölő T-sejtek** a fertőzött vagy daganatos sejteket pusztítják – **sejtes** immunválasz; a **segítő T-sejtek** irányítják a választ (őket támadja a HIV).
- **Memóriasejtek:** emlékeznek a kórokozóra – másodszori fertőzéskor gyorsabb, erősebb a válasz.

## Immunizálás
- **Aktív immunizálás – védőoltás:** legyengített vagy elölt kórokozó, illetve annak antigénje (vagy az azt kódoló mRNS) kerül a szervezetbe → saját ellenanyag és memóriasejtek; tartós védettség. Az első oltás **Edward Jenner** nevéhez fűződik (himlő, 1796).
- **Passzív immunizálás:** kész ellenanyagot kap a szervezet (pl. szérum, anyatej) – gyors, de rövid ideig tart.

> Karikó Katalin és Drew Weissman az mRNS-alapú vakcinák kifejlesztését megalapozó felfedezéseikért kapott Nobel-díjat (2023).`,
    terms: `antigén | Az immunrendszer által idegenként felismert anyag (pl. a kórokozó felszíni fehérjéje).
ellenanyag | Antitest: a plazmasejtek által termelt, az antigénhez kötődő fehérje.
fagocitózis | Sejtbekebelezés: a falósejtek így pusztítják el a kórokozókat.
humorális immunválasz | Ellenanyagokkal történő, a B-limfociták által közvetített védekezés.
sejtes immunválasz | A T-limfociták által közvetlenül végzett védekezés.
memóriasejt | A korábbi fertőzésre „emlékező” limfocita, amely gyorsabb másodlagos választ tesz lehetővé.
aktív immunizálás | Védőoltás: a szervezet maga termel ellenanyagot és memóriasejteket.
passzív immunizálás | Kész ellenanyag bevitele; gyors, de rövid ideig tartó védettség.`,
    dates: `1796 | Edward Jenner első himlő elleni oltása
1928 | Alexander Fleming felfedezi a penicillint
2023 | Karikó Katalin és Drew Weissman Nobel-díja`,
    quiz: `Melyik sejtek termelnek ellenanyagot? | a plazmasejtek (B-limfocitákból) | az ölő T-sejtek | a vörösvértestek | a vérlemezkék
Mi a védőoltás? | aktív immunizálás | passzív immunizálás | antibiotikum | gyulladás
Melyik sejteket támadja a HIV? | a segítő T-sejteket | a vörösvértesteket | a vérlemezkéket | az idegsejteket
Ki végezte az első himlő elleni oltást? | Edward Jenner | Louis Pasteur | Alexander Fleming | Semmelweis Ignác`,
    tf: `A passzív immunizálás tartós, élethosszig tartó védettséget ad. | H | Rövid ideig tart.
A memóriasejtek miatt a második fertőzéskor gyorsabb az immunválasz. | I
A láz a nem specifikus védekezés része. | I`
  },
  { t: 'Szaporodás és egyedfejlődés', sub: 'Ivarszervek, megtermékenyítés, magzat', ic: '👶',
    text: `## A férfi ivarszervek
A **herékben** termelődnek a **hímivarsejtek (spermiumok)** és a **tesztoszteron**. Útjuk: here → mellékhere → ondóvezeték → húgycső. A mirigyek (pl. dülmirigy) váladékával alkotják az ondót.

## A női ivarszervek
- **Petefészek:** **petesejt** és hormonok (**ösztrogén, progeszteron**) termelése.
- **Petevezeték:** itt történik a **megtermékenyítés**.
- **Méh:** a magzat fejlődésének helye; nyálkahártyája ciklusosan megvastagszik.
- **Hüvely.**

## A menstruációs ciklus (kb. 28 nap)
Az agyalapi mirigy hormonjai irányítják: a ciklus közepén **peteérés (ovuláció)**; ha nem történik megtermékenyítés, a méh nyálkahártyája leválik – **menstruáció**.

## Megtermékenyítés és fejlődés
- A spermium és a petesejt egyesülésével **zigóta** jön létre (2n = 46 kromoszóma).
- Barázdálódás → a csíra a **méh nyálkahártyájába ágyazódik** (beágyazódás).
- A **méhlepény (placenta)** biztosítja a tápanyag- és gázcserét az anya és a magzat között (a vérük nem keveredik).
- Az első 8 hét az **embrionális**, utána a **magzati** szakasz; a terhesség kb. **40 hét**.

> A várandósság alatt az alkohol, a dohányzás és egyes gyógyszerek károsíthatják a magzatot.`,
    terms: `here | A férfi ivarmirigy: spermiumot és tesztoszteront termel.
petefészek | A női ivarmirigy: petesejtet, ösztrogént és progeszteront termel.
ovuláció | Peteérés: az érett petesejt kiszabadulása a petefészekből.
megtermékenyítés | A hím- és női ivarsejt egyesülése; a petevezetékben történik.
zigóta | A megtermékenyített petesejt, az új egyed első sejtje.
méhlepény | Placenta: az anya és magzat közötti anyagcserét biztosító szerv.
menstruáció | A méh nyálkahártyájának ciklusos leválása megtermékenyítés hiányában.`,
    quiz: `Hol történik a megtermékenyítés? | a petevezetékben | a méhben | a petefészekben | a hüvelyben
Mi a méhlepény szerepe? | az anya és magzat közötti anyagcsere | a petesejt termelése | a hormonok lebontása | a spermiumok termelése
Hány kromoszómája van a zigótának? | 46 | 23 | 92 | 44
Mely hormonokat termeli a petefészek? | ösztrogén és progeszteron | tesztoszteron | inzulin | adrenalin`,
    tf: `A méhlepényben az anya és a magzat vére közvetlenül keveredik. | H | Nem keveredik; a gázok és anyagok átjutnak.
A terhesség kb. 40 hétig tart. | I
A herék tesztoszteront is termelnek. | I`
  },
  { t: 'Érzékszervek', sub: 'A szem és a fül', ic: '👁️',
    text: `Az érzékszervek **receptorai** a környezeti ingereket (fény, hang, vegyi anyagok) ingerületté alakítják, amelyet az idegek az agyba továbbítanak – az **érzet** az agykéregben jön létre.

## A szem
- **Szaruhártya** (átlátszó, fénytörő) → **pupilla** (a **szivárványhártya** nyílása, szabályozza a beeső fény mennyiségét) → **szemlencse** → **üvegtest** → **ideghártya (retina)**.
- A lencse alakját a **sugártest** izmai változtatják: ez az **alkalmazkodás (akkomodáció)** – közelre domborúbb lesz.
- A retina receptorai: **pálcikák** (gyenge fényben, fekete-fehér látás) és **csapok** (színlátás, éleslátás; a **sárgafoltban** sűrűn). A **vakfoltban**, ahol a látóideg kilép, nincs receptor.
- **Rövidlátás:** a kép a retina elé esik – **szórólencse** javítja. **Távollátás:** a kép a retina mögé esik – **gyűjtőlencse**.

## A fül
- **Külső fül:** fülkagyló, hallójárat → **dobhártya**.
- **Középfül:** **hallócsontocskák** (kalapács, üllő, kengyel) – felerősítik a rezgést; a **fülkürt** a garattal köti össze (nyomáskiegyenlítés).
- **Belső fül:** a **csiga** (hallás receptorai) és a **tömlő, zsákocska, félkörös ívjáratok** (**egyensúlyérzékelés**).`,
    terms: `receptor | Ingert felfogó és ingerületté alakító érzéksejt vagy szerv.
retina | Ideghártya: a szem fényérzékeny rétege, pálcikákkal és csapokkal.
pálcika | Gyenge fényben működő, fekete-fehér látást biztosító receptor.
csap | A színlátást és az éleslátást biztosító receptor.
akkomodáció | A szemlencse alakjának változtatása a közeli és távoli tárgyakhoz.
vakfolt | A retina azon helye, ahol a látóideg kilép; nincs benne receptor.
hallócsontocskák | A középfül három csontja (kalapács, üllő, kengyel), a rezgés továbbítói.
félkörös ívjáratok | A belső fül egyensúlyérzékelő része.`,
    quiz: `Melyik receptor felelős a színlátásért? | csap | pálcika | szőrsejt a csigában | vakfolt
Milyen lencse javítja a rövidlátást? | szórólencse | gyűjtőlencse | henger alakú lencse | nincs szükség lencsére
Hol van az egyensúlyérzékelés szerve? | a belső fülben | a középfülben | a külső fülben | a kisagyban
Mi szabályozza a szembe jutó fény mennyiségét? | a pupilla mérete (szivárványhártya) | a szaruhártya | az üvegtest | a vakfolt`,
    tf: `A vakfoltban nincsenek fényérzékelő receptorok. | I
A hallócsontocskák a belső fülben vannak. | H | A középfülben.
A fülkürt a középfület a garattal köti össze. | I`
  } ] },

{ id: 'elovilag', lvl: 'K', ic: '🌍', t: 'Az élővilág sokfélesége', sub: 'Növények és állatok rendszere', c1: '#2b8a3e', c2: '#69db7c',
  intro: 'Mohától a zárvatermőig, szivacstól az emlősig – az élővilág nagy csoportjai.',
  lessons: [
  { t: 'A növények', sub: 'Mohák, harasztok, nyitva- és zárvatermők', ic: '🌸',
    text: `## A növények nagy csoportjai
- **Mohák:** nincs valódi gyökerük, szállítószövetük; nedves helyen élnek; spórával szaporodnak; a zöld mohanövény a **haploid** nemzedék.
- **Harasztok** (páfrányok, zsurlók, korpafüvek): már van **szállítószövetük** és valódi gyökerük, de **spórával** szaporodnak (a levél fonákán spóratartók). A karbon korban hatalmas erdőket alkottak – belőlük lett a kőszén.
- **Nyitvatermők** (fenyők, tiszafa, ginkgó): **maggal** szaporodnak, de a magkezdemény nyitottan, a **termőlevélen** ül – nincs termés. Szél porozza őket; levelük többnyire tűlevél.
- **Zárvatermők:** a magkezdemény a **magházban** fejlődik, a megtermékenyítés után **termés** keletkezik. Jellemző a **virág** és a **kettős megtermékenyítés**. Két nagy csoport: **egyszikűek** (párhuzamos erezés, mellékgyökérzet, pl. fűfélék, liliom) és **kétszikűek** (szárnyas/tenyeres erezés, főgyökérzet, pl. rózsa, bab).

## A növényi szervek
- **Gyökér:** rögzítés, víz- és ásványianyag-felvétel (gyökérszőrök).
- **Szár:** szállítás – **farész** (víz felfelé) és **háncsrész** (szerves anyagok).
- **Levél:** fotoszintézis, párologtatás; a **gázcserenyílások** (sztómák) szabályozzák a gázcserét.
- **Virág, termés, mag:** szaporodás.`,
    terms: `mohák | Valódi gyökér és szállítószövet nélküli, spórás növények.
harasztok | Szállítószövettel rendelkező, spórával szaporodó növények (páfrányok, zsurlók).
nyitvatermők | Maggal szaporodó növények, magkezdeményük nyitottan ül a termőlevélen (pl. fenyők).
zárvatermők | Virágos növények, magkezdeményük magházban fejlődik, termést hoznak.
egyszikűek | Zárvatermők csoportja: párhuzamos erezés, mellékgyökérzet.
kétszikűek | Zárvatermők csoportja: szárnyas vagy tenyeres erezés, főgyökérzet.
farész | A szállítószövet vizet és ásványi anyagokat felfelé szállító része.
háncsrész | A szállítószövet szerves anyagokat szállító része.
gázcserenyílás | Sztóma: a levél felszínén a gázcserét és párologtatást szabályozó nyílás.`,
    quiz: `Melyik növénycsoportnak nincs szállítószövete? | mohák | harasztok | nyitvatermők | zárvatermők
Melyik csoport jellemzője a termés? | zárvatermők | nyitvatermők | harasztok | mohák
Milyen az egyszikűek levélerezete? | párhuzamos | szárnyas | tenyeres | nincs erezetük
Mi szállítja a vizet a szárban felfelé? | a farész | a háncsrész | a bélszövet | a bőrszövet`,
    tf: `A páfrányok spórával szaporodnak. | I
A fenyők zárvatermők. | H | A fenyők nyitvatermők.
A gázcserenyílások a levél felszínén szabályozzák a gázcserét. | I`
  },
  { t: 'A gerinctelen állatok', sub: 'Szivacsoktól az ízeltlábúakig', ic: '🦋',
    text: `- **Szivacsok:** a legegyszerűbb többsejtűek, valódi szövetek nélkül; vízben élnek, szűrögetők.
- **Csalánozók** (medúzák, hidra, korallok): sugaras testszimmetria, **csalánsejtek**; kétrétegű testfal.
- **Laposférgek** (pl. galandférgek, mételyek): lapos test, sokan **élősködők**.
- **Gyűrűsférgek** (földigiliszta, pióca): szelvényezett test; zárt keringési rendszer. A földigiliszta a talaj fontos lakója (lazítja, keveri).
- **Puhatestűek** (csigák, kagylók, fejlábúak): puha test, többnyire **mészhéj**; a fejlábúak (polip, tintahal) fejlett idegrendszerűek.
- **Ízeltlábúak** – a legnépesebb törzs:
  - **kültakaró:** **kitinváz**, ezért **vedlenek**; ízelt lábak; szelvényezett test;
  - **rovarok:** 3 testtáj (fej, tor, potroh), **3 pár láb**, többnyire 2 pár szárny; **teljes** (pete → lárva → báb → imágó, pl. lepkék, méhek) vagy **kifejlés nélküli** átalakulás (pete → lárva → imágó, pl. szöcske);
  - **pókszabásúak:** 2 testtáj, **4 pár láb** (pók, kullancs, skorpió);
  - **rákok:** 2 pár csáp, kopoltyú (folyami rák, ászkarák).
- **Tüskésbőrűek** (tengeri csillag, tengeri sün): ötös sugaras szimmetria, csak tengerben.`,
    terms: `csalánsejt | A csalánozók zsákmányszerző és védekező, mérget belövellő sejtje.
szelvényezettség | A test egymás után ismétlődő, hasonló egységekre (szelvényekre) tagolódása.
kitinváz | Az ízeltlábúak külső váza; a növekedéshez vedlés szükséges.
teljes átalakulás | Pete → lárva → báb → imágó egyedfejlődés (pl. lepke).
kifejlés nélküli átalakulás | Pete → lárva → imágó, bábállapot nélkül (pl. szöcske).
ízeltlábúak | A legnépesebb állattörzs: kitinváz, ízelt lábak (rovarok, pókok, rákok).
pókszabásúak | Két testtájú, négy pár lábú ízeltlábúak (pók, kullancs).`,
    quiz: `Hány pár lába van egy rovarnak? | 3 | 4 | 2 | 5
Melyik állat pókszabású? | kullancs | méh | folyami rák | földigiliszta
Melyik a teljes átalakulás sorrendje? | pete → lárva → báb → imágó | pete → báb → lárva → imágó | lárva → pete → imágó | pete → imágó
Melyik csoportra jellemzők a csalánsejtek? | csalánozók | szivacsok | gyűrűsférgek | puhatestűek`,
    tf: `Az ízeltlábúaknak kitinvázuk van, ezért vedlenek. | I
A földigiliszta a laposférgek közé tartozik. | H | A gyűrűsférgek közé.
A tüskésbőrűek csak tengerben élnek. | I`
  },
  { t: 'A gerincesek', sub: 'Halak, kétéltűek, hüllők, madarak, emlősök', ic: '🐸',
    text: `A **gerincesek** belső váza **csontos** (vagy porcos), központi eleme a **gerincoszlop**; zárt keringési rendszerük van.

- **Halak:** vízben élnek, **kopoltyúval** lélegeznek; **kétüregű szív** (egy pitvar, egy kamra), egy vérkör; **változó testhőmérsékletűek**; külső megtermékenyítés (többségük); **úszóhólyag** (csontos halak).
- **Kétéltűek** (béka, gőte, szalamandra): lárvájuk (ebihal) vízben él, kopoltyúval lélegzik; a kifejlett állat tüdővel és **bőrlégzéssel**; **háromüregű szív** (két pitvar, egy kamra); változó testhőmérséklet; **átalakulással** fejlődnek.
- **Hüllők** (gyíkok, kígyók, teknősök, krokodilok): **szarupikkelyes** bőr, tüdőlégzés; **magzatburkos** (amnion), meszes héjú tojás – szárazföldi szaporodás; háromüregű szív (a krokodiloknál négyüregű); változó testhőmérséklet.
- **Madarak:** **tollazat**, szárny, csőr, **üreges csontok**, **légzsákok**; **négyüregű szív**; **állandó testhőmérséklet**; meszes héjú tojás, kotlás.
- **Emlősök:** **szőrzet**, **emlőmirigyek** (utódaikat tejjel táplálják), **rekeszizom**, négyüregű szív, állandó testhőmérséklet; legtöbbjük **méhlepényes** (az erszényesek és a tojásrakó emlősök – kacsacsőrű emlős – kivételek).

> Az **állandó testhőmérséklet** (madarak, emlősök) függetlenebbé teszi az állatot a környezet hőmérsékletétől, de sok energiát igényel.`,
    terms: `gerincesek | Belső csontos vagy porcos vázzal, gerincoszloppal rendelkező állatok.
kopoltyú | A vízi állatok légzőszerve, a vízben oldott oxigén felvételére.
változó testhőmérséklet | A testhő a környezet hőmérsékletével változik (halak, kétéltűek, hüllők).
állandó testhőmérséklet | A testhő a környezettől függetlenül állandó (madarak, emlősök).
magzatburok | Amnion: a hüllők, madarak, emlősök magzatát körülvevő, folyadékkal telt burok.
emlőmirigy | Az emlősök tejet termelő mirigye.
légzsák | A madarak tüdejéhez kapcsolódó, a légzést segítő zsákok.`,
    quiz: `Hány üregű a halak szíve? | kétüregű | háromüregű | négyüregű | együregű
Melyik csoportra jellemző a bőrlégzés is? | kétéltűek | madarak | hüllők | emlősök
Mely gerincesek állandó testhőmérsékletűek? | madarak és emlősök | halak és kétéltűek | hüllők és madarak | csak az emlősök
Melyik emlős rak tojást? | kacsacsőrű emlős | kenguru | denevér | delfin`,
    tf: `A hüllők tojása magzatburkos, ezért szárazföldön is fejlődhet. | I
A kétéltűek lárvája tüdővel lélegzik. | H | Az ebihal kopoltyúval lélegzik.
Az emlősök utódaikat tejjel táplálják. | I`
  } ] }
);
