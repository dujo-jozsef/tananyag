/* Bio-Pálya – BŐVÍTÉS: az érettségi témakörök közül eddig hiányzó részek.
   Vírusok, baktériumok, egysejtűek, gombák · Szövettan · Bőr és mozgás · Növénytan · Idegélettan
   A pályák a megfelelő helyre kerülnek a szinten belül (a haladás azonosítói nem változnak). */
(function () {
  function insertAfter(afterId, track) {
    var T = COURSE.tracks, i = T.findIndex(function (t) { return t.id === afterId; });
    if (i < 0) T.push(track); else T.splice(i + 1, 0, track);
  }

/* ───────────── ALAP: mikrobák és gombák ───────────── */
insertAfter('sejt',
{ id: 'mikrobak', lvl: 'A', ic: '🧫', t: 'Vírusok, baktériumok, gombák', sub: 'Mikrobák, egysejtűek és gombák', c1: '#5c940d', c2: '#c0eb75',
  intro: 'A szabad szemmel láthatatlan élővilág: a vírusok a határon állnak, a baktériumok és az egysejtűek viszont mindenhol ott vannak – a bélrendszerünktől a tavakig. A gombák külön országot alkotnak.',
  lessons: [
  { t: 'A vírusok', sub: 'Élő vagy élettelen?', ic: '🦠',
    text: `A vírusok **nem sejtes** szerveződésűek, ezért önállóan nem élnek: csak egy **gazdasejtben** tudnak szaporodni.

## Felépítésük
- **Örökítőanyag:** vagy DNS, vagy RNS – sosem mindkettő.
- **Fehérjeburok (kapszid):** védi az örökítőanyagot.
- Egyes vírusoknak (pl. influenza, HIV) ezen kívül **lipidburka** is van, amelyet a gazdasejt hártyájából „visznek magukkal”.
- Nincs saját anyagcseréjük, riboszómájuk – a gazdasejt „gyárát” használják.

## A szaporodás lépései
- 1. **Kötődés** a gazdasejt felszínén lévő receptorhoz (ezért fertőz egy vírus csak bizonyos sejteket).
- 2. **Bejutás** – az örökítőanyag a sejtbe kerül.
- 3. **Másolás** – a gazdasejt elkészíti a vírus nukleinsavát és fehérjéit.
- 4. **Összeszerelődés** – új vírusrészecskék állnak össze.
- 5. **Kiszabadulás** – gyakran a gazdasejt pusztulásával.

A baktériumokat fertőző vírusok a **bakteriofágok**. A **retrovírusok** (pl. HIV) RNS-ükről a **reverz transzkriptáz** enzimmel DNS-t írnak át, és ezt beépítik a gazdasejt DNS-ébe.

## Vírusok és az ember
- Vírusos betegségek: influenza, nátha, kanyaró, bárányhimlő, COVID-19, AIDS.
- Az **antibiotikumok a vírusokra nem hatnak** (ezek a baktériumok anyagcseréjét támadják).
- A védekezés legjobb módja a **védőoltás**: a szervezet előre megtanulja felismerni a kórokozót.

> Miért nem tekintjük élőlénynek? Mert hiányzik a sejtes szerveződés és az önálló anyagcsere – az életjelenségek közül csak a szaporodás (és az öröklődés) jellemző rájuk, az is csak gazdasejtben.`,
    terms: `vírus | Nem sejtes kórokozó: nukleinsavból és fehérjeburokból áll, csak gazdasejtben szaporodik.
kapszid | A vírus fehérjeburka, amely az örökítőanyagát védi.
bakteriofág | Baktériumokat fertőző vírus.
retrovírus | RNS-vírus, amely örökítőanyagáról DNS-t ír át és beépíti a gazdasejt DNS-ébe (pl. HIV).
reverz transzkriptáz | Enzim, amely RNS-ről DNS-t készít.
gazdasejt | Az a sejt, amelyben a vírus szaporodik.`,
    dates: `1892 | Ivanovszkij: a dohánymozaik-betegség kórokozója átjut a baktériumszűrőn
1898 | Beijerinck „vírusnak” nevezi a szűrhető kórokozót`,
    quiz: `Mi NINCS egy vírusban? | riboszóma | nukleinsav | fehérjeburok | ? A vírusoknak nincs saját fehérjeszintetizáló gépezetük.
Mit fertőz a bakteriofág? | baktériumokat | növényeket | gombákat | emberi vörösvérsejteket
Melyik betegséget okozza vírus? | influenza | tuberkulózis | tetanusz | szalmonellózis
Miért nem segít az antibiotikum náthára? | mert vírus okozza | mert túl gyenge | mert a nátha gomba okozta | mert a nátha nem fertőző
Melyik enzim jellemző a retrovírusokra? | reverz transzkriptáz | amiláz | pepszin | DNS-ligáz`,
    tf: `A vírusoknak van saját anyagcseréjük. | H | A gazdasejt anyagcseréjét használják.
Egy vírus örökítőanyaga lehet RNS is. | I
A HIV retrovírus. | I`
  },
  { t: 'Baktériumok és egysejtűek', sub: 'Prokarióták és egysejtű eukarióták', ic: '🔬',
    text: `## Baktériumok
A baktériumok **prokarióták**: nincs valódi sejtmagjuk, DNS-ük a sejtplazmában (nukleoid) és kis gyűrűkben (**plazmidok**) található.

- **Alakjuk:** gömb (coccus), pálcika (bacillus), csavart (spirillum).
- **Szaporodás:** egyszerű **kettéosztódással**, kedvező körülmények közt akár 20 percenként.
- Kedvezőtlen időben egyes fajok ellenálló **spórát** képeznek.

## Életmódjuk
- **Autotrófok:** a cianobaktériumok fotoszintetizálnak; a kemoszintetizálók szervetlen anyagok oxidációjából nyernek energiát.
- **Heterotrófok:** lebontók (korhadéklakók), élősködők (kórokozók), szimbionták (pl. bélbaktériumok, nitrogénkötők).

## Hasznos és káros baktériumok
- Hasznosak: tejsavas erjesztés (joghurt, kefir, savanyú káposzta), nitrogénkötés, a bélflóra (K-vitamin-termelés), szennyvíztisztítás, géntechnológia.
- Kórokozók: tuberkulózis (TBC), tetanusz, szalmonellózis, torokgyulladás egy része.
- Ellenük **antibiotikumok** hatnak – de a felesleges használat **rezisztens** törzseket szelektál.

## Egysejtű eukarióták
Valódi sejtmagjuk és sejtalkotóik vannak, egyetlen sejtjük végzi az összes életműködést.
- **Papucsállatka:** csillókkal úszik, sejtszájon át táplálkozik, **lüktető üregecskéje** kiszivattyúzza a sejtbe ozmózissal beáramló felesleges vizet.
- **Amőba:** **állábakkal** mozog, a táplálékot bekebelezi (fagocitózis), emésztő üregecskében bontja le.
- **Zöld szemesostoros:** ostorral úszik, **színteste** van – fényen fotoszintetizál, sötétben heterotróf módon táplálkozik.
- Kórokozó egysejtűek: a **malária** kórokozója (az Anopheles szúnyog terjeszti), az álomkór ostorosa (a cecelégy terjeszti).

> A lüktető üregecske főleg **édesvízi** egysejtűekre jellemző: a környezetükhöz képest töményebb sejtjükbe folyamatosan áramlik be a víz.`,
    terms: `plazmid | A baktériumok kis, gyűrű alakú DNS-molekulája a fő DNS-en kívül.
kettéosztódás | A baktériumok ivartalan szaporodása: a sejt két egyforma utódsejtre válik.
antibiotikum | Baktériumok szaporodását gátló vagy azokat elpusztító anyag.
rezisztencia | Ellenálló képesség – pl. a baktérium nem pusztul el az antibiotikumtól.
lüktető üregecske | Az édesvízi egysejtűek sejtalkotója, amely a felesleges vizet kipumpálja.
álláb | Az amőba sejtplazmájának kitüremkedése, mozgásra és táplálékfelvételre szolgál.
fagocitózis | Szilárd részecskék bekebelezése a sejthártya betüremkedésével.`,
    dates: `1928 | Fleming felfedezi a penicillint`,
    quiz: `Hogyan szaporodnak a baktériumok? | kettéosztódással | sarjadzással | meiózissal | spórás nemzedékváltakozással
Mi a lüktető üregecske feladata? | a felesleges víz eltávolítása | a fotoszintézis | a mozgás | a DNS tárolása
Melyik egysejtű mozog állábakkal? | amőba | papucsállatka | zöld szemesostoros | élesztő
Melyik élelmiszer készül tejsavbaktériumokkal? | joghurt | kenyér | sör | méz
Mi terjeszti a maláriát? | az Anopheles szúnyog | a kullancs | a cecelégy | a patkánybolha`,
    tf: `A baktériumoknak valódi sejtmagjuk van. | H | Prokarióták, DNS-ük a nukleoidban van.
A zöld szemesostoros fényen fotoszintetizál. | I
Az antibiotikumok felesleges használata rezisztens baktériumtörzsek kialakulásához vezethet. | I`
  },
  { t: 'A gombák', sub: 'Se nem növény, se nem állat', ic: '🍄',
    text: `A gombák önálló **országot** alkotnak. Rokonságban közelebb állnak az állatokhoz, mint a növényekhez.

## Jellemzőik
- **Eukarióták**, **heterotrófok** – nincs színtestük, nem fotoszintetizálnak.
- **Sejtfaluk kitinből** áll (mint az ízeltlábúak váza), tartalék tápanyaguk a **glikogén**.
- Testük **gombafonalakból** (hifákból) épül fel; a fonalak szövedéke a **micélium** (telep), ez a talajban vagy a táplálékban rejtőzik.
- Amit „gombának” szedünk az erdőben, az csak a **termőtest**: ebben képződnek a szaporító **spórák**.

## Csoportjaik példákkal
- **Élesztőgomba:** egysejtű, **sarjadzással** szaporodik. Oxigén hiányában **alkoholos erjedést** végez: kenyér, sör, bor készítése.
- **Penészgombák:** pl. a fejespenész a kenyéren, a *Penicillium* egyes fajai (penicillin, nemespenészes sajtok). A penészgombák egy része mérgező anyagokat (mikotoxinokat) termel – a penészes ételt ki kell dobni.
- **Kalapos gombák:** lemezes (pl. csiperke, **gyilkos galóca**) és csöves (pl. vargánya) termőtestűek.

## Életmódjuk
- **Lebontók (korhadéklakók):** az elhalt szerves anyagot bontják – nélkülük nem záródna az anyagkörforgás.
- **Élősködők:** pl. lisztharmat, a láb- és körömgomba.
- **Szimbionták:** **mikorrhiza** (gombafonalak + fák gyökere), **zuzmó** (gomba + alga vagy cianobaktérium).

> Gombát csak az gyűjtsön, aki biztosan felismeri – ha bizonytalan, vigye gombavizsgálóhoz. A gyilkos galóca mérge a májat támadja, és kis mennyiségben is halálos lehet.`,
    terms: `hifa | Gombafonal: a gombák testét felépítő fonalas sejtsor.
micélium | A gombafonalak szövedéke, a gomba telepe.
termőtest | A gomba spóratermő része (amit a kalapos gombáknál látunk).
kitin | Nitrogéntartalmú poliszacharid; a gombák sejtfalának és az ízeltlábúak vázának anyaga.
sarjadzás | Ivartalan szaporodás: az anyasejten kis utódsejt fűződik le (pl. élesztő).
alkoholos erjedés | Oxigén nélküli lebontás, amelyben glükózból etil-alkohol és szén-dioxid keletkezik.
mikotoxin | Penészgombák által termelt mérgező anyag.`,
    quiz: `Miből áll a gombák sejtfala? | kitinből | cellulózból | keményítőből | peptidoglikánból
Melyik a gombák tartalék tápanyaga? | glikogén | keményítő | szacharóz | cellulóz
Mit termel az élesztő oxigén hiányában? | alkoholt és szén-dioxidot | tejsavat | oxigént | keményítőt
Mi a micélium? | a gombafonalak szövedéke | a gomba termőteste | a gomba spórája | a gomba sejtfala
Melyik gomba halálosan mérgező? | gyilkos galóca | csiperke | vargánya | élesztőgomba`,
    tf: `A gombák fotoszintetizálnak. | H | Nincs színtestük, heterotrófok.
A zuzmó gomba és alga (vagy cianobaktérium) együttélése. | I
A kalapos gomba termőteste a gomba egész teste. | H | A gomba teste főleg a talajban lévő micélium.`
  } ] });

/* ───────────── ALAP: szövettan ───────────── */
insertAfter('mikrobak',
{ id: 'szovetek', lvl: 'A', ic: '🧬', t: 'Szövetek', sub: 'Növényi és állati szövetek', c1: '#c2255c', c2: '#faa2c1',
  intro: 'A többsejtű élőlényekben a sejtek munkamegosztásban élnek. A hasonló felépítésű és működésű sejtek csoportjai a szövetek.',
  lessons: [
  { t: 'Növényi szövetek', sub: 'Osztódó, bőr-, alap- és szállítószövet', ic: '🌿',
    text: `## Osztódó szövet (merisztéma)
Állandóan osztódó, kis, sűrű plazmájú sejtek. Ebből alakul ki az összes többi szövet.
- **Csúcsi osztódó szövet:** a gyökér- és hajtáscsúcsban – a hosszanti növekedésért felel.
- **Kambium:** a kétszikűek szárában és gyökerében – a **vastagodásért** felel (fáknál évgyűrűk).

## Bőrszövet
A növény felszínét borítja, egyrétegű.
- A levél bőrszövetén viaszos **kutikula** csökkenti a párologtatást.
- **Gázcserenyílások:** két bab alakú **zárósejt** határolja őket, ezek szabályozzák a nyílás méretét.
- A gyökér bőrszövetén a **gyökérszőrök** nagy felületen veszik fel a vizet.

## Alapszövet
- **Asszimiláló alapszövet:** sok zöld színtest, itt zajlik a fotoszintézis (a levél oszlopos és szivacsos rétege).
- **Raktározó alapszövet:** keményítőt, olajat, vizet raktároz (pl. burgonyagumó, magvak).

## Szállítószövet
- **Farész:** **vízszállító csövei** elhalt, megvastagodott falú sejtekből állnak; a vizet és az ásványi sókat szállítják **felfelé**, a gyökértől a levélig.
- **Háncsrész:** **rostacsövei** élő sejtek; a fotoszintézisben készült **szerves anyagokat** szállítják a felhasználás és a raktározás helyére.
- A farész és a háncsrész együtt **szállítónyalábot** alkot (a levélben ezek az erek).

> Megjegyzés: a farész „a víz útja felfelé”, a háncsrész „a cukor útja oda, ahol szükség van rá”.`,
    terms: `merisztéma | Osztódó szövet: folyamatosan osztódó sejtek, a növekedés forrása.
kambium | A kétszikűek osztódó szövete, amely a szár és a gyökér vastagodását okozza.
kutikula | A bőrszövet viaszos bevonata, csökkenti a párologtatást.
zárósejt | A gázcserenyílást határoló bab alakú sejt; szabályozza a nyílás méretét.
farész | A szállítószövet része: elhalt sejtekből álló vízszállító csövek, vizet és ásványi sókat szállít.
háncsrész | A szállítószövet része: élő rostacsövek, szerves anyagokat szállít.
asszimiláló alapszövet | Sok színtestet tartalmazó szövet, itt zajlik a fotoszintézis.`,
    quiz: `Melyik szövet felel a fák vastagodásáért? | kambium | bőrszövet | háncsrész | asszimiláló alapszövet
Mit szállít a farész? | vizet és ásványi sókat | glükózt a gyökérbe | oxigént | keményítőt
Milyen sejtek alkotják a háncsrész rostacsöveit? | élő sejtek | elhalt sejtek | osztódó sejtek | zárósejtek
Mi szabályozza a gázcserenyílás méretét? | a zárósejtek | a kutikula | a kambium | a gyökérszőr
Hol a legtöbb a zöld színtest? | az asszimiláló alapszövetben | a farészben | a gyökér bőrszövetében | a raktározó alapszövetben`,
    tf: `A farész vízszállító csövei élő sejtekből állnak. | H | Elhalt, megvastagodott falú sejtekből.
A kutikula csökkenti a levél párologtatását. | I
A gyökérszőrök a gyökér bőrszövetének nyúlványai. | I`
  },
  { t: 'Hám- és kötőszövetek', sub: 'Borít, összeköt, támaszt', ic: '🧱',
    text: `Az állatok és az ember négy alapszövettípusa: **hám-, kötő- és támasztó, izom- és idegszövet**.

## Hámszövet
Szorosan illeszkedő sejtek, alig van sejtközötti állomány, **nincsenek benne erek**.
## Fedőhám (a sejtek alakja és a rétegek száma szerint)
- **Egyrétegű laphám:** vékony, jó átjárást biztosít – tüdőléghólyagok, hajszálerek fala.
- **Egyrétegű köbhám:** pl. a vese csatornái, mirigyek kivezetőcsövei.
- **Egyrétegű hengerhám:** a gyomor és a bél belső felszíne (a vékonybélben felszívó hengerhám).
- **Többrétegű, elszarusodó laphám:** a bőr felhámja – mechanikai védelem, kiszáradás ellen.
- **Többrétegű, el nem szarusodó laphám:** a szájüreg, a nyelőcső nyálkahártyája.
- **Csillós hengerhám:** a légutakban – a csillók a nyákot a garat felé sodorják.
## Mirigyhám
- **Külső elválasztású** mirigyek: van kivezetőcsövük (nyál-, verejték-, faggyúmirigy).
- **Belső elválasztású** mirigyek: termékük, a **hormon**, a vérbe kerül.
## Érzékhám
Ingerek felvételére specializált sejtek (pl. ízlelőbimbók).

## Kötő- és támasztószövetek
Kevés sejt, sok **sejtközötti állomány** (alapállomány + rostok).
- **Laza rostos kötőszövet:** szervek közti rések kitöltése, bőr alatt.
- **Tömött rostos kötőszövet:** inak, szalagok – nagy húzószilárdság (kollagénrostok).
- **Zsírszövet:** energiaraktár, hőszigetelés, védőpárna.
- **Porcszövet:** nincsenek benne erek. Üvegporc (ízületi felszínek, légcső), rugalmas porc (fülkagyló, gégefedő), rostos porc (porckorongok).
- **Csontszövet:** szervetlen sói (kalcium-foszfát) keménységet, kollagénrostjai rugalmasságot adnak. Szerkezeti egysége a csontgerenda, illetve tömör csontban az **oszteon** (Havers-rendszer).
- **Vér:** folyékony sejtközötti állományú kötőszövet (vérplazma + vérsejtek).`,
    terms: `hámszövet | Szorosan illeszkedő sejtekből álló, ér nélküli szövet; testfelszínt és üregeket borít, mirigyeket alkot.
külső elválasztású mirigy | Kivezetőcsővel rendelkező mirigy (pl. nyálmirigy, verejtékmirigy).
belső elválasztású mirigy | Kivezetőcső nélküli mirigy, terméke (hormon) a vérbe kerül.
kötőszövet | Kevés sejtből és sok sejtközötti állományból (alapállomány + rostok) álló szövet.
kollagén | Húzásnak ellenálló rostos fehérje a kötőszövetekben.
oszteon | A tömör csontszövet szerkezeti egysége, központi csatornával (Havers-csatorna).
porcszövet | Rugalmas támasztószövet, erek nincsenek benne.`,
    dates: ``,
    quiz: `Milyen hám borítja a tüdőléghólyagokat? | egyrétegű laphám | többrétegű elszarusodó laphám | csillós hengerhám | köbhám
Melyik a bőr felhámja? | többrétegű, elszarusodó laphám | egyrétegű hengerhám | egyrétegű laphám | mirigyhám
Melyik belső elválasztású mirigy? | pajzsmirigy | verejtékmirigy | nyálmirigy | faggyúmirigy
Miből áll az ín? | tömött rostos kötőszövetből | porcszövetből | zsírszövetből | simaizomból
Mi adja a csont keménységét? | a kalcium-foszfát | a kollagén | a zsír | a víz
Milyen porc alkotja a fülkagylót? | rugalmas porc | üvegporc | rostos porc | csont`,
    tf: `A hámszövetben sok ér fut. | H | A hámszövet ér nélküli, táplálása az alatta lévő kötőszövetből történik.
A vér is a kötőszövetek közé tartozik. | I
A légutakat csillós hengerhám béleli. | I`
  },
  { t: 'Izom- és idegszövet', sub: 'Mozgás és ingerületvezetés', ic: '💪',
    text: `## Izomszövetek
Az izomsejtek **összehúzódásra** képesek: bennük **aktin és miozin** fehérjeszálak csúsznak egymásba.

## Harántcsíkolt (váz-)
- **Sejtek:** hosszú, **többmagvú** izomrostok
- **Csíkolat:** van
- **Akarat:** **akaratlagos**
- **Működés:** gyors, erős, fáradékony
- **Hol?** vázizmok

## Szívizom
- **Sejtek:** elágazó, 1–2 magvú sejtek
- **Csíkolat:** van
- **Akarat:** akaratunktól független
- **Működés:** ritmusos, fáradhatatlan
- **Hol?** szív

## Simaizom
- **Sejtek:** **orsó alakú**, egymagvú sejtek
- **Csíkolat:** nincs
- **Akarat:** akaratunktól független
- **Működés:** lassú, tartós
- **Hol?** belső szervek falában (bél, erek, húgyhólyag)

## Idegszövet
- **Idegsejt (neuron):** ingerület felvételére, vezetésére és továbbítására specializált.
- **Sejttest** – benne a sejtmag.
- **Dendritek** – rövid, elágazó nyúlványok, ezek veszik fel az ingerületet.
- **Axon (neurit)** – hosszú nyúlvány, ez vezeti tovább az ingerületet. Sokat **velőshüvely** borít, ez gyorsítja a vezetést.
- **Gliasejtek:** támasztják, táplálják, szigetelik az idegsejteket (pl. ők képezik a velőshüvelyt).

> A felnőtt ember idegsejtjei nagyrészt már nem osztódnak – ezért gyógyul nehezen az idegrendszer sérülése.`,
    terms: `harántcsíkolt izom | Többmagvú izomrostokból álló, akaratlagosan működő izomszövet (vázizom).
szívizom | Harántcsíkolt, elágazó sejtekből álló, akaratunktól függetlenül, ritmusosan működő izomszövet.
simaizom | Orsó alakú, egymagvú sejtekből álló, lassan és tartósan működő, akaratunktól független izomszövet.
neuron | Idegsejt: sejttestből, dendritekből és axonból áll.
dendrit | Az idegsejt rövid, elágazó nyúlványa; az ingerületet a sejttest felé vezeti.
axon | Az idegsejt hosszú nyúlványa (neurit); az ingerületet a sejttesttől elvezeti.
gliasejt | Az idegszövet támasztó, tápláló, szigetelő sejtje.`,
    quiz: `Melyik izomszövet sejtjei többmagvúak? | harántcsíkolt (váz)izom | simaizom | szívizom | egyik sem
Hol találunk simaizmot? | a bél falában | a bicepszben | a szívben | a nyelvben
Melyik nyúlvány vezeti el az ingerületet a sejttesttől? | axon | dendrit | csilló | álláb
Mi a velőshüvely szerepe? | gyorsítja az ingerületvezetést | táplálja az izmot | hormont termel | osztódik
Melyik izomszövet működik ritmusosan, fáradhatatlanul? | szívizom | vázizom | simaizom | mindegyik`,
    tf: `A szívizom akaratlagosan működik. | H | Működése akaratunktól független.
A simaizom sejtjei orsó alakúak. | I
A gliasejtek ingerületet vezetnek a neuronok helyett. | H | Támasztják, táplálják, szigetelik a neuronokat.`
  } ] });

/* ───────────── KÖZÉP: bőr és mozgás ───────────── */
insertAfter('genetika',
{ id: 'bor-mozgas', lvl: 'K', ic: '🦴', t: 'Bőr és mozgás', sub: 'Kültakaró, csontváz, izmok', c1: '#e8590c', c2: '#ffc078',
  intro: 'A test határa a bőr, a tartószerkezete a csontváz, és a mozgásról az izmok gondoskodnak. Mindhárom az érettségi önálló témaköre.',
  lessons: [
  { t: 'A bőr', sub: 'A kültakaró felépítése és feladatai', ic: '🖐️',
    text: `A bőr a test legnagyobb szerve: felnőttben kb. 1,5–2 m² felületű.

## Rétegei
- 1. **Felhám** – többrétegű, elszarusodó laphám. Nincsenek benne erek. Legalsó rétege folyamatosan osztódik, a sejtek felfelé tolódva elszarusodnak és lehámlanak. Itt termelődik a **melanin** festék.
- 2. **Irha** – tömött rostos kötőszövet: rugalmas és erős. Benne vannak az **erek**, az **idegvégződések** (érzékelés), a **verejtékmirigyek**, a **faggyúmirigyek** és a **szőrtüszők**.
- 3. **Bőralja** – laza kötőszövet sok **zsírszövettel**: hőszigetelés, energiaraktár, védőpárna.

## Feladatai
- **Védelem:** mechanikai hatások, kórokozók, kiszáradás ellen; a melanin az **UV-sugárzás** ellen.
- **Hőszabályozás:**
- melegben az irha erei **kitágulnak** (több hő adódik le), és fokozódik a **verejtékezés** (a párolgás hőt von el);
- hidegben az erek **összeszűkülnek**, a szőrök felmerednek („libabőr”).
- **Érzékelés:** nyomás, érintés, hő, hideg, fájdalom.
- **Kiválasztás** (kis mértékben): a verejtékkel víz, sók és karbamid távozik.
- **D-vitamin-képzés** UV-fény hatására.

## Egészség
- A tartós napozás és a szolárium növeli a bőrrák (pl. **melanoma**) kockázatát – fényvédő, árnyék, déli órák kerülése.
- A pattanás oka a faggyúmirigy kivezetésének elzáródása és begyulladása.`,
    terms: `felhám | A bőr külső rétege: többrétegű elszarusodó laphám, ér nélküli.
irha | A bőr középső, tömött rostos kötőszöveti rétege: erek, idegvégződések, mirigyek, szőrtüszők.
bőralja | A bőr alsó rétege, sok zsírszövettel.
melanin | Barna-fekete bőrfesték, véd az UV-sugárzás ellen.
verejtékmirigy | A bőr külső elválasztású mirigye; a verejték párolgása hűti a testet.
faggyúmirigy | A szőrtüszőkbe nyíló mirigy, amely zsíros váladékkal védi a bőrt és a szőrt.`,
    quiz: `Melyik rétegben NINCSENEK erek? | a felhámban | az irhában | a bőraljában | mindhárom rétegben vannak erek
Mi történik az irha ereivel melegben? | kitágulnak | összeszűkülnek | eltűnnek | nem változnak
Melyik vitamin képződik a bőrben UV hatására? | D-vitamin | C-vitamin | A-vitamin | K-vitamin
Melyik rétegben van a legtöbb zsírszövet? | a bőraljában | a felhámban | az irhában | a szaruban
Mi a melanin szerepe? | véd az UV-sugárzás ellen | hűti a bőrt | zsírral keni a szőrt | érzékeli a hőt`,
    tf: `A verejték párolgása hőt von el a testtől. | I
A felhám legalsó rétege folyamatosan osztódik. | I
A verejték- és faggyúmirigyek a felhámban helyezkednek el. | H | Az irhában vannak, csak kivezetőcsövük halad át a felhámon.`
  },
  { t: 'A csontváz', sub: 'Csontok és csontösszeköttetések', ic: '🦴',
    text: `A felnőtt csontváza kb. **206 csontból** áll. Feladatai: **tartás**, **védelem** (koponya, mellkas), a **mozgás** passzív része, **vérképzés** (vörös csontvelő), **ásványianyag-raktár** (kalcium, foszfor).

## A csont anyaga
- **Szerves anyag** (főleg kollagén): **rugalmasság**.
- **Szervetlen sók** (főleg kalcium-foszfát): **keménység**.
- Kísérlet: ecetben/sósavban áztatott csont a sók kioldódása után **hajlékony** lesz; kiizzított csont a szerves anyag elégése után **törékeny**.
- Gyermekben több a szerves anyag (rugalmasabb csont), idősebb korban arányaiban több a szervetlen só (törékenyebb csont); a **csontritkulás** a csonttömeg csökkenése.

## Egy hosszú (csöves) csont felépítése
- **Csonthártya:** kívül borítja; erek, idegek; vastagodás és a törések gyógyulása.
- **Tömör csontállomány:** a csont középső részének (diafízis) fala.
- **Szivacsos csontállomány:** a csontvégekben; csontgerendái a terhelés irányába rendeződnek.
- **Velőüreg:** felnőttben **sárga csontvelő** (zsír). A **vörös csontvelő** (vérképzés) a szivacsos állományban van.
- **Növekedési porckorong:** a hosszanti növekedés helye, a növekedés végén elcsontosodik.

## Csontösszeköttetések
- **Varratos:** mozdulatlan – a koponya csontjai.
- **Porcos:** kissé mozgékony – a csigolyák között porckorongok.
- **Ízületes:** mozgékony. Részei: ízületi fej és vápa, ízületi porc, **ízületi tok**, **ízületi folyadék** (kenőanyag).
- **Gömbízület:** minden irányban mozog – váll, csípő.
- **Csuklóízület (zsanér):** egy síkban – könyök, ujjpercek, térd (főleg).
- **Nyeregízület:** a hüvelykujj tövében.

## A gerincoszlop
7 nyaki + 12 háti + 5 ágyéki csigolya, a keresztcsont (összenőtt csigolyák) és a farokcsont. Kettős **S alakú görbülete** rugalmasan tompítja a járás rázkódását.`,
    terms: `csonthártya | A csontot kívülről borító, erekben gazdag hártya; vastagodás és csonttörés gyógyulása.
szivacsos csontállomány | A csontvégekben lévő, csontgerendákból álló állomány; hézagaiban vörös csontvelő.
vörös csontvelő | Vérképző szövet a szivacsos csontállományban.
növekedési porckorong | A csöves csont hosszanti növekedésének helye.
ízület | Mozgékony csontösszeköttetés ízületi fejjel, vápával, tokkal és ízületi folyadékkal.
gömbízület | Minden irányú mozgást lehetővé tevő ízület (pl. váll, csípő).
porckorong | A csigolyák közötti rostos porc, rugalmasan köti össze őket.`,
    quiz: `Mi adja a csont rugalmasságát? | a szerves anyag (kollagén) | a kalcium-foszfát | a csontvelő | az ízületi folyadék
Hol történik a vérképzés felnőttben? | a vörös csontvelőben | a sárga csontvelőben | a csonthártyában | az ízületi tokban
Milyen ízület a vállízület? | gömbízület | csuklóízület | nyeregízület | varratos
Hány nyakcsigolyája van az embernek? | 7 | 5 | 12 | 33
Mi történik az ecetben áztatott csonttal? | hajlékony lesz | törékeny lesz | elég | megkeményedik
Hol növekszik hosszában a csöves csont? | a növekedési porckorongnál | a csonthártyánál | a velőüregben | az ízületi toknál`,
    tf: `A koponyacsontokat varratok kötik össze. | I
A kiizzított csont hajlékony lesz. | H | Törékeny lesz, mert a szerves anyag elég.
A gerinc kettős S alakú görbülete tompítja a rázkódást. | I`
  },
  { t: 'Az izmok és a mozgás', sub: 'Izomösszehúzódás, antagonisták', ic: '🏃',
    text: `## A vázizom felépítése
**izom → izomkötegek → izomrostok (többmagvú, hosszú sejtek) → miofibrillumok → szarkomerek**

A **szarkomer** az izom legkisebb összehúzódásra képes egysége. Benne vékony **aktin** és vastag **miozin** szálak váltakoznak – ettől **harántcsíkolt** a mikroszkópban.

## Hogyan húzódik össze?
- 1. Ingerület érkezik a mozgató idegsejtről.
- 2. Az izomrostban **kalciumionok** szabadulnak fel.
- 3. A miozinfejek az aktinhoz kapcsolódnak, és **ATP** energiájával elhúzzák azt – a szálak **egymásba csúsznak**, a szarkomer rövidül.
- 4. A szálak hossza nem változik, csak az átfedésük nő.

## Az izom munkája
- Az izmok **inakkal** tapadnak a csontokhoz; egy izom csak **húzni** tud, tolni nem.
- Ezért párban, **ellentétesen (antagonista)** dolgoznak: a felkar elülső oldalán a **kétfejű karizom** (bicepsz) **hajlít**, a hátsó oldalon a **háromfejű karizom** (tricepsz) **feszít**.
- Az együtt dolgozó izmok a **szinergisták**.
- Nyugalomban is van enyhe feszülésük: ez az **izomtónus** – ez tartja a testtartást.

## Energia és fáradás
- Az izom ATP-t használ, amit főleg **sejtlégzéssel** pótol.
- Erős, hirtelen terheléskor kevés az oxigén, ezért **tejsavas erjedés** is zajlik – kevesebb energia, gyorsabb kifáradás.
- A rendszeres edzés növeli az izomrostok vastagságát, a mitokondriumok és a hajszálerek számát.

> Izomrostjaink száma felnőttkorban alig változik – az edzés a meglévő rostokat vastagítja.`,
    terms: `szarkomer | A harántcsíkolt izom legkisebb összehúzódó egysége.
aktin | Vékony fehérjeszál az izomrostban.
miozin | Vastag fehérjeszál az izomrostban; feje ATP segítségével elhúzza az aktint.
antagonista izmok | Ellentétes hatású izompár (pl. hajlító bicepsz – feszítő tricepsz).
szinergista izmok | Ugyanabban a mozgásban együttműködő izmok.
izomtónus | Az izom nyugalmi, enyhe feszülése.
ín | Tömött rostos kötőszövet, amely az izmot a csonthoz rögzíti.`,
    quiz: `Mi a bicepsz antagonistája? | a tricepsz | a deltaizom | a szívizom | a rekeszizom
Milyen ion szükséges az izom összehúzódásához? | Ca²⁺ | Cl⁻ | Fe²⁺ | I⁻
Mi történik összehúzódáskor az aktin- és miozinszálakkal? | egymásba csúsznak | megrövidülnek | feloldódnak | szétesnek
Mi köti az izmot a csonthoz? | ín | szalag | porckorong | ízületi tok
Mi a szarkomer? | a vázizom legkisebb összehúzódó egysége | egy csonttípus | egy ízület | egy ideg`,
    tf: `Az izom tolni és húzni is tud. | H | Csak húzni tud, ezért dolgoznak párban.
Az izomösszehúzódás energiáját az ATP fedezi. | I
Összehúzódáskor az aktinszálak megrövidülnek. | H | A szálak hossza nem változik, csak egymásba csúsznak.`
  } ] });

/* ───────────── KÖZÉP: növénytan ───────────── */
insertAfter('elovilag',
{ id: 'novenytan', lvl: 'K', ic: '🌻', t: 'Növénytan', sub: 'Szervek, anyagszállítás, szaporodás', c1: '#2b8a3e', c2: '#b2f2bb',
  intro: 'A zárvatermő növények testének felépítése és működése: hogyan jut a víz a fa tetejére, és mi történik a virágban.',
  lessons: [
  { t: 'Gyökér, szár, levél', sub: 'A növény vegetatív szervei', ic: '🌱',
    text: `## A gyökér
- **Feladata:** rögzítés, víz és ásványi sók felvétele (a **gyökérszőrökön** keresztül), raktározás.
- **Főgyökérzet** (kétszikűek): egy erős főgyökér oldalgyökerekkel. **Mellékgyökérzet** (egyszikűek): sok egyforma, bojtos gyökér.
- Módosulás: **raktározó gyökér** (sárgarépa, cukorrépa).

## A szár
- **Feladata:** a levelek tartása a fény felé, anyagszállítás.
- **Kétszikűek:** a szállítónyalábok **körben** helyezkednek el, köztük **kambium** van → **másodlagos vastagodás**, fáknál **évgyűrűk**.
- **Egyszikűek:** a nyalábok **szórtan** helyezkednek el, nincs kambium (a pálmák, a kukorica nem vastagodnak évgyűrűsen).
- Módosulások: **gumó** (burgonya – ez szár!), **inda** (szamóca), **gyöktörzs** (gyömbér, nőszirom), **kacs** (szőlő).

## A levél
- Részei: levéllemez, levélnyél; **erezet** – egyszikűeknél **párhuzamos**, kétszikűeknél **szárnyas vagy tenyeres**.
- **Keresztmetszet** felülről lefelé:
- 1. felső bőrszövet + **kutikula**,
- 2. **oszlopos alapszövet** – a legtöbb zöld színtest, fő fotoszintetizáló réteg,
- 3. **szivacsos alapszövet** – nagy sejtközötti járatok a gázcseréhez,
- 4. alsó bőrszövet sok **gázcserenyílással**.
- A levélerek szállítónyalábok.
- Módosulások: **tövis** (kaktusz – ez levél!), **raklevél** (vöröshagyma), **kacs** (borsó).

## Egyszikű és kétszikű összevetése
- **Gyökérzet:** egyszikű – mellékgyökérzet; kétszikű – főgyökérzet
- **Nyalábok a szárban:** egyszikű – szórtan; kétszikű – körben
- **Kambium:** egyszikű – nincs; kétszikű – van
- **Levélerezet:** egyszikű – párhuzamos; kétszikű – szárnyas vagy tenyeres
- **Példák:** egyszikű – búza, kukorica, tulipán; kétszikű – bab, napraforgó, tölgy`,
    terms: `főgyökérzet | Egy erős főgyökérből és oldalgyökerekből álló gyökérzet; a kétszikűekre jellemző.
mellékgyökérzet | Sok egyforma, bojtos gyökérből álló gyökérzet; az egyszikűekre jellemző.
évgyűrű | A kambium évenkénti működése során képződő farész-réteg a fák szárában.
oszlopos alapszövet | A levél felső részén lévő, sok színtestet tartalmazó fotoszintetizáló réteg.
szivacsos alapszövet | A levél laza, nagy sejtközötti járatokat tartalmazó rétege.
gumó | Megvastagodott, raktározó szár- (pl. burgonya) vagy gyökérmódosulás.`,
    quiz: `Melyik szármódosulás? | a burgonyagumó | a sárgarépa | a kaktusz tövise | a hagyma raklevele
Hol a legtöbb a zöld színtest a levélben? | az oszlopos alapszövetben | a szivacsos alapszövetben | az alsó bőrszövetben | a kutikulában
Melyik egyszikű növény? | kukorica | bab | napraforgó | tölgy
Mi jellemző a kétszikűek szárára? | körben elhelyezkedő nyalábok és kambium | szórt nyalábok | nincs szállítószövete | párhuzamos erezet
Hol van a legtöbb gázcserenyílás? | a levél alsó bőrszövetében | a levél felső bőrszövetében | a gyökérben | az oszlopos alapszövetben`,
    tf: `A kaktusz tövise módosult levél. | I
Az egyszikűek levélerezete párhuzamos. | I
A kukorica szára évgyűrűket képez. | H | Az egyszikűeknek nincs kambiumuk.`
  },
  { t: 'Víz- és anyagszállítás', sub: 'Párologtatás, gázcsere, ásványi anyagok', ic: '💧',
    text: `## A víz útja
**talaj → gyökérszőr → gyökér kéregsejtjei → farész vízszállító csövei → szár → levél → gázcserenyílás → légkör**

## Mi hajtja?
- 1. **Gyökérnyomás:** a gyökér aktívan sókat juttat a farészbe, a víz ozmózissal követi. Gyenge erő – megnyilvánulása pl. a **könnyezés** (metszett szőlő) és a **guttáció** (vízcseppek a levélszélen).
- 2. **Párologtatás (transzspiráció):** a levélből elpárolgó víz „szívóerőt” kelt – ez a **fő hajtóerő**.
- 3. **Kohézió:** a vízmolekulák összetartanak (hidrogénkötések), ezért a vékony csövekben a vízoszlop nem szakad meg.

## A gázcserenyílások szabályozása
- Ha a **zárósejtekbe víz áramlik** (turgor nő), görbülnek, és a nyílás **kinyílik**.
- **Vízhiányban** és sötétben **bezáródnak** – csökken a vízveszteség, de a CO₂-felvétel is.
- Ez állandó kompromisszum: fotoszintézis (nyitva) kontra vízmegtartás (zárva).

## Szerves anyagok szállítása
A **háncsrész** szállítja a fotoszintézisben készült cukrot (főleg szacharózt) a „termelőhelyről” (levél) a **felhasználási és raktározási helyekre** (gyökér, termés, rügy) – irány szerint felfelé és lefelé is.

## Ásványi anyagok
- **Nitrogén (N):** fehérjék, nukleinsavak, klorofill alkotója.
- **Foszfor (P):** ATP, DNS, foszfolipidek.
- **Kálium (K):** a zárósejtek működése, vízháztartás.
- **Magnézium (Mg):** a **klorofill** központi atomja.
- **N- vagy Mg-hiányban** a levelek **sárgulnak** (klorózis), mert kevesebb klorofill képződik.

> Kísérlet: egy fehér virágú szálat festékes vízbe állítva a szirmok megszínesednek – ez mutatja a farész vízszállítását.`,
    terms: `párologtatás | Transzspiráció: vízgőz leadása főleg a gázcserenyílásokon; a vízszállítás fő hajtóereje.
gyökérnyomás | A gyökérben ozmotikusan keletkező, a vizet felfelé nyomó erő.
guttáció | Folyékony víz kiválasztása a levélszéleken, a gyökérnyomás következménye.
kohézió | Az azonos molekulák (itt vízmolekulák) összetartó ereje.
turgor | A sejt belső víznyomása, amely a sejtfalnak feszül.
klorózis | A levelek sárgulása, pl. nitrogén- vagy magnéziumhiány miatt.`,
    quiz: `Mi a vízszállítás fő hajtóereje a fákban? | a párologtatás | a gyökérnyomás | a háncsrész | a fotoszintézis
Mi történik a gázcserenyílással vízhiányban? | bezárul | kinyílik | eltűnik | nem változik
Melyik elem a klorofill központi atomja? | magnézium | vas | kálium | kalcium
Mit szállít a háncsrész? | szerves anyagokat (pl. szacharózt) | vizet a levélbe | oxigént | ásványi sókat a gyökérbe a talajból
Mi a guttáció? | vízcseppek kiválasztása a levélszélen | a gázcserenyílás zárása | a magvak csírázása | a levelek hullása`,
    tf: `A vízoszlop a kohézió miatt nem szakad meg. | I
A gázcserenyílás akkor nyílik ki, ha a zárósejtek vizet veszítenek. | H | Ha vizet vesznek fel (nő a turgor).
A foszfor az ATP és a DNS alkotója. | I`
  },
  { t: 'A növények szaporodása', sub: 'Virág, megporzás, termés', ic: '🌸',
    text: `## Ivartalan (vegetatív) szaporodás
Az utódok az anyanövény **genetikailag azonos** másai.
- Természetes: **inda** (szamóca), **gumó** (burgonya), **hagyma** (tulipán), **gyöktörzs** (gyömbér).
- Mesterséges: **dugványozás** (muskátli), **oltás és szemzés** (gyümölcsfák), szövettenyésztés.

## A virág részei (kívülről befelé)
- 1. **Csészelevelek** – a bimbót védik.
- 2. **Sziromlevelek** – a rovarokat csalogatják.
- 3. **Porzók** – porzószál + **portok** (benne a **virágpor**/pollen).
- 4. **Termő** – **bibe** (felfogja a pollent), **bibeszál**, **magház** (benne a **magkezdemények**, azokban a petesejt).

## Megporzás
A pollen a bibére jut.
- **Rovarbeporzás:** feltűnő, illatos virág, nektár, ragacsos pollen.
- **Szélbeporzás:** jelentéktelen virág, sok, könnyű pollen (pl. fűfélék, mogyoró – a pollenallergia gyakori okozói).
- **Önbeporzás** vagy **idegen beporzás** (utóbbi nagyobb genetikai változatosságot ad).

## Megtermékenyítés – a zárvatermők **kettős megtermékenyítése**
A pollenből **pollentömlő** nő a magkezdeményig; benne két hímivarsejt érkezik.
- Az egyik a **petesejttel** egyesül → **zigóta** → **csíra** (embrió).
- A másik a **központi sejttel** egyesül → **táplálószövet** (triploid, 3n).

## Mag és termés
- A **magkezdeményből mag**, a **magházból termés** fejlődik.
- **Húsos termések:** bogyó (paradicsom, szőlő), csonthéjas (cseresznye, barack).
- **Száraz termések:** hüvely (bab), tok (mák), makk (tölgy), szem (búza).
- Terjesztés: szél (pitypang), állatok (bogyók, bogáncs), víz (kókusz).
- **Csírázás** feltételei: víz, megfelelő hőmérséklet, oxigén.

> A **nyitvatermőknél** (pl. fenyők) nincs magház – a magkezdemény szabadon ül a termőlevélen, ezért termés sem képződik, és nincs kettős megtermékenyítés.`,
    terms: `porzó | A virág hím ivarszerve: porzószálból és pollent termelő portokból áll.
termő | A virág női ivarszerve: bibe, bibeszál, magház.
megporzás | A virágpor bibére jutása.
kettős megtermékenyítés | A zárvatermők sajátja: az egyik hímivarsejt a petesejttel, a másik a központi sejttel egyesül.
magkezdemény | A magházban lévő képlet, ebből fejlődik a mag.
termés | A magházból (és esetleg más virágrészekből) fejlődő, a magot védő és terjesztő képlet.
dugványozás | Mesterséges vegetatív szaporítás: levágott hajtásrész meggyökereztetése.`,
    quiz: `Miből fejlődik a termés? | a magházból | a magkezdeményből | a portokból | a csészelevélből
Mi keletkezik a második hímivarsejt és a központi sejt egyesüléséből? | táplálószövet | csíra | pollentömlő | maghéj
Hol képződik a virágpor? | a portokban | a bibén | a magházban | a sziromban
Melyik ivartalan szaporodás? | dugványozás | megporzás | kettős megtermékenyítés | csírázás
Melyik a szélbeporzású virágok jellemzője? | sok, könnyű pollen | illatos, nagy szirom | sok nektár | ragacsos pollen
Melyik termés hüvely? | a babé | a meggyé | a máké | a búzáé`,
    tf: `A vegetatív úton létrejött utódok genetikailag azonosak az anyanövénnyel. | I
A fenyőknek termésük van. | H | Nyitvatermők: nincs magházuk, így termésük sem.
A csírázáshoz víz, megfelelő hőmérséklet és oxigén kell. | I`
  } ] });

/* ───────────── EMELT: idegélettan ───────────── */
insertAfter('szabalyozas-e',
{ id: 'idegelettan', lvl: 'E', ic: '⚡', t: 'Idegélettan', sub: 'Ingerület, szinapszis, reflexek, pályák', c1: '#364fc7', c2: '#91a7ff',
  intro: 'Az emelt szintű érettségi két önálló témaköre: az idegi szabályozás alapjai, valamint az idegrendszer vegetatív, mozgató és érzőműködése.',
  lessons: [
  { t: 'A neuron és az ingerület', sub: 'Nyugalmi és akciós potenciál', ic: '⚡',
    text: `## Nyugalmi potenciál
Nyugalomban a sejthártya **belső oldala negatív** a külsőhöz képest: kb. **−70 mV**.
- A **Na⁺/K⁺-pumpa** ATP energiájával **3 Na⁺-t juttat ki** és **2 K⁺-t be**.
- Így a sejten belül sok a K⁺, kívül sok a Na⁺.
- Nyugalomban főleg a **K⁺-csatornák** vannak nyitva: a K⁺ kifelé szivárog, és ez teszi negatívvá a belső oldalt.

## Akciós potenciál (ingerület)
- 1. Az inger **küszöb** fölé (kb. −55 mV-ig) depolarizálja a hártyát.
- 2. **Feszültségfüggő Na⁺-csatornák** nyílnak, a Na⁺ beáramlik → **depolarizáció**, a belső oldal pozitív lesz (kb. +30 mV).
- 3. A Na⁺-csatornák bezárulnak (inaktiválódnak), **K⁺-csatornák** nyílnak, a K⁺ kiáramlik → **repolarizáció**.
- 4. Rövid **hiperpolarizáció**, majd visszaáll a nyugalmi állapot.

## Fontos szabályok
- **Minden vagy semmi:** küszöb alatt nincs akciós potenciál, fölötte mindig ugyanakkora.
- Az inger **erősségét** a kisülések **gyakorisága** (frekvenciája) kódolja, nem a nagysága.
- **Refrakter szakasz:** az ingerület után a hártya egy ideig nem ingerelhető – ezért terjed az ingerület **egy irányba**.

## Ingerületvezetés
- **Velőshüvely nélküli** rostokon folyamatosan, lassan (kb. 1–2 m/s).
- **Velőshüvelyes** rostokon **ugrálva** (szaltatórikusan), a **Ranvier-befűződésektől** befűződésig – akár 100 m/s fölött.
- Gyorsabb a vezetés vastagabb rostban is.

> A velőshüvely sérülése (pl. sclerosis multiplex esetén) lelassítja vagy megszakítja az ingerületvezetést.`,
    terms: `nyugalmi potenciál | A nyugvó sejthártya két oldala közti feszültség (kb. −70 mV, belül negatív).
akciós potenciál | Az ingerület: a hártyapotenciál gyors, ideiglenes megfordulása.
Na⁺/K⁺-pumpa | ATP-t bontó hártyafehérje: 3 Na⁺-t kijuttat, 2 K⁺-t bejuttat.
depolarizáció | A hártyapotenciál pozitív irányú elmozdulása (Na⁺ beáramlása).
repolarizáció | A nyugalmi potenciál helyreállása (K⁺ kiáramlása).
refrakter szakasz | Az ingerület utáni időszak, amikor a hártya nem ingerelhető.
Ranvier-befűződés | A velőshüvely megszakadása az axonon; itt keletkezik az ugráló vezetés során az akciós potenciál.
minden vagy semmi törvény | Küszöb alatt nincs válasz, küszöb felett mindig teljes nagyságú akciós potenciál keletkezik.`,
    dates: `1952 | Hodgkin és Huxley leírja az akciós potenciál ionos mechanizmusát`,
    quiz: `Mekkora kb. a nyugalmi potenciál? | −70 mV | +30 mV | 0 mV | −200 mV
Mi okozza a depolarizációt? | a Na⁺ beáramlása | a K⁺ kiáramlása | a Cl⁻ kiáramlása | a pumpa működése
Hány Na⁺-t és K⁺-t szállít a pumpa egy ciklusban? | 3 Na⁺ ki, 2 K⁺ be | 2 Na⁺ ki, 3 K⁺ be | 1 Na⁺ be, 1 K⁺ ki | 3 Na⁺ be, 2 K⁺ ki
Mi kódolja az inger erősségét? | az akciós potenciálok gyakorisága | az akciós potenciál nagysága | a nyugalmi potenciál | a velőshüvely vastagsága
Miért terjed az ingerület egy irányba? | a refrakter szakasz miatt | a velőshüvely miatt | a dendritek miatt | a K⁺-pumpa miatt
Hol keletkezik az akciós potenciál a velőshüvelyes rostban? | a Ranvier-befűződéseknél | a velőshüvely alatt végig | csak a sejttestben | a szinaptikus résben`,
    tf: `Nyugalomban a sejthártya belső oldala pozitív. | H | Negatív (kb. −70 mV).
A velőshüvelyes rostokban gyorsabb az ingerületvezetés. | I
Erősebb inger nagyobb akciós potenciált vált ki. | H | Minden vagy semmi: csak a gyakoriság nő.`
  },
  { t: 'A szinapszis és a reflexek', sub: 'Ingerületátvitel, reflexív', ic: '🔁',
    text: `## A kémiai szinapszis
Két idegsejt (vagy idegsejt és izomsejt) kapcsolódási helye.
- 1. Az ingerület eléri az axon végén a **preszinaptikus végbunkót**.
- 2. **Ca²⁺** áramlik be a végbunkóba.
- 3. A **szinaptikus hólyagocskák** exocitózissal kiürítik az **ingerületátvivő anyagot** (neurotranszmittert) a **szinaptikus résbe**.
- 4. Ez a **posztszinaptikus hártya receptoraihoz** kötődik, és ioncsatornákat nyit.
- 5. Az átvivő anyagot **enzim bontja** (pl. **acetilkolin-észteráz**) vagy a végbunkó **visszaveszi** – így a jel rövid ideig tart.

## Serkentő és gátló szinapszis
- **Serkentő:** Na⁺ áramlik be → depolarizáció → a posztszinaptikus sejt közelebb kerül a küszöbhöz.
- **Gátló:** Cl⁻ be vagy K⁺ ki → **hiperpolarizáció** → távolabb kerül a küszöbtől.
- Egy idegsejt sok szinapszis jelét **összegzi** (térbeli és időbeli összegződés); akkor tüzel, ha a küszöböt eléri.

## Jellemzők
- Ingerületátvitel **egy irányban** (csak a preszinaptikus oldalon van átvivő anyag).
- **Szinaptikus késés** (kb. 0,5–1 ms).
- Fontos átvivő anyagok: **acetilkolin** (vázizom, paraszimpatikus), **noradrenalin** (szimpatikus), dopamin, szerotonin, GABA (gátló).
- Sok gyógyszer és méreg a szinapszison hat.

## Reflexek
**Reflexív:** receptor → érző (afferens) neuron → központ (gerincvelő/agy) → mozgató (efferens) neuron → végrehajtó szerv (effektor).

- **Saját reflex:** a receptor és a végrehajtó ugyanabban a szervben van; **egy szinapszis** (pl. **térdreflex** – az izomorsó érzékeli a nyújtást, az izom összehúzódik).
- **Idegen (védekező) reflex:** a receptor máshol van (pl. bőr), **több szinapszis** és köztes neuronok (pl. forró tárgytól a kéz elrántása).
- **Feltétlen reflex:** öröklött, minden egyedben azonos (nyálelválasztás étel hatására).
- **Feltételes reflex:** egyedi élet során tanult – egy közömbös inger (pl. csengő) a feltétlen inger (étel) előtt ismételten jelentkezve önmagában is kiváltja a választ (**Pavlov**).`,
    terms: `szinapszis | Két idegsejt vagy egy idegsejt és egy végrehajtó sejt kapcsolódási helye.
ingerületátvivő anyag | Neurotranszmitter: a szinaptikus résbe ürülő, a posztszinaptikus receptorokhoz kötődő anyag (pl. acetilkolin).
acetilkolin-észteráz | Az acetilkolint a szinaptikus résben bontó enzim.
serkentő szinapszis | A posztszinaptikus hártyát depolarizálja.
gátló szinapszis | A posztszinaptikus hártyát hiperpolarizálja.
reflexív | Receptor, érző neuron, központ, mozgató neuron és végrehajtó szerv láncolata.
saját reflex | Egyszinapszisos reflex, receptor és végrehajtó ugyanabban a szervben (pl. térdreflex).
feltételes reflex | Tanulás útján kialakuló reflex: közömbös inger és feltétlen inger társítása.`,
    dates: `1903 | Pavlov bemutatja a feltételes reflex vizsgálatát`,
    quiz: `Melyik ion beáramlása váltja ki az átvivő anyag ürülését? | Ca²⁺ | Na⁺ | K⁺ | Cl⁻
Mit csinál az acetilkolin-észteráz? | lebontja az acetilkolint | termeli az acetilkolint | kinyitja a Na⁺-csatornát | szállítja a Ca²⁺-ot
Mi történik a posztszinaptikus hártyán gátló szinapszisban? | hiperpolarizáció | depolarizáció | akciós potenciál | semmi
Hány szinapszis van a térdreflex ívében? | egy | nulla | három | sok
Melyik feltételes reflex? | a nyálelválasztás csengőszóra a tanulás után | a térdreflex | a pislogás a szembe repülő porszemre | a kéz elrántása a forró tárgytól
Melyik az idegen reflex? | a kéz elrántása a forró tárgytól | a térdreflex | az Achilles-ín reflex | a nyújtási reflex`,
    tf: `A kémiai szinapszisban az ingerület mindkét irányba átjuthat. | H | Csak a preszinaptikus oldalról a posztszinaptikus felé.
A GABA gátló ingerületátvivő anyag. | I
A feltételes reflexek öröklöttek. | H | Az egyedi élet során tanultak.`
  },
  { t: 'Vegetatív, mozgató és érző működés', sub: 'Szimpatikus–paraszimpatikus, pályák, kéreg', ic: '🧠',
    text: `## A vegetatív idegrendszer
A belső szervek akaratunktól független szabályozása. Két, egymással többnyire **ellentétesen** ható része van.

## Szimpatikus
- **Helyzet:** vészhelyzet, terhelés („üss vagy fuss”)
- **Eredés:** a gerincvelő háti és ágyéki szakasza
- **Átvivő anyag a szervnél:** főleg **noradrenalin**
- **Szív:** gyorsabb, erősebb
- **Hörgők:** tágulnak
- **Pupilla:** tágul
- **Bélmozgás, emésztőnedvek:** csökken
- **Vércukorszint:** nő (glikogénbontás)

## Paraszimpatikus
- **Helyzet:** nyugalom, pihenés („pihenj és eméssz”)
- **Eredés:** az agytörzs (pl. **bolygóideg**) és a gerincvelő keresztcsonti szakasza
- **Átvivő anyag a szervnél:** **acetilkolin**
- **Szív:** lassabb
- **Hörgők:** szűkülnek
- **Pupilla:** szűkül
- **Bélmozgás, emésztőnedvek:** fokozódik
- **Vércukorszint:** –

A szimpatikus rendszer a **mellékvesevelőből adrenalint** is felszabadít, ami a hatásokat felerősíti.

## A mozgató működés
- **Akaratlagos mozgás:** a nagyagykéreg **elülső központi tekervényéből** (mozgatókéreg) indul, a **piramispályán** fut a gerincvelő mozgató neuronjaihoz. A pálya **kereszteződik** → a bal agyfélteke a jobb testfelet mozgatja.
- A kéregben a testrészek területe a mozgás **finomságától** függ (kéz, ajak, nyelv nagy terület).
- **Kisagy:** a mozgások összehangolása, egyensúly, finom korrekció; tanult mozgássorok.
- **Törzsdúcok** (agyalapi magvak): a mozgás indítása, izomtónus. A **Parkinson-kórban** a dopamintermelő neuronok pusztulása miatt remegés, merevség, nehezen induló mozgás jellemző.
- A **gerincvelő** önállóan is végez reflexeket (saját és idegen reflexek).

## Az érző működés
- **Receptor → érző neuron → felszálló pályák → köztiagy (talamusz) → nagyagykéreg.**
- A testérző pályák is **kereszteződnek**.
- A **hátulsó központi tekervényben** van a **testérző kéreg**; itt is a testrészek érzékenysége szabja meg a terület nagyságát (ujjhegyek, ajak).
- A szaglás az egyetlen érzet, amely nem a talamuszon át jut a kéregbe.
- **Adaptáció:** tartós, változatlan ingerre a receptor válasza csökken (pl. a ruha érintését nem érezzük).
- A **fájdalomérzés** védőfunkció; a belső szervek fájdalma gyakran a bőr bizonyos területére **kivetülve** jelentkezik (pl. szívpanasz a bal karban).`,
    terms: `szimpatikus idegrendszer | A vegetatív idegrendszer terhelésre, vészhelyzetre felkészítő része.
paraszimpatikus idegrendszer | A vegetatív idegrendszer nyugalmi, regeneráló működéseket segítő része.
bolygóideg | A paraszimpatikus rendszer fő agyideg-ága (nervus vagus), sok belső szervet beidegez.
piramispálya | Az akaratlagos mozgás pályája a mozgatókéregből a gerincvelőbe; kereszteződik.
elülső központi tekervény | A nagyagykéreg elsődleges mozgatómezője.
hátulsó központi tekervény | A nagyagykéreg elsődleges testérző mezője.
kisagy | A mozgások összehangolásáért és az egyensúlyért felelős agyrész.
talamusz | A köztiagy része; az érzőpályák (a szaglás kivételével) itt kapcsolódnak át a kéreg felé.
adaptáció | A receptor válaszának csökkenése tartós, változatlan ingerre.`,
    quiz: `Mi történik a pupillával szimpatikus hatásra? | kitágul | összeszűkül | nem változik | bezárul
Melyik ideg a paraszimpatikus rendszer fő ága? | bolygóideg | látóideg | ülőideg | arcideg
Melyik agyterület az elsődleges mozgatókéreg? | elülső központi tekervény | hátulsó központi tekervény | kisagy | talamusz
A bal agyfélteke mozgatókérgének sérülése melyik testfelet érinti? | a jobbat | a balt | mindkettőt egyformán | egyiket sem
Melyik érzet NEM a talamuszon át jut a kéregbe? | szaglás | látás | hallás | tapintás
Mi jellemző a Parkinson-kórra? | a dopamintermelő neuronok pusztulása | a velőshüvely szétesése | a kisagy daganata | a gerincvelő átmetszése
Mi a kisagy fő feladata? | a mozgás összehangolása és az egyensúly | a látás | a vércukor szabályozása | a hormonok termelése`,
    tf: `Szimpatikus hatásra a bélmozgás fokozódik. | H | Csökken; a paraszimpatikus fokozza.
A piramispálya kereszteződik. | I
Az ujjhegyeknek nagy terület felel meg a testérző kéregben. | I
Az adaptáció miatt a tartós, egyforma ingert idővel kevésbé érezzük. | I`
  } ] });
})();

/* ───────────── Kapcsolódó anyagok a pályaoldalakon: labor, videók, BioTéka-feladatsorok ───────────── */
(function () {
  var BT_PAGE = 'https://sites.google.com/site/bioteka2014/f%C5%91oldal/%C3%A9retts%C3%A9gi-feladatsorok/t%C3%A9mak%C3%B6r%C3%B6k-egyben-let%C3%B6lthet%C5%91k';
  var D = function (id) { return 'https://drive.google.com/open?id=' + id; };
  var G = function (id) { return 'https://docs.google.com/document/d/' + id + '/edit'; };
  /* BioTéka témakörök: [cím, feladatsor, megoldások] – a feladatok az Oktatási Hivatal korábbi érettségi feladatai */
  var BT = {
    virus: ['Vírusok, egysejtűek, gombák', G('1ZZIZMftDCLESAcdSKHhNAslWdq515ACe'), G('12lWu2LYXudQuO6Ts5nbGBH26b_Aerpeu')],
    noveny: ['Növénytan', D('0BzEwDGpfWQA7MWRCdVJoa3lmN2M'), D('0BzEwDGpfWQA7N0x5WERWTjB2VU0')],
    allat: ['Állattan', D('0BzEwDGpfWQA7bjZuTkhLYmlxY0k'), D('0BzEwDGpfWQA7TXREcUoxRkRRU1k')],
    okol: ['Ökológia', D('0BzEwDGpfWQA7dWtlZzJWdjdMVUk'), D('0BzEwDGpfWQA7UWlmRnpQRzlkNW8')],
    etol: ['Etológia', D('0BzEwDGpfWQA7a1J1dGJtR0lkLTg'), D('0BzEwDGpfWQA7MG0xM0lDdWFSX1k')],
    biogen: ['Biogén anyagok', D('0BzEwDGpfWQA7Zld1eWw3TExnU3c'), D('0BzEwDGpfWQA7c3Vfd09GXzZXRlE')],
    sejt: ['Sejtbiológia és anyagcsere', D('0BzEwDGpfWQA7T2Y2MmJ6OTNrYVk'), D('0BzEwDGpfWQA7UlpxU3lQMHcxUEE')],
    szovet: ['Szövettan', D('0BzEwDGpfWQA7Zm1VMUh1WndrSms'), D('0BzEwDGpfWQA7MldWdl9zUlpDU3M')],
    kul: ['Kültakaró', D('0BzEwDGpfWQA7dXhDQVdBbzhEcXM'), D('0BzEwDGpfWQA7X25fRnBQSGZBRGc')],
    mozg: ['Mozgás', D('0BzEwDGpfWQA7TTRaMnBaaUkwSjA'), D('0BzEwDGpfWQA7bmJBR2JfZkFfTU0')],
    tapl: ['Táplálkozás', G('1Hyuo-8kqERI_viZvh5gvw3Py6MXEcThc'), D('0BzEwDGpfWQA7WVFhZk9qN2ZKVnM')],
    legz: ['Légzés', D('0BzEwDGpfWQA7U2JsOHhKQm5lVW8'), D('0BzEwDGpfWQA7Y1QteVkyLThVc1U')],
    ker: ['Keringési és immunrendszer', G('1lgFOu06PeLUmWmnSzvFcVkS_aTr6KZnm'), D('0BzEwDGpfWQA7RGJrV1B3VWhWZkU')],
    kiv: ['Kiválasztás', D('0BzEwDGpfWQA7R0tiNk1FN2hvTHc'), D('0BzEwDGpfWQA7a1N1RmRYWVlGNEE')],
    szap: ['Szaporodás', D('0BzEwDGpfWQA7Q3JKNXZwYXRNOFk'), D('0BzEwDGpfWQA7V0JxRnlyQXhXUTA')],
    horm: ['Hormonok', D('0BzEwDGpfWQA7dGRDbWtCYzhXRUE'), D('0BzEwDGpfWQA7SjBnTDI0c2FBTFU')],
    ideg: ['Az idegi szabályozás alapjai', D('0BzEwDGpfWQA7Mk5aWjVsem0yM0k'), D('0BzEwDGpfWQA7WS1vN3QwUlJaVmM')],
    veg: ['Az idegrendszer vegetatív működése', D('0BzEwDGpfWQA7WnpfZmpieUc1clk'), D('0BzEwDGpfWQA7ZEhieVlYZkYyMms')],
    mozgato: ['Az idegrendszer mozgató működése', D('0BzEwDGpfWQA7bE5qNElTOXNmWUk'), D('0BzEwDGpfWQA7cGk1WGdkVGM1ZGs')],
    erzo: ['Az idegrendszer érzőműködése', D('0BzEwDGpfWQA7WTc0R2dHd0ZYUTQ'), D('0BzEwDGpfWQA7c2lSOUYzNGtET28')],
    gen: ['Genetika', G('1BGk94DDLzs08KOkgZ8UA-xf8_0UHXHYc'), D('0BzEwDGpfWQA7YUJxZlgyNmxGQkk')],
    popgen: ['Populációgenetika', D('0BzEwDGpfWQA7TkVtOTV3MjlpbVU'), D('0BzEwDGpfWQA7bzM3bW5IUU9tbVE')],
    evo: ['Evolúció', D('0BzEwDGpfWQA7bnVILUtLZDVzV1k'), D('0BzEwDGpfWQA7ZGJFbXhfQTkwSEU')]
  };
  /* labor- és videóelemek: [hash, felirat] */
  var LAB = {
    dns: ['#labor-3d-dns', '🧬 3D: DNS'], allati: ['#labor-3d-allati', '🔴 3D: állati sejt'], novenyi: ['#labor-3d-novenyi', '🌿 3D: növényi sejt'],
    neuron: ['#labor-3d-neuron', '⚡ 3D: idegsejt'], virus: ['#labor-3d-virus', '🦠 3D: bakteriofág'], csont: ['#labor-3d-csont', '🦴 3D: csöves csont'],
    bor: ['#labor-3d-bor', '🖐️ 3D: a bőr'], virag: ['#labor-3d-virag', '🌸 3D: a virág'], level: ['#labor-3d-level', '🍃 3D: levél-keresztmetszet'],
    ozm: ['#labor-ozmozis', '💧 Kísérlet: ozmózis'], enz: ['#labor-enzim', '🔑 Kísérlet: enzimek'], foto: ['#labor-fotoszintezis', '☀️ Kísérlet: fotoszintézis'],
    pun: ['#labor-punnett', '🫛 Kísérlet: Punnett-tábla'], pop: ['#labor-populacio', '🦊 Kísérlet: ragadozó–zsákmány'],
    par: ['#labor-parologtatas', '🌬️ Kísérlet: párologtatás'], ir: ['#labor-idegrost', '⚡ Kísérlet: ingerületvezetés'],
    test: ['#labor-test', '🧍 3D: az emberi test'], szv: ['#labor-3d-sziv', '🫀 3D: a szív'],
    vmit: ['#videok-mitozis', '🎬 Videó: mitózis'], vsziv: ['#videok-sziv', '🎬 Videó: szívciklus'], vfeh: ['#videok-feherje', '🎬 Videó: fehérjeszintézis'], ving: ['#videok-ingerulet', '🎬 Videó: ingerület']
  };
  var MAP = {
    'elet-alapjai': [['allati', 'novenyi'], ['sejt']],
    'sejt': [['allati', 'novenyi', 'ozm'], ['sejt']],
    'mikrobak': [['virus'], ['virus']],
    'szovetek': [['neuron', 'bor', 'level'], ['szovet']],
    'molekulak': [['dns', 'enz'], ['biogen']],
    'okologia-alap': [['pop'], ['okol']],
    'anyagcsere': [['enz', 'foto'], ['sejt']],
    'genetika': [['pun', 'dns', 'vmit', 'vfeh'], ['gen']],
    'bor-mozgas': [['test', 'bor', 'csont'], ['kul', 'mozg']],
    'ember-1': [['test', 'szv', 'vsziv'], ['tapl', 'legz', 'ker']],
    'ember-2': [['test', 'neuron', 'ving'], ['kiv', 'ideg', 'horm']],
    'ember-3': [['test'], ['ker', 'szap', 'erzo']],
    'elovilag': [['virag', 'level'], ['noveny', 'allat']],
    'novenytan': [['level', 'virag', 'par', 'foto'], ['noveny']],
    'biotech': [['dns', 'vfeh'], ['gen']],
    'evolucio': [['pun'], ['popgen', 'evo']],
    'okologia-e': [['pop'], ['okol']],
    'szabalyozas-e': [['par'], ['horm', 'etol']],
    'idegelettan': [['neuron', 'ir', 'ving'], ['ideg', 'veg', 'mozgato', 'erzo']]
  };
  COURSE.tracks.forEach(function (t) {
    var m = MAP[t.id]; if (!m) return;
    var h = '<h2 class="sec">📎 Kapcsolódó anyagok</h2><div class="card">';
    if (m[0].length) h += '<p style="margin-top:0"><b>🧪 Labor és videók</b></p><div class="parts">' + m[0].map(function (k) { return '<a class="btn sm" href="' + LAB[k][0] + '">' + LAB[k][1] + '</a>'; }).join('') + '</div>';
    if (m[1].length) h += '<p' + (m[0].length ? '' : ' style="margin-top:0"') + '><b>📝 Régi érettségi feladatok témakörönként (BioTéka)</b></p><ul style="margin-top:4px">' + m[1].map(function (k) { var b = BT[k]; return '<li><a href="' + b[1] + '" target="_blank" rel="noopener">' + b[0] + ' – feladatsor</a> · <a href="' + b[2] + '" target="_blank" rel="noopener">megoldások</a></li>'; }).join('') + '</ul>' +
      '<p class="mut" style="font-size:13px;margin-bottom:0">A gyűjteményt a <a href="' + BT_PAGE + '" target="_blank" rel="noopener">BioTéka</a> állította össze az Oktatási Hivatal korábbi érettségi feladataiból. A fájlok a Google Drive-on vannak, és több MB-osak is lehetnek. Ha egy link nem nyílik meg, a BioTéka oldalán az összes témakört megtalálod.</p>';
    t.extraHTML = h + '</div>';
  });
})();
