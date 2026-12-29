window.TANANYAG = {
 "ev": 9,
 "cim": "Digitális kultúra 9. évfolyam",
 "leiras": "Szövegtől a saját weblapig és az első Python-programokig: olvasd el, próbáld ki, oldd meg!",
 "fejezetek": [
  {
   "cim": "Szövegszerkesztés",
   "leckek": [
    {
     "id": "gpelskijellshelyesrs7-10",
     "cim": "Gépelés, kijelölés, helyesírás",
     "o": "7–10",
     "cel": [
      "helyesen gépelsz be egy szöveget, fölösleges szóközök és Enterek nélkül",
      "gyorsan kijelölsz egy szót, sort vagy a teljes szöveget",
      "tudod, mire jók a nem nyomtatható karakterek",
      "gyakorlószöveget állítasz elő, és billentyűvel is kijelölsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "Gutenberg az 1400-as években mozgatható fémbetűkkel nyomtatott. A szövegszerkesztő ugyanezt az ötletet viszi tovább: a szöveg betűkből, bekezdésekből és oldalakból épül fel, és mindegyiket külön lehet formázni. Mindegy, hogy Wordöt, LibreOffice Writert vagy Google Dokumentumokat használsz: az elv ugyanaz."
      },
      {
       "t": "h",
       "s": "A gépelés szabályai"
      },
      {
       "t": "ul",
       "s": [
        "A szavak között **egy** szóköz van.",
        "Vessző, pont, kérdőjel **elé nem** teszünk szóközt, utána igen.",
        "A zárójel és az idézőjel hozzátapad ahhoz, amit közrefog: (így), „így”.",
        "**Entert csak bekezdés végén** nyomunk. A sor végén a program magától új sort kezd.",
        "Új sor ugyanabban a bekezdésben: Shift + Enter. Új oldal: Ctrl + Enter."
       ]
      },
      {
       "t": "h",
       "s": "Nem nyomtatható karakterek"
      },
      {
       "t": "p",
       "s": "A ¶ gombbal láthatóvá válik a szóköz (·), a bekezdés vége (¶) és a tabulátor (→). Ezek nem nyomtatódnak ki, de megmutatják, hogyan készült a szöveg. Ha egy dokumentum szétesik, először ezt kapcsold be!"
      },
      {
       "t": "h",
       "s": "Kijelölés és gyorsbillentyűk"
      },
      {
       "t": "tab",
       "s": [
        [
         "Mit szeretnél?",
         "Hogyan?"
        ],
        [
         "egy szó",
         "dupla kattintás"
        ],
        [
         "egy bekezdés",
         "tripla kattintás"
        ],
        [
         "minden",
         "Ctrl + A"
        ],
        [
         "másolás, kivágás, beillesztés",
         "Ctrl + C, Ctrl + X, Ctrl + V"
        ],
        [
         "visszavonás",
         "Ctrl + Z"
        ],
        [
         "keresés",
         "Ctrl + F"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "Sok diák szóközökkel vagy üres Enterekkel tolja a helyére a szöveget. Amint megváltozik a betűméret, minden elcsúszik. Igazításra igazítás, távolságra térköz való."
      },
      {
       "t": "tipp",
       "s": "A piros hullámos aláhúzás csak annyit jelent, hogy a szó nincs a szótárban. Egy ritka név helyes is lehet, a „mellet” szót viszont a gép nem jelzi, pedig lehet, hogy „mellett” kellene."
      },
      {
       "t": "h",
       "s": "Honnan jött a nyomtatás?"
      },
      {
       "t": "p",
       "s": "Kínában jóval Gutenberg előtt sokszorosítottak: a szöveget tükörképben fatáblába faragták, befestékezték, és papírra nyomták. Hátránya, hogy minden oldalhoz új tábla kellett. Az 1430-as évektől kísérletező Gutenberg ötlete az **újrahasznosítható fémbetű** volt. Később az írógép már egyetlen példányhoz is szép betűket adott, a mai billentyűzet kiosztása is tőle maradt ránk."
      },
      {
       "t": "h",
       "s": "Vakszöveg próbához"
      },
      {
       "t": "p",
       "s": "Ha csak a formázást szeretnéd kipróbálni, ne gépelj! A **lorem ipsum** egy szándékosan értelmetlen, latinos szöveg, Cicero egyik művének összekevert részleteiből. Wordben egy üres bekezdésbe írd be, majd nyomj Entert:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Beírod",
         "Eredmény"
        ],
        [
         "`=lorem(12,8)`",
         "12 bekezdés, mindegyikben 8 latinos mondat"
        ],
        [
         "`=rand(12,8)`",
         "12 bekezdés, 8 mondattal, a Word saját szövegéből"
        ]
       ]
      },
      {
       "t": "p",
       "s": "LibreOffice Writerben a `lorem` szó után az **F3** billentyűt nyomd meg."
      },
      {
       "t": "h",
       "s": "Kijelölés profi módon"
      },
      {
       "t": "tab",
       "s": [
        [
         "Mit?",
         "Hogyan?"
        ],
        [
         "sort",
         "kattints a bal margóra a sor mellett"
        ],
        [
         "két távoli szót egyszerre",
         "az elsőt kijelölöd, a másodiknál nyomva tartod a Ctrl-t"
        ],
        [
         "betűnként, soronként",
         "Shift + nyilak"
        ],
        [
         "a sor végéig, elejéig",
         "Shift + End, Shift + Home"
        ],
        [
         "hosszú részt",
         "kattintás az elejére, Shift + kattintás a végére"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "Writerben a tripla kattintás **mondatot** jelöl ki, a bekezdéshez négy kattintás kell. Wordben a tripla kattintás már a teljes bekezdés."
      },
      {
       "t": "h",
       "s": "Véletlenül bekapcsolt Caps Lock"
      },
      {
       "t": "p",
       "s": "Ha „mÁTYÁS KIRÁLY” lett a szövegből, nem kell újraírni. Jelöld ki, és nyomkodd a **Shift + F3** billentyűket: a program sorban váltogat a kisbetűs, nagybetűs és nagy kezdőbetűs alak között."
      },
      {
       "t": "h",
       "s": "Mennyi a leütés?"
      },
      {
       "t": "p",
       "s": "A **leütésszám** a karakterek száma szóközökkel együtt. Pályázatnál, újságcikknél gyakran ezt írják elő, mert nem függ a betűmérettől, szemben az oldalszámmal. A Word a Véleményezés > Szavak száma menüben mutatja meg."
      }
     ],
     "gy": [
      {
       "f": "Nyisd meg a Szabálytalan.docx forrásfájlt, és kapcsold be a ¶ jelet! Milyen gépelési hibákat találsz benne?",
       "m": [
        {
         "t": "p",
         "s": "Ezeket keresd sorban: dupla szóköz, szóköz az írásjel előtt, hiányzó szóköz az írásjel után, sor végén nyomott Enter, üres Enterek térköz helyett. A dupla szóközt cserével javítsd (Ctrl + H): keresd a két szóközt, cseréld egyre, és ismételd, amíg 0 találat marad."
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/Szabálytalan.docx",
         "n": "Szabálytalan.docx",
         "m": 22740
        }
       ]
      },
      {
       "f": "Miért nem elég a helyesírás-ellenőrző? Írj két példát!",
       "m": [
        {
         "t": "p",
         "s": "A gép csak azt nézi, létezik-e a szó. „Hét végén pihenek” (hétvégén kellene) és „Eladom a házat a kert mellet” (mellett kellene): minden szó létezik, a mondat mégis hibás."
        }
       ]
      },
      {
       "f": "Készíts 5 bekezdésnyi próbaszöveget, és tedd félkövérré minden bekezdés első szavát egyetlen művelettel!",
       "m": [
        {
         "t": "p",
         "s": "Írd be: `=lorem(5,3)`, Enter. Jelöld ki dupla kattintással az első bekezdés első szavát, majd a **Ctrl nyomva tartása mellett** a többi bekezdését is. Végül Ctrl + B. Egyszerre mind az öt félkövér lesz."
        }
       ]
      },
      {
       "f": "Szövegszerkesztő-e a Jegyzettömb? Érvelj mellette és ellene!",
       "m": [
        {
         "t": "p",
         "s": "Szöveget írni, menteni, cserélni tud vele az ember, de a betűk, bekezdések, oldalak kinézetét nem tárolja a fájlban. Ezért inkább **szövegbeviteli program (editor)**. Éppen ez az előnye is: programkódhoz, HTML-hez ez kell, mert semmi fölöslegeset nem ment."
        }
       ]
      },
      {
       "f": "Fülig Jimmy rettenetes helyesíró. Javítsd ki a Fülig Jimmy naplója.doc szövegét! Hogyan haladsz, és mit nem talál meg a gép?",
       "m": [
        {
         "t": "p",
         "s": "1) Lefuttatod a helyesírás-ellenőrzőt: az aláhúzott szavakon (például „eccerű”, „szölejim”, „mijelőtt”) jobb gombbal választasz javítást. 2) Végigolvasod te is, mert a gép nem jelzi az értelmes, de rossz helyen álló szót (a „mer” például létező ige, itt viszont „mert” kell), és a szórendet sem. 3) A neveket (Irving, Gombperec) megtartod: ezek hibásnak látszanak, pedig szándékosak. 4) Mentsd más néven, hogy az eredeti is megmaradjon!"
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/Fülig Jimmy naplója.doc",
         "n": "Fülig Jimmy naplója.doc",
         "m": 48128
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mikor nyomunk Entert?",
       "v": [
        "bekezdés végén",
        "minden sor végén",
        "minden mondat végén",
        "ha nagyobb távolság kell"
       ],
       "m": "A sorokat a program magától töri."
      },
      {
       "t": "v",
       "k": "Melyik a szabályos?",
       "v": [
        "Szia, Peti!",
        "Szia , Peti !",
        "Szia ,Peti!",
        "Szia,Peti !"
       ],
       "m": "Írásjel előtt nincs szóköz, utána van."
      },
      {
       "t": "v",
       "k": "Mit csinál a Ctrl + A?",
       "v": [
        "mindent kijelöl",
        "ábrát szúr be",
        "aláhúz",
        "bezárja a fájlt"
       ],
       "m": "Az A az angol all, vagyis minden szóból jön."
      },
      {
       "t": "be",
       "k": "Melyik billentyűkombináció vonja vissza az utolsó műveletet? (Ctrl + ?)",
       "v": [
        "Ctrl + Z",
        "Z",
        "ctrl z"
       ],
       "m": "A Ctrl + Y pedig újra végrehajtja."
      },
      {
       "t": "v",
       "k": "Mit ír a Word az `=lorem(3,5)` helyére?",
       "v": [
        "3 bekezdést, bekezdésenként 5 mondattal",
        "5 bekezdést 3 mondattal",
        "15 szót",
        "3 oldalt"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "„kOLOZSVÁR” lett, mert bekapcsolva maradt a Caps Lock. Mi a leggyorsabb javítás?",
       "v": [
        "kijelölés, majd Shift + F3",
        "újragépelés",
        "Ctrl + A",
        "helyesírás-ellenőrző"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "bekezdés",
       "m": "két Enter közötti szövegrész; a szöveg önálló egysége"
      },
      {
       "f": "nem nyomtatható karakter",
       "m": "szóköz, bekezdésvég, tabulátor jele, amely csak a képernyőn látszik"
      },
      {
       "f": "vágólap",
       "m": "átmeneti tár, ahová a kivágott vagy másolt adat kerül"
      },
      {
       "f": "leütésszám",
       "m": "a szöveg karaktereinek száma a szóközökkel együtt"
      },
      {
       "f": "vakszöveg (lorem ipsum)",
       "m": "értelmetlen kitöltőszöveg a formázás kipróbálásához"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/szovegszerkesztes/Szabálytalan.docx",
         "n": "Szabálytalan.docx",
         "m": 22740
        },
        {
         "u": "9/szovegszerkesztes/Fülig Jimmy naplója.doc",
         "n": "Fülig Jimmy naplója.doc",
         "m": 48128
        }
       ]
      }
     ]
    },
    {
     "id": "betformzs11-14",
     "cim": "Betűformázás",
     "o": "11–14",
     "cel": [
      "megkülönbözteted a talpas és a talpatlan betűt, és tudod, melyik mire jó",
      "használod a félkövér, dőlt, kiskapitális, index és betűköz beállítást",
      "megakadályozod, hogy egy mennyiség és a mértékegysége két sorba essen",
      "pozíciót, szimbólumot és feltételes kötőjelet használsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Talpas** betű a Times New Roman: a szárak végén kis talpacskák vannak, ezek nyomtatásban vezetik a szemet. **Talpatlan** az Arial: tiszta vonalú, képernyőn és címekben jó. A **díszes** betű (Algerian) csak rövid címbe való."
      },
      {
       "t": "tipp",
       "s": "Egy dokumentumban általában két betűtípus elég: egy a címeknek, egy a szövegnek."
      },
      {
       "t": "h",
       "s": "Betűstílusok"
      },
      {
       "t": "tab",
       "s": [
        [
         "Beállítás",
         "Mire jó?"
        ],
        [
         "**félkövér**",
         "fontos szó, cím"
        ],
        [
         "dőlt",
         "idegen szó, könyvcím, idézet"
        ],
        [
         "kiskapitális",
         "a kisbetűk kis méretű nagybetűknek látszanak: nevek, címek"
        ],
        [
         "felső index",
         "m², 10³"
        ],
        [
         "alsó index",
         "H₂O, CO₂"
        ],
        [
         "betűköz (térköz)",
         "ritkított cím, vagy egy hajszállal szűkebb szöveg"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A betűméretet **pontban** mérjük: 1 pont kb. 0,35 mm. Folyó szövegben a 11–12 pont jól olvasható."
      },
      {
       "t": "h",
       "s": "Ami nem szakadhat szét"
      },
      {
       "t": "p",
       "s": "A „25 km” vagy a „Kovács dr.” ne essen két sorba! Ilyenkor **nem törhető szóközt** írunk: Ctrl + Shift + szóköz. A nem törhető kötőjel: Ctrl + Shift + kötőjel."
      },
      {
       "t": "h",
       "s": "Színek"
      },
      {
       "t": "p",
       "s": "A betűszín megadható vörös, zöld és kék összetevővel (RGB). Ugyanez az elv tér vissza a grafikában és a weblapoknál."
      },
      {
       "t": "abra",
       "s": "rgb"
      },
      {
       "t": "hiba",
       "s": "Világos betű világos háttéren: a tervező gépén még olvasható, kivetítve már nem. Legyen nagy a kontraszt!"
      },
      {
       "t": "h",
       "s": "Betűtípus, betűcsalád, betűstílus"
      },
      {
       "t": "p",
       "s": "A **betűtípus** a betűk rajza (Arial, Cambria), a **betűstílus** ennek változata (normál, félkövér, dőlt, félkövér dőlt). A pont eredetileg nyomdai mérték: 1 pont = 1/72 hüvelyk. Egy 72 pontos betű sora tehát körülbelül 1 hüvelyk, azaz 2,54 cm magas."
      },
      {
       "t": "h",
       "s": "Emelés és süllyesztés"
      },
      {
       "t": "p",
       "s": "Az index kicsinyít is, a **pozíció** csak fel-le tolja a betűt, a méret marad. Wordben: Betűtípus ablak > Speciális fül > Pozíció. Így készül a „hullámzó” felirat."
      },
      {
       "t": "h",
       "s": "Jelek a billentyűzeten túl"
      },
      {
       "t": "ul",
       "s": [
        "Beszúrás > Szimbólum: ©, ½, ≤, ☎. A Wingdings, Webdings, Symbol betűtípusban betűk helyett rajzok vannak.",
        "Az automatikus javítás beírás közben cserél: a `-->` nyíl lesz, a `(c)` pedig ©. Ha nem kell, a csere után azonnal nyomj Ctrl + Z-t: csak a cserét vonja vissza."
       ]
      },
      {
       "t": "h",
       "s": "Háromféle kötőjel"
      },
      {
       "t": "tab",
       "s": [
        [
         "Jel",
         "Billentyű (Word)",
         "Mit tesz?"
        ],
        [
         "sima kötőjel",
         "-",
         "a sor vége itt lehet"
        ],
        [
         "nem törhető",
         "Ctrl + Shift + -",
         "a két fél együtt marad"
        ],
        [
         "feltételes",
         "Ctrl + -",
         "csak akkor látszik, ha itt törik a szó"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "A díszbetűk egy részéből hiányzik az ő és az ű. Ilyenkor a program más betűtípusból pótolja, és a „tűzoltó” szó közepén idegen betű virít. Választás előtt próbáld ki ezzel: **árvíztűrő tükörfúrógép**!"
      },
      {
       "t": "tipp",
       "s": "Az aláhúzás írógépes örökség. Elvágja a g, j, p, y szárát, és ma mindenki linknek nézi. Kiemelésre inkább félkövért vagy dőltet használj."
      }
     ],
     "gy": [
      {
       "f": "Formázd meg az Eladó ház_nyers.docx hirdetést! A címhez figyelemfelkeltő, a leíráshoz talpas, a telefonszámhoz talpatlan betűt használj!",
       "m": [
        {
         "t": "p",
         "s": "Cím: díszes betű, 36–48 pont, középre zárva. Leírás: Times New Roman 14 pont. Telefonszám: Arial, félkövér, 18 pont. A „110 m²” kifejezésben a 2 felső index, a szám és a mértékegység között pedig nem törhető szóköz van."
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/Eladó ház_nyers.docx",
         "n": "Eladó ház_nyers.docx",
         "m": 18166
        }
       ]
      },
      {
       "f": "Hogyan írod le szabályosan: H2O, 5 m3?",
       "m": [
        {
         "t": "p",
         "s": "Jelöld ki a H2O-ban a 2-est, és kapcsold be az alsó indexet (Ctrl + =), az m3-ban a 3-asnál a felső indexet (Ctrl + Shift + +)."
        }
       ]
      },
      {
       "f": "Tervezz céges levélpapír-fejlécet egy kitalált virágboltnak! Legyen benne név, cím, telefonszám, e-mail.",
       "m": [
        {
         "t": "p",
         "s": "Egy lehetséges megoldás: a név 24 pontos, kiskapitális, 3 pont ritkítással, sötétzöld; alatta 10 pontos talpatlan betűvel a cím, majd ☎ és ✉ szimbólum után a telefonszám és az e-mail. A telefonszámban nem törhető szóközök vannak. Két betűtípusnál ne legyen több."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik talpas betűtípus?",
       "v": [
        "Times New Roman",
        "Arial",
        "Calibri",
        "Verdana"
       ],
       "m": "Nézd meg az l és a T alját: ott a kis talp."
      },
      {
       "t": "v",
       "k": "Mire való a nem törhető szóköz?",
       "v": [
        "összetartó kifejezés ne essen két sorba",
        "sorkizáráshoz",
        "dupla távolsághoz",
        "új oldal kezdéséhez"
       ],
       "m": "Például „12 kg” vagy „II. Rákóczi”."
      },
      {
       "t": "v",
       "k": "Hogyan jelenik meg a kisbetű kiskapitálisként?",
       "v": [
        "kisebb méretű nagybetűként",
        "dőlten",
        "áthúzva",
        "változatlanul"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Milyen színt ad az RGB(255, 0, 0)?",
       "v": [
        "vöröset",
        "vörös",
        "piros",
        "pirosat"
       ],
       "m": "Csak a vörös összetevő világít, teljes erővel."
      },
      {
       "t": "v",
       "k": "Mi a különbség a felső index és az emelt pozíció között?",
       "v": [
        "az index a betűt ki is csinyíti",
        "nincs különbség",
        "a pozíció színez",
        "az index csak számra működik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor látszik a feltételes kötőjel?",
       "v": [
        "csak ha a szó ott törik ketté a sor végén",
        "mindig",
        "soha",
        "csak nyomtatásban"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "talpas betű",
       "m": "olyan betű, amelynek szárai végén kis talpak vannak (Times New Roman)"
      },
      {
       "f": "kiskapitális",
       "m": "a kisbetűket kisebb nagybetűként megjelenítő betűstílus"
      },
      {
       "f": "pont (pt)",
       "m": "a betűméret mértékegysége, kb. 0,35 mm"
      },
      {
       "f": "feltételes kötőjel",
       "m": "olyan elválasztási hely, amely csak sorvégi törésnél jelenik meg"
      },
      {
       "f": "betűstílus",
       "m": "egy betűtípus változata: normál, félkövér, dőlt"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/szovegszerkesztes/Eladó ház_nyers.docx",
         "n": "Eladó ház_nyers.docx",
         "m": 18166
        }
       ]
      }
     ]
    },
    {
     "id": "bekezdsformzsslistk15-18",
     "cim": "Bekezdésformázás és listák",
     "o": "15–18",
     "cel": [
      "beállítod az igazítást, a behúzást, a sorközt és a térközt",
      "felsorolást és többszintű számozott listát készítesz",
      "szegéllyel és háttérrel kiemelsz egy bekezdést",
      "pontos méretekkel, Enter és szóköz nélkül építesz fel egy hivatalos iratot"
     ],
     "b": [
      {
       "t": "p",
       "s": "A bekezdésformázás mindig az **egész bekezdésre** hat, ezért elég belekattintani, nem kell kijelölni."
      },
      {
       "t": "tab",
       "s": [
        [
         "Tulajdonság",
         "Mit állít?"
        ],
        [
         "igazítás",
         "balra, középre, jobbra, sorkizárt"
        ],
        [
         "behúzás",
         "a szöveg távolsága a margótól; lehet bal, jobb, első sor, függő"
        ],
        [
         "sorköz",
         "a bekezdésen **belüli** sorok távolsága"
        ],
        [
         "térköz",
         "a bekezdés **előtti** és **utáni** távolság"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "Függő behúzás: az első sor kijjebb kezdődik, mint a többi. Ezt használja minden lista: a jel kint van, a szöveg egymás alatt."
      },
      {
       "t": "h",
       "s": "Listák"
      },
      {
       "t": "p",
       "s": "**Felsorolás** (•): ha nem számít a sorrend, például hozzávalók. **Számozott lista**: ha számít, például egy recept lépései. Szintet a Tab billentyűvel lépsz lejjebb, a Shift + Tab billentyűvel vissza."
      },
      {
       "t": "h",
       "s": "Szegély és háttér"
      },
      {
       "t": "p",
       "s": "Egy táblafeliratnál vagy figyelmeztetésnél állíts be szegélyt és háttérszínt. Ha két egymás utáni bekezdés behúzása és szegélye egyforma, közös keretbe kerülnek."
      },
      {
       "t": "hiba",
       "s": "A kézzel begépelt „1.” és szóköz nem lista. Ha beszúrsz egy új lépést, mindent újra kell számoznod."
      },
      {
       "t": "h",
       "s": "Kilépési engedély lépésről lépésre"
      },
      {
       "t": "p",
       "s": "Három lépésben haladj, mindig ebben a sorrendben: **igazítás → behúzás → térköz**."
      },
      {
       "t": "tab",
       "s": [
        [
         "Rész",
         "Igazítás",
         "Behúzás",
         "Térköz"
        ],
        [
         "cégjelzés alatti két adat",
         "balra",
         "bal: 11 cm",
         "0"
        ],
        [
         "cím (16 pont)",
         "középre",
         "nincs",
         "előtte és utána 24 pt"
        ],
        [
         "az engedély szövege (12 pont)",
         "sorkizárt",
         "első sor: 0,75 cm",
         "sorköz: másfeles"
        ],
        [
         "dátum",
         "balra",
         "nincs",
         "előtte 12, utána 24 pt"
        ],
        [
         "aláírás",
         "középre",
         "bal: 10 cm",
         "0"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Kezdésként jelölj ki mindent, és állíts **0 térközt, szimpla sorközt**. A Word alapbeállítása ugyanis 8 pontos térköz és kb. 1,08-os sorköz, ami minden mérést elront."
      },
      {
       "t": "tipp",
       "s": "Mi történik, ha az egyik bekezdés után 12, a következő előtt 24 pont van? A Word a **nagyobbat** veszi (24), a LibreOffice Writer **összeadja** (36). Ezért biztosabb, ha mindig csak az egyik oldalon állítasz térközt."
      },
      {
       "t": "h",
       "s": "Listák finomhangolása"
      },
      {
       "t": "ul",
       "s": [
        "**Számozás újraindítása:** a második lista önként folytatja az elsőt (5., 6., …). Jobb gomb a számon > Újrakezdés 1-től.",
        "**Listajel cseréje:** bármilyen szimbólum vagy kép lehet.",
        "**Rendezés:** ha minden név külön bekezdés, a Kezdőlap A→Z gombja névsorba teszi őket. Számot és dátumot is tud, de meg kell adni a típust.",
        "A Word a lista elemei közül kiveszi a térközt. Kikapcsolás: Bekezdés ablak, „Ne legyen térköz az azonos stílusú bekezdések között”."
       ]
      }
     ],
     "gy": [
      {
       "f": "Készítsd el a Sportszelet_nyers.docx receptjét: a hozzávalók felsorolás, az elkészítés számozott lista legyen!",
       "m": [
        {
         "t": "p",
         "s": "Jelöld ki a hozzávalókat, kapcsold be a felsorolást. Jelöld ki a lépéseket, kapcsold be a számozást. A listák előtt és után legyen 6 pont térköz, üres sor ne maradjon."
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/Sportszelet_nyers.docx",
         "n": "Sportszelet_nyers.docx",
         "m": 21721
        }
       ]
      },
      {
       "f": "A Kilépési engedély_nyers.docx mintájában hogyan kerül az aláírás a lap jobb oldalára szóközök nélkül?",
       "m": [
        {
         "t": "p",
         "s": "Az aláírás bekezdéseinek nagy bal behúzást (például 9 cm) adsz, és azon belül középre igazítod őket. Így mindkét sor pontosan egymás alatt középen lesz."
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/Kilépési engedély_nyers.docx",
         "n": "Kilépési engedély_nyers.docx",
         "m": 18454
        }
       ]
      },
      {
       "f": "Írj kérvényt az igazgatónak: hetente egyszer a második órára szeretnél jönni, mert edzésed van! Mik a kötelező részei?",
       "m": [
        {
         "t": "p",
         "s": "1) Címzett: név, beosztás, iskola. 2) Cím: **Kérvény**, középen. 3) Megszólítás: Tisztelt Igazgató Úr! 4) Ki vagy: név, osztály. 5) Mit kérsz, mettől meddig. 6) Miért. 7) Köszönet. 8) Hely, dátum. 9) Aláírás bal behúzással a jobb oldalon; kiskorúnál a szülőé is. A stílus tömör és udvarias, szleng nélkül."
        }
       ]
      },
      {
       "f": "Gépelj be 8 osztálytársnevet, tedd névsorba, majd készíts belőlük kétszintű számozott listát fiú–lány csoporttal!",
       "m": [
        {
         "t": "p",
         "s": "Nevek külön bekezdésben → kijelölés → Rendezés, Szöveg, Emelkedő. Írd be a két csoportnevet, alájuk húzd a neveket. Kapcsold be a többszintű listát, a neveken állva Tab: 1. Fiúk, 1.1. …, 2. Lányok, 2.1. …"
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a különbség a sorköz és a térköz között?",
       "v": [
        "a sorköz a bekezdésen belül, a térköz a bekezdések között állít távolságot",
        "a térköz a betűk, a sorköz a szavak távolsága",
        "nincs különbség",
        "a sorköz csak listában működik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyikhez illik számozott lista?",
       "v": [
        "egy recept lépéseihez",
        "bevásárlólistához",
        "osztálytársak kedvenc színeihez",
        "hozzávalókhoz"
       ],
       "m": "Ott számít a sorrend."
      },
      {
       "t": "v",
       "k": "Melyik billentyűvel lépsz a lista alsóbb szintjére?",
       "v": [
        "Tab",
        "Shift + Tab",
        "Ctrl + Enter",
        "Esc"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hogy hívják azt az igazítást, amelynél a bal és a jobb szél is egyenes?",
       "v": [
        "sorkizárt",
        "sorkizárás"
       ],
       "m": "Az utolsó sor ilyenkor balra zárt marad."
      },
      {
       "t": "v",
       "k": "Egyik bekezdés után 6 pt, a következő előtt 10 pt a térköz. Mennyi lesz közöttük Wordben?",
       "v": [
        "10 pt",
        "16 pt",
        "6 pt",
        "4 pt"
       ],
       "m": "Writerben 16 pont lenne, mert az összeadja."
      },
      {
       "t": "v",
       "k": "A második számozott lista 6-tal indul. Mit teszel?",
       "v": [
        "számozás újraindítása 1-től",
        "kézzel átírom a számokat",
        "törlöm az első listát",
        "felsorolássá alakítom"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "behúzás",
       "m": "a bekezdés szélének távolsága a margótól"
      },
      {
       "f": "térköz",
       "m": "a bekezdés előtt vagy után kihagyott hely"
      },
      {
       "f": "sorkizárt",
       "m": "mindkét szélén egyenes szöveg"
      },
      {
       "f": "függő behúzás",
       "m": "az első sor kijjebb kezdődik, mint a bekezdés többi sora"
      },
      {
       "f": "többszintű lista",
       "m": "olyan lista, amelynek elemei alárendelt elemeket tartalmaznak"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/szovegszerkesztes/Sportszelet_nyers.docx",
         "n": "Sportszelet_nyers.docx",
         "m": 21721
        },
        {
         "u": "9/szovegszerkesztes/Kilépési engedély_nyers.docx",
         "n": "Kilépési engedély_nyers.docx",
         "m": 18454
        }
       ]
      }
     ]
    },
    {
     "id": "tblzatokstabultorok19-22",
     "cim": "Táblázatok és tabulátorok",
     "o": "19–22",
     "cel": [
      "órarendet vagy adatlapot készítesz táblázattal",
      "cellákat egyesítesz, szegélyezel, igazítasz",
      "tabulátorral oszlopokba rendezel egy rövid listát",
      "körbefuttatsz egy táblázatot, és megérted a tabulátor eredetét"
     ],
     "b": [
      {
       "t": "h",
       "s": "Táblázat"
      },
      {
       "t": "p",
       "s": "Beszúrás > Táblázat, majd megadod a sorok és oszlopok számát. A cellák között **Tab** visz előre, **Shift + Tab** vissza. Az utolsó cellában a Tab új sort hoz létre."
      },
      {
       "t": "ul",
       "s": [
        "**Egyesítés:** több cellából egy lesz, például egy közös fejléchez.",
        "**Szegély:** el is tüntethető. A rejtett szegélyű táblázat remek oldalelrendezéshez.",
        "**Címsor ismétlése:** hosszú táblázatnál minden oldalon megjelenik a fejléc."
       ]
      },
      {
       "t": "h",
       "s": "Tabulátor"
      },
      {
       "t": "p",
       "s": "A tabulátor egy „megálló” a vonalzón. A Tab lenyomásakor a szöveg a következő megállóhoz ugrik."
      },
      {
       "t": "tab",
       "s": [
        [
         "Típus",
         "Hová kerül a szöveg?"
        ],
        [
         "balra zárt",
         "a megállótól jobbra folytatódik"
        ],
        [
         "jobbra zárt",
         "a megállóig ér: árakhoz jó"
        ],
        [
         "középre zárt",
         "a megálló köré rendeződik"
        ],
        [
         "decimális",
         "a tizedesvesszők kerülnek egymás alá"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A **kitöltő karakter** pontsort húz a két oszlop közé, ahogy egy étlapon vagy tartalomjegyzékben."
      },
      {
       "t": "tipp",
       "s": "Táblázaton belül a Tab cellát vált, ezért ott Ctrl + Tab írja be a tabulátort."
      },
      {
       "t": "h",
       "s": "Órarend: 8 óra, 5 nap"
      },
      {
       "t": "p",
       "s": "Hozz létre fejléccel együtt 6 oszlopos táblázatot. Az oszlop szélességét a vonal húzásával, vagy számmal állíthatod. Hasznos parancsok az Elrendezés fülön:"
      },
      {
       "t": "ul",
       "s": [
        "**Oszlopok egyenlő szélességűre** állítása.",
        "**Cella felosztása:** egy cellából kettő, például A és B csoportnak.",
        "**Cellamargó:** a szöveg ne érjen a vonalhoz.",
        "**Szövegirány:** elforgatott fejléc keskeny oszlophoz.",
        "A kész **táblázatstílusok** csíkozzák a sorokat, így a szem nem téved sort."
       ]
      },
      {
       "t": "p",
       "s": "A keskeny táblázat a képhez hasonlóan **körbefuttatható** szöveggel."
      },
      {
       "t": "h",
       "s": "Honnan jött a tabulátor?"
      },
      {
       "t": "p",
       "s": "Az írógépen kis fémütközőket lehetett beállítani, és a Tab billentyűre a kocsi a következő ütközőig szaladt. A neve is mutatja: táblázatot (tabulát) készítettek vele. A szövegszerkesztőben akkor is van megálló, ha nem állítasz be semmit: Wordben alapból 1,25 cm-enként."
      },
      {
       "t": "ul",
       "s": [
        "Megálló létrehozása: kattints a vonalzóra. Törlés: húzd le róla.",
        "A tabulátor a **bekezdés** tulajdonsága: Enterre a következő bekezdés örökli.",
        "Kész tabulátoros szövegből táblázat: Beszúrás > Táblázat > **Szöveg táblázattá alakítása**."
       ]
      }
     ],
     "gy": [
      {
       "f": "Készíts étlapot tabulátorral: étel neve balra, ár jobbra, köztük pontsor!",
       "m": [
        {
         "t": "p",
         "s": "Állíts be egy jobbra zárt tabulátort 14 cm-nél, pontozott kitöltéssel. Írd: Gulyásleves, Tab, 1890 Ft. A többi sor Enter után örökli a beállítást."
        }
       ]
      },
      {
       "f": "Órarendet szeretnél öt napra, napi nyolc órával, sorszámokkal és fejléccel. Hány sor és oszlop kell?",
       "m": [
        {
         "t": "p",
         "s": "9 sor (1 fejléc + 8 óra) és 6 oszlop (1 sorszám + 5 nap)."
        }
       ]
      },
      {
       "f": "Készíts tépőzáras hirdetést („Kutyát sétáltatok”), alul nyolc letéphető telefonszámmal!",
       "m": [
        {
         "t": "p",
         "s": "Egysoros, 8 oszlopos táblázat a lap alján, a szövegirány elforgatva 90°-kal, szaggatott függőleges szegéllyel. Írd meg az elsőt, másold a többibe. A sormagasság legyen pontosan 4 cm."
        }
       ]
      },
      {
       "f": "Készíts feladatlap-fejlécet: Név, Osztály, Pontszám, kipontozott vonallal!",
       "m": [
        {
         "t": "p",
         "s": "Balra zárt „Név:”, Tab, majd „Osztály:”, Tab, „Pont:”, Tab. A megállók 9, 13 és 16 cm-nél vannak, mindegyik előtt pontozott kitöltéssel. A kitöltő karakter rajzolja a vonalat, nem a pont billentyű."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi történik, ha az utolsó cellában Tabot nyomsz?",
       "v": [
        "új sor jön létre",
        "kilépsz a táblázatból",
        "törlődik a cella",
        "új oszlop jön létre"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Árakat szeretnél egymás alá igazítani a tizedesvesszőnél. Melyik tabulátor kell?",
       "v": [
        "decimális",
        "balra zárt",
        "középre zárt",
        "függőleges vonal"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a rejtett szegélyű táblázat?",
       "v": [
        "elrendezéshez, vonalak nélkül",
        "az adatok titkosítására",
        "számolásra",
        "képek tömörítésére"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik billentyűkombináció ír tabulátort a táblázat cellájába?",
       "v": [
        "Ctrl + Tab",
        "ctrl tab"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan törölsz egy tabulátorpozíciót?",
       "v": [
        "lehúzom a vonalzóról",
        "Backspace",
        "dupla Enter",
        "új bekezdést kezdek"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Sorokba írt, tabulátorral tagolt adatból gyorsan táblázat kell. Mi a megoldás?",
       "v": [
        "szöveg táblázattá alakítása",
        "újragépelés",
        "képernyőkép",
        "hasábok"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "tabulátorpozíció",
       "m": "megálló a vonalzón, ahová a Tab billentyű viszi a szöveget"
      },
      {
       "f": "kitöltő karakter",
       "m": "a tabulátor által átugrott helyet kitöltő jel, például pontsor"
      },
      {
       "f": "cellaegyesítés",
       "m": "szomszédos cellák összevonása egyetlen cellává"
      },
      {
       "f": "cellamargó",
       "m": "a cella szegélye és tartalma közötti hely"
      }
     ]
    },
    {
     "id": "kpekbrkkpletek23-26",
     "cim": "Képek, ábrák, képletek",
     "o": "23–26",
     "cel": [
      "képet illesztesz be, és beállítod a körbefuttatást",
      "alakzatokat és feliratokat csoportosítasz",
      "matematikai képletet írsz a képletszerkesztővel",
      "képaláírást szúrsz be automatikus számozással",
      "magyarázó ábrát készítesz nyilakkal"
     ],
     "b": [
      {
       "t": "h",
       "s": "A kép és a szöveg viszonya"
      },
      {
       "t": "ul",
       "s": [
        "**Szövegbe ágyazott:** a kép úgy viselkedik, mint egy nagy betű.",
        "**Négyzetes vagy szoros:** a szöveg körbefolyja.",
        "**Szöveg mögött / előtt:** háttérképhez, illetve rárajzoláshoz."
       ]
      },
      {
       "t": "p",
       "s": "Méretezéskor a **saroknál** fogd meg a képet, így nem torzul. A Rákok osztálya feladatnál a képre nyilakat és szövegdobozokat teszel, majd mindent kijelölsz (Shift + kattintás), és **csoportosítasz**. Így együtt mozognak."
      },
      {
       "t": "h",
       "s": "Képlet"
      },
      {
       "t": "p",
       "s": "Beszúrás > Egyenlet. A képletet kívülről befelé építsd: előbb a tört vagy a gyök kerete, aztán a tartalma. Word újabb változatában begépelheted: `x=(-b±√(b^2-4ac))/2a`, majd szóköz."
      },
      {
       "t": "hiba",
       "s": "Internetről letöltött képnél a „megtaláltam a keresőben” nem engedély. Keress szabadon felhasználható képet, és írd oda a forrást!"
      },
      {
       "t": "h",
       "s": "„Az idő pénz”: kép pontosan a helyén"
      },
      {
       "t": "ol",
       "s": [
        "Beszúrás > Kép.",
        "Méret számmal, az **oldalarány rögzítésével**.",
        "Körbefuttatás: négyzetes. A kép a szöveg **szélén** legyen: ha középre teszed, a szem elveszíti a sort.",
        "Távolság a szövegtől: 0,3–0,5 cm.",
        "Jobb gomb > **Felirat beszúrása**. A program számozza: 1. ábra, 2. ábra. Ha új képet szúrsz közéjük, frissítés után átszámoz.",
        "Kép + felirat kijelölése, **csoportosítás**."
       ]
      },
      {
       "t": "p",
       "s": "A program vágni, színezni, keretezni is tud, sőt egyszerű **hátteret is eltávolít**. A szövegbe ágyazott kép egy nagy betű: emelni és süllyeszteni is lehet az alapvonalhoz képest."
      },
      {
       "t": "h",
       "s": "Magyarázó ábra: a rák testrészei"
      },
      {
       "t": "ol",
       "s": [
        "A képet fuss körbe négyzetesen, majd küldd hátra.",
        "Rajzolj egy vonalat, a végén nyílheggyel, 2–3 pont vastagon.",
        "Tegyél mellé téglalapot, kitöltés és körvonal nélkül. Ebbe írd: „fejtor”.",
        "Jelöld ki a kettőt, és **másold** annyiszor, ahány felirat kell. Így minden nyíl egyforma lesz.",
        "A két pár csáphoz kapcsos zárójel alakzatot használj.",
        "A végén mindent csoportosíts."
       ]
      },
      {
       "t": "h",
       "s": "Közepek képlete"
      },
      {
       "t": "p",
       "s": "Gyakorló az egyenletszerkesztőhöz: harmonikus ≤ mértani ≤ számtani ≤ négyzetes közép, pozitív számokra."
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "2/(1/a + 1/b) ≤ √(a·b) ≤ (a+b)/2 ≤ √((a²+b²)/2)"
      },
      {
       "t": "p",
       "s": "Ha a = 2 és b = 8: 3,2 ≤ 4 ≤ 5 ≤ 5,83."
      }
     ],
     "gy": [
      {
       "f": "Az Az idő pénz_nyers.docx fájlhoz illeszd be Benjamin Franklin képét úgy, hogy a szöveg körbefolyja!",
       "m": [
        {
         "t": "p",
         "s": "Beszúrás > Kép, majd Körbefuttatás: Négyzetes. Húzd a jobb szélre, és állíts be a kép körül 0,3 cm távolságot. A képaláírást csoportosítsd a képpel."
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/Az idő pénz_nyers.docx",
         "n": "Az idő pénz_nyers.docx",
         "m": 18909
        },
        {
         "u": "9/szovegszerkesztes/Benjamin Franklin.jpg",
         "n": "Benjamin Franklin.jpg",
         "m": 449602
        }
       ]
      },
      {
       "f": "Miért kell csoportosítani a feliratozott ábrát?",
       "m": [
        {
         "t": "p",
         "s": "Mert különben a kép elmozdításakor a nyilak és feliratok a régi helyükön maradnak."
        }
       ]
      },
      {
       "f": "Írj kétoldalas tanulmányt a golyóstollról! Milyen lépésekben haladsz?",
       "m": [
        {
         "t": "p",
         "s": "1) Vázlat: mi volt előtte, Bíró László ötlete, hogyan működik, ma. 2) Két-három független forrás, a címük és a letöltés napja feljegyezve. 3) Szöveg saját szavakkal, Címsor stílusokkal. 4) Minden kép azonos szélességű (6 cm), négyzetes körbefuttatás, felirattal. 5) A végén Források."
        }
       ]
      },
      {
       "f": "Számold ki a négy közepet, ha a = 4 és b = 9!",
       "m": [
        {
         "t": "p",
         "s": "Harmonikus: 2/(1/4 + 1/9) = 72/13 ≈ **5,54**. Mértani: √36 = **6**. Számtani: **6,5**. Négyzetes: √((16+81)/2) = √48,5 ≈ **6,96**. A sorrend valóban növekvő."
        }
       ]
      },
      {
       "f": "Készíts feliratozott ábrát A rákok osztálya_nyers.docx szövegéhez a Rák.jpg képből! Legyen rajta: 2 pár csáp, fejtor, potroh, olló, járólábak.",
       "m": [
        {
         "t": "p",
         "s": "Beszúrod a képet, négyzetes körbefuttatással. Beszúrás > Alakzatok: nyíl, 2–3 pontos vastagsággal, és egy téglalap kitöltés és szegély nélkül, benne a felirattal. A párost lemásolod a többi testrészhez. Végül Shift-tel kijelölsz mindent, és **csoportba foglalod**, így az ábra egyben mozog."
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/A rákok osztálya_nyers.docx",
         "n": "A rákok osztálya_nyers.docx",
         "m": 18807
        },
        {
         "u": "9/szovegszerkesztes/Rák.jpg",
         "n": "Rák.jpg",
         "m": 215355
        }
       ]
      },
      {
       "f": "A Légy.jpg képen mutasd be a rovarok testfelépítését! Milyen feliratok kellenek?",
       "m": [
        {
         "t": "p",
         "s": "Fej, tor, potroh, szárny és 3 pár ízelt láb (járóláb). A torhoz tartozik a láb és a szárny is. Kapcsos zárójel alakzattal egy nagyobb testtájat is meg tudsz jelölni. A végén itt is csoportosíts!"
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/Légy.jpg",
         "n": "Légy.jpg",
         "m": 127697
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Hol fogod meg a képet, hogy ne torzuljon?",
       "v": [
        "a sarkánál",
        "a felső szélén",
        "a bal szélén",
        "bárhol"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik beállításnál folyja körbe a szöveg a képet?",
       "v": [
        "négyzetes",
        "szövegbe ágyazott",
        "szöveg mögött",
        "szöveg előtt"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a csoportosítás haszna?",
       "v": [
        "több objektum egyként mozgatható",
        "kisebb lesz a fájl",
        "nem lehet kinyomtatni",
        "jobb lesz a felbontás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért jobb a beszúrt felirat, mint a kézzel gépelt „3. ábra”?",
       "v": [
        "automatikusan átszámozódik",
        "színesebb",
        "kisebb a fájl",
        "nem nyomtatódik ki"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hová tedd a körbefuttatott képet?",
       "v": [
        "a szöveg bal vagy jobb szélére",
        "a sorok közepére",
        "mindegy",
        "mindig a margón kívülre"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "körbefuttatás",
       "m": "annak beállítása, hogyan viselkedik a szöveg a kép körül"
      },
      {
       "f": "csoportosítás",
       "m": "több objektum összekapcsolása, hogy egyként lehessen kezelni"
      },
      {
       "f": "képaláírás",
       "m": "a képhez tartozó, általában számozott magyarázó szöveg"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/szovegszerkesztes/Az idő pénz_nyers.docx",
         "n": "Az idő pénz_nyers.docx",
         "m": 18909
        },
        {
         "u": "9/szovegszerkesztes/Benjamin Franklin.jpg",
         "n": "Benjamin Franklin.jpg",
         "m": 449602
        },
        {
         "u": "9/szovegszerkesztes/A rákok osztálya_nyers.docx",
         "n": "A rákok osztálya_nyers.docx",
         "m": 18807
        },
        {
         "u": "9/szovegszerkesztes/Rák.jpg",
         "n": "Rák.jpg",
         "m": 215355
        },
        {
         "u": "9/szovegszerkesztes/Légy.jpg",
         "n": "Légy.jpg",
         "m": 127697
        }
       ]
      }
     ]
    },
    {
     "id": "mentsnyomtatskzsmunka27-30",
     "cim": "Mentés, nyomtatás, közös munka",
     "o": "27–30",
     "cel": [
      "a célnak megfelelő fájlformátumot választasz",
      "papírtakarékosan nyomtatsz",
      "megosztasz egy dokumentumot a megfelelő jogosultsággal",
      "rendbe teszel egy elrontott dokumentumot cserével",
      "beállítod a papírt, a tájolást és a vízjelet"
     ],
     "b": [
      {
       "t": "tab",
       "s": [
        [
         "Kiterjesztés",
         "Mikor válaszd?"
        ],
        [
         ".docx",
         "Wordben szerkesztjük tovább"
        ],
        [
         ".odt",
         "nyílt formátum, LibreOffice"
        ],
        [
         ".pdf",
         "végleges: mindenhol ugyanúgy néz ki"
        ],
        [
         ".rtf",
         "régi vagy eltérő programok között"
        ],
        [
         ".txt",
         "csak a szöveg, formázás nélkül"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Nyomtatás"
      },
      {
       "t": "p",
       "s": "Nyomtatás előtt nézd meg az előnézetet! Papírt spórolsz, ha csak a szükséges oldalakat küldöd el (például 2-4;7), kétoldalasan nyomtatsz, vagy egy lapra több oldalt teszel."
      },
      {
       "t": "h",
       "s": "Közös szerkesztés"
      },
      {
       "t": "p",
       "s": "Felhőben tárolt dokumentumot többen írhattok egyszerre. Három szint van: **megtekintő** (csak olvas), **megjegyzést író**, **szerkesztő**. Mindenkinek annyi jogot adj, amennyi kell. A **verzióelőzmények** segítségével egy korábbi állapot is visszahozható."
      },
      {
       "t": "tipp",
       "s": "Beadandót PDF-ben küldj, ha csak olvasni kell, és docx-ben, ha a tanár bele is javít."
      },
      {
       "t": "h",
       "s": "Oldalbeállítás"
      },
      {
       "t": "p",
       "s": "Papírméret (A4: 21 × 29,7 cm), **álló** vagy **fekvő** tájolás, margók, vízjel (halvány MINTA vagy TERVEZET felirat), oldalszegély. A margókon belüli rész a **szövegtükör**. Ezeket kezdéskor állítsd be, mert később minden kép elmozdul."
      },
      {
       "t": "h",
       "s": "Automatikus mentés"
      },
      {
       "t": "p",
       "s": "A program pár percenként háttérmentést készít, így áramszünetkor csak az utolsó percek vesznek el. Ettől még te is ments: **Ctrl + S**."
      },
      {
       "t": "h",
       "s": "Mit tud a PDF?"
      },
      {
       "t": "p",
       "s": "Minden eszközön, minden felbontásban ugyanúgy néz ki. Lehet benne kitölthető **űrlapmező**, kiemelés, megjegyzés, működő tartalomjegyzék. A Word meg is nyitja szerkesztésre, de a tördelés közben elcsúszhat."
      },
      {
       "t": "h",
       "s": "Mentsük meg a dokumentumot!"
      },
      {
       "t": "p",
       "s": "Valaki szóközzel és Enterrel tördelt húsz oldalt. Kézzel reménytelen, **cserével** két perc (Ctrl + H). Wordben a bekezdésjel kódja `^p`, minden cserét addig ismételj, amíg 0 találat nem marad:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Mit?",
         "Mire?"
        ],
        [
         "két szóköz",
         "egy szóköz"
        ],
        [
         "`^p` + szóköz",
         "`^p`"
        ],
        [
         "szóköz + `^p`",
         "`^p`"
        ],
        [
         "`^p^p`",
         "`^p`"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Végül jelölj ki mindent, és **Összes formázás eltávolítása**. Tiszta lappal indulsz."
      },
      {
       "t": "hiba",
       "s": "Ha a dupla bekezdésjelekkel kezded, a köztük bujkáló szóközök miatt nem mindet találja meg. Előbb a szóközök!"
      }
     ],
     "gy": [
      {
       "f": "Hárman szerveztek kirándulást. Hogyan osztjátok meg a tervet, hogy a szülők lássák, de ne írhassanak bele?",
       "m": [
        {
         "t": "p",
         "s": "Egy felhőbeli dokumentum: a három szervező szerkesztő, a szülők pedig „megtekintő” jogú hivatkozást kapnak."
        }
       ]
      },
      {
       "f": "Egy 12 oldalas dokumentumból a 3–8. oldal kell, takarékosan. Mit állítasz be?",
       "m": [
        {
         "t": "p",
         "s": "Oldalak: 3-8 (6 oldal), 2 oldal egy lapra, kétoldalas nyomtatás. Így 2 papírlap elég: az elsőre 4, a másodikra 2 oldal kerül."
        }
       ]
      },
      {
       "f": "A „szóköz-szóköz → szóköz” cserét hányszor kell lefuttatni, ha a szövegben egy helyen 8 szóköz áll egymás után?",
       "m": [
        {
         "t": "p",
         "s": "Minden futás megfelezi: 8 → 4 → 2 → 1, tehát **3 csere** javít, és a negyedik futás mutatja a 0 találatot."
        }
       ]
      },
      {
       "f": "Tervezz emléklapot Julius Caesarnak a Rubicon átlépéséhez! Mit állítasz be az oldalon?",
       "m": [
        {
         "t": "p",
         "s": "Fekvő A4, 2 cm margó, díszes oldalszegély, halvány háttérkép vízjelként. Cím 48 pont, név 36 pont kiskapitális, dátum: Kr. e. 49. január. Alul két aláíráshely rejtett szegélyű táblázattal."
        }
       ]
      },
      {
       "f": "Tisztítsd meg a Szabálytalan.docx szövegét a Csere funkcióval! Mit mire cserélsz, és hányszor?",
       "m": [
        {
         "t": "p",
         "s": "Előbb mentsd más néven! Ctrl + H, majd: 1) két szóköz → egy szóköz; 2) bekezdésjel + szóköz (`^p` és szóköz) → `^p`; 3) szóköz + bekezdésjel → `^p`; 4) `^p^p` → `^p`. Mindegyiket addig ismétled, amíg 0 csere nem lesz. Utána a sorközt és a térközt **bekezdésformázással** állítod be, nem Enterekkel."
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/Szabálytalan.docx",
         "n": "Szabálytalan.docx",
         "m": 22740
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Önéletrajzot küldesz. Melyik formátum a legjobb?",
       "v": [
        "pdf",
        "txt",
        "bmp",
        "xlsx"
       ],
       "m": "Mindenhol ugyanúgy jelenik meg."
      },
      {
       "t": "v",
       "k": "Melyik formátum veszíti el a félkövért?",
       "v": [
        "txt",
        "docx",
        "odt",
        "pdf"
       ],
       "m": "A txt csak karaktereket tárol."
      },
      {
       "t": "v",
       "k": "Mit tehet a „megtekintő”?",
       "v": [
        "csak olvashat",
        "átírhat mindent",
        "törölheti a fájlt",
        "jogokat adhat másnak"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi a LibreOffice Writer saját, nyílt fájlformátumának kiterjesztése?",
       "v": [
        "odt",
        ".odt"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a helyes sorrend egy szóközökkel telezsúfolt szövegnél?",
       "v": [
        "előbb a szóközöket, aztán az üres bekezdéseket cseréled",
        "előbb az üres bekezdéseket",
        "mindegy",
        "előbb a betűtípust"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hol kell a fekvő tájolás?",
       "v": [
        "széles táblázatnál, emléklapnál",
        "önéletrajznál",
        "regénynél",
        "kérvénynél"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "PDF",
       "m": "végleges, minden eszközön azonos megjelenésű dokumentumformátum"
      },
      {
       "f": "verzióelőzmények",
       "m": "a dokumentum korábbi mentett állapotai, amelyek visszaállíthatók"
      },
      {
       "f": "szövegtükör",
       "m": "az oldal margókon belüli, szöveggel kitölthető része"
      },
      {
       "f": "vízjel",
       "m": "a szöveg mögé kerülő halvány felirat vagy kép"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/szovegszerkesztes/Szabálytalan.docx",
         "n": "Szabálytalan.docx",
         "m": 22740
        }
       ]
      }
     ]
    },
    {
     "id": "krlevl31-32",
     "cim": "Körlevél",
     "o": "31–32",
     "cel": [
      "elmagyarázod, mi a törzsdokumentum és az adatforrás",
      "személyre szóló levelet készítesz sok címzettnek",
      "szűröd a címzetteket, és tudod, hol kell hibát javítani"
     ],
     "b": [
      {
       "t": "p",
       "s": "Meghívót írsz 30 szülőnek. A szöveg azonos, csak a név és az időpont más. Nem gépeled le harmincszor: **körlevelet** készítesz."
      },
      {
       "t": "ul",
       "s": [
        "**Törzsdokumentum:** a közös szöveg, benne az adatmezők helyével.",
        "**Adatforrás:** táblázat, amelynek első sora a mezőneveket tartalmazza, a többi sor egy-egy címzett.",
        "**Egyesítés:** a program minden sorhoz elkészíti a kész levelet."
       ]
      },
      {
       "t": "h",
       "s": "Lépések Wordben"
      },
      {
       "t": "ol",
       "s": [
        "Készítsd el az adatforrást, például Excelben: Név, Cím, Időpont.",
        "Levelezés > Körlevélkészítés indítása > Levelek.",
        "Címzettek kiválasztása > Meglévő lista.",
        "Adatmező beszúrása oda, ahová a név kerül: Tisztelt «Név»!",
        "Eredmény előnézete, majd Befejezés és egyesítés."
       ]
      },
      {
       "t": "hiba",
       "s": "Ha az adatforrás első sora üres vagy cím van benne, a program nem találja a mezőneveket."
      },
      {
       "t": "h",
       "s": "Mielőtt nyomtatsz"
      },
      {
       "t": "ul",
       "s": [
        "Az adatforrás lehet Excel-táblázat, Word-táblázat, csv fájl vagy adatbázis.",
        "**Szűrés:** Levelezés > Címzettlista szerkesztése. Például csak azok, akiknél az Eredmény „felvéve”.",
        "**Rendezés:** ugyanitt, például irányítószám szerint, mert úgy olcsóbb a postázás.",
        "**Egyesítés új dokumentumba:** minden levél külön szakasz lesz, végiglapozhatod nyomtatás előtt.",
        "**Ha…akkor…egyébként szabály:** a szöveg egy része függhet az adattól: „Gratulálunk!” vagy „Sajnáljuk”."
       ]
      },
      {
       "t": "hiba",
       "s": "Hibát találtál az egyesített, 200 leveles dokumentumban? Ne ott javítsd! A **törzsdokumentumban** egyszer kell kijavítani, majd újra egyesíteni."
      }
     ],
     "gy": [
      {
       "f": "Készíts emléklapot egy verseny 10 indulójának! Milyen oszlopok kellenek az adatforrásba?",
       "m": [
        {
         "t": "p",
         "s": "Például: Név, Osztály, Helyezés. A törzsdokumentum mondata: «Név» («Osztály») a versenyen «Helyezés». helyezést ért el."
        }
       ]
      },
      {
       "f": "Papírgyűjtésről készül emléklap. Írd meg az adatforrást és a törzs mondatát!",
       "m": [
        {
         "t": "p",
         "s": "Adatforrás: `Osztály | Mennyiség | Helyezés`, például 9.a | 412 | 2. A törzs: „A(z) «Osztály» osztály «Mennyiség» kg papírt gyűjtött, és ezzel a(z) «Helyezés». helyen végzett.” Szűrés: Mennyiség > 0."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi az adatforrás?",
       "v": [
        "a címzettek adatait tartalmazó táblázat",
        "a levél közös szövege",
        "a kész levelek sora",
        "a nyomtató beállítása"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit tartalmaz az adatforrás első sora?",
       "v": [
        "a mezők nevét",
        "az első címzettet",
        "a levél címét",
        "a dátumot"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "25 sornyi adatból hány levél készül?",
       "v": [
        "25",
        "1",
        "26",
        "50"
       ],
       "m": "Minden rekordból egy."
      },
      {
       "t": "v",
       "k": "180 egyesített levélben ugyanaz az elírás van. Hol javítod?",
       "v": [
        "a törzsdokumentumban, majd újra egyesítek",
        "mind a 180 levélben",
        "az adatforrásban",
        "a nyomtatón"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Csak a felvetteknek szeretnél levelet küldeni. Mit használsz?",
       "v": [
        "a címzettek szűrését",
        "törlöm a többieket a forrásból",
        "két nyomtatót",
        "hasábokat"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "körlevél",
       "m": "azonos szövegű, egyedi adatokkal kitöltött levelek sorozata"
      },
      {
       "f": "törzsdokumentum",
       "m": "a körlevél közös része az adatmezőkkel"
      },
      {
       "f": "adatforrás",
       "m": "a körlevél változó adatait tartalmazó táblázat"
      },
      {
       "f": "egyesítés",
       "m": "az adatforrás és a törzsdokumentum összeolvasztása kész levelekké"
      }
     ]
    },
    {
     "id": "stlusoksnagydokumentumok33-40",
     "cim": "Stílusok és nagy dokumentumok",
     "o": "33–40",
     "cel": [
      "stílusokkal egységesen formázol, és automatikus tartalomjegyzéket készítesz",
      "élőfejet, oldalszámot, lábjegyzetet és hasábot használsz",
      "saját stílust hozol létre, és elkerülöd a lap alján maradó címet",
      "szakaszokkal keversz álló és fekvő, egy- és többhasábos részt"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **stílus** egy elnevezett formázási csomag. Ha 20 alcímed van Címsor 2 stílussal, és kéket szeretnél zöld helyett, egyetlen helyen módosítasz, és mind a 20 megváltozik."
      },
      {
       "t": "tab",
       "s": [
        [
         "Szint",
         "Stílus"
        ],
        [
         "fejezet címe",
         "Címsor 1"
        ],
        [
         "alfejezet",
         "Címsor 2"
        ],
        [
         "folyó szöveg",
         "Normál"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A stílusok egymásra épülnek: ha a Normál betűtípusát átállítod, a rá épülő stílusok is változhatnak."
      },
      {
       "t": "h",
       "s": "Tartalomjegyzék"
      },
      {
       "t": "p",
       "s": "Hivatkozások > Tartalomjegyzék. Csak akkor működik, ha a címek **címsorstílust** kaptak. Változtatás után frissíteni kell (F9)."
      },
      {
       "t": "h",
       "s": "Tájékozódás az olvasónak"
      },
      {
       "t": "ul",
       "s": [
        "**Élőfej, élőláb:** minden oldalon ismétlődik. Beállítható, hogy az első oldal, illetve a páros és páratlan oldal eltérő legyen.",
        "**Oldalszám:** mezőként szúrd be, ne gépeld!",
        "**Lábjegyzet:** kis számmal jelölt megjegyzés az oldal alján, például forrás.",
        "**Hasáb:** újságszerű elrendezés egy kijelölt részre.",
        "**Árvasor és fattyúsor:** magányos sor az oldal alján vagy tetején; a program ezt automatikusan elkerüli."
       ]
      },
      {
       "t": "hiba",
       "s": "A nagybetűs, vastagra állított sor még nem címsor. A tartalomjegyzék csak a stílust látja, a kinézetet nem."
      },
      {
       "t": "h",
       "s": "Stílus módosítása mintáról"
      },
      {
       "t": "p",
       "s": "Formázz meg egyetlen Címsor 2 bekezdést (például 16 pont, sötétkék, előtte 18, utána 12 pont térköz), majd jobb gomb a Címsor 2 stíluson: **Frissítés a kijelölés formátumára**. Az összes ilyen cím átveszi."
      },
      {
       "t": "p",
       "s": "Saját stílus ugyanígy születik: formázd meg a bekezdést (dőlt, 3 cm bal behúzás, utána 18 pont), majd Stílus létrehozása, név: bevezető. Ezután bárhol egy kattintás."
      },
      {
       "t": "hiba",
       "s": "Ha a Normál stílusnak 0,8 cm első sor behúzást adsz, a **címsoraid is behúzódnak**, mert a Normálra épülnek. Tiszta megoldás: hozz létre főszöveg stílust, és a Normált hagyd békén."
      },
      {
       "t": "h",
       "s": "Lap alján, lap tetején"
      },
      {
       "t": "tab",
       "s": [
        [
         "Beállítás",
         "Mire jó?"
        ],
        [
         "együtt a következővel",
         "a cím nem marad egyedül a lap alján"
        ],
        [
         "egy oldalra",
         "a bekezdést nem vágja ketté"
        ],
        [
         "új oldalra",
         "minden fejezet új lapon kezdődik"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Árvasor:** a bekezdés első sora egyedül marad a lap alján. **Fattyúsor:** az utolsó sora egyedül kerül a következő lap tetejére."
      },
      {
       "t": "h",
       "s": "Szakasz"
      },
      {
       "t": "p",
       "s": "A **szakasz** a dokumentum olyan része, amelynek saját oldalbeállítása van: margó, tájolás, oldalszámozás, hasábok. Egy fekvő táblázathoz a hosszú, álló dokumentumban szakasztörés kell előtte és utána. Hasábolásnál a program ezt magától megteszi: egy középső kéthasábos résszel **három szakasz** lesz."
      },
      {
       "t": "h",
       "s": "Elválasztás és az „utcák”"
      },
      {
       "t": "p",
       "s": "Keskeny, sorkizárt hasábban a széles szóközök fehér csíkokká, **utcákká** állnak össze. Gyógymód: Elrendezés > Elválasztás > Automatikus. Ha rossz helyen választ el, feltételes kötőjellel javítsd."
      },
      {
       "t": "h",
       "s": "További elemek"
      },
      {
       "t": "ul",
       "s": [
        "**Iniciálé:** a bekezdés díszes, több soros kezdőbetűje.",
        "**Szövegdoboz:** szabadon elhelyezhető szöveg, például fogalomgyűjtemény a lap szélén.",
        "**Végjegyzet:** mint a lábjegyzet, de a dokumentum végén.",
        "**Tartalomjegyzék:** megadható, hány szintet mutasson, és PDF-ben is kattintható marad."
       ]
      }
     ],
     "gy": [
      {
       "f": "A Budapest_nyers.docx dokumentumot formázd stílusokkal, állíts be 2,5 cm felső és 3 cm többi margót, és készíts tartalomjegyzéket!",
       "m": [
        {
         "t": "p",
         "s": "1) A fő címek Címsor 1, az alcímek Címsor 2 stílust kapnak. 2) A Normál stílust módosítsd: Times New Roman 12, sorkizárt, utána 6 pt térköz. 3) Elrendezés > Margók > Egyéni. 4) Hivatkozások > Tartalomjegyzék az első oldalra, utána oldaltörés."
        }
       ],
       "fo": [
        {
         "u": "9/szovegszerkesztes/Budapest_nyers.docx",
         "n": "Budapest_nyers.docx",
         "m": 21534
        }
       ]
      },
      {
       "f": "A páros oldalak élőfejében „Világvárosok”, a páratlanokéban „Budapest” álljon, az első oldal üres legyen. Mit kapcsolsz be?",
       "m": [
        {
         "t": "p",
         "s": "Élőfej szerkesztése közben: „Első oldal eltérő” és „Páros és páratlan oldal eltérő”. Ezután mindkét típust egyszer kell kitölteni."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi kell az automatikus tartalomjegyzékhez?",
       "v": [
        "címsorstílusok",
        "félkövér címek",
        "számozott oldalak",
        "hasábok"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a stílus legnagyobb előnye?",
       "v": [
        "egy helyen módosítva mindenhol változik",
        "kisebb betűket ad",
        "gyorsabban nyomtat",
        "titkosít"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hová kerül a lábjegyzet szövege?",
       "v": [
        "az oldal aljára",
        "a dokumentum elejére",
        "a margóra",
        "külön fájlba"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik funkcióbillentyű frissíti a tartalomjegyzéket Wordben?",
       "v": [
        "F9"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a fattyúsor?",
       "v": [
        "a bekezdés utolsó sora egyedül a következő oldal tetején",
        "a cím az oldal alján",
        "üres sor a szöveg végén",
        "dupla szóköz"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Egyetlen oldalt fekvőre állítanál egy álló dokumentumban. Mi kell hozzá?",
       "v": [
        "szakasztörés előtte és utána",
        "oldaltörés",
        "tabulátor",
        "új betűtípus"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hány szakasz lesz, ha a szöveg közepét kéthasábossá teszed?",
       "v": [
        "3",
        "2",
        "1",
        "4"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "stílus",
       "m": "névvel ellátott, egyszerre alkalmazható formázások csoportja"
      },
      {
       "f": "élőfej",
       "m": "az oldalak tetején ismétlődő rész"
      },
      {
       "f": "lábjegyzet",
       "m": "az oldal alján elhelyezett, számmal jelölt megjegyzés"
      },
      {
       "f": "szakasz",
       "m": "a dokumentum önálló oldalbeállítású része"
      },
      {
       "f": "iniciálé",
       "m": "a bekezdés megnagyobbított, díszes kezdőbetűje"
      },
      {
       "f": "árvasor",
       "m": "a bekezdés első sora, ha egyedül marad a lap alján"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/szovegszerkesztes/Budapest_nyers.docx",
         "n": "Budapest_nyers.docx",
         "m": 21534
        }
       ]
      }
     ]
    },
    {
     "id": "nagymunkaabudapestdokume33-40",
     "cim": "Nagy munka: a Budapest-dokumentum",
     "o": "33–40",
     "cel": [
      "végigviszel egy teljes, többoldalas formázást",
      "jó sorrendben dolgozol: stílus, oldal, elemek, tartalomjegyzék"
     ],
     "b": [
      {
       "t": "p",
       "s": "Ez a fejezet záró feladata. Amit eddig külön tanultál, itt egyetlen dokumentumban találkozik. Forrás: Budapest_nyers.txt és az Övezetek kép a tankönyv fájljai közül. Szánj rá legalább egy órát!"
      },
      {
       "t": "h",
       "s": "Miért fontos a sorrend?"
      },
      {
       "t": "p",
       "s": "Először a **stílusok**, mert ezek mindent mozgatnak. Utána az **oldal** (margó, élőfej). Csak ezután a képek, táblázatok, végül a tartalomjegyzék. Fordítva minden lépés elrontaná az előzőt."
      },
      {
       "t": "h",
       "s": "A lépések"
      },
      {
       "t": "ol",
       "s": [
        "Címsor 1, 2, 3 stílus a címekre, a Normál vagy főszöveg beállítása.",
        "Margó: felül 2,5 cm, máshol 3 cm.",
        "Élőfej: az első oldalon semmi, a páros oldalakon Világvárosok balra zárva, a páratlanokon Budapest jobbra zárva. Az élőlábban oldalszám, ugyanígy tükrözve.",
        "Lábjegyzet egyéni jellel (`*`) Soroksár önállósodásához.",
        "A tabulátorral tagolt adatokból táblázat.",
        "Iniciálé a Két évezred… rész elején, utána két szó kiskapitálissal.",
        "Övezetek kép: 5 cm magas, négyzetes körbefuttatás, felirattal csoportosítva.",
        "Felsorolás saját, városra utaló listajellel.",
        "Az összefoglaló kérdések számozott listában.",
        "A fogalmak 5 cm széles szövegdobozban, 10 pontos talpatlan betűvel.",
        "Az Élhető főváros szövege két hasábban, elválasztó vonallal.",
        "Automatikus elválasztás.",
        "Tartalomjegyzék frissítése.",
        "Mentés docx vagy odt formátumban, majd PDF-be."
       ]
      },
      {
       "t": "tipp",
       "s": "A páros oldal a könyvben a **bal** oldal. Ezért kerül ott az oldalszám és az élőfej balra: így mindig a lap külső szélén van, ahol lapozás közben látod."
      },
      {
       "t": "hiba",
       "s": "Hasáboláskor ne jelöld ki a szöveg utáni üres bekezdést, különben a szakasztörés rossz helyre kerül, és egyetlen hosszú hasáb lesz."
      }
     ],
     "gy": [
      {
       "f": "Hogyan ellenőrzöd két perc alatt, hogy valóban stílusokkal dolgoztál?",
       "m": [
        {
         "t": "p",
         "s": "1) Nézet > Navigációs ablak: ha itt minden cím látszik a jó szinten, a címsorok rendben vannak. 2) ¶ bekapcsolása: nincs üres bekezdés és dupla szóköz. 3) Írd át a Címsor 2 színét: ha minden alcím változik, jó. 4) Frissítsd a tartalomjegyzéket: nem kerülhet bele folyó szöveg."
        }
       ]
      },
      {
       "f": "A tartalomjegyzékbe bekerült egy teljes bekezdés. Mi történt?",
       "m": [
        {
         "t": "p",
         "s": "Az a bekezdés tévedésből címsorstílust kapott, valószínűleg mert a cím és a szöveg között nem Enter, hanem Shift + Enter volt. Tedd be az Entert, állítsd a szöveget Normálra, majd F9."
        }
       ]
      },
      {
       "f": "Miért írunk az első oldalra eltérő élőfejet?",
       "m": [
        {
         "t": "p",
         "s": "Mert ott maga a cím áll, fölötte az ismétlése fölösleges. Az iskolai dolgozatok címlapján sincs oldalszám."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi legyen az első lépés egy hosszú dokumentum formázásánál?",
       "v": [
        "a stílusok beállítása",
        "a képek beszúrása",
        "a tartalomjegyzék",
        "az oldalszámozás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hol áll egy könyvben a páros oldalak oldalszáma?",
       "v": [
        "bal szélen",
        "jobb szélen",
        "mindig középen",
        "a gerincnél"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hol látod egyszerre az összes címet?",
       "v": [
        "a Navigációs ablakban",
        "a nyomtatóban",
        "a vonalzón",
        "a vágólapon"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi utal arra, hogy üres Enterekkel tagolták a szöveget?",
       "v": [
        "egymás alatti ¶ jelek",
        "piros hullám",
        "kék aláhúzás",
        "szürke háttér"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "navigációs ablak",
       "m": "a dokumentum címsorait fa szerkezetben mutató ablaktábla"
      },
      {
       "f": "szövegdoboz",
       "m": "a szövegtől független, szabadon elhelyezhető szövegtároló"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/szovegszerkesztes/Budapest_nyers.docx",
         "n": "Budapest_nyers.docx",
         "m": 21534
        },
        {
         "u": "9/szovegszerkesztes/Budapest_nyers.txt",
         "n": "Budapest_nyers.txt",
         "m": 6931
        },
        {
         "u": "9/szovegszerkesztes/Övezetek.png",
         "n": "Övezetek.png",
         "m": 687080
        }
       ]
      }
     ]
    },
    {
     "id": "hivatalosiratoklevlnletr15-30",
     "cim": "Hivatalos iratok: levél, önéletrajz, űrlap",
     "o": "15–30",
     "cel": [
      "hivatalos levelet és önéletrajzot írsz a szokásos szerkezetben",
      "kitölthető űrlapot készítesz, és megjelölöd a forrásaidat"
     ],
     "b": [
      {
       "t": "p",
       "s": "Egy jól szerkesztett irat akkor is érvel melletted, amikor nem vagy ott. A szabályok azért jók, mert a másik fél fél perc alatt megtalálja, amit keres."
      },
      {
       "t": "h",
       "s": "A hivatalos levél részei"
      },
      {
       "t": "tab",
       "s": [
        [
         "Rész",
         "Hol?"
        ],
        [
         "feladó neve, címe, elérhetősége",
         "bal felül"
        ],
        [
         "címzett neve, beosztása, címe",
         "alatta"
        ],
        [
         "tárgy, hivatkozási szám",
         "jobb oldalt"
        ],
        [
         "megszólítás: Tisztelt …!",
         "felkiáltójel, utána új bekezdés nagybetűvel"
        ],
        [
         "mit szeretnék, miért, meddig",
         "2–3 rövid bekezdés"
        ],
        [
         "Üdvözlettel / Tisztelettel",
         "a szöveg alatt"
        ],
        [
         "hely, dátum, aláírás",
         "alul"
        ],
        [
         "mellékletek felsorolása",
         "legalul"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Önéletrajz (Europass)"
      },
      {
       "t": "p",
       "s": "Az **Europass** az Európai Unió ingyenes, webes önéletrajz-készítője: kitöltöd a mezőket, és PDF-ben letöltöd. Részei: személyes adatok, tanulmányok, munkatapasztalat (a **legfrissebb elöl**), nyelvtudás, digitális készségek. Középiskolásként ide írható a szakkör, verseny, önkéntes munka is."
      },
      {
       "t": "ul",
       "s": [
        "Terjedelem: 1, legfeljebb 2 oldal.",
        "E-mail-cím: név alapú, ne `cukikutyus2010`.",
        "Csak igaz állítás legyen benne: az interjún rákérdeznek."
       ]
      },
      {
       "t": "h",
       "s": "Kitölthető űrlap"
      },
      {
       "t": "p",
       "s": "Wordben a Fejlesztőeszközök lapon szúrsz be **szövegmezőt, jelölőnégyzetet, legördülő listát, dátumválasztót**, majd korlátozod a szerkesztést: a kitöltő csak a mezőkbe írhat. Ezután mentsd PDF-be vagy sablonként (.dotx)."
      },
      {
       "t": "h",
       "s": "Forrás megjelölése"
      },
      {
       "t": "p",
       "s": "Idézetnél idézőjel **és** forrás kell, saját szavas összefoglalónál is kell forrás."
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "Könyv:    Szerző: Cím. Kiadó, hely, évszám, oldalszám.\nWeboldal: Szerző: A cikk címe. A webhely neve, URL (letöltés: 2026. 10. 12.)"
      },
      {
       "t": "hiba",
       "s": "„Forrás: internet” vagy „Forrás: Google” nem forrás. A Google csak odavezetett: az oldal címét kell megadni."
      }
     ],
     "gy": [
      {
       "f": "Írd meg Mátyás király önéletrajzának két bejegyzését Europass-sorrendben!",
       "m": [
        {
         "t": "p",
         "s": "Munkatapasztalat: 1469–1490 cseh király (Morvaország, Szilézia), majd 1458–1490 magyar király (Buda): a fekete sereg megszervezése, a Corvina könyvtár alapítása. Nyelvek: magyar, latin, cseh. A legkésőbb kezdődött tisztség kerül előre."
        }
       ]
      },
      {
       "f": "Melyik beviteli elem illik ezekhez: osztály, születési dátum, „Hozzájárulok a fényképezéshez”, megjegyzés?",
       "m": [
        {
         "t": "p",
         "s": "Osztály: legördülő lista. Dátum: dátumválasztó. Hozzájárulás: jelölőnégyzet. Megjegyzés: szövegmező. A cél, hogy minél kevesebbet kelljen gépelni, és ne lehessen elrontani."
        }
       ]
      },
      {
       "f": "Javítsd ki: „Hali Igazgató! Holnap nem jövök, mert dolgom van. Peti”",
       "m": [
        {
         "t": "p",
         "s": "Tárgy: Hiányzási kérelem – Kiss Péter, 9.b. Tisztelt Igazgató Úr! Kérem, engedélyezze, hogy 2026. október 13-án családi okból távol maradjak az iskolából. A tananyagot pótolom. Köszönettel: Kiss Péter, 9.b"
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Milyen sorrendben áll a munkatapasztalat az önéletrajzban?",
       "v": [
        "a legfrissebb elöl",
        "a legrégebbi elöl",
        "ábécérendben",
        "fontosság szerint véletlenül"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik jó forrásmegjelölés?",
       "v": [
        "Szerző, cím, webhely, URL, letöltés dátuma",
        "Google",
        "internet",
        "Wikipédia, tavaly"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért korlátozod az űrlap szerkesztését?",
       "v": [
        "hogy csak a mezőket lehessen kitölteni",
        "hogy kisebb legyen",
        "hogy ne lehessen nyomtatni",
        "hogy színes legyen"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi a neve az EU egységes önéletrajzformátumának?",
       "v": [
        "Europass",
        "Europass önéletrajz"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "Europass",
       "m": "az Európai Unió egységes, online szerkeszthető önéletrajza"
      },
      {
       "f": "űrlapmező",
       "m": "a dokumentum kitölthető eleme, például jelölőnégyzet vagy legördülő lista"
      },
      {
       "f": "forráshivatkozás",
       "m": "a felhasznált mű pontos, visszakereshető megadása"
      }
     ]
    }
   ]
  },
  {
   "cim": "Számítógépes grafika",
   "leckek": [
    {
     "id": "pixeleksznekkpformtumok41-44",
     "cim": "Pixelek, színek, képformátumok",
     "o": "41–44",
     "cel": [
      "kiszámolod egy kép tárigényét",
      "tudod, mi a felbontás, a színmélység és az RGB",
      "jpg, png és gif közül a megfelelőt választod",
      "megkülönbözteted a ppi-t és a dpi-t, és értelmezed a képarányt"
     ],
     "b": [
      {
       "t": "p",
       "s": "A digitális fénykép apró színes négyzetekből, **képpontokból** (pixelekből) áll, mint egy mozaik. A **felbontás** azt mondja meg, hány képpontból: 1920 × 1080 például kb. 2 millió pont."
      },
      {
       "t": "h",
       "s": "Színmélység"
      },
      {
       "t": "p",
       "s": "Egy képpont színét bitekkel írjuk le. 1 biten 2 szín, 8 biten 256, 24 biten 16,7 millió szín különböztethető meg. A 24 bit három részre oszlik: 8 bit vörös, 8 zöld, 8 kék. Ez az **additív** színkeverés: fényeket adunk össze, mind a három teljes erővel fehéret ad."
      },
      {
       "t": "abra",
       "s": "kepmeret"
      },
      {
       "t": "h",
       "s": "Tömörítés"
      },
      {
       "t": "tab",
       "s": [
        [
         "Formátum",
         "Tömörítés",
         "Mire jó?"
        ],
        [
         "jpg",
         "veszteséges",
         "fénykép"
        ],
        [
         "png",
         "veszteségmentes, átlátszóság",
         "logó, képernyőkép"
        ],
        [
         "gif",
         "legfeljebb 256 szín, animáció",
         "egyszerű mozgókép"
        ],
        [
         "bmp",
         "általában nincs",
         "ritkán használjuk"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Veszteséges:** eldob részleteket, amelyeket a szem alig vesz észre. Minden újramentés tovább ront a képen. **Veszteségmentes:** az eredeti képpontról képpontra visszaállítható."
      },
      {
       "t": "abra",
       "s": "nagyitas"
      },
      {
       "t": "h",
       "s": "Megapixel és képarány"
      },
      {
       "t": "p",
       "s": "12 megapixel például 4000 × 3000 képpont: 12 millió. A **képarány** itt 4 : 3. A videó 16 : 9, a klasszikus fotópapír 3 : 2. Ha más arányú helyre teszed a képet, vagy levágsz belőle, vagy üres sáv marad."
      },
      {
       "t": "h",
       "s": "A 32 bites szín"
      },
      {
       "t": "p",
       "s": "24 bit a színnek (3 · 8), és 8 bit az **alfának**, vagyis az átlátszóságnak. Az alfa 0–255 közötti szám: 0 teljesen átlátszó, 255 teljesen takar."
      },
      {
       "t": "h",
       "s": "ppi vagy dpi?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Rövidítés",
         "Mit számol?",
         "Hol?"
        ],
        [
         "ppi (pixel per inch)",
         "képpontok 1 hüvelyken",
         "kijelző, digitális kép"
        ],
        [
         "dpi (dot per inch)",
         "festékpontok 1 hüvelyken",
         "nyomtató, lapolvasó"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Szép fotónyomathoz kb. 300 képpont kell hüvelykenként. A 4000 képpont széles kép így 4000 : 300 ≈ 13,3 hüvelyk, azaz kb. **34 cm** széles lehet."
      },
      {
       "t": "h",
       "s": "Mekkora fájl lesz?"
      },
      {
       "t": "p",
       "s": "A bmp egy 54 bájtos fejlécből és a nyers képpontokból áll. Egy 36 megapixeles kép három formátumban nagyjából: bmp 103, png 41,5, jpg 20,4 MB. A jpg arányát mentéskor a **minőség** csúszka szabja meg."
      },
      {
       "t": "tipp",
       "s": "Ismert képszerkesztők: GIMP (ingyenes), Photoshop, Lightroom, PaintShop Pro, böngészőben a Pixlr vagy a Photopea."
      }
     ],
     "gy": [
      {
       "f": "Mekkora tömörítetlenül egy 800 × 600 képpontos, 24 bites kép?",
       "m": [
        {
         "t": "p",
         "s": "800 · 600 = 480 000 képpont. 24 bit = 3 bájt. 480 000 · 3 = **1 440 000 bájt**, vagyis kb. 1,37 MiB."
        }
       ]
      },
      {
       "f": "Egy logót kell átlátszó háttérrel menteni. Melyik formátum a jó, és miért nem a jpg?",
       "m": [
        {
         "t": "p",
         "s": "PNG. A jpg nem tud átlátszóságot, és az éles szélek mellett foltos lesz."
        }
       ]
      },
      {
       "f": "Mekkora a tárigénye egy 16 megapixeles, 24 bites bmp képnek?",
       "m": [
        {
         "t": "p",
         "s": "16 000 000 · 3 = 48 000 000 bájt, a fejléc 54 bájtja elhanyagolható. 48 000 000 : 1 048 576 ≈ **45,8 MiB**."
        }
       ]
      },
      {
       "f": "Egy 1200 × 800 képpontos képet 300 dpi-vel nyomtatsz. Mekkora lesz papíron?",
       "m": [
        {
         "t": "p",
         "s": "1200 : 300 = 4 hüvelyk = 10,16 cm széles, 800 : 300 ≈ 2,67 hüvelyk ≈ **6,8 cm** magas. Plakátra tehát kevés."
        }
       ]
      },
      {
       "f": "Rajzolj „20%-os lejtő” közlekedési táblát 400 × 400 képpontos vászonra!",
       "m": [
        {
         "t": "p",
         "s": "Piros keretes, fehér háromszög; benne fekete, lejtős háromszög és a 20% felirat. Ments png-be: éles szélek, kevés szín. Jpg-nél a piros szélek mellett elmosódott foltok lennének."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Hány szín ábrázolható 8 biten?",
       "v": [
        "256",
        "8",
        "16",
        "16 millió"
       ],
       "m": "2⁸ = 256."
      },
      {
       "t": "v",
       "k": "Melyik formátum veszteséges?",
       "v": [
        "jpg",
        "png",
        "bmp",
        "svg"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi lesz a teljes vörös, zöld és kék fény összege?",
       "v": [
        "fehér",
        "fekete",
        "barna",
        "szürke"
       ],
       "m": "Fényt adunk össze, nem festéket."
      },
      {
       "t": "be",
       "k": "Hány bájt egy 100 × 100-as, 24 bites kép tömörítetlenül?",
       "v": [
        "30000",
        "30 000 bájt",
        "30000 bájt"
       ],
       "m": "100 · 100 · 3."
      },
      {
       "t": "v",
       "k": "Mit jelent a 0 érték az alfa-csatornán?",
       "v": [
        "teljesen átlátszó",
        "fekete",
        "teljesen takar",
        "hibás képpont"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány megapixeles a 4000 × 3000 képpontos kép?",
       "v": [
        "12",
        "12 MP",
        "12 megapixel"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "pixel (képpont)",
       "m": "a digitális kép legkisebb, egyszínű egysége"
      },
      {
       "f": "színmélység",
       "m": "egy képpont színének leírására használt bitek száma"
      },
      {
       "f": "veszteséges tömörítés",
       "m": "kisebb fájl részletek végleges elhagyásával"
      },
      {
       "f": "képarány",
       "m": "a kép szélességének és magasságának aránya"
      },
      {
       "f": "dpi",
       "m": "a nyomtató vagy lapolvasó pontjainak száma hüvelykenként"
      }
     ]
    },
    {
     "id": "kijellseksrtegek45-53",
     "cim": "Kijelölések és rétegek",
     "o": "45–53",
     "cel": [
      "kiválasztod a feladathoz illő kijelölőeszközt",
      "rétegekkel és maszkkal dolgozol, az eredeti kép épségben marad",
      "érted az átlátszóságot és az alfa-csatornát",
      "kijelöléseket kombinálsz, és alakzatot rajzolsz kijelölésből"
     ],
     "b": [
      {
       "t": "p",
       "s": "Képszerkesztőben (például a GIMP-ben) minden művelet a **kijelölt területre** hat."
      },
      {
       "t": "tab",
       "s": [
        [
         "Eszköz",
         "Mikor?"
        ],
        [
         "téglalap, ellipszis",
         "szabályos forma"
        ],
        [
         "szabadkézi (lasszó)",
         "szabálytalan körvonal"
        ],
        [
         "varázspálca",
         "összefüggő, hasonló színű folt"
        ],
        [
         "szín szerinti",
         "hasonló szín az egész képen"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Shift lenyomásával bővítesz, Ctrl-lal elveszel a kijelölésből. A **lágy perem** elmossa a határt, így nem látszik kivágottnak a figura."
      },
      {
       "t": "h",
       "s": "Rétegek"
      },
      {
       "t": "p",
       "s": "Képzelj el egymásra tett fóliákat: mindegyikre külön rajzolsz, felülről nézve egy kép. Ha a felirat külön rétegen van, a háttér sértetlen marad. A réteg **átlátszatlansága** 0% (láthatatlan) és 100% (takar) között állítható."
      },
      {
       "t": "h",
       "s": "Maszk és alfa-csatorna"
      },
      {
       "t": "p",
       "s": "Az **alfa-csatorna** minden képponthoz tárolja, mennyire átlátszó. A **rétegmaszk** ennek kényelmes formája: fehér = látszik, fekete = nem látszik, szürke = félig. Nem töröl semmit, bármikor visszafesthető."
      },
      {
       "t": "tipp",
       "s": "Dolgozz a program saját formátumában (GIMP: xcf), mert az megőrzi a rétegeket. A jpg egyetlen réteggé lapítja a képet."
      },
      {
       "t": "h",
       "s": "Kijelölések kombinálása (GIMP)"
      },
      {
       "t": "tab",
       "s": [
        [
         "Művelet",
         "Billentyű"
        ],
        [
         "hozzáadás",
         "Shift nyomva a kijelölés megkezdésekor"
        ],
        [
         "kivonás",
         "Ctrl"
        ],
        [
         "metszet",
         "Ctrl + Shift"
        ],
        [
         "megfordítás (invertálás)",
         "Ctrl + I"
        ],
        [
         "kijelölés megszüntetése",
         "Ctrl + Shift + A"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Négyzethez, körhöz **kijelölés közben** nyomd le a Shiftet. A Kijelölés menüben szűkíthetsz, bővíthetsz, sőt **keretet** is csinálhatsz: így lesz a körből gyűrű."
      },
      {
       "t": "p",
       "s": "A lasszóval húzhatsz szabadon, vagy kattintgathatsz: ilyenkor egyenes szakaszok kötik össze a pontokat. Pontos munkához kapcsold be a **rácsot** és húzz **segédvonalat** a vonalzóról."
      },
      {
       "t": "tipp",
       "s": "A pixelgrafikában nincs „kör objektum”. Alakzatot így rajzolsz: **kijelölés → kitöltés a festékesvödörrel**, vagy a kijelölés körberajzolása."
      },
      {
       "t": "h",
       "s": "Réteggel dolgozni"
      },
      {
       "t": "ul",
       "s": [
        "Beillesztéskor **lebegő réteg** keletkezik: döntsd el, új réteg lesz belőle, vagy lehorgonyzod az aktívra.",
        "Szem ikon: réteg elrejtése. Húzással változik a sorrend.",
        "Kettős kattintás a néven: **nevezd el** a rétegeket! „Réteg 7 másolata” nem segít.",
        "Kockás (pepita) háttér = ott nincs képpont, átlátszó."
       ]
      },
      {
       "t": "h",
       "s": "Miért lett fehér, amit töröltem?"
      },
      {
       "t": "p",
       "s": "A jpg képnek nincs alfa-csatornája, ezért a törlés helyére a háttérszín kerül. Jobb gomb a rétegen > **Alfa-csatorna hozzáadása**, és máris átlátszó lesz. Mentésnél ügyelj: az átlátszóságot png tudja, jpg nem."
      },
      {
       "t": "h",
       "s": "Háttércsere maszkkal"
      },
      {
       "t": "ol",
       "s": [
        "erdo.jpg alul, par.jpg felül, külön rétegen.",
        "A pár rétegre fehér maszk: egyelőre minden látszik.",
        "Kattints **a maszkra**, lasszóval jelöld körbe az embereket.",
        "Ctrl + I: most a háttér van kijelölve.",
        "Töltsd ki feketével: eltűnik a régi háttér. Átmenetes kitöltéssel fokozatosan olvad át."
       ]
      },
      {
       "t": "hiba",
       "s": "Ha a maszk helyett magára a képre festesz, tényleg fekete lesz a kép. Nézd meg, melyik kis ikon körül van keret!"
      }
     ],
     "gy": [
      {
       "f": "Készíts „kettős látás” hatást a par.jpg képből!",
       "m": [
        {
         "t": "p",
         "s": "Nyisd meg a képet, kettőzd meg a réteget, a felsőt told el 20–30 képponttal oldalra, és állítsd az átlátszatlanságát 50%-ra."
        }
       ],
       "fo": [
        {
         "u": "9/retegek/1_pelda/par.jpg",
         "n": "par.jpg",
         "m": 155459
        }
       ]
      },
      {
       "f": "Az auto.jpg képen csak az autó maradjon színes!",
       "m": [
        {
         "t": "p",
         "s": "Kettőzd meg a réteget. A felsőt alakítsd szürkeárnyalatossá (telítettség csökkentése), adj hozzá fehér maszkot, és az autó helyén feketével fess: ott átlátszik az alsó, színes réteg."
        }
       ],
       "fo": [
        {
         "u": "9/retegek/2_pelda/auto.jpg",
         "n": "auto.jpg",
         "m": 256609
        }
       ]
      },
      {
       "f": "A szem.jpg és a par.jpg képből készíts tükröződést a szemben!",
       "m": [
        {
         "t": "p",
         "s": "A pár külön rétegre kerül, a hátterét lágy peremű kijelöléssel törlöd, kicsinyíted, a pupilla fölé viszed, és az átlátszatlanságát kb. 55%-ra állítod."
        }
       ],
       "fo": [
        {
         "u": "9/retegek/3_pelda/szem.jpg",
         "n": "szem.jpg",
         "m": 141254
        },
        {
         "u": "9/retegek/3_pelda/par.jpg",
         "n": "par.jpg",
         "m": 155459
        }
       ]
      },
      {
       "f": "Rajzolj 400 × 400-as képkeretet, 40 képpont széles kerettel!",
       "m": [
        {
         "t": "p",
         "s": "Új kép 400 × 400. Mindent kijelölsz, kitöltöd barnával. Téglalap-kijelölés a (40; 40) ponttól, 320 × 320 méretben, majd Delete (alfa-csatornával). A közepe átlátszó, png-be mentve bármilyen képre rátehető."
        }
       ]
      },
      {
       "f": "Rajzolj kulcslyukat két kijelölésből!",
       "m": [
        {
         "t": "p",
         "s": "160 képpont átmérőjű kör, majd Shifttel hozzáadva egy lefelé szélesedő trapéz (lasszó, kattintgatva). A kettő egyetlen kijelölés. Töltsd ki feketével. A pontos középhez húzz függőleges segédvonalat 50%-ra."
        }
       ]
      },
      {
       "f": "Egy fekete-fehér 1956-os fotón legyen színes a zászló, úgy, hogy a gyűrődések látszódjanak!",
       "m": [
        {
         "t": "p",
         "s": "Új réteg, mód: **Szorzás** vagy Szín. A zászló sávjait lasszóval kijelölve kitöltöd pirossal, zölddel; a fehér sáv marad. A szorzás miatt a fotó árnyékai átütnek a színen, ezért látszik a gyűrődés."
        }
       ]
      },
      {
       "f": "Emeld az előtérbe a kivágott párt! Az erdo.jpg legyen a háttér, a par.jpg fölötte.",
       "m": [
        {
         "t": "p",
         "s": "Mindkét képet külön rétegként nyitod meg, a réteg neve „háttér” és „pár”. A pár rétegen alfa-csatornát adsz hozzá, kijelölöd a hátterüket, és törlöd: átlátszik az erdő. A kijelölés szélét 1–2 képponttal lágyítod, hogy ne legyen „ollóval vágott” hatása."
        }
       ],
       "fo": [
        {
         "u": "9/retegek/kivagas_pelda/erdo.jpg",
         "n": "erdo.jpg",
         "m": 547007
        },
        {
         "u": "9/retegek/kivagas_pelda/par.jpg",
         "n": "par.jpg",
         "m": 221785
        }
       ]
      },
      {
       "f": "Két képet készíts 800 × 800 képpontban az erdo.jpg és a szemet.jpg fotóból: egyet szeméttel, egyet nélküle! Mire használnád?",
       "m": [
        {
         "t": "p",
         "s": "Mindkettőt négyzetre vágod, majd 800 × 800-ra méretezed. A szemetet külön rétegre teszed, így a láthatóság (szem ikon) ki- és bekapcsolásával két kép menthető ugyanabból a munkából. Jó plakátnak: „Ilyen volt – ilyen lehetne.”"
        }
       ],
       "fo": [
        {
         "u": "9/retegek/hattercsere_feladat/erdo.jpg",
         "n": "erdo.jpg",
         "m": 374798
        },
        {
         "u": "9/retegek/hattercsere_feladat/szemet.jpg",
         "n": "szemet.jpg",
         "m": 381426
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit jelent a fekete a rétegmaszkon?",
       "v": [
        "ott a réteg nem látszik",
        "ott fekete lesz a kép",
        "ott élesebb",
        "ott zárolt"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Egyszínű, összefüggő eget kell kijelölni. Mivel?",
       "v": [
        "varázspálcával",
        "ellipszissel",
        "szövegeszközzel",
        "útvonallal"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért jobb a maszk, mint a törlés?",
       "v": [
        "visszaállítható",
        "kisebb fájl",
        "több színt ad",
        "gyorsabban nyomtat"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi a GIMP saját, rétegeket megőrző formátuma?",
       "v": [
        "xcf",
        ".xcf"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Töröltél egy jpg kép hátteréből, és fehér lett. Mi hiányzik?",
       "v": [
        "az alfa-csatorna",
        "a lasszó",
        "a vágólap",
        "a felbontás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelöl a pepita (kockás) terület?",
       "v": [
        "átlátszó részt",
        "hibás képet",
        "rácsot",
        "kijelölést"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "réteg",
       "m": "a kép egymás fölé helyezett, külön szerkeszthető szintje"
      },
      {
       "f": "alfa-csatorna",
       "m": "a képpontok átlátszóságát tároló adat"
      },
      {
       "f": "rétegmaszk",
       "m": "a réteg láthatóságát fekete-fehér árnyalatokkal szabályozó segédkép"
      },
      {
       "f": "invertálás",
       "m": "a kijelölés megfordítása: ami kint volt, bent lesz"
      },
      {
       "f": "lebegő réteg",
       "m": "beillesztett, még véglegesen el nem helyezett réteg"
      }
     ],
     "fo": [
      {
       "c": "Kettős látás",
       "z": null,
       "l": [
        {
         "u": "9/retegek/1_pelda/par.jpg",
         "n": "par.jpg",
         "m": 155459
        }
       ]
      },
      {
       "c": "Kivágás és háttér",
       "z": null,
       "l": [
        {
         "u": "9/retegek/kivagas_pelda/erdo.jpg",
         "n": "erdo.jpg",
         "m": 547007
        },
        {
         "u": "9/retegek/kivagas_pelda/par.jpg",
         "n": "par.jpg",
         "m": 221785
        }
       ]
      },
      {
       "c": "Színes autó",
       "z": null,
       "l": [
        {
         "u": "9/retegek/2_pelda/auto.jpg",
         "n": "auto.jpg",
         "m": 256609
        }
       ]
      },
      {
       "c": "Tükröződés a szemben",
       "z": null,
       "l": [
        {
         "u": "9/retegek/3_pelda/szem.jpg",
         "n": "szem.jpg",
         "m": 141254
        },
        {
         "u": "9/retegek/3_pelda/par.jpg",
         "n": "par.jpg",
         "m": 155459
        }
       ]
      },
      {
       "c": "Szemét az erdőben",
       "z": null,
       "l": [
        {
         "u": "9/retegek/hattercsere_feladat/erdo.jpg",
         "n": "erdo.jpg",
         "m": 374798
        },
        {
         "u": "9/retegek/hattercsere_feladat/szemet.jpg",
         "n": "szemet.jpg",
         "m": 381426
        }
       ]
      }
     ]
    },
    {
     "id": "szvegakpenkpszerkesztsmo54-62",
     "cim": "Szöveg a képen, képszerkesztés mobilon",
     "o": "54–62",
     "cel": [
      "feliratot helyezel képre, körvonallal vagy képpel kitöltve",
      "szöveget futtatsz útvonalra",
      "telefonon is megoldod az alapvető javításokat",
      "képpel kitöltött és ívelt feliratot készítesz lépésről lépésre"
     ],
     "b": [
      {
       "t": "p",
       "s": "A felirat **szövegrétegre** kerül, ezért később is átírható. Ha képpontokká alakítod, már csak rajz."
      },
      {
       "t": "ul",
       "s": [
        "**Körvonal:** jelöld ki a betűk képpontjait, új rétegen rajzold körbe a kijelölést.",
        "**Képpel kitöltött betű:** a kép fölött jelöld ki a betűformát, fordítsd meg a kijelölést, és töröld a többit.",
        "**Szöveg útvonalon:** rajzolj görbét (útvonalat), majd igazítsd hozzá a szöveget."
       ]
      },
      {
       "t": "h",
       "s": "Telefonon"
      },
      {
       "t": "p",
       "s": "A beépített szerkesztő ezt tudja: vágás, forgatás, fényerő, kontraszt, szűrő, felirat. Külön alkalmazás kell a rétegekhez és a háttér eltávolításához. Kis kijelzőn nehéz pontosan kijelölni, ezért finom munkához a számítógép kényelmesebb."
      },
      {
       "t": "hiba",
       "s": "Más arcát a tudta nélkül viccből átszerkeszteni és megosztani nem vicc: a képmás személyes adat, és a másiknak árthatsz vele."
      },
      {
       "t": "h",
       "s": "Képpel kitöltött felirat"
      },
      {
       "t": "ol",
       "s": [
        "Alul a kép (például erdő), fölötte vastag, nagy szöveg.",
        "A szövegrétegen jobb gomb: **Alfa a kijelöléshez** – most a betűk vannak kijelölve.",
        "Kattints a képrétegre. A kijelölés megmarad!",
        "Ctrl + I, majd Delete: a betűkön kívüli rész eltűnik.",
        "Rejtsd el a szövegréteget. A betűkben az erdő látszik."
       ]
      },
      {
       "t": "h",
       "s": "Szöveg hullámon"
      },
      {
       "t": "p",
       "s": "Rajzolj görbét az **Útvonal** eszközzel: kattintás és húzás. Jobb gomb a szövegrétegen: Szöveg az útvonal mentén. A keletkezett útvonalat jelöld ki, és egy **új rétegen** töltsd ki. Torzítani a Szűrők > Torzítás menüben tudsz."
      },
      {
       "t": "hiba",
       "s": "Ha a szövegréteget egyesíted egy másikkal, képponttá válik: elírást már nem tudsz javítani benne. Egyesítés előtt ments másolatot xcf-ben."
      },
      {
       "t": "h",
       "s": "Klónozás: ami nincs, azt pótold"
      },
      {
       "t": "p",
       "s": "A **klónozó** (Clone) a kép egyik részét másolja a másikra. Ctrl + kattintás a mintára, majd festés a javítandó helyre. A **gyógyító** ecset ugyanez, de a fényerőt is hozzáigazítja a környezethez, ezért bőrhibára, karcra ez a jobb."
      },
      {
       "t": "ul",
       "s": [
        "Kis, puha szélű ecsettel, sok rövid mozdulattal dolgozz.",
        "Gyakran vegyél új mintát, különben ismétlődő mintázat árulkodik.",
        "Új rétegen dolgozz: így az eredeti megmarad."
       ]
      },
      {
       "t": "h",
       "s": "Képernyőkép és telefon"
      },
      {
       "t": "p",
       "s": "A képernyőkép (Windows: Win + Shift + S) hibabejelentéshez, útmutatóhoz aranyat ér: egy piros nyíl többet mond három mondatnál. Előtte takard ki rajta a neveket, címeket, jelszavakat!"
      }
     ],
     "gy": [
      {
       "f": "Készíts plakátot az iskolai sportnapra telefonnal! Mi a három legfontosabb szempont?",
       "m": [
        {
         "t": "p",
         "s": "Nagy kontrasztú, olvasható cím; kevés szöveg (mi, mikor, hol); saját vagy szabadon használható kép."
        }
       ]
      },
      {
       "f": "Hogyan tünteted el a kép szélén belógó ujjat, és hogyan a háttérben álló szemetest?",
       "m": [
        {
         "t": "p",
         "s": "Az ujjat körbevágással. A szemetest retusálással (klónozó, javítóecset vagy „objektum eltávolítása”), amely a környező mintát másolja rá."
        }
       ]
      },
      {
       "f": "Készíts 1600 × 800-as „nyitott ajtó” képet: bal fele zárt, jobb fele nyitott, mögötte erdő!",
       "m": [
        {
         "t": "p",
         "s": "Vászon 1600 × 800, segédvonal 800-nál. Bal félre az ajtó képe. Jobb félre az erdő, fölé az ajtólap Perspektíva eszközzel keskenyebbre nyomva. Mentés: xcf és png."
        }
       ]
      },
      {
       "f": "Szülinapi meghívó telefonon: milyen rétegek kellenek?",
       "m": [
        {
         "t": "p",
         "s": "Alul a háttérkép (halványítva), fölötte félig átlátszó világos téglalap az olvashatóságért, ezen a szöveg: ki, mikor, hol, meddig válaszolj. Legfelül egy-két díszítés átlátszó png-ből."
        }
       ]
      },
      {
       "f": "Egy régi fotót hosszú karc szel ketté. Hogyan javítod?",
       "m": [
        {
         "t": "p",
         "s": "Beolvasás legalább 300 dpi-vel, új réteg, gyógyító ecset a karcnál kicsit szélesebb mérettel. A minta mindig a karc **közvetlen közeléből** jöjjön. Szemnél, szájnál a klónozó a pontosabb, kis ecsettel."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért jó a külön szövegréteg?",
       "v": [
        "később is átírható a szöveg",
        "kisebb lesz a kép",
        "jpg-ben is megmarad",
        "nem kell menteni"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mivel távolítasz el zavaró részt a kép széléről?",
       "v": [
        "körbevágással",
        "szűrővel",
        "felirattal",
        "fényerővel"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit használsz, ha a felirat íven fusson?",
       "v": [
        "útvonalat",
        "táblázatot",
        "hasábot",
        "varázspálcát"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a különbség a klónozó és a gyógyító ecset között?",
       "v": [
        "a gyógyító a környezet fényéhez igazít",
        "a klónozó csak szöveget másol",
        "nincs különbség",
        "a gyógyító csak fekete-fehér képen működik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire figyelj képernyőkép megosztása előtt?",
       "v": [
        "ne látszódjon rajta személyes adat",
        "legyen jpg",
        "legyen rajta dátum",
        "legyen színes"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "útvonal",
       "m": "pontokkal megadott, alakítható görbe a rajzolóprogramokban"
      },
      {
       "f": "retusálás",
       "m": "a kép hibáinak, zavaró részleteinek javítása"
      },
      {
       "f": "klónozás",
       "m": "a kép egy részletének átfestése a kép másik helyére"
      },
      {
       "f": "képernyőkép",
       "m": "a képernyő pillanatnyi tartalmáról készült kép"
      }
     ]
    }
   ]
  },
  {
   "cim": "Multimédiás dokumentumok",
   "leckek": [
    {
     "id": "videfogalmaksjogok63-65",
     "cim": "Videó: fogalmak és jogok",
     "o": "63–65",
     "cel": [
      "tudod, mikor kell engedélyt kérni a felvételhez",
      "érted a képkockaszám, a felbontás és a zoom jelentését",
      "megindokolod, miért elég a változásokat tárolni"
     ],
     "b": [
      {
       "t": "p",
       "s": "A felismerhető **arckép és hang személyes adat**. Az Európai Unió adatvédelmi rendelete, a **GDPR** 2018 májusa óta kötelező. A szereplők hozzájárulása kell a felvételhez és a közzétételhez is; ezek külön dolgok. Tömegfelvételnél és közszereplő nyilvános szereplésénél nem kell egyenként engedély."
      },
      {
       "t": "h",
       "s": "Műszaki fogalmak"
      },
      {
       "t": "tab",
       "s": [
        [
         "Fogalom",
         "Jelentése"
        ],
        [
         "FPS",
         "képkocka másodpercenként; 24 fölött folyamatosnak látjuk, 60 lassításhoz jó"
        ],
        [
         "HD Ready",
         "1280 × 720"
        ],
        [
         "Full HD",
         "1920 × 1080"
        ],
        [
         "4K UHD",
         "3840 × 2160"
        ],
        [
         "képarány",
         "szélesség : magasság, ma általában 16 : 9"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Optikai zoom:** a lencse nagyít, minden képpont megmarad. **Digitális zoom:** a program kivág egy részt és felnagyítja, ezért pixeles lesz. Inkább menj közelebb!"
      },
      {
       "t": "tipp",
       "s": "A videó nagyrészt egymáshoz hasonló képekből áll. A tömörítés ezért főleg a **változásokat** tárolja. Ismert fájltípusok: MP4, MOV, AVI."
      },
      {
       "t": "h",
       "s": "Ráutaló magatartás"
      },
      {
       "t": "p",
       "s": "Hozzájárulást szóban, írásban és **ráutaló magatartással** is lehet adni: valaki a kamera elé áll és integet. Ez azonban bizonytalan. Iskolai rendezvénynél írásos hozzájárulás a biztos, kiskorúnál a szülőtől. A hozzájárulás **visszavonható**, és joga van kérni a kép törlését."
      },
      {
       "t": "h",
       "s": "Hány kocka kell?"
      },
      {
       "t": "p",
       "s": "24 FPS már folyamatos mozgás, de ha lelassítod felére, másodpercenként csak 12 kocka jut, és szaggat. Lassításhoz ezért 60, 120, 240 FPS-sel vegyél fel. A régi némafilmeket 16–20 körüli, nem is egyenletes sebességgel tekerték, ezért sietősek ma az alakok."
      },
      {
       "t": "h",
       "s": "Számoljunk!"
      },
      {
       "t": "p",
       "s": "Nyers Full HD, 24 bit, 30 FPS, 1 másodperc:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "1920 · 1080 · 3 bájt · 30 = 186 624 000 bájt ≈ 178 MiB"
      },
      {
       "t": "p",
       "s": "Egy perc több mint 10 GB lenne! A telefon mégis kb. 100–150 MB-ot ment, mert a tömörítés **teljes képet csak ritkán** tárol, a kettő között csak azt írja le, mi mozdult el."
      }
     ],
     "gy": [
      {
       "f": "Hány képkocka van egy 2 perces, 30 FPS-es videóban?",
       "m": [
        {
         "t": "p",
         "s": "2 · 60 · 30 = **3600** képkocka."
        }
       ]
      },
      {
       "f": "Osztálykiránduláson videóztál. Feltöltheted a közösségi oldalra?",
       "m": [
        {
         "t": "p",
         "s": "Csak ha minden felismerhető szereplő beleegyezett a közzétételbe (kiskorúnál a szülő is). Az, hogy belemosolygott a kamerába, a felvételre vonatkozik, nem az internetre."
        }
       ]
      },
      {
       "f": "Mennyi hely kell 10 perc videóhoz, ha a beállítás 16 megabit/másodperc?",
       "m": [
        {
         "t": "p",
         "s": "16 Mb/s = 2 MB/s. 10 perc = 600 s. 600 · 2 = **1200 MB**, azaz 1,2 GB."
        }
       ]
      },
      {
       "f": "240 FPS-sel felvett 2 másodperces ugrást 30 FPS-sel játszol le. Meddig tart?",
       "m": [
        {
         "t": "p",
         "s": "480 kocka : 30 = **16 másodperc**, vagyis nyolcszoros lassítás, szaggatás nélkül."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik zoom rontja a képminőséget?",
       "v": [
        "a digitális",
        "az optikai",
        "mindkettő",
        "egyik sem"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a Full HD felbontása?",
       "v": [
        "1920 × 1080",
        "1280 × 720",
        "3840 × 2160",
        "800 × 600"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi számít személyes adatnak?",
       "v": [
        "mindhárom: arckép, hang, név",
        "csak a név",
        "csak a személyi szám",
        "csak a lakcím"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány képkockából áll 10 másodperc 24 FPS mellett?",
       "v": [
        "240"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell 60 vagy több FPS lassításhoz?",
       "v": [
        "így lassítva is jut elég kocka egy másodpercre",
        "mert szebb a színe",
        "mert kisebb a fájl",
        "mert halkabb"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "FPS",
       "m": "képkockák száma másodpercenként"
      },
      {
       "f": "GDPR",
       "m": "az Európai Unió általános adatvédelmi rendelete"
      },
      {
       "f": "optikai zoom",
       "m": "lencsével végzett, minőségvesztés nélküli nagyítás"
      },
      {
       "f": "ráutaló magatartás",
       "m": "viselkedéssel kifejezett hozzájárulás"
      }
     ]
    },
    {
     "id": "videksztsetelefonon66-70",
     "cim": "Videó készítése telefonon",
     "o": "66–70",
     "cel": [
      "megtervezel egy rövid videót",
      "vágsz, feliratot és hangot adsz hozzá",
      "ellenőrzöd a kész munkát",
      "rendszerezed az anyagot, és kollázst, feliratot, hangot kezelsz"
     ],
     "b": [
      {
       "t": "h",
       "s": "Előbb terv, aztán kamera"
      },
      {
       "t": "ol",
       "s": [
        "**Üzenet:** egy mondatban, miről szól.",
        "**Jelenetek:** 4–6 beállítás, mindegyikhez idő.",
        "**Felvétel:** fekvő telefon, stabil kéz vagy állvány, fény a hátad mögül.",
        "**Vágás:** ami nem segíti az üzenetet, kimarad.",
        "**Felirat, hang:** olvasható idejű felirat, halk háttérzene.",
        "**Exportálás:** Full HD, MP4."
       ]
      },
      {
       "t": "p",
       "s": "A szerkesztő **idővonalon** mutatja a klipeket. A vágás itt csak kijelöl: az eredeti felvétel megmarad. Képekből is készíthetsz videót: képenként 3–4 másodperc elég."
      },
      {
       "t": "hiba",
       "s": "Slágert a videó alá tenni szerzői jogi gond, akkor is, ha megvetted a zenét. Keress szabadon használható zenét, vagy vedd fel a sajátodat!"
      },
      {
       "t": "h",
       "s": "A gesztenyefa virága lépésről lépésre"
      },
      {
       "t": "ol",
       "s": [
        "**Album:** minden kép, videó, hang egyetlen mappában legyen, mielőtt elkezded.",
        "**Vászon:** képarány 16 : 9 (telefonos megosztáshoz 9 : 16).",
        "**Kollázs** az elejére: 3 kép egyben, vékony kerettel.",
        "Képek hozzáadása, sorrend, 3–4 másodperc darabonként.",
        "**Üres sávok** kitöltése: a kép elmosott, nagyított mása vagy egy szín.",
        "**Felirat:** be- és kiúszó animáció, de olvasás közben ne mozogjon.",
        "**Hang:** zene, effekt vagy saját narráció, külön sávon. A narráció alatt vidd le a zenét kb. 20%-ra.",
        "**Vágás:** a két végéről nyírsz, középről kivágsz, vagy kettéosztasz.",
        "Mutasd meg valakinek közzététel előtt: érti-e magyarázat nélkül?"
       ]
      },
      {
       "t": "p",
       "s": "Vágás előtt nézd végig a **teljes** nyersanyagot, és jegyezd fel a jó részek idejét!"
      },
      {
       "t": "h",
       "s": "Sablonok"
      },
      {
       "t": "p",
       "s": "Az online szerkesztők kész videósablonokat adnak: kicseréled a képet, szöveget, színt, logót. Gyors, de nézd meg, tesz-e vízjelet a videóra, és mire használhatod."
      }
     ],
     "gy": [
      {
       "f": "A g1–g8.jpg képekből és a hatter.jpg háttérből készíts 30 másodperces videót a gesztenyefa virágáról!",
       "m": [
        {
         "t": "p",
         "s": "8 kép · 3,5 s = 28 s, plusz 2 s címfelirat. Képarány 16 : 9. A képek nyílási sorrendben, egyféle finom áttűnéssel, halk zenével, amely a végén elhalkul."
        }
       ],
       "fo": [
        {
         "u": "9/video/g1.jpg",
         "n": "g1.jpg",
         "m": 2564431
        },
        {
         "u": "9/video/g2.jpg",
         "n": "g2.jpg",
         "m": 2587257
        },
        {
         "u": "9/video/g3.jpg",
         "n": "g3.jpg",
         "m": 2541954
        },
        {
         "u": "9/video/g4.jpg",
         "n": "g4.jpg",
         "m": 2851852
        },
        {
         "u": "9/video/g5.jpg",
         "n": "g5.jpg",
         "m": 2661983
        },
        {
         "u": "9/video/g6.jpg",
         "n": "g6.jpg",
         "m": 2597031
        },
        {
         "u": "9/video/g7.jpg",
         "n": "g7.jpg",
         "m": 2431325
        },
        {
         "u": "9/video/g8.jpg",
         "n": "g8.jpg",
         "m": 2274958
        },
        {
         "u": "9/video/hatter.jpg",
         "n": "hatter.jpg",
         "m": 7545419
        }
       ]
      },
      {
       "f": "Mi az a time-lapse?",
       "m": [
        {
         "t": "p",
         "s": "Lassú folyamat ritkán felvett képekből, gyorsítva lejátszva. Ha percenként 1 képet készítesz 5 órán át, 300 kép lesz, ami 30 FPS-sel 10 másodperc."
        }
       ]
      },
      {
       "f": "Tervezz 60 másodperces, háromfős csoportmunkát az egészséges életmódról! Oszd be az időt!",
       "m": [
        {
         "t": "p",
         "s": "0–5 s: kérdés a kamerába. 5–20 s: mozgás, 3 vágás. 20–35 s: étkezés. 35–50 s: alvás, lelki egészség. 50–60 s: üzenet és stáblista. Szerepek: operatőr, szereplő, vágó. Közös mappa: `nyersanyag`, `zene`, `kesz`."
        }
       ]
      },
      {
       "f": "Miért kell a feliratnak legalább 3 másodperc?",
       "m": [
        {
         "t": "p",
         "s": "Az olvasóknak meg kell találni és végig kell olvasni. Jó próba: olvasd fel hangosan kétszer, annyi ideig maradjon kint."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi az első lépés?",
       "v": [
        "a terv",
        "a zene kiválasztása",
        "az exportálás",
        "a szűrő"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Merről jöjjön a fény?",
       "v": [
        "a filmező háta mögül",
        "a szereplő mögül",
        "alulról",
        "mindegy"
       ],
       "m": "Ellenfényben a szereplő sötét folt lesz."
      },
      {
       "t": "v",
       "k": "Mi történik az eredeti felvétellel vágáskor?",
       "v": [
        "megmarad",
        "törlődik",
        "rosszabb lesz",
        "átnevezi a program"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit teszel narráció alatt a háttérzenével?",
       "v": [
        "halkítom",
        "hangosítom",
        "törlöm a narrációt",
        "gyorsítom"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "idővonal",
       "m": "a szerkesztőprogram sávja, amelyen a klipek időrendben állnak"
      },
      {
       "f": "time-lapse",
       "m": "ritkán készített képekből összeállított, gyorsított felvétel"
      },
      {
       "f": "exportálás",
       "m": "a kész munka lejátszható fájlba írása"
      },
      {
       "f": "narráció",
       "m": "a képek alatt elhangzó, magyarázó beszéd"
      },
      {
       "f": "kollázs",
       "m": "több képből összeállított egyetlen kép"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/video/g1.jpg",
         "n": "g1.jpg",
         "m": 2564431
        },
        {
         "u": "9/video/g2.jpg",
         "n": "g2.jpg",
         "m": 2587257
        },
        {
         "u": "9/video/g3.jpg",
         "n": "g3.jpg",
         "m": 2541954
        },
        {
         "u": "9/video/g4.jpg",
         "n": "g4.jpg",
         "m": 2851852
        },
        {
         "u": "9/video/g5.jpg",
         "n": "g5.jpg",
         "m": 2661983
        },
        {
         "u": "9/video/g6.jpg",
         "n": "g6.jpg",
         "m": 2597031
        },
        {
         "u": "9/video/g7.jpg",
         "n": "g7.jpg",
         "m": 2431325
        },
        {
         "u": "9/video/g8.jpg",
         "n": "g8.jpg",
         "m": 2274958
        },
        {
         "u": "9/video/hatter.jpg",
         "n": "hatter.jpg",
         "m": 7545419
        }
       ]
      }
     ]
    },
    {
     "id": "hangfelvtelshangszerkeszkerettanterv",
     "cim": "Hangfelvétel és hangszerkesztés",
     "o": "kerettanterv",
     "cel": [
      "tiszta hangot rögzítesz, és megvágod",
      "kiszámolod egy hangfelvétel tárigényét",
      "megfelelő fájlformátumot választasz"
     ],
     "b": [
      {
       "t": "p",
       "s": "Podcast, narráció, idegen nyelvi gyakorlás: mindegyikhez hang kell. A rossz képet elnézi a néző, a rossz hangot nem."
      },
      {
       "t": "h",
       "s": "Hogyan lesz a hangból szám?"
      },
      {
       "t": "p",
       "s": "A mikrofon a levegő rezgését elektromos jellé alakítja. A gép másodpercenként sokszor megméri: ez a **mintavétel**."
      },
      {
       "t": "tab",
       "s": [
        [
         "Fogalom",
         "Jelentése",
         "Szokásos érték"
        ],
        [
         "mintavételi frekvencia",
         "hány mérés 1 másodpercben",
         "44 100 Hz (CD), 48 000 Hz (videó)"
        ],
        [
         "bitmélység",
         "hány bit egy mérés",
         "16 bit"
        ],
        [
         "csatorna",
         "mono 1, sztereó 2",
         "beszédhez mono is elég"
        ]
       ]
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "méret = frekvencia · bitmélység · csatorna · idő : 8"
      },
      {
       "t": "p",
       "s": "1 perc CD-minőségű sztereó: 44 100 · 16 · 2 · 60 : 8 = **10 584 000 bájt**, kb. 10 MB."
      },
      {
       "t": "h",
       "s": "Formátumok"
      },
      {
       "t": "tab",
       "s": [
        [
         "Formátum",
         "Tömörítés",
         "Mire?"
        ],
        [
         "wav",
         "nincs",
         "szerkesztéshez"
        ],
        [
         "flac",
         "veszteségmentes",
         "archiváláshoz"
        ],
        [
         "mp3, aac (m4a), ogg",
         "veszteséges",
         "megosztáshoz"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Az mp3 elhagyja azt, amit a fül egy hangosabb hang mellett úgysem hall. 128 kbit/s mellett 1 perc kb. 1 MB: tizedannyi."
      },
      {
       "t": "h",
       "s": "Felvétel"
      },
      {
       "t": "ol",
       "s": [
        "Csendes, **puha** szoba: függöny, szőnyeg. A csempés fürdő visszhangzik.",
        "A telefon 15–20 cm-re, kicsit a száj mellett, hogy a „p” ne durranjon.",
        "Repülőgép mód, hogy ne szóljon bele hívás.",
        "Az elején 3 másodperc csend: ebből tanulja meg a program a háttérzajt.",
        "Próbafelvétel, visszahallgatás fülhallgatóval."
       ]
      },
      {
       "t": "h",
       "s": "Szerkesztés (például Audacity)"
      },
      {
       "t": "ul",
       "s": [
        "**Vágás:** jelöld ki a hibát, Delete.",
        "**Zajcsökkentés:** a csendes rész a minta, utána az egész felvételre alkalmazod.",
        "**Normalizálás:** a leghangosabb részt a megengedett szintre emeli.",
        "**Beúszás, kiúszás** (fade in, fade out): nincs kattanás a végeken.",
        "**Sávok:** a beszéd és a zene külön sávon, külön hangerővel."
       ]
      },
      {
       "t": "hiba",
       "s": "Ha a hullám teteje levágott, lapos, a felvétel **túlvezérelt**: recseg, és utólag nem javítható. Vedd fel halkabban!"
      },
      {
       "t": "tipp",
       "s": "Zenéhez keress Creative Commons vagy jogdíjmentes gyűjteményt, és írd oda a szerzőt. Osztálytársad hangja személyes adat: kérj engedélyt!"
      }
     ],
     "gy": [
      {
       "f": "Számold ki egy 5 perces, mono, 44 100 Hz-es, 16 bites felvétel méretét!",
       "m": [
        {
         "t": "p",
         "s": "44 100 · 16 · 1 · 300 : 8 = 26 460 000 bájt ≈ **26,5 MB**."
        }
       ]
      },
      {
       "f": "Készíts 1 perces hanganyagot a kedvenc könyvedről! Írd le a munkamenetet!",
       "m": [
        {
         "t": "p",
         "s": "Vázlat (3 mondat: miről szól, miért jó, kinek ajánlom) → próba → felvétel wav-ba → bakik kivágása → zajcsökkentés → halk zene 15%-on, elején beúszás, végén kiúszás → exportálás mp3-ba → forrás: a zene szerzője."
        }
       ]
      },
      {
       "f": "Miért wav-ban szerkesztünk, és miért csak a végén mentünk mp3-ba?",
       "m": [
        {
         "t": "p",
         "s": "Az mp3 minden mentéskor újra eldob részleteket. Ha tízszer mented, tízszer romlik, ugyanúgy, mint a jpg. A wav-ot akárhányszor mentheted."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit jelent a 44 100 Hz?",
       "v": [
        "másodpercenként ennyi mintát vesznek a hangból",
        "ennyi a leghangosabb hang",
        "ennyi bájt a fájl",
        "ennyi hangot ismer a gép"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Lapos tetejű a hullámforma. Mi a baj?",
       "v": [
        "túl hangos volt a felvétel, torzít",
        "túl halk",
        "mono",
        "rossz a formátum"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik formátum való szerkesztéshez?",
       "v": [
        "wav",
        "mp3",
        "jpg",
        "aac"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire kell az elején pár másodperc csend?",
       "v": [
        "zajmintának",
        "udvariasságból",
        "hogy nagyobb legyen a fájl",
        "a szinkronhoz"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány csatornája van a sztereó hangnak?",
       "v": [
        "2",
        "kettő"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "mintavétel",
       "m": "a folytonos jel egyenletes időközönkénti megmérése"
      },
      {
       "f": "túlvezérlés",
       "m": "a megengedettnél hangosabb jel levágása, amely torzítást okoz"
      },
      {
       "f": "normalizálás",
       "m": "a felvétel hangerejének egységes szintre emelése"
      }
     ]
    }
   ]
  },
  {
   "cim": "Vektorgrafika",
   "leckek": [
    {
     "id": "alakzatoksigaztsazinksca71-80",
     "cim": "Alakzatok és igazítás az Inkscape-ben",
     "o": "71–80",
     "cel": [
      "elmondod, miben más a vektorgrafika, mint a pixelgrafika",
      "alakzatokat rajzolsz, igazítasz, sorba rendezel",
      "kezeled az Inkscape felületét, és takarékosan, másolással rajzolsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "A vektoros rajz nem képpontokat, hanem **leírást** tárol: „kör, középpontja itt, sugara 40, színe kék”. Ezért bármekkorára nagyítható. Logóhoz, térképhez, ábrához ez a jó; fényképhez nem. Az ingyenes **Inkscape** saját formátuma az **SVG**, amely sima szövegfájl:"
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<svg width=\"220\" height=\"120\">\n  <rect x=\"10\" y=\"10\" width=\"90\" height=\"90\" fill=\"gold\" stroke=\"black\" stroke-width=\"3\"/>\n  <circle cx=\"160\" cy=\"55\" r=\"45\" fill=\"teal\"/>\n</svg>"
      },
      {
       "t": "p",
       "s": "Írd át a színt vagy a sugarat, és futtasd újra!"
      },
      {
       "t": "h",
       "s": "Hasznos billentyűk"
      },
      {
       "t": "tab",
       "s": [
        [
         "Billentyű",
         "Hatás"
        ],
        [
         "Ctrl (rajzoláskor)",
         "szabályos alakzat: négyzet, kör"
        ],
        [
         "Shift (rajzoláskor)",
         "középpontból rajzol"
        ],
        [
         "Ctrl + D",
         "kettőzés"
        ],
        [
         "Ctrl + G",
         "csoportba foglalás"
        ],
        [
         "Page Up / Page Down",
         "előrébb / hátrébb a takarási sorrendben"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Igazítás és elrendezés"
      },
      {
       "t": "p",
       "s": "Az **igazítás** közös vonalra viszi az objektumokat (balra, középre), az **elosztás** egyforma távolságra. Szemre ne igazíts, kattints!"
      },
      {
       "t": "h",
       "s": "Az ablak részei"
      },
      {
       "t": "tab",
       "s": [
        [
         "Rész",
         "Mire jó?"
        ],
        [
         "eszköztár",
         "kijelölő nyíl, csomópont, téglalap, ellipszis, csillag, spirál, görbe, szöveg"
        ],
        [
         "eszközvezérlő sáv",
         "a kiválasztott eszköz pontos adatai, például a csillag csúcsainak száma"
        ],
        [
         "paletta",
         "kattintás: kitöltés, **Shift + kattintás: körvonal**, × jel: nincs szín"
        ],
        [
         "állapotsor",
         "megmondja, mit tesz éppen a Ctrl, a Shift, az Alt"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Forgatás és méretezés"
      },
      {
       "t": "ul",
       "s": [
        "Még egy kattintás a kijelölt alakzatra: a méretezőnyilakból **forgatónyilak** lesznek.",
        "Ctrl + forgatás: 15°-onként ugrik, így a 45° pontos.",
        "**Ctrl + Shift** + méretezés: arányosan, a középpontból."
       ]
      },
      {
       "t": "h",
       "s": "Négyzetek a négyzetben"
      },
      {
       "t": "ol",
       "s": [
        "Négyzet Ctrl-lal, körvonal nélkül.",
        "Ctrl + D, a másolat elforgatva 45°-kal, átszínezve, kicsinyítve.",
        "Ctrl + G: a kettő egy csoport.",
        "A csoport kettőzése, Ctrl + Shift-tel kicsinyítve, új színekkel."
       ]
      },
      {
       "t": "p",
       "s": "Az elv: **rajzolj keveset, másolj sokat**."
      },
      {
       "t": "h",
       "s": "Elosztás számolással"
      },
      {
       "t": "p",
       "s": "Ha a legnagyobb kör 640 képpont, és benne 2, 4, 8 egyforma kör fér el egymás mellett, az átmérők: 320, 160, 80. A 8 kört középre igazítod, a két szélsőt a nagy kör széleihez, majd **elosztás: egyenlő távolság** – a többit a program helyezi el."
      },
      {
       "t": "tipp",
       "s": "A vektoros képet a monitor és a nyomtató is képpontokból rakja ki, vagyis megjelenítéskor mindig raszterkép lesz belőle. Csak éppen **minden méretben újraszámolva**."
      }
     ],
     "gy": [
      {
       "f": "Rajzolj céltáblát 4 körből, közös középponttal!",
       "m": [
        {
         "t": "p",
         "s": "Rajzolj négy kört (160, 120, 80 és 40 px átmérővel), jelöld ki mind, majd Igazítás: középre vízszintesen és függőlegesen. A legkisebb legyen legfelül."
        }
       ]
      },
      {
       "f": "Írd meg SVG-kóddal a magyar zászlót!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<svg width=\"240\" height=\"120\">\n  <rect width=\"240\" height=\"40\" fill=\"#CE2939\"/>\n  <rect y=\"40\" width=\"240\" height=\"40\" fill=\"white\"/>\n  <rect y=\"80\" width=\"240\" height=\"40\" fill=\"#477050\"/>\n</svg>"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "svg",
          "svg elem"
         ],
         [
          "rect",
          "három téglalap (rect)",
          3
         ]
        ]
       }
      },
      {
       "f": "Rajzolj 24 ágú csillagot, majd írd át 6 ágúra! Hol állítod?",
       "m": [
        {
         "t": "p",
         "s": "Csillag eszköz, az eszközvezérlő sávon Sarkok: 24, majd 6. A **küllőarány** azt szabja meg, milyen hegyes: közel 1-hez szinte sokszög. Ugyanitt váltasz csillag és szabályos sokszög között."
        }
       ]
      },
      {
       "f": "Készíts gyufarejtvényt: rajzolj egy hibás egyenletet, amely egyetlen szál áthelyezésével igaz lesz!",
       "m": [
        {
         "t": "p",
         "s": "Egy gyufaszál: hosszú, keskeny téglalap és egy barna ellipszis, csoportosítva. Ezt kettőzöd, forgatod. Példa: 6 + 4 = 4 hibás; a 6-osból egy szálat áttéve 0 lesz (0 + 4 = 4). Az áttett szál a megoldásban más színű."
        }
       ]
      },
      {
       "f": "Mentsd ugyanazt az ábrát svg-be és png-be, és nagyítsd mindkettőt tízszeresre! Mit látsz?",
       "m": [
        {
         "t": "p",
         "s": "Az svg éle tűéles marad, a png kockás. Az svg-t Jegyzettömbbel is megnyithatod: benne a `<rect` és `<circle` elemeket, a színeket olvasod."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi történik a vektoros képpel nagyításkor?",
       "v": [
        "éles marad",
        "pixeles lesz",
        "elveszti a színét",
        "nagyobb lesz a fájl"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyikhez való a vektorgrafika?",
       "v": [
        "logóhoz",
        "nyaralási fényképhez",
        "videóhoz",
        "hangfelvételhez"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit csinál a Ctrl + G?",
       "v": [
        "csoportba foglal",
        "nagyít",
        "töröl",
        "ment"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi az Inkscape alapértelmezett fájlformátuma?",
       "v": [
        "svg",
        ".svg"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Inkscape-ben Shift + kattintás a paletta egy színére mit állít?",
       "v": [
        "a körvonal színét",
        "a kitöltést",
        "a hátteret",
        "az átlátszóságot"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan forgatsz pontosan 45°-ra?",
       "v": [
        "Ctrl lenyomásával",
        "Alt-tal",
        "duplakattintással",
        "csak szemre"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "vektorgrafika",
       "m": "alakzatok matematikai leírásával tárolt, minőségromlás nélkül nagyítható kép"
      },
      {
       "f": "SVG",
       "m": "szöveges, nyílt vektorgrafikus formátum"
      },
      {
       "f": "igazítás",
       "m": "objektumok közös vonalhoz vagy középhez rendezése"
      },
      {
       "f": "eszközvezérlő sáv",
       "m": "a kiválasztott rajzeszköz pontos beállításait tartalmazó sáv"
      }
     ]
    },
    {
     "id": "kitltstvonalhalmazmvelet81-89",
     "cim": "Kitöltés, útvonal, halmazműveletek, szöveg",
     "o": "81–89",
     "cel": [
      "színátmenetet állítasz be, térhatású golyót rajzolsz",
      "alakzatokat egyesítesz, metszel, kivonsz",
      "Bézier-görbét szerkesztesz csomópontokkal",
      "átlátszóságot és elmosást használsz, képet vektorrá alakítasz"
     ],
     "b": [
      {
       "t": "h",
       "s": "Színátmenet"
      },
      {
       "t": "p",
       "s": "A **sugaras** átmenet középről kifelé, a **lineáris** egyenes mentén vált színt. Golyóhoz: kör, sugaras átmenet, belül fehér, kívül kék, és a világos középpontot told el a fény felé."
      },
      {
       "t": "h",
       "s": "Halmazműveletek két alakzattal"
      },
      {
       "t": "tab",
       "s": [
        [
         "Művelet",
         "Eredmény"
        ],
        [
         "unió",
         "összeolvad a kettő"
        ],
        [
         "különbség",
         "az alsóból kivágja a felsőt"
        ],
        [
         "metszet",
         "csak a közös rész marad"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Holdsarló: két egymásra csúsztatott kör **különbsége**."
      },
      {
       "t": "h",
       "s": "Útvonal és csomópont"
      },
      {
       "t": "p",
       "s": "Az Objektum átalakítása útvonallá parancs után minden **csomópont** külön mozgatható. A **Bézier-görbe** csomópontjaiból karok nyúlnak ki: a kar iránya és hossza hajlítja a görbét. Sarkos csomópontnál a két kar független, simánál egy egyenesbe esik."
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<svg width=\"220\" height=\"150\">\n  <path d=\"M110 40 C60 0 20 60 60 110 C80 135 100 130 110 120\n           C120 130 140 135 160 110 C200 60 160 0 110 40Z\" fill=\"crimson\"/>\n  <path d=\"M110 40 C112 25 120 15 130 10\" fill=\"none\" stroke=\"saddlebrown\" stroke-width=\"5\"/>\n</svg>"
      },
      {
       "t": "h",
       "s": "Szöveg útvonalon"
      },
      {
       "t": "p",
       "s": "Jelöld ki a szöveget és a kört, majd Szöveg > Útvonalra illesztés. Pecséthez, logóhoz tökéletes."
      },
      {
       "t": "h",
       "s": "Megállótábla halmazműveletekkel"
      },
      {
       "t": "ol",
       "s": [
        "Lekerekített téglalap és fölötte egy kör: **unió** → a tábla alakja.",
        "Két különböző sugarú, közös középpontú kör: **különbség** → fehér gyűrű.",
        "A tábla kicsit nagyobb, fehér másolata mögé: keret.",
        "Félkövér, talpatlan felirat, középre igazítva. Végül a lila szín: RGB(88, 39, 94)."
       ]
      },
      {
       "t": "p",
       "s": "Munka közben legyen az alakzat félig átlátszó, hogy lásd, mi van alatta. Az igazítást **az unió előtt** végezd el, mert utána már egyetlen alakzat."
      },
      {
       "t": "h",
       "s": "Árnyék, tükröződés"
      },
      {
       "t": "ul",
       "s": [
        "**Elmosás** (blur): a golyó alá tett szürke ellipszis elmosva árnyék lesz.",
        "**Átlátszatlanság** + függőleges tükrözés: vízben tükröződő kép.",
        "A golyó fényfoltja: a sugaras átmenet közepét a Csomópont eszközzel húzd a fény felé."
       ]
      },
      {
       "t": "h",
       "s": "Csomópontok"
      },
      {
       "t": "tab",
       "s": [
        [
         "Típus",
         "Alak"
        ],
        [
         "sarkos (csúcs)",
         "éles törés"
        ],
        [
         "sima (íves)",
         "görbe átmenet"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Almához előbb **sarkos vázlatot** rajzolj pár pontból, utána alakítsd ívessé. Szabadkézi vonalnál túl sok pont keletkezik: Útvonal > **Egyszerűsítés** (Ctrl + L)."
      },
      {
       "t": "h",
       "s": "Két szöveg egy körön"
      },
      {
       "t": "ol",
       "s": [
        "Kör és szöveg kijelölve: Szöveg > Útvonalra illesztés.",
        "A másik szövegnél a körnek kicsit nagyobb mása kell, és a **H** billentyű (tükrözés), hogy belülre forduljon.",
        "A végén Útvonal > **Objektum átalakítása útvonallá**: ezután a kör törölhető, a felirat megmarad, viszont szövegként már nem írható át."
       ]
      },
      {
       "t": "p",
       "s": "Az **alávágás** (kerning) két betű távolsága: az „AV” pár közelebb tolva szebb."
      },
      {
       "t": "h",
       "s": "Raszterből vektor"
      },
      {
       "t": "p",
       "s": "Beolvasott logóból vektor készíthető: Útvonal > **Bitkép vektorizálása**. A program a hasonló színű foltok körvonalát számolja ki. Kevés színű, éles képnél remek, fényképnél ezernyi apró folt lesz. Visszafelé: Fájl > Exportálás png-be, megadott felbontással."
      }
     ],
     "gy": [
      {
       "f": "Hogyan rajzolsz lyukas fánkot két körből?",
       "m": [
        {
         "t": "p",
         "s": "Nagy kör, rá kis kör, középre igazítva, mindkettő kijelölve, majd Útvonal > Különbség. A közepe valóban átlátszó lesz."
        }
       ]
      },
      {
       "f": "Tervezz mintát az üres_póló.svg fájlra!",
       "m": [
        {
         "t": "p",
         "s": "Nyisd meg, dolgozz új rétegen, 2–3 színnel. A mintát a végén foglald csoportba, és igazítsd a póló közepéhez."
        }
       ],
       "fo": [
        {
         "u": "9/vektorgrafika/üres_póló.svg",
         "n": "üres_póló.svg",
         "m": 9576
        }
       ]
      },
      {
       "f": "Rajzolj felhőt és szirmos virágot csak körökből!",
       "m": [
        {
         "t": "p",
         "s": "Felhő: 5 különböző méretű kör egymásba csúsztatva, alul téglalap, **unió**. Virág: egy szirom két kör **metszete**, kettőzés és 60°-os forgatás hatszor, középre sárga kör."
        }
       ]
      },
      {
       "f": "Egy téglalap három sarka lekerekített, a negyedik nem. Hogyan csinálod?",
       "m": [
        {
         "t": "p",
         "s": "Lekerekített téglalapot **átalakítod útvonallá**, a negyedik sarok két csomópontjából egyet törölsz, a másikat sarkossá teszed és a sarokba húzod. Másik út: unió egy kis négyzettel a sarokban."
        }
       ]
      },
      {
       "f": "Melyiket érdemes vektorizálni: iskolai címer, naplemente, kézi aláírás?",
       "m": [
        {
         "t": "p",
         "s": "Címer: igen. Aláírás: igen, fekete-fehér. Naplemente: nem, a finom átmenetek miatt óriási és csúnya lenne."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik művelettel lesz két körből holdsarló?",
       "v": [
        "különbség",
        "unió",
        "metszet",
        "csoportosítás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől látszik gömbnek a kör?",
       "v": [
        "sugaras színátmenettől",
        "vastag körvonaltól",
        "árnyék nélküli kitöltéstől",
        "elforgatástól"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi hajlítja a Bézier-görbét?",
       "v": [
        "a csomópontok karjai",
        "a kitöltés",
        "a réteg",
        "a nagyítás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért alakítod a szöveget útvonallá?",
       "v": [
        "más gépen is ugyanúgy néz ki, betűtípus nélkül is",
        "hogy javítani lehessen",
        "hogy kisebb legyen",
        "hogy eltűnjön"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik kép alkalmas vektorizálásra?",
       "v": [
        "kevés színű logó",
        "tájkép",
        "portré",
        "röntgenfelvétel"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "csomópont",
       "m": "az útvonal mozgatható pontja"
      },
      {
       "f": "Bézier-görbe",
       "m": "csomópontokkal és karokkal alakítható görbe"
      },
      {
       "f": "színátmenet",
       "m": "két vagy több szín fokozatos keveredése egy kitöltésben"
      },
      {
       "f": "vektorizálás",
       "m": "képpontos képből alakzatok körvonalának kiszámítása"
      },
      {
       "f": "alávágás",
       "m": "két szomszédos betű távolságának finom igazítása"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/vektorgrafika/üres_póló.svg",
         "n": "üres_póló.svg",
         "m": 9576
        }
       ]
      }
     ]
    },
    {
     "id": "geogebraszerkesztsamelym90-92",
     "cim": "GeoGebra: szerkesztés, amely mozog",
     "o": "90–92",
     "cel": [
      "megszerkeszted a háromszög nevezetes pontjait",
      "tudod, mi a szabad és a függő objektum",
      "feliratozod és lépésenként lejátszod a szerkesztést"
     ],
     "b": [
      {
       "t": "p",
       "s": "A GeoGebra a mértant és az algebrát köti össze. Ha pontot, egyenest rajzolsz, a képlete is megjelenik. A lényeg: ha egy csúcsot elhúzol, a **szerkesztés vele mozog**."
      },
      {
       "t": "ul",
       "s": [
        "**Szabad objektum:** te mozgatod, például az A csúcs.",
        "**Függő objektum:** a többiből számolja a program, például egy felezőpont."
       ]
      },
      {
       "t": "tab",
       "s": [
        [
         "Pont",
         "Mik metszik egymást?"
        ],
        [
         "beírt kör középpontja",
         "szögfelezők"
        ],
        [
         "körülírt kör középpontja",
         "oldalfelező merőlegesek"
        ],
        [
         "magasságpont",
         "magasságvonalak"
        ],
        [
         "súlypont",
         "súlyvonalak"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "Húzd el a csúcsot, hogy tompaszögű legyen a háromszög! A magasságpont és a körülírt kör középpontja kívülre kerül, a súlypont és a beírt kör középpontja sosem."
      },
      {
       "t": "h",
       "s": "Hasznos fogások"
      },
      {
       "t": "ul",
       "s": [
        "**Átnevezés:** jobb gomb a ponton. A metszéspontból így lesz O vagy M.",
        "**Tulajdonságok:** szín, vastagság, szaggatott vonal, felirat (név vagy érték).",
        "**Segédvonal elrejtése:** ne töröld, mert ami ráépül, az is eltűnik!",
        "**A szerkesztés lépései** (Nézet menü): táblázatban látod és visszajátszhatod az egészet. Töréspontokkal csak a fontos állomásoknál áll meg: így mutass be bizonyítást.",
        "Saját formátuma a **.ggb**, de exportál png-be, svg-be, és weben is közzéteheted."
       ]
      }
     ],
     "gy": [
      {
       "f": "Szerkeszd meg a beírt kört!",
       "m": [
        {
         "t": "p",
         "s": "1) Sokszög: ABC. 2) Szögfelező két csúcsnál. 3) Metszéspont: O. 4) O-ból merőleges az AB oldalra, metszéspont: E. 5) Kör O középponttal, E ponton át. Húzd a csúcsokat: a kör mindig érinti az oldalakat."
        }
       ]
      },
      {
       "f": "Honnan tudod, hogy jól szerkesztettél, és nem csak „odarajzoltad”?",
       "m": [
        {
         "t": "p",
         "s": "Mozgasd meg a csúcsokat. A jó szerkesztés megőrzi a tulajdonságát, a szemre tett rajz szétesik."
        }
       ]
      },
      {
       "f": "Szerkeszd meg a magasságpontot, piros szaggatott magasságvonalakkal!",
       "m": [
        {
         "t": "p",
         "s": "1) Sokszög: ABC, kék, 5-ös vonal. 2) Merőleges eszköz: A-ból a BC egyenesére, és így tovább. 3) Metszéspont: M. 4) Metszéspont az oldallal, majd szög felvétele: a 90° jel. 5) A vonalak pirosak, szaggatottak. Tompaszögű háromszögben az oldal **meghosszabbítása** kell, ezért egyenest vegyél fel, ne szakaszt."
        }
       ]
      },
      {
       "f": "Hová kerül a magasságpont derékszögű háromszögben? Miért?",
       "m": [
        {
         "t": "p",
         "s": "A derékszögű **csúcsba**. A két befogó egymásra merőleges, vagyis maguk is magasságvonalak, és épp ott metszik egymást."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a beírt kör középpontja?",
       "v": [
        "a szögfelezők metszéspontja",
        "a magasságvonalak metszéspontja",
        "az oldalak felezőpontja",
        "a súlyvonalak metszéspontja"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik pont kerülhet a háromszögön kívülre?",
       "v": [
        "a magasságpont",
        "a súlypont",
        "a beírt kör középpontja",
        "egyik sem"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a függő objektum?",
       "v": [
        "amit a program más objektumokból számol",
        "amit szabadon húzol",
        "amit elrejtettél",
        "a szöveg"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik, ha törölsz egy segédvonalat, amelyre más elem épül?",
       "v": [
        "a ráépülő elemek is törlődnek",
        "semmi",
        "átszíneződik",
        "számmá alakul"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "függő objektum",
       "m": "más objektumokból meghatározott, velük együtt mozgó elem"
      },
      {
       "f": "magasságvonal",
       "m": "a csúcsból a szemközti oldal egyenesére állított merőleges"
      }
     ]
    }
   ]
  },
  {
   "cim": "Programozás Pythonban",
   "leckek": [
    {
     "id": "miaprogramozselsprogramo93-102",
     "cim": "Mi a programozás? Első programok",
     "o": "93–102",
     "cel": [
      "tudod, mi az algoritmus, a forráskód és a fordító",
      "kiírsz szöveget és számot, változót használsz",
      "adatot kérsz a felhasználótól",
      "parancssorból is elindítasz egy programot, és értelmezed a hibaüzenetet"
     ],
     "b": [
      {
       "t": "p",
       "s": "A gép nem okos: pontosan azt teszi, amit leírsz neki. Az **algoritmus** a megoldás lépéseinek sora, mint egy recept. Ha ezt egy programozási nyelven leírod, az a **forráskód**. A processzor csak a **gépi kódot** (0 és 1) érti, ezért a fordító vagy értelmező program lefordítja neki."
      },
      {
       "t": "h",
       "s": "Kiírás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "print('Szia!')\nprint(2010)\nprint('2' + '3')\nprint(2 + 3)"
      },
      {
       "t": "p",
       "s": "Miért más a két utolsó sor? A `'2'` idézőjelben **szöveg**, ott a + összefűz: 23. A `2` **szám**, ott a + összead: 5."
      },
      {
       "t": "h",
       "s": "Változó"
      },
      {
       "t": "p",
       "s": "A változó egy felcímkézett doboz. Az `=` jel azt jelenti: **tedd bele** a jobb oldalt a bal oldali dobozba."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "név = 'Mátyás'\nprint('Szia,', név)\nnév = 'Panna'\nprint('Szia,', név)"
      },
      {
       "t": "p",
       "s": "Változónév betűvel vagy alávonással kezdődik, szóköz nem lehet benne: `anyu_kora`."
      },
      {
       "t": "h",
       "s": "Bekérés"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "vezetéknév = input('Mi a vezetékneved? ')\nkeresztnév = input('És a keresztneved? ')\nprint('Szia, ' + vezetéknév + ' ' + keresztnév + '!')"
      },
      {
       "t": "tipp",
       "s": "A print vesszővel elválasztott részei közé szóköz kerül. Ha nem kell, fűzd össze a szövegeket +-szal, vagy írd: `sep=''`."
      },
      {
       "t": "hiba",
       "s": "`print(Szia)` idézőjel nélkül: a gép egy Szia nevű változót keres, és NameError hibát ad."
      },
      {
       "t": "h",
       "s": "Hol van a program?"
      },
      {
       "t": "p",
       "s": "Amíg nem fut, **fájl** a háttértáron. Indításkor betöltődik a **memóriába**, és a processzor elkezdi végrehajtani. A Feladatkezelőben (Ctrl + Shift + Esc) látod a futókat: a legtöbb a háttérben dolgozik, ablak nélkül. A mosógépben, kenyérsütőben is program fut, csak ott egyetlen egy."
      },
      {
       "t": "h",
       "s": "Parancssor"
      },
      {
       "t": "p",
       "s": "Egér nélkül is indíthatsz programot. Megnyitod a Parancssort (Windows) vagy a terminált (Linux, macOS), belépsz a mappába, és beírod a nevet:"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "cd programjaim        belépés a mappába\ndir   vagy   ls       mi van itt? (Windows, illetve Linux)\nelso.py               indítás Windowson\npython3 elso.py       indítás Linuxon, macOS-en"
      },
      {
       "t": "p",
       "s": "Linuxon és macOS-en a közvetlen indításhoz az első sor `#!/usr/bin/env python3`, és egyszer futtathatóvá kell tenni a fájlt: `chmod +x elso.py`."
      },
      {
       "t": "h",
       "s": "Mivel írjunk programot?"
      },
      {
       "t": "p",
       "s": "**Egyszerű szövegszerkesztővel**, mert a Word a betűk mellé formázást is ment. Kényelmesebb egy **IDE** (integrált fejlesztői környezet): színez, kiegészít, futtat, hibát keres. A Pythonnal együtt az **IDLE** települ. A nyelvet Guido van Rossum alkotta, és a Monty Python angol komikusokról nevezte el; az IDLE név Eric Idle-re kacsint."
      },
      {
       "t": "h",
       "s": "Olvasd el a hibaüzenetet!"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "  File \"elso.py\", line 1\n    print('Szia.)\n          ^\nSyntaxError: unterminated string literal"
      },
      {
       "t": "p",
       "s": "Három dolgot mond: **melyik sorban** van a hiba (line 1), **hol** (^ jel, néha kicsit téved), és **mi** a baj. Itt hiányzik a záró aposztróf."
      },
      {
       "t": "tab",
       "s": [
        [
         "Üzenet",
         "Magyarul"
        ],
        [
         "SyntaxError",
         "rosszul írtad le: hiányzó jel, zárójel, kettőspont"
        ],
        [
         "IndentationError",
         "rossz behúzás"
        ],
        [
         "NameError",
         "ilyen nevű változó nincs, talán elgépelted"
        ],
        [
         "TypeError",
         "nem illő típusok, például szöveg + szám"
        ],
        [
         "ValueError",
         "a típus jó, az érték nem: `int('alma')`"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Fordító vagy értelmező?"
      },
      {
       "t": "p",
       "s": "A **fordító** (például C++) előre gépi kódot készít, az eredmény önállóan fut és gyors. Az **értelmező** (Python) futás közben, utasításonként dolgozza fel a kódot: könnyebb kísérletezni vele, de lassabb."
      },
      {
       "t": "h",
       "s": "A programozó nem csak kódol"
      },
      {
       "t": "p",
       "s": "Van, aki meglévő programot frissít, más gépre ültet át, gyorsít, **tesztel**, rendszert tervez, vagy biztonsági réseket keres. Dolgozik velük grafikus, dokumentációíró és ügyfélkapcsolati ember is."
      },
      {
       "t": "h",
       "s": "A változó értéke"
      },
      {
       "t": "p",
       "s": "Értékadáskor a régi érték végleg elveszik:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "gyümölcs = 'alma'\ngyümölcs = 'körte'\nalma = 'dinnye'\ngyümölcs = alma\nprint(gyümölcs)"
      },
      {
       "t": "p",
       "s": "Az utolsó előtti sorban `alma` **nem** a szöveg, hanem a változó, ezért `dinnye` lesz az eredmény."
      },
      {
       "t": "p",
       "s": "Nem lehet változónév a nyelv foglalt szava: `if`, `for`, `while`, `in`, `not`. A kis- és nagybetű különbözik: `Majom` és `majom` két doboz."
      }
     ],
     "gy": [
      {
       "f": "Kérd be a kedvenc állatot, és írd ki: „A(z) ... a legjobb!”",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "állat = input('Kedvenc állatod? ')\nprint('A(z) ' + állat + ' a legjobb!')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "kutya"
          ],
          "ki": [
           "A(z) kutya a legjobb!"
          ]
         },
         {
          "be": [
           "liba"
          ],
          "ki": [
           "A(z) liba a legjobb!"
          ]
         }
        ],
        "n": "A kiírás pontosan így nézzen ki: A(z) kutya a legjobb!"
       }
      },
      {
       "f": "Rajzolj egy kis házat karakterekből!",
       "m": [
        {
         "t": "p",
         "s": "A visszaper különleges jel, ezért kettőt kell írni belőle."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "print('  /\\\\')\nprint(' /  \\\\')\nprint(' |  |')\nprint(' |__|')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "/",
           "\\",
           "|"
          ]
         }
        ],
        "n": "Legyen benne / és \\ is, több sorban."
       }
      },
      {
       "f": "Kérd be a vezeték- és a keresztnevet, és köszönj így: Üdvözlöm, Kiss Anna!",
       "m": [
        {
         "t": "p",
         "s": "A felkiáltójel elé nem kerülhet szóköz, ezért `sep=''` kell, és magunk írjuk a szóközöket."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "vezeték = input('Vezetéknév: ')\nkereszt = input('Keresztnév: ')\nprint('Üdvözlöm, ', vezeték, ' ', kereszt, '!', sep='')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "Kiss",
           "Anna"
          ],
          "ki": [
           "Üdvözlöm, Kiss Anna!"
          ]
         },
         {
          "be": [
           "Nagy",
           "Áron"
          ],
          "ki": [
           "Üdvözlöm, Nagy Áron!"
          ]
         }
        ],
        "n": "Pontosan így: Üdvözlöm, Kiss Anna!"
       }
      },
      {
       "f": "Ez a C++ kódrészlet mit csinál, és miben más, mint a Python? `int kor; cin >> kor; if (kor < 14) { cout << \"Gyerek\"; }`",
       "m": [
        {
         "t": "p",
         "s": "Bekér egy egész számot, és ha 14-nél kisebb, kiírja: Gyerek. Különbségek: a változó **típusát előre meg kell adni** (int), minden utasítás végén pontosvessző áll, a feltétel zárójelben van, az ágat pedig kapcsos zárójel fogja közre, nem a behúzás."
        }
       ]
      },
      {
       "f": "Cseréld fel két változó értékét!",
       "m": [
        {
         "t": "p",
         "s": "Kell egy harmadik „doboz”, különben az egyik érték elveszik. Pythonban rövidebben: `a, b = b, a`."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "a = 'tea'\nb = 'kakaó'\nsegéd = a\na = b\nb = segéd\nprint(a, b)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "a = 'tea'\nb = 'kakaó'\n# ide jön a csere\n\nprint(a, b)\n",
        "t": [
         {
          "ki": [
           "kakaó tea"
          ]
         }
        ],
        "n": "A végén ez jelenjen meg: kakaó tea"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit ír ki? `print('4' + '4')`",
       "v": [
        "44",
        "8",
        "'4''4'",
        "hibát"
       ],
       "m": "Szövegeket fűz össze."
      },
      {
       "t": "v",
       "k": "Mit jelent az = jel Pythonban?",
       "v": [
        "tedd a jobb oldalt a bal oldali változóba",
        "a két oldal egyenlő-e?",
        "írd ki",
        "hasonlítsd össze"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik jó változónév?",
       "v": [
        "anyu_kora",
        "anyu kora",
        "2anyu",
        "anyu-kora"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi az a függvény, amellyel adatot kérünk a felhasználótól?",
       "v": [
        "input",
        "input()"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "„NameError: name 'nev' is not defined”. Mi a legvalószínűbb ok?",
       "v": [
        "elgépelt vagy még nem létező változónév",
        "hiányzó kettőspont",
        "rossz behúzás",
        "nincs internet"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ír ki? `állat = 'ló'` majd `print('állat')`",
       "v": [
        "állat",
        "ló",
        "hibát",
        "semmit"
       ],
       "m": "Az aposztrófok között nem változó van, hanem szöveg."
      },
      {
       "t": "v",
       "k": "Miért nem jó a Word programíráshoz?",
       "v": [
        "formázást is ment a fájlba",
        "nem ismer betűket",
        "túl gyors",
        "nem ment"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "algoritmus",
       "m": "egy feladat megoldásának véges számú, egyértelmű lépése"
      },
      {
       "f": "forráskód",
       "m": "a program programozási nyelven megírt szövege"
      },
      {
       "f": "változó",
       "m": "névvel ellátott tárolóhely, amelynek értéke változhat"
      },
      {
       "f": "IDE",
       "m": "szerkesztőt, futtatót és hibakeresőt egyesítő fejlesztői környezet"
      },
      {
       "f": "értelmező (interpreter)",
       "m": "a forráskódot futás közben feldolgozó program"
      },
      {
       "f": "szintaktikai hiba",
       "m": "a nyelv szabályait sértő írásmód, a program el sem indul"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "9/programok/elso_programok.zip",
        "n": "elso_programok.zip",
        "m": 1175
       },
       "l": [
        {
         "u": "9/programok/elso_programok/01_elso_peldaprogram.cpp",
         "n": "01_elso_peldaprogram.cpp",
         "m": 344
        },
        {
         "u": "9/programok/elso_programok/01_elso_peldaprogram.py",
         "n": "01_elso_peldaprogram.py",
         "m": 249
        },
        {
         "u": "9/programok/elso_programok/02_matyas_keresztneve.py",
         "n": "02_matyas_keresztneve.py",
         "m": 144
        },
        {
         "u": "9/programok/elso_programok/06_fejezet2_input.py",
         "n": "06_fejezet2_input.py",
         "m": 44
        }
       ]
      }
     ]
    },
    {
     "id": "szmokszvegekmveletek103-107",
     "cim": "Számok, szövegek, műveletek",
     "o": "103–107",
     "cel": [
      "számmá alakítod a bekért adatot",
      "használod a +, -, *, /, //, %, ** műveleteket",
      "konstanst használsz, és számot is összefűzöl szöveggel"
     ],
     "b": [
      {
       "t": "p",
       "s": "Az `input()` **mindig szöveget** ad, akkor is, ha számot írsz be. Számoláshoz át kell alakítani: `int()` egész, `float()` tizedes tört."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "születés = int(input('Melyik évben születtél? '))\nprint('2030-ban', 2030 - születés, 'éves leszel.')"
      },
      {
       "t": "tab",
       "s": [
        [
         "Jel",
         "Művelet",
         "Példa"
        ],
        [
         "+ - *",
         "összeadás, kivonás, szorzás",
         "3 * 4 → 12"
        ],
        [
         "/",
         "osztás, mindig tizedes tört",
         "7 / 2 → 3.5"
        ],
        [
         "//",
         "egész osztás",
         "7 // 2 → 3"
        ],
        [
         "%",
         "maradék",
         "7 % 2 → 1"
        ],
        [
         "**",
         "hatvány",
         "2 ** 10 → 1024"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A maradék nagyon hasznos: ha `szám % 2` értéke 0, a szám páros."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "perc = 135\nprint(perc // 60, 'óra', perc % 60, 'perc')\nprint('ha' * 3)\nprint(16 ** 0.5)"
      },
      {
       "t": "p",
       "s": "A szöveg szorzása ismétlés. A gyökvonás a 0,5. hatvány. Pythonban tizedes**pontot** írunk."
      },
      {
       "t": "hiba",
       "s": "`int('3.5')` hibát ad, mert ez nem egész szám szövege. Ilyenkor `float('3.5')` kell."
      },
      {
       "t": "h",
       "s": "Konstans"
      },
      {
       "t": "p",
       "s": "Ami a program futása alatt nem változik, azt a program elejére írjuk, csupa nagybetűvel: `ÁFA = 0.27`. A Python nem tiltja a módosítását, ez a programozók közötti megállapodás."
      },
      {
       "t": "h",
       "s": "Mit jelent a típus?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kifejezés",
         "Eredmény",
         "Miért?"
        ],
        [
         "`10 + 3`",
         "13",
         "két szám"
        ],
        [
         "`'10' + '3'`",
         "'103'",
         "két szöveg"
        ],
        [
         "`10 * '3'`",
         "'3333333333'",
         "tízszer ismétli"
        ],
        [
         "`'10' + 3`",
         "TypeError",
         "szöveg és szám nem adható össze"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A `+` és a `*` jelentése tehát az adatok **típusától** függ. Számból szöveget az `str()` készít:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "IDEI_ÉV = 2026\nkor = int(input('Hány éves vagy? '))\nprint('Ekkor születtél: ' + str(IDEI_ÉV - kor))\nkérdés = 'Milyen ' + str(kor) + ' évesnek lenni? '\nválasz = input(kérdés)\nprint('Szóval', válasz)"
      },
      {
       "t": "p",
       "s": "Az `input()` csak **egyetlen** szöveget fogad, a vesszős felsorolást nem, ezért kell az összefűzés. (Ha idén még nem volt születésnapod, eggyel korábbi évben születtél.)"
      },
      {
       "t": "h",
       "s": "Az értékadás jobbról balra olvas"
      },
      {
       "t": "p",
       "s": "A `kor = int(kor)` három lépés: kiveszi a doboz tartalmát, egész számmá alakítja, visszateszi ugyanoda. Ezért nem ellentmondás a `szám = szám + 2` sem."
      }
     ],
     "gy": [
      {
       "f": "Kérd be egy téglalap két oldalát, írd ki a kerületét és a területét!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "a = float(input('a = '))\nb = float(input('b = '))\nprint('Kerület:', 2 * (a + b))\nprint('Terület:', a * b)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "3",
           "5"
          ],
          "ki": [
           16,
           15
          ]
         },
         {
          "be": [
           "2.5",
           "4"
          ],
          "ki": [
           13,
           10
          ]
         }
        ],
        "n": "Előbb az egyik, aztán a másik oldalt kérd be! Tizedes tört is lehet."
       }
      },
      {
       "f": "Hány teljes doboz lesz 100 tojásból, ha egybe 12 fér, és mennyi marad?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "print(100 // 12, 'doboz,', 100 % 12, 'tojás marad')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "tojás = 100\n",
        "t": [
         {
          "ki": [
           8,
           4
          ]
         }
        ]
       }
      },
      {
       "f": "Válts át kilométert tengeri mérföldre! Egy tengeri mérföld 1852 méter.",
       "m": [
        {
         "t": "p",
         "s": "A kilométert előbb méterre váltjuk, és ezt osztjuk 1852-vel."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "km = float(input('Kilométer: '))\nprint(round(km * 1000 / 1852, 2), 'tengeri mérföld')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "1.852"
          ],
          "ki": [
           1
          ]
         },
         {
          "be": [
           "100"
          ],
          "ki": [
           54.0
          ]
         }
        ],
        "n": "Két tizedesre kerekíts!"
       }
      },
      {
       "f": "Add meg másodpercben: óra, perc, másodperc!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "ó = int(input('Óra: '))\np = int(input('Perc: '))\nmp = int(input('Másodperc: '))\nprint(ó * 3600 + p * 60 + mp)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "1",
           "2",
           "3"
          ],
          "ki": [
           3723
          ]
         },
         {
          "be": [
           "0",
           "10",
           "0"
          ],
          "ki": [
           600
          ]
         }
        ]
       }
      },
      {
       "f": "És visszafelé: másodpercből óra, perc, másodperc!",
       "m": [
        {
         "t": "p",
         "s": "Kétszer használjuk a maradékot: az órák után maradó másodpercekből lesznek a percek."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "össz = int(input('Másodperc: '))\nó = össz // 3600\np = össz % 3600 // 60\nmp = össz % 60\nprint(ó, 'óra', p, 'perc', mp, 'másodperc')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "3723"
          ],
          "ki": [
           1,
           2,
           3
          ],
          "sor": 1
         },
         {
          "be": [
           "600"
          ],
          "ki": [
           0,
           10,
           0
          ],
          "sor": 1
         }
        ],
        "n": "Például: 1 óra 2 perc 3 másodperc"
       }
      },
      {
       "f": "Mekkora szöget zár be a kis- és a nagymutató? (Kihívás)",
       "m": [
        {
         "t": "p",
         "s": "A nagymutató percenként 6°-ot, a kismutató percenként 0,5°-ot, óránként 30°-ot halad. A két szög közül a kisebbet kérjük, ezért ha 180-nál több, kivonjuk 360-ból."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "ó = int(input('Óra (0–12): '))\np = int(input('Perc: '))\nkis = (ó % 12) * 30 + p * 0.5\nnagy = p * 6\nszög = abs(kis - nagy)\nif szög > 180:\n    szög = 360 - szög\nprint(szög)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "3",
           "0"
          ],
          "ki": [
           90
          ]
         },
         {
          "be": [
           "9",
           "0"
          ],
          "ki": [
           90
          ]
         },
         {
          "be": [
           "12",
           "30"
          ],
          "ki": [
           165
          ]
         },
         {
          "be": [
           "1",
           "0"
          ],
          "ki": [
           30
          ]
         }
        ],
        "n": "Előbb az órát, aztán a percet kérd be! A kisebb szöget írd ki."
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mennyi 17 % 5?",
       "v": [
        "2",
        "3",
        "3.4",
        "85"
       ],
       "m": "17 = 3 · 5 + 2."
      },
      {
       "t": "v",
       "k": "Milyen típust ad vissza az input()?",
       "v": [
        "szöveget",
        "egész számot",
        "tizedes törtet",
        "amilyet beírnak"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ír ki? `print('5' * 3)`",
       "v": [
        "555",
        "15",
        "hibát",
        "5 5 5"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi 2 ** 5?",
       "v": [
        "32"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a típusa ennek: `int(input('?'))`?",
       "v": [
        "int",
        "str",
        "float",
        "bool"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ír ki? `e = 'bögre'` után `print('sárga ' + e + ' görbe ' + e)`",
       "v": [
        "sárga bögre görbe bögre",
        "sárga e görbe e",
        "hibát",
        "bögre bögre"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik függvény alakít számot szöveggé Pythonban?",
       "v": [
        "str",
        "str()"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "típus",
       "m": "megmondja, milyen adat van a változóban: str, int, float, bool"
      },
      {
       "f": "maradékos osztás",
       "m": "a // az egész hányadost, a % a maradékot adja"
      },
      {
       "f": "float",
       "m": "tizedes tört, más néven lebegőpontos szám"
      },
      {
       "f": "konstans",
       "m": "futás közben nem változó érték, Pythonban csupa nagybetűvel jelöljük"
      },
      {
       "f": "típuskonverzió",
       "m": "adat átalakítása más típussá: int(), float(), str()"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "9/programok/szamok_szovegek.zip",
        "n": "szamok_szovegek.zip",
        "m": 2231
       },
       "l": [
        {
         "u": "9/programok/szamok_szovegek/03_fejezet2_szoveg_es_szam.py",
         "n": "03_fejezet2_szoveg_es_szam.py",
         "m": 53
        },
        {
         "u": "9/programok/szamok_szovegek/04_fejezet2_valtozok.py",
         "n": "04_fejezet2_valtozok.py",
         "m": 48
        },
        {
         "u": "9/programok/szamok_szovegek/05_fejezet2_valtozok2.py",
         "n": "05_fejezet2_valtozok2.py",
         "m": 100
        },
        {
         "u": "9/programok/szamok_szovegek/07_fejezet3_1a.py",
         "n": "07_fejezet3_1a.py",
         "m": 66
        },
        {
         "u": "9/programok/szamok_szovegek/08_fejezet3_1b.py",
         "n": "08_fejezet3_1b.py",
         "m": 111
        },
        {
         "u": "9/programok/szamok_szovegek/09_fejezet3_1c.py",
         "n": "09_fejezet3_1c.py",
         "m": 44
        },
        {
         "u": "9/programok/szamok_szovegek/10_fejezet3_1d.py",
         "n": "10_fejezet3_1d.py",
         "m": 67
        },
        {
         "u": "9/programok/szamok_szovegek/11_fejezet3_2.py",
         "n": "11_fejezet3_2.py",
         "m": 221
        },
        {
         "u": "9/programok/szamok_szovegek/12_fejezet4_1.py",
         "n": "12_fejezet4_1.py",
         "m": 394
        },
        {
         "u": "9/programok/szamok_szovegek/13_fejezet4_operatorok.py",
         "n": "13_fejezet4_operatorok.py",
         "m": 107
        }
       ]
      }
     ]
    },
    {
     "id": "elgazsoksvletlen108-113",
     "cim": "Elágazások és véletlen",
     "o": "108–113",
     "cel": [
      "if, elif, else ágakat írsz",
      "összetett feltételt használsz: and, or, not",
      "véletlen számot állítasz elő",
      "folyamatábrát és mondatszerű leírást készítesz",
      "zárójelezed az összetett feltételt"
     ],
     "b": [
      {
       "t": "p",
       "s": "Ha esik, viszek esernyőt, különben napszemüveget. A program ugyanígy dönt:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "gondolt = 7\ntipp = int(input('Tippelj 1 és 10 között: '))\nif tipp == gondolt:\n    print('Eltaláltad!')\nelif abs(tipp - gondolt) == 1:\n    print('Csak eggyel tévedtél!')\nelse:\n    print('Most nem sikerült.')"
      },
      {
       "t": "ul",
       "s": [
        "`=` értéket ad, `==` **kérdez**: egyenlő-e?",
        "A feltétel végén **kettőspont**, alatta **4 szóköz behúzás**. A behúzás mutatja, mi tartozik az ághoz.",
        "elif akárhány lehet, else legfeljebb egy, a végén."
       ]
      },
      {
       "t": "p",
       "s": "Összehasonlítások: `==  !=  <  >  <=  >=`"
      },
      {
       "t": "h",
       "s": "Összetett feltétel"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "kor = 15\ndiákigazolvány = True\nif kor < 18 and diákigazolvány:\n    print('Kedvezményes jegy')\nif kor < 6 or kor >= 65:\n    print('Ingyenes')"
      },
      {
       "t": "p",
       "s": "`and`: mindkettő kell. `or`: legalább az egyik. `not`: az ellenkezője."
      },
      {
       "t": "h",
       "s": "Véletlen"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import random\ndobás = random.randint(1, 6)\nprint('Dobtál:', dobás)\nif dobás == 6:\n    print('Jöhetsz újra!')"
      },
      {
       "t": "h",
       "s": "Előbb terv, aztán kód"
      },
      {
       "t": "p",
       "s": "A **folyamatábra** alakzatai: lekerekített = eleje és vége, téglalap = utasítás, paralelogramma = be- vagy kivitel, rombusz = kérdés két kilépő nyíllal. Hosszabb programhoz praktikusabb a **mondatszerű leírás**:"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "gondolt := 4\nbe: tipp\nelágazás\n  ha tipp = gondolt:\n    ki: dicséret\n  különbenha tipp = gondolt+1 vagy tipp = gondolt-1:\n    ki: csak eggyel tévedtél\n  különben:\n    ki: ugratás\nelágazás vége\nki: búcsú"
      },
      {
       "t": "p",
       "s": "A `:=` jelentése „legyen egyenlő”, ez Pythonban az `=`. A sima `=` itt kérdés, Pythonban `==`."
      },
      {
       "t": "hiba",
       "s": "`tipp == gondolt + 1 or gondolt - 1` nem hibaüzenetet ad, hanem **mindig igaz**! A gép az `or` utáni részt önállóan nézi, és minden nullától különböző szám igaznak számít. Helyesen: `tipp == gondolt + 1 or tipp == gondolt - 1`."
      },
      {
       "t": "h",
       "s": "and, or és a zárójel"
      },
      {
       "t": "p",
       "s": "Rajzolni akkor tudunk, ha van tollunk **vagy** ceruzánk, **és** van papírunk. Az `and` erősebb, mint az `or`, ezért itt zárójel kell:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "toll = True\nceruza = False\npapír = False\nprint(toll or ceruza and papír)\nprint((toll or ceruza) and papír)"
      },
      {
       "t": "p",
       "s": "Az első True, pedig nincs papírunk! A második a helyes."
      }
     ],
     "gy": [
      {
       "f": "Kérj jelszót, és írd ki, helyes-e!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "jelszó = input('Jelszó: ')\nif jelszó == 'kakukk':\n    print('Helyes jelszó.')\nelse:\n    print('Hozzáférés megtagadva.')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "kakukk"
          ],
          "ki": [
           "helyes jelszó"
          ],
          "nem": [
           "megtagadva"
          ]
         },
         {
          "be": [
           "alma"
          ],
          "ki": [
           "megtagadva"
          ],
          "nem": [
           "helyes jelszó"
          ]
         }
        ],
        "n": "A jó jelszó: kakukk. Írd ki: Helyes jelszó. vagy Hozzáférés megtagadva."
       }
      },
      {
       "f": "Kérj be egy pontszámot (0–100), és írd ki a jegyet! 85-től 5, 70-től 4, 55-től 3, 40-től 2.",
       "m": [
        {
         "t": "p",
         "s": "Fentről lefelé haladunk, ezért elég az alsó határt vizsgálni."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "pont = int(input('Pont: '))\nif pont >= 85:\n    print(5)\nelif pont >= 70:\n    print(4)\nelif pont >= 55:\n    print(3)\nelif pont >= 40:\n    print(2)\nelse:\n    print(1)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "90"
          ],
          "ki": [
           5
          ],
          "nem": [
           1,
           2,
           3,
           4
          ]
         },
         {
          "be": [
           "85"
          ],
          "ki": [
           5
          ],
          "nem": [
           1,
           2,
           3,
           4
          ]
         },
         {
          "be": [
           "84"
          ],
          "ki": [
           4
          ],
          "nem": [
           1,
           2,
           3,
           5
          ]
         },
         {
          "be": [
           "70"
          ],
          "ki": [
           4
          ],
          "nem": [
           1,
           2,
           3,
           5
          ]
         },
         {
          "be": [
           "55"
          ],
          "ki": [
           3
          ],
          "nem": [
           1,
           2,
           4,
           5
          ]
         },
         {
          "be": [
           "40"
          ],
          "ki": [
           2
          ],
          "nem": [
           1,
           3,
           4,
           5
          ]
         },
         {
          "be": [
           "39"
          ],
          "ki": [
           1
          ],
          "nem": [
           2,
           3,
           4,
           5
          ]
         }
        ],
        "n": "Csak a jegyet írd ki, számmal!"
       }
      },
      {
       "f": "Kérj be két számot, és írd ki a nagyobbat! Ha egyenlők, azt írd ki!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "a = int(input('Első: '))\nb = int(input('Második: '))\nif a > b:\n    print(a)\nelif b > a:\n    print(b)\nelse:\n    print('Egyenlők')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "3",
           "8"
          ],
          "ki": [
           8
          ]
         },
         {
          "be": [
           "12",
           "5"
          ],
          "ki": [
           12
          ]
         },
         {
          "be": [
           "4",
           "4"
          ],
          "ki": [
           "egyenlők"
          ]
         }
        ],
        "n": "Egyenlőségnél ezt írd ki: Egyenlők"
       }
      },
      {
       "f": "Összeadást gyakoroltató program: két véletlen szám, kérdezd meg az összegüket!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "import random\negyik = random.randint(1, 10)\nmásik = random.randint(1, 10)\ntipp = int(input('Mennyi ' + str(egyik) + ' + ' + str(másik) + '? '))\nif tipp == egyik + másik:\n    print('Helyes!')\nelse:\n    print('Nem, a jó válasz:', egyik + másik)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "99"
          ],
          "ki": [
           {
            "koz": [
             2,
             20
            ]
           }
          ],
          "nem": [
           "helyes!"
          ]
         }
        ],
        "n": "Rossz válasznál írd ki a jót is! (A próba olyan számot ad be, amely biztosan rossz.)"
       }
      },
      {
       "f": "Meccseredmény: két csapat neve és pontja. Írd ki, ki nyert, vagy hogy döntetlen!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "egyik = input('Egyik csapat: ')\npont1 = int(input('Pontja: '))\nmásik = input('Másik csapat: ')\npont2 = int(input('Pontja: '))\nprint(egyik, '-', másik)\nprint(pont1, ':', pont2)\nif pont1 > pont2:\n    print(egyik, 'nyert.')\nelif pont2 > pont1:\n    print(másik, 'nyert.')\nelse:\n    print('Döntetlen.')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "Királyok",
           "78",
           "Csodatévők",
           "54"
          ],
          "ki": [
           "Királyok nyert"
          ],
          "nem": [
           "Csodatévők nyert",
           "döntetlen"
          ]
         },
         {
          "be": [
           "A",
           "1",
           "B",
           "3"
          ],
          "ki": [
           "B nyert"
          ]
         },
         {
          "be": [
           "A",
           "2",
           "B",
           "2"
          ],
          "ki": [
           "döntetlen"
          ],
          "nem": [
           "nyert"
          ]
         }
        ],
        "n": "A sorrend: név, pont, név, pont. „nyert” vagy „Döntetlen”."
       }
      },
      {
       "f": "Ajánlj olvasnivalót életkor szerint! 0–3: lapozó, 4–6: mesekönyv, 7–14: ifjúsági regény, 15–18: krimi, fölötte: bármi.",
       "m": [
        {
         "t": "p",
         "s": "Növekvő sorrendben elég mindig a felső határt nézni, mert az előző ágak már kiszűrték a kisebbeket."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "kor = int(input('Kor: '))\nif kor <= 3:\n    print('lapozó')\nelif kor <= 6:\n    print('mesekönyv')\nelif kor <= 14:\n    print('ifjúsági regény')\nelif kor <= 18:\n    print('krimi')\nelse:\n    print('bármi')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "3"
          ],
          "ki": [
           "lapozó"
          ]
         },
         {
          "be": [
           "4"
          ],
          "ki": [
           "mesekönyv"
          ]
         },
         {
          "be": [
           "6"
          ],
          "ki": [
           "mesekönyv"
          ]
         },
         {
          "be": [
           "7"
          ],
          "ki": [
           "ifjúsági"
          ]
         },
         {
          "be": [
           "14"
          ],
          "ki": [
           "ifjúsági"
          ]
         },
         {
          "be": [
           "18"
          ],
          "ki": [
           "krimi"
          ]
         },
         {
          "be": [
           "40"
          ],
          "ki": [
           "bármi"
          ]
         }
        ]
       }
      },
      {
       "f": "Jó-e a banános nyaflaty? Vaníliás cukor és tortareszelék egyszerre nem lehet benne; tejszínhab pontosan akkor kell rá, ha fahéj is van. (Kihívás)",
       "m": [
        {
         "t": "p",
         "s": "A „pontosan akkor” azt jelenti: mindkettő igaz vagy mindkettő hamis, tehát a két logikai érték **egyenlő**."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "vanília = input('Vaníliás cukor? (i/n) ') == 'i'\nreszelék = input('Tortareszelék? (i/n) ') == 'i'\nfahéj = input('Fahéj? (i/n) ') == 'i'\nhab = input('Tejszínhab? (i/n) ') == 'i'\nif not (vanília and reszelék) and fahéj == hab:\n    print('Finom!')\nelse:\n    print('Pfuj!')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "i",
           "i",
           "n",
           "n"
          ],
          "ki": [
           "pfuj"
          ],
          "nem": [
           "finom"
          ]
         },
         {
          "be": [
           "i",
           "n",
           "i",
           "i"
          ],
          "ki": [
           "finom"
          ],
          "nem": [
           "pfuj"
          ]
         },
         {
          "be": [
           "n",
           "i",
           "i",
           "n"
          ],
          "ki": [
           "pfuj"
          ],
          "nem": [
           "finom"
          ]
         },
         {
          "be": [
           "n",
           "n",
           "n",
           "n"
          ],
          "ki": [
           "finom"
          ],
          "nem": [
           "pfuj"
          ]
         }
        ],
        "n": "Sorrend: vaníliás cukor, tortareszelék, fahéj, tejszínhab; a válasz i vagy n. Kiírás: Finom! vagy Pfuj!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik a kérdés, hogy egyenlő-e?",
       "v": [
        "==",
        "=",
        "!=",
        "=>"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hány else ága lehet egy elágazásnak?",
       "v": [
        "legfeljebb 1",
        "pontosan 2",
        "akárhány",
        "legalább 1"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor igaz? `a > 0 and b > 0`",
       "v": [
        "ha mindkettő pozitív",
        "ha legalább az egyik pozitív",
        "ha egyik sem pozitív",
        "mindig"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik modul kell a véletlen számokhoz?",
       "v": [
        "random",
        "import random"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "`x = 7` esetén mi igaz? `x == 3 or 5`",
       "v": [
        "igaznak számít, mert az 5 nem nulla",
        "hamis",
        "hibát ad",
        "5"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik erősebb: `True or False and False`?",
       "v": [
        "az and, ezért True",
        "az or, ezért False",
        "egyenrangúak, balról jobbra",
        "hibát ad"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "A folyamatábrában mit jelöl a rombusz?",
       "v": [
        "kérdést, elágazást",
        "utasítást",
        "a program végét",
        "kiírást"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "elágazás",
       "m": "a program feltételtől függően más-más utasítást hajt végre"
      },
      {
       "f": "feltétel",
       "m": "olyan kifejezés, amelynek értéke igaz vagy hamis"
      },
      {
       "f": "bool",
       "m": "logikai típus: True vagy False"
      },
      {
       "f": "folyamatábra",
       "m": "az algoritmus rajza alakzatokkal és nyilakkal"
      },
      {
       "f": "mondatszerű leírás",
       "m": "az algoritmus megadása kötött szavakkal, programnyelvtől függetlenül"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "9/programok/elagazasok.zip",
        "n": "elagazasok.zip",
        "m": 2043
       },
       "l": [
        {
         "u": "9/programok/elagazasok/14_fejezet6_gontoltam1a.py",
         "n": "14_fejezet6_gontoltam1a.py",
         "m": 158
        },
        {
         "u": "9/programok/elagazasok/15_fejezet6_gontoltam1b.py",
         "n": "15_fejezet6_gontoltam1b.py",
         "m": 268
        },
        {
         "u": "9/programok/elagazasok/16_fejezet6_gontoltam1c.py",
         "n": "16_fejezet6_gontoltam1c.py",
         "m": 372
        },
        {
         "u": "9/programok/elagazasok/16_fejezet6_gontoltam1d.py",
         "n": "16_fejezet6_gontoltam1d.py",
         "m": 440
        },
        {
         "u": "9/programok/elagazasok/17_fejezet7_csapatok.py",
         "n": "17_fejezet7_csapatok.py",
         "m": 463
        },
        {
         "u": "9/programok/elagazasok/17_fejezet7_osszeadas.py",
         "n": "17_fejezet7_osszeadas.py",
         "m": 344
        }
       ]
      }
     ]
    },
    {
     "id": "ciklusok114-119",
     "cim": "Ciklusok",
     "o": "114–119",
     "cel": [
      "while ciklussal ismételsz",
      "kijavítod a végtelen ciklust",
      "ciklust ágyazol ciklusba",
      "összetett ciklusfeltétellel korlátozod a próbálkozásokat",
      "megjegyzéssel látod el a kódot"
     ],
     "b": [
      {
       "t": "p",
       "s": "A `while` addig ismétel, **amíg a feltétel igaz**. Három dolog kell hozzá: kezdőérték, feltétel, változtatás."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szám = 1\nwhile szám <= 5:\n    print(szám, 'Tornaterembe sapkában nem megyek!')\n    szám = szám + 1"
      },
      {
       "t": "hiba",
       "s": "Ha kimarad a `szám = szám + 1`, a feltétel örökre igaz: végtelen ciklus. Próbáld ki, ez az oldal egy idő után leállítja."
      },
      {
       "t": "h",
       "s": "Összegzés: a kis Gauss feladata"
      },
      {
       "t": "p",
       "s": "Mennyi 1 + 2 + … + 100? Gauss gyerekként rájött, hogy 50 darab 101-es pár. A gép simán összeadja:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "összeg = 0\nszám = 1\nwhile szám <= 100:\n    összeg = összeg + szám\n    szám = szám + 1\nprint(összeg)"
      },
      {
       "t": "h",
       "s": "Addig kérdez, amíg eltalálod"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import random\ngondolt = random.randint(1, 10)\nkitalálta = False\nwhile not kitalálta:\n    tipp = int(input('Tipp (1–10): '))\n    if tipp == gondolt:\n        kitalálta = True\n        print('Igen!')\n    elif tipp < gondolt:\n        print('Nagyobb.')\n    else:\n        print('Kisebb.')"
      },
      {
       "t": "h",
       "s": "Ciklus a ciklusban"
      },
      {
       "t": "p",
       "s": "Külső ciklus: sorok. Belső: egy soron belül az oszlopok. Az `end=' '` miatt a print nem kezd új sort."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "sor = 1\nwhile sor <= 5:\n    oszlop = 1\n    while oszlop <= sor:\n        print('*', end=' ')\n        oszlop = oszlop + 1\n    print()\n    sor = sor + 1"
      },
      {
       "t": "h",
       "s": "Legfeljebb három próbálkozás"
      },
      {
       "t": "p",
       "s": "Két okból állhat meg: eltalálta, vagy elfogyott a lehetőség. A ciklus addig megy, amíg **egyik sem** teljesült:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import random\ngondolt = random.randint(1, 6)\nkitalálta = False\nszámláló = 0\nwhile not kitalálta and számláló < 3:\n    tipp = int(input('Tipp (1–6): '))\n    számláló += 1\n    if tipp == gondolt:\n        kitalálta = True\nif kitalálta:\n    print('Ügyes,', számláló, 'próbából!')\nelse:\n    print('Elfogyott. A szám:', gondolt)"
      },
      {
       "t": "p",
       "s": "A `számláló += 1` rövidítés: `számláló = számláló + 1`. Van `-=`, `*=` is."
      },
      {
       "t": "h",
       "s": "Megjegyzés"
      },
      {
       "t": "p",
       "s": "A `#` utáni rész a sor végéig **megjegyzés**, a gép átugorja. Magyarázni jó, vagy egy sort átmenetileg kikapcsolni."
      },
      {
       "t": "h",
       "s": "Egyenlet végtelen ciklus nélkül"
      },
      {
       "t": "p",
       "s": "Ha nincs egész megoldás, a próbálgatás sosem áll le. Adj felső határt!"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "x = 0\nwhile 6*x**2 + 3*x + 8 != 768 and x < 1000:\n    x += 1\nif x < 1000:\n    print('Megoldás:', x)\nelse:\n    print('1000-ig nincs egész megoldás')"
      },
      {
       "t": "tipp",
       "s": "A `while` előtti kezdőértékkel döntöd el, belép-e a gép legalább egyszer. A `kitalálta = False` pontosan ezt biztosítja."
      }
     ],
     "gy": [
      {
       "f": "Oldd meg próbálgatással: 3x + 2 = 59!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "x = 1\nwhile 3 * x + 2 != 59:\n    x = x + 1\nprint(x)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           19
          ]
         }
        ]
       }
      },
      {
       "f": "Írj visszaszámlálást 10-től, a végén „Rajt!”",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "n = 10\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint('Rajt!')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           10,
           9,
           8,
           7,
           6,
           5,
           4,
           3,
           2,
           1
          ],
          "sor": 1
         },
         {
          "ki": [
           "rajt"
          ]
         }
        ]
       }
      },
      {
       "f": "Írd ki a szorzótáblát 5 × 5-ig!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "a = 1\nwhile a <= 5:\n    b = 1\n    while b <= 5:\n        print(a * b, end='\\t')\n        b = b + 1\n    print()\n    a = a + 1"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           1,
           2,
           3,
           4,
           5,
           2,
           4,
           6,
           8,
           10,
           3,
           6,
           9,
           12,
           15,
           4,
           8,
           12,
           16,
           20,
           5,
           10,
           15,
           20,
           25
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Oldd meg a pozitív egészek között: 6x² + 3x + 8 = 767!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "x = 1\nwhile 6 * x**2 + 3 * x + 8 != 767:\n    x += 1\nprint(x)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           11
          ]
         }
        ]
       }
      },
      {
       "f": "Hány évig élt Diofantosz? Élete hatodáig gyerek, tizenketted részéig ifjú volt, egy heted múlva megnősült, 5 év múlva fia született, aki fele annyit élt, mint az apja, és 4 évvel előtte halt meg.",
       "m": [
        {
         "t": "p",
         "s": "Az egyenlet: x/6 + x/12 + x/7 + 5 + x/2 + 4 = x. Tizedes törtekkel az egyenlőség kerekítés miatt bizonytalan, ezért 84-gyel szorozva egészekkel számolunk."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "x = 1\nwhile 14*x + 7*x + 12*x + 420 + 42*x + 336 != 84*x:\n    x += 1\nprint(x)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           84
          ]
         }
        ]
       }
      },
      {
       "f": "Dobj fel egy érmét 10 000-szer! Hány fej és hány írás lett?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "import random\nfej = 0\ni = 0\nwhile i < 10000:\n    if random.choice(['fej', 'írás']) == 'fej':\n        fej += 1\n    i += 1\nprint('Fej:', fej, 'Írás:', 10000 - fej)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "fej",
           "írás",
           {
            "koz": [
             4600,
             5400
            ]
           }
          ]
         }
        ],
        "n": "Mindkét számot írd ki, a „Fej” és az „Írás” szóval!"
       }
      },
      {
       "f": "Készíts cinkelt kockát: a hatos kétszer akkora eséllyel jöjjön, mint a többi! Dobj vele 7000-et, és írd ki a hatosok számát!",
       "m": [
        {
         "t": "p",
         "s": "A listában a 6-os kétszer szerepel, így 7 egyforma esélyű elemből 2 hatos: kb. 2000 lesz."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "import random\nkocka = [1, 2, 3, 4, 5, 6, 6]\nhatos = 0\ni = 0\nwhile i < 7000:\n    if random.choice(kocka) == 6:\n        hatos += 1\n    i += 1\nprint(hatos)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           {
            "koz": [
             1700,
             2300
            ]
           }
          ]
         }
        ],
        "n": "A program csak a hatosok számát írja ki! 1700 és 2300 között fogadom el."
       }
      },
      {
       "f": "Írd ki egy sorba: 12345678987654321!",
       "m": [
        {
         "t": "p",
         "s": "Az első ciklus 8-ig megy föl, a második 9-től jön le, így a 9 csak egyszer szerepel."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "szám = 1\nwhile szám < 9:\n    print(szám, end='')\n    szám += 1\nwhile szám > 0:\n    print(szám, end='')\n    szám -= 1\nprint()"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "12345678987654321"
          ]
         }
        ]
       }
      },
      {
       "f": "Rajzolj 5 soros, 10 oszlopos keretet csillagból, üres belsővel!",
       "m": [
        {
         "t": "p",
         "s": "Csillag kell az első és az utolsó sorban mindenhová, a többiben csak a két szélre."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "sor = 1\nwhile sor <= 5:\n    oszlop = 1\n    while oszlop <= 10:\n        if sor == 1 or sor == 5 or oszlop == 1 or oszlop == 10:\n            print('*', end='')\n        else:\n            print(' ', end='')\n        oszlop += 1\n    print()\n    sor += 1"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "**********",
           "*        *"
          ]
         }
        ]
       }
      },
      {
       "f": "Randiszimulátor: „Szeretsz?” Addig kérdez, amíg azt nem írod: Nagyon! De legfeljebb háromszor, utána megsértődik.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "válasz = ''\ndb = 0\nwhile válasz != 'Nagyon!' and db < 3:\n    válasz = input('Szeretsz? ')\n    db += 1\nif válasz == 'Nagyon!':\n    print('Én is téged!')\nelse:\n    print('Akkor ennyi volt.')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "Nem",
           "Nagyon!"
          ],
          "ki": [
           "én is téged"
          ],
          "nem": [
           "ennyi volt"
          ]
         },
         {
          "be": [
           "Nem",
           "Kicsit",
           "Talán"
          ],
          "ki": [
           "ennyi volt"
          ],
          "nem": [
           "én is"
          ]
         }
        ],
        "n": "Sértődéskor ezt írd ki: Akkor ennyi volt. Különben: Én is téged!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Meddig fut a while?",
       "v": [
        "amíg a feltétel igaz",
        "amíg a feltétel hamis",
        "pontosan tízszer",
        "amíg van bemenet"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi okoz végtelen ciklust?",
       "v": [
        "a feltétel sosem válik hamissá",
        "túl nagy szám",
        "két print",
        "hiányzó input"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó az end=' '?",
       "v": [
        "a kiírás után szóköz jön, nem új sor",
        "befejezi a programot",
        "törli a sort",
        "kilép a ciklusból"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi 1-től 100-ig a számok összege?",
       "v": [
        "5050"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor lép ki? `while not kész and db < 3:`",
       "v": [
        "ha kész igaz lesz vagy db eléri a 3-at",
        "csak ha mindkettő teljesül",
        "sosem",
        "ha db kisebb 3-nál"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit tesz a gép a # utáni résszel?",
       "v": [
        "figyelmen kívül hagyja",
        "kiírja",
        "hibát jelez",
        "megismétli"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért nem jó tizedes törtekkel az == a ciklusfeltételben?",
       "v": [
        "a kerekítés miatt lehet, hogy sosem lesz pontosan egyenlő",
        "mert lassú",
        "mert tilos",
        "mert szöveget ad"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "ciklus",
       "m": "ismétlődően végrehajtott programrész"
      },
      {
       "f": "ciklusmag",
       "m": "a ciklusban ismételt utasítások"
      },
      {
       "f": "végtelen ciklus",
       "m": "olyan ciklus, amelynek feltétele sosem lesz hamis"
      },
      {
       "f": "megjegyzés (komment)",
       "m": "az embernek szóló, a gép által átugrott szöveg a kódban"
      },
      {
       "f": "egymásba ágyazott ciklus",
       "m": "ciklus egy másik ciklus magjában"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "9/programok/ciklusok.zip",
        "n": "ciklusok.zip",
        "m": 2886
       },
       "l": [
        {
         "u": "9/programok/ciklusok/18_fejezet8_szazig-szamolunk.py",
         "n": "18_fejezet8_szazig-szamolunk.py",
         "m": 79
        },
        {
         "u": "9/programok/ciklusok/19_fejezet8_sapka.py",
         "n": "19_fejezet8_sapka.py",
         "m": 100
        },
        {
         "u": "9/programok/ciklusok/20_fejezet8_gauss.py",
         "n": "20_fejezet8_gauss.py",
         "m": 151
        },
        {
         "u": "9/programok/ciklusok/21_fejezet8_gondoljunk1.py",
         "n": "21_fejezet8_gondoljunk1.py",
         "m": 195
        },
        {
         "u": "9/programok/ciklusok/22_fejezet8_gondoljunk2.py",
         "n": "22_fejezet8_gondoljunk2.py",
         "m": 254
        },
        {
         "u": "9/programok/ciklusok/23_fejezet9_egyenlet.py",
         "n": "23_fejezet9_egyenlet.py",
         "m": 68
        },
        {
         "u": "9/programok/ciklusok/24_fejezet9_pénzfeldobás1.py",
         "n": "24_fejezet9_pénzfeldobás1.py",
         "m": 110
        },
        {
         "u": "9/programok/ciklusok/25_fejezet9_pénzfeldobás2.py",
         "n": "25_fejezet9_pénzfeldobás2.py",
         "m": 75
        },
        {
         "u": "9/programok/ciklusok/26_fejezet10_szamhegy.py",
         "n": "26_fejezet10_szamhegy.py",
         "m": 142
        },
        {
         "u": "9/programok/ciklusok/27_fejezet10_csillagok.py",
         "n": "27_fejezet10_csillagok.py",
         "m": 214
        },
        {
         "u": "9/programok/ciklusok/28_fejezet10_csillagháromszög.py",
         "n": "28_fejezet10_csillagháromszög.py",
         "m": 226
        },
        {
         "u": "9/programok/ciklusok/29_fejezet10_szorzótábla.py",
         "n": "29_fejezet10_szorzótábla.py",
         "m": 208
        }
       ]
      }
     ]
    },
    {
     "id": "listksbejrsuk120-128",
     "cim": "Listák és bejárásuk",
     "o": "120–128",
     "cel": [
      "listában tárolsz sok adatot",
      "for ciklussal végigmész rajtuk",
      "megszámolsz és keresel egy listában",
      "szeletelsz, összefűzöl és törölsz listából"
     ],
     "b": [
      {
       "t": "p",
       "s": "Harminc tanulóhoz nem kell harminc változó: elég egy **lista**. Az elemek sorszáma (indexe) **0-tól** indul."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "kacatok = ['gomb', 'rugó', 'csavar', 'gyufa']\nprint(kacatok[0])\nprint(kacatok[-1])\nprint(len(kacatok))\nkacatok.append('radír')\nprint(kacatok)"
      },
      {
       "t": "p",
       "s": "`len()` az elemszám, a `-1` az utolsó elem, az `append()` a végére tesz."
      },
      {
       "t": "h",
       "s": "Bejárás for ciklussal"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "folyók = ['Duna', 'Tisza', 'Maros']\nfor folyó in folyók:\n    print(folyó, 'vize')"
      },
      {
       "t": "p",
       "s": "Olvasd így: „minden folyóra a folyókban”. A `folyó` változó sorban felveszi az elemek értékét."
      },
      {
       "t": "h",
       "s": "Ha a sorszám is kell"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "folyók = ['Duna', 'Tisza', 'Maros']\nfor i in range(len(folyók)):\n    print(i + 1, folyók[i])\nfor i, folyó in enumerate(folyók):\n    print(i, folyó)"
      },
      {
       "t": "p",
       "s": "A `range(3)` a 0, 1, 2 számokat adja. Az `enumerate` egyszerre adja a sorszámot és az elemet."
      },
      {
       "t": "h",
       "s": "Tízezer kockadobás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import random\ndobások = []\nfor _ in range(10000):\n    dobások.append(random.randint(1, 6))\nfor érték in range(1, 7):\n    print(érték, dobások.count(érték))"
      },
      {
       "t": "p",
       "s": "Minden érték kb. 1667-szer jön ki. Sok kísérletnél az arány közelít az 1/6-hoz."
      },
      {
       "t": "hiba",
       "s": "4 elemű listában `lista[4]` nincs! Az utolsó a `lista[3]`. A hiba neve: IndexError."
      },
      {
       "t": "h",
       "s": "Szeletelés"
      },
      {
       "t": "p",
       "s": "Indexeld képzeletben az elemek **közötti** helyeket. A kezdő benne van, a záró nincs."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "csata = ['Isaszeg', 1849, 'április', 6, 'magyarok']\nprint(csata[2:])\nprint(csata[:2])\nprint(csata[2:4])\nprint(csata[-1])"
      },
      {
       "t": "p",
       "s": "Egy listában többféle típus is lehet. A lista nevének **többes számú** főnevet válassz: `folyók`, az elemnek egyes számút: `folyó`."
      },
      {
       "t": "h",
       "s": "Szép kiírás: join"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "kacatok = ['csat', 'gombolyag', 'vonatjegy']\nprint('A kacatjaim: ' + ', '.join(kacatok) + '.')"
      },
      {
       "t": "p",
       "s": "A pont előtt az elválasztó áll. Csak **szövegek** listáját fűzi össze, számokét nem."
      },
      {
       "t": "h",
       "s": "Benne van? Vedd ki!"
      },
      {
       "t": "p",
       "s": "Az `in` megmondja, benne van-e, a `remove()` az első ilyen elemet kiveszi. Ha nincs benne, a program ValueErrorral leáll, ezért előbb kérdezz:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "autók = ['Trabant', 'T-Modell', 'Rolls-Royce']\nwhile len(autók) > 0:\n    print('Kölcsönözhető:', ', '.join(autók))\n    mit = input('Melyiket viszi? ')\n    if mit in autók:\n        autók.remove(mit)\n    else:\n        print('Ilyenünk nincs.')\n        break\nprint('Zárunk.')"
      },
      {
       "t": "p",
       "s": "A `break` azonnal kilép a ciklusból. Itt csak azért van, hogy ne kelljen végigkölcsönözni mindent."
      },
      {
       "t": "h",
       "s": "A range három alakja"
      },
      {
       "t": "tab",
       "s": [
        [
         "Hívás",
         "Számok"
        ],
        [
         "`range(5)`",
         "0, 1, 2, 3, 4"
        ],
        [
         "`range(2, 5)`",
         "2, 3, 4"
        ],
        [
         "`range(5, 15, 3)`",
         "5, 8, 11, 14"
        ],
        [
         "`range(5, 0, -1)`",
         "5, 4, 3, 2, 1"
        ]
       ]
      },
      {
       "t": "h",
       "s": "A nagy semmi: None"
      },
      {
       "t": "p",
       "s": "`kacat = None`: van változó, de még nincs benne érték. Kezdőértéknek jó, mert semmivel sem egyenlő, amit a felhasználó beírhat."
      }
     ],
     "gy": [
      {
       "f": "Olvasd be a versenyzőket célba érési sorrendben (üres sorig), és írd ki a dobogósokat!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "névsor = []\nnév = input('Név (üres: vége): ')\nwhile név != '':\n    névsor.append(név)\n    név = input('Név (üres: vége): ')\nprint('Dobogósok:', névsor[:3])\nprint('Utolsó:', névsor[-1:])"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "Anna",
           "Bence",
           "Csilla",
           "Dani",
           "Emma",
           ""
          ],
          "ki": [
           "Anna",
           "Bence",
           "Csilla",
           "Emma"
          ],
          "nem": [
           "Dani"
          ]
         }
        ],
        "n": "Üres sorig kérj neveket, aztán írd ki az első hármat és az utolsót!"
       }
      },
      {
       "f": "Egy delfin magasságai: -3, 0, 2, 1, -1, 3, -2. Hányszor volt a víz fölött?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "magasságok = [-3, 0, 2, 1, -1, 3, -2]\ndb = 0\nfor m in magasságok:\n    if m > 0:\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "magasságok = [-3, 0, 2, 1, -1, 3, -2]\n",
        "t": [
         {
          "ki": [
           3
          ]
         }
        ]
       }
      },
      {
       "f": "Kérj be 3 levest és 3 főételt két listába, és írd ki a három menüt!",
       "m": [
        {
         "t": "p",
         "s": "Az azonos indexű elemek tartoznak össze."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "levesek = []\nfőételek = []\nfor i in range(3):\n    levesek.append(input('Leves: '))\nfor i in range(3):\n    főételek.append(input('Főétel: '))\nfor i in range(3):\n    print(i + 1, 'menü:', levesek[i], '+', főételek[i])"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "húsleves",
           "gulyás",
           "halászlé",
           "rizs",
           "tészta",
           "rakott krumpli"
          ],
          "ki": [
           "húsleves + rizs",
           "gulyás + tészta",
           "halászlé + rakott krumpli"
          ]
         }
        ],
        "n": "Előbb a három levest, aztán a három főételt kérd be! Így írd ki: 1 menü: húsleves + rizs"
       }
      },
      {
       "f": "Írd ki 1-től 10-ig a számokat és a négyzetüket!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "for szám in range(1, 11):\n    print(szám, szám**2)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           1,
           1,
           2,
           4,
           3,
           9,
           4,
           16,
           5,
           25,
           6,
           36,
           7,
           49,
           8,
           64,
           9,
           81,
           10,
           100
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Rajzolj „o” betűkből 4 soros háromszöget for ciklusokkal!",
       "m": [
        {
         "t": "p",
         "s": "A belső ciklus lépésszáma a külső változójától függ. Rövidebben: `print('o' * sor)`."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "for sor in range(1, 5):\n    for oszlop in range(sor):\n        print('o', end='')\n    print()"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "oooo",
           "ooo",
           "oo",
           "o"
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mennyi az első elem indexe?",
       "v": [
        "0",
        "1",
        "-1",
        "a lista hossza"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a range(4)?",
       "v": [
        "0, 1, 2, 3",
        "1, 2, 3, 4",
        "0, 1, 2, 3, 4",
        "4"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit csinál az append?",
       "v": [
        "a lista végére tesz egy elemet",
        "törli az utolsót",
        "rendezi a listát",
        "megszámolja az elemeket"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi len(['a', 'b', 'c'])?",
       "v": [
        "3"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad: `[1, 2, 3, 4, 5][1:3]`?",
       "v": [
        "[2, 3]",
        "[1, 2, 3]",
        "[2, 3, 4]",
        "[1, 2]"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a `range(2, 10, 3)`?",
       "v": [
        "2, 5, 8",
        "2, 3, 10",
        "2, 5, 8, 11",
        "3, 6, 9"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ír ki? `'-'.join(['a', 'b', 'c'])`",
       "v": [
        "a-b-c",
        "-a-b-c",
        "abc-",
        "hibát"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "lista",
       "m": "sorszámozott elemek gyűjteménye, amely bővíthető"
      },
      {
       "f": "index",
       "m": "az elem sorszáma, 0-tól számozva"
      },
      {
       "f": "bejárós ciklus",
       "m": "for ciklus, amely sorban veszi a gyűjtemény elemeit"
      },
      {
       "f": "szeletelés",
       "m": "lista egy részének kivétele, például lista[2:4]"
      },
      {
       "f": "None",
       "m": "az „itt még nincs érték” jele Pythonban"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "9/programok/listak.zip",
        "n": "listak.zip",
        "m": 2906
       },
       "l": [
        {
         "u": "9/programok/listak/30_fejezet11_kacatlista.py",
         "n": "30_fejezet11_kacatlista.py",
         "m": 239
        },
        {
         "u": "9/programok/listak/31_fejezet11_kacatlista-kérdésekkel.py",
         "n": "31_fejezet11_kacatlista-kérdésekkel.py",
         "m": 269
        },
        {
         "u": "9/programok/listak/32_fejezet11_kacatlista-kérdésekkel2.py",
         "n": "32_fejezet11_kacatlista-kérdésekkel2.py",
         "m": 247
        },
        {
         "u": "9/programok/listak/33_fejezet11_folyok.py",
         "n": "33_fejezet11_folyok.py",
         "m": 149
        },
        {
         "u": "9/programok/listak/34_fejezet11_kacatlista-for-ciklussal.py",
         "n": "34_fejezet11_kacatlista-for-ciklussal.py",
         "m": 188
        },
        {
         "u": "9/programok/listak/35_fejezet12_versenyzok.py",
         "n": "35_fejezet12_versenyzok.py",
         "m": 435
        },
        {
         "u": "9/programok/listak/36_fejezet12_negyzetek.py",
         "n": "36_fejezet12_negyzetek.py",
         "m": 53
        },
        {
         "u": "9/programok/listak/37_fejezet12_teglalapok-o-betubol.py",
         "n": "37_fejezet12_teglalapok-o-betubol.py",
         "m": 153
        },
        {
         "u": "9/programok/listak/38_fejezet12_haromszogek-o-betubol.py",
         "n": "38_fejezet12_haromszogek-o-betubol.py",
         "m": 157
        },
        {
         "u": "9/programok/listak/39_fejezet12_autokolcsonzo.py",
         "n": "39_fejezet12_autokolcsonzo.py",
         "m": 293
        }
       ]
      }
     ]
    },
    {
     "id": "listkhaladknakszomszdokp126-128",
     "cim": "Listák haladóknak: szomszédok, párok, rekordok",
     "o": "126–128",
     "cel": [
      "az elemet az előzővel hasonlítod össze",
      "két összetartozó listát kezelsz",
      "megkeresed a leghosszabb sorozatot"
     ],
     "b": [
      {
       "t": "p",
       "s": "Sok feladatban nem az elem értéke a kérdés, hanem a **viszonya az előzőhöz**: hányszor emelkedett, hol jött két fej egymás után? Ehhez index kell."
      },
      {
       "t": "h",
       "s": "Az előző elem"
      },
      {
       "t": "p",
       "s": "Az `i`-edik elem előtt az `i - 1`-edik áll. A 0. elemnek nincs előzője, ezért **1-től** indulunk:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "dobások = ['f', 'f', 'í', 'f', 'f', 'f']\ndb = 0\nfor i in range(1, len(dobások)):\n    if dobások[i] == 'f' and dobások[i-1] == 'f':\n        db += 1\nprint(db)"
      },
      {
       "t": "hiba",
       "s": "Ha 0-tól indulsz, az `i - 1` értéke -1 lesz, ami Pythonban az **utolsó** elem. Hiba nincs, az eredmény mégis rossz lehet."
      },
      {
       "t": "h",
       "s": "Két lista, egy történet"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "filmek = ['Jégkirályság-paródia', 'Űrkaland', 'Kutyás film']\nszereplők = ['Lina', 'Orion', 'Bodri']\nfor i, film in enumerate(filmek):\n    print(film, '→', szereplők[i])"
      },
      {
       "t": "p",
       "s": "Az azonos index a kapocs. Ha az egyik listát rendezed, a másikat nem, a kapocs elszakad!"
      },
      {
       "t": "h",
       "s": "Leghosszabb sorozat"
      },
      {
       "t": "p",
       "s": "Két változó kell: a mostani hossz és az eddigi legnagyobb. Ha megszakad a sorozat, a mostani visszaáll 0-ra."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "magasság = [-3, -1, 1, 2, 1, -2, 1, 3, 2, 1, -1]\nmost = 0\nlegjobb = 0\nfor m in magasság:\n    if m > 0:\n        most += 1\n        if most > legjobb:\n            legjobb = most\n    else:\n        most = 0\nprint('A leghosszabb ugrás:', legjobb)"
      }
     ],
     "gy": [
      {
       "f": "Magassági adatok: 3, 5, 6, 9, 8, 4, 4, 7. Meredek a szakasz, ha legalább 2-vel magasabb, mint az előző pont. Hány meredek szakasz van? És visszafelé haladva?",
       "m": [
        {
         "t": "p",
         "s": "Visszafelé az számít, ahol az előző legalább 2-vel nagyobb."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "út = [3, 5, 6, 9, 8, 4, 4, 7]\noda = 0\nvissza = 0\nfor i in range(1, len(út)):\n    if út[i] - út[i-1] >= 2:\n        oda += 1\n    if út[i-1] - út[i] >= 2:\n        vissza += 1\nprint(oda, vissza)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "út = [3, 5, 6, 9, 8, 4, 4, 7]\n",
        "t": [
         {
          "ki": [
           3,
           1
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Dobások: 5, 6, 6, 2, 5, 6, 1, 6, 6, 6. Hány hatos előtt volt ötös, és hány helyen áll egymás mellett két hatos?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "d = [5, 6, 6, 2, 5, 6, 1, 6, 6, 6]\nötös_után = 0\ndupla = 0\nfor i in range(1, len(d)):\n    if d[i] == 6 and d[i-1] == 5:\n        ötös_után += 1\n    if d[i] == 6 and d[i-1] == 6:\n        dupla += 1\nprint(ötös_után, dupla)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "d = [5, 6, 6, 2, 5, 6, 1, 6, 6, 6]\n",
        "t": [
         {
          "ki": [
           2,
           3
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Egy delfin magasságai: -4, -1, 2, 3, -1, -5, -4, 0, 1, -2. Hányszor törte át a vízfelszínt (előjelváltás közvetlenül egymás után)?",
       "m": [
        {
         "t": "p",
         "s": "Két szomszédos szám szorzata pontosan akkor negatív, ha különböző az előjelük."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "m = [-4, -1, 2, 3, -1, -5, -4, 0, 1, -2]\ndb = 0\nfor i in range(1, len(m)):\n    if m[i] * m[i-1] < 0:\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "m = [-4, -1, 2, 3, -1, -5, -4, 0, 1, -2]\n",
        "t": [
         {
          "ki": [
           3
          ]
         }
        ]
       }
      },
      {
       "f": "Ugyanennek a delfinnek hányszor volt mély merülése (-4 vagy -5)? Az egymás utáni mély pontok egy merülésnek számítanak.",
       "m": [
        {
         "t": "p",
         "s": "Csak a merülés **kezdetét** számoljuk: most mély, az előző még nem volt az. A 0. elemet külön kell nézni."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "m = [-4, -1, 2, 3, -1, -5, -4, 0, 1, -2]\ndb = 0\nfor i in range(len(m)):\n    if m[i] <= -4 and (i == 0 or m[i-1] > -4):\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "m = [-4, -1, 2, 3, -1, -5, -4, 0, 1, -2]\n",
        "t": [
         {
          "ki": [
           2
          ]
         }
        ]
       }
      },
      {
       "f": "Filmkvíz: véletlen szereplőt írj ki, és kérdezd meg, melyik film főszereplője!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "import random\nfilmek = ['Űrkaland', 'Kutyás film', 'Hegyi mese']\nszereplők = ['Orion', 'Bodri', 'Havas']\ni = random.randint(0, len(filmek) - 1)\nprint('Filmek:', ', '.join(filmek))\ntipp = input(szereplők[i] + ' melyik film szereplője? ')\nif tipp == filmek[i]:\n    print('Helyes!')\nelse:\n    print('Nem, a jó válasz:', filmek[i])"
        }
       ],
       "e": {
        "ny": "py",
        "k": "filmek = ['Űrkaland', 'Kutyás film', 'Hegyi mese']\nszereplők = ['Orion', 'Bodri', 'Havas']\n",
        "t": [
         {
          "be": [
           "nincs ilyen"
          ],
          "ki": [
           "Űrkaland",
           "Kutyás film",
           "Hegyi mese"
          ],
          "nem": [
           "helyes!"
          ]
         }
        ],
        "n": "Előbb írd ki a filmek listáját, rossz válasznál pedig a jó filmet!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Szomszédos elemek összehasonlításánál honnan induljon az index?",
       "v": [
        "1-től",
        "0-tól",
        "-1-től",
        "a lista hosszától"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell a „most” változót 0-ra állítani?",
       "v": [
        "mert megszakadt a sorozat",
        "mert vége a listának",
        "hogy gyorsabb legyen",
        "mert a Python kéri"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "10 elemű listában hány szomszédos pár van?",
       "v": [
        "9",
        "10",
        "11",
        "5"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad vissza az `enumerate(lista)` egy lépésben?",
       "v": [
        "indexet és elemet",
        "csak elemet",
        "csak indexet",
        "a lista hosszát"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "szomszédos elemek vizsgálata",
       "m": "az aktuális elem összevetése az előzővel, lista[i] és lista[i-1]"
      },
      {
       "f": "párhuzamos listák",
       "m": "azonos indexszel összetartozó adatokat tároló listák"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "9/programok/listak_haladoknak.zip",
        "n": "listak_haladoknak.zip",
        "m": 1402
       },
       "l": [
        {
         "u": "9/programok/listak_haladoknak/40_fejezet13_indexes-bejaras-range-len-komboval.py",
         "n": "40_fejezet13_indexes-bejaras-range-len-komboval.py",
         "m": 138
        },
        {
         "u": "9/programok/listak_haladoknak/40_fejezet13_tizmillio-kockadobas.py",
         "n": "40_fejezet13_tizmillio-kockadobas.py",
         "m": 279
        },
        {
         "u": "9/programok/listak_haladoknak/41_fejezet13_indexes-bejaras-enumerate.py",
         "n": "41_fejezet13_indexes-bejaras-enumerate.py",
         "m": 139
        },
        {
         "u": "9/programok/listak_haladoknak/41_fejezet13_ket-fej-egymasutan.py",
         "n": "41_fejezet13_ket-fej-egymasutan.py",
         "m": 432
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "cim": "Mobiltechnológia",
   "leckek": [
    {
     "id": "mobileszkzksbiztonsg129-133",
     "cim": "Mobil eszközök és biztonság",
     "o": "129–133",
     "cel": [
      "megkülönbözteted a mobil eszközöket és rendszereiket",
      "biztonságossá teszed a telefonodat",
      "eszközt választasz a feladathoz, és tudatosan kezeled a képernyőidőt"
     ],
     "b": [
      {
       "t": "p",
       "s": "Mobil eszköz az okostelefon, a tablet, az e-könyv-olvasó, az okosóra. Az e-könyv-olvasó **e-tintás** kijelzője nem villog és alig fogyaszt."
      },
      {
       "t": "tab",
       "s": [
        [
         "",
         "Android",
         "iOS"
        ],
        [
         "gyártó",
         "Google, sokféle telefonon",
         "csak Apple-készülékeken"
        ],
        [
         "forráskód",
         "nagyrészt nyílt",
         "zárt"
        ],
        [
         "bolt",
         "Google Play",
         "App Store"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Így véded a telefonod"
      },
      {
       "t": "ul",
       "s": [
        "**Képernyőzár:** PIN, erős minta, ujjlenyomat vagy arc.",
        "**Frissítés:** a rendszer és az alkalmazások biztonsági réseit javítja.",
        "**Alkalmazásengedély:** egy zseblámpa ne kérjen névjegyzéket!",
        "**Hivatalos bolt:** ismeretlen telepítőfájlt ne nyiss meg.",
        "**Biztonsági mentés** és **készülékkeresés** bekapcsolva."
       ]
      },
      {
       "t": "tipp",
       "s": "A PIN ne a születési éved legyen. A biometrikus azonosítás kényelmes, de PIN-kód mellette is kell."
      },
      {
       "t": "h",
       "s": "Melyiket mire?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Eszköz",
         "Erőssége",
         "Gyengéje"
        ],
        [
         "laptop",
         "teljes értékű programok, billentyűzet",
         "nehezebb, rövidebb üzemidő"
        ],
        [
         "tablet",
         "olvasás, rajzolás, videó, tollal jegyzetelés",
         "hosszú gépeléshez kényelmetlen"
        ],
        [
         "okostelefon",
         "mindig nálad van, kamera, szenzorok",
         "kicsi kijelző"
        ],
        [
         "e-könyv-olvasó",
         "szemkímélő, hetekig bírja, ezer könyv",
         "lassú, többnyire szürke"
        ],
        [
         "okosóra",
         "pulzus, lépés, értesítés",
         "telefonra támaszkodik"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Közös bennük: processzor, memória, kijelző, operációs rendszer, akkumulátor és vezeték nélküli kapcsolat."
      },
      {
       "t": "h",
       "s": "Frissítés: miért nem egyforma?"
      },
      {
       "t": "p",
       "s": "Az Apple a saját készülékeire ír rendszert, ezért egyszerre és sok évig frissít. Androidnál a Google kiadja az új verziót, de a **gyártó igazítja** a saját telefonjaihoz, így a frissítés később jön, vagy el is marad. Vásárláskor nézd meg, hány évig ígérnek biztonsági frissítést!"
      },
      {
       "t": "h",
       "s": "Mit tud rólad egy alkalmazás?"
      },
      {
       "t": "p",
       "s": "Szenzorokból és engedélyekből: merre jársz, mikor kelsz, kikkel beszélsz. Telepítés előtti ellenőrzés:"
      },
      {
       "t": "ol",
       "s": [
        "Hivatalos boltból jön?",
        "Ki a fejlesztő, mikor frissült?",
        "Mit írnak a **rossz** értékelésekben?",
        "Milyen engedélyt kér, és arra tényleg szüksége van?"
       ]
      },
      {
       "t": "p",
       "s": "Az „ingyenes” alkalmazásért gyakran figyelemmel (reklám) vagy adattal fizetsz."
      },
      {
       "t": "h",
       "s": "Jelszókezelő"
      },
      {
       "t": "p",
       "s": "Egyetlen erős mesterjelszót jegyzel meg, a többit titkosítva tárolja és kitölti. Így minden oldalon más, hosszú jelszavad lehet."
      },
      {
       "t": "h",
       "s": "Mennyi az elég?"
      },
      {
       "t": "p",
       "s": "Túl sok telefonozás rontja az alvást, a figyelmet, fájdíthatja a nyakat. Segít a képernyőidő mérése, az éjszakai némítás, az értesítések ritkítása, és hogy a telefon ne az ágy mellett töltsön."
      }
     ],
     "gy": [
      {
       "f": "Nézd meg a telefonodon, mely alkalmazások érik el a helyadataidat! Melyiknél indokolt?",
       "m": [
        {
         "t": "p",
         "s": "Térképnél, időjárásnál, futóalkalmazásnál indokolt, „csak használat közben” beállítással. Játéknál, képszerkesztőnél általában nem."
        }
       ]
      },
      {
       "f": "Elveszett a telefonod. Mi a három teendő?",
       "m": [
        {
         "t": "p",
         "s": "1) Másik eszközről készülékkeresés: megcsörgetés, zárolás, végső esetben törlés. 2) SIM-kártya letiltása a szolgáltatónál. 3) A fontos fiókok jelszavának cseréje."
        }
       ]
      },
      {
       "f": "Hasonlítsd össze a papírkönyvet és az e-könyvet három szempontból!",
       "m": [
        {
         "t": "p",
         "s": "Hely: egy e-olvasó egész könyvespolcot kivált. Kényelem: az e-könyv betűmérete állítható, kereshető; a papír nem merül le, kölcsönadható, lapozható. Ár: az olvasó drága, az egyes e-könyv olcsóbb, a régi klasszikusok ingyenesek (Magyar Elektronikus Könyvtár)."
        }
       ]
      },
      {
       "f": "Egy barátod lefotózta az ujjlenyomatos zárat, és azt kérdezi, mikor nem elég az ujjlenyomat. Mit felelsz?",
       "m": [
        {
         "t": "p",
         "s": "Újraindítás után, több sikertelen próbánál és bizonyos időnként a telefon a PIN-t kéri. A biometria kényelmi kulcs a PIN **mellett**. Hátránya, hogy ha kiszivárog, az ujjadat nem cserélheted le, a PIN-t viszont igen."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért kíméli a szemet az e-tinta?",
       "v": [
        "nem villogó háttérfénnyel, hanem papírszerűen jelenít meg",
        "mert színes",
        "mert kisebb",
        "mert gyorsabb"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik gyanús engedélykérés?",
       "v": [
        "zseblámpa kéri a névjegyeket",
        "térkép kéri a helyzetet",
        "kamera kéri a kamerát",
        "hangrögzítő kéri a mikrofont"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi biometrikus azonosítás?",
       "v": [
        "ujjlenyomat",
        "PIN-kód",
        "jelszó",
        "rajzminta"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kapnak ritkábban frissítést egyes androidos telefonok?",
       "v": [
        "a gyártónak is hozzá kell igazítania",
        "mert nyílt forrású, tilos frissíteni",
        "mert nincs rajtuk processzor",
        "mert az Apple nem engedi"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a jelszókezelő fő előnye?",
       "v": [
        "mindenhol más, erős jelszavad lehet",
        "nem kell többé jelszó",
        "gyorsabb a net",
        "megosztja a jelszavakat"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "biometrikus azonosítás",
       "m": "testi jellemzőn alapuló azonosítás, például ujjlenyomat, arc"
      },
      {
       "f": "alkalmazásengedély",
       "m": "jogosultság, amellyel egy app elér egy funkciót vagy adatot"
      },
      {
       "f": "szenzor",
       "m": "érzékelő, amely fizikai mennyiséget mér, például gyorsulást, fényt"
      },
      {
       "f": "gesztus",
       "m": "az érintőképernyőn végzett mozdulat: koppintás, húzás, csippentés"
      }
     ]
    },
    {
     "id": "tanulsmobillalsajtappksz134-142",
     "cim": "Tanulás mobillal, saját app készítése",
     "o": "134–142",
     "cel": [
      "okosan használod a telefont tanuláshoz",
      "megérted, hogyan épül fel egy egyszerű mobilalkalmazás",
      "lépésről lépésre megépítesz egy kvízt App Inventorban"
     ],
     "b": [
      {
       "t": "p",
       "s": "Telefonnal tanulhatsz szókártyával, mérhetsz (gyorsulás, hangerő, szög), jegyzetelhetsz, és **kiterjesztett valóságban** (AR) nézhetsz meg egy 3D-s szívet az asztalodon. Az AR a valódi képre rajzol, a **virtuális valóság** (VR) teljesen kizárja a valódit."
      },
      {
       "t": "h",
       "s": "MIT App Inventor"
      },
      {
       "t": "p",
       "s": "Böngészőben, blokkokból építesz androidos alkalmazást. Két nézete van:"
      },
      {
       "t": "ul",
       "s": [
        "**Designer:** ide húzod a gombot, képet, feliratot. Ez a kinézet.",
        "**Blocks:** itt mondod meg, mi történjen. Ez a működés."
       ]
      },
      {
       "t": "p",
       "s": "A mobilalkalmazás **eseményvezérelt**: vár, és ha történik valami (gombnyomás), lefut a hozzá tartozó rész."
      },
      {
       "t": "h",
       "s": "Kvíz app terve"
      },
      {
       "t": "ol",
       "s": [
        "Három képernyő: kérdés, jó válasz, rossz válasz.",
        "Az első képernyőn kép, kérdés és három gomb.",
        "Blokk: amikor a Gomb1-re kattintanak → nyisd meg a Jó képernyőt.",
        "Kipróbálás a telefonon a kísérőalkalmazással (QR-kód)."
       ]
      },
      {
       "t": "p",
       "s": "Pythonnal így hangzana a logika:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "válasz = input('Melyik a leghosszabb európai folyó? a) Duna b) Volga c) Tisza ')\nif válasz == 'b':\n    print('Jó képernyő: Ügyes vagy!')\nelse:\n    print('Rossz képernyő: Próbáld újra!')"
      },
      {
       "t": "h",
       "s": "Alkalmazások tanuláshoz"
      },
      {
       "t": "tab",
       "s": [
        [
         "Cél",
         "Példák"
        ],
        [
         "jegyzet, közös tábla",
         "OneNote, Evernote, Apple Jegyzetek"
        ],
        [
         "gondolattérkép, tervezés",
         "XMind, Trello"
        ],
        [
         "szókártya, kvíz",
         "Quizlet, Kahoot, LearningApps"
        ],
        [
         "matematika",
         "GeoGebra"
        ],
        [
         "mérés",
         "Physics Toolbox, phyphox"
        ],
        [
         "művészet, térkép",
         "Google Arts & Culture, Seterra"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A **marker alapú** AR egy kinyomtatott képet vagy kockát keres a kamerával, és arra rajzolja a modellt. A **helyalapú** a GPS szerint jelenít meg valamit, például egy városi sétán."
      },
      {
       "t": "h",
       "s": "Mérj a telefonoddal!"
      },
      {
       "t": "p",
       "s": "A gyorsulásmérő nyugalomban is kb. 9,81 m/s²-et mutat: ez a nehézségi gyorsulás. Ha a mérést táblázatba exportálod (csv), diagramot rajzolhatsz belőle a táblázatkezelőben. A kísérletet lassított videóval is elemezheted."
      },
      {
       "t": "h",
       "s": "„Kerdes” projekt az App Inventorban"
      },
      {
       "t": "p",
       "s": "**Designer nézet**"
      },
      {
       "t": "ol",
       "s": [
        "Projects > Start new project, név: `Kerdes` (ékezet és szóköz nélkül).",
        "Screen1: igazítás középre (AlignHorizontal: Center), háttérszín.",
        "Húzd be: **Image** (kép), **Label** (kérdés), négy **Button** (válaszok).",
        "A képet a Media részen töltsd föl, majd a Picture tulajdonságnál válaszd ki. Szélesség: Fill parent, így nem lóg ki.",
        "Add Screen: `Jo` és `Rossz` képernyő, mindkettőn felirat és Vége gomb."
       ]
      },
      {
       "t": "p",
       "s": "**Blocks nézet**"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "amikor Button1.Click        (Hollandia – a jó válasz)\n   nyiss másik képernyőt: \"Jo\"\namikor Button2.Click\n   nyiss másik képernyőt: \"Rossz\"\n...\nJo és Rossz képernyőn:\namikor Button1.Click\n   zárd be az alkalmazást"
      },
      {
       "t": "p",
       "s": "A blokkok kirakósként illeszkednek. Ha sárga vagy piros jel látszik, valami hiányzik, például nem adtad meg a képernyő nevét."
      },
      {
       "t": "p",
       "s": "**Kipróbálás:** Build > QR-kód beolvasása. A telepítéshez engedélyezni kell az ismeretlen forrást."
      },
      {
       "t": "hiba",
       "s": "Az ismeretlen források engedélyezését **csak a saját programodhoz** kapcsold be, utána azonnal ki. Idegen telepítőfájllal ez a legrövidebb út a kártevőhöz."
      }
     ],
     "gy": [
      {
       "f": "Tervezd meg papíron egy pénzfeldobó app két gombját és blokkjait!",
       "m": [
        {
         "t": "p",
         "s": "Kép (érme) és „Dobás” gomb. Blokk: amikor a Dobásra kattintanak → véletlen 1 vagy 2; ha 1, a kép legyen fej.png, különben iras.png. A második gomb: „Nullázás”, amely a számlálót 0-ra állítja."
        }
       ]
      },
      {
       "f": "Írj két előnyt és két hátrányt a digitális jegyzetelésről!",
       "m": [
        {
         "t": "p",
         "s": "Előny: kereshető, megosztható, képet tehetsz bele. Hátrány: lemerülhet, sok a zavaró értesítés, és kézírással sokan jobban megjegyzik az anyagot."
        }
       ]
      },
      {
       "f": "Bővítsd a kvízt három kérdésre úgy, hogy a végén pontszámot írjon! Mi kell hozzá?",
       "m": [
        {
         "t": "p",
         "s": "Egy **változó** (pont) és egy **lista** a kérdésekkel. Gombnyomáskor: ha a válasz jó, pont + 1; sorszám + 1; a Label a következő kérdést mutatja. Így egyetlen képernyő elég, nem kell kérdésenként új. Pythonban ugyanezt két listával és for ciklussal írnád."
        }
       ]
      },
      {
       "f": "Mérd meg a lift gyorsulását! Mit vársz a grafikonon?",
       "m": [
        {
         "t": "p",
         "s": "Álló liftben 9,81. Induláskor fölfelé rövid ideig több, egyenletes haladás közben **megint 9,81**, fékezéskor kevesebb. Lefelé fordítva. Exportáld csv-be, és rajzolj vonaldiagramot!"
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a kiterjesztett valóság?",
       "v": [
        "a valós képre kerülnek virtuális elemek",
        "teljesen mesterséges világ",
        "gyorsabb internet",
        "nagyobb kijelző"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hol adod meg az App Inventorban a működést?",
       "v": [
        "a Blocks nézetben",
        "a Designer nézetben",
        "a Google Playen",
        "a telefon beállításaiban"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent, hogy eseményvezérelt?",
       "v": [
        "a program eseményekre, például kattintásra válaszol",
        "naptárat használ",
        "mindig fut egy ciklus kiírással",
        "csak interneten működik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik nézetben húzod be a gombot a képernyőre?",
       "v": [
        "Designer",
        "Blocks",
        "Build",
        "Media"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a marker a kiterjesztett valóságban?",
       "v": [
        "a kép vagy tárgy, amely előhívja a virtuális elemet",
        "egy filctoll",
        "a telefon kamerája",
        "a GPS"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "kiterjesztett valóság (AR)",
       "m": "a valós környezet képére vetített digitális tartalom"
      },
      {
       "f": "eseményvezérelt program",
       "m": "olyan program, amelynek részei eseményekre futnak le"
      },
      {
       "f": "marker",
       "m": "az AR-alkalmazás által felismert, a virtuális tartalmat előhívó kép"
      },
      {
       "f": "M-learning (mobiltanulás)",
       "m": "mobil eszközök funkcióira épülő tanulás"
      }
     ]
    }
   ]
  },
  {
   "cim": "Publikálás a világhálón",
   "leckek": [
    {
     "id": "internetweburl143-149",
     "cim": "Internet, web, URL",
     "o": "143–149",
     "cel": [
      "megkülönbözteted az internetet és a webet",
      "részeire bontasz egy webcímet",
      "elmondod, mi történik, amikor megnyitsz egy oldalt",
      "értelmezed a lekérdezési paramétert, az oldalrészt és a tartományneveket"
     ],
     "b": [
      {
       "t": "p",
       "s": "Az **internet** az úthálózat: összekötött számítógépek. A **web** (WWW) csak az egyik forgalom rajta: egymásra hivatkozó oldalak. Az e-mail is az interneten megy, de nem a web része. A webet Tim Berners-Lee dolgozta ki 1989-ben a CERN-ben."
      },
      {
       "t": "abra",
       "s": "url"
      },
      {
       "t": "h",
       "s": "Mi történik kattintáskor?"
      },
      {
       "t": "ol",
       "s": [
        "A böngésző (kliens) a **DNS**-től megkérdezi a név IP-címét.",
        "HTTP-kérést küld a **webszervernek**.",
        "A szerver visszaküldi a HTML-kódot.",
        "A böngésző észreveszi, hogy kép, stílus is kell, és azokat is lekéri.",
        "Összeállítja és megmutatja az oldalt."
       ]
      },
      {
       "t": "h",
       "s": "Mappák és elérési utak"
      },
      {
       "t": "tab",
       "s": [
        [
         "Írásmód",
         "Jelentés"
        ],
        [
         "`kep.jpg`",
         "ugyanabban a mappában"
        ],
        [
         "`kepek/kep.jpg`",
         "a kepek almappában"
        ],
        [
         "`../kep.jpg`",
         "eggyel feljebb"
        ],
        [
         "`/kep.jpg`",
         "a webhely gyökerében"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "Fájlnévben ne legyen ékezet, szóköz, nagybetű! `Kép 1.JPG` helyett `kep1.jpg`. Sok szerver megkülönbözteti a kis- és nagybetűt."
      },
      {
       "t": "h",
       "s": "Egy kis történelem"
      },
      {
       "t": "p",
       "s": "Az internet a hálózatok hálózata: minden csatlakozó gépnek **IP-címe** van, például `84.206.104.74`. Más szolgáltatásai is vannak: levelezés, fájlátvitel (FTP, SFTP), csevegés. A webet Tim Berners-Lee és Robert Cailliau a kutatók együttműködéséhez tervezte. A CERN 1993. április 30-án tette mindenki számára szabaddá, és abban az évben indult az első magyar webkiszolgáló is, a Műegyetemen. A szabványokat a **W3C** (World Wide Web Consortium) gondozza."
      },
      {
       "t": "h",
       "s": "Egy URL darabokban"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "https://hu.wikipedia.org/wiki/Budapest#Története\nséma    állomás és tartomány   útvonal   oldalrész\n\nhttps://www.google.com/search?q=Duna&num=5\n                              lekérdezési paraméterek"
      },
      {
       "t": "ul",
       "s": [
        "A **séma** a szabályrendszer: `http`, `https` (titkosított), `file` (saját gép).",
        "A `?` után `kulcs=érték` párok jönnek, `&` jellel elválasztva.",
        "A `#` az oldal egy elnevezett részéhez ugrik.",
        "Ha nem adsz meg fájlt, a szerver az alapértelmezettet küldi, általában az `index.html`-t."
       ]
      },
      {
       "t": "h",
       "s": "Tartománynevek hátulról előre"
      },
      {
       "t": "p",
       "s": "A `hirmagazin.sulinet.hu` címben a `hu` a **legfelső szint**, a `sulinet` a második szint (ezt bérelte ki valaki), a `hirmagazin` pedig aldomén, amelyet már a tulajdonos oszt ki. Szabad-e egy .hu név? A domain.hu oldalon megnézheted."
      },
      {
       "t": "tipp",
       "s": "Az adathalász erre játszik: `otpbank.hu.belepes.xyz` nem az OTP oldala! Mindig a **legutolsó két tag** számít: itt `belepes.xyz`."
      },
      {
       "t": "h",
       "s": "URL, URN, URI"
      },
      {
       "t": "p",
       "s": "Az **URL** azt mondja meg, hol van valami, az **URN** azt, mi a neve az egész világon egyedi módon, például `urn:isbn:9786155269813`. A kettőt együtt **URI**-nak hívjuk: minden URL URI, de nem minden URI URL."
      },
      {
       "t": "h",
       "s": "Kérés és válasz"
      },
      {
       "t": "p",
       "s": "A böngésző (kliens) kér, a szerver válaszol. Egyetlen oldal gyakran több tucat kérés: a HTML után külön jön minden kép, stílus, betűtípus. Nézd meg: **F12 > Hálózat** fül, majd frissítés."
      },
      {
       "t": "p",
       "s": "A **hivatkozás egyirányú**: te linkelhetsz bárkire, ettől ő még nem hivatkozik rád vissza."
      }
     ],
     "gy": [
      {
       "f": "Az index.html mellett van a kepek mappa, benne goldi.jpg. Mi a relatív elérési út?",
       "m": [
        {
         "t": "p",
         "s": "`kepek/goldi.jpg`"
        }
       ]
      },
      {
       "f": "A kepek mappában lévő oldalról hogyan hivatkozol az eggyel feljebb lévő index.html-re?",
       "m": [
        {
         "t": "p",
         "s": "`../index.html`"
        }
       ]
      },
      {
       "f": "Bontsd részeire: `https://www.mnm.hu/kiallitasok?ev=2026&nyelv=hu#nyitvatartas`!",
       "m": [
        {
         "t": "p",
         "s": "Séma: https. Állomás és tartomány: www.mnm.hu (legfelső szint: hu, második: mnm). Útvonal: /kiallitasok. Paraméterek: ev = 2026, nyelv = hu. Oldalrész: nyitvatartas."
        }
       ]
      },
      {
       "f": "Írj olyan Google-címet, amely a „Tisza-tó” kifejezésre keres!",
       "m": [
        {
         "t": "p",
         "s": "`https://www.google.com/search?q=Tisza-tó` – a böngésző az ékezetes betűket átkódolja, például az ó helyére `%C3%B3` kerül."
        }
       ]
      },
      {
       "f": "Melyik cím gyanús: `posta.hu/csomag`, `csomag.posta.hu`, `posta.hu-csomag.info/fizetes`? Miért?",
       "m": [
        {
         "t": "p",
         "s": "A **harmadik**. A tartománya `hu-csomag.info`, nem a posta.hu. A másik kettő a posta.hu tartományán belül van: az első egy útvonal, a második aldomén."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a különbség?",
       "v": [
        "az internet a hálózat, a web egy szolgáltatása",
        "ugyanaz a kettő",
        "a web a kábel, az internet az oldal",
        "a web csak telefonon működik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit csinál a DNS?",
       "v": [
        "a névhez megadja az IP-címet",
        "titkosít",
        "megjeleníti az oldalt",
        "vírust keres"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a `..`?",
       "v": [
        "eggyel feljebbi mappa",
        "ez a mappa",
        "a gyökér",
        "rejtett fájl"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi a neve a https://hu.wikipedia.org/wiki/Szeged címben a protokollnak?",
       "v": [
        "https",
        "https://"
       ],
       "m": "Az s a titkosított kapcsolatot jelzi."
      },
      {
       "t": "v",
       "k": "Mi kerül az első lekérdezési paraméter elé?",
       "v": [
        "?",
        "&",
        "#",
        "/"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a tartomány ebben: `mail.pelda.com/hu/belepes`?",
       "v": [
        "pelda.com",
        "mail",
        "hu",
        "belepes"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik állítás igaz?",
       "v": [
        "minden URL egyben URI",
        "minden URI egyben URL",
        "az ISBN egy URL",
        "az URN megadja a fájl helyét"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "URL",
       "m": "egységes erőforrás-helymeghatározó, vagyis webcím"
      },
      {
       "f": "webszerver",
       "m": "kiszolgáló, amely kérésre weboldalakat küld"
      },
      {
       "f": "DNS",
       "m": "a tartományneveket IP-címekké alakító rendszer"
      },
      {
       "f": "IP-cím",
       "m": "a hálózatra csatlakozó eszköz számokból álló azonosítója"
      },
      {
       "f": "doménnév",
       "m": "pontokkal tagolt, egyedi tartománynév, például sulinet.hu"
      },
      {
       "f": "protokoll",
       "m": "a kommunikáció szabályrendszere, például http"
      },
      {
       "f": "URN",
       "m": "egy objektum világszinten egyedi neve, például ISBN alapján"
      }
     ]
    },
    {
     "id": "htmlaweblapvza155-166",
     "cim": "HTML: a weblap váza",
     "o": "155–166",
     "cel": [
      "saját weblapot írsz címekkel, bekezdésekkel, képekkel, linkekkel",
      "listát és táblázatot készítesz",
      "oldalon belüli linket, ábrát, videót és hangot helyezel el"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **HTML** megmondja, mi micsoda az oldalon. Címkékből áll: `<p>` nyit, `</p>` zár. Futtasd, majd írd át!"
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<!DOCTYPE html>\n<html lang=\"hu\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Goldi oldala</title>\n</head>\n<body>\n  <h1>A golden retriever</h1>\n  <p>Nagyon <strong>barátságos</strong> és <em>okos</em> kutya.</p>\n  <h2>Mit szeret?</h2>\n  <ul>\n    <li>úszni</li>\n    <li>labdázni</li>\n  </ul>\n  <a href=\"https://hu.wikipedia.org\">Tovább a Wikipédiára</a>\n</body>\n</html>"
      },
      {
       "t": "ul",
       "s": [
        "`<head>`: adatok az oldalról, nem látszik. `<title>`: a böngészőfül felirata.",
        "`<body>`: ami látszik."
       ]
      },
      {
       "t": "tab",
       "s": [
        [
         "Címke",
         "Mire való?"
        ],
        [
         "`<h1>`…`<h6>`",
         "címsorok; h1 oldalanként egy"
        ],
        [
         "`<p>`, `<br>`",
         "bekezdés, sortörés"
        ],
        [
         "`<strong>`, `<em>`",
         "erős és enyhe hangsúly"
        ],
        [
         "`<ul>`, `<ol>`, `<li>`",
         "felsorolás, számozott lista, listaelem"
        ],
        [
         "`<a href=\"…\">`",
         "hivatkozás"
        ],
        [
         "`<img src=\"…\" alt=\"…\">`",
         "kép; az alt leírja annak, aki nem látja"
        ],
        [
         "`<table>`, `<tr>`, `<th>`, `<td>`",
         "táblázat, sor, fejléccella, cella"
        ],
        [
         "`<video controls>`, `<audio controls>`",
         "lejátszó gombokkal"
        ],
        [
         "`<!-- … -->`",
         "megjegyzés, nem jelenik meg"
        ]
       ]
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<table border=\"1\">\n  <caption>Futóverseny, 5 km</caption>\n  <tr><th>Helyezés</th><th>Név</th><th>Osztály</th></tr>\n  <tr><td>1.</td><td>Kiss Réka</td><td>9.a</td></tr>\n  <tr><td>2.</td><td>Nagy Áron</td><td>9.b</td></tr>\n</table>"
      },
      {
       "t": "hiba",
       "s": "A képnek csak a szélességét **vagy** csak a magasságát add meg! Ha mindkettőt rosszul adod meg, a kép eltorzul."
      },
      {
       "t": "h",
       "s": "Mivel szerkeszd?"
      },
      {
       "t": "p",
       "s": "Kódszerkesztővel: Visual Studio Code, Notepad++. Színezi a címkéket, számozza a sorokat, és kiegészíti, amit elkezdesz. Mentéskor UTF-8 kódolást használj, különben az ő helyén furcsa jelek lesznek."
      },
      {
       "t": "h",
       "s": "Hasonló kinézet, más jelentés"
      },
      {
       "t": "tab",
       "s": [
        [
         "Címke",
         "Kinézet",
         "Mikor?"
        ],
        [
         "`<b>`",
         "félkövér",
         "kulcsszó, jelentéstöbblet nélkül"
        ],
        [
         "`<strong>`",
         "félkövér",
         "fontos figyelmeztetés"
        ],
        [
         "`<i>`",
         "dőlt",
         "latin név, idegen szó"
        ],
        [
         "`<em>`",
         "dőlt",
         "hangsúly, amely a mondat értelmét is változtatja"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A szemnek mindegy, a képernyőolvasónak és a keresőnek nem."
      },
      {
       "t": "h",
       "s": "Oldalon belüli ugrás"
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<p><a href=\"#etetes\">Ugrás az etetéshez</a></p>\n<h2 id=\"eleje\">Bemutatkozás</h2>\n<p>Goldi kétéves golden retriever. Hosszú szöveg jönne itt.</p>\n<h2 id=\"etetes\">Etetés</h2>\n<p>Naponta kétszer.</p>\n<p><a href=\"#eleje\">Vissza a tetejére</a></p>"
      },
      {
       "t": "p",
       "s": "Az `id` az egész oldalon **egyedi**, és a kis- és nagybetű különbözik. Másik oldal részére is mutathatsz: `tipusok.html#angol`."
      },
      {
       "t": "h",
       "s": "Ábra felirattal"
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<figure>\n  <img src=\"kepek/goldi.jpg\" alt=\"Golden retriever labdával a szájában\" width=\"240\">\n  <figcaption>1. ábra: Goldi az első labdájával</figcaption>\n</figure>"
      },
      {
       "t": "p",
       "s": "A `title` jellemző buboréksúgót ad, ha a kép fölé viszed az egeret, de telefonon nem látszik. Az `alt` a fontosabb."
      },
      {
       "t": "h",
       "s": "Videó és hang"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "<video controls width=\"400\">\n  <source src=\"videok/goldiseta.mp4\" type=\"video/mp4\">\n  A böngésződ nem tudja lejátszani a videót.\n</video>\n\n<audio controls>\n  <source src=\"hang/ugatas.mp3\" type=\"audio/mpeg\">\n</audio>"
      },
      {
       "t": "p",
       "s": "A `controls` egyszerű kapcsoló: elég leírni, értéke nincs. A két legjobban támogatott formátum az mp4 és az mp3."
      },
      {
       "t": "tipp",
       "s": "A HTML-ben a sok szóköz és Enter egyetlen szóköznek látszik. Távolságot stíluslappal állíts, ne üres sorokkal!"
      },
      {
       "t": "hiba",
       "s": "A `<!-- megjegyzés -->` nem titok: a forráskódban (Ctrl + U) bárki elolvassa. Jelszót, telefonszámot soha ne írj bele!"
      }
     ],
     "gy": [
      {
       "f": "A goldi mappa kezdolap.txt szövegéből készíts index.html-t képpel és a tipusok.html oldalra mutató linkkel!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<h1>Golden retriever</h1>\n<img src=\"kepek/goldi.jpg\" alt=\"Golden retriever a fűben\" width=\"300\">\n<p>Ide jön a kezdolap.txt első bekezdése.</p>\n<a href=\"tipusok.html\">Típusok</a>"
        },
        {
         "t": "p",
         "s": "A kép itt nem jelenik meg, mert nincs mellette a kepek mappa; ilyenkor látod az alt szöveget."
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "h1",
          "h1 címsor"
         ],
         [
          "img[src][alt]",
          "kép src és alt jellemzővel"
         ],
         [
          "p",
          "bekezdés"
         ],
         [
          "a[href=\"tipusok.html\"]",
          "link a tipusok.html oldalra"
         ]
        ]
       },
       "fo": [
        {
         "u": "9/goldi.zip",
         "n": "goldi.zip",
         "m": 3584329
        },
        {
         "u": "9/goldi/kezdolap.txt",
         "n": "kezdolap.txt",
         "m": 849
        },
        {
         "u": "9/goldi/tipusok.txt",
         "n": "tipusok.txt",
         "m": 842
        },
        {
         "u": "9/goldi/kepek/goldi.jpg",
         "n": "goldi.jpg",
         "m": 202920
        }
       ]
      },
      {
       "f": "Írj számozott listát három lépéssel arról, hogyan készül a pirítós!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<ol>\n  <li>Tedd a kenyeret a pirítóba!</li>\n  <li>Várj 2 percet!</li>\n  <li>Vajazd meg!</li>\n</ol>"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "ol",
          "számozott lista (ol)"
         ],
         [
          "ol > li",
          "három listaelem (li) az ol címkén belül",
          3
         ]
        ]
       }
      },
      {
       "f": "Készíts oldalmenüt három, oldalon belüli hivatkozással!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<ul>\n  <li><a href=\"#rolam\">Rólam</a></li>\n  <li><a href=\"#hobbi\">Hobbim</a></li>\n  <li><a href=\"#kapcsolat\">Kapcsolat</a></li>\n</ul>\n<h2 id=\"rolam\">Rólam</h2>\n<p>Kilencedikes vagyok.</p>\n<h2 id=\"hobbi\">Hobbim</h2>\n<p>Tájfutás.</p>\n<h2 id=\"kapcsolat\">Kapcsolat</h2>\n<p>Az iskolai e-mail-címemen.</p>"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "a[href^=\"#\"]",
          "három # kezdetű hivatkozás",
          3
         ],
         [
          "h2[id]",
          "három h2 címsor id jellemzővel",
          3
         ]
        ]
       }
      },
      {
       "f": "Tegyél egy képet felirattal ellátott ábrába (figure)!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<figure>\n  <img src=\"szeged.jpg\" alt=\"A szegedi Dóm este, kivilágítva\" width=\"260\">\n  <figcaption>A szegedi Dóm</figcaption>\n</figure>"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "figure > img[src][alt]",
          "kép src és alt jellemzővel a figure címkén belül"
         ],
         [
          "figure > figcaption",
          "felirat (figcaption)"
         ]
        ]
       }
      },
      {
       "f": "Készíts táblázatot két könyvről: cím és szerző, fejléccel és táblázatfelirattal!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<table border=\"1\">\n  <caption>Kedvenc könyveim</caption>\n  <tr><th>Cím</th><th>Szerző</th></tr>\n  <tr><td>Egri csillagok</td><td>Gárdonyi Géza</td></tr>\n  <tr><td>Abigél</td><td>Szabó Magda</td></tr>\n</table>"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "table caption",
          "táblázatfelirat (caption)"
         ],
         [
          "th",
          "két fejléccella (th)",
          2
         ],
         [
          "tr",
          "három sor (tr)",
          3
         ],
         [
          "td",
          "négy adatcella (td)",
          4
         ]
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi látszik az oldalon?",
       "v": [
        "ami a body-ban van",
        "ami a head-ben van",
        "a megjegyzés",
        "a title a szöveg közepén"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó az alt?",
       "v": [
        "leírja a képet, ha nem látható",
        "nagyítja a képet",
        "link lesz belőle",
        "keretet ad"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik ad számozott listát?",
       "v": [
        "`<ol>`",
        "`<ul>`",
        "`<li>`",
        "`<table>`"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik jellemző adja meg az `<a>` címkében, hová mutasson a link?",
       "v": [
        "href"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik ugrik az id=\"etetes\" részhez?",
       "v": [
        "`<a href=\"#etetes\">`",
        "`<a href=\"etetes\">`",
        "`<a id=\"#etetes\">`",
        "`<a href=\"?etetes\">`"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hova kerül a táblázat felirata?",
       "v": [
        "`<caption>`",
        "`<figcaption>`",
        "`<title>`",
        "`<th>`"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Egy latin állatnevet melyik címkével jelölsz?",
       "v": [
        "`<i>`",
        "`<strong>`",
        "`<h1>`",
        "`<br>`"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "HTML",
       "m": "a weboldal szerkezetét leíró jelölőnyelv"
      },
      {
       "f": "címke (tag)",
       "m": "a HTML-elem kezdetét és végét jelző jelölés, például <p>"
      },
      {
       "f": "alt",
       "m": "a kép szöveges leírása"
      },
      {
       "f": "figure",
       "m": "önálló ábra, amelyhez figcaption felirat tartozhat"
      },
      {
       "f": "statikus oldal",
       "m": "mindig ugyanazzal a tartalommal elküldött, előre megírt weblap"
      }
     ],
     "fo": [
      {
       "c": "A goldi mappa",
       "z": {
        "u": "9/goldi.zip",
        "n": "goldi.zip",
        "m": 3584329
       },
       "l": [
        {
         "u": "9/goldi/css/goldi.css",
         "n": "goldi.css",
         "m": 7216
        },
        {
         "u": "9/goldi/index.html",
         "n": "index.html",
         "m": 140
        },
        {
         "u": "9/goldi/kepek/goldi.jpg",
         "n": "goldi.jpg",
         "m": 202920
        },
        {
         "u": "9/goldi/kepek/kolyok.jpg",
         "n": "kolyok.jpg",
         "m": 96422
        },
        {
         "u": "9/goldi/kepek/mancs.png",
         "n": "mancs.png",
         "m": 7639
        },
        {
         "u": "9/goldi/kezdolap.txt",
         "n": "kezdolap.txt",
         "m": 849
        },
        {
         "u": "9/goldi/tipusok.txt",
         "n": "tipusok.txt",
         "m": 842
        },
        {
         "u": "9/goldi/videok/goldiseta.mp4",
         "n": "goldiseta.mp4",
         "m": 3277082
        }
       ]
      }
     ]
    },
    {
     "id": "cssreszponzivitspublikls150-154, 167-170",
     "cim": "CSS, reszponzivitás, publikálás",
     "o": "150–154, 167–170",
     "cel": [
      "kiválasztod és megformázod az oldal elemeit",
      "érted a dobozmodellt",
      "telefonon is jó, akadálymentes oldalt készítesz",
      "méretet, keretet, hátteret és körbefuttatást állítasz be"
     ],
     "b": [
      {
       "t": "p",
       "s": "A HTML a váz, a **CSS** a ruha. Egy szabály két részből áll: **szelektor** (kire vonatkozik) és **deklarációk** (mi legyen)."
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<style>\n  body { font-family: sans-serif; background-color: ivory; }\n  h1 { color: darkgreen; text-align: center; }\n  .kiemelt { background-color: gold; padding: 8px; }\n  #lablec { font-size: 13px; border-top: 1px solid gray; }\n</style>\n<h1>Goldi</h1>\n<p>Sima bekezdés.</p>\n<p class=\"kiemelt\">Fontos: naponta két séta kell!</p>\n<p id=\"lablec\">Készítette: 9.a</p>"
      },
      {
       "t": "tab",
       "s": [
        [
         "Szelektor",
         "Kire hat?"
        ],
        [
         "`p`",
         "minden p elemre"
        ],
        [
         "`.kiemelt`",
         "akinek class=\"kiemelt\""
        ],
        [
         "`#lablec`",
         "az egyetlen elemre, amelynek id=\"lablec\""
        ]
       ]
      },
      {
       "t": "p",
       "s": "Külön fájlba is teheted, így 20 oldalnak közös stílusa lehet: `<link rel=\"stylesheet\" href=\"css/goldi.css\">`"
      },
      {
       "t": "abra",
       "s": "doboz"
      },
      {
       "t": "h",
       "s": "Reszponzív és akadálymentes"
      },
      {
       "t": "p",
       "s": "**Reszponzív** az az oldal, amely alkalmazkodik a képernyőhöz: telefonon egy oszlop, monitoron több. **Akadálymentes**, ha képernyőolvasóval és billentyűzettel is használható: jó kontraszt, alt szöveg, értelmes címsorok, beszédes linkek (nem „kattints ide”)."
      },
      {
       "t": "h",
       "s": "Publikálás"
      },
      {
       "t": "p",
       "s": "A kész fájlokat egy segédprogrammal (FTP-kliens) feltöltöd a webszerverre. A kezdőoldal neve `index.html`, mert a szerver ezt keresi először. Kis statikus oldalakhoz ingyenes tárhely is van."
      },
      {
       "t": "tipp",
       "s": "Az osztálynév a szerepet írja le, ne a kinézetet: `kiemelt` jó, `piros` rossz, mert holnap talán kék lesz."
      },
      {
       "t": "h",
       "s": "Hol lehet a stílus?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Hol?",
         "Hogyan?",
         "Mikor?"
        ],
        [
         "külön fájl",
         "`<link rel=\"stylesheet\" href=\"css/goldi.css\">`",
         "több oldalnál mindig ez"
        ],
        [
         "az oldal fejében",
         "`<style> … </style>`",
         "egyetlen oldalhoz"
        ],
        [
         "a stíluson belül",
         "`@import url(\"css/goldi.css\");`",
         "más stíluslap behívása"
        ],
        [
         "az elemben",
         "`style=\"color: red\"`",
         "csak kivételként"
        ]
       ]
      },
      {
       "t": "h",
       "s": "A leggyakoribb tulajdonságok"
      },
      {
       "t": "tab",
       "s": [
        [
         "Tulajdonság",
         "Példa"
        ],
        [
         "betűtípus",
         "`font-family: 'Times New Roman', Times, serif;`"
        ],
        [
         "betűméret",
         "`font-size: 16px;` `120%;` `1.5em;`"
        ],
        [
         "félkövér, dőlt",
         "`font-weight: bold;` `font-style: italic;`"
        ],
        [
         "igazítás",
         "`text-align: justify;`"
        ],
        [
         "szegély",
         "`border: 4px double #8b0000;`"
        ],
        [
         "csak alul",
         "`border-bottom: 1px dashed gray;`"
        ],
        [
         "lekerekítés",
         "`border-radius: 20px;`"
        ],
        [
         "háttérkép",
         "`background-image: url('kepek/mancs.png');`"
        ],
        [
         "körbefuttatás",
         "`float: left;`"
        ],
        [
         "elem középre",
         "`margin-left: auto; margin-right: auto;`"
        ],
        [
         "szélesség",
         "`width: 90%; max-width: 600px;`"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A betűtípusoknál **listát** adsz meg: ha az első nincs a látogató gépén, a következő jön, a végén egy általános család. Ugyanaz a szín háromféleképpen: `darkred`, `#8b0000`, `rgb(139,0,0)`."
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<style>\n  .kartya { max-width: 320px; margin-left: auto; margin-right: auto; padding: 16px;\n            border: 2px solid #8b0000; border-radius: 20px; background-color: seashell; }\n  .kartya img { float: left; margin-right: 12px; border-radius: 50%; background-color: tan; }\n  .kartya p { text-align: justify; }\n</style>\n<div class=\"kartya\">\n  <img alt=\"Goldi\" width=\"70\" height=\"70\">\n  <p>Goldi két éve él nálunk. A szöveg körbefolyja a képet, mert az balra lebeg. Szélesebb képernyőn sem lesz 320 képpontnál szélesebb a kártya.</p>\n</div>"
      },
      {
       "t": "h",
       "s": "Statikus vagy dinamikus?"
      },
      {
       "t": "p",
       "s": "**Statikus** oldalnál a kész HTML-fájl van a szerveren. **Dinamikusnál** egy program állítja elő kéréskor, adatbázisból: webáruház, híroldal. Ilyet kódolás nélkül **tartalomkezelővel** (CMS, például WordPress) is készíthetsz."
      },
      {
       "t": "tipp",
       "s": "Kettőzd meg a goldi.css fájlt, és a másolatot írd át: így bátran kísérletezhetsz, az eredeti megmarad."
      }
     ],
     "gy": [
      {
       "f": "Minden h2 legyen kék, aláhúzott, és a képek kapjanak 2 képpontos szürke keretet!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<style>\n  h2 { color: blue; text-decoration: underline; }\n  img { border: 2px solid gray; }\n</style>\n<h2>Kölykök</h2>\n<img alt=\"Kölyökkutyák\" width=\"120\" height=\"60\">"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "h2",
          "h2 címsor a kipróbáláshoz"
         ],
         [
          "/h2\\{[^}]*color:(blue|#00f|#0000ff)",
          "a h2 kék színe (color)"
         ],
         [
          "/h2\\{[^}]*text-decoration[^:]*:[^;}]*underline",
          "a h2 aláhúzása (text-decoration)"
         ],
         [
          "/img\\{[^}]*border:[^}]*2px",
          "az img 2px vastag kerete (border)"
         ]
        ]
       }
      },
      {
       "f": "Javítsd ki: `h1 { color = red }`",
       "m": [
        {
         "t": "p",
         "s": "A CSS-ben kettőspont kell az egyenlőségjel helyett, a végére pontosvessző: `h1 { color: red; }`"
        }
       ]
      },
      {
       "f": "Készíts lekerekített sarkú, középre igazított dobozt `doboz` osztálynévvel!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<style>\n  .doboz {\n    width: 200px;\n    margin-left: auto;\n    margin-right: auto;\n    padding: 10px;\n    border: 2px solid navy;\n    border-radius: 12px;\n  }\n</style>\n<div class=\"doboz\">Hello!</div>"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          ".doboz",
          "elem doboz osztállyal"
         ],
         [
          "/\\.doboz\\{[^}]*border-radius:[1-9]",
          "lekerekítés (border-radius)"
         ],
         [
          "/\\.doboz\\{[^}]*margin(-left:auto[^}]*margin-right:auto|:[^;}]*auto)",
          "középre igazítás (margin auto)"
         ]
        ]
       }
      },
      {
       "f": "Állíts be minden bekezdésnek sorkizárt igazítást és 18 képpontos betűt!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<style>\n  p { text-align: justify; font-size: 18px; }\n</style>\n<p>Hosszabb szöveg kell ahhoz, hogy a sorkizárás látszódjon. Szűkítsd az ablakot, és figyeld a jobb oldalt!</p>"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "p",
          "bekezdés"
         ],
         [
          "/p\\{[^}]*text-align:justify",
          "sorkizárás a p-re"
         ],
         [
          "/p\\{[^}]*font-size:18px",
          "18px betűméret a p-re"
         ]
        ]
       }
      },
      {
       "f": "Ellenőrző lista: mi kell egy két oldalból álló csoportos honlaphoz?",
       "m": [
        {
         "t": "p",
         "s": "Menü mindkét oldalon • kitöltött `<title>` • legalább 5 bekezdés, több címsorszint • ul és ol lista • kép alt szöveggel, videó leírással • táblázat caption-nel • közös css fájl • jogtiszta források, linkelve • kezdőlap neve index.html • kipróbálás telefonon."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik szelektor hat a class=\"kiemelt\" elemekre?",
       "v": [
        "`.kiemelt`",
        "`#kiemelt`",
        "`kiemelt`",
        "`*kiemelt`"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a padding?",
       "v": [
        "a tartalom és a szegély közti hely",
        "a szegélyen kívüli hely",
        "a szegély vastagsága",
        "a betűméret"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől reszponzív egy oldal?",
       "v": [
        "igazodik a képernyő méretéhez",
        "gyorsan válaszol a szerver",
        "sok kép van rajta",
        "van rajta videó"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi legyen a kezdőoldal fájlneve?",
       "v": [
        "index.html"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a `font-size: 1.5em`?",
       "v": [
        "az aktuális betűméret másfélszerese",
        "1,5 képpont",
        "15%",
        "másfél centi"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért több betűtípus áll a font-family után?",
       "v": [
        "ha az első nincs meg, a következőt használja",
        "egyszerre mindet",
        "véletlenül választ",
        "nyomtatáshoz"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor dinamikus egy weboldal?",
       "v": [
        "ha program állítja elő kéréskor",
        "ha mozog rajta kép",
        "ha gyorsan töltődik",
        "ha színes"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "CSS",
       "m": "a weboldal megjelenését leíró stílusnyelv"
      },
      {
       "f": "szelektor",
       "m": "megadja, mely elemekre vonatkozik a CSS-szabály"
      },
      {
       "f": "reszponzív weboldal",
       "m": "a képernyő méretéhez alkalmazkodó oldal"
      },
      {
       "f": "CMS",
       "m": "tartalomkezelő rendszer, amellyel kódolás nélkül szerkeszthető a honlap"
      },
      {
       "f": "float",
       "m": "az elem balra vagy jobbra lebegtetése, a szöveg körbefolyja"
      }
     ],
     "fo": [
      {
       "c": "A goldi honlaphoz",
       "z": {
        "u": "9/goldi.zip",
        "n": "goldi.zip",
        "m": 3584329
       },
       "l": [
        {
         "u": "9/goldi/css/goldi.css",
         "n": "goldi.css",
         "m": 7216
        },
        {
         "u": "9/goldi/kepek/mancs.png",
         "n": "mancs.png",
         "m": 7639
        }
       ]
      }
     ]
    },
    {
     "id": "akadlymentesweblap153-154",
     "cim": "Akadálymentes weblap",
     "o": "153–154",
     "cel": [
      "felismered, kinek mi okoz nehézséget egy oldalon",
      "kijavítasz egy rosszul használható weblapot"
     ],
     "b": [
      {
       "t": "p",
       "s": "Magyarországon is százezrek élnek látás-, hallás- vagy mozgássérüléssel. De átmenetileg te is kerülhetsz ilyen helyzetbe: eltört a kezed, tűz a nap a kijelzőre, vagy a buszon nem hallgathatsz hangot. Ami akadálymentes, az **mindenkinek** jobb."
      },
      {
       "t": "h",
       "s": "Kinek mi segít?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Helyzet",
         "Segédeszköz",
         "Mit tegyél az oldalon?"
        ],
        [
         "vak",
         "képernyőolvasó, Braille-kijelző",
         "alt szöveg, valódi címsorok, beszédes link"
        ],
        [
         "gyengénlátó",
         "nagyító",
         "nagy kontraszt, nagyítható betű"
        ],
        [
         "színtévesztő",
         "–",
         "ne csak a szín jelentsen valamit: legyen ikon, felirat"
        ],
        [
         "siket, nagyothalló",
         "felirat, jelnyelvi tolmács",
         "feliratozott videó, szöveges átirat"
        ],
        [
         "mozgássérült",
         "fejegér, speciális billentyűzet",
         "nagy gomb, billentyűzettel is kezelhető, ne legyen időkorlát"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Mit hall a képernyőolvasó?"
      },
      {
       "t": "p",
       "s": "A **forráskódot** olvassa fel, nem a kinézetet. A nagy, vastag betűs bekezdésre azt mondja: „szöveg”. A `<h2>`-re azt: „kettes szintű címsor”, és a felhasználó címsorról címsorra ugorhat, ahogy te átfutod a szemeddel."
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<p style=\"font-size:24px\"><b>Nyitvatartás</b></p>\n<p>Hétfő–péntek 8–16. További infó <a href=\"#\">itt</a>.</p>\n<img src=\"terkep.png\">\n<hr>\n<h2>Nyitvatartás</h2>\n<p>Hétfő–péntek 8–16. <a href=\"#\">Ünnepi nyitvatartás</a></p>\n<img src=\"terkep.png\" alt=\"Térkép: a könyvtár a főbejárattól balra, a földszinten van\">"
      },
      {
       "t": "p",
       "s": "A vonal fölött és alatt majdnem ugyanaz látszik. Hallani viszont óriási a különbség."
      },
      {
       "t": "h",
       "s": "Jó alt szöveg"
      },
      {
       "t": "ul",
       "s": [
        "Azt írja le, **ami a képből fontos**, egy mondatban: „Oszlopdiagram: 9.a 24 pont, 9.b 29 pont”.",
        "Nem kell „kép erről:”, azt a program magától mondja.",
        "Ha a kép csak dísz, `alt=\"\"`: ilyenkor átugorja."
       ]
      },
      {
       "t": "hiba",
       "s": "Automatikusan induló háttérzene: a képernyőolvasó hangját is elnyomja. Hangot csak gombnyomásra indíts!"
      },
      {
       "t": "h",
       "s": "Próbáld ki magad!"
      },
      {
       "t": "ol",
       "s": [
        "Tedd félre az egeret: **Tab, Shift + Tab, Enter** – végig tudsz menni az oldalon? Látod, hol jársz?",
        "Nagyíts 200%-ra (Ctrl + +): szétesik?",
        "Nézd meg szürkében: eltűnik-e információ?",
        "Kapcsold be a gép felolvasóját (Windows: Narrátor), és hallgasd végig csukott szemmel!"
       ]
      }
     ],
     "gy": [
      {
       "f": "Javítsd ki, hogy képernyőolvasóval is érthető legyen: legyen valódi címsor, alt szöveg és beszédes link!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<h1>Kirándulás a Mecsekbe</h1>\n<img src=\"kilato.jpg\" alt=\"Kilátó a Mecsekben, a háttérben Pécs látszik\">\n<p>Indulás szombaton 8 órakor. <a href=\"program.html\">A kirándulás részletes programja</a></p>"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "h1,h2",
          "valódi címsor"
         ],
         [
          "img[alt]:not([alt=\"\"])",
          "kép leíró alt szöveggel"
         ],
         [
          "a[href]",
          "hivatkozás"
         ]
        ]
       }
      },
      {
       "f": "Egy online teszt a jó választ zölddel, a rosszat pirossal jelzi. Kinek nem jó, és hogyan javítod?",
       "m": [
        {
         "t": "p",
         "s": "A férfiak kb. 8%-a valamilyen mértékben vörös–zöld színtévesztő, nekik a kettő egyforma. Tegyél mellé jelet és szót: ✓ Helyes, ✗ Hibás."
        }
       ]
      },
      {
       "f": "Milyen hétköznapi helyzetben vagy átmenetileg „akadályozott”? Írj négyet!",
       "m": [
        {
         "t": "p",
         "s": "Erős napfényben nem látod a kijelzőt (gyengénlátás). Hangos buszon vagy könyvtárban nem hallod a videót (siketség). Babával a karodon fél kézzel telefonozol (mozgáskorlátozottság). Pupillatágítás után nem tudsz olvasni (látássérülés)."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért nem elég egy címsort nagy betűvel írni?",
       "v": [
        "a képernyőolvasó nem ismeri fel címsornak",
        "mert csúnya",
        "mert lassabban tölt",
        "mert a CSS tiltja"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi kerüljön egy tisztán díszítő kép alt jellemzőjébe?",
       "v": [
        "üres szöveg",
        "a fájl neve",
        "„kép”",
        "az egész cikk"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik a jó linkszöveg?",
       "v": [
        "A verseny jelentkezési lapja",
        "itt",
        "kattints ide",
        "tovább"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mivel ellenőrzöd a billentyűzetes kezelhetőséget?",
       "v": [
        "Tab-bal végigmész az oldalon",
        "Alt + F4-gyel",
        "nyomtatással",
        "képernyőképpel"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "képernyőolvasó",
       "m": "a képernyő tartalmát felolvasó vagy Braille-kijelzőre küldő program"
      },
      {
       "f": "Braille-kijelző",
       "m": "a szöveget tapintható pontírással megjelenítő eszköz"
      },
      {
       "f": "átirat",
       "m": "a hang- vagy videóanyag szöveges leírása"
      }
     ]
    }
   ]
  },
  {
   "cim": "Táblázatkezelés",
   "leckek": [
    {
     "id": "alapokcellakplethivatkoz171-176",
     "cim": "Alapok: cella, képlet, hivatkozás",
     "o": "171–176",
     "cel": [
      "képletet írsz és másolsz",
      "tudod, mikor kell $ jel",
      "összesítesz függvényekkel",
      "kitöltéssel sorozatot készítesz, és ismered a munkafüzet részeit"
     ],
     "b": [
      {
       "t": "p",
       "s": "Minden cellának címe van: oszlop betűje + sor száma, például **B3**. Tartomány: `B2:D5`. A képlet mindig **=** jellel kezdődik."
      },
      {
       "t": "tab",
       "s": [
        [
         "Függvény",
         "Mit ad?"
        ],
        [
         "`=SZUM(B2:B10)`",
         "összeg"
        ],
        [
         "`=ÁTLAG(B2:B10)`",
         "átlag"
        ],
        [
         "`=MIN(...)`, `=MAX(...)`",
         "legkisebb, legnagyobb"
        ],
        [
         "`=DARAB(...)`",
         "hány szám van"
        ],
        [
         "`=DARAB2(...)`",
         "hány nem üres cella"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Relatív, abszolút, vegyes"
      },
      {
       "t": "p",
       "s": "Másoláskor a képlet hivatkozásai elmozdulnak: ez a **relatív** cím. A `$` **rögzít**: a `$F$1` sosem mozdul, a `B$1` sora, a `$B1` oszlopa rögzített."
      },
      {
       "t": "abra",
       "s": "cimzes"
      },
      {
       "t": "p",
       "s": "Szorzótáblához a C3 cellába: `=$B3*C$2`. A B oszlop és a 2. sor rögzített, így az egész táblára másolható."
      },
      {
       "t": "tipp",
       "s": "A cella tartalma és megjelenése más. Ha `####` látszik, nincs baj a számmal: az oszlop túl keskeny."
      },
      {
       "t": "hiba",
       "s": "Az =12+5 képletnél a számok „beégnek”. Írd az adatokat cellába, és hivatkozz rájuk: `=A1+A2`. Így elég az adatot átírni."
      },
      {
       "t": "h",
       "s": "Honnan jött?"
      },
      {
       "t": "p",
       "s": "Az első elterjedt táblázatkezelő a **VisiCalc** volt 1979-ben: két egyetemista, Dan Bricklin és Bob Frankston írta. Az ötlet máig ugyanaz: a cellába nem az eredményt írod, hanem a **számítás módját**, és ha az adat változik, minden újraszámolódik."
      },
      {
       "t": "h",
       "s": "A felület"
      },
      {
       "t": "ul",
       "s": [
        "**Munkafüzet** = a fájl, benne egy vagy több **munkalap** (alul a fülek; dupla kattintás: átnevezés).",
        "**Aktív cella:** ahová éppen írsz. Címe a névmezőben, tartalma a **szerkesztőlécen**.",
        "Az oszlopok Z után: AA, AB, … Teljes oszlop: `B:B`.",
        "F2: a cella szerkesztése. Ctrl + nyíl: ugrás az adatok széléig.",
        "A **szám jobbra, a szöveg balra** zárva jelenik meg. Balra áll a 3.5? Akkor szövegként érti, mert pont van benne vessző helyett."
       ]
      },
      {
       "t": "h",
       "s": "Kitöltés"
      },
      {
       "t": "p",
       "s": "Írj két cellába 1-et és 2-t, jelöld ki mindkettőt, és húzd le a jobb alsó sarok kis négyzetét: 3, 4, 5… Működik hónapnévvel, nappal, dátummal, 5-ösével is. **Képletet** ugyanígy másolsz."
      },
      {
       "t": "h",
       "s": "Sorok, oszlopok, cellák"
      },
      {
       "t": "ul",
       "s": [
        "Hosszú szöveg: oszlop szélesítése, vagy **sortöréssel több sorba**.",
        "Cím a táblázat fölé: cellaegyesítés.",
        "Beszúrás: a kijelölt sor **fölé**, a kijelölt oszlop **elé** kerül az új."
       ]
      },
      {
       "t": "h",
       "s": "Hogyan gondolkodik a relatív cím?"
      },
      {
       "t": "p",
       "s": "A program nem azt jegyzi meg, hogy B5, hanem hogy „**egy cellával balra tőlem**”. Ezért ha az egységár egyetlen cellában van (C2), a `=B5*C2` lemásolva elromlik: `=B6*C3` lesz. A `$C$2` viszont azt jelenti: „pontosan ez a cella”. Gépelés közben **F4** váltogatja a $ jeleket."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "szinhaz"
      },
      {
       "t": "racs",
       "s": "szorzotabla"
      }
     ],
     "gy": [
      {
       "f": "Színházi bevétel: a B oszlopban a helyár, a C-ben az eladott jegyek száma. Mi a képlet D2-ben, és hogyan lesz meg az összes bevétel?",
       "m": [
        {
         "t": "p",
         "s": "D2: `=B2*C2`, lemásolva a többi sorra. Összesen: `=SZUM(D2:D5)`."
        }
       ]
      },
      {
       "f": "Az F1 cellában az áfa kulcsa van (27%), a B oszlopban nettó árak. Írj másolható képletet a bruttó árra!",
       "m": [
        {
         "t": "p",
         "s": "`=B2*(1+$F$1)` – az F1 nem mozdulhat el másoláskor."
        }
       ]
      },
      {
       "f": "Fagylalt: C2-ben egy gombóc ára, B5-től lefelé a gombócok száma 1–10. Hogyan készül az ártábla?",
       "m": [
        {
         "t": "p",
         "s": "B5: 1, B6: 2, a kettőt kijelölve lehúzom 10-ig. C5: `=B5*$C$2`, és lemásolom C14-ig."
        }
       ]
      },
      {
       "f": "Fibonacci-sorozat: az első két tag 1, a többi az előző kettő összege. Milyen képlet kell az első 20 taghoz?",
       "m": [
        {
         "t": "p",
         "s": "A1: 1, A2: 1, A3: `=A1+A2`, lemásolva A20-ig. A relatív cím itt éppen jó: mindig a két fölötte álló cella kell. A 20. tag: **6765**."
        }
       ]
      },
      {
       "f": "Osztálypénz: B a havi bevétel, C a kiadás, D az egyenleg, amely 0-ról indul. Mi kerül D2-be és D3-ba?",
       "m": [
        {
         "t": "p",
         "s": "D2: `=B2-C2`. D3: `=D2+B3-C3`, és ez már másolható. Az első sor azért más, mert fölötte nincs előző egyenleg."
        }
       ]
      },
      {
       "f": "Ügynök útiköltsége: B1 a benzin ára, D1 a fogyasztás 100 km-en, B4-től a napi km. Mi a napi költség képlete?",
       "m": [
        {
         "t": "p",
         "s": "`=B4/100*$D$1*$B$1`, lemásolva. A két közös adatot rögzíteni kell."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Írj képletet, amely összeadja a B2:B10 tartományt!",
       "v": [
        "=SZUM(B2:B10)",
        "=szum(b2:b10)"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi lesz az `=A1*$C$1` képletből eggyel lejjebb másolva?",
       "v": [
        "`=A2*$C$1`",
        "`=A2*$C$2`",
        "`=A1*$C$1`",
        "`=B1*$C$1`"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a ####?",
       "v": [
        "keskeny az oszlop",
        "hibás a képlet",
        "nullával osztottál",
        "védett a cella"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit számol meg a DARAB2?",
       "v": [
        "a nem üres cellákat",
        "csak a számokat",
        "az üres cellákat",
        "a kettőnél nagyobbakat"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit csinál a táblázatkezelő a balra zárt „12.5” értékkel?",
       "v": [
        "szövegnek veszi, nem számol vele",
        "kerekíti",
        "dátummá alakítja mindig",
        "hibát ír"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hová kerül a beszúrt új sor?",
       "v": [
        "a kijelölt sor fölé",
        "a táblázat végére",
        "új munkalapra",
        "a kijelölt sor alá"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik funkcióbillentyű váltogatja a $ jeleket a képletben?",
       "v": [
        "F4"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "cellahivatkozás",
       "m": "a cella címe a képletben, például B3"
      },
      {
       "f": "relatív hivatkozás",
       "m": "másoláskor elmozduló cím"
      },
      {
       "f": "abszolút hivatkozás",
       "m": "$ jellel rögzített cím, például $F$1"
      },
      {
       "f": "munkafüzet",
       "m": "a táblázatkezelő fájlja, amely munkalapokból áll"
      },
      {
       "f": "kitöltés",
       "m": "sorozat vagy képlet továbbvitele a cella sarkának húzásával"
      },
      {
       "f": "vegyes hivatkozás",
       "m": "olyan cím, amelynek csak a sora vagy csak az oszlopa rögzített"
      }
     ]
    },
    {
     "id": "szmformtumokdtumlogika177-182",
     "cim": "Számformátumok, dátum, logika",
     "o": "177–182",
     "cel": [
      "formázol számot, pénzt, százalékot, dátumot",
      "számolsz dátummal és idővel",
      "HA, ÉS, VAGY függvényt írsz",
      "egyéni formátumot adsz meg, és összehasonlító százalékot számolsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "A formázás **csak a megjelenést** változtatja. A 2,33 és a 3,22 egészre formázva 2 és 3, az összegük mégis 5,55, ami 6-nak látszik. Ha tényleg kerekíteni kell: `=KEREKÍTÉS(A2;0)`."
      },
      {
       "t": "h",
       "s": "Dátum és idő"
      },
      {
       "t": "p",
       "s": "A dátum valójában sorszám: hány nap telt el 1900 eleje óta. Ezért **kivonható**: `=B3-A3` a napok száma. Az idő a nap tört része: 12:00 = 0,5. Órákhoz szorozz 24-gyel: `=(H3-G3)*24`."
      },
      {
       "t": "h",
       "s": "Döntés: HA"
      },
      {
       "t": "p",
       "s": "`=HA(feltétel; mi legyen, ha igaz; mi legyen, ha hamis)`"
      },
      {
       "t": "p",
       "s": "Példa: `=HA(B2>=50;\"átment\";\"megbukott\")`"
      },
      {
       "t": "p",
       "s": "Összetett feltétel: `=HA(ÉS(B2>=50;C2>=50);\"igen\";\"nem\")` és `=VAGY(B2=25;C2=25)`."
      },
      {
       "t": "hiba",
       "s": "A szöveget a képletben idézőjelbe kell tenni. `=HA(A1>5;jó;rossz)` hibát ad: #NÉV?"
      },
      {
       "t": "tipp",
       "s": "Szerkezetét tekintve a HA pont olyan, mint a Python if–else."
      },
      {
       "t": "h",
       "s": "További statisztikai függvények"
      },
      {
       "t": "p",
       "s": "`=NAGY(B5:J5;2)` a második legnagyobb, `=KICSI(B5:J5;2)` a második legkisebb érték."
      },
      {
       "t": "p",
       "s": "A KEREKÍTÉS második paramétere negatív is lehet: `=KEREKÍTÉS(12345;-2)` → 12 300. Egy tizedesre: `=KEREKÍTÉS(12,357;1)` → 12,4."
      },
      {
       "t": "h",
       "s": "Százalékos változás"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "változás = (új - régi) / régi"
      },
      {
       "t": "p",
       "s": "Az előző évhez: `=(C2-B2)/B2`. Mindig 2000-hez: `=(C2-$B$2)/$B$2`. Az eredményt százalék formátumban jelenítsd meg, **ne szorozd 100-zal**: a % formátum már megteszi."
      },
      {
       "t": "h",
       "s": "Számformátumok"
      },
      {
       "t": "tab",
       "s": [
        [
         "Formátum",
         "12345,678 így látszik"
        ],
        [
         "szám, ezres tagolás",
         "12 345,68"
        ],
        [
         "pénznem",
         "12 346 Ft"
        ],
        [
         "könyvelői",
         "a vesszők pontosan egymás alatt"
        ],
        [
         "tudományos",
         "1,23E+04 (1,23 · 10⁴)"
        ],
        [
         "tört",
         "0,125 → 1/8"
        ],
        [
         "egyéni: `0\" km/h\"`",
         "12346 km/h"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Mértékegységet **soha ne gépelj a szám mellé**: a „45 km/h” szöveg, nem lehet vele számolni. Egyéni formátummal a cellában szám marad."
      },
      {
       "t": "tipp",
       "s": "Magyar beállításnál a tizedesjel **vessző**, az ezres tagoló szóköz. Angolnál pont, illetve vessző: az 1,234 ott ezerkétszázharmincnégy!"
      },
      {
       "t": "h",
       "s": "Dátum részletei"
      },
      {
       "t": "ul",
       "s": [
        "`=MA()` a mai nap. Ezért életkor napokban: `=MA()-A1`.",
        "`=SZÖVEG(A1;\"nnnn\")` a nap neve: kedd. `\"hhhh\"` a hónapé.",
        "1 óra = 1/24, 1 perc = 1/1440."
       ]
      },
      {
       "t": "h",
       "s": "Szöveg és logika"
      },
      {
       "t": "ul",
       "s": [
        "A cellába írt `1.23` dátummá, január 23-ává válhat. Elé tett aposztróf (`'1.23`) szöveggé teszi.",
        "Összefűzés: `=C1&\". helyezett: \"&C2`.",
        "Az IGAZ, HAMIS középre igazodik. `=F2>80` önmagában is képlet!"
       ]
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "nyaralo"
      },
      {
       "t": "racs",
       "s": "terem"
      },
      {
       "t": "racs",
       "s": "kereset"
      },
      {
       "t": "racs",
       "s": "kerekpar"
      }
     ],
     "gy": [
      {
       "f": "A nyaralo.xlsx fájlban érkezés (A) és távozás (B) dátuma, valamint egy éj ára (D) van. Mi kerül C3-ba és E3-ba? Mennyit fizet az első vendég (2020.06.19–06.25., 8000 Ft)?",
       "m": [
        {
         "t": "p",
         "s": "C3: `=B3-A3` → 6 éj. E3: `=C3*D3` → **48 000 Ft**."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/nyaralo.xlsx",
         "n": "nyaralo.xlsx",
         "m": 15880
        }
       ]
      },
      {
       "f": "Ugyanitt a takarító 14:20–18:20 között dolgozott, 5000 Ft órabérrel. Hogyan számolod?",
       "m": [
        {
         "t": "p",
         "s": "`=(H3-G3)*24` → 4 óra, szorozva 5000-rel: **20 000 Ft**. A szorzás 24-gyel azért kell, mert 4 óra a nap 4/24 része."
        }
       ]
      },
      {
       "f": "A terem.xlsx szerint melyik osztály nyerte a teremszépségversenyt?",
       "m": [
        {
         "t": "p",
         "s": "Az Összesen sorba `=SZUM(B2:B4)`, jobbra másolva. A maximum 29 pont: **9.b** (10 + 10 + 9)."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/terem.xlsx",
         "n": "terem.xlsx",
         "m": 16012
        }
       ]
      },
      {
       "f": "Hány napja élsz, és az életed hány százalékát töltötted a mostani iskoládban?",
       "m": [
        {
         "t": "p",
         "s": "A1: születés, A2: beiratkozás napja. `=MA()-A1` és `=(MA()-A2)/(MA()-A1)`, utóbbi százalék formátumban. Ha a cellában dátum jelenik meg szám helyett, állítsd Általánosra."
        }
       ]
      },
      {
       "f": "Írj képletet a különdíjhoz (valamelyik szempontnál 25 pont) VAGY függvény nélkül!",
       "m": [
        {
         "t": "p",
         "s": "`=HA(MAX(B2:E2)=25;\"különdíj\";\"\")` – ha a legnagyobb 25, akkor biztosan van köztük 25-ös. Másik út: `=DARABTELI(B2:E2;25)>0`."
        }
       ]
      },
      {
       "f": "Egy termék ára 20%-kal nőtt, majd 20%-kal csökkent. Mennyi lett 1000 Ft-ból?",
       "m": [
        {
         "t": "p",
         "s": "1000 · 1,2 = 1200, 1200 · 0,8 = **960 Ft**. A csökkenés már a nagyobb összegből számolódik!"
        }
       ]
      },
      {
       "f": "A kereset.xlsx 2005-ig tartó lapján mennyivel, hány százalékkal nőtt az átlagbér az előző évhez, és hány százalékkal 2000-hez képest?",
       "m": [
        {
         "t": "p",
         "s": "C3: `=C2-B2`, C4: `=C2/B2-1`, C5: `=C2/$B$2-1`, mindet jobbra másolva. A 4. és 5. sor százalék formátumú. 2001-ben 15 908 Ft, azaz 18,2%. 2005-ben 12 823 Ft, 8,8%, 2000-hez képest pedig már **80,7%**. A `$B$2` rögzítése nélkül az 5. sor is az előző évhez hasonlítana."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/kereset.xlsx",
         "n": "kereset.xlsx",
         "m": 16268
        }
       ]
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Írj képletet: ha A1 legalább 18, írja ki, hogy \"felnőtt\", különben \"gyerek\"!",
       "v": [
        "=HA(A1>=18;\"felnőtt\";\"gyerek\")",
        "=HA(A1<18;\"gyerek\";\"felnőtt\")",
        "=HA(18<=A1;\"felnőtt\";\"gyerek\")"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mennyi a 6:00 időpont számértéke?",
       "v": [
        "0,25",
        "6",
        "0,6",
        "360"
       ],
       "m": "Hat óra a nap negyede."
      },
      {
       "t": "v",
       "k": "Mikor igaz az ÉS(...)?",
       "v": [
        "ha minden feltétele igaz",
        "ha legalább egy igaz",
        "ha mind hamis",
        "mindig"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit tesz a KEREKÍTÉS(3,14159;2)?",
       "v": [
        "3,14-et ad értékként is",
        "csak 3,14-nek mutatja",
        "3-at ad",
        "3,2-t ad"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ír ki a `=KEREKÍTÉS(1267;-2)`?",
       "v": [
        "1300",
        "1200",
        "12,67",
        "1270"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "250-ről 300-ra nőtt az ár. Hány százalékos a növekedés?",
       "v": [
        "20%",
        "50%",
        "16,7%",
        "120%"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik függvény adja a mai dátumot?",
       "v": [
        "=MA()",
        "MA()",
        "MA"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "számformátum",
       "m": "a cella értékének megjelenítési módja"
      },
      {
       "f": "HA függvény",
       "m": "feltételtől függően két érték egyikét adó függvény"
      },
      {
       "f": "normálalak (tudományos formátum)",
       "m": "1 és 10 közötti szám szorozva 10 hatványával"
      },
      {
       "f": "egyéni számformátum",
       "m": "saját megjelenítési kód, például 0\" km\""
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/tablazatkezeles/terem.xlsx",
         "n": "terem.xlsx",
         "m": 16012
        },
        {
         "u": "9/tablazatkezeles/kereset.xlsx",
         "n": "kereset.xlsx",
         "m": 16268
        },
        {
         "u": "9/tablazatkezeles/nyaralo.xlsx",
         "n": "nyaralo.xlsx",
         "m": 15880
        }
       ]
      }
     ]
    },
    {
     "id": "diagramok183-186",
     "cim": "Diagramok",
     "o": "183–186",
     "cel": [
      "kiválasztod az adathoz illő diagramtípust",
      "címet, tengelyfeliratot, jelmagyarázatot adsz",
      "tengelyt, trendvonalat állítasz be, és kiszúrod a csalást"
     ],
     "b": [
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Diagram"
        ],
        [
         "Mekkora része az egésznek?",
         "kör"
        ],
        [
         "Melyik nagyobb?",
         "oszlop vagy sáv"
        ],
        [
         "Hogyan változott időben?",
         "vonal"
        ],
        [
         "Összefügg két mennyiség?",
         "pont (XY)"
        ],
        [
         "Több szempont egy ábrán?",
         "sugár"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Nem szomszédos adatokat **Ctrl** lenyomásával jelölsz ki, a fejlécekkel együtt. Kötelező kellékek: cím, tengelycím mértékegységgel, több adatsornál jelmagyarázat."
      },
      {
       "t": "hiba",
       "s": "Ha az oszlopdiagram tengelye nem 0-ról indul, a kis különbség óriásinak látszik. Az újságban is figyelj rá!"
      },
      {
       "t": "h",
       "s": "Az oszlopdiagram fajtái"
      },
      {
       "t": "ul",
       "s": [
        "**Csoportosított:** egymás mellett, összehasonlításhoz.",
        "**Halmozott:** egymáson, ha az összeg is érdekes.",
        "**Sáv:** fekvő oszlop, hosszú feliratokhoz."
       ]
      },
      {
       "t": "p",
       "s": "Beállítható a **tengely** alsó és felső határa, lépésköze, az oszlopok közti **térköz** és az **átfedés**. Dupla kattintás az elemre, és megnyílik a panel."
      },
      {
       "t": "h",
       "s": "Pontdiagram vagy vonaldiagram?"
      },
      {
       "t": "p",
       "s": "A **vonaldiagram** vízszintes tengelyén feliratok vannak egyenlő távolságra: 1970, 1980, 2020 között is ugyanakkora a hely. A **pontdiagram** számként kezeli az x értékeket, ezért méréshez, függvényhez ez a helyes."
      },
      {
       "t": "h",
       "s": "Trendvonal"
      },
      {
       "t": "p",
       "s": "Jobb gomb a ponton > Trendvonal felvétele. A program megkeresi a pontokhoz legjobban illő egyenest vagy görbét, kiírja az egyenletét, és **előre is becsülhetsz** vele. Vigyázz: a jövő nem köteles a trendhez igazodni."
      },
      {
       "t": "h",
       "s": "Hogyan hazudik egy diagram?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Trükk",
         "Hatása"
        ],
        [
         "a tengely nem 0-ról indul",
         "a kis különbség óriási"
        ],
        [
         "3D kör, döntve",
         "az elöl lévő szelet nagyobbnak látszik"
        ],
        [
         "csak a kedvező évek látszanak",
         "hamis tendencia"
        ],
        [
         "hiányzó mértékegység",
         "nem tudni, miről szól"
        ],
        [
         "kép nagyítása oszlop helyett",
         "kétszeres érték négyszeres területnek látszik"
        ]
       ]
      }
     ],
     "gy": [
      {
       "f": "A kontinensek.xlsx alapján ábrázold Európa és Afrika népességét 1970–2020 között! Mikor előzte meg Afrika Európát?",
       "m": [
        {
         "t": "p",
         "s": "Jelöld ki az első sort, majd Ctrl-lal Európa és Afrika sorát; vonal- vagy oszlopdiagram. 1990-ben még Európa volt nagyobb (721 és 630 millió), 1995-ben nagyon közel voltak (727 és 717), **2000-ben** már Afrika vezetett (811 és 726)."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/kontinensek.xlsx",
         "n": "kontinensek.xlsx",
         "m": 16555
        }
       ]
      },
      {
       "f": "Miért rossz kördiagramon ábrázolni egy hét hőmérsékleteit?",
       "m": [
        {
         "t": "p",
         "s": "Mert a hőmérsékletek nem egy egész részei, az összegüknek nincs értelme. Vonaldiagram kell."
        }
       ]
      },
      {
       "f": "Rajzolj diagramot az átlagkeresetről (kereset.xlsx, 2000–2018), és becsüld meg trendvonallal a következő évet!",
       "m": [
        {
         "t": "p",
         "s": "Pontdiagram, tengelycím: év, illetve Ft. Lineáris trendvonal, előrejelzés 1 periódus. Az utolsó években a tényleges növekedés gyorsabb a lineárisnál, ezért a becslés a valóságnál **alacsonyabb** lesz."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/kereset.xlsx",
         "n": "kereset.xlsx",
         "m": 16268
        }
       ]
      },
      {
       "f": "Egy plakáton: „Eladásaink az egekben!” Az oszlopok 98 és 100, a tengely 97-ről indul. Mit látsz, és mi az igazság?",
       "m": [
        {
         "t": "p",
         "s": "Az első oszlop magassága 1, a másodiké 3 egység: háromszorosnak látszik. Valójában 100/98 ≈ 1,02, vagyis **2%** a növekedés."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Pártok szavazataránya: melyik a jó?",
       "v": [
        "kördiagram",
        "vonaldiagram",
        "pontdiagram",
        "buborék"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mivel jelölsz ki nem szomszédos tartományokat?",
       "v": [
        "Ctrl",
        "Shift",
        "Alt",
        "Tab"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi hiányzik, ha nem tudod, melyik szín micsoda?",
       "v": [
        "jelmagyarázat",
        "cím",
        "rács",
        "háttér"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mérési adatokhoz (idő–út) melyik a helyes?",
       "v": [
        "pontdiagram",
        "kördiagram",
        "halmozott oszlop",
        "vonaldiagram feliratokkal"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire való a trendvonal?",
       "v": [
        "a pontok általános irányát mutatja, becslésre",
        "összeköti a cellákat",
        "keretet ad",
        "számozza a pontokat"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "adatsor",
       "m": "a diagramon együtt ábrázolt, összetartozó értékek"
      },
      {
       "f": "jelmagyarázat",
       "m": "megmutatja, melyik szín melyik adatsort jelöli"
      },
      {
       "f": "trendvonal",
       "m": "a mérési pontokhoz legjobban illeszkedő egyenes vagy görbe"
      },
      {
       "f": "halmozott oszlopdiagram",
       "m": "az adatsorok egymásra rakva, az összeg is leolvasható"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/tablazatkezeles/kontinensek.xlsx",
         "n": "kontinensek.xlsx",
         "m": 16555
        },
        {
         "u": "9/tablazatkezeles/kereset.xlsx",
         "n": "kereset.xlsx",
         "m": 16268
        },
        {
         "u": "9/tablazatkezeles/terem.xlsx",
         "n": "terem.xlsx",
         "m": 16012
        }
       ]
      }
     ]
    },
    {
     "id": "szvegkezelskeressfelttel187-194",
     "cim": "Szövegkezelés, keresés, feltételes összesítés",
     "o": "187–194",
     "cel": [
      "szövegrészt vágsz ki, összefűzöl",
      "adatot keresel FKERES vagy INDEX–HOL.VAN segítségével",
      "DARABTELI, SZUMHA, ÁTLAGHA függvényt használsz",
      "több feltétellel számolsz, és képlettel formázol"
     ],
     "b": [
      {
       "t": "h",
       "s": "Szövegfüggvények"
      },
      {
       "t": "tab",
       "s": [
        [
         "Képlet",
         "Eredmény, ha A2 = Füle Imre"
        ],
        [
         "`=BAL(A2;2)`",
         "Fü"
        ],
        [
         "`=JOBB(A2;3)`",
         "mre"
        ],
        [
         "`=KÖZÉP(A2;6;2)`",
         "Im"
        ],
        [
         "`=SZÖVEG.KERES(\" \";A2)`",
         "5"
        ],
        [
         "`=BAL(A2;2)&\"88\"`",
         "Fü88"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Az `&` összefűz. Véletlen jelszórészhez: `=VÉLETLEN.KÖZÖTT(100;999)`."
      },
      {
       "t": "h",
       "s": "Keresés"
      },
      {
       "t": "p",
       "s": "`=HOL.VAN(G1;A2:A8;0)` megadja, **hányadik** a keresett név, a 0 pontos egyezést jelent. `=INDEX(B2:B8;3)` kiveszi a 3. elemet. A kettő együtt:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=INDEX(B2:B8;HOL.VAN(G1;A2:A8;0))"
      },
      {
       "t": "p",
       "s": "`=FKERES(mit;táblázat;oszlopszám;HAMIS)`: az első oszlopban keres. Ha a negyedik paraméter IGAZ, sávban keres: ilyenkor a tábla növekvő, például 0, 33, 50 ponthatárok."
      },
      {
       "t": "h",
       "s": "Feltételes összesítés"
      },
      {
       "t": "tab",
       "s": [
        [
         "Képlet",
         "Jelentés"
        ],
        [
         "`=DARABTELI(B2:B26;\"lány\")`",
         "hány „lány” van"
        ],
        [
         "`=DARABTELI(E2:E26;\">10\")`",
         "hány érték nagyobb 10-nél"
        ],
        [
         "`=ÁTLAGHA(B2:B26;\"lány\";D2:D26)`",
         "a lányok jegyátlaga"
        ],
        [
         "`=SZUMHA(A:A;\"alma\";C:C)`",
         "az almához tartozó számok összege"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Feltételes formázás:** a cella színe a tartalmától függ, például piros, ha a hiányzás több mint 10."
      },
      {
       "t": "hiba",
       "s": "A SZUMHA sorrendje: hol keresek, mit keresek, **mit adok össze**. Sokan felcserélik."
      },
      {
       "t": "h",
       "s": "Adatok más fájlból"
      },
      {
       "t": "p",
       "s": "A txt és csv fájl formázatlan szöveg, az oszlopokat tabulátor vagy pontosvessző választja el. Importáláskor ezt kell megadni."
      },
      {
       "t": "h",
       "s": "Több feltétel egyszerre"
      },
      {
       "t": "tab",
       "s": [
        [
         "Képlet",
         "Jelentés"
        ],
        [
         "`=DARABHATÖBB(C2:C26;\"angol\";B2:B26;\"fiú\")`",
         "hány angolos fiú van"
        ],
        [
         "`=SZUMHATÖBB(E2:E26;C2:C26;\"angol\";B2:B26;\"fiú\")`",
         "az angolos fiúk összes hiányzása"
        ],
        [
         "`=ÁTLAGHATÖBB(D2:D26;C2:C26;\"angol\";B2:B26;\"fiú\")`",
         "az angolos fiúk jegyátlaga"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "A -HATÖBB függvényeknél **elöl** áll, amit összeadsz, a SZUMHA-nál **hátul**. Ha bizonytalan vagy, mindig a -HATÖBB változatot használd: egy feltétellel is működik."
      },
      {
       "t": "h",
       "s": "Feltétel egy másik cellából"
      },
      {
       "t": "p",
       "s": "A relációs jel idézőjelben, hozzá `&`-tel az érték: `=DARABTELI(E2:E26;\">\"&ÁTLAG(E2:E26))` – az átlagnál többet hiányzók száma."
      },
      {
       "t": "h",
       "s": "Feltételes formázás képlettel"
      },
      {
       "t": "ol",
       "s": [
        "Jelöld ki az **egész** táblát fejléc nélkül: A2:E26.",
        "Új szabály > képlettel.",
        "A képletet az **első sorra** írd: `=$C2=\"angol\"`.",
        "Állítsd be a formátumot."
       ]
      },
      {
       "t": "p",
       "s": "A `$C` miatt minden oszlop a C-t nézi, a sorszám viszont lépked. Az első egyenlőségjel a képlet kezdete, a második a kérdés."
      },
      {
       "t": "h",
       "s": "Sávos keresés segédtáblával"
      },
      {
       "t": "p",
       "s": "Ponthatárok növekvő sorrendben: 0, 33, 50, 67, 85. A `=HOL.VAN(B2;$G$4:$G$8)` harmadik paraméter nélkül a **sáv sorszámát** adja: 84 pont → 4. Ez éppen a jegy!"
      },
      {
       "t": "tipp",
       "s": "A VÉLETLEN.KÖZÖTT minden számoláskor új számot ad. Ha a jelszót meg akarod tartani: másolás, majd **irányított beillesztés értékként**."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "account"
      },
      {
       "t": "racs",
       "s": "osztstat"
      },
      {
       "t": "racs",
       "s": "dolgozat"
      },
      {
       "t": "racs",
       "s": "nyelvek"
      },
      {
       "t": "racs",
       "s": "sebesseg"
      }
     ],
     "gy": [
      {
       "f": "Az osztstat.xlsx alapján: hány lány és hány fiú van, mennyi az osztályátlag, hányan nem hiányoztak egyetlen órát sem?",
       "m": [
        {
         "t": "p",
         "s": "Lányok: `=DARABTELI(B2:B26;\"lány\")` → **13**, fiúk → **12**. Átlag: `=ÁTLAG(D2:D26)` → **4,08**. Hiányzás nélkül: `=DARABÜRES(E2:E26)` → **6**, mert náluk üres a cella."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/osztstat.xlsx",
         "n": "osztstat.xlsx",
         "m": 16613
        }
       ]
      },
      {
       "f": "Ugyanitt mennyi a lányok átlaga?",
       "m": [
        {
         "t": "p",
         "s": "`=ÁTLAGHA(B2:B26;\"lány\";D2:D26)` → kb. **3,85**."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/osztstat.xlsx",
         "n": "osztstat.xlsx",
         "m": 16613
        }
       ]
      },
      {
       "f": "Állíts elő monogramot az A2 cellában lévő névből, a végén egy véletlen nagybetűvel!",
       "m": [
        {
         "t": "p",
         "s": "`=BAL(A2;1)&KÖZÉP(A2;SZÖVEG.KERES(\" \";A2)+1;1)&KARAKTER(VÉLETLEN.KÖZÖTT(65;90))`. A nagybetűk kódja 65 (A) és 90 (Z) között van."
        }
       ]
      },
      {
       "f": "Írj egész mondatos választ képlettel: az angolosok vagy a németesek átlaga a jobb?",
       "m": [
        {
         "t": "p",
         "s": "H1: `=ÁTLAGHA(C2:C26;\"angol\";D2:D26)`, H2: ugyanez \"német\" feltétellel. H3: `=HA(H1>H2;\"Az angolosok\";\"A németesek\")&\" értek el jobb eredményt.\"`"
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/osztstat.xlsx",
         "n": "osztstat.xlsx",
         "m": 16613
        }
       ]
      },
      {
       "f": "Csak HA és ÁTLAG függvénnyel hogyan kapnád meg a fiúk átlagos hiányzását?",
       "m": [
        {
         "t": "p",
         "s": "Segédoszlop: F2: `=HA(B2=\"fiú\";E2;\"\")`, lemásolva. Ezután `=ÁTLAG(F2:F26)`, mert az ÁTLAG a szöveget (az üreset is) kihagyja. Csapda: akinél a hiányzás cellája **üres**, annál a képlet 0-t ad, és ezt már beleszámolja!"
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/osztstat.xlsx",
         "n": "osztstat.xlsx",
         "m": 16613
        }
       ]
      },
      {
       "f": "Az account.xlsx dolgozóinak készíts felhasználónevet: a vezetéknév és az utónév első két betűje, meg a születési év utolsó két jegye!",
       "m": [
        {
         "t": "p",
         "s": "C2: `=BAL(A2;2)`, D2: `=SZÖVEG.KERES(\" \";A2)`, E2: `=KÖZÉP(A2;D2+1;2)`, F2: `=ÉV(B2)`, G2: `=C2&E2&SZÖVEG(MARADÉK(F2;100);\"00\")`. Füle Imre (1988): **FüIm88**. A SZÖVEG azért kell, mert a 2001-ben született Ügyet Lenkénél a maradék 1, és `ÜgLe1` lenne `ÜgLe01` helyett."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/account.xlsx",
         "n": "account.xlsx",
         "m": 16402
        }
       ]
      },
      {
       "f": "Van-e az account.xlsx alapján két egyforma felhasználónév? Mit tennél?",
       "m": [
        {
         "t": "p",
         "s": "Igen: két Har Mónika is 1995-ben született, mindkettő **HaMó95**. Felhasználónév csak egyedi lehet, ezért például sorszámot vagy a hónapot is hozzáfűzöd. Ellenőrzés: `=DARABTELI($G$2:$G$11;G2)>1`."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/account.xlsx",
         "n": "account.xlsx",
         "m": 16402
        }
       ]
      },
      {
       "f": "A dolgozat.xlsx „Teljes osztály” lapján számíts jegyet a segédtáblából! Hány ötös lett, és mennyi az átlagpontszám?",
       "m": [
        {
         "t": "p",
         "s": "C2: `=HOL.VAN(B2;$G$4:$G$8)`, D2: `=INDEX($H$4:$H$8;C2)`. Ugyanez egy lépésben: `=FKERES(B2;$G$4:$H$8;2)`. **6 ötös**, 7 négyes, 5 hármas, 4 kettes, 3 egyes; az átlag **64 pont**."
        }
       ],
       "fo": [
        {
         "u": "9/tablazatkezeles/dolgozat.xlsx",
         "n": "dolgozat.xlsx",
         "m": 17544
        }
       ]
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Írj képletet: hány cella tartalma \"alma\" az A1:A20 tartományban?",
       "v": [
        "=DARABTELI(A1:A20;\"alma\")"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a HOL.VAN?",
       "v": [
        "a találat sorszámát",
        "a talált értéket",
        "IGAZ-at vagy HAMIS-at",
        "a cella színét"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad: `=BAL(\"Szeged\";3)`?",
       "v": [
        "Sze",
        "ged",
        "S",
        "3"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó az & jel?",
       "v": [
        "szöveget fűz össze",
        "összead",
        "összehasonlít",
        "rögzít"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik képletet írod a teljes sorok színezéséhez?",
       "v": [
        "`=$C2=\"angol\"`",
        "`=C2=\"angol\"`",
        "`=C$2=\"angol\"`",
        "`=\"angol\"`"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "A SZUMHATÖBB első paramétere…",
       "v": [
        "az összegzendő tartomány",
        "az első feltétel",
        "a feltételek száma",
        "a cellaszín"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "FKERES",
       "m": "a táblázat első oszlopában keres, és a talált sorból ad vissza értéket"
      },
      {
       "f": "DARABTELI",
       "m": "a feltételnek megfelelő cellákat számolja meg"
      },
      {
       "f": "feltételes formázás",
       "m": "a cella kinézete az értékétől függ"
      },
      {
       "f": "DARABHATÖBB",
       "m": "több feltételnek egyszerre megfelelő sorok száma"
      },
      {
       "f": "segédtábla",
       "m": "a képlet által használt kiegészítő adatok, például ponthatárok"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "9/tablazatkezeles/account.xlsx",
         "n": "account.xlsx",
         "m": 16402
        },
        {
         "u": "9/tablazatkezeles/dolgozat.xlsx",
         "n": "dolgozat.xlsx",
         "m": 17544
        },
        {
         "u": "9/tablazatkezeles/osztstat.xlsx",
         "n": "osztstat.xlsx",
         "m": 16613
        }
       ]
      }
     ]
    },
    {
     "id": "importlsnyomtatsmegoszts193-194",
     "cim": "Importálás, nyomtatás, megosztás",
     "o": "193–194",
     "cel": [
      "adatot hozol be szövegfájlból és weblapról",
      "egy oldalra nyomtatsz egy nagy táblázatot",
      "közös táblázatban dolgozol"
     ],
     "b": [
      {
       "t": "p",
       "s": "Az adatot ritkán gépeljük: jön programból, mérőműszerből, weboldalról. Ilyenkor az a feladat, hogy **hibátlanul** kerüljön a cellákba."
      },
      {
       "t": "h",
       "s": "Szövegfájlok"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kiterjesztés",
         "Elválasztó"
        ],
        [
         "txt",
         "általában tabulátor"
        ],
        [
         "csv",
         "vessző, magyar gépen pontosvessző"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Ezek csak **értékeket** tárolnak: képlet, szín, több munkalap elvész bennük. Importálás után ments azonnal xlsx vagy ods formátumba!"
      },
      {
       "t": "h",
       "s": "Importálás lépései"
      },
      {
       "t": "ol",
       "s": [
        "Adatok > Szövegből/CSV-ből.",
        "**Kódolás:** ha „Ã¡” látszik á helyett, válaszd az UTF-8-at (65001).",
        "**Elválasztó:** nézd az előnézetet, minden adat külön oszlopban van-e.",
        "**Oszloptípus:** a telefonszám és az irányítószám legyen szöveg, különben eltűnik a kezdő 0."
       ]
      },
      {
       "t": "h",
       "s": "Weblapról vágólapon át"
      },
      {
       "t": "p",
       "s": "Beillesztés > Irányított beillesztés > **Szöveg**: így nem jönnek a színek, linkek. Utána két csere (Ctrl + H):"
      },
      {
       "t": "ul",
       "s": [
        "tizedes**pont** → vessző,",
        "nem törhető szóköz (ezres tagoló) → semmi. Másolj ki egyet egy cellából, és azt illeszd a „Keresett szöveg” mezőbe."
       ]
      },
      {
       "t": "p",
       "s": "Honnan tudod, hogy kész? A számok átugranak **jobbra**."
      },
      {
       "t": "hiba",
       "s": "Ha a pontot vesszőre cseréled, de az oszlopban dátum is van (2026.05.12.), azt is tönkreteszed. Előbb jelöld ki csak a számoszlopot!"
      },
      {
       "t": "h",
       "s": "Nyomtatás"
      },
      {
       "t": "ul",
       "s": [
        "**Tájolás:** széles táblázathoz fekvő.",
        "**Méretezés:** „1 oldal széles, automatikus magas” – így minden oszlop elfér, de olvasható marad.",
        "**Nyomtatási terület:** csak a kijelölt rész.",
        "**Ismétlődő sorok:** a fejléc minden oldalon megjelenik (Lapelrendezés > Címek nyomtatása).",
        "**Oldaltörés-előnézet:** a kék vonal egérrel arrébb húzható.",
        "Rácsvonal, élőfejbe dátum, oldalszám külön kapcsolható."
       ]
      },
      {
       "t": "h",
       "s": "Közös táblázat: osztálybuli"
      },
      {
       "t": "p",
       "s": "Oszlopok: Név | Jön? | Mit hoz? | Hány főre? Felhőbe mentve, hivatkozással megosztva egyszerre írjátok. Tegyél rá **legördülő listát** (Adatérvényesítés: igen, nem, talán), így később számolni is lehet: `=DARABTELI(B2:B31;\"igen\")`."
      }
     ],
     "gy": [
      {
       "f": "Másold be a budapesti kerületek adatait egy weblapról, és nyomtasd egyetlen oldalas PDF-be! Mik a lépések?",
       "m": [
        {
         "t": "p",
         "s": "Kijelölés, Ctrl + C → irányított beillesztés szövegként → ezres szóközök cseréje semmire → ellenőrzés: a lakosság jobbra zárt-e, `=SZUM()` reális-e (kb. 1,7 millió) → formázás → fekvő vagy álló, 1 × 1 oldalra méretezés → Mentés PDF-ként. A forrást írd a táblázat alá!"
        }
       ]
      },
      {
       "f": "A csv-t megnyitva minden adat az A oszlopban van. Mi a baj?",
       "m": [
        {
         "t": "p",
         "s": "A program nem azt az elválasztót várta, ami a fájlban van (vessző–pontosvessző). Importálással adj meg jó elválasztót, vagy utólag: Adatok > **Szövegből oszlopok**."
        }
       ]
      },
      {
       "f": "A 06201234567 telefonszámból 6201234567 lett. Miért, és hogyan előzöd meg?",
       "m": [
        {
         "t": "p",
         "s": "Számként értelmezte, a kezdő nulla pedig számnál felesleges. Importáláskor az oszlop típusa legyen **Szöveg**, gépeléskor tegyél elé aposztrófot."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi vész el csv-be mentéskor?",
       "v": [
        "a képletek és a formázás",
        "az adatok",
        "az ékezetek mindig",
        "az első sor"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Honnan látod, hogy a beillesztett szám tényleg szám?",
       "v": [
        "jobbra igazodik",
        "pirosan villog",
        "balra igazodik",
        "félkövér"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit állítasz be, hogy a fejléc minden oldalon látszódjon?",
       "v": [
        "ismétlődő (cím)sorok nyomtatása",
        "nyomtatási terület",
        "cellaegyesítés",
        "vízjel"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért jó a legördülő lista közös táblázatban?",
       "v": [
        "mindenki egyformán írja be az adatot",
        "színesebb",
        "gyorsabb a net",
        "titkosít"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik karakter választja el általában az adatokat a magyar csv-fájlban?",
       "v": [
        ";",
        "pontosvessző"
       ],
       "m": "Mert a vessző nálunk a tizedesjel."
      }
     ],
     "sz": [
      {
       "f": "csv",
       "m": "elválasztójellel tagolt, formázatlan szöveges táblázat"
      },
      {
       "f": "irányított beillesztés",
       "m": "beillesztés megadott formában, például csak értékként vagy szövegként"
      },
      {
       "f": "adatérvényesítés",
       "m": "a cellába írható értékek korlátozása, például legördülő listával"
      }
     ]
    }
   ]
  },
  {
   "cim": "Kommunikáció és felhő",
   "leckek": [
    {
     "id": "felhszolgltatsok195-198",
     "cim": "Felhőszolgáltatások",
     "o": "195–198",
     "cel": [
      "elmagyarázod, mi a felhő, és mi az előnye, kockázata",
      "közös munkát szervezel online",
      "megosztási szintet választasz, és megoldod az ütközést"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **felhő** nem az égben van: valaki más számítógépe egy adatközpontban, amelyet interneten érsz el."
      },
      {
       "t": "tab",
       "s": [
        [
         "Előny",
         "Kockázat"
        ],
        [
         "bármely eszközről elérhető",
         "internet kell hozzá"
        ],
        [
         "automatikus mentés, verziók",
         "adatod más cégnél van"
        ],
        [
         "közös szerkesztés",
         "feltört fiók = minden adat veszélyben"
        ],
        [
         "nem vész el a géppel",
         "az ingyenes hely betelik"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Közös prezentáció lépései"
      },
      {
       "t": "ol",
       "s": [
        "Szerepek: vázlat, szöveg, kép, ellenőrzés.",
        "Egy valaki létrehozza és megosztja.",
        "Mindenki a saját diáján dolgozik, a többiekéhez megjegyzést ír.",
        "A végén egy ember egységesíti a stílust."
       ]
      },
      {
       "t": "tipp",
       "s": "Kapcsold be a **kétlépcsős azonosítást**: a jelszó mellé a telefonodra érkező kód vagy jóváhagyás is kell."
      },
      {
       "t": "h",
       "s": "Mit ad a felhő a tárhelyen túl?"
      },
      {
       "t": "p",
       "s": "Szervert, virtuális gépet, és **böngészőben futó programokat** is: szövegszerkesztő, táblázat, bemutató, űrlap. A programok nem a te gépeden futnak, ezért gyenge laptopon is használhatók. Cserébe kevesebbet tudnak, mint a telepített változat."
      },
      {
       "t": "h",
       "s": "Szinkronizálás"
      },
      {
       "t": "p",
       "s": "Az asztali alkalmazás a felhőt **mappaként** mutatja. Offline is dolgozhatsz, a változás később megy föl. Ha közben más is módosította ugyanazt a fájlt, **ütköző másolat** keletkezik: hasonlítsd össze a kettőt, mielőtt bármelyiket törlöd!"
      },
      {
       "t": "h",
       "s": "Kinek adsz hozzáférést?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Megosztás",
         "Mikor?"
        ],
        [
         "megadott személyek, név szerint",
         "személyes adat, közös beadandó"
        ],
        [
         "akinek megvan a link, megtekintésre",
         "meghívó, tájékoztató"
        ],
        [
         "akinek megvan a link, szerkesztésre",
         "csak rövid ideig, zárt csoportnak"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A linket bárki továbbküldheti! A munka végén vond vissza a hozzáférést."
      },
      {
       "t": "h",
       "s": "Mennyire biztonságos?"
      },
      {
       "t": "p",
       "s": "A szolgáltató több példányban, több helyen tárolja az adatot, és figyelmeztet szokatlan belépésnél. A leggyengébb láncszem szinte mindig a **jelszó**. Fontos adatból a felhő mellett is legyen saját másolat: ha tévedésből törölsz, a törlés is szinkronizálódik."
      }
     ],
     "gy": [
      {
       "f": "Melyiket tennéd felhőbe: házi dolgozat, jelszólista titkosítatlanul, osztálykirándulás képei, személyi igazolvány fotója?",
       "m": [
        {
         "t": "p",
         "s": "Dolgozat: igen. Képek: igen, szűk körnek megosztva. Jelszólista nyíltan: soha, erre jelszókezelő való. Igazolvány fotója: lehetőleg ne."
        }
       ]
      },
      {
       "f": "Tervezd meg négyfős csoportnak egy bemutató elkészítését online eszközzel!",
       "m": [
        {
         "t": "p",
         "s": "1) Megosztott mappa, benne `forrasok`, `kepek`, `bemuto`. 2) Vázlat közösen: 10 dia, fejenként 2–3. 3) A mesterdiát (szín, betű) egy ember állítja be **előre**. 4) Kérdés megjegyzésben, @névvel. 5) Határidő előtt 2 nappal próba. 6) A tanár megtekintő vagy megjegyzést író jogot kap."
        }
       ]
      },
      {
       "f": "Valaki véletlenül kitörölte a közös dolgozat felét. Mit tesztek?",
       "m": [
        {
         "t": "p",
         "s": "Fájl > **Verzióelőzmények**, kiválasztjátok a törlés előtti változatot, és visszaállítjátok. Ha azóta mások is írtak bele, a régiből csak a hiányzó részt másoljátok át."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a felhő valójában?",
       "v": [
        "távoli szervereken nyújtott szolgáltatás",
        "vezeték nélküli internet",
        "a telefon memóriája",
        "egy víruskereső"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a verziókövetés haszna?",
       "v": [
        "visszaállítható egy korábbi állapot",
        "kevesebb adatot forgalmaz",
        "gyorsabb a gép",
        "nem kell jelszó"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi véd akkor is, ha ellopták a jelszavadat?",
       "v": [
        "kétlépcsős azonosítás",
        "hosszú felhasználónév",
        "sok mappa",
        "sötét téma"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Offline írtál egy közös fájlba, és más is. Mi keletkezik?",
       "v": [
        "ütköző másolat",
        "vírus",
        "semmi, minden elveszik",
        "új fiók"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Elég biztonsági mentésnek, hogy a mappa szinkronizálódik?",
       "v": [
        "nem, mert a törlés is szinkronizálódik",
        "igen, mindig",
        "csak telefonon",
        "csak képeknél"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "felhőszolgáltatás",
       "m": "interneten át elérhető tárhely vagy alkalmazás"
      },
      {
       "f": "kétlépcsős azonosítás",
       "m": "belépés jelszóval és egy második tényezővel"
      },
      {
       "f": "szinkronizálás",
       "m": "az eszközök adatainak azonos állapotba hozása"
      },
      {
       "f": "redundáns tárolás",
       "m": "ugyanannak az adatnak több példányban való megőrzése"
      },
      {
       "f": "hozzáférési jogosultság",
       "m": "megadja, ki olvashatja, írhatja vagy törölheti az adatot"
      }
     ]
    },
    {
     "id": "keresshitelessgemail199-206",
     "cim": "Keresés, hitelesség, e-mail",
     "o": "199–206",
     "cel": [
      "pontosabban keresel",
      "megítéled egy oldal hitelességét",
      "szabályos e-mailt írsz",
      "csoportosítod az online szolgáltatásokat, és kezeled a levelezésedet"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Szinkron** kommunikáció: egyszerre vagytok jelen (hívás). **Aszinkron:** később is válaszolhat (e-mail)."
      },
      {
       "t": "h",
       "s": "Keresési trükkök"
      },
      {
       "t": "tab",
       "s": [
        [
         "Beírod",
         "Hatása"
        ],
        [
         "`\"digitális kultúra\"`",
         "pontosan így, egymás mellett"
        ],
        [
         "`jaguár -autó`",
         "az autós találatok nélkül"
        ],
        [
         "`tétel site:oktatas.hu`",
         "csak ezen az oldalon"
        ],
        [
         "`érettségi filetype:pdf`",
         "csak PDF"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Megbízható-e?"
      },
      {
       "t": "p",
       "s": "Kérdezd meg: **Ki** írta? **Mikor** frissült? **Mi** a forrása? **Miért** készült: tájékoztat vagy elad? Két független forrás többet ér egynél."
      },
      {
       "t": "h",
       "s": "E-mail"
      },
      {
       "t": "ul",
       "s": [
        "**Címzett:** neki szól. **Másolat (Cc):** tudjon róla, mindenki látja. **Titkos másolat (Bcc):** a többiek nem látják.",
        "**Tárgy:** rövid és pontos, például „9.a kirándulás, május 12.”",
        "Megszólítás, lényeg, köszönés, név.",
        "Nagy fájl helyett megosztott hivatkozást küldj."
       ]
      },
      {
       "t": "hiba",
       "s": "Harminc szülőnek egyszerre küldött levélnél a címzett mezőbe írt címek mindenkihez eljutnak. Használj titkos másolatot!"
      },
      {
       "t": "h",
       "s": "Az online kommunikáció formái"
      },
      {
       "t": "tab",
       "s": [
        [
         "Szolgáltatás",
         "Időben",
         "Jellemző"
        ],
        [
         "csevegés, videóhívás",
         "szinkron",
         "azonnali, közvetlen"
        ],
        [
         "e-mail",
         "aszinkron",
         "hivatalos ügyekhez is"
        ],
        [
         "fórum",
         "aszinkron",
         "egy téma, sok hozzászóló, moderátor"
        ],
        [
         "blog, vlog",
         "aszinkron",
         "egy szerző, a többiek hozzászólnak"
        ],
        [
         "wiki",
         "aszinkron",
         "közösen írt lexikon"
        ],
        [
         "levelezőlista, hírlevél",
         "aszinkron",
         "egy levél minden tagnak"
        ],
        [
         "közösségi oldal",
         "mindkettő",
         "ismeretségi háló, megosztás"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Web 2.0**-nak azokat az oldalakat hívjuk, ahol a szolgáltató csak a keretet adja, a tartalmat a **felhasználók** töltik fel."
      },
      {
       "t": "h",
       "s": "Mit tud rólad a böngésző?"
      },
      {
       "t": "p",
       "s": "Előzmények, sütik, mentett jelszavak. Az **inkognitó** ablak bezáráskor törli ezeket a gépedről, de a szolgáltató, az iskola hálózata és a weboldal **továbbra is látja**, merre jártál. Nyilvános gépen ezt használd, és a végén jelentkezz ki."
      },
      {
       "t": "h",
       "s": "Hogyan működik a kereső?"
      },
      {
       "t": "p",
       "s": "Nem a keresés pillanatában járja be a webet. Robotjai folyamatosan olvassák az oldalakat, és **indexet** építenek: melyik szó hol szerepel. Te ebben az adatbázisban keresel. Az első találatok közt **hirdetés** is lehet, ezt kis felirat jelzi."
      },
      {
       "t": "ul",
       "s": [
        "**Kulcsszavas** kereső: Google, Bing.",
        "**Tematikus** kereső: kategóriákon lépkedsz lefelé, például a Magyar Elektronikus Könyvtárban (mek.oszk.hu) vagy egy webáruházban.",
        "**Képkereső:** képet adsz meg, hasonlót kapsz. Így derül ki, hogy egy „mai” hírfotó valójában tíz éves.",
        "Logikai szavak: `Budapest (híd OR alagút)`."
       ]
      },
      {
       "t": "h",
       "s": "Levelezőprogram"
      },
      {
       "t": "p",
       "s": "**Webes** (Gmail, Freemail): bárhonnan elérhető. **Asztali** (Outlook, Thunderbird): telepíteni és beállítani kell, viszont több fiókot kezel egyszerre, és internet nélkül is olvasható. Mindkettőben rendezhetsz mappákba, címkézhetsz, szűrőt állíthatsz."
      },
      {
       "t": "ul",
       "s": [
        "Válasznál a régi levelekből csak azt hagyd meg, ami kell.",
        "**Mindenkinek válasz** előtt gondold át: tényleg mindenkire tartozik?",
        "A **spam** mappát hetente nézd meg: tévedésből jó levél is kerülhet bele."
       ]
      }
     ],
     "gy": [
      {
       "f": "Írj e-mailt a tanárodnak, hogy betegség miatt később adod be a dolgozatot!",
       "m": [
        {
         "t": "p",
         "s": "Tárgy: Dolgozat beadása – Kiss Anna, 9.a"
        },
        {
         "t": "p",
         "s": "Tisztelt Tanár Úr! Lázas beteg vagyok, ezért a digitális kultúra dolgozatot nem tudom ma befejezni. Szeretném megkérdezni, beadhatom-e hétfőn. Köszönöm a megértését! Üdvözlettel: Kiss Anna"
        }
       ]
      },
      {
       "f": "Hogyan keresel PDF-et a talpas betűkről úgy, hogy a cipőtalp kimaradjon?",
       "m": [
        {
         "t": "p",
         "s": "`\"talpas betű\" -cipő filetype:pdf`"
        }
       ]
      },
      {
       "f": "Keress a mek.oszk.hu oldalon geofizikai könyvet tematikusan és kulcsszóval is! Mi a különbség?",
       "m": [
        {
         "t": "p",
         "s": "Tematikusan: Természettudományok > Földtudomány > … – rokon témájú műveket is látsz, akkor jó, ha még nem tudod pontosan, mit keresel. Kulcsszóval csak az jön, amiben szerepel a szó, de gyorsabb."
        }
       ]
      },
      {
       "f": "Állapítsd meg egy hírhez csatolt fotóról, hogy valóban ott és akkor készült-e!",
       "m": [
        {
         "t": "p",
         "s": "Fordított képkeresés → a **legrégebbi** előfordulás megkeresése → eredeti forrás, képaláírás → részletek: évszak, feliratok, rendszámok, épületek → térképpel összevetés."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mire jó az idézőjel a keresőben?",
       "v": [
        "a szavak pontosan így, egymás után legyenek",
        "kizár egy szót",
        "képet keres",
        "gyorsít"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hová írod azt, akit a többi címzett nem láthat?",
       "v": [
        "titkos másolat",
        "másolat",
        "tárgy",
        "címzett"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik aszinkron?",
       "v": [
        "e-mail",
        "videóhívás",
        "telefonálás",
        "élő chat"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit rejt el az inkognitó mód?",
       "v": [
        "az előzményeket a saját gépeden",
        "téged a weboldal elől",
        "az IP-címedet",
        "mindent mindenki elől"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miben keres valójában a Google, amikor beírsz egy szót?",
       "v": [
        "az előre elkészített indexében",
        "élőben az összes oldalon",
        "a gépeden",
        "a Wikipédiában"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "titkos másolat (Bcc)",
       "m": "olyan címzett, akit a többiek nem látnak"
      },
      {
       "f": "aszinkron kommunikáció",
       "m": "a felek nem egyszerre vannak jelen, például e-mail"
      },
      {
       "f": "index (keresőben)",
       "m": "a szavak és az őket tartalmazó oldalak előre elkészített adatbázisa"
      },
      {
       "f": "web 2.0",
       "m": "felhasználók által készített tartalomra épülő webes szolgáltatások"
      },
      {
       "f": "spam",
       "m": "kéretlen, tömegesen küldött üzenet"
      }
     ]
    },
    {
     "id": "lhradathalszategyintzskerettanterv",
     "cim": "Álhír, adathalászat, e-ügyintézés",
     "o": "kerettanterv",
     "cel": [
      "módszeresen ellenőrzöl egy hírt",
      "felismered az adathalász üzenetet és a lánclevelet",
      "tudod, hogyan lehet hivatalos ügyet online intézni"
     ],
     "b": [
      {
       "t": "p",
       "s": "Naponta több száz üzenet, cím, poszt ér el. Egy részük azért készült, hogy **dühös legyél, féljen valaki, vagy fizessen**. Az erős érzelem figyelmeztető jel: ilyenkor állj meg egy percre!"
      },
      {
       "t": "h",
       "s": "Álhírvizsgáló: öt kérdés"
      },
      {
       "t": "ol",
       "s": [
        "**Ki** közli? Van impresszum, szerkesztőség, valódi név?",
        "**Mi a bizonyíték?** Megnevezett forrás, vagy csak „tudósok szerint”?",
        "**Más is írja?** Keress rá három független helyen.",
        "**Mikor?** A régi hír újra megosztva is félrevezet.",
        "**Miért?** Tájékoztat, elad, felháborít vagy viccel?"
       ]
      },
      {
       "t": "p",
       "s": "Vannak tényellenőrző oldalak is: ők a forrásokat is megmutatják, amelyek alapján döntöttek."
      },
      {
       "t": "h",
       "s": "Mesterséges intelligenciával készült kép, hang"
      },
      {
       "t": "p",
       "s": "Gyanús jel: furcsa kéz, összefolyó felirat, egyforma arcok, lélegzetvétel nélküli beszéd. De ezek a hibák fogynak, ezért a **forrás ellenőrzése** többet ér, mint a képhibák keresése. Ha a „nagymama hangja” sürgősen pénzt kér, tedd le, és hívd vissza az ismert számon!"
      },
      {
       "t": "h",
       "s": "Adathalászat (phishing)"
      },
      {
       "t": "tab",
       "s": [
        [
         "Jel",
         "Példa"
        ],
        [
         "sürgetés",
         "„24 órán belül zároljuk a fiókját!”"
        ],
        [
         "furcsa feladó",
         "ugyfelszolgalat@posta-hu.xyz"
        ],
        [
         "általános megszólítás",
         "„Tisztelt Ügyfelünk!”"
        ],
        [
         "adatot kér",
         "jelszó, kártyaszám, belépési kód"
        ],
        [
         "elrejtett cím",
         "a link szövege és célja más: vidd fölé az egeret"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "A kétlépcsős kódot **senkinek** nem adhatod meg, a „banki ügyintézőnek” sem. A bank ezt soha nem kéri."
      },
      {
       "t": "h",
       "s": "Lánclevél"
      },
      {
       "t": "p",
       "s": "„Küldd tovább 10 embernek, különben…” Nem igaz, viszont terheli a hálózatot, és **e-mail-címeket gyűjt**. Ne küldd tovább."
      },
      {
       "t": "h",
       "s": "Zaklatás online"
      },
      {
       "t": "p",
       "s": "Mások kigúnyolása, kizárása, megalázó kép megosztása **zaklatás**, akkor is, ha „csak vicc volt”. Teendő: ne válaszolj, készíts képernyőképet, tiltsd le és jelentsd a felhasználót, és szólj egy felnőttnek, akiben bízol. Aki csak nézi és lájkolja, az is erősíti."
      },
      {
       "t": "h",
       "s": "Ügyintézés online"
      },
      {
       "t": "ul",
       "s": [
        "**e-személyi:** a chipje igazolja, hogy tényleg te vagy az, és elektronikus aláírásra is alkalmas.",
        "**Elektronikus aláírás:** nem beszkennelt kézjegy! Titkosítással bizonyítja, ki írta alá, és hogy **azóta nem módosult** a dokumentum.",
        "**e-kereskedelem:** vásárlás előtt nézd meg a cég nevét, címét, az elállási jogot (online vásárlásnál általában 14 nap), és hogy `https` van-e a cím elején."
       ]
      },
      {
       "t": "tipp",
       "s": "A lakat csak azt jelenti, hogy a kapcsolat titkosított. A csalónak is lehet lakatja. A **tartománynevet** olvasd el!"
      }
     ],
     "gy": [
      {
       "f": "„Gratulálunk! Ön nyerte az új telefont! Csak a 290 Ft szállítást kell kártyával kifizetnie: nyeremeny-posta.top” – Hány gyanús jelet találsz?",
       "m": [
        {
         "t": "p",
         "s": "Legalább öt: nem játszottál; általános megszólítás; túl szép; kártyaadatot kér apró összegért; a .top végű cím nem a postáé. A cél a **kártyaadat**, nem a 290 forint."
        }
       ]
      },
      {
       "f": "Készíts jó jelszót, amelyet meg is jegyzel!",
       "m": [
        {
         "t": "p",
         "s": "Négy össze nem illő szó: `KockásTeve7Úszik.Kedden`. Hosszú, ezért nehéz feltörni, de elképzelhető, ezért könnyű megjegyezni. Ne használd több helyen, és ne ezt a példát!"
        }
       ]
      },
      {
       "f": "Barátod megoszt egy hírt: „Holnaptól betiltják a matekházit!” Hogyan ellenőrzöd két perc alatt?",
       "m": [
        {
         "t": "p",
         "s": "Rákeresel a mondatra és a minisztérium nevére; megnézed, írja-e országos hírportál; megnyitod az eredeti oldalt, és elolvasod az impresszumot. Sokszor kiderül: szatirikus oldal. Ezután **udvariasan, privátban** jelzed neki."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit bizonyít az elektronikus aláírás?",
       "v": [
        "ki írta alá, és hogy azóta nem változott",
        "hogy szép a kézírás",
        "hogy nyomtatható",
        "hogy ingyenes"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit árul el a lakat a böngészőben?",
       "v": [
        "titkosított a kapcsolat",
        "megbízható a cég",
        "nincs vírus",
        "állami oldal"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Osztálytársadról megalázó képet köröztetnek. Mi a jó lépés?",
       "v": [
        "bizonyíték mentése, jelentés, felnőtt bevonása",
        "továbbküldöd a legjobb barátodnak",
        "visszavágsz egy másik képpel",
        "nevetsz rajta"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az álhír legfontosabb ismertetőjele?",
       "v": [
        "nincs ellenőrizhető forrása",
        "sok kép van benne",
        "hosszú",
        "külföldi"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hogy hívják magyarul a phishinget?",
       "v": [
        "adathalászat",
        "adathalász"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "adathalászat (phishing)",
       "m": "megbízhatónak álcázott üzenettel személyes adat kicsalása"
      },
      {
       "f": "álhír",
       "m": "szándékosan megtévesztő, hírnek látszó közlés"
      },
      {
       "f": "elektronikus aláírás",
       "m": "az aláírót és a tartalom változatlanságát igazoló titkosított adat"
      }
     ]
    }
   ]
  },
  {
   "cim": "Digitális eszközök",
   "leckek": [
    {
     "id": "aszmtgpfelptse207-218",
     "cim": "A számítógép felépítése",
     "o": "207–218",
     "cel": [
      "megnevezed a gép részeit és feladatukat",
      "ismered a Neumann-elveket",
      "értelmezed egy laptop adatait vásárláskor",
      "végigköveted a számológéptől a mai gépig vezető utat",
      "perifériát választasz a feladathoz"
     ],
     "b": [
      {
       "t": "abra",
       "s": "neumann"
      },
      {
       "t": "h",
       "s": "Neumann János elvei (1945)"
      },
      {
       "t": "ul",
       "s": [
        "teljesen **elektronikus** gép",
        "**kettes számrendszer**",
        "a program és az adat **közös memóriában** van (tárolt program)",
        "**soros** utasítás-végrehajtás",
        "**univerzális**: programtól függően bármire jó"
       ]
      },
      {
       "t": "p",
       "s": "Ma a többmagos processzorok párhuzamosan is dolgoznak, a többi elv viszont a telefonodra is igaz."
      },
      {
       "t": "h",
       "s": "Mit jelentenek a számok?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Adat",
         "Mit mond?"
        ],
        [
         "processzor: magok, GHz",
         "hány utasítást bír párhuzamosan és milyen gyorsan"
        ],
        [
         "memória: 16 GB",
         "hány program futhat kényelmesen egyszerre"
        ],
        [
         "SSD: 512 GB",
         "mennyi adat fér el; mozgó alkatrész nélkül, gyorsan"
        ],
        [
         "HDD",
         "lassabb, de olcsóbb nagy tárhely"
        ],
        [
         "kijelző: 15,6\", Full HD",
         "átló hüvelykben és felbontás"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "1 bájt = 8 bit. 1 kB = 1000 bájt, 1 KiB = 1024 bájt. Ezért mutat a Windows kevesebbet, mint ami a dobozon áll."
      },
      {
       "t": "h",
       "s": "Honnan indult?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Mikor?",
         "Mi?"
        ],
        [
         "ókor",
         "abakusz: golyókkal ábrázolt számjegyek"
        ],
        [
         "1600-as évek",
         "Schickard, Pascal, Leibniz mechanikus számológépei"
        ],
        [
         "1940-es évek",
         "ENIAC: az első általános célú, teljesen elektronikus gép (USA)"
        ],
        [
         "1945",
         "az EDVAC tervei, Neumann János leírásában: tárolt program"
        ],
        [
         "1970-es évek",
         "mikroprocesszor: az egész CPU egyetlen lapkán"
        ],
        [
         "1980-as évek",
         "személyi számítógép, grafikus felület"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Az ENIAC-ot lőtáblázatok számolására építették, egy teremnyi helyet foglalt, és kb. 18 000 **elektroncső** volt benne. A mai processzorokban ezek szerepét **tranzisztorok** töltik be, több milliárd egyetlen lapkán."
      },
      {
       "t": "h",
       "s": "Miért kettes számrendszer?"
      },
      {
       "t": "p",
       "s": "Áramkörben két feszültségszintet (alacsony, magas) biztosan meg lehet különböztetni, tízet sokkal nehezebb. Ára is van: a 0,1 kettes számrendszerben végtelen tört, ezért kerekíteni kell."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "print(0.1 + 0.2)\nprint(0.1 + 0.2 == 0.3)"
      },
      {
       "t": "h",
       "s": "Kijelző számokban"
      },
      {
       "t": "p",
       "s": "Full HD: 1920 · 1080 = 2 073 600 képpont. A 4K mindkét irányban dupla: 3840 · 2160 ≈ 8,3 millió, vagyis **négyszer** annyi. Az átlót hüvelykben adják meg: 24\" ≈ 61 cm."
      },
      {
       "t": "h",
       "s": "Beviteli eszközök"
      },
      {
       "t": "tab",
       "s": [
        [
         "Eszköz",
         "Mire a legjobb?"
        ],
        [
         "egér",
         "általános munka"
        ],
        [
         "érintőpárna",
         "laptophoz, útközben"
        ],
        [
         "trackball (hanyattegér)",
         "kevés hely, csuklókímélő"
        ],
        [
         "pöcökegér",
         "gépelés közben, kézmozdítás nélkül"
        ],
        [
         "digitalizáló tábla",
         "rajz, nyomásérzékeny toll"
        ],
        [
         "mikrofon",
         "diktálás, hangvezérlés"
        ],
        [
         "lapolvasó",
         "dokumentum; felbontása dpi, például 600"
        ],
        [
         "mozgásérzékelő",
         "képernyő forgatása, lépésszámlálás"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Ha rossz betű jelenik meg, valószínűleg a **billentyűzetkiosztás** más nyelvű: Windowson a Win + szóköz váltja."
      },
      {
       "t": "h",
       "s": "Kimeneti eszközök"
      },
      {
       "t": "p",
       "s": "Kijelző, nyomtató, hangszóró, **rezgőmotor**. A hangrendszer jele: 2.0 = két hangszóró, 5.1 = öt hangszóró és egy mélynyomó."
      },
      {
       "t": "h",
       "s": "Telefonleírás megfejtése"
      },
      {
       "t": "p",
       "s": "`8 GB / 256 GB, 6,2\", 50 MP, 8 magos CPU, IP68`: a **kisebb** szám a memória, a nagyobb a háttértár; 6,2 hüvelyk az átló; 50 megapixeles a kamera; IP68: porálló, és megadott mélységig vízálló. A boltok néha mindkét számot „RAM”-nak írják, tévesen."
      },
      {
       "t": "h",
       "s": "Kártyák és vezérlők"
      },
      {
       "t": "p",
       "s": "A **videokártya** rengeteg egyszerű műveletet végez párhuzamosan (játék, videó, mesterséges intelligencia). A **hálózati vezérlő** a kábeles vagy wifi-, a Bluetooth-egység a közeli kapcsolatot adja. Asztali gép bővíthető, laptopnál legfeljebb a memória és az SSD, telefonnál jó esetben a memóriakártya."
      }
     ],
     "gy": [
      {
       "f": "Lassú a gép, ha sok böngészőfül van nyitva, de egy programmal gyors. Mit bővítenél?",
       "m": [
        {
         "t": "p",
         "s": "A memóriát (RAM). Ha betelik, a gép a sokkal lassabb háttértárra pakol."
        }
       ]
      },
      {
       "f": "Hány 5 MB-os fénykép fér el 64 GB-on?",
       "m": [
        {
         "t": "p",
         "s": "64 000 MB : 5 MB = **12 800** kép (a rendszer által foglalt hely nélkül)."
        }
       ]
      },
      {
       "f": "Hányszor annyi képpontja van a 4K kijelzőnek, mint a HD Ready-nek (1280 × 720)?",
       "m": [
        {
         "t": "p",
         "s": "3840 · 2160 = 8 294 400, 1280 · 720 = 921 600. A hányados pontosan **9**: mindkét irányban háromszoros."
        }
       ]
      },
      {
       "f": "Keresd ki egy mai processzor tranzisztorszámát, és vesd össze az ENIAC 18 000 csövével!",
       "m": [
        {
         "t": "p",
         "s": "Egy átlagos mai telefon vagy laptop processzorában 10–20 milliárd tranzisztor van. 15 000 000 000 : 18 000 ≈ **830 ezerszer** annyi kapcsolóelem, körömnyi helyen."
        }
       ]
      },
      {
       "f": "Miért nem használjuk az SSD-t memóriának, hiszen az is félvezető, és meg is őrzi az adatot?",
       "m": [
        {
         "t": "p",
         "s": "Mert nagyságrendekkel **lassabb** a RAM-nál, és véges számú írást bír. A processzor állandóan várna rá."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Hol van a program futás közben?",
       "v": [
        "az operatív memóriában",
        "a monitorban",
        "az egérben",
        "csak az interneten"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az SSD előnye?",
       "v": [
        "gyors, nincs mozgó alkatrésze",
        "mindig olcsóbb",
        "nagyobb képet ad",
        "nem kell hozzá áram soha"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a tárolt program elve?",
       "v": [
        "a program az adatokkal együtt a memóriában van",
        "a programot kinyomtatják",
        "csak egy program létezik",
        "a program a billentyűzetben van"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány bit 1 bájt?",
       "v": [
        "8",
        "8 bit"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik elv nem teljesül maradéktalanul a mai gépeknél?",
       "v": [
        "a soros végrehajtás",
        "az elektronikus működés",
        "a kettes számrendszer",
        "a tárolt program"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a 5.1 egy hangrendszernél?",
       "v": [
        "öt hangszóró és egy mélynyomó",
        "5,1 watt",
        "51 hangszóró",
        "az ötödik verzió"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "`0.1 + 0.2 == 0.3` Pythonban hamis. Miért?",
       "v": [
        "a kettes számrendszerben kerekíteni kell",
        "hibás a gép",
        "mert szöveg",
        "mert a pont vessző kellene"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "processzor (CPU)",
       "m": "a program utasításait végrehajtó egység"
      },
      {
       "f": "operatív memória (RAM)",
       "m": "a futó programok gyors, kikapcsoláskor kiürülő tára"
      },
      {
       "f": "háttértár",
       "m": "az adatokat kikapcsolva is megőrző tároló"
      },
      {
       "f": "periféria",
       "m": "a géphez kapcsolódó be- vagy kimeneti eszköz"
      },
      {
       "f": "tranzisztor",
       "m": "apró elektronikus kapcsoló, a processzor építőeleme"
      },
      {
       "f": "ENIAC",
       "m": "az első általános célú, teljesen elektronikus digitális számítógép"
      }
     ]
    },
    {
     "id": "opercisrendszerfjlokkrte219-226",
     "cim": "Operációs rendszer, fájlok, kártevők",
     "o": "219–226",
     "cel": [
      "tudod, mi az operációs rendszer feladata",
      "rendet tartasz a fájljaid között, tömörítesz",
      "felismered a kártevőket",
      "fiókokat, frissítést, tömörítést és gyorsbillentyűket használsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "Az **operációs rendszer** (Windows, Linux, macOS, Android, iOS) kapcsolatot tart a felhasználóval, futtatja a programokat, kezeli a fájlokat és az eszközöket."
      },
      {
       "t": "h",
       "s": "Fájlok"
      },
      {
       "t": "p",
       "s": "A név végén a **kiterjesztés** jelzi a típust: `dolgozat.docx`. Az elérési út a mappák sora: `C:\\Suli\\9\\dolgozat.docx`. **Tömörítéskor** (zip) több fájlból egy kisebb lesz, veszteség nélkül. Egy jpg alig lesz kisebb, mert már tömörített."
      },
      {
       "t": "h",
       "s": "Kártevők"
      },
      {
       "t": "tab",
       "s": [
        [
         "Név",
         "Mit csinál?"
        ],
        [
         "vírus",
         "más fájlhoz tapad, úgy terjed"
        ],
        [
         "féreg",
         "önállóan terjed a hálózaton"
        ],
        [
         "trójai",
         "hasznosnak látszik, de kárt okoz"
        ],
        [
         "zsarolóvírus",
         "titkosítja a fájlokat, pénzt kér"
        ],
        [
         "kémprogram",
         "adatokat gyűjt rólad"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Védekezés: frissítés, vírusvédelem, tűzfal, gyanús melléklet bezárása és **biztonsági mentés**. Jó ökölszabály a 3–2–1: 3 példány, 2 féle eszközön, 1 más helyen."
      },
      {
       "t": "h",
       "s": "Karakteres és grafikus felület"
      },
      {
       "t": "p",
       "s": "Kezdetben csak **parancsokat** lehetett begépelni, ma ablakok, menük, ikonok vannak. A parancssor nem tűnt el: rendszergazdák szkripttel egyszerre száz gépet állítanak be vele. A grafikus rendszerek azért könnyűek, mert **egyformán viselkednek**: ez a szoftverergonómia."
      },
      {
       "t": "h",
       "s": "Gyorsbillentyűk mindenhová"
      },
      {
       "t": "tab",
       "s": [
        [
         "Billentyű",
         "Hatás"
        ],
        [
         "Ctrl + S, Ctrl + P",
         "mentés, nyomtatás"
        ],
        [
         "F1",
         "súgó"
        ],
        [
         "F2",
         "átnevezés; táblázatban cella szerkesztése"
        ],
        [
         "F5",
         "frissítés"
        ],
        [
         "Alt + Tab",
         "váltás az ablakok között"
        ],
        [
         "Alt + F4",
         "ablak bezárása"
        ],
        [
         "Ctrl + W",
         "lap bezárása a böngészőben"
        ],
        [
         "Win + L",
         "a gép zárolása"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Felhasználói fiókok"
      },
      {
       "t": "p",
       "s": "Minden felhasználónak saját mappája és jogai vannak. Mindennapi munkához **ne rendszergazdai** fiókot használj: ha kártevő fut le, csak annyit tehet, amennyit te."
      },
      {
       "t": "h",
       "s": "Hálózati mappák"
      },
      {
       "t": "p",
       "s": "Az iskolai szerveren lévő mappa úgy látszik, mint egy meghajtó (például `T:`). A jogok dönthetik el, hogy csak olvasod (feladatlapok), vagy írni is tudsz bele (beadandó)."
      },
      {
       "t": "h",
       "s": "Mit tesz a tömörítés?"
      },
      {
       "t": "p",
       "s": "A veszteségmentes tömörítő az **ismétlődést** írja le rövidebben. Legegyszerűbb formája a futamhossz-kódolás: `KKKKKKZZZ` → `6K3Z`. Próbáld ki:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szöveg = 'KKKKKKZZZPKK'\neredmény = ''\ndb = 1\nfor i in range(1, len(szöveg) + 1):\n    if i < len(szöveg) and szöveg[i] == szöveg[i-1]:\n        db += 1\n    else:\n        eredmény += str(db) + szöveg[i-1]\n        db = 1\nprint(eredmény, len(szöveg), '→', len(eredmény))"
      },
      {
       "t": "p",
       "s": "Írd át a szöveget `'ABCDEF'`-re: hosszabb lesz! Ezért nem érdemes tömörített fájlt újra tömöríteni. A docx és az odt eleve **zip**: nevezd át a kiterjesztést, és kibonthatod."
      },
      {
       "t": "h",
       "s": "Telepítés és eltávolítás"
      },
      {
       "t": "ol",
       "s": [
        "A gyártó oldaláról vagy hivatalos áruházból töltsd le.",
        "Olvasd végig a telepítő ablakait: a pipák gyakran **plusz programot** is feltennének.",
        "Eltávolítás: Beállítások > Alkalmazások. A mappa törlése nem elég, maradékok maradnak."
       ]
      },
      {
       "t": "h",
       "s": "A kártevők további nyomai"
      },
      {
       "t": "p",
       "s": "Lelassul a gép, ismeretlen ablakok ugranak fel, a barátaid furcsa üzenetet kapnak tőled. A trójai gyakran **hátsó ajtót** nyit: a gépedről mások küldenek spamet. A mítosz, hogy „Macre és telefonra nincs vírus”, nem igaz."
      }
     ],
     "gy": [
      {
       "f": "Barátod üzenete: „Nézd, te vagy ezen a videón?” és egy furcsa link. Mit teszel?",
       "m": [
        {
         "t": "p",
         "s": "Nem kattintasz. Más úton (telefonon) megkérdezed, ő küldte-e. Valószínűleg feltörték a fiókját."
        }
       ]
      },
      {
       "f": "Készíts mappaszerkezetet a 9. évfolyamos anyagaidnak!",
       "m": [
        {
         "t": "p",
         "s": "9_evfolyam > digitalis_kultura > szovegszerkesztes, grafika, programozas… A fájlnév legyen beszédes: `2026-10-12_receptes_feladat.docx`. Az év-hónap-nap kezdet miatt névsorban is időrend lesz."
        }
       ]
      },
      {
       "f": "Hány órádba kerül hetente a kézi mentés, és hogyan automatizálod?",
       "m": [
        {
         "t": "p",
         "s": "Kezdd így: Beállítások > Biztonsági mentés, külső meghajtóra naponta, a fontos mappáknál felhőbe is. A külső meghajtót mentés után **húzd ki**, különben a zsarolóvírus azt is titkosítja."
        }
       ]
      },
      {
       "f": "Írd le a `AAAABBBCCD` futamhossz-kódját! Mennyi a megtakarítás?",
       "m": [
        {
         "t": "p",
         "s": "`4A3B2C1D`: 10 karakterből 8 lett, a megtakarítás **20%**."
        }
       ]
      },
      {
       "f": "Egy program a tűzfal miatt nem működik. Mit teszel, és mit nem?",
       "m": [
        {
         "t": "p",
         "s": "Nem kapcsolod ki a tűzfalat. Megkeresed, melyik programnak milyen kapcsolat kell, és **csak azt** engedélyezed. Ha nem tudod, mire kéri, inkább ne engedd."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi jellemző a trójaira?",
       "v": [
        "hasznos programnak álcázza magát",
        "kinyomtatja a fájlokat",
        "csak telefonon létezik",
        "felgyorsítja a gépet"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a legjobb védelem zsarolóvírus ellen adatvesztéskor?",
       "v": [
        "külön tárolt biztonsági mentés",
        "a váltságdíj",
        "új egér",
        "kisebb monitor"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért nem lesz sokkal kisebb a zipbe tett jpg?",
       "v": [
        "mert már tömörített",
        "mert túl kicsi",
        "mert képet nem lehet zipelni",
        "mert védett"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért veszélyes rendszergazdaként böngészni?",
       "v": [
        "a kártevő is teljes jogot kap",
        "lassabb a net",
        "nem látszanak a képek",
        "többet fogyaszt"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik, ha egy docx fájlt zip-re nevezel át?",
       "v": [
        "kibontható: szöveg és képek vannak benne",
        "megsemmisül",
        "kép lesz belőle",
        "vírussá válik"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "operációs rendszer",
       "m": "a hardvert és a programokat összehangoló alapszoftver"
      },
      {
       "f": "kiterjesztés",
       "m": "a fájlnév utolsó, típust jelző része"
      },
      {
       "f": "zsarolóvírus",
       "m": "fájlokat titkosító, váltságdíjat követelő kártevő"
      },
      {
       "f": "futamhossz-kódolás",
       "m": "ismétlődő jelek helyett a darabszám és a jel tárolása"
      },
      {
       "f": "tűzfal",
       "m": "a hálózati forgalmat szabályok szerint szűrő program vagy eszköz"
      },
      {
       "f": "hátsó ajtó",
       "m": "rejtett hozzáférés, amelyen át mások irányíthatják a gépet"
      }
     ]
    },
    {
     "id": "ergonmiaegszsgkisegtlehekerettanterv",
     "cim": "Ergonómia, egészség, kisegítő lehetőségek",
     "o": "kerettanterv",
     "cel": [
      "egészséges munkahelyet állítasz be magadnak",
      "megtalálod és használod a kisegítő lehetőségeket",
      "környezettudatosan bánsz az eszközeiddel"
     ],
     "b": [
      {
       "t": "p",
       "s": "Az **ergonómia** azt vizsgálja, hogyan igazítsuk a munkát az emberhez, nem fordítva. Napi több óra gépezésnél ez dönti el, fáj-e este a hátad."
      },
      {
       "t": "h",
       "s": "A jó munkahely"
      },
      {
       "t": "tab",
       "s": [
        [
         "Mi?",
         "Hogyan?"
        ],
        [
         "szék",
         "talp a földön, térd kb. 90°, a derék megtámasztva"
        ],
        [
         "asztal",
         "könyök derékszögben, váll laza"
        ],
        [
         "monitor",
         "karnyújtásnyira (50–70 cm), a teteje szemmagasságban"
        ],
        [
         "fény",
         "oldalról jöjjön, ne tükröződjön a kijelzőn"
        ],
        [
         "billentyűzet, egér",
         "egymás mellett, a csukló egyenes"
        ],
        [
         "laptop",
         "hosszú munkához állvány és külön billentyűzet"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Mitől fáj?"
      },
      {
       "t": "ul",
       "s": [
        "**Szem:** gép előtt ritkábban pislogunk. Segít a **20–20–20** szabály: 20 percenként 20 másodpercig nézz legalább 20 láb, azaz kb. 6 méter távolságra.",
        "**Nyak:** ha a telefon fölé hajolsz, a fejed súlya többszörösen terheli a nyakad. Emeld szemmagasságba!",
        "**Kéz:** az ismétlődő apró mozdulatok ínhüvelygyulladáshoz vezethetnek.",
        "**Alvás:** az esti képernyőzés, az izgalmas tartalom késlelteti az elalvást.",
        "**Fül:** fülhallgatóból a hangerő 60%-a alatt, és ne órákig."
       ]
      },
      {
       "t": "p",
       "s": "Ha a fájdalom napokig nem múlik, szólj otthon, és menjetek orvoshoz."
      },
      {
       "t": "h",
       "s": "Kisegítő lehetőségek"
      },
      {
       "t": "p",
       "s": "Minden rendszerben ott vannak: Beállítások > **Akadálymentesség / Kisegítő lehetőségek**."
      },
      {
       "t": "tab",
       "s": [
        [
         "Funkció",
         "Kinek hasznos?"
        ],
        [
         "nagyító, nagyobb betű",
         "gyengénlátónak, fáradt szemnek"
        ],
        [
         "nagy kontraszt, színszűrő",
         "színtévesztőnek"
        ],
        [
         "felolvasó (Narrátor, VoiceOver, TalkBack)",
         "vaknak, vagy ha a kezed foglalt"
        ],
        [
         "beragadó billentyűk",
         "aki egy kézzel gépel: a Ctrl + C egymás után is lenyomható"
        ],
        [
         "diktálás",
         "mozgássérültnek, diszlexiásnak, lassan gépelőnek"
        ],
        [
         "élő feliratozás",
         "nagyothallónak, zajban"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Etikus és zöld"
      },
      {
       "t": "ul",
       "s": [
        "Mások fiókjába, telefonjába belenézni akkor sem szabad, ha nyitva hagyta.",
        "Kölcsönkért gépen ne hagyd bejelentkezve magad, és ne telepíts engedély nélkül.",
        "Az elektronikai hulladék **veszélyes hulladék**, de értékes fém is van benne: a kidobás helyett gyűjtőpontra való. Eladás előtt mentés, kijelentkezés, gyári visszaállítás.",
        "A legzöldebb telefon az, amelyik már megvan: akkumulátorcsere olcsóbb, mint új készülék."
       ]
      }
     ],
     "gy": [
      {
       "f": "Mérd fel a saját íróasztalodat a táblázat alapján! Mi a három legfontosabb változtatás?",
       "m": [
        {
         "t": "p",
         "s": "Gyakori eredmény: 1) a laptop túl alacsonyan van → könyvekre emelve, külső billentyűzettel; 2) az ablak a monitor mögött van → elfordítani 90°-kal; 3) lóg a láb → lábtartó, akár egy doboz."
        }
       ]
      },
      {
       "f": "Kapcsold be a színszűrőt (szürkeárnyalat), és nézz meg három kedvenc oldaladat! Mi nem érthető?",
       "m": [
        {
         "t": "p",
         "s": "Tipikusan: a „kötelező mező” csak piros; a diagram jelmagyarázata nem követhető; a kék link nem különül el a szövegtől. Ezekre kell jel, felirat, illetve aláhúzás."
        }
       ]
      },
      {
       "f": "Tervezz 45 perces tanulást gép előtt úgy, hogy a szemed és a hátad is bírja!",
       "m": [
        {
         "t": "p",
         "s": "20 perc munka → 20 másodperc távolba nézés → 20 perc munka → 5 perc felállás, nyújtás, víz, ablaknyitás. Értesítések némítva, a telefon másik szobában."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Milyen magasan legyen a monitor teteje?",
       "v": [
        "kb. szemmagasságban",
        "minél magasabban",
        "derékmagasságban",
        "mindegy"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a 20–20–20 szabály?",
       "v": [
        "20 percenként 20 másodpercig kb. 6 méterre nézni",
        "20 perc gépezés naponta",
        "20 cm-re ülni a géptől",
        "20 fokos szobahőmérséklet"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a „beragadó billentyűk”?",
       "v": [
        "billentyűkombináció egymás után, egy kézzel is lenyomható",
        "tisztítja a billentyűzetet",
        "lezárja a gépet",
        "hangosítja a kattogást"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hová való a rossz akkumulátor?",
       "v": [
        "gyűjtőpontra",
        "kommunális kukába",
        "műanyaggyűjtőbe",
        "lefolyóba"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "ergonómia",
       "m": "az eszközök és a munkakörnyezet emberhez igazításának tudománya"
      },
      {
       "f": "kisegítő lehetőségek",
       "m": "az operációs rendszer akadálymentességi beállításai"
      },
      {
       "f": "e-hulladék",
       "m": "leselejtezett elektronikai eszköz, veszélyes hulladék"
      }
     ]
    }
   ]
  }
 ]
};
window.RACSOK = {
"szinhaz": {"cim":"Színházi bevétel","adat":[["Hely","Helyár","Eladott","Bevétel","Áfával",null,"Áfa"],
["Földszint",4200,180,null,null,null,0.27],
["Erkély",3100,95],
["Páholy",6500,24],
["Karzat",1900,60],
["Összesen"]],"valt":"A2:C5","par":["G2"],"fm":{"G":"%"},"f":[{"c":"D2","f":"Mennyi a bevétel helyenként?","m":"=B2*C2","s":"helyár · eladott jegyek","le":"D5"},{"c":"D6","f":"Mennyi az összes bevétel?","m":"=SZUM(D2:D5)","s":"SZUM és a D oszlop tartománya"},{"c":"E2","f":"Mennyi a bevétel áfával növelve? Az áfa kulcsa a G2 cellában van.","m":"=D2*(1+$G$2)","s":"A G2 lemásolva sem mozdulhat el: rögzítsd $ jellel!","le":"E5"},{"c":"B6","f":"Mennyi a helyárak átlaga?","m":"=ÁTLAG(B2:B5)","s":"ÁTLAG függvény"},{"c":"C6","f":"Mennyi a legtöbb eladott jegy egy helyen?","m":"=MAX(C2:C5)","s":"MAX függvény"}]},
"szorzotabla": {"cim":"Szorzótábla egyetlen képlettel","adat":[["×",1,2,3,4,5,6],
[1],
[2],
[3],
[4],
[5],
[6]],"valt":null,"f":[{"c":"B2","f":"Írj olyan képletet, amely az egész táblára másolható!","m":"=$A2*B$1","s":"Az egyik tényező mindig az A oszlopban, a másik mindig az 1. sorban van.","le":"G7"}],"fej":1},
"nyaralo": {"cim":"Nyaraló és takarítás (nyaralo.xlsx)","adat":[["Vendégek",null,null,null,null,null,"Takarítás",null,null,5000],
["Érkezés","Távozás","Nap","Egy éj","Fizetendő",null,"Kezd","Végez","Óra","Összeg"],
[44001,44007,null,8000,null,null,0.5972222222,0.7638888889],
[44008,44016,null,9500,null,null,0.5,0.6458333333],
[44023,44026,null,12000,null,null,0.5833333333,0.7604166667],
[44027,44028,null,14000,null,null,0.4236111111,0.5590277778]],"fej":2,"valt":"A3:H6","par":["J1"],"fm":{"A":"d","B":"d","G":"t","H":"t"},"f":[{"c":"C3","f":"Hány éjszakát maradtak a vendégek?","m":"=B3-A3","s":"A dátumok kivonhatók egymásból.","le":"C6"},{"c":"E3","f":"Mennyit fizetnek?","m":"=C3*D3","s":"éjszakák · egy éj ára","le":"E6"},{"c":"I3","f":"Hány órát dolgozott a takarító?","m":"=(H3-G3)*24","s":"Az idő a nap tört része, ezért szorozni kell 24-gyel.","le":"I6"},{"c":"J3","f":"Mennyit kap a takarító? Az órabér a J1 cellában van.","m":"=I3*$J$1","s":"A J1-et rögzíteni kell.","le":"J6"}]},
"terem": {"cim":"Teremszépségverseny (terem.xlsx)","adat":[["Osztály","9.nyek","9.a","9.b","10.a","10.b","11.a","11.b","12.a","12.b","Átlag"],
["Tisztaság",5,6,10,9,9,9,4,6,7],
["Dekoráció",9,8,10,3,10,7,7,9,9],
["Növények",8,2,9,7,7,5,8,8,8],
["Összesen"],
["Díj"]],"valt":"B2:J4","f":[{"c":"B5","f":"Hány pontot kaptak az osztályok összesen?","m":"=SZUM(B2:B4)","s":"Osztályonként a B2:B4 tartomány.","le":"J5"},{"c":"K2","f":"Mennyi a szempontok átlaga?","m":"=ÁTLAG(B2:J2)","s":"Soronként a B–J oszlop.","le":"K4"},{"c":"B6","f":"Írja ki, hogy \"díjas\", ha az osztály legalább 25 pontot kapott, különben \"nem\"!","m":"=HA(B5>=25;\"díjas\";\"nem\")","s":"HA(feltétel;igaz esetén;hamis esetén), a szövegek idézőjelben.","le":"J6"}]},
"account": {"cim":"Felhasználónevek (account.xlsx)","adat":[["Név","Szülnap","Vez","Szóköz","Utó","Év","Felhasználó"],
["Füle Imre",32444],
["Megkő Tóni",35913],
["Gaz Ella",33731],
["Ügyet Lenke",36892],
["Har Mónika",34858],
["Csizma Dia",28909],
["Dil Emma",30047],
["Git Áron",6804],
["Har Mónika",34930],
["Kamu Zoltán",36525]],"valt":"A2:B11","fm":{"B":"d","F":"e"},"f":[{"c":"C2","f":"Mi a vezetéknév első két betűje?","m":"=BAL(A2;2)","s":"BAL(szöveg;hány betű)","le":"C11"},{"c":"D2","f":"Hányadik karakter a szóköz?","m":"=SZÖVEG.KERES(\" \";A2)","s":"SZÖVEG.KERES(mit;miben), a szóköz idézőjelben.","le":"D11"},{"c":"E2","f":"Mi az utónév első két betűje?","m":"=KÖZÉP(A2;D2+1;2)","s":"KÖZÉP(szöveg;kezdet;hány betű), a kezdet a szóköz utáni hely.","le":"E11"},{"c":"F2","f":"Mi a születési év?","m":"=ÉV(B2)","s":"ÉV függvény","le":"F11","fm":"e"},{"c":"G2","f":"Fűzd össze: vezetéknév két betűje, utónév két betűje, az évszám utolsó két jegye!","m":"=C2&E2&JOBB(F2;2)","s":"Az & jel fűz össze, az évszám végét a JOBB adja.","le":"G11"}]},
"osztstat": {"cim":"Osztálystatisztika (osztstat.xlsx)","adat":[["Név","Nem","Nyelv","Jegy","Mulasztás"],
["Alma Ajna","lány","angol",4,2,null,"Lányok száma"],
["Barack Bardó","fiú","angol",3,4,null,"Osztályátlag"],
["Citrom Ciceró","fiú","német",5,null,null,"Lányok átlaga"],
["Cseresz Nyeste","lány","német",4,14,null,"Nincs hiányzása"],
["Dió Dina","lány","angol",4,5,null,"10-nél több hiányzás"],
["Eper Erik","fiú","angol",4,48,null,"Legtöbb hiányzás"],
["Füge Fürtike","lány","német",5,2,null,"Kié?"],
["Galagonya Gala","lány","angol",4,3],
["Grép Gerda","lány","német",3,66],
["Josta Jolán","lány","angol",2,3],
["Kivi Kitti","lány","angol",4],
["Körte Kötöny","fiú","német",5],
["Licsi Liem","fiú","német",4,1],
["Málna Márkó","fiú","angol",4],
["Meggy Megyer","fiú","német",5],
["Narancs Nauzika","lány","angol",4,1],
["Őszi Baracs","fiú","angol",5,2],
["Papaja Pamela","lány","angol",5,4],
["Ribizli Riza","lány","német",4,18],
["Ringló Roland","fiú","német",5,32],
["Som Soma","fiú","angol",3,4],
["Szilva Szilvió","fiú","német",4,103],
["Szőlő Szörény","fiú","német",5,2],
["Vadalma Vanda","lány","angol",3,8],
["Zöld Alma","lány","német",4]],"valt":"A2:E26","f":[{"c":"H2","f":"Hány lány van?","m":"=DARABTELI(B2:B26;\"lány\")","s":"DARABTELI(tartomány;\"lány\")"},{"c":"H3","f":"Mennyi az osztály jegyeinek átlaga?","m":"=ÁTLAG(D2:D26)","s":"ÁTLAG"},{"c":"H4","f":"Mennyi a lányok jegyeinek átlaga?","m":"=ÁTLAGHA(B2:B26;\"lány\";D2:D26)","s":"ÁTLAGHA(hol keresek;mit;mit átlagolok)"},{"c":"H5","f":"Hányan nem hiányoztak? (Náluk üres a cella.)","m":"=DARABÜRES(E2:E26)","s":"DARABÜRES"},{"c":"H6","f":"Hányan hiányoztak 10 óránál többet?","m":"=DARABTELI(E2:E26;\">10\")","s":"A feltétel is idézőjelben van: \">10\""},{"c":"H7","f":"Mennyi a legtöbb hiányzás?","m":"=MAX(E2:E26)","s":"MAX"},{"c":"H8","f":"Kié a legtöbb hiányzás?","m":"=INDEX(A2:A26;HOL.VAN(H7;E2:E26;0))","s":"INDEX(nevek;HOL.VAN(mit;hol;0))"}]},
"dolgozat": {"cim":"Dolgozat értékelése ponthatárokkal (dolgozat.xlsx)","adat":[["Név","Pontszám","Jegy",null,"Ponthatár","Értékelés"],
["Alma Ajna",84,null,null,0,"elégtelen"],
["Barack Bardó",85,null,null,33,"elégséges"],
["Citrom Ciceró",66,null,null,50,"közepes"],
["Cseresz Nyeste",67,null,null,67,"jó"],
["Dió Dina",67,null,null,85,"jeles"],
["Eper Erik",49],
["Füge Fürtike",50]],"valt":"A2:B8","f":[{"c":"C2","f":"Mi az értékelés a segédtábla alapján?","m":"=FKERES(B2;$E$2:$F$6;2;IGAZ)","s":"Sávos keresés: az FKERES negyedik paramétere IGAZ, a segédtáblát rögzíteni kell.","le":"C8"}]},
"kereset": {"cim":"Átlagkereset 2000–2005 (kereset.xlsx)","adat":[["év",2000,2001,2002,2003,2004,2005],
["átlagbér",87645,103553,122482,137193,145520,158343],
["növekedés"],
["növekedés aránya"],
["2000-hez képest"]],"valt":"B2:G2","f":[{"c":"C3","f":"Mennyivel nőtt az előző évhez képest?","m":"=C2-B2","s":"új – régi","le":"G3"},{"c":"C4","f":"Hány százalékkal nőtt az előző évhez képest?","m":"=(C2-B2)/B2","s":"(új – régi) / régi, és ne szorozz 100-zal!","le":"G4","fm":"%"},{"c":"C5","f":"Hány százalékkal nőtt 2000-hez képest?","m":"=(C2-$B$2)/$B$2","s":"A 2000-es adatot rögzítsd!","le":"G5","fm":"%"}]},
"kerekpar": {"cim":"Csaba bácsi biciklizik (182. oldal, 3. feladat)","adat":[["Indulás","Érkezés","Út (km)","Sebesség","Több?","Arány"],
[0.5979166667,0.6493055556,14.25],
[0.4256944444,0.4965277778,20.2],
[0.4090277778,0.4736111111,19.6],
[0.6284722222,0.7215277778,27.4],
[0.59375,0.6756944444,25.55],
[0.5847222222,0.6201388889,13.37],
[0.5826388889,0.6645833333,21.91],
["","Összesen"],
["","Átlag"]],"valt":"A2:C8","fm":{"A":"t","B":"t"},"f":[{"c":"D2","f":"Mennyi a napi átlagsebesség km/h-ban?","m":"=C2/((B2-A2)*24)","s":"út / idő, de az időt előbb órára kell váltani (·24).","le":"D8"},{"c":"C9","f":"Hány km-t tett meg a héten?","m":"=SZUM(C2:C8)","s":"SZUM"},{"c":"C10","f":"Mennyi jutott átlagosan egy napra?","m":"=ÁTLAG(C2:C8)","s":"ÁTLAG"},{"c":"D9","f":"Mennyi volt a legnagyobb átlagsebesség?","m":"=MAX(D2:D8)","s":"MAX a D oszlopon"},{"c":"E2","f":"Legyen \"+\", ha aznap több mint 20 km-t ment, különben \"-\"!","m":"=HA(C2>20;\"+\";\"-\")","s":"HA(feltétel;\"+\";\"-\")","le":"E8"},{"c":"F2","f":"A heti út hány százaléka volt ez a nap?","m":"=C2/$C$9","s":"rész / egész, az egész rögzítve","le":"F8","fm":"%"}]},
"sebesseg": {"cim":"Sebességmérés Neverstate-ben (192. oldal, 7. feladat)","adat":[["Rendszám","Terület","Mért (km/h)","Megengedett","Büntetés ($)",null,"Terület","Határ"],
["AA 333 B","lakott",45,null,null,null,"lakott",50],
["DE 131 AD","országút",180,null,null,null,"országút",80],
["JA 144 SO","országút",50,null,null,null,"pálya",110],
["IT 995 KT","pálya",250],
["TA 201 TT","országút",110],
["LE 333 LE","országút",88],
["KI 001 CH","lakott",72],
["BR 444 ER","országút",83],
["FC 010 SJ","országút",52]],"valt":"C2:C10","f":[{"c":"D2","f":"Mennyi a megengedett sebesség? A segédtábla a G–H oszlopban van.","m":"=FKERES(B2;$G$2:$H$4;2;HAMIS)","s":"FKERES(mit;segédtábla rögzítve;2;HAMIS)","le":"D10"},{"c":"E2","f":"Mennyi a büntetés? Minden megkezdett 30 km/h többlet 100 $.","m":"=HA(C2>D2;KEREK.FEL((C2-D2)/30;0)*100;0)","s":"A megkezdett 30-asok száma: (mért – megengedett) / 30 fölfelé kerekítve (KEREK.FEL). Ha nincs túllépés, 0.","le":"E10"}]},
"nyelvek": {"cim":"Angolosok és németesek (osztstat.xlsx)","adat":[["Név","Nem","Nyelv","Jegy","Mulasztás"],
["Alma Ajna","lány","angol",4,2,null,"Angolos fiúk száma"],
["Barack Bardó","fiú","angol",3,4,null,"Angolos fiúk hiányzása"],
["Citrom Ciceró","fiú","német",5,null,null,"Németes lányok száma"],
["Cseresz Nyeste","lány","német",4,14,null,"Németes lányok hiányzása"],
["Dió Dina","lány","angol",4,5,null,"Határnál többet hiányzók"],
["Eper Erik","fiú","angol",4,48,null,"Angolosok átlaga"],
["Füge Fürtike","lány","német",5,2,null,"Németesek átlaga"],
["Galagonya Gala","lány","angol",4,3,null,"Kik a jobbak?"],
["Grép Gerda","lány","német",3,66],
["Josta Jolán","lány","angol",2,3,null,"Határ (óra)",15],
["Kivi Kitti","lány","angol",4],
["Körte Kötöny","fiú","német",5],
["Licsi Liem","fiú","német",4,1],
["Málna Márkó","fiú","angol",4],
["Meggy Megyer","fiú","német",5],
["Narancs Nauzika","lány","angol",4,1],
["Őszi Baracs","fiú","angol",5,2],
["Papaja Pamela","lány","angol",5,4],
["Ribizli Riza","lány","német",4,18],
["Ringló Roland","fiú","német",5,32],
["Som Soma","fiú","angol",3,4],
["Szilva Szilvió","fiú","német",4,103],
["Szőlő Szörény","fiú","német",5,2],
["Vadalma Vanda","lány","angol",3,8],
["Zöld Alma","lány","német",4]],"valt":"A2:E26","f":[{"c":"H2","f":"Hány angolos fiú van?","m":"=DARABHATÖBB(C2:C26;\"angol\";B2:B26;\"fiú\")","s":"DARABHATÖBB(tart1;felt1;tart2;felt2)"},{"c":"H3","f":"Hány órát hiányoztak összesen az angolos fiúk?","m":"=SZUMHATÖBB(E2:E26;C2:C26;\"angol\";B2:B26;\"fiú\")","s":"Elöl áll, amit összeadsz."},{"c":"H4","f":"Hány németes lány van?","m":"=DARABHATÖBB(C2:C26;\"német\";B2:B26;\"lány\")","s":"Mint az első, más feltétellel."},{"c":"H5","f":"Hány órát hiányoztak összesen a németes lányok?","m":"=SZUMHATÖBB(E2:E26;C2:C26;\"német\";B2:B26;\"lány\")","s":"SZUMHATÖBB"},{"c":"H6","f":"Hányan hiányoztak többet, mint a H11 cellában lévő határ?","m":"=DARABTELI(E2:E26;\">\"&H11)","s":"A relációs jel idézőjelben, hozzá & jellel a H11."},{"c":"H7","f":"Mennyi az angolosok jegyátlaga?","m":"=ÁTLAGHA(C2:C26;\"angol\";D2:D26)","s":"ÁTLAGHA(hol;mit;mit átlagolok)"},{"c":"H8","f":"Mennyi a németesek jegyátlaga?","m":"=ÁTLAGHA(C2:C26;\"német\";D2:D26)","s":"ÁTLAGHA"},{"c":"H9","f":"Írja ki képlet: \"angolosok\" vagy \"németesek\"!","m":"=HA(H7>H8;\"angolosok\";\"németesek\")","s":"HA a két átlaggal"}]}
};
