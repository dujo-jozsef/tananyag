/* Magyar-Pálya – ALAP szint */
COURSE.tracks.push(
{ id: 'irodalom-alapok', lvl: 'A', ic: '📖', t: 'Az irodalom alapjai', sub: 'Műnemek, verstan, költői képek', c1: '#2f9e44', c2: '#8ce99a',
  intro: 'Itt kezdődik minden: megtanulod, hogyan „működik” egy irodalmi szöveg. Ezekre a fogalmakra az érettségiig mindenhol szükséged lesz.',
  lessons: [
  { t: 'A három műnem', sub: 'Líra, epika, dráma', ic: '🎭',
    text: `Az irodalmi műveket három nagy csoportba, **műnembe** soroljuk. A műnem azt mutatja meg, hogyan szól hozzánk a mű.

## Líra
A líra az érzelmek és gondolatok közvetlen kifejezése. A versben egy **lírai én** beszél: elmondja, mit érez, mit gondol a világról. A líra többnyire rövid, kötött formájú (verses), de vannak prózaversek is.

## Epika
Az epika **történetet mesél el**. Van benne cselekmény, szereplők, helyszín és idő, és van egy **elbeszélő**, aki a történetet előadja. Epikus mű lehet verses (pl. Arany János: Toldi) és prózai (pl. Molnár Ferenc: A Pál utcai fiúk).

## Dráma
A drámát színpadra szánják. Nincs elbeszélő: a történet a szereplők **párbeszédein** (dialógusain) és tettein keresztül bontakozik ki. A szerző csak a **szerzői utasításokban** szól, ezek leírják a helyszínt és a mozgást.

> Kérdezd meg magadtól: ki beszél a műben? Ha egy „én” érez és gondolkodik → líra. Ha valaki elmesél egy történetet → epika. Ha a szereplők beszélnek egymással a színpadon → dráma.`,
    terms: `műnem | Az irodalmi művek három legnagyobb csoportja: líra, epika, dráma.
líra | Műnem, amely érzelmeket, gondolatokat, hangulatokat fejez ki közvetlenül, többnyire versben.
epika | Műnem, amely történetet beszél el; van cselekménye, szereplői és elbeszélője.
dráma | Színpadra szánt műnem, amelyben a cselekmény a szereplők párbeszédein keresztül bontakozik ki.
lírai én | A versben megszólaló beszélő, aki érzéseit, gondolatait közli. Nem mindig azonos a költővel.
elbeszélő | Az epikus műben a történetet előadó hang; lehet a történet szereplője (első személyű) vagy kívülálló.
dialógus | Párbeszéd; a dráma legfontosabb építőeleme.
szerzői utasítás | A drámában a szereplők szövegén kívüli, helyszínt, mozgást, hangulatot leíró rész.`,
    quiz: `Melyik műnem jellemzője a párbeszéd és a színpadra szánt forma? | dráma | líra | epika | publicisztika
Melyik műnemben van elbeszélő? | epika | líra | dráma | egyikben sem
Mi a lírai én? | a versben megszólaló beszélő | a regény főhőse | a dráma rendezője | a vers címe
Arany János Toldija melyik műnembe tartozik? | epika (verses epika) | dráma | líra | egyik sem ? A Toldi verses elbeszélés: történetet mesél el, ezért epikus mű.`,
    tf: `Az epikus mű mindig prózában íródik. | H | Van verses epika is, pl. a Toldi vagy a János vitéz.
A lírai én mindig pontosan azonos a költővel. | H | Sokszor közel áll hozzá, de a lírai én a vers beszélője, „szerepet” is játszhat.
A drámában a szerzői utasítás írja le a helyszínt és a szereplők mozgását. | I`
  },
  { t: 'Verstani alapok', sub: 'Ritmus, rím, strófa', ic: '🎵',
    text: `A vers kötött nyelvi forma: a sorok, a ritmus és a rím teszik zenéssé.

## Verssor és versszak
A vers sorokból áll, a sorok **versszakokat (strófákat)** alkotnak. A versszakok lehetnek azonos felépítésűek, de lehet a vers strófátlan is.

## Rím
A **rím** a sorvégek hangzásbeli egyezése. A rímképletet betűkkel jelöljük:
- **páros rím:** aabb
- **keresztrím:** abab
- **ölelkező rím:** abba
- **bokorrím:** aaaa (minden sor ugyanarra rímel)

## Ritmus: két nagy verselési rendszer
- **Ütemhangsúlyos (magyaros) verselés:** a sor hangsúlyos ütemekre tagolódik. Ilyen a **felező nyolcas** (4 | 4 szótag), például: „Kerek erdő | közepében”.
- **Időmértékes verselés:** a rövid és hosszú szótagok szabályos váltakozására épül (ókori görög–latin eredetű). Az alapegység a **versláb**, pl. jambus (ti-tá: ∪ –), trocheus (tá-ti: – ∪), daktilus (tá-ti-ti: – ∪ ∪), spondeus (tá-tá: – –).

> Hosszú a szótag, ha hosszú magánhangzó van benne (á, é, ó…), vagy ha a rövid magánhangzót legalább két mássalhangzó követi.`,
    terms: `rím | Két vagy több sor végének hangzásbeli egyezése.
keresztrím | Rímképlet, amelyben az első a harmadik, a második a negyedik sorral rímel: abab.
páros rím | Rímképlet, amelyben az egymást követő sorpárok rímelnek: aabb.
ölelkező rím | Rímképlet: abba – a külső sorok és a belső sorok rímelnek egymással.
versszak | Strófa; a vers sorokból álló, rendszerint ismétlődő felépítésű egysége.
ütemhangsúlyos verselés | Magyaros verselés: a sorok hangsúlyos ütemekre tagolódnak (pl. felező nyolcas).
időmértékes verselés | A rövid és hosszú szótagok szabályos váltakozására épülő ritmus; ókori eredetű.
versláb | Az időmértékes vers ritmikai alapegysége, pl. jambus, trocheus, daktilus.
jambus | Versláb: egy rövid és egy hosszú szótag (∪ –).
felező nyolcas | Nyolc szótagú, két négyes ütemre oszló magyaros sor.`,
    quiz: `Mi a rímképlete a keresztrímnek? | abab | aabb | abba | aaaa
Melyik versláb áll egy rövid és egy hosszú szótagból? | jambus | trocheus | daktilus | spondeus
Mire épül az ütemhangsúlyos verselés? | hangsúlyos ütemekre | rövid és hosszú szótagok váltakozására | rímek hiányára | betűrímekre
Mikor hosszú egy szótag az időmértékes verselésben? | ha hosszú magánhangzó van benne, vagy a rövid magánhangzót legalább két mássalhangzó követi | ha a szó első szótagja | ha hangsúlyos | ha rímel`,
    tf: `Az ölelkező rím képlete: abba. | I
A felező nyolcas sor két hatszótagos ütemből áll. | H | Két négyes ütemből (4 | 4).
Az időmértékes verselés az ókori görög–latin költészetből ered. | I`
  },
  { t: 'Költői képek és alakzatok', sub: 'Hasonlat, metafora, megszemélyesítés…', ic: '🖼️',
    text: `A költői nyelv képekkel és különleges szerkezetekkel teszi szemléletessé a gondolatot.

## Költői képek
- **Hasonlat:** két dolgot hasonlít össze, gyakran a *mint*, *akár*, *olyan* szóval. „Olyan vagy, mint egy fénylő csillag.”
- **Metafora:** azonosítás hasonlító szó nélkül. „Te vagy a csillagom.”
- **Megszemélyesítés:** élettelen dolog vagy állat emberi tulajdonságot kap. „Sír az ég.”
- **Szinesztézia:** különböző érzékterületek összekapcsolása. „Lágy fény”, „bársonyos hang”.
- **Szimbólum:** jelkép, amely egy elvont tartalmat sűrít egy konkrét képbe (pl. a kereszt, a fa mint az élet).
- **Allegória:** végigvitt, kibontott metafora vagy jelképrendszer.

## Alakzatok
- **Ismétlés:** szó vagy szerkezet visszatérése a nyomatékért.
- **Fokozás:** az egymást követő elemek erősödnek. „Szép, szebb, legszebb.”
- **Ellentét:** két szembenálló fogalom vagy kép.
- **Alliteráció:** a szókezdő hangok egyezése. „Szellő szárnyán szálló…”
- **Felsorolás** és **költői kérdés** (amelyre nem várunk választ).`,
    terms: `hasonlat | Költői kép: két dolog összehasonlítása, többnyire hasonlító szóval (mint, akár).
metafora | Költői kép: két dolog azonosítása hasonlító szó nélkül.
megszemélyesítés | Költői kép, amelyben élettelen dolog emberi tulajdonságot vagy cselekvést kap.
szinesztézia | Különböző érzékszervi benyomások összekapcsolása (pl. „meleg szín”).
szimbólum | Jelkép: konkrét kép, amely elvont, többrétegű jelentést hordoz.
allegória | Végigvitt metafora vagy jelképrendszer, amely egy egész művön át elvont jelentést fejez ki.
alliteráció | Betűrím: az egymás közelében álló szavak kezdőhangjainak egyezése.
fokozás | Alakzat, amelyben a kifejezések erőssége, jelentése egyre növekszik.
költői kérdés | Olyan kérdés, amelyre a beszélő nem vár választ; nyomatékot ad.`,
    quiz: `„Az idő pénz.” – Milyen költői kép ez? | metafora | hasonlat | megszemélyesítés | alliteráció
„Fut a felhő.” – Milyen költői kép ez? | megszemélyesítés | hasonlat | szinesztézia | fokozás
Melyik példa szinesztézia? | édes dallam | piros alma | gyors vonat | magas fa ? Az „édes” ízérzet, a „dallam” hallási élmény: két érzékterület kapcsolódik össze.
Mi a különbség a hasonlat és a metafora között? | A hasonlat hasonlító szóval összehasonlít, a metafora azonosít | Nincs különbség | A metafora mindig rímel | A hasonlat csak prózában fordulhat elő`,
    tf: `Az alliteráció a sorvégek egyezése. | H | Az alliteráció a szókezdő hangok egyezése; a sorvégek egyezése a rím.
A költői kérdésre a beszélő nem vár választ. | I
Az allegória egy végigvitt, kibontott metafora. | I`
  } ] },

{ id: 'mufajok', lvl: 'A', ic: '📚', t: 'Műfajok kisszótára', sub: 'Epikai, lírai és drámai műfajok', c1: '#e67700', c2: '#ffc078',
  intro: 'A műfaj a mű „fajtája”: meghatározza a terjedelmet, a hangnemet és a szerkezetet. Egy mű elemzését mindig a műfaj megnevezésével kezdd!',
  lessons: [
  { t: 'Epikai műfajok', sub: 'Mese, monda, novella, regény, ballada', ic: '📕',
    text: `## Népköltészeti műfajok
- **Népmese:** csodás elemekkel teli, szájhagyomány útján terjedő történet; a jó győz, a rossz bűnhődik.
- **Monda:** valós helyhez, személyhez, eseményhez kötődő, részben kitalált történet (pl. a csodaszarvas-monda).
- **Legenda:** szentek életéről, csodáiról szóló elbeszélés.

## Műköltészeti műfajok
- **Novella:** rövid prózai elbeszélés, kevés szereplővel, egy fő eseménnyel, gyakran **csattanóval** a végén.
- **Regény:** nagy terjedelmű prózai epika, sok szereplővel, több cselekményszállal, hosszabb időt átfogva.
- **Elbeszélés:** a novellánál lazább szerkezetű, hosszabb prózai mű.
- **Eposz:** nagy terjedelmű verses epika, amely egy nép vagy hős sorsdöntő tetteit mondja el, gyakran isteni beavatkozással (pl. Homérosz: Iliász, Zrínyi: Szigeti veszedelem).
- **Elbeszélő költemény:** verses epikus mű, eposzi kellékek nélkül (pl. Petőfi: János vitéz).

## A ballada
A **ballada** „dalban elmondott tragédia” (Greguss Ágost meghatározása). Mindhárom műnem jegyeit hordozza: történetet mesél (epika), erős érzelmi hatású és verses (líra), párbeszédes és drámai sűrítésű (dráma).`,
    terms: `népmese | Szájhagyományban terjedő, csodás elemekkel teli történet, amelyben a jó elnyeri jutalmát.
monda | Valós helyhez, személyhez vagy eseményhez kötődő, részben kitalált népi történet.
legenda | Szentek életéről és csodáiról szóló elbeszélés.
novella | Rövid prózai elbeszélés kevés szereplővel, egy fő eseménnyel, gyakran csattanóval.
regény | Nagy terjedelmű prózai epikus mű, sok szereplővel és cselekményszállal.
eposz | Nagy terjedelmű verses epikus mű egy nép vagy hős sorsdöntő tetteiről, isteni beavatkozással.
elbeszélő költemény | Verses epikus mű eposzi kellékek nélkül (pl. János vitéz, Toldi).
ballada | „Dalban elmondott tragédia”: rövid, verses, tragikus történet, mindhárom műnem jegyeivel.
csattanó | A novella végén álló meglepő fordulat, amely új megvilágításba helyezi a történetet.`,
    dates: `1845 | Petőfi Sándor: __János vitéz__
1846 | Arany János: __Toldi__
1907 | Molnár Ferenc: __A Pál utcai fiúk__ (könyv alakban)`,
    quiz: `Kitől származik a ballada híres meghatározása („dalban elmondott tragédia”)? | Greguss Ágost | Arany János | Petőfi Sándor | Kölcsey Ferenc
Melyik műfaj jellemzője a csattanó? | novella | eposz | óda | himnusz
Melyik mű elbeszélő költemény? | Petőfi Sándor: János vitéz | Molnár Ferenc: A Pál utcai fiúk | Kölcsey: Himnusz | Arany: A walesi bárdok
Miben különbözik a monda a népmesétől? | A monda valós helyhez, személyhez, eseményhez kötődik | A monda mindig verses | A mondában nincs szereplő | A monda mindig vidám`,
    tf: `A regény rövid, egyetlen eseményre épülő prózai mű. | H | Ez a novella; a regény nagy terjedelmű, több cselekményszálú.
A ballada a líra, az epika és a dráma jegyeit is magában hordozza. | I
A legenda szentek életéről szól. | I`
  },
  { t: 'Lírai műfajok', sub: 'Dal, óda, himnusz, elégia, epigramma', ic: '📗',
    text: `A lírai műfajokat elsősorban a **hangnem** és a téma különbözteti meg.

- **Dal:** rövid, egyszerű, zenei hatású vers, egy érzés kifejezése (népdal és műdal).
- **Óda:** emelkedett hangú, magasztos tárgyról (haza, szabadság, eszme) szóló vers.
- **Himnusz:** istenséghez szóló, magasztaló vagy könyörgő ének (pl. Kölcsey Ferenc: Himnusz).
- **Elégia:** szomorú, borongós, mérlegelő hangvételű vers valaminek az elvesztéséről, az elmúlásról.
- **Epigramma:** rövid, tömör, csattanóval záruló vers; ókori formája a **disztichon** (egy hexameter + egy pentameter).
- **Ars poetica:** a költészetről, a költő szerepéről szóló vers.
- **Rapszódia:** szenvedélyes, csapongó hangulatú, váltakozó érzelmeket kifejező vers.
- **Életkép:** a mindennapi élet egy jelenetét megörökítő vers (pl. Arany János: Családi kör).

> Ha emelkedett és lelkes → óda; ha szomorú, gyászoló → elégia; ha istenhez szól → himnusz; ha rövid és csattanós → epigramma.`,
    terms: `dal | Rövid, egyszerű szerkezetű, zenei hatású lírai műfaj, egy érzés kifejezése.
óda | Emelkedett, ünnepélyes hangú vers magasztos tárgyról.
himnusz | Istenséghez szóló dicsőítő vagy könyörgő ének.
elégia | Szomorú, mérlegelő hangvételű vers veszteségről, elmúlásról.
epigramma | Rövid, tömör, gyakran csattanóval záruló vers.
disztichon | Kétsoros versszak: egy hexameter és egy pentameter (az epigramma klasszikus formája).
ars poetica | A költészetről, a költő hivatásáról szóló vers.
életkép | A hétköznapi élet egy jelenetét bemutató vers.
rapszódia | Szenvedélyes, csapongó, váltakozó érzelmű vers.`,
    dates: `1823 | Kölcsey Ferenc: __Himnusz__
1851 | Arany János: __Családi kör__`,
    quiz: `Milyen műfaj Kölcsey Ferenc Himnusza? | himnusz | elégia | ballada | epigramma
Melyik műfaj szól a költészetről és a költő szerepéről? | ars poetica | életkép | dal | legenda
Milyen hangulat jellemző az elégiára? | szomorú, mérlegelő | vidám, játékos | gúnyos | harcias
Mi a disztichon? | egy hexameter és egy pentameter sorpár | négysoros, keresztrímes versszak | rímtelen sor | hatsoros strófa`,
    tf: `Az óda emelkedett hangú, magasztos tárgyú vers. | I
Az epigramma hosszú, sokversszakos költemény. | H | Az epigramma rövid és tömör.
Arany János Családi kör című verse életkép. | I`
  },
  { t: 'Drámai műfajok', sub: 'Tragédia, komédia, dráma', ic: '📘',
    text: `## A dráma szerkezete
A klasszikus dráma cselekménye öt egységre bontható:
- **expozíció** (bevezetés): megismerjük a szereplőket és a helyzetet;
- **bonyodalom**: elindul a konfliktus;
- **kibontakozás**: a konfliktus kiéleződik;
- **tetőpont**: a feszültség csúcsa;
- **megoldás** (tragédiában: katasztrófa).

A dráma szövege **felvonásokra** és **jelenetekre** tagolódik. A jelenet akkor változik, amikor egy szereplő belép vagy kimegy.

## Műfajok
- **Tragédia:** a főhős értékes, nagy formátumú ember, aki összeütközésbe kerül a világgal, és elbukik (pl. Szophoklész: Antigoné, Shakespeare: Rómeó és Júlia).
- **Komédia (vígjáték):** a hibák, gyengeségek nevetségessé tétele; boldog vég (pl. Molière: A fösvény).
- **Dráma (színmű):** a tragédia és a komédia közötti, „polgári” műfaj, komoly téma, de nem feltétlenül tragikus vég.

> A **konfliktus** (összeütközés) a dráma motorja: két akarat, érték vagy erő ütközik.`,
    terms: `tragédia | Drámai műfaj, amelyben az értékes főhős összeütközésbe kerül a világgal, és elbukik.
komédia | Vígjáték; a hibákat nevetségessé tevő, boldog véget érő drámai műfaj.
konfliktus | Összeütközés; a dráma mozgatója, két akarat vagy érték ütközése.
expozíció | A dráma bevezető része, amely bemutatja a szereplőket és a helyzetet.
tetőpont | A drámai cselekmény legfeszültebb pontja.
katasztrófa | A tragédia megoldása: a főhős bukása.
felvonás | A dráma nagyobb szerkezeti egysége.
monológ | Egy szereplő hosszabb, magában vagy a közönséghez mondott beszéde.`,
    quiz: `Mi a tragédia megoldásának neve? | katasztrófa | expozíció | bonyodalom | csattanó
Melyik mű komédia? | Molière: A fösvény | Szophoklész: Antigoné | Shakespeare: Hamlet | Katona József: Bánk bán
Mi a dráma bevezető részének neve? | expozíció | tetőpont | megoldás | epilógus
Mi a monológ? | egy szereplő hosszabb, önálló beszéde | két szereplő párbeszéde | a szerzői utasítás | a dráma címe`,
    tf: `A tragédia főhőse jelentéktelen, értéktelen ember. | H | A tragikus hős értékes, nagy formátumú ember.
A konfliktus a dráma mozgatója. | I
A komédia mindig a főhős halálával végződik. | H`
  } ] },

{ id: 'nyelvtan-alapok', lvl: 'A', ic: '🧩', t: 'Nyelvtan alapjai', sub: 'Hangtan, szófajok, mondatrészek', c1: '#1971c2', c2: '#74c0fc',
  intro: 'A nyelvtan a nyelv „szerkezeti rajza”. Az érettségi szövegértési-nyelvi feladatsorában és a szóbelin is visszatér.',
  lessons: [
  { t: 'Hangtan', sub: 'Magánhangzók, mássalhangzók, hangtörvények', ic: '🔊',
    text: `A magyar nyelvben **14 magánhangzó** és **25 mássalhangzó** van.

## Magánhangzók
- **Hangrend:** magas (e, é, i, í, ö, ő, ü, ű) és mély (a, á, o, ó, u, ú) magánhangzók. A magyar szavak többsége hangrendileg illeszkedik: a toldalék alkalmazkodik a tőhöz (ház**ban**, kert**ben**) – ez a **hangrendi illeszkedés**.
- Időtartam szerint rövid és hosszú párok: a–á, e–é, i–í, o–ó, ö–ő, u–ú, ü–ű.

## Mássalhangzók
- **Zöngés–zöngétlen párok:** b–p, d–t, g–k, v–f, z–sz, zs–s, dz–c, dzs–cs.
- A szavak határán a mássalhangzók egymásra hatnak – ezek a **hangtörvények**:
- **Részleges hasonulás zöngésség szerint:** *vasgolyó* → [vazsgolyó]; *népdal* → [nébdal].
- **Teljes hasonulás:** *egészség* → [egésség]; *anyja* → [annya].
- **Összeolvadás:** két hang egy harmadikká olvad: *látja* → [láttya]; *szabadság* → [szabaccság].
- **Rövidülés:** a hosszú mássalhangzó mássalhangzó mellett röviden hangzik: *jobbra* → [jobra].
- **Kiesés:** *mindnyájan* → [minnyájan].

> A helyesírás többnyire **nem** követi ezeket a változásokat: azt írjuk, hogy *látja*, nem azt, hogy *láttya* – ez a szóelemző írásmód.`,
    terms: `hangrendi illeszkedés | A toldalék magánhangzója igazodik a szótő magas vagy mély hangrendjéhez (házban – kertben).
zöngésség szerinti részleges hasonulás | Egymás mellett álló mássalhangzók közül az egyik zöngéssé vagy zöngétlenné válik a másik hatására.
teljes hasonulás | Egy mássalhangzó teljesen azonossá válik a szomszédjával (egészség → [egésség]).
összeolvadás | Két mássalhangzó egy harmadik, hosszú mássalhangzóvá olvad össze (látja → [láttya]).
zöngés mássalhangzó | A hangszalagok rezgésével képzett mássalhangzó (pl. b, d, g, z).
magas hangrendű szó | Csak magas magánhangzókat tartalmazó szó (pl. kert, tűz).`,
    quiz: `Hány magánhangzó van a magyar nyelvben? | 14 | 7 | 25 | 10
Melyik hangtörvény érvényesül a „látja” [láttya] kiejtésében? | összeolvadás | rövidülés | hangrendi illeszkedés | kiesés
Melyik a zöngés párja a „p” hangnak? | b | t | k | f
„Népdal” → [nébdal]. Mi történik? | részleges hasonulás zöngésség szerint | teljes hasonulás | összeolvadás | kiesés`,
    tf: `A magyar helyesírás a kiejtésbeli hasonulásokat mindig jelöli. | H | A szóelemzés elve szerint a szóelemeket eredeti alakjukban írjuk (pl. látja).
A „kertben” szóban a toldalék a tő magas hangrendjéhez igazodik. | I
A magyar nyelvben 25 mássalhangzó van. | I`
  },
  { t: 'Szófajok', sub: 'Alapszófajok, viszonyszók, mondatszók', ic: '🏷️',
    text: `A szavakat jelentésük, mondatbeli szerepük és toldalékolhatóságuk alapján **szófajokba** soroljuk.

## Alapszófajok
- **Ige:** cselekvést, történést, létezést fejez ki (*fut, esik, van*).
- **Főnév:** élőlény, tárgy, fogalom neve (*kutya, asztal, szeretet*). Fajtái: köznév és tulajdonnév.
- **Melléknév:** tulajdonságot fejez ki (*szép, piros*).
- **Számnév:** mennyiséget, sorrendet jelöl (*öt, ötödik, sok*).
- **Határozószó:** a cselekvés körülményét jelöli (*itt, holnap, gyorsan*).
- **Névmás:** más szavak helyett áll (*én, ez, ki, valaki, senki*).
- **Igenevek:** az ige és más szófajok tulajdonságait egyesítik: **főnévi igenév** (*futni*), **melléknévi igenév** (*futó, futott, futandó*), **határozói igenév** (*futva, futván*).

## Viszonyszók
Nem önálló jelentésűek, mondatbeli viszonyokat fejeznek ki: **névelő** (a, az, egy), **névutó** (alatt, mellett), **kötőszó** (és, de, mert), **segédige** (fog, lesz), **igekötő** (meg, el, ki), **módosítószó** (talán, bizony).

## Mondatszók
Önmagukban is mondatértékűek: az **indulatszók** (*jaj, hű, nosza, kukurikú*), valamint az *igen, nem, persze* típusú szavak.`,
    terms: `ige | Cselekvést, történést vagy létezést kifejező alapszófaj.
főnév | Élőlények, tárgyak, fogalmak nevét kifejező szófaj.
melléknév | Tulajdonságot kifejező szófaj.
névmás | Más szófajú szavak helyett álló, rájuk utaló szó (én, ez, ki).
főnévi igenév | Az ige -ni képzős alakja, főnévi tulajdonságokkal (futni).
melléknévi igenév | Az ige melléknévszerű alakja: folyamatos (-ó, -ő), befejezett (-t, -tt), beálló (-andó, -endő).
határozói igenév | Az ige -va, -ve, -ván, -vén képzős alakja (futva).
névutó | A főnév után álló, viszonyt kifejező viszonyszó (alatt, mellett, után).
kötőszó | Mondatrészeket vagy tagmondatokat összekapcsoló viszonyszó (és, de, mert).
indulatszó | Érzelmet, akaratot kifejező mondatszó (jaj, hű, nosza).`,
    quiz: `Milyen szófaj a „holnap”? | határozószó | főnév | ige | névutó
Milyen szófaj az „olvasott” a „az olvasott könyv” szerkezetben? | melléknévi igenév | ige | főnév | határozói igenév
Melyik viszonyszó? | mellett | asztal | szép | fut
Milyen szófaj a „valaki”? | névmás | főnév | számnév | határozószó`,
    tf: `A „futva” határozói igenév. | I
A névelő alapszófaj. | H | A névelő viszonyszó.
Az indulatszó mondatszó. | I`
  },
  { t: 'Mondatrészek', sub: 'Alany, állítmány, tárgy, határozó, jelző', ic: '🧱',
    text: `A mondat szavai **szintagmákba** (szószerkezetekbe) kapcsolódnak, és mondatrészi szerepet töltenek be.

## Fő mondatrészek
- **Állítmány:** azt fejezi ki, mit állítunk az alanyról. Kérdése: *mit csinál? mi történik vele? milyen? mi?* (*A kutya **ugat**.*)
- **Alany:** akiről/amiről az állítmány szól. Kérdése: *ki? mi?* (***A kutya** ugat.*)
Az alany és az állítmány **számban és személyben egyeztetődik** – ez a **hozzárendelő szintagma**.

## Bővítmények
- **Tárgy:** a cselekvés tárgya. Kérdése: *kit? mit?* Jele többnyire a **-t** (*Olvasok egy **könyvet**.*)
- **Határozó:** a cselekvés körülménye – hely (*hol? honnan? hová?*), idő (*mikor?*), mód (*hogyan?*), ok (*miért?*), cél (*mi célból?*), eszköz (*mivel?*) stb.
- **Jelző:** a főnév (vagy főnévi szó) bővítménye:
- **minőségjelző:** *milyen?* (*piros alma*)
- **mennyiségjelző:** *hány? mennyi?* (*három alma*)
- **birtokos jelző:** *kinek a…?* (*Péter almája*)
- **értelmező jelző:** utólag pontosítja a jelzett szót (*Péter, a barátom, …*)

> Mondatelemzésnél mindig az **állítmánnyal** kezdd, aztán keresd meg hozzá az alanyt!`,
    terms: `állítmány | A mondat fő része, amely az alanyról állít valamit (mit csinál? milyen? mi?).
alany | Az a személy vagy dolog, akiről/amiről az állítmány szól (ki? mi?).
tárgy | A cselekvés tárgyát jelölő mondatrész (kit? mit?), jele többnyire -t.
határozó | A cselekvés körülményét (hely, idő, mód, ok, cél…) kifejező mondatrész.
minőségjelző | A főnév tulajdonságát kifejező jelző (milyen? melyik?).
birtokos jelző | A birtokost megnevező jelző (kinek a…? minek a…?).
értelmező jelző | A jelzett szót utólag pontosító, ugyanabban a mondatrészi szerepben álló jelző.
szintagma | Két vagy több szóból álló szószerkezet a mondatban.
hozzárendelő szintagma | Az alany és az állítmány kapcsolata; számban és személyben egyeztetődnek.`,
    quiz: `„A macska alszik a kanapén.” – Mi az állítmány? | alszik | macska | kanapén | a
„Péter almája piros.” – Milyen jelző a „Péter”? | birtokos jelző | minőségjelző | mennyiségjelző | értelmező jelző
Mi a tárgy kérdése? | kit? mit? | ki? mi? | hol? | milyen?
„Holnap moziba megyünk.” – Milyen határozó a „holnap”? | időhatározó | helyhatározó | módhatározó | okhatározó`,
    tf: `Az alany és az állítmány számban és személyben egyeztetődik. | I
A „három” a „három alma” szerkezetben minőségjelző. | H | Mennyiségjelző (hány?).
A mondatelemzést érdemes az állítmánnyal kezdeni. | I`
  } ] },

{ id: 'helyesiras', lvl: 'A', ic: '✍️', t: 'Helyesírás és szövegalkotás', sub: 'Az írás szabályai és a jó fogalmazás', c1: '#c2255c', c2: '#faa2c1',
  intro: 'A helyesírás és a jól felépített szöveg minden írásbeli vizsgán pontot ér – vagy pontot veszít.',
  lessons: [
  { t: 'A helyesírás alapelvei', sub: 'Kiejtés, szóelemzés, hagyomány, egyszerűsítés', ic: '📏',
    text: `A magyar helyesírás **négy alapelvre** épül:

- **A kiejtés elve:** a szavak többségét úgy írjuk, ahogy (köznyelvi kiejtéssel) ejtjük: *ablak, kenyér*.
- **A szóelemzés elve:** a toldalékos és összetett szavakban az elemeket eredeti alakjukban írjuk, akkor is, ha a kiejtés eltér: *látja* (nem: láttya), *egészség* (nem: egésség).
- **A hagyomány elve:** egyes szavakat – főleg régi családneveket – hagyományos írásmóddal írunk: *Kossuth, Széchenyi, Batthyány, Deák*; ide tartozik a *ly* is (*folyó, hely*).
- **Az egyszerűsítés elve:** ha egy kettőzött mássalhangzóra végződő szóhoz ugyanazzal a mássalhangzóval kezdődő toldalék járul, csak két betűt írunk: *toll + val* → *tollal*; *sakk + kör* → *sakkör*. A kettős betűket kettőzve csak az elsőt kettőzzük: *sz + sz* → *ssz* (*asszony*).

## Gyakori hibák
- **ly vagy j?** Nincs biztos szabály – meg kell tanulni, és a szótár segít: *gólya, folyó, hely, súly* – de *fej, baj, száj*.
- **Egybeírás – különírás:** ha a két szó együtt új jelentést kap, egybeírjuk: *melegház* (üvegház a növényeknek) – de *meleg ház* (egy jól fűtött ház).
- **Nagybetű:** tulajdonnevek, mondat eleje; földrajzi nevek (*Balaton*, *Duna-kanyar*).`,
    terms: `kiejtés elve | A szavakat úgy írjuk, ahogy köznyelvi kiejtéssel ejtjük.
szóelemzés elve | A szóelemeket (tő, toldalék) eredeti alakjukban írjuk, a kiejtésbeli változásoktól függetlenül.
hagyomány elve | Bizonyos szavakat, főleg régi családneveket, hagyományos írásmóddal írunk (Kossuth, Széchenyi).
egyszerűsítés elve | Három azonos mássalhangzó helyett kettőt írunk (tollal, sakkör); a kettős betűknél csak az elsőt kettőzzük (asszony).
szóelemzés | A szó részekre bontása: szótő, képző, jel, rag.`,
    quiz: `Melyik elv érvényesül a „Széchenyi” írásmódjában? | a hagyomány elve | a kiejtés elve | az egyszerűsítés elve | a szóelemzés elve
Melyik elv érvényesül a „tollal” szóban? | az egyszerűsítés elve | a hagyomány elve | a kiejtés elve | egyik sem
Melyik a helyes írásmód? | egészség | egésség | egészsség | egésszég
Melyik szót írjuk ly-nal? | gólya | fej | baj | száj`,
    tf: `A „látja” írásmódja a szóelemzés elvét követi. | I
Az „asszony” szóban a két kettős betű közül mindkettőt teljesen kiírjuk: „szsz”. | H | Az egyszerűsítés elve szerint: ssz.
A „ly” használatára nincs mindig érvényes kiejtési szabály, ezért meg kell tanulni. | I`
  },
  { t: 'A szöveg felépítése', sub: 'Bevezetés, tárgyalás, befejezés, vázlat', ic: '🏗️',
    text: `Egy jó fogalmazás nem egyszerűen sok mondat egymás után: **szerkezete** van.

## A klasszikus háromrészes szerkezet
- **Bevezetés:** felkelti az érdeklődést, megnevezi a témát. Rövid (a szöveg kb. 10–15%-a).
- **Tárgyalás:** a téma kifejtése, a legterjedelmesebb rész. Minden új gondolat **új bekezdésbe** kerül.
- **Befejezés:** összegzés, következtetés, esetleg kitekintés. Ne új témát kezdj benne!

## A vázlat
Írás előtt készíts **vázlatot**: címszavakban rögzítsd a fő gondolatokat és sorrendjüket. A vázlat megakadályozza, hogy elkalandozz vagy ismételd magad.

## Kohézió – a szöveg összetartása
A mondatoknak kapcsolódniuk kell egymáshoz:
- **névmásokkal** (*ő, ez, az*),
- **kötőszavakkal** (*ezért, ugyanakkor, ráadásul, végül*),
- **szinonimákkal** – hogy ne ismételd ugyanazt a szót.

> Ellenőrző kérdés: ha minden bekezdésednek adnál egy címet, kirajzolódna belőlük a gondolatmeneted?`,
    terms: `bevezetés | A szöveg első része: felkelti az érdeklődést és megnevezi a témát.
tárgyalás | A szöveg fő része, amelyben a témát kifejtjük, bekezdésekre tagolva.
befejezés | A szöveg záró része: összegzés, következtetés.
vázlat | Írás előtt készített, címszavas terv a szöveg gondolatmenetéről.
bekezdés | A szöveg egy gondolati egysége, új sorban kezdődik.
kohézió | A szöveg mondatainak összetartó kapcsolata (névmások, kötőszók, szinonimák révén).`,
    quiz: `Melyik a szöveg legterjedelmesebb része? | tárgyalás | bevezetés | befejezés | cím
Mire való a vázlat? | a gondolatmenet megtervezésére írás előtt | a helyesírás ellenőrzésére | a szavak megszámolására | a cím kitalálására
Mi a kohézió? | a mondatok összetartó kapcsolata | a szöveg hossza | a helyesírási hibák száma | a bekezdések hiánya
Mikor kezdj új bekezdést? | amikor új gondolat következik | minden mondat után | csak a szöveg végén | soha`,
    tf: `A befejezésben érdemes új témát kezdeni. | H | A befejezés összegez, nem nyit új témát.
A szinonimák segítenek elkerülni a szóismétlést. | I
A bevezetés a szöveg leghosszabb része. | H`
  },
  { t: 'Érvelés', sub: 'Tézis, érv, cáfolat', ic: '⚖️',
    text: `Az érettségin és a mindennapokban is gyakran kell meggyőzni valakit. Ehhez **érvelni** kell.

## Az érvelés elemei
- **Tézis (állítás):** amit bizonyítani szeretnél. Legyen egyértelmű! (*„Szerintem a diákoknak érdemes napi fél órát olvasniuk.”*)
- **Érv:** az indoklás, amely alátámasztja a tézist (*„…mert az olvasás fejleszti a szókincset és a koncentrációt.”*)
- **Bizonyíték / példa:** tény, adat, tapasztalat, irodalmi példa, amely az érvet hihetővé teszi.
- **Következtetés:** a tézis megerősítése az érvek alapján.

## Ellenérv és cáfolat
Meggyőzőbb vagy, ha számolsz az ellenvéleménnyel: megfogalmazod az **ellenérvet**, majd **cáfolod** (*„Sokan mondják, hogy nincs idő olvasni. Csakhogy…”*).

## Az érvelő szöveg felépítése
1. bevezetés – tézis; 2. érvek példákkal (érvenként egy bekezdés); 3. ellenérv és cáfolat; 4. összegzés.

> Gyenge érv: „Mindenki tudja, hogy…” – ez nem bizonyít semmit. Erős érv: konkrét példa, tapasztalat, adat.`,
    terms: `tézis | Az érvelés központi állítása, amelyet bizonyítani akarunk.
érv | Az állítást alátámasztó indoklás.
cáfolat | Az ellenérv megalapozott visszautasítása.
ellenérv | A tézissel szemben felhozható érv.
következtetés | Az érvelés lezárása: az érvekből levont összegző állítás.
retorika | A szónoklás, meggyőzés tudománya és művészete.`,
    quiz: `Mi a tézis? | az érvelés központi állítása | egy ellenérv | egy példa | a szöveg címe
Mit nevezünk cáfolatnak? | az ellenérv megalapozott visszautasítását | a tézis megismétlését | a bevezetést | egy idézetet
Melyik a legerősebb érv-alátámasztás? | konkrét példa vagy tapasztalat | „mindenki tudja” | „szerintem így van” | a hangos kijelentés
Mi a retorika? | a meggyőző beszéd tudománya | a verstan | a nyelvtörténet | a helyesírás`,
    tf: `Az érvelő szövegben hasznos az ellenvélemény megemlítése és cáfolata. | I
A tézis legyen minél homályosabb, hogy ne lehessen vitatni. | H
Minden érvet érdemes külön bekezdésben kifejteni. | I`
  } ] },

{ id: 'okor-biblia', lvl: 'A', ic: '🏛️', t: 'Ókor és Biblia', sub: 'Az európai irodalom gyökerei', c1: '#5f3dc4', c2: '#b197fc',
  intro: 'Az európai irodalom két forrásból táplálkozik: az ókori görög–római kultúrából és a Bibliából. Későbbi szerzőink is folyton visszanyúlnak hozzájuk.',
  lessons: [
  { t: 'Homérosz és a görög mitológia', sub: 'Iliász, Odüsszeia, eposzi kellékek', ic: '⚓',
    text: `A **görög mitológia** az istenekről és hősökről szóló történetek összessége. Az istenek az Olümposzon laknak: **Zeusz** a főisten, **Héra** a felesége, **Pallasz Athéné** a bölcsesség, **Poszeidón** a tenger, **Aphrodité** a szerelem istene.

## Homérosz eposzai
A hagyomány szerint **Homérosz**, a vak dalnok (Kr. e. 8. század) szerezte a két legrégibb európai eposzt:
- **Iliász:** a trójai háború egy rövid szakasza – **Akhilleusz haragja** és annak következményei.
- **Odüsszeia:** **Odüsszeusz** tíz évig tartó hazatérése Trójából Ithakába, hűséges feleségéhez, Pénelopéhoz.

## Eposzi kellékek
- **invokáció:** segélykérés a Múzsához a mű elején;
- **propozíció:** a téma megjelölése;
- **in medias res:** a cselekmény „a dolgok közepén” kezdődik;
- **enumeráció:** a seregek felsorolása;
- **isteni beavatkozás (deus ex machina)** az emberek sorsába;
- **állandó jelzők:** „gyorslábú Akhilleusz”, „leleményes Odüsszeusz”.

Az eposzok **hexameterben** íródtak (hat verslábból álló időmértékes sor).`,
    terms: `mitológia | Egy nép isteneiről, hőseiről, a világ keletkezéséről szóló történetek összessége.
Iliász | Homérosz eposza a trójai háborúról, Akhilleusz haragjáról.
Odüsszeia | Homérosz eposza Odüsszeusz hazatéréséről.
invokáció | Eposzi kellék: segélykérés a Múzsához.
in medias res | Eposzi kellék: a cselekmény a történet közepén kezdődik.
állandó jelző | Egy szereplőhöz mindig hozzákapcsolt díszítő jelző (gyorslábú Akhilleusz).
hexameter | Hat verslábból álló időmértékes verssor, az eposzok sorfajtája.
enumeráció | Eposzi kellék: a hősök, seregek felsorolása.`,
    dates: `Kr. e. 8. század | Homérosz eposzai (Iliász, Odüsszeia) – a hagyomány szerint`,
    quiz: `Kinek a haragjáról szól az Iliász? | Akhilleusz | Odüsszeusz | Zeusz | Hektór
Ki Odüsszeusz hűséges felesége? | Pénelopé | Héra | Helené | Antigoné
Mi az invokáció? | segélykérés a Múzsához | a seregek felsorolása | a téma megjelölése | a hős halála
Milyen verssorban íródtak Homérosz eposzai? | hexameterben | felező nyolcasban | szonettben | szabadversben`,
    tf: `Az Odüsszeia Odüsszeusz hazatéréséről szól Trójából Ithakába. | I
Az „in medias res” azt jelenti, hogy a történet a hős születésével kezdődik. | H | A dolgok közepén kezdődik.
Zeusz a görög főisten. | I`
  },
  { t: 'A görög dráma: Antigoné', sub: 'Szophoklész tragédiája', ic: '🎭',
    text: `Az ókori görög dráma **Dionüszosz** isten ünnepeiből született; Athénban szabadtéri színházakban adták elő. A szereplők álarcot viseltek, és fontos szerepe volt a **kórusnak**.

## Szophoklész: Antigoné (Kr. e. 442 körül)
Thébában testvérharc dúl: Oidipusz fiai, **Eteoklész** és **Polüneikész** megölik egymást. Az új király, **Kreón** elrendeli, hogy Eteoklészt tisztességgel temessék el, Polüneikészt, a „hazaárulót” viszont hagyják temetetlenül – aki eltemeti, halállal lakol.

**Antigoné**, a testvérük, szembeszegül a paranccsal: szerinte az istenek íratlan törvénye előbbre való az emberi rendeletnél. Eltemeti a bátyját, Kreón pedig élve befalaztatja egy sziklasírba. Antigoné ott felköti magát; Kreón fia, **Haimón** (Antigoné jegyese) is öngyilkos lesz, majd Kreón felesége is. Kreón magára marad.

## A konfliktus
- **Antigoné:** az isteni törvény, a családi szeretet és a lelkiismeret képviselője.
- **Kreón:** az állami rend, a király törvénye képviselője.
Mindkét félnek van igazsága – ettől igazán tragikus a mű.

> Antigoné híres mondata: „Gyűlölni nem, szeretni jöttem én.” (Trencsényi-Waldapfel Imre fordításában)`,
    terms: `kórus | Az ókori görög drámában énekelve, táncolva megszólaló csoport, amely kommentálja a cselekményt.
Antigoné | Szophoklész tragédiájának hősnője, aki az isteni törvényre hivatkozva eltemeti bátyját.
Kreón | Théba királya az Antigonéban, az emberi-állami törvény képviselője.
tragikus vétség | A hős tévedése vagy hibája, amely bukásához vezet.
katarzis | Lelki megtisztulás, amelyet a tragédia a nézőben kivált.
Dionüszosz | A bor és a mámor istene; az ő ünnepeiből született a görög dráma.`,
    dates: `Kr. e. 442 körül | Szophoklész: __Antigoné__ bemutatása`,
    quiz: `Kit nem engedett eltemetni Kreón? | Polüneikészt | Eteoklészt | Haimónt | Oidipuszt
Mire hivatkozik Antigoné? | az istenek íratlan törvényére | a király rendeletére | a nép akaratára | a szerelemre
Ki Haimón? | Kreón fia, Antigoné jegyese | Antigoné bátyja | a kórus vezetője | Théba jósa
Mi a katarzis? | a tragédia keltette lelki megtisztulás | a dráma első jelenete | a kórus éneke | egy görög isten`,
    tf: `Az Antigoné végén Kreón győztesen és boldogan ünnepel. | H | Kreón elveszíti fiát és feleségét, magára marad.
A görög dráma Dionüszosz ünnepeiből született. | I
A tragédiában mindkét szembenálló félnek lehet igazsága. | I`
  },
  { t: 'A Biblia', sub: 'Ószövetség, Újszövetség, hatása az irodalomra', ic: '📜',
    text: `A **Biblia** (görögül: könyvek) a zsidó és a keresztény vallás szent könyve, az európai kultúra egyik alapja.

## Két nagy rész
- **Ószövetség:** eredetileg héberül (kisebb részben arámul) íródott. Részei: a teremtéstörténet (**Genezis**: Ádám és Éva, a bűnbeesés, Káin és Ábel, a vízözön és Noé), Mózes könyvei, a **zsoltárok** (Istenhez szóló énekek), a próféták könyvei, Jónás könyve.
- **Újszövetség:** görögül íródott; a négy **evangélium** (Máté, Márk, Lukács, János) Jézus életéről, tanításáról, haláláról és feltámadásáról szól. Jézus gyakran **példázatokban** tanított (pl. a tékozló fiú, az irgalmas szamaritánus).

## Hatása
A magyar irodalom számtalan bibliai témát dolgozott fel: **Babits Mihály: Jónás könyve**, Ady Endre istenes versei. Az első teljes magyar Bibliát **Károli Gáspár** adta ki **1590-ben** Vizsolyban.

> Sok szólásunk bibliai eredetű: „Kálváriát jár”, „Júdás-csók”, „tamáskodik”, „pilátusi kézmosás”.`,
    terms: `Biblia | A zsidó és keresztény vallás szent könyve; Ó- és Újszövetségből áll.
Ószövetség | A Biblia első része, a világ teremtésétől a próféták koráig.
Újszövetség | A Biblia második része: evangéliumok, levelek, Jelenések könyve.
evangélium | „Jó hír”; Jézus életét és tanítását elbeszélő újszövetségi könyv (Máté, Márk, Lukács, János).
zsoltár | Istenhez szóló ének, imádság a Zsoltárok könyvéből.
példázat | Jézus tanító célú, jelképes története (parabola), pl. a tékozló fiú.
Genezis | Mózes első könyve, a teremtéstörténet.`,
    dates: `1590 | Károli Gáspár: __Vizsolyi Biblia__, az első teljes magyar bibliafordítás`,
    quiz: `Melyik nyelven íródott eredetileg az Újszövetség? | görögül | héberül | latinul | arámul
Ki adta ki az első teljes magyar Bibliát? | Károli Gáspár | Heltai Gáspár | Pázmány Péter | Balassi Bálint
Mi a példázat? | Jézus tanító célú, jelképes története | egy zsoltár | egy próféta neve | a teremtés első napja
Melyik magyar mű dolgoz fel bibliai történetet? | Babits Mihály: Jónás könyve | Petőfi: János vitéz | Arany: Toldi | Kölcsey: Himnusz`,
    tf: `A négy evangélium Máté, Márk, Lukács és János nevéhez kötődik. | I
A Genezis az Újszövetség része. | H | Az Ószövetség első könyve.
A Vizsolyi Biblia 1590-ben jelent meg. | I`
  } ] }
);
