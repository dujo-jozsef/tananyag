/* Bio-Pálya – ALAP szint */
COURSE.tracks.push(
{ id: 'elet-alapjai', lvl: 'A', ic: '🔬', t: 'Az élet alapjai', sub: 'Mi az élet? Sejtelmélet, rendszerezés', c1: '#2f9e44', c2: '#8ce99a',
  intro: 'Mitől élő az élő? Hogyan épülnek fel az élőlények, és hogyan rendezzük őket csoportokba?',
  lessons: [
  { t: 'Az élet jellemzői', sub: 'Mitől élő az élőlény?', ic: '🌿',
    text: `Az élőlényeket az élettelen dolgoktól néhány közös tulajdonság különbözteti meg. Ezeket az **életjelenségeknek** nevezzük.

## Az életjelenségek
- **Anyagcsere:** az élőlény anyagokat vesz fel a környezetéből, átalakítja, és bomlástermékeket ad le. Az anyagcsere során **energiát** is nyer.
- **Növekedés és egyedfejlődés.**
- **Szaporodás:** utódokat hoz létre; a tulajdonságok **öröklődnek**.
- **Ingerlékenység:** érzékeli a környezet változásait (ingereket), és válaszol rájuk.
- **Mozgás:** helyváltoztató mozgás vagy belső mozgások (pl. a növények leveleinek fény felé fordulása).
- **Szabályozottság (homeosztázis):** a belső állapot viszonylagos állandóságának fenntartása.

## Az élet szerveződési szintjei
**molekula → sejt → szövet → szerv → szervrendszer → egyed (szervezet) → populáció → életközösség → ökoszisztéma → bioszféra**

> A **sejt** az élet legkisebb, önálló életre képes egysége. Ami ennél kisebb (pl. egy fehérje vagy egy vírus), az önmagában nem él.`,
    terms: `életjelenségek | Az élőlényekre jellemző tulajdonságok: anyagcsere, növekedés, szaporodás, ingerlékenység, mozgás, szabályozottság.
anyagcsere | Az élőlény és környezete közötti anyag- és energiacsere, valamint az anyagok átalakítása a szervezetben.
ingerlékenység | A környezet változásainak érzékelése és az azokra adott válasz képessége.
homeosztázis | A belső környezet viszonylagos állandóságának fenntartása.
szövet | Azonos eredetű, hasonló felépítésű és működésű sejtek csoportja.
szerv | Több szövetből felépülő, meghatározott működésű testrész (pl. szív, levél).
populáció | Egy fajhoz tartozó, egy időben, egy helyen élő egyedek csoportja.
bioszféra | A Föld élőlények által benépesített része.`,
    quiz: `Melyik NEM életjelenség? | kristályosodás | anyagcsere | szaporodás | ingerlékenység
Mi az élet legkisebb, önálló életre képes egysége? | a sejt | a molekula | a szövet | az atom
Mi a helyes sorrend? | sejt → szövet → szerv → szervrendszer | szerv → sejt → szövet → szervrendszer | szövet → sejt → szerv → egyed | sejt → szerv → szövet → egyed
Mi a homeosztázis? | a belső környezet viszonylagos állandósága | a szaporodás egy módja | a sejtosztódás | a táplálkozás`,
    tf: `A populáció egy faj egy helyen, egy időben élő egyedeinek csoportja. | I
A szövetek több szervből épülnek fel. | H | Fordítva: a szervek épülnek fel szövetekből.
Az ingerlékenység a környezet változásainak érzékelése és az arra adott válasz. | I`
  },
  { t: 'A sejtelmélet és a mikroszkóp', sub: 'Hooke, Leeuwenhoek, Schleiden és Schwann', ic: '🔭',
    text: `A sejtek többsége szabad szemmel nem látható – felfedezésük a **mikroszkóphoz** kötődik.

## Felfedezések
- **Robert Hooke** (1665) parafát vizsgált mikroszkóppal, és apró „kamrákat” látott – ő nevezte el őket **sejtnek** (cell).
- **Antoni van Leeuwenhoek** (1670-es évek) saját készítésű lencséivel elsőként figyelt meg élő egysejtűeket és baktériumokat.
- **Matthias Schleiden** (növények, 1838) és **Theodor Schwann** (állatok, 1839) megfogalmazta a **sejtelméletet**.

## A sejtelmélet fő tételei
1. Minden élőlény **sejtekből** (és sejtek termékeiből) épül fel.
2. A sejt az élőlények **alaki és működési egysége**.
3. **Sejt csak sejtből** keletkezhet (Rudolf Virchow, 1855: „omnis cellula e cellula”).

## Mikroszkópok
- **Fénymikroszkóp:** látható fénnyel, kb. 1000–1500-szoros nagyításig; élő sejtek is vizsgálhatók.
- **Elektronmikroszkóp:** elektronsugárral, sokkal nagyobb felbontással – a sejtalkotók finomszerkezete is látható.

> Nagyítás = okulár (szemlencse) nagyítása × objektív (tárgylencse) nagyítása. Pl. 10× · 40× = 400×.`,
    terms: `sejt | Az élőlények alaki és működési egysége, a legkisebb önálló élő rendszer.
sejtelmélet | Minden élőlény sejtekből áll, a sejt az élet egysége, és sejt csak sejtből keletkezhet.
fénymikroszkóp | Látható fénnyel működő, legfeljebb kb. 1000–1500-szoros nagyítású mikroszkóp.
elektronmikroszkóp | Elektronsugárral működő, igen nagy felbontású mikroszkóp.
okulár | A mikroszkóp szemlencséje.
objektív | A mikroszkóp tárgylencséje, a vizsgált tárgyhoz közel.`,
    dates: `1665 | Robert Hooke elnevezi a sejtet
1838 | Schleiden: a növények sejtekből állnak
1839 | Schwann: az állatok is sejtekből állnak – a sejtelmélet
1855 | Virchow: „sejt csak sejtből keletkezhet”`,
    quiz: `Ki nevezte el a sejtet? | Robert Hooke | Theodor Schwann | Charles Darwin | Louis Pasteur
Mekkora a nagyítás, ha az okulár 10×, az objektív 40×? | 400× | 50× | 4000× | 30×
Ki figyelt meg elsőként baktériumokat? | Antoni van Leeuwenhoek | Robert Hooke | Gregor Mendel | Rudolf Virchow
Melyik tétel a sejtelmélet része? | Sejt csak sejtből keletkezhet | Minden élőlény egysejtű | A vírusok sejtek | A sejtek élettelen anyagból keletkeznek`,
    tf: `Az elektronmikroszkóp nagyobb felbontású, mint a fénymikroszkóp. | I
A sejtelméletet Schleiden és Schwann fogalmazta meg. | I
Hooke élő baktériumokat figyelt meg a parafában. | H | Elhalt parafasejtek falait látta.`
  },
  { t: 'Az élővilág rendszerezése', sub: 'Linné, faj, a nagy csoportok', ic: '🗂️',
    text: `A Földön sok millió faj él. Hogy eligazodjunk közöttük, **rendszerezzük** őket.

## Carl von Linné (1707–1778)
Svéd természettudós, a modern rendszertan megalapítója. Bevezette a **kettős nevezéktant**: minden faj tudományos neve két, latin (vagy latinosított) szóból áll – a **nemzetségnévből** és a **fajnévből** (pl. *Homo sapiens*, *Quercus robur* – kocsányos tölgy).

## A rendszertani kategóriák
**faj → nemzetség → család → rend → osztály → törzs → ország**
- A **faj** az alapegység: olyan egyedek csoportja, amelyek egymással **szaporodóképes utódokat** hozhatnak létre.

## Az élővilág nagy csoportjai
- **Prokarióták** (valódi sejtmag nélkül): **baktériumok** (és archeák).
- **Eukarióták** (valódi sejtmaggal):
  - **egysejtű eukarióták** (pl. papucsállatka, amőba, zöld szemesostoros);
  - **gombák** (sejtfaluk kitin, heterotrófok, spórával szaporodnak);
  - **növények** (sejtfal cellulóz, fotoszintézis);
  - **állatok** (nincs sejtfal, heterotrófok, többségük helyváltoztató mozgású).

> A **vírusok** nem sejtes szerveződésűek, ezért nem soroljuk őket az élőlények országaiba – csak élő sejtben tudnak szaporodni.`,
    terms: `rendszertan | Az élőlények csoportosításával, elnevezésével foglalkozó tudomány.
kettős nevezéktan | Linné rendszere: a faj neve a nemzetségnévből és a fajnévből áll.
faj | Egymással szaporodóképes utódokat létrehozó egyedek csoportja; a rendszertan alapegysége.
prokarióta | Valódi sejtmag nélküli sejt vagy élőlény (pl. baktérium).
eukarióta | Valódi, maghártyával határolt sejtmaggal rendelkező sejt vagy élőlény.
heterotróf | Kész szerves anyagokkal táplálkozó élőlény.
autotróf | Szervetlen anyagokból saját maga állítja elő szerves anyagait (pl. fotoszintézissel).
vírus | Nem sejtes szerveződésű, csak élő sejtben szaporodni képes részecske.`,
    dates: `1735 | Linné: __Systema Naturae__ – a rendszertan alapműve`,
    quiz: `Ki vezette be a kettős nevezéktant? | Carl von Linné | Charles Darwin | Gregor Mendel | Robert Hooke
Melyik a rendszertan alapegysége? | a faj | a nemzetség | az ország | a törzs
Mi jellemzi a gombák sejtfalát? | kitin építi fel | cellulóz építi fel | nincs sejtfaluk | fehérjéből áll
Miért nem sorolják a vírusokat az élőlények országaiba? | nem sejtes szerveződésűek | túl nagyok | csak vízben élnek | fotoszintetizálnak`,
    tf: `A baktériumok prokarióták. | I
Az állati sejteknek cellulóz sejtfaluk van. | H | Az állati sejteknek nincs sejtfaluk.
A Homo sapiens névben a „Homo” a nemzetségnév. | I`
  } ] },

{ id: 'sejt', lvl: 'A', ic: '🦠', t: 'A sejt', sub: 'Sejtalkotók, prokarióta és eukarióta sejt', c1: '#0b7285', c2: '#66d9e8',
  intro: 'A sejt egy apró gyár: minden alkotórészének megvan a maga feladata. Nézd meg a 🧪 Laborban a 3D sejtmodelleket is!',
  lessons: [
  { t: 'A sejt határa: a sejthártya', sub: 'Szerkezet és anyagszállítás', ic: '🫧',
    text: `Minden sejtet **sejthártya** (plazmamembrán) határol, amely elválasztja a sejt belsejét a környezettől, és szabályozza az anyagok ki- és beáramlását.

## Felépítése
A **folyékony mozaik modell** szerint a sejthártya **kettős foszfolipidrétegből** áll: a molekulák vízkedvelő (hidrofil) „feje” kifelé, víztaszító (hidrofób) „farka” befelé néz. Ebbe a rétegbe **fehérjék** ágyazódnak (csatornák, szállítók, receptorok), a külső felszínen pedig szénhidrátláncok is vannak.

## Anyagszállítás
- **Diffúzió:** az anyag a nagyobb koncentrációjú hely felől a kisebb felé áramlik, energiabefektetés nélkül (pl. O₂, CO₂).
- **Ozmózis:** a **víz** diffúziója egy **féligáteresztő hártyán** keresztül, a hígabb oldat felől a töményebb felé.
- **Könnyített diffúzió:** csatorna- vagy szállítófehérjék segítségével, de energia nélkül.
- **Aktív transzport:** a koncentrációkülönbséggel **szemben**, **energia (ATP)** felhasználásával (pl. nátrium-kálium pumpa).
- **Endocitózis / exocitózis:** nagyobb anyagok bekebelezése, illetve kiürítése hártyahólyagokkal.

> Próbáld ki az **Ozmózis-kísérletet** a 🧪 Laborban: mi történik a sejttel sós és desztillált vízben?`,
    terms: `sejthártya | A sejtet határoló, kettős foszfolipidrétegből és fehérjékből álló hártya.
folyékony mozaik modell | A sejthártya szerkezeti modellje: fehérjék a folyékony kettős lipidrétegben.
diffúzió | Anyagok áramlása a nagyobb koncentráció felől a kisebb felé, energia nélkül.
ozmózis | A víz diffúziója féligáteresztő hártyán át a hígabb oldat felől a töményebb felé.
aktív transzport | Anyagszállítás a koncentrációkülönbséggel szemben, energia felhasználásával.
féligáteresztő hártya | Olyan hártya, amelyen a víz átjut, de bizonyos oldott anyagok nem.
endocitózis | Anyagok felvétele a sejthártya betüremkedésével, hólyagokba zárva.
exocitózis | Anyagok kiürítése a sejtből hártyahólyagok segítségével.`,
    quiz: `Mi az ozmózis? | a víz diffúziója féligáteresztő hártyán át | az anyagok aktív szállítása | a sejtosztódás | a fehérjék lebontása
Melyik folyamat igényel ATP-t? | aktív transzport | diffúzió | ozmózis | könnyített diffúzió
Milyen irányba áramlik a víz ozmózissal? | a hígabb oldat felől a töményebb felé | a töményebb felől a hígabb felé | mindig kifelé | mindig befelé
Miből áll a sejthártya alapja? | kettős foszfolipidrétegből | cellulózból | kitinből | DNS-ből`,
    tf: `A diffúzióhoz energiára (ATP-re) van szükség. | H | A diffúzió passzív folyamat.
A sejthártyába fehérjék ágyazódnak. | I
Az exocitózis anyagok kiürítése hártyahólyagokkal. | I`
  },
  { t: 'Sejtalkotók', sub: 'Sejtmag, mitokondrium, színtest, ER, Golgi…', ic: '🏭',
    text: `Az eukarióta sejt belsejét **sejtplazma (citoplazma)** tölti ki, benne hártyával határolt **sejtalkotók (organellumok)** működnek.

## A fontosabb sejtalkotók
- **Sejtmag:** kettős maghártya határolja (rajta pórusok); benne a **DNS**, a genetikai információ. A **sejtmagvacskában** riboszóma-alegységek készülnek. A sejt működésének irányítója.
- **Mitokondrium:** kettős hártyás, a belső hártya betüremkedéseket (krisztákat) alkot. A **sejtlégzés** helye: itt termelődik az **ATP** nagy része – a sejt „erőműve”. Saját DNS-e van.
- **Zöld színtest (kloroplasztisz):** csak növényi (és egyes egysejtű) sejtekben; kettős hártyás; a **fotoszintézis** helye, zöld színét a **klorofill** adja. Saját DNS-e van.
- **Riboszóma:** hártya nélküli; a **fehérjeszintézis** helye.
- **Durva felszínű endoplazmatikus retikulum (DER):** riboszómák borítják; fehérjék szintézise és szállítása.
- **Sima felszínű ER:** lipidek (pl. hormonok) szintézise, méregtelenítés.
- **Golgi-készülék:** a fehérjék „csomagolása”, módosítása és kiválasztása (szekréció).
- **Lizoszóma:** emésztőenzimeket tartalmaz; lebontja a felvett anyagokat és az elöregedett sejtalkotókat.
- **Sejtváz:** fehérjeszálak hálózata, alakot ad, mozgásban vesz részt.
- **Sejtüreg (vakuólum):** növényekben nagy, központi; víz, ásványi anyagok, festékanyagok tárolása, a sejt feszességének (turgor) fenntartása.`,
    terms: `sejtmag | A sejt irányító központja, a DNS-t tartalmazó, kettős maghártyával határolt sejtalkotó.
mitokondrium | A sejtlégzés helye, ATP-termelő kettős hártyás sejtalkotó.
zöld színtest | Kloroplasztisz: a fotoszintézis helye, klorofillt tartalmaz.
riboszóma | A fehérjeszintézis helye, hártya nélküli sejtalkotó.
endoplazmatikus retikulum | A sejtplazmát behálózó hártyarendszer; anyagszintézis és -szállítás.
Golgi-készülék | A fehérjék módosítását, csomagolását és kiválasztását végző sejtalkotó.
lizoszóma | Emésztőenzimeket tartalmazó, hártyával határolt hólyag.
sejtüreg | Vakuólum: növényekben nagy, központi, folyadékkal telt tér.
klorofill | A zöld színtest fényelnyelő, zöld festékanyaga.`,
    quiz: `Hol zajlik a sejtlégzés nagy része? | a mitokondriumban | a riboszómán | a Golgi-készülékben | a sejtmagvacskában
Melyik sejtalkotónak nincs hártyája? | riboszóma | mitokondrium | lizoszóma | sejtmag
Mi a Golgi-készülék feladata? | a fehérjék módosítása, csomagolása, kiválasztása | a fotoszintézis | a DNS tárolása | az ATP termelése
Melyik sejtalkotónak van saját DNS-e? | mitokondrium | lizoszóma | Golgi-készülék | riboszóma`,
    tf: `A zöld színtest csak növényi (és egyes egysejtű) sejtekben fordul elő. | I
A lizoszóma emésztőenzimeket tartalmaz. | I
A sima felszínű ER-t riboszómák borítják. | H | A durva felszínű ER-t borítják riboszómák.`
  },
  { t: 'Prokarióta és eukarióta, növényi és állati sejt', sub: 'Összehasonlítás', ic: '⚖️',
    text: `## Prokarióta sejt (baktérium)
- **Nincs valódi sejtmag**: a gyűrű alakú DNS a sejtplazmában, a **sejtmagrégióban** (nukleoid) található.
- Nincsenek hártyás sejtalkotók (nincs mitokondrium, ER, Golgi).
- Van **sejtfal** (mureinből), sejthártya, **riboszóma** (kisebb, mint az eukariótáké), sokszor **plazmid** (kis gyűrű DNS), ostor.
- Mérete jellemzően 1–10 mikrométer.

## Eukarióta sejt
- **Valódi sejtmag** és hártyás sejtalkotók; többnyire 10–100 mikrométer.

## Növényi és állati sejt
- **Sejtfal:** a növényi sejtben van (**cellulóz**), az állatiban nincs.
- **Zöld színtest:** a növényi sejtben van, az állatiban nincs.
- **Sejtüreg:** a növényiben nagy, központi; az állatiban kicsi vagy nincs.
- **Sejtközpont (centriólum):** az állati sejtben jellemző.
- **Tartalék tápanyag:** növényben **keményítő**, állatban **glikogén**.

> Közös bennük: sejthártya, sejtmag, sejtplazma, mitokondrium, riboszóma, ER, Golgi-készülék.`,
    terms: `nukleoid | A prokarióta sejt DNS-ét tartalmazó, hártyával nem határolt sejtmagrégió.
plazmid | Kis, gyűrű alakú, a fő kromoszómán kívüli DNS-molekula a baktériumokban.
sejtfal | A sejthártyán kívüli, merev, védő és alakot adó réteg (növényekben cellulóz).
cellulóz | A növényi sejtfal fő anyaga, glükózegységekből álló poliszacharid.
keményítő | A növények tartalék tápanyaga, glükózból felépülő poliszacharid.
glikogén | Az állatok (és gombák) tartalék tápanyaga, glükózból felépülő poliszacharid.
centriólum | Sejtközpont: az állati sejt osztódásában szerepet játszó sejtalkotó.`,
    quiz: `Mi NINCS a prokarióta sejtben? | valódi sejtmag | riboszóma | sejthártya | DNS
Mi a növények tartalék tápanyaga? | keményítő | glikogén | kitin | cellulóz
Melyik sejtalkotó jellemző az állati sejtre, de a növényi sejtben nem? | centriólum | sejtfal | zöld színtest | nagy központi sejtüreg
Mi a plazmid? | kis, gyűrű alakú DNS a baktériumban | a növényi sejtfal anyaga | egy sejtalkotó a mitokondriumban | a sejthártya fehérjéje`,
    tf: `A baktériumoknak is van riboszómájuk. | I
Az állati sejt tartalék tápanyaga a keményítő. | H | A glikogén.
A mitokondrium a növényi és az állati sejtben is megtalálható. | I`
  } ] },

{ id: 'molekulak', lvl: 'A', ic: '⚗️', t: 'Az élet molekulái', sub: 'Víz, szénhidrátok, lipidek, fehérjék, nukleinsavak', c1: '#e67700', c2: '#ffc078',
  intro: 'Az élőlények ugyanazokból az atomokból állnak, mint az élettelen világ – csak különleges molekulákba rendeződve.',
  lessons: [
  { t: 'A víz és a szervetlen anyagok', sub: 'Biogén elemek, a víz tulajdonságai', ic: '💧',
    text: `## Biogén elemek
Az élőlényeket felépítő elemek: a legnagyobb mennyiségben **C, H, O, N** (ezek adják a tömeg kb. 96%-át), továbbá **P, S, Ca, K, Na, Cl, Mg, Fe** stb. A **nyomelemek** (pl. jód, fluor, cink) kis mennyiségben is nélkülözhetetlenek.

## A víz
Az élő szervezetek 60–90%-a **víz**. A vízmolekula (H₂O) **poláris**: az oxigén részlegesen negatív, a hidrogének részlegesen pozitív töltésűek. A molekulák között **hidrogénkötések** alakulnak ki. Ebből adódnak különleges tulajdonságai:
- **jó oldószer** a poláris és ionos anyagok számára – a biokémiai reakciók közege;
- **nagy fajhő**: lassan melegszik és hűl – kiegyenlíti a hőingadozást;
- **nagy párolgáshő**: a párolgás (izzadás, párologtatás) hűt;
- a **jég sűrűsége kisebb**, mint a vízé – a jég úszik, a tavak nem fagynak fenékig;
- **kohézió és adhézió**: a vízoszlop a növényi edénynyalábokban felfelé is szállítható.

## Ásványi sók
Ionok formájában vannak jelen: pl. **Ca²⁺** (csontok, véralvadás, izomműködés), **Na⁺ és K⁺** (idegműködés), **Fe²⁺** (hemoglobin), **Mg²⁺** (klorofill).`,
    terms: `biogén elem | Az élőlényeket felépítő kémiai elem (pl. C, H, O, N, P, S).
nyomelem | Kis mennyiségben is nélkülözhetetlen biogén elem (pl. jód, cink).
poláris molekula | Részleges pozitív és negatív töltéseket tartalmazó molekula (pl. a víz).
hidrogénkötés | Gyenge másodrendű kötés a poláris molekulák között (pl. vízmolekulák között).
fajhő | Az az energia, amely egységnyi tömegű anyag hőmérsékletét 1 fokkal emeli.
kohézió | Az azonos molekulák közötti összetartó erő.`,
    quiz: `Melyik négy elem adja az élőlények tömegének túlnyomó részét? | C, H, O, N | Ca, Fe, K, Na | C, Fe, Mg, P | H, He, Li, Be
Miért úszik a jég a vízen? | sűrűsége kisebb, mint a vízé | nehezebb a víznél | a jégben nincsenek hidrogénkötések | mert sós
Melyik ion szükséges a hemoglobin felépítéséhez? | vas | kalcium | nátrium | jód
Mi következik a víz nagy fajhőjéből? | kiegyenlíti a hőmérséklet-ingadozást | gyorsan felforr | rossz oldószer | nem párolog`,
    tf: `A vízmolekula poláris. | I
A klorofill központi atomja a vas. | H | A magnézium.
A víz a biokémiai reakciók közege. | I`
  },
  { t: 'Szénhidrátok és lipidek', sub: 'Energiaforrások és építőanyagok', ic: '🍞',
    text: `## Szénhidrátok
Szénből, hidrogénből és oxigénből állnak.
- **Egyszerű cukrok (monoszacharidok):** pl. **glükóz** (szőlőcukor, C₆H₁₂O₆) – a sejtek fő energiaforrása; **fruktóz** (gyümölcscukor); **ribóz** és **dezoxiribóz** (a nukleinsavak alkotói).
- **Kettős cukrok (diszacharidok):** pl. **szacharóz** (répacukor = glükóz + fruktóz), **laktóz** (tejcukor).
- **Összetett szénhidrátok (poliszacharidok):** sok glükózegységből: **keményítő** (növényi tartalék), **glikogén** (állati tartalék, máj és izom), **cellulóz** (növényi sejtfal), **kitin** (gombák sejtfala, ízeltlábúak váza – nitrogént is tartalmaz).
Kimutatás: keményítő + **jód (Lugol-oldat)** → **kék** szín.

## Lipidek
Vízben nem, de apoláris oldószerben oldódnak.
- **Zsírok és olajok (trigliceridek):** glicerin + 3 zsírsav; **energiatárolás** (1 g zsír kb. kétszer annyi energiát ad, mint 1 g szénhidrát), hőszigetelés, védelem.
- **Foszfolipidek:** a **sejthártya** alapanyagai.
- **Szteroidok:** pl. **koleszterin**, nemi hormonok, D-vitamin.
- **Viaszok:** védőréteg (pl. levelek felszínén).`,
    terms: `monoszacharid | Egyszerű cukor, pl. glükóz, fruktóz, ribóz.
glükóz | Szőlőcukor (C₆H₁₂O₆), a sejtek legfőbb energiaforrása.
diszacharid | Két monoszacharidból álló kettős cukor (pl. szacharóz, laktóz).
poliszacharid | Sok monoszacharidból felépülő összetett szénhidrát (pl. keményítő, cellulóz).
triglicerid | Zsír vagy olaj: glicerin és három zsírsav észtere.
foszfolipid | Foszfátcsoportot tartalmazó lipid, a sejthártya alapanyaga.
szteroid | Gyűrűs szerkezetű lipid (pl. koleszterin, nemi hormonok).
Lugol-oldat | Jódos oldat, amely a keményítőt kékre festi.`,
    quiz: `Melyik poliszacharid az állatok tartalék tápanyaga? | glikogén | keményítő | cellulóz | szacharóz
Milyen színű lesz a keményítő Lugol-oldattal? | kék | piros | sárga | zöld
Melyik szénhidrát épít fel a nukleinsavakat? | dezoxiribóz és ribóz | glükóz és fruktóz | keményítő | laktóz
Melyik lipid a sejthártya alapanyaga? | foszfolipid | triglicerid | viasz | koleszterin egyedül`,
    tf: `A szacharóz glükózból és fruktózból áll. | I
1 g zsír kevesebb energiát ad, mint 1 g szénhidrát. | H | Kb. kétszer annyit ad.
A kitin a gombák sejtfalának anyaga. | I`
  },
  { t: 'Fehérjék és nukleinsavak', sub: 'Aminosavak, enzimek, DNS, RNS', ic: '🧬',
    text: `## Fehérjék
**Aminosavakból** felépülő makromolekulák; az élőlényekben **20-féle** aminosav fordul elő. Az aminosavakat **peptidkötés** kapcsolja össze.
- **Szerkezeti szintek:** elsődleges (aminosav-sorrend), másodlagos (α-hélix, β-redő), harmadlagos (térszerkezet), negyedleges (több lánc).
- **Funkciók:** **enzimek** (biokatalizátorok), szerkezeti fehérjék (kollagén, keratin), szállítás (hemoglobin), mozgás (aktin, miozin), védekezés (**ellenanyagok**), hormonok (inzulin).
- Hő, erős sav, lúg, nehézfémsók hatására térszerkezetük felbomlik – ez a **denaturáció** (pl. a tojásfehérje megfő).

## Nukleinsavak
**Nukleotidokból** épülnek fel: egy nukleotid = **cukor** (dezoxiribóz vagy ribóz) + **foszfát** + **nitrogéntartalmú bázis**.
- **DNS (dezoxiribonukleinsav):** **kettős spirál** (Watson és Crick, 1953); bázisai: **A, T, G, C**; a bázispárok: **A–T** és **G–C** (**komplementer** bázispárosodás). A genetikai információ hordozója.
- **RNS (ribonukleinsav):** többnyire egyszálú; bázisai: **A, U, G, C** (timin helyett **uracil**). Fajtái: mRNS, tRNS, rRNS – a fehérjeszintézisben vesznek részt.

> Forgasd meg a **DNS 3D modelljét** a 🧪 Laborban!`,
    terms: `aminosav | A fehérjék építőegysége; az élőlényekben 20-féle fordul elő.
peptidkötés | Az aminosavakat összekapcsoló kötés.
enzim | Biokatalizátor: a biokémiai reakciókat gyorsító (többnyire fehérje) molekula.
denaturáció | A fehérje térszerkezetének felbomlása (hő, sav, lúg hatására).
nukleotid | A nukleinsavak építőegysége: cukor + foszfát + nitrogéntartalmú bázis.
DNS | Dezoxiribonukleinsav: kettős spirál szerkezetű, a genetikai információt hordozó molekula.
RNS | Ribonukleinsav: többnyire egyszálú nukleinsav, bázisai A, U, G, C.
komplementer bázispár | Egymáshoz illő bázisok: A–T (RNS-ben A–U) és G–C.`,
    dates: `1869 | Friedrich Miescher felfedezi a nukleinsavat
1953 | Watson és Crick leírja a DNS kettős spirál szerkezetét`,
    quiz: `Melyik bázis NEM fordul elő a DNS-ben? | uracil | adenin | guanin | citozin
Melyik bázispár helyes a DNS-ben? | A–T | A–G | C–T | G–U
Mi a denaturáció? | a fehérje térszerkezetének felbomlása | a DNS megkettőződése | a cukrok lebontása | az enzim működése
Hányféle aminosav épít fel az élőlények fehérjéit? | 20 | 4 | 64 | 100`,
    tf: `A DNS kettős spirál szerkezetét Watson és Crick írta le 1953-ban. | I
Az RNS-ben timin helyett uracil van. | I
Az enzimek lassítják a biokémiai reakciókat. | H | Gyorsítják (katalizálják).`
  } ] },

{ id: 'okologia-alap', lvl: 'A', ic: '🌳', t: 'Ökológia alapjai', sub: 'Környezet, tápláléklánc, kapcsolatok', c1: '#5c940d', c2: '#a9e34b',
  intro: 'Egyetlen élőlény sem él egyedül: mindegyik a környezetével és más élőlényekkel kapcsolatban áll.',
  lessons: [
  { t: 'Környezeti tényezők és tűrőképesség', sub: 'Élő és élettelen tényezők', ic: '🌡️',
    text: `Az **ökológia** az élőlények és környezetük kapcsolatait vizsgáló tudomány (a szót **Ernst Haeckel** alkotta, 1866).

## Környezeti tényezők
- **Élettelen (abiotikus):** fény, hőmérséklet, víz, levegő, talaj, éghajlat.
- **Élő (biotikus):** más élőlények – táplálék, versenytársak, ragadozók, élősködők.

## Tűrőképesség
Minden élőlény egy-egy környezeti tényezőnek csak bizonyos tartományát viseli el – ez a **tűrőképessége**. A tartományon belül van az **optimum** (a legkedvezőbb érték), a határain a **minimum** és **maximum**.
- **Tág tűrésű** élőlény: nagy ingadozást elvisel (pl. a házi veréb).
- **Szűk tűrésű** élőlény: csak kis tartományban él – ezért **jelzőszervezet** (bioindikátor) lehet: pl. a **zuzmók** a levegő tisztaságát jelzik, mert a szennyezett levegőt nem tűrik.

## A minimum törvénye
Az élőlény fejlődését mindig az a tényező korlátozza, amelyik a legkevésbé áll rendelkezésre (**limitáló tényező**) – hiába van a többiből bőven (Liebig).`,
    terms: `ökológia | Az élőlények és környezetük kölcsönhatásait vizsgáló tudomány.
abiotikus tényező | Élettelen környezeti tényező (fény, hő, víz, talaj).
biotikus tényező | Élő környezeti tényező (más élőlények hatása).
tűrőképesség | Egy környezeti tényező azon tartománya, amelyet az élőlény elvisel.
optimum | A környezeti tényező élőlény számára legkedvezőbb értéke.
jelzőszervezet | Szűk tűrésű élőlény, amelynek jelenléte vagy hiánya a környezet állapotát jelzi.
limitáló tényező | A legkevésbé rendelkezésre álló, a fejlődést korlátozó tényező.`,
    dates: `1866 | Ernst Haeckel megalkotja az „ökológia” szót`,
    quiz: `Melyik abiotikus tényező? | hőmérséklet | ragadozó | élősködő | versenytárs
Miért jó jelzőszervezet a zuzmó? | szűk tűrésű, a szennyezett levegőt nem viseli el | mindenhol megél | gyorsan nő | ehető
Mi a limitáló tényező? | a legkevésbé rendelkezésre álló, fejlődést korlátozó tényező | a legkedvezőbb érték | a ragadozók száma | a fény mindig
Ki alkotta az „ökológia” szót? | Ernst Haeckel | Charles Darwin | Carl von Linné | Gregor Mendel`,
    tf: `A tág tűrésű élőlények nagy környezeti ingadozást is elviselnek. | I
A ragadozó abiotikus környezeti tényező. | H | Biotikus (élő) tényező.
Az optimum a tényező legkedvezőbb értéke. | I`
  },
  { t: 'Táplálékláncok és anyagkörforgás', sub: 'Termelők, fogyasztók, lebontók', ic: '🔁',
    text: `## A szervezetek szerepe az életközösségben
- **Termelők:** **fotoszintézissel** szervetlen anyagokból szerves anyagot állítanak elő (zöld növények, algák, cianobaktériumok).
- **Fogyasztók:** kész szerves anyagokkal táplálkoznak: **elsődleges** (növényevők), **másodlagos** és **harmadlagos** (ragadozók) fogyasztók.
- **Lebontók:** az elhalt szervezeteket szervetlen anyagokká bontják (**baktériumok, gombák**) – visszajuttatják az anyagot a körforgásba.

## Tápláléklánc és táplálékhálózat
Például: **fű → sáska → béka → gólya**. Mivel a fajok többféle táplálékot fogyasztanak, a láncok összefonódnak – **táplálékhálózat** alakul ki.

## Energia és anyag
- Az **anyag körforog** (pl. szén, nitrogén, víz körforgása).
- Az **energia áramlik**: a Napból érkezik, és minden szinten nagy része hő formájában elvész – a következő szintre csak kb. **10%** jut tovább. Ezért ritkán van ötnél több szint, és ezt mutatja a **produkciós piramis**.

## A szén körforgása
Fotoszintézis: CO₂ megkötése → szerves anyag → légzés és lebontás: CO₂ vissza a légkörbe. A fosszilis tüzelőanyagok égetése többlet CO₂-t juttat a légkörbe.`,
    terms: `termelő | Fotoszintézissel szerves anyagot előállító élőlény (pl. zöld növény).
fogyasztó | Kész szerves anyaggal táplálkozó élőlény (növényevő vagy ragadozó).
lebontó | Az elhalt szerves anyagot szervetlenné bontó élőlény (baktérium, gomba).
tápláléklánc | Az élőlények táplálkozási kapcsolatainak egyirányú sora.
táplálékhálózat | Az életközösség összefonódó táplálékláncainak rendszere.
anyagkörforgás | Az anyagok ismétlődő útja az élő és élettelen környezet között.
energiaáramlás | Az energia egyirányú útja az életközösségen át, szintenként veszteséggel.`,
    quiz: `Melyik élőlény termelő? | zöld növény | gomba | béka | sas
Kb. mennyi energia jut tovább a következő táplálkozási szintre? | 10% | 90% | 50% | 100%
Mi a lebontók szerepe? | az elhalt anyagok szervetlenné bontása | a fotoszintézis | a ragadozás | a beporzás
„fű → sáska → béka → gólya” – milyen fogyasztó a béka? | másodlagos | elsődleges | harmadlagos | termelő`,
    tf: `Az anyag körforog, az energia áramlik az életközösségben. | I
A gombák termelők. | H | A gombák lebontók (vagy élősködők, szimbionták).
A táplálékláncok összefonódva táplálékhálózatot alkotnak. | I`
  },
  { t: 'Kapcsolatok az élőlények között', sub: 'Versengés, ragadozás, élősködés, szimbiózis', ic: '🤝',
    text: `Az élőlények közötti kapcsolatokat aszerint osztályozzuk, hogy kinek előnyös (+), kinek hátrányos (−), illetve kire nincs hatással (0).

- **Versengés (kompetíció) (−/−):** azonos, korlátozott forrásért (táplálék, fény, terület) folyik. Fajon belül is és fajok között is.
- **Ragadozás (+/−):** a ragadozó elejti és elfogyasztja a zsákmányt (pl. róka – nyúl). A ragadozó- és zsákmánypopulációk egyedszáma egymást követve ingadozik.
- **Élősködés (parazitizmus) (+/−):** az élősködő a gazdán vagy a gazdában él, attól táplálkozik, de általában nem öli meg azonnal (pl. kullancs, galandféreg, fagyöngy).
- **Kölcsönös előnyös kapcsolat (mutualizmus, szimbiózis) (+/+):** pl. **zuzmó** (gomba + alga), a **pillangós virágú növények gyökérgümőiben** élő nitrogénkötő baktériumok, a beporzó rovarok és a virágok, a **mikorrhiza** (gomba + fa gyökere).
- **Kommenzalizmus (+/0):** az egyiknek előnyös, a másikra közömbös (pl. a fák törzsén élő mohák).

## Populációk
A **populáció** jellemzői: egyedszám, egyedsűrűség, korösszetétel, ivararány, születési és halálozási arány. Korlátlan körülmények között a populáció **exponenciálisan** nőne, a valóságban a környezet **eltartóképessége** korlátozza.

> Próbáld ki a **Ragadozó–zsákmány szimulációt** a 🧪 Laborban!`,
    terms: `versengés | Kompetíció: korlátozott forrásért folyó kapcsolat, mindkét félnek hátrányos.
ragadozás | Kapcsolat, amelyben a ragadozó elejti és elfogyasztja a zsákmányt.
élősködés | Parazitizmus: az élősködő a gazdából táplálkozik, annak kárára.
mutualizmus | Kölcsönösen előnyös kapcsolat két faj között.
zuzmó | Gomba és alga (vagy cianobaktérium) kölcsönös előnyös együttélése.
mikorrhiza | Gombafonalak és növényi gyökerek kölcsönösen előnyös kapcsolata.
eltartóképesség | Az a legnagyobb egyedszám, amelyet a környezet tartósan eltarthat.
kommenzalizmus | Az egyik félnek előnyös, a másikra közömbös kapcsolat.`,
    quiz: `Milyen kapcsolat van a zuzmót alkotó gomba és alga között? | mutualizmus | élősködés | versengés | ragadozás
Melyik élősködő? | kullancs | méh | nitrogénkötő baktérium | zuzmó
Mit jelöl a (+/−) kapcsolat? | az egyiknek előnyös, a másiknak hátrányos | mindkettőnek előnyös | mindkettőnek hátrányos | egyikre sincs hatással
Mi korlátozza a populációk növekedését a valóságban? | a környezet eltartóképessége | semmi | csak a ragadozók | csak az időjárás`,
    tf: `A versengés mindkét félnek hátrányos. | I
A pillangós virágú növények gyökérgümőiben nitrogénkötő baktériumok élnek. | I
A ragadozó és zsákmány populációinak egyedszáma soha nem változik. | H | Egymást követve ingadoznak.`
  } ] }
);
