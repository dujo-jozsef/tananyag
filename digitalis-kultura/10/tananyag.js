window.TANANYAG = {
 "ev": 10,
 "cim": "Digitális kultúra 10. évfolyam",
 "leiras": "Függvények, típusalgoritmusok, saját honlap és az adatbázisok alapjai. Olvasd el, próbáld ki, oldd meg!",
 "fejezetek": [
  {
   "cim": "Táblázatkezelés más tantárgyakban",
   "leckek": [
    {
     "id": "azeurpaiuniadatai7-8",
     "cim": "Az Európai Unió adatai",
     "o": "7–8",
     "cel": [
      "valódi statisztikát elemzel képletekkel",
      "megkeresed, melyik országhoz tartozik a legnagyobb érték",
      "feltételekkel csoportokat hasonlítasz össze"
     ],
     "b": [
      {
       "t": "p",
       "s": "Az eu.xlsx fájl 27 tagállam adatait tartalmazza: belépés éve, terület (ezer km²), népesség (millió fő), GDP (milliárd €), várható élettartam, főváros. A nyers számok még nem válaszok: **arányokat** kell képezni."
      },
      {
       "t": "h",
       "s": "Mértékegységek"
      },
      {
       "t": "p",
       "s": "Népsűrűség = népesség / terület. Csakhogy a népesség **millióban**, a terület **ezerben** van. Millió / ezer = ezer, ezért szorozni kell 1000-rel:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=D2/C2*1000"
      },
      {
       "t": "p",
       "s": "Az egy főre jutó GDP: milliárd / millió = ezer, tehát `=F2/D2*1000`."
      },
      {
       "t": "h",
       "s": "Melyik országé a legnagyobb?"
      },
      {
       "t": "p",
       "s": "A `=MAX(F2:F28)` csak a számot adja. Az országhoz visszafelé kell keresni:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=INDEX(A2:A28;HOL.VAN(MAX(F2:F28);F2:F28;0))"
      },
      {
       "t": "p",
       "s": "Belülről kifelé olvasd: legnagyobb GDP → hányadik sorban van → az a sor melyik ország."
      },
      {
       "t": "hiba",
       "s": "Az uniós népsűrűség **nem** a népsűrűségek átlaga! Az összes népességet kell osztani az összes területtel, különben az apró Málta ugyanannyit számít, mint Németország."
      },
      {
       "t": "h",
       "s": "Hol tart Magyarország?"
      },
      {
       "t": "p",
       "s": "Hány uniós ország nagyobb nálunk? A 19. sorban vagyunk, ezért:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Képlet"
        ],
        [
         "nagyobb a területe",
         "`=DARABTELI(C2:C28;\">\"&C19)`"
        ],
        [
         "területe és népessége is",
         "`=DARABHATÖBB(C2:C28;\">\"&C19;D2:D28;\">\"&D19)`"
        ],
        [
         "területe, népessége, GDP-je is",
         "`=DARABHATÖBB(C2:C28;\">\"&C19;D2:D28;\">\"&D19;F2:F28;\">\"&F19)`"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A relációs jel idézőjelben áll, a cellát `&` fűzi hozzá. Ha a C19-et is az idézőjelbe írod, a gép a „C19” szöveget keresi!"
      },
      {
       "t": "h",
       "s": "Alapítók és később csatlakozók"
      },
      {
       "t": "p",
       "s": "Egy **csoport** egy főre jutó GDP-je: a csoport összes GDP-je osztva a csoport összes népességével."
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=SZUMHATÖBB(F2:F28;B2:B28;\"alapító\")/SZUMHATÖBB(D2:D28;B2:B28;\"alapító\")*1000\n=SZUMHATÖBB(F2:F28;B2:B28;\">2000\")/SZUMHATÖBB(D2:D28;B2:B28;\">2000\")*1000"
      },
      {
       "t": "h",
       "s": "Van-e kapcsolat két adat között?"
      },
      {
       "t": "p",
       "s": "Összefügg a jólét és a várható élettartam? Rajzolj **pontdiagramot**: vízszintesen az egy főre jutó GDP, függőlegesen az élettartam, minden pont egy ország. Ha a pontok egy emelkedő sáv köré gyűlnek, van kapcsolat. A trendvonal ezt láthatóvá teszi."
      },
      {
       "t": "hiba",
       "s": "Az együttjárás **nem bizonyít okot**! A fagylalteladás és a napszúrás is együtt nő: mindkettőt a hőség okozza."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "eu"
      }
     ],
     "gy": [
      {
       "f": "Nyisd meg az eu.xlsx fájlt! Mennyi az EU területe, népessége és népsűrűsége?",
       "m": [
        {
         "t": "p",
         "s": "`=SZUM(C2:C28)` → kb. **4132 ezer km²**; `=SZUM(D2:D28)` → kb. **446,5 millió fő**; a hányados · 1000 → kb. **108 fő/km²**."
        }
       ],
       "fo": [
        {
         "u": "10/tablazatkezeles/eu.xlsx",
         "n": "eu.xlsx",
         "m": 19346
        }
       ]
      },
      {
       "f": "Melyik a legsűrűbben lakott ország, és mennyi az értéke?",
       "m": [
        {
         "t": "p",
         "s": "`=INDEX(A2:A28;HOL.VAN(MAX(E2:E28);E2:E28;0))` → **Málta**, kb. 1538 fő/km²."
        }
       ]
      },
      {
       "f": "Hány ország lépett be 2004-ben? Milyen függvény kell?",
       "m": [
        {
         "t": "p",
         "s": "`=DARABTELI(B2:B28;2004)`. Az alapítóknál szöveg áll („alapító”), őket ez helyesen kihagyja."
        }
       ]
      },
      {
       "f": "Tegyél „+” jelet azokhoz az országokhoz, ahol az egy főre jutó GDP az uniós átlag fölött van!",
       "m": [
        {
         "t": "p",
         "s": "Az uniós átlag egy cellában, például M15: `=SZUM(F2:F28)/SZUM(D2:D28)*1000`. Az ország sorában: `=HA(G2>$M$15;\"+\";\"-\")`, lemásolva."
        }
       ]
      },
      {
       "f": "Melyik ország fővárosa a legnépesebb? Írj képletet, ha a főváros lakossága az I oszlopban van!",
       "m": [
        {
         "t": "p",
         "s": "`=INDEX(A2:A28;HOL.VAN(MAX(I2:I28);I2:I28;0))`. Ellenőrizd a fejlécet: a lakosság és a főváros neve két külön oszlop."
        }
       ]
      },
      {
       "f": "Hányan élnek az átlag feletti GDP-jű országokban?",
       "m": [
        {
         "t": "p",
         "s": "`=SZUMHATÖBB(D2:D28;G2:G28;\">\"&M15)`, eredménye millió fő. Itt az összegzett oszlop (D) és a feltétel oszlopa (G) különböző."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Írj képletet az F2:F28 tartomány legnagyobb értékére!",
       "v": [
        "=MAX(F2:F28)"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért szorzunk 1000-rel a népsűrűségnél?",
       "v": [
        "mert millió/ezer = ezer",
        "mert km²-ből m² lesz",
        "hogy szebb szám legyen",
        "mert ezrelék kell"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a HOL.VAN(...;0) utolsó paramétere?",
       "v": [
        "pontos egyezést ír elő",
        "az első oszlopot jelenti",
        "nullát ír ki",
        "kerekít"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik ország GDP-je a legnagyobb a táblázatban?",
       "v": [
        "Németország",
        "Málta",
        "Franciaország",
        "Ausztria"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért nem a `\">C19\"` a helyes feltétel?",
       "v": [
        "mert a C19-et szövegként venné",
        "mert fordítva kell",
        "mert túl rövid",
        "mert $ kell bele"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Együtt nő a jólét és az élettartam. Mit mondhatsz biztosan?",
       "v": [
        "hogy együtt járnak, de az okot ez még nem bizonyítja",
        "hogy a pénz okozza",
        "hogy véletlen",
        "semmit nem lehet ábrázolni"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "GDP",
       "m": "bruttó hazai termék: egy ország egy év alatt előállított javainak értéke"
      },
      {
       "f": "népsűrűség",
       "m": "egy négyzetkilométerre jutó lakosok száma"
      },
      {
       "f": "korreláció",
       "m": "két mennyiség együttjárása, amely önmagában nem bizonyít ok-okozatot"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "10/tablazatkezeles/eu.xlsx",
         "n": "eu.xlsx",
         "m": 19346
        }
       ]
      }
     ]
    },
    {
     "id": "egyenleteksferdehajts9-12",
     "cim": "Egyenletek és ferde hajítás",
     "o": "9–12",
     "cel": [
      "megoldasz másodfokú egyenletet képletekkel",
      "értéktáblából és grafikonból közelítő gyököt olvasol le",
      "mozgást modellezel kis időlépésekkel",
      "hibakezelő képletet írsz, célértéket kerestetsz, és légellenállást modellezel"
     ],
     "b": [
      {
       "t": "h",
       "s": "Másodfokú egyenlet"
      },
      {
       "t": "p",
       "s": "Az ax² + bx + c = 0 megoldásainak számát a **diszkrimináns** dönti el: D = b² − 4ac."
      },
      {
       "t": "abra",
       "s": "masodfok"
      },
      {
       "t": "p",
       "s": "Ha A2, B2, C2 az együtthatók, akkor D2: `=B2*B2-4*A2*C2`, és az első gyök:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=HA(D2<0;\"nincs megoldás\";(-B2-GYÖK(D2))/(2*A2))"
      },
      {
       "t": "hiba",
       "s": "A `/2*A2` hibás: a gép előbb oszt, aztán szoroz. A nevezőt tedd zárójelbe!"
      },
      {
       "t": "h",
       "s": "Amire nincs képleted: közelítés"
      },
      {
       "t": "p",
       "s": "Harmadfokú egyenletnél készíts értéktáblát, és figyeld, hol **vált előjelet** az eredmény. A −0,5x³ + 0,8x² − 0,6x + 1 = 0 esetén x = 1,6-nál 0,04 (pozitív), 1,8-nál −0,40 (negatív): a gyök a kettő között van. Ott finomabb lépésközzel folytatod."
      },
      {
       "t": "h",
       "s": "Ferde hajítás"
      },
      {
       "t": "p",
       "s": "A labda egyszerre két mozgást végez. Vízszintesen állandó a sebessége, függőlegesen a gravitáció másodpercenként 9,81 m/s-mal csökkenti."
      },
      {
       "t": "abra",
       "s": "hajitas"
      },
      {
       "t": "p",
       "s": "Táblázatban kis Δt lépésekkel számolunk: új sebesség = régi − g·Δt, új hely = régi + átlagsebesség·Δt. A Δt egy cellában van, `$B$2` hivatkozással, így egy helyen állítható."
      },
      {
       "t": "h",
       "s": "Ha nincs megoldás: HAHIBA"
      },
      {
       "t": "p",
       "s": "Negatív diszkriminánsnál a GYÖK hibát ad. A HAHIBA ilyenkor mást ír ki:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=HAHIBA((-B2+GYÖK(D2))/(2*A2);\"Nincs valós megoldás!\")"
      },
      {
       "t": "p",
       "s": "Kényelmes, de **minden** hibát eltakar, az elgépelést is. Ezért előbb nélküle próbáld ki a képletet!"
      },
      {
       "t": "h",
       "s": "Célértékkeresés"
      },
      {
       "t": "p",
       "s": "Adatok > Lehetőségelemzés > **Célértékkeresés**. Három dolgot kérdez:"
      },
      {
       "t": "ol",
       "s": [
        "Célcella: ahol a függvényérték van (B2).",
        "Célérték: 0.",
        "Módosuló cella: ahol az x van (B1)."
       ]
      },
      {
       "t": "p",
       "s": "A gép módszeresen próbálgat, és x ≈ **1,6209**-nél áll meg. Csak **egy** gyököt talál: több gyöknél más kezdőértékről indítsd újra."
      },
      {
       "t": "p",
       "s": "Ugyanez programmal, felezéssel. Mindig azt a felet tartjuk meg, ahol előjelváltás van:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def f(x):\n    return -0.5*x**3 + 0.8*x**2 - 0.6*x + 1\n\nbal = 1.6\njobb = 1.8\nwhile jobb - bal > 0.00001:\n    közép = (bal + jobb) / 2\n    if f(bal) * f(közép) <= 0:\n        jobb = közép\n    else:\n        bal = közép\nprint(round(bal, 4))"
      },
      {
       "t": "h",
       "s": "A ferde hajítás táblázata"
      },
      {
       "t": "p",
       "s": "B1: g, B2: Δt, B3: a légellenállás együtthatója (k). A 6. sor a kezdet: vx = 6, vy = 8, x = 0, y = 0."
      },
      {
       "t": "tab",
       "s": [
        [
         "Cella",
         "Mit számol?",
         "Képlet"
        ],
        [
         "B7",
         "vízszintes sebesség",
         "`=B6`"
        ],
        [
         "C7",
         "függőleges sebesség",
         "`=C6-$B$1*$B$2`"
        ],
        [
         "D7",
         "x hely",
         "`=D6+(B6+B7)/2*$B$2`"
        ],
        [
         "E7",
         "y hely",
         "`=E6+(C6+C7)/2*$B$2`"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A `(B6+B7)/2` az **átlagsebesség** az időszakban. Az x és y oszlopból pontdiagramot rajzolsz: ez a pálya."
      },
      {
       "t": "h",
       "s": "Légellenállás"
      },
      {
       "t": "p",
       "s": "Kis sebességnél a fékezés arányos a sebességgel:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "B7: =B6-$B$3*B6*$B$2\nC7: =C6-$B$1*$B$2-$B$3*C6*$B$2"
      },
      {
       "t": "p",
       "s": "A pálya aszimmetrikus lesz: meredekebben esik, mint ahogy emelkedett, és közelebb ér földet."
      },
      {
       "t": "tipp",
       "s": "A táblázat a föld alatt is tovább számol. Megállítás: ha az új y negatív lenne, legyen 0: `=MAX(0;E6+(C6+C7)/2*$B$2)`."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "masodfok"
      },
      {
       "t": "racs",
       "s": "hajitas"
      }
     ],
     "gy": [
      {
       "f": "Oldd meg: x² − 5x + 6 = 0!",
       "m": [
        {
         "t": "p",
         "s": "D = 25 − 24 = 1. x₁ = (5 − 1)/2 = **2**, x₂ = (5 + 1)/2 = **3**."
        }
       ]
      },
      {
       "f": "Melyik szögnél repül legmesszebb a labda azonos sebességgel? Próbáld ki az ábrán!",
       "m": [
        {
         "t": "p",
         "s": "**45°**-nál. A 30° és a 60° ugyanolyan messze visz, csak 60°-nál magasabbra száll."
        }
       ]
      },
      {
       "f": "Számítsd ki Pythonnal is, közelítő lépésekkel!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "import math\nv, szög, dt = 20, 45, 0.001\nvx = v * math.cos(math.radians(szög))\nvy = v * math.sin(math.radians(szög))\nx = y = 0\nwhile y >= 0:\n    x += vx * dt\n    új_vy = vy - 9.81 * dt\n    y += (vy + új_vy) / 2 * dt\n    vy = új_vy\nprint(round(x, 1), 'm')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "import math\n",
        "t": [
         {
          "ki": [
           40.8
          ]
         }
        ],
        "n": "20 m/s, 45 fok. Írd ki a távolságot egy tizedesre kerekítve!"
       }
      },
      {
       "f": "Hogyan írja ki a táblázat, hogy 0, 1 vagy 2 megoldás van?",
       "m": [
        {
         "t": "p",
         "s": "`=HA(D2<0;\"nincs\";HA(D2=0;\"egy\";\"kettő\"))` – egymásba ágyazott HA. Szövegként adjon választ, ne üres cellát, így látszik, hogy a gép lefutott."
        }
       ]
      },
      {
       "f": "Hogyan mozog a labda a Holdon (g = 1,64) és ott, ahol g = 0? Mit írsz át?",
       "m": [
        {
         "t": "p",
         "s": "Egyetlen cellát, a B1-et. A Holdon ugyanaz a dobás 9,81 : 1,64 ≈ **6-szor** olyan messzire visz. Ha g = 0, a pálya **egyenes**, a labda sosem esik vissza."
        }
       ]
      },
      {
       "f": "Oldd meg célértékkereséssel vagy programmal: x³ = 20!",
       "m": [
        {
         "t": "p",
         "s": "Az f(x) = x³ − 20 függvény gyöke. A 2³ = 8 és a 3³ = 27 között van."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "bal = 2\njobb = 3\nwhile jobb - bal > 0.0001:\n    közép = (bal + jobb) / 2\n    if közép**3 > 20:\n        jobb = közép\n    else:\n        bal = közép\nprint(round(bal, 2))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           2.71
          ]
         }
        ],
        "n": "Két tizedesre kerekítve írd ki!"
       }
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Mennyi a diszkrimináns, ha a = 1, b = 4, c = 4?",
       "v": [
        "0"
       ],
       "m": "16 − 16 = 0, ezért egy megoldás van."
      },
      {
       "t": "v",
       "k": "D < 0. Hány valós megoldás van?",
       "v": [
        "nincs",
        "egy",
        "kettő",
        "végtelen sok"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miről látszik, hogy két x érték között gyök van?",
       "v": [
        "előjelet vált a függvényérték",
        "mindkettő pozitív",
        "egyenlők",
        "nagyon nagyok"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Milyen irányú sebesség állandó a hajításnál?",
       "v": [
        "a vízszintes",
        "a függőleges",
        "mindkettő",
        "egyik sem"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit tesz a HAHIBA függvény?",
       "v": [
        "hiba esetén a megadott értéket írja ki",
        "kijavítja a képletet",
        "megkeresi a hibás cellát",
        "pirosra színez"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Célértékkeresésnél mi a módosuló cella?",
       "v": [
        "ahol a változó (x) van",
        "ahol a képlet van",
        "ahol a 0 van",
        "bármelyik üres cella"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Kisebb Δt esetén milyen a modell?",
       "v": [
        "pontosabb, de több sorból áll",
        "pontatlanabb",
        "ugyanolyan",
        "gyorsabban elfogy"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "diszkrimináns",
       "m": "b² − 4ac, a megoldások számát mutatja meg"
      },
      {
       "f": "közelítő megoldás",
       "m": "a pontos érték tetszőlegesen kis hibával megadott becslése"
      },
      {
       "f": "célértékkeresés",
       "m": "a program megkeresi azt a bemenő értéket, amelynél a képlet a kívánt eredményt adja"
      },
      {
       "f": "HAHIBA",
       "m": "hibaértéket adó képlet helyett megadott értéket kiíró függvény"
      },
      {
       "f": "modell",
       "m": "a valóság egyszerűsített mása, amelyen kísérletezni lehet"
      }
     ]
    },
    {
     "id": "betgyakorisgskdtrs13-14",
     "cim": "Betűgyakoriság és kódtörés",
     "o": "13–14",
     "cel": [
      "megszámolod a betűket egy hosszú szövegben",
      "megérted, miért törhető fel az egyszerű betűcsere",
      "kódtáblával titkosítasz a táblázatkezelőben"
     ],
     "b": [
      {
       "t": "p",
       "s": "Ha minden betűt mindig ugyanarra cserélsz, az üzenet olvashatatlannak tűnik. A 26 betűs ábécé 26! ≈ 4 · 10²⁶ kulcsot ad, ezt végigpróbálni reménytelen. Mégis feltörhető, mert **a betűk gyakorisága megmarad**."
      },
      {
       "t": "abra",
       "s": "betuk"
      },
      {
       "t": "p",
       "s": "A legyjo.txt (Móricz: Légy jó mindhalálig, ékezet nélkül) kb. 405 ezer betűjéből ezek a leggyakoribbak:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Betű",
         "e",
         "a",
         "t",
         "o",
         "n",
         "s",
         "l"
        ],
        [
         "arány",
         "12,5%",
         "12,3%",
         "8,9%",
         "7,2%",
         "6,4%",
         "5,9%",
         "5,6%"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Hogyan törjük fel?"
      },
      {
       "t": "ol",
       "s": [
        "Megszámoljuk a titkos szöveg betűit: `=DARABTELI(A:A;\"e\")`.",
        "Csökkenő sorrendbe rendezzük a gyakoriságot.",
        "A leggyakoribb jel valószínűleg e vagy a.",
        "Próbálkozunk, rövid szavakat és ismétlődő mintákat keresünk, javítunk."
       ]
      },
      {
       "t": "p",
       "s": "Ugyanez Pythonnal:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szöveg = 'ide masolj be barmilyen hosszabb szoveget es nezd meg a gyakorisagot'\nfor betű in 'abcdefghijklmnopqrstuvwxyz':\n    db = szöveg.count(betű)\n    if db > 0:\n        print(betű, db, '#' * db)"
      },
      {
       "t": "tipp",
       "s": "Rövid üzenetnél a statisztika becsap. Minél hosszabb a titkos szöveg, annál könnyebb feltörni."
      },
      {
       "t": "h",
       "s": "Kódtábla INDEX–HOL.VAN párossal"
      },
      {
       "t": "p",
       "s": "D2:D27 az ábécé, G2:G27 a titkos megfelelők, A2-től lefelé a szöveg, **soronként egy betű**. B2, végig lemásolva:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=INDEX($G$2:$G$27;HOL.VAN(A2;$D$2:$D$27;0))"
      },
      {
       "t": "p",
       "s": "Visszafejtéskor csak a két oszlopot cseréled meg. Gyakoriság 1000 betűre: `=E2/SZUM($E$2:$E$27)*1000` – így különböző hosszúságú szövegek is összevethetők."
      },
      {
       "t": "h",
       "s": "Betűcsoportok: a kódtörő trükkje"
      },
      {
       "t": "p",
       "s": "A gyakoriság csak a kezdet. Ha már sejted az E betűt, nézd meg, mivel áll együtt! Magyarban gyakori az **EGY**, a kettős betű (**SZ, GY, TT, LL**), és az A meg AZ külön szóként. Ha a titkos szövegben sokszor látod: SHQ, és S = E, akkor valószínűleg H = G és Q = Y."
      },
      {
       "t": "p",
       "s": "A módszert már a 9–11. században ismerték arab tudósok, köztük al-Kindi."
      },
      {
       "t": "h",
       "s": "Jobb védelem"
      },
      {
       "t": "p",
       "s": "Ha a kulcs betűnként változik (például a KUTYA szó szerint más-más eltolás), a gyakoriság elmosódik. Ez a Vigenère-módszer, amely évszázadokig feltörhetetlennek számított. A mai titkosítások már nem betűket, hanem hosszú bitsorozatokat kevernek."
      }
     ],
     "gy": [
      {
       "f": "Törd fel: „d nxwbd xjdw”! (Eltolás 3-mal.)",
       "m": [
        {
         "t": "p",
         "s": "Minden betűt 3-mal visszalépünk: d→a, n→k, x→u, w→t, b→y; x→u, j→g, w→t. Eredmény: **„a kutya ugat”**."
        }
       ]
      },
      {
       "f": "Írj Python-programot, amely tetszőleges eltolással kódol!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def kódol(szöveg, k):\n    eredmény = ''\n    for b in szöveg:\n        if 'a' <= b <= 'z':\n            b = chr((ord(b) - ord('a') + k) % 26 + ord('a'))\n        eredmény += b\n    return eredmény\n\ntitok = kódol('a kutya ugat', 3)\nprint(titok)\nprint(kódol(titok, -3))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def kódol(szöveg, k):\n    ",
        "t": [
         {
          "ki": [
           "d nxwbd xjdw"
          ],
          "hiv": "print(kódol('a kutya ugat', 3))"
         },
         {
          "ki": [
           "abc"
          ],
          "hiv": "print(kódol('xyz', 3))"
         },
         {
          "ki": [
           "a kutya"
          ],
          "hiv": "print(kódol('d nxwbd', -3))"
         }
        ],
        "n": "A függvény neve: kódol(szöveg, k). A nem betű karakterek maradjanak változatlanok!"
       }
      },
      {
       "f": "Írd át Pythonban: A↔Z, B↔Y, C↔X… (atbas-kód)! Hogyan fejted vissza?",
       "m": [
        {
         "t": "p",
         "s": "Ugyanazzal a függvénnyel: kétszer alkalmazva az eredetit kapod."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "def atbas(szöveg):\n    eredmény = ''\n    for b in szöveg:\n        if 'a' <= b <= 'z':\n            b = chr(ord('a') + ord('z') - ord(b))\n        eredmény += b\n    return eredmény\n\ntitok = atbas('az idő pénz')\nprint(titok)\nprint(atbas(titok))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def atbas(szöveg):\n    ",
        "t": [
         {
          "ki": [
           "zyx cba"
          ],
          "hiv": "print(atbas('abc xyz'))"
         },
         {
          "ki": [
           "kutya"
          ],
          "hiv": "print(atbas(atbas('kutya')))"
         }
        ],
        "n": "A függvény neve: atbas(szöveg). Csak a kis angol betűket cseréld!"
       }
      },
      {
       "f": "Készítsd elő a Gavallérok szövegét elemzéshez! Mi a sorrend?",
       "m": [
        {
         "t": "p",
         "s": "1) Letöltés a mek.oszk.hu oldalról (txt). 2) Kisbetűsítés. 3) Ékezetek cseréje (á→a, ő→o…). 4) Minden más jel törlése. 5) Betűnként új sor. Kézi cserével is megy, de Pythonban a 4. lépés egyetlen feltétel: `if 'a' <= b <= 'z'`."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért törhető fel a betűcsere?",
       "v": [
        "a betűk gyakorisága megmarad",
        "mert kevés kulcsa van",
        "mert rövid a kulcs neve",
        "mert nem használ számokat"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Milyen szöveget könnyebb így feltörni?",
       "v": [
        "hosszút",
        "rövidet",
        "egy szót",
        "mindegy"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a `% 26` a programban?",
       "v": [
        "a z után visszaugrik az a-ra",
        "26 betűt töröl",
        "százalékot számol",
        "nagybetűt csinál"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "A titkos szövegben az X a leggyakoribb. Mi lehet az eredeti, ha magyar a szöveg?",
       "v": [
        "e vagy a",
        "x",
        "z",
        "q"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért erősebb, ha a kulcs betűnként más eltolást ad?",
       "v": [
        "elmosódik a betűgyakoriság",
        "rövidebb lesz a szöveg",
        "kevesebb kulcs van",
        "gyorsabb"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "betűgyakoriság",
       "m": "egy betű előfordulásának aránya a szövegben"
      },
      {
       "f": "helyettesítéses titkosítás",
       "m": "minden betűt egy másik, rögzített betűre cserélő eljárás"
      },
      {
       "f": "kódtábla",
       "m": "megadja, melyik betűt melyikre cseréljük a titkosításkor"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "10/tablazatkezeles/legyjo.txt",
         "n": "legyjo.txt",
         "m": 1216767
        },
        {
         "u": "10/tablazatkezeles/titkos.txt",
         "n": "titkos.txt",
         "m": 646239
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "cim": "Online kommunikáció",
   "leckek": [
    {
     "id": "digitlislbnyomsviselkeds15-18",
     "cim": "Digitális lábnyom és viselkedés",
     "o": "15–18",
     "cel": [
      "tudod, milyen nyomot hagysz a neten, és csökkented",
      "felismered az online bántalmazást, és tudod, mit tegyél",
      "ismered a netikettet, és megkülönbözteted a zaklatás formáit"
     ],
     "b": [
      {
       "t": "p",
       "s": "Minden, amit közzéteszel, és minden, amit rólad rögzítenek, a **digitális lábnyomod**."
      },
      {
       "t": "ul",
       "s": [
        "**Aktív:** amit te teszel közzé: poszt, komment, kép.",
        "**Passzív:** ami magától keletkezik: keresések, helyadat, meglátogatott oldalak."
       ]
      },
      {
       "t": "p",
       "s": "A **süti** (cookie) kis adatfájl, amelyet a webhely a böngésződben tárol. Megjegyzi például a kosaradat, de követhet is több oldalon át."
      },
      {
       "t": "h",
       "s": "Csökkentsd a lábnyomod"
      },
      {
       "t": "ul",
       "s": [
        "Nézz utána magadnak a keresőben!",
        "Állítsd a profilod zártra, a régi fiókokat töröld.",
        "Csak a szükséges sütiket fogadd el.",
        "Közzététel előtt kérdezd meg: kiraknám ezt az iskola faliújságjára?"
       ]
      },
      {
       "t": "h",
       "s": "Online bántalmazás"
      },
      {
       "t": "tab",
       "s": [
        [
         "Forma",
         "Mit jelent?"
        ],
        [
         "flaming",
         "sértő, indulatos üzenetváltás"
        ],
        [
         "kirekesztés",
         "valakit szándékosan kihagynak a csoportból"
        ],
        [
         "kibeszélés, titok kiteregetése",
         "magánüzenet, kép továbbadása"
        ],
        [
         "megszemélyesítés",
         "a nevében írnak"
        ],
        [
         "cyberstalking",
         "kitartó online zaklatás, követés"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Ha téged bántanak:** ne válaszolj, mentsd el képernyőképen, tiltsd le, jelentsd, és szólj felnőttnek. Magyarországon a Kék Vonal gyermekeknek szóló száma: 116-111. **Ha látod:** ne lájkold, ne oszd tovább, állj mellé."
      },
      {
       "t": "tipp",
       "s": "Az online eszközök a fogyatékkal élőknek óriási segítséget adnak: felolvasás, feliratozás, hangvezérlés."
      },
      {
       "t": "h",
       "s": "Netikett: az online illemtan"
      },
      {
       "t": "ul",
       "s": [
        "Köszönj, szólítsd meg, akinek írsz, és köszönj el.",
        "A CSUPA NAGYBETŰ kiabálás.",
        "Ne írj olyat, amit szemtől szembe nem mondanál.",
        "Mielőtt kérdezel, nézd meg, nem válaszolták-e már meg.",
        "Csoportban maradj a témánál; privát ügyet privátban intézz.",
        "Más képét, üzenetét csak engedéllyel add tovább.",
        "Az irónia írásban könnyen félremegy: nincs hanghordozás."
       ]
      },
      {
       "t": "p",
       "s": "Van, amit **törvény** is tilt: becsületsértés, személyes adat jogosulatlan közzététele, szerzői jog megsértése, zaklatás. Az „online volt” nem mentség."
      },
      {
       "t": "h",
       "s": "A nyolc forma, amelyet a könyv említ"
      },
      {
       "t": "tab",
       "s": [
        [
         "Név",
         "Leírás"
        ],
        [
         "zaklatás",
         "visszatérő sértő üzenetek"
        ],
        [
         "lejáratás",
         "hamis hír, kép, hogy rossz színben tüntesse fel"
        ],
        [
         "befeketítés",
         "pletykák terjesztése"
        ],
        [
         "lángháború",
         "dühös, trágár vita nyilvánosan"
        ],
        [
         "kibeszélés",
         "titkok megosztása"
        ],
        [
         "becsapás",
         "titok, kép kicsalása, majd megosztása"
        ],
        [
         "kiközösítés",
         "kizárás a csoportból"
        ],
        [
         "identitáslopás",
         "írás a másik nevében"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Miért más, mint a folyosón?"
      },
      {
       "t": "p",
       "s": "**Nincs menekvés:** otthon, este is elér. **Nagy a közönség**, és a tartalom évekig megmarad. **Névtelenül bátrabbak** az emberek, és nem látják, hogy a másik sír. Ezért kell írásban óvatosabbnak lenni, és ezért számít annyit, ha valaki a sértett mellé áll."
      },
      {
       "t": "h",
       "s": "Tíz perc biztonsági takarítás"
      },
      {
       "t": "ol",
       "s": [
        "Ki láthatja a bejegyzéseimet, a barátlistámat, a telefonszámomat?",
        "Ki jelölhet be képen? Kell-e hozzá jóváhagyás?",
        "Milyen alkalmazásokat engedtem be a fiókommal?",
        "Hol vagyok most is belépve? (Más gépek kijelentkeztetése)",
        "Régi, felejthető képek törlése.",
        "Kétlépcsős belépés bekapcsolva?"
       ]
      }
     ],
     "gy": [
      {
       "f": "Egy osztálytársad kínos képe terjed a csoportban. Mit teszel, lépésenként?",
       "m": [
        {
         "t": "p",
         "s": "Nem továbbítom, és kérem a többiektől is a törlést. Írok neki privátban, hogy mellette állok. Képernyőképet mentek a feltöltőről, jelentem a bejegyzést, és szólunk egy tanárnak vagy szülőnek."
        }
       ]
      },
      {
       "f": "Sorolj fel két-két aktív és passzív nyomot a mai napodból!",
       "m": [
        {
         "t": "p",
         "s": "Például aktív: üzenet a csoportban, kedvelés. Passzív: a térkép rögzítette az útvonalam, a videóoldal megjegyezte, mit néztem."
        }
       ]
      },
      {
       "f": "Melyik formáról van szó? a) Csaba nevében létrehoznak egy profilt, és onnan írnak. b) Lili egyedül nem kap meghívót az osztálycsoportba. c) Rávesznek valakit egy ciki kép küldésére, majd megosztják.",
       "m": [
        {
         "t": "p",
         "s": "a) identitáslopás, b) kiközösítés, c) becsapás. Mindhárom jelenthető, a képernyőkép bizonyíték."
        }
       ]
      },
      {
       "f": "Milyen beállítással könnyítenéd meg egy gyengénlátó és egy siket ismerősöd online beszélgetését?",
       "m": [
        {
         "t": "p",
         "s": "Gyengénlátó: nagyobb betű, nagy kontraszt, felolvasó, hangüzenet a szöveg helyett, képekhez rövid leírás. Siket: videóhívásnál élő feliratozás, írott összefoglaló, hangüzenet helyett szöveg, jó megvilágítás a szájról olvasáshoz."
        }
       ]
      },
      {
       "f": "Írd át udvariasan: „MIÉRT NEM KÜLDTED MÁR EL A HÁZIT???”",
       "m": [
        {
         "t": "p",
         "s": "„Szia! Megvan már a közös házi rád eső része? Holnap délig kellene összeraknom. Ha elakadtál, segítek.” Kérdés, határidő, segítség: ugyanaz a cél, támadás nélkül."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik passzív lábnyom?",
       "v": [
        "a keresési előzmény",
        "egy komment",
        "egy feltöltött kép",
        "egy blogbejegyzés"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a süti?",
       "v": [
        "a böngészőben tárolt kis adatfájl",
        "vírus",
        "tömörített kép",
        "reklám hangja"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az első jó lépés bántó üzenet után?",
       "v": [
        "elmentem bizonyítékként",
        "visszaírok valami rosszabbat",
        "törlök mindent szó nélkül",
        "továbbküldöm másoknak"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a csupa nagybetűs üzenet?",
       "v": [
        "kiabálást",
        "fontosságot, tehát ajánlott",
        "idézetet",
        "rejtett szöveget"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért könnyebb online megbántani valakit?",
       "v": [
        "nem látjuk az érzelmeit, és névtelennek hisszük magunkat",
        "mert gyorsabb a net",
        "mert ott szabad",
        "mert nem marad nyoma"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "digitális lábnyom",
       "m": "az online tevékenységünk után maradó adatok összessége"
      },
      {
       "f": "süti (cookie)",
       "m": "a webhely által a böngészőben tárolt kis adatfájl"
      },
      {
       "f": "cyberbullying",
       "m": "online térben végzett, ismétlődő bántalmazás"
      },
      {
       "f": "netikett",
       "m": "az online kommunikáció illemszabályai"
      },
      {
       "f": "identitáslopás",
       "m": "valaki más nevében, személyazonosságával való visszaélés"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "10/online_kommunikacio/kiegészítés.txt",
         "n": "kiegészítés.txt",
         "m": 325
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "cim": "Publikálás tartalomkezelővel",
   "leckek": [
    {
     "id": "honlapcmsseltervezsskszt19-34",
     "cim": "Honlap CMS-sel: tervezés és készítés",
     "o": "19–34",
     "cel": [
      "tudod, mi a statikus és a dinamikus honlap, és mi a CMS",
      "megtervezed és elkészíted a saját honlapodat",
      "felismered a jó honlapszerkezetet, és CSS-sel bővíted a sablont"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Statikus** oldal: kész HTML-fájl, mindenkinek ugyanaz. **Dinamikus:** a szerver a kéréskor állítja össze adatbázisból, például hírek, hozzászólások."
      },
      {
       "t": "p",
       "s": "A **CMS** (Content Management System, tartalomkezelő rendszer) programozás nélkül enged honlapot szerkeszteni. Két út van: saját szerverre telepíted (WordPress, Drupal, Joomla), vagy kész online szolgáltatást használsz (Google Sites, Webnode)."
      },
      {
       "t": "tab",
       "s": [
        [
         "Funkció",
         "Mit jelent?"
        ],
        [
         "sablon (téma)",
         "kész kinézet, a tartalomtól függetlenül cserélhető"
        ],
        [
         "bővítmény",
         "új képesség, például galéria"
        ],
        [
         "jogosultság",
         "szerző ír, szerkesztő jóváhagy, adminisztrátor mindent tehet"
        ],
        [
         "munkafolyamat",
         "vázlat → ellenőrzés → közzététel"
        ],
        [
         "verziókezelés",
         "korábbi változat visszaállítható"
        ],
        [
         "többnyelvűség",
         "ugyanaz az oldal több nyelven"
        ]
       ]
      },
      {
       "t": "h",
       "s": "A nyolc lépés"
      },
      {
       "t": "ol",
       "s": [
        "**Tartalom és szerkezet:** gyűjtsd össze a szöveget, képet, és rajzold le a menüt.",
        "**Regisztráció** (iskolai fiókkal, ha lehet).",
        "**Új webhely**, név megadása.",
        "**Téma** kiválasztása.",
        "**Oldalak** létrehozása, legfeljebb két menüszint.",
        "**Feltöltés**, elrendezés, előnézet.",
        "**Közzététel.**",
        "**Tesztelés** telefonon és másik böngészőben, majd javítás."
       ]
      },
      {
       "t": "h",
       "s": "Webre másképp írunk"
      },
      {
       "t": "p",
       "s": "Az olvasó pásztáz. Rövid bekezdés, beszédes alcím, felsorolás, és a lényeg az elején."
      },
      {
       "t": "h",
       "s": "Beágyazás"
      },
      {
       "t": "p",
       "s": "Térképet, videót, bemutatót az `<iframe>` címkével tehetsz az oldalba; a kódot a szolgáltató „Megosztás > Beágyazás” menüje adja. Kis HTML-részlet is beilleszthető:"
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<h2 style=\"color: darkblue; background-color: lightyellow; padding: 8px\">Fontos információk!</h2>\n<p>A Hold <strong>27,3 nap</strong> alatt kerüli meg a Földet.</p>"
      },
      {
       "t": "hiba",
       "s": "A képet, szöveget nem elég „megtalálni”. Tüntesd fel: szerző (dátum): cím, webcím, letöltés dátuma – és csak szabadon felhasználhatót tölts fel."
      },
      {
       "t": "h",
       "s": "Emlékszel a HTML-re?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Címke",
         "Mire?"
        ],
        [
         "`<h1>`, `<h2>`",
         "címsor"
        ],
        [
         "`<p>`, `<br>`",
         "bekezdés, sortörés"
        ],
        [
         "`<a href>`",
         "hivatkozás"
        ],
        [
         "`<img src alt>`",
         "kép"
        ],
        [
         "`<figure>`",
         "ábra felirattal"
        ]
       ]
      },
      {
       "t": "p",
       "s": "CMS-ben ezeket gombokkal teszed be, de a háttérben ugyanez a kód születik. Aki ismeri, az ki is tudja javítani."
      },
      {
       "t": "h",
       "s": "Milyen rendszert válassz?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Szempont",
         "Kérdés"
        ],
        [
         "cél",
         "blog, webáruház vagy pár oldal?"
        ],
        [
         "telepítés",
         "van saját szerver és hozzáértő?"
        ],
        [
         "ár",
         "mi hiányzik az ingyenes változatból? Van rajta reklám?"
        ],
        [
         "nyelv",
         "jól jelennek meg az ő és ű betűk a sablonban?"
        ],
        [
         "jövő",
         "ki tudod menteni a tartalmat, ha váltanál?"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Saját szerveren mindent te állítasz, de a **frissítés** is a te dolgod. Az elavult WordPress-bővítmény a feltört honlapok egyik leggyakoribb oka."
      },
      {
       "t": "h",
       "s": "Menü és szerkezet"
      },
      {
       "t": "ul",
       "s": [
        "Legfeljebb 7 főmenüpont, és lehetőleg **egy** almenüszint.",
        "**Oldal:** állandó tartalom, a menüben van (Kapcsolat, Rólunk).",
        "**Bejegyzés:** időrendi hír a kezdőlapon. **Kategóriába** sorolod (Kirándulás), és **címkét** teszel rá (Balaton, 2026): így szűrhető.",
        "A webhely nevét a kereső is mutatja: legyen rövid és beszédes."
       ]
      },
      {
       "t": "h",
       "s": "Munkafolyamat egy online újságnál"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "újságíró:   vázlat  → beküldés\nszerkesztő: javítás → visszaküldés vagy jóváhagyás\nfőszerkesztő:         közzététel, időzítés\nkésőbb:               visszavonás vagy archiválás"
      },
      {
       "t": "h",
       "s": "Beágyazás és egyedi stílus"
      },
      {
       "t": "p",
       "s": "Ha a szerkesztő nem tud valamit, HTML-kóddal pótolható. Közvetlenül az elemre tett stílus: `style=\"...\"`."
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<h2 style=\"color: crimson; background-color: lightyellow; border: 1px solid orange; padding: 10px\">Figyelem!</h2>\n<iframe title=\"Beágyazott oldal helye\" width=\"280\" height=\"120\" style=\"border: 2px dashed gray\"></iframe>"
      },
      {
       "t": "h",
       "s": "Közzététel előtt: előnézet három méretben"
      },
      {
       "t": "p",
       "s": "Telefon, táblagép, nagy képernyő. Nézd meg: kilóg-e kép, olvasható-e a szöveg a fejléc képén (kontraszt!), és elérhető-e a menü."
      }
     ],
     "gy": [
      {
       "f": "A hold_honlap.zip anyagából készíts honlapot! Milyen menüt tervezel?",
       "m": [
        {
         "t": "p",
         "s": "Kezdőlap (rövid bemutatás, telihold.png) · A Hold alakja és felszíne (holdfelszin.jpg) · Holdfázisok (dagadohold, telihold, fogyohold képek galériában) · Holdfogyatkozás · Források. A fejléc képe: holdfazisok_fejlec.jpg."
        }
       ],
       "fo": [
        {
         "u": "10/honlap/hold_honlap.zip",
         "n": "hold_honlap.zip",
         "m": 1813350
        }
       ]
      },
      {
       "f": "Az iskolaújság CMS-ben készül. Ki milyen jogot kap: diákújságíró, magyartanár, informatikatanár?",
       "m": [
        {
         "t": "p",
         "s": "Diák: szerző (csak a saját cikkét írja). Magyartanár: szerkesztő (javít, közzétesz). Informatikatanár: adminisztrátor (bővítmények, jogosultságok)."
        }
       ]
      },
      {
       "f": "Írj 5 tesztszempontot a kész oldalhoz!",
       "m": [
        {
         "t": "p",
         "s": "Minden link működik; telefonon is olvasható; a képeknek van alt szövege; nincs helyesírási hiba; a források fel vannak tüntetve."
        }
       ]
      },
      {
       "f": "Tervezd meg egy osztálykirándulás honlapját: menü, oldalak, bejegyzések, címkék!",
       "m": [
        {
         "t": "p",
         "s": "Menü: Kezdőlap · Program · Helyszínek (almenü: Pécs, Harkány) · Képek · Kapcsolat. Bejegyzés naponta egy: „1. nap: Pécs”. Kategória: beszámoló. Címkék: vár, fürdő, túra. A képekhez mindenki hozzájárulása kell."
        }
       ]
      },
      {
       "f": "Írj hivatkozást a könyv mintája szerint egy online cikkre!",
       "m": [
        {
         "t": "p",
         "s": "Kiss Éva (2025): Miért látjuk mindig ugyanazt az oldalát a Holdnak? https://pelda.hu/hold (Utolsó letöltés: 2026. 03. 10.) Ha nincs szerző, a **címmel** kezdd."
        }
       ]
      },
      {
       "f": "Készíts beilleszthető, színes figyelmeztető dobozt `style` jellemzővel!",
       "m": [
        {
         "t": "kod",
         "ny": "html",
         "s": "<p style=\"background-color: lightyellow; border: 2px solid orange; padding: 12px\">Hétfőn a könyvtár zárva tart.</p>"
        }
       ],
       "e": {
        "ny": "html",
        "k": "",
        "t": [
         [
          "[style*=\"background\"]",
          "elem style jellemzővel és háttérszínnel"
         ],
         [
          "[style*=\"border\"]",
          "szegély a style jellemzőben"
         ]
        ]
       }
      },
      {
       "f": "Milyen szempontok szerint értékeled egy másik csoport honlapját?",
       "m": [
        {
         "t": "p",
         "s": "Tartalom (igaz, forrással, saját szavakkal) · szerkezet (3 kattintáson belül minden elérhető) · kinézet (kontraszt, egységes) · multimédia (segíti a megértést) · együttműködés (látszik-e, hogy több ember munkája egy egész). Kezdd azzal, ami jó, és adj egy konkrét javaslatot."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a CMS?",
       "v": [
        "tartalomkezelő rendszer",
        "képszerkesztő",
        "keresőmotor",
        "titkosítási eljárás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől dinamikus egy oldal?",
       "v": [
        "a szerver kéréskor állítja össze",
        "mozognak rajta a képek",
        "sok színe van",
        "gyorsan töltődik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik témaváltáskor?",
       "v": [
        "a kinézet változik, a tartalom marad",
        "törlődik a szöveg",
        "új domain kell",
        "eltűnnek a jogosultságok"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit csinál az iframe?",
       "v": [
        "más oldalt ágyaz be",
        "keretet rajzol a képre",
        "táblázatot készít",
        "betűtípust vált"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a különbség az oldal és a bejegyzés között?",
       "v": [
        "az oldal állandó, a bejegyzés időrendi hír",
        "nincs különbség",
        "a bejegyzés mindig hosszabb",
        "az oldal csak képet tartalmaz"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire valók a címkék egy blogban?",
       "v": [
        "téma szerinti szűrésre",
        "a HTML-kód írására",
        "jelszóvédelemre",
        "a betűméret állítására"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a veszélye, ha saját szerveren nem frissíted a CMS-t?",
       "v": [
        "ismert biztonsági résen feltörhetik",
        "elfogy a tinta",
        "megváltozik a domain",
        "eltűnik a menü"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "CMS",
       "m": "tartalomkezelő rendszer: honlap szerkesztése programozás nélkül"
      },
      {
       "f": "dinamikus honlap",
       "m": "kéréskor, adatokból összeállított weboldal"
      },
      {
       "f": "bővítmény (plugin)",
       "m": "a rendszer tudását növelő, telepíthető modul"
      },
      {
       "f": "sablon (téma)",
       "m": "előre elkészített, cserélhető honlapkinézet"
      },
      {
       "f": "iframe",
       "m": "másik weboldalt az oldalba ágyazó HTML-elem"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "10/honlap/hold_honlap.zip",
         "n": "hold_honlap.zip",
         "m": 1813350
        },
        {
         "u": "10/honlap/honlap_gyakorlas.zip",
         "n": "honlap_gyakorlas.zip",
         "m": 230181
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "cim": "Információs társadalom",
   "leckek": [
    {
     "id": "eszolgltatsok35-37",
     "cim": "E-szolgáltatások",
     "o": "35–37",
     "cel": [
      "ismered az elektronikus ügyintézést és azonosítást",
      "biztonságosan vásárolsz és fizetsz online",
      "szempontok szerint elemzel egy e-szolgáltatást"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Információs társadalomban** élünk: az információ előállítása, tárolása és továbbítása a gazdaság és a mindennapok alapja lett."
      },
      {
       "t": "tab",
       "s": [
        [
         "Terület",
         "Példa"
        ],
        [
         "e-közigazgatás",
         "magyarorszag.hu, okmányügyek, adóbevallás"
        ],
        [
         "e-egészségügy",
         "EESZT: e-recept, leletek"
        ],
        [
         "e-oktatás",
         "KRÉTA, okostankönyv"
        ],
        [
         "e-kereskedelem",
         "webáruház"
        ],
        [
         "e-bank",
         "átutalás telefonon"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Az állami ügyintézéshez hitelesen kell igazolnod, ki vagy. Erre szolgál az állami azonosítás, például a **Digitális Állampolgárság** alkalmazás vagy az e-személyi igazolvány."
      },
      {
       "t": "h",
       "s": "Mivel azonosíthatod magad?"
      },
      {
       "t": "ul",
       "s": [
        "**Amit tudsz:** jelszó, PIN.",
        "**Amid van:** telefon, kártya.",
        "**Ami vagy:** ujjlenyomat, arc."
       ]
      },
      {
       "t": "p",
       "s": "Erős azonosításhoz legalább két **különböző** csoportból kell elem."
      },
      {
       "t": "h",
       "s": "Webáruház ellenőrzőlista"
      },
      {
       "t": "ul",
       "s": [
        "Van cégnév, cím, telefonszám, adószám?",
        "https van, és pontos a domain?",
        "Nem gyanúsan olcsó?",
        "Fizetéskor a bank saját oldalára kerülsz?"
       ]
      },
      {
       "t": "p",
       "s": "Az Európai Unióban a legtöbb online vásárlástól **14 napon belül** indoklás nélkül elállhatsz."
      },
      {
       "t": "hiba",
       "s": "A https csak azt jelenti, hogy a kapcsolat titkosított. Csaló oldalnak is lehet lakatja!"
      },
      {
       "t": "h",
       "s": "Ki a digitális állampolgár?"
      },
      {
       "t": "p",
       "s": "Aki nemcsak használja a netet, hanem **felelősen** részt vesz benne: tájékozódik, ellenőriz, segít, betartja a szabályokat, és el tudja intézni az ügyeit. Mivel a technika gyorsan változik, ehhez **élethosszig tartó tanulás** kell. Aki lemarad, hátrányba kerül munkában, ügyintézésben, kapcsolatokban."
      },
      {
       "t": "h",
       "s": "Változott a könyv óta!"
      },
      {
       "t": "p",
       "s": "A tankönyv az **Ügyfélkaput** mutatja be. Ez az egyszerű, jelszavas belépés 2025. január 16-án megszűnt. Helyette két, erősebb azonosítás van: az **Ügyfélkapu+** (jelszó és egyszer használatos kód) és a **Digitális Állampolgár** mobilalkalmazás."
      },
      {
       "t": "h",
       "s": "Az e-személyi"
      },
      {
       "t": "p",
       "s": "A chipen tárolt adat a kártyaolvasóval vagy telefonnal olvasható, és három dologra jó: **azonosítás**, **elektronikus aláírás**, úti okmány az EU-ban. Észtországban már a legtöbb hivatalos ügy, még a szavazás is intézhető online."
      },
      {
       "t": "h",
       "s": "Elemezz egy szolgáltatást!"
      },
      {
       "t": "tab",
       "s": [
        [
         "Szempont",
         "Példa: e-recept"
        ],
        [
         "előny az ügyfélnek",
         "nem kell papírért rendelőbe menni"
        ],
        [
         "előny a szolgáltatónak",
         "olvasható, nem hamisítható könnyen"
        ],
        [
         "hátrány",
         "internet- vagy áramszünet, idősebbeknek nehezebb"
        ],
        [
         "csak így lehetséges",
         "gyógyszer kiváltása bármelyik patikában"
        ],
        [
         "veszély",
         "egészségügyi adat kiszivárgása"
        ],
        [
         "mérséklés",
         "erős azonosítás, naplózás: látod, ki nézte meg"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Hatás a világra"
      },
      {
       "t": "p",
       "s": "Kevesebb papír és utazás, vidéken és mozgássérültként is elérhető ügyintézés. Másrészt az adatközpontok sok áramot és hűtést igényelnek, és aki nem tud netezni, még jobban leszakadhat."
      }
     ],
     "gy": [
      {
       "f": "Sorold fel az online ügyintézés két előnyét és két hátrányát!",
       "m": [
        {
         "t": "p",
         "s": "Előny: éjjel-nappal elérhető, nincs sorban állás. Hátrány: eszköz és tudás kell hozzá, valamint adathalászok utánozhatják."
        }
       ]
      },
      {
       "f": "Jelszó és biztonsági kérdés: kétféle tényező?",
       "m": [
        {
         "t": "p",
         "s": "Nem, mindkettő „amit tudsz”. Jelszó + telefonos jóváhagyás viszont kettő."
        }
       ]
      },
      {
       "f": "Elemezd a szempontok alapján az e-számlát (villany, telefon)!",
       "m": [
        {
         "t": "p",
         "s": "Előny neked: visszakereshető, emlékeztet, nincs csekk. A cégnek: olcsóbb. Hátrány: elkeveredhet a levelek közt. Veszély: hamis számla e-mailben. Mérséklés: a szolgáltató saját oldalán nézed meg, nem a levél linkjén."
        }
       ]
      },
      {
       "f": "A nagymamád nem boldogul az online ügyintézéssel. Miben segítesz, és mit nem teszel meg helyette?",
       "m": [
        {
         "t": "p",
         "s": "Megmutatom lépésenként, leírom nagy betűkkel, együtt próbáljuk ki. **Nem** tárolom a jelszavát, nem lépek be a nevében a tudta nélkül. Ha rendszeresen intézni kell helyette valamit, arra való a hivatalos meghatalmazás."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik valódi kéttényezős azonosítás?",
       "v": [
        "jelszó + telefonra küldött kód",
        "jelszó + PIN",
        "két jelszó",
        "ujjlenyomat + arc"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a lakat a böngészőben?",
       "v": [
        "titkosított a kapcsolat",
        "biztosan becsületes a cég",
        "nincs vírus",
        "állami oldal"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hány napon belül léphetsz vissza általában egy online vásárlástól az EU-ban?",
       "v": [
        "14",
        "3",
        "30",
        "365"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért biztonságosabb az Ügyfélkapu+ a réginél?",
       "v": [
        "a jelszó mellé egyszer használatos kód is kell",
        "hosszabb a neve",
        "nem kell jelszó hozzá",
        "csak hivatalból érhető el"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az élethosszig tartó tanulás oka?",
       "v": [
        "gyorsan változnak az eszközök és a szakmák",
        "törvény írja elő",
        "hosszabbak a tankönyvek",
        "nincs iskola"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "információs társadalom",
       "m": "olyan társadalom, amelyben az információ kezelése meghatározó"
      },
      {
       "f": "elállási jog",
       "m": "az online vásárló joga, hogy indoklás nélkül visszalépjen"
      },
      {
       "f": "digitális állampolgár",
       "m": "a digitális világban tudatosan és felelősen részt vevő ember"
      },
      {
       "f": "e-személyi",
       "m": "chippel ellátott igazolvány, azonosításra és elektronikus aláírásra"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "10/informacios_tarsadalom/e-szolgáltatások_feladatlap.pdf",
         "n": "e-szolgáltatások_feladatlap.pdf",
         "m": 74154
        }
       ]
      }
     ]
    },
    {
     "id": "lhrekadathalszatgdpr38-40",
     "cim": "Álhírek, adathalászat, GDPR",
     "o": "38–40",
     "cel": [
      "felismered az álhírt és az adathalász levelet",
      "tudod, milyen jogaid vannak az adataiddal kapcsolatban",
      "megérted, hogyan alakul ki a szűrőbuborék"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Hoax:** kitalált, ijesztő vagy megható üzenet, amely arra kér, hogy küldd tovább. **Álhír:** hírnek álcázott hamis tartalom. **Adathalászat** (phishing): ismert cég nevében kérik el az adataidat."
      },
      {
       "t": "h",
       "s": "Hogyan leplezd le az álhírt?"
      },
      {
       "t": "ul",
       "s": [
        "A cím dühöt vagy félelmet kelt.",
        "Nincs szerző, dátum, forrás.",
        "Más megbízható oldal nem ír róla.",
        "A képet máshol, más témában használták (fordított képkeresés)."
       ]
      },
      {
       "t": "h",
       "s": "Adathalász levél ismertetőjelei"
      },
      {
       "t": "p",
       "s": "Sürget („24 órán belül”), fenyeget, hibás a magyarsága, furcsa a feladó címe, és a link **máshová mutat**, mint amit kiír. Vidd fölé az egeret, és nézd meg!"
      },
      {
       "t": "h",
       "s": "GDPR: a jogaid"
      },
      {
       "t": "tab",
       "s": [
        [
         "Jog",
         "Mit kérhetsz?"
        ],
        [
         "hozzáférés",
         "mit tárolnak rólad"
        ],
        [
         "helyesbítés",
         "javítsák a hibásat"
        ],
        [
         "törlés („elfeledtetés”)",
         "töröljék, ha már nincs rá alap"
        ],
        [
         "adathordozhatóság",
         "add ki gépi formában"
        ],
        [
         "tiltakozás",
         "például reklám ellen"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Csak annyi adatot gyűjthetnek, amennyi a célhoz kell. Magyarországon a NAIH felügyeli."
      },
      {
       "t": "tipp",
       "s": "A digitális szakadék az a különbség, amely az internetet használni tudók és nem tudók között nyílik. Segíts a nagyszüleidnek!"
      },
      {
       "t": "h",
       "s": "A szűrőbuborék"
      },
      {
       "t": "p",
       "s": "A közösségi oldal és a kereső megfigyeli, mire kattintasz, és **ahhoz hasonlót** mutat. Hasznos, ha túracipőt keresel. Veszélyes, ha hírekről van szó: egy idő után csak a sajátoddal egyező véleményt látod, és azt hiszed, mindenki így gondolja."
      },
      {
       "t": "p",
       "s": "**Kilépés a buborékból:**"
      },
      {
       "t": "ul",
       "s": [
        "Kövess eltérő nézetű, megbízható forrásokat is.",
        "Időnként keress inkognitó ablakban.",
        "Állítsd a hírfolyamot időrendre, ha lehet.",
        "Kérdezd meg: ki mondana ennek ellent, és miért?"
       ]
      },
      {
       "t": "h",
       "s": "Névtelenség"
      },
      {
       "t": "p",
       "s": "A névtelenség véd is (bejelentőt, bántalmazottat), és bátorít is a durvaságra. Egy profil mögött lehet kitalált személy, vagy program (**bot**). Online ismerőssel ne ossz meg címet, és csak nyilvános helyen, felnőtt tudtával találkozz."
      },
      {
       "t": "h",
       "s": "Megéri kattintásra vadászni"
      },
      {
       "t": "p",
       "s": "Az álhíroldal reklámból él: minden kattintás pénz. Ezért ír olyan címet, amelyre rá **kell** nyomnod: „Nem fogod elhinni, mit tett…”. Ez a **kattintásvadász** cím. Ha továbbküldöd, hogy „nézzétek, mekkora butaság”, akkor is neki kerestél."
      },
      {
       "t": "h",
       "s": "Jelszó: hossz és egyediség"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import math\nfor jel, betű in [(26, 'csak kisbetű'), (62, 'kis- és nagybetű, szám')]:\n    for hossz in [6, 10, 14]:\n        db = jel ** hossz\n        év = db / 10**10 / 3600 / 24 / 365\n        print(betű, hossz, 'karakter:', round(év, 6), 'év')"
      },
      {
       "t": "p",
       "s": "Ennyi idő alatt próbál végig minden lehetőséget egy gép, amely másodpercenként tízmilliárd próbát tesz. Figyeld meg: a **hossz** többet ér, mint a különleges jelek!"
      }
     ],
     "gy": [
      {
       "f": "„Tisztelt Ügyfél! Bankkártyáját zároltuk. Kattintson 1 órán belül: www.bank-ellenorzes.info” Keress 3 gyanús jelet!",
       "m": [
        {
         "t": "p",
         "s": "Nem szólít a neveden; sürget; a domain nem a banké. Teendő: nem kattintasz, a bankot a saját alkalmazásán vagy a kártyán lévő számon éred el."
        }
       ]
      },
      {
       "f": "Egy verseny jelentkezési lapja kéri a neved, osztályod, és anyád születési nevét. Mi a gond?",
       "m": [
        {
         "t": "p",
         "s": "Az utolsó nem kell a verseny lebonyolításához, vagyis sérti az adattakarékosság elvét. Kérdezd meg, miért kérik."
        }
       ]
      },
      {
       "f": "Végezz buborékkísérletet: két különböző telefonon keressetek rá ugyanarra! Mit figyeltek?",
       "m": [
        {
         "t": "p",
         "s": "A találatok sorrendjét, a hirdetéseket és a javasolt videókat. Ezután ismételjétek meg kijelentkezve, inkognitóban. A különbség mutatja, mennyit tud rólatok a szolgáltató."
        }
       ]
      },
      {
       "f": "Három barát három jelszava: `Bodri2010`, `Bodri2010!`, `lámpa-uszoda-kék-medve`. Melyik a legjobb, és miért?",
       "m": [
        {
         "t": "p",
         "s": "A **harmadik**: 23 karakter, összefüggéstelen szavakból. Az első két változatot a feltörő programok az elsők közt próbálják: állatnév + évszám + felkiáltójel."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi az adathalászat célja?",
       "v": [
        "megszerezni az adataidat",
        "halakról írni",
        "gyorsítani a gépet",
        "hírt terjeszteni"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik gyanús domain, ha a bank oldala mintabank.hu?",
       "v": [
        "mintabank.hu.belepes.info",
        "mintabank.hu",
        "www.mintabank.hu",
        "online.mintabank.hu"
       ],
       "m": "A valódi domaint hátulról olvasd: itt belepes.info."
      },
      {
       "t": "v",
       "k": "Melyik jogot adja a GDPR?",
       "v": [
        "kérheted az adataid törlését",
        "ingyen internetet",
        "más adatainak megtekintését",
        "reklám küldését"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a szűrőbuborék veszélye?",
       "v": [
        "csak a sajátunkhoz hasonló véleményeket látjuk",
        "lassul a net",
        "elfogy a tárhely",
        "vírust telepít"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi növeli leginkább egy jelszó erejét?",
       "v": [
        "a hossza",
        "egy felkiáltójel a végén",
        "a nagy kezdőbetű",
        "ha évente ugyanaz marad"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "hoax",
       "m": "továbbküldésre buzdító kitalált üzenet"
      },
      {
       "f": "adathalászat (phishing)",
       "m": "személyes adatok megszerzése megtévesztéssel"
      },
      {
       "f": "digitális szakadék",
       "m": "egyenlőtlenség a digitális eszközök elérésében és használatában"
      },
      {
       "f": "szűrőbuborék",
       "m": "személyre szabott tartalom miatt beszűkülő tájékozódás"
      },
      {
       "f": "bot",
       "m": "automatikusan működő, embernek látszó profil vagy program"
      }
     ]
    }
   ]
  },
  {
   "cim": "Programozás: ismétlés és függvények",
   "leckek": [
    {
     "id": "eddigjutottunktpusokselg41-48",
     "cim": "Eddig jutottunk: típusok és elágazások",
     "o": "41–48",
     "cel": [
      "átismétled a változót, a kiírást és az elágazást",
      "önállóan tervezel programot mondatszerű leírással",
      "folyamatábrából és leírásból is programot írsz"
     ],
     "b": [
      {
       "t": "kod",
       "ny": "py",
       "s": "évszám = 2027\nnév = 'Piroska'\nprint(név, évszám, sep=' – ')\nprint('három', 'pont', sep='...', end='!\\n')"
      },
      {
       "t": "p",
       "s": "A `sep` a részek közé, az `end` a kiírás végére kerül."
      },
      {
       "t": "tab",
       "s": [
        [
         "Típus",
         "Példa",
         "Átalakítás"
        ],
        [
         "str",
         "`'alma'`",
         "`str(5)` → `'5'`"
        ],
        [
         "int",
         "`42`",
         "`int('42')`"
        ],
        [
         "float",
         "`3.14`",
         "`float('3.14')`"
        ],
        [
         "bool",
         "`True`",
         "`bool(0)` → `False`"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Tervezz, aztán kódolj!"
      },
      {
       "t": "p",
       "s": "Feladat: hányadik születésnapját ünnepelte utoljára valaki? Mondatszerű leírás:"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "be: születési év, volt-e már idén születésnapja\nkor := idei év – születési év\nha nem volt még: kor := kor – 1\nki: kor"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "idei = 2027\név = int(input('Melyik évben születtél? '))\nvolt = input('Volt már idén születésnapod? (i/n) ')\nkor = idei - év\nif volt == 'n':\n    kor = kor - 1\nprint('A', kor, '. születésnapodat ünnepelted.')"
      },
      {
       "t": "tipp",
       "s": "Mindig próbáld ki a határeseteket is: 0, negatív szám, egyenlő értékek."
      },
      {
       "t": "h",
       "s": "Mi történik indításkor?"
      },
      {
       "t": "p",
       "s": "A program a háttértárról a **memóriába** töltődik, a processzor onnan hajtja végre. Az **operációs rendszer** osztja be a processzoridőt, a memóriát és a perifériákat a futó programok között. A forráskód kiterjesztése elárulja a nyelvet: `.py` Python, `.cpp` C++, `.rb` Ruby, `.cs` C#."
      },
      {
       "t": "h",
       "s": "Állatverseny az utakon"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "be: állatfaj, sebesség\nelágazás\n  ha sebesség legfeljebb 50:        hol := „városban”\n  különbenha sebesség legfeljebb 90: hol := „országúton”\n  különben:                          hol := „autópályán”\nelágazás vége\nki: állatfaj, hol"
      },
      {
       "t": "p",
       "s": "Tesztadatok: nyúl 60, gepárd 110, csiga 0,05. És a vándorsólyom, amely zuhanva 300 km/h fölött jár? Az autópályán is csak 130 a megengedett: **hiányzik egy ág**. A tesztelés értelme éppen az ilyen esetek megtalálása."
      }
     ],
     "gy": [
      {
       "f": "Kérd be egy ország népességét (fő) és területét (km²)! Írd ki, hogy ritkán (50 alatt), közepesen vagy sűrűn (200 felett) lakott!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "fő = int(input('Népesség (fő): '))\nkm2 = float(input('Terület (km²): '))\ns = fő / km2\nprint('Népsűrűség:', round(s, 1))\nif s < 50:\n    print('ritkán lakott')\nelif s <= 200:\n    print('közepesen lakott')\nelse:\n    print('sűrűn lakott')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "1000",
           "100"
          ],
          "ki": [
           "ritkán"
          ],
          "nem": [
           "közepesen",
           "sűrűn"
          ]
         },
         {
          "be": [
           "10000",
           "100"
          ],
          "ki": [
           "közepesen"
          ],
          "nem": [
           "ritkán",
           "sűrűn"
          ]
         },
         {
          "be": [
           "50000",
           "100"
          ],
          "ki": [
           "sűrűn"
          ],
          "nem": [
           "ritkán",
           "közepesen"
          ]
         }
        ],
        "n": "Előbb a népességet, aztán a területet kérd be! Írd ki a „ritkán”, „közepesen” vagy „sűrűn” szót!"
       }
      },
      {
       "f": "Két számnál döntsd el, hogy a kisebb osztója-e a nagyobbnak!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "a = int(input('Első: '))\nb = int(input('Második: '))\nif a > b:\n    a, b = b, a\nif a != 0 and b % a == 0:\n    print(a, 'osztója', b, '-nak/nek')\nelse:\n    print('nem osztója')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "3",
           "12"
          ],
          "ki": [
           "osztója"
          ],
          "nem": [
           "nem osztója"
          ]
         },
         {
          "be": [
           "12",
           "3"
          ],
          "ki": [
           "osztója"
          ],
          "nem": [
           "nem osztója"
          ]
         },
         {
          "be": [
           "5",
           "12"
          ],
          "ki": [
           "nem osztója"
          ]
         }
        ],
        "n": "A kiírásban „osztója” vagy „nem osztója” szerepeljen!"
       }
      },
      {
       "f": "Köszönj napszaknak megfelelően: 8-ig Jó reggelt, 18-ig Jó napot, utána Jó estét!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "óra = int(input('Hány óra van? '))\nif óra < 8:\n    print('Jó reggelt!')\nelif óra < 18:\n    print('Jó napot!')\nelse:\n    print('Jó estét!')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "7"
          ],
          "ki": [
           "jó reggelt"
          ],
          "nem": [
           "jó napot",
           "jó estét"
          ]
         },
         {
          "be": [
           "8"
          ],
          "ki": [
           "jó napot"
          ],
          "nem": [
           "jó reggelt",
           "jó estét"
          ]
         },
         {
          "be": [
           "17"
          ],
          "ki": [
           "jó napot"
          ]
         },
         {
          "be": [
           "18"
          ],
          "ki": [
           "jó estét"
          ],
          "nem": [
           "jó napot"
          ]
         }
        ]
       }
      },
      {
       "f": "Írd meg a javított programot: 50, 90, 130 a határ, fölötte „sehol”!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "faj = input('Állatfaj: ')\nv = float(input('Sebessége (km/h): '))\nif v <= 50:\n    hol = 'városban'\nelif v <= 90:\n    hol = 'országúton'\nelif v <= 130:\n    hol = 'autópályán'\nelse:\n    hol = 'sehol'\nprint(faj, hol, 'mehet teljes sebességgel.')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "csiga",
           "0.05"
          ],
          "ki": [
           "városban"
          ]
         },
         {
          "be": [
           "nyúl",
           "60"
          ],
          "ki": [
           "országúton"
          ]
         },
         {
          "be": [
           "gepárd",
           "110"
          ],
          "ki": [
           "autópályán"
          ]
         },
         {
          "be": [
           "vándorsólyom",
           "300"
          ],
          "ki": [
           "sehol"
          ],
          "nem": [
           "autópályán"
          ]
         }
        ],
        "n": "Előbb a fajt, aztán a sebességet kérd be!"
       }
      },
      {
       "f": "Két autó neve és végsebessége alapján írd ki a gyorsabbat, vagy hogy egyformák!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "név1 = input('1. autó: ')\nv1 = int(input('Sebessége: '))\nnév2 = input('2. autó: ')\nv2 = int(input('Sebessége: '))\nif v1 > v2:\n    print(név1)\nelif v2 > v1:\n    print(név2)\nelse:\n    print('Egyformán gyorsak.')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "Trabant",
           "100",
           "Porsche",
           "290"
          ],
          "ki": [
           "porsche"
          ],
          "nem": [
           "trabant"
          ]
         },
         {
          "be": [
           "Fiat",
           "160",
           "Lada",
           "140"
          ],
          "ki": [
           "fiat"
          ],
          "nem": [
           "lada"
          ]
         },
         {
          "be": [
           "A",
           "150",
           "B",
           "150"
          ],
          "ki": [
           "egyform"
          ]
         }
        ],
        "n": "Sorrend: név, sebesség, név, sebesség. A kiírásban csak a gyorsabb neve legyen!"
       }
      },
      {
       "f": "Döntsd el maradékképzés nélkül, csak kivonással, hogy a kisebb szám osztója-e a nagyobbnak!",
       "m": [
        {
         "t": "p",
         "s": "Addig vonjuk ki a kisebbet, amíg lehet. Ha pontosan 0 marad, osztója."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "nagy = int(input('Nagyobb: '))\nkicsi = int(input('Kisebb (legalább 1): '))\nwhile nagy >= kicsi:\n    nagy = nagy - kicsi\nif nagy == 0:\n    print('osztója')\nelse:\n    print('nem osztója')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "12",
           "3"
          ],
          "ki": [
           "osztója"
          ],
          "nem": [
           "nem osztója"
          ]
         },
         {
          "be": [
           "14",
           "4"
          ],
          "ki": [
           "nem osztója"
          ]
         }
        ],
        "n": "„osztója” vagy „nem osztója”"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit ír ki? `print(1, 2, sep='-')`",
       "v": [
        "1-2",
        "1 2",
        "3",
        "-1"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mennyi `int('12') + 3`?",
       "v": [
        "15",
        "123",
        "hibát ad",
        "12.3"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan cserélsz fel két változót Pythonban?",
       "v": [
        "`a, b = b, a`",
        "`a = b`",
        "`a == b`",
        "`swap a b`"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mit ír ki a print(17 // 5)?",
       "v": [
        "3"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi osztja be a futó programok között a processzoridőt?",
       "v": [
        "az operációs rendszer",
        "a fordító",
        "a billentyűzet",
        "az első program"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a tesztelés szélsőséges adatokkal?",
       "v": [
        "kiderül a kimaradt eset",
        "gyorsabb lesz a program",
        "szebb lesz a kód",
        "kevesebb a változó"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "mondatszerű leírás",
       "m": "az algoritmus megadása programnyelvtől független, rövid mondatokkal"
      },
      {
       "f": "folyamatábra",
       "m": "az algoritmus lépéseinek rajzos ábrázolása"
      },
      {
       "f": "tesztadat",
       "m": "a program kipróbálásához kiválasztott bemenet, ismert elvárt eredménnyel"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/01-eddig-jutottunk-eddig.zip",
        "n": "01-eddig-jutottunk-eddig.zip",
        "m": 2126
       },
       "l": [
        {
         "u": "10/programok/01-eddig-jutottunk-eddig/01-ez-egy-futo-program.py",
         "n": "01-ez-egy-futo-program.py",
         "m": 81
        },
        {
         "u": "10/programok/01-eddig-jutottunk-eddig/02-valtozok.py",
         "n": "02-valtozok.py",
         "m": 288
        },
        {
         "u": "10/programok/01-eddig-jutottunk-eddig/03-print-sep.py",
         "n": "03-print-sep.py",
         "m": 299
        },
        {
         "u": "10/programok/01-eddig-jutottunk-eddig/04-input.py",
         "n": "04-input.py",
         "m": 235
        },
        {
         "u": "10/programok/01-eddig-jutottunk-eddig/05-piroska.py",
         "n": "05-piroska.py",
         "m": 313
        },
        {
         "u": "10/programok/01-eddig-jutottunk-eddig/06-szorzat.py",
         "n": "06-szorzat.py",
         "m": 150
        },
        {
         "u": "10/programok/01-eddig-jutottunk-eddig/07-varosok.py",
         "n": "07-varosok.py",
         "m": 152
        }
       ]
      },
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/02-elemi-adattipusok-es-elagazasok.zip",
        "n": "02-elemi-adattipusok-es-elagazasok.zip",
        "m": 1685
       },
       "l": [
        {
         "u": "10/programok/02-elemi-adattipusok-es-elagazasok/02-allatok-sebessege.py",
         "n": "02-allatok-sebessege.py",
         "m": 362
        },
        {
         "u": "10/programok/02-elemi-adattipusok-es-elagazasok/02-szulinap.py",
         "n": "02-szulinap.py",
         "m": 348
        },
        {
         "u": "10/programok/02-elemi-adattipusok-es-elagazasok/06-nepsuruseg.py",
         "n": "06-nepsuruseg.py",
         "m": 868
        },
        {
         "u": "10/programok/02-elemi-adattipusok-es-elagazasok/07-osztok.py",
         "n": "07-osztok.py",
         "m": 504
        }
       ]
      }
     ]
    },
    {
     "id": "ciklusoklistkszvegek49-54",
     "cim": "Ciklusok, listák, szövegek",
     "o": "49–54",
     "cel": [
      "kiválasztod, for vagy while kell",
      "szövegeket darabolsz és vizsgálsz",
      "egyetlen bejárással több kérdésre is válaszolsz"
     ],
     "b": [
      {
       "t": "tab",
       "s": [
        [
         "Ha…",
         "akkor…"
        ],
        [
         "előre tudod, hányszor, vagy végigmész valamin",
         "for"
        ],
        [
         "egy feltétel dönti el, meddig",
         "while"
        ]
       ]
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "for szám in range(3, 31, 3):\n    print(szám, end=' ')"
      },
      {
       "t": "p",
       "s": "`range(kezdet, vég, lépés)`: a vég **már nincs benne**."
      },
      {
       "t": "h",
       "s": "A szöveg is bejárható"
      },
      {
       "t": "p",
       "s": "A szöveg olyan, mint egy betűkből álló lista, csak nem módosítható helyben."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szó = 'programozás'\nprint(szó[0], szó[-1], len(szó))\nprint(szó[0:4])\nprint(szó.upper())\nprint('a' in szó)\nprint(szó.replace('o', 'ö'))\nfor betű in szó:\n    print(betű, end='.')"
      },
      {
       "t": "h",
       "s": "Darabolás és összefűzés"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "mondat = 'A kerek erdőben jártam'\nszavak = mondat.split()\nprint(szavak)\nprint(len(szavak), 'szó')\nprint('-'.join(szavak))"
      },
      {
       "t": "hiba",
       "s": "A `szó[0] = 'P'` hibát ad, mert a szöveg nem írható át. Új szöveget készíts: `szó = 'P' + szó[1:]`."
      },
      {
       "t": "h",
       "s": "A komp: öt kérdés, egy ciklus"
      },
      {
       "t": "p",
       "s": "Egy komp 20 járművet visz, a tömegük 1000 és 10 000 kg közötti. Nehéz, ami 9300 kg fölötti."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import random\nHATÁR = 9300\ntömegek = []\nfor _ in range(20):\n    tömegek.append(random.randint(1000, 10000))\nprint(tömegek)\n\nvolt_nehéz = False\nnehezek = 0\nössz = 0\nnehéz_össz = 0\nfor t in tömegek:\n    össz += t\n    if t > HATÁR:\n        volt_nehéz = True\n        nehezek += 1\n        nehéz_össz += t\nprint('Volt nehéz jármű:', volt_nehéz)\nprint('Darab:', nehezek, 'Össztömeg:', össz, 'kg, ebből nehéz:', nehéz_össz)"
      },
      {
       "t": "p",
       "s": "A határ **egyetlen helyen** szerepel, konstansként. Ha holnaptól 9000, egy számot írsz át, nem hármat keresel."
      },
      {
       "t": "h",
       "s": "Mondatvizsgáló"
      },
      {
       "t": "p",
       "s": "A szöveg utolsó karaktere `mondat[-1]`. Üres szövegnél ez hiba, ezért a **hosszát** nézd előbb! Az `and` balról jobbra halad, és ha az első rész hamis, a másodikat már nem is vizsgálja:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "for mondat in ['Szia.', 'Jössz?', 'nincs vége', '']:\n    if len(mondat) > 0 and mondat[-1] in '.?!':\n        print(mondat, '→ rendben')\n    else:\n        print(mondat, '→ hiányzik az írásjel')"
      }
     ],
     "gy": [
      {
       "f": "1 és 100 között hány 3-mal osztható szám van? Oldd meg for ciklussal!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "db = 0\nfor szám in range(1, 101):\n    if szám % 3 == 0:\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           33
          ]
         }
        ]
       }
      },
      {
       "f": "Kérj mondatokat üres sorig, és mindegyikről írd ki, hány szóból áll!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "mondat = input('Mondat: ')\nwhile mondat != '':\n    print(len(mondat.split()), 'szó')\n    mondat = input('Mondat: ')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "Ez egy mondat",
           "Szia",
           ""
          ],
          "ki": [
           3,
           1
          ],
          "sor": 1
         },
         {
          "be": [
           "a b c d e",
           ""
          ],
          "ki": [
           5
          ]
         }
        ]
       }
      },
      {
       "f": "Írd ki egy szó magánhangzóinak számát!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "szó = input('Szó: ')\ndb = 0\nfor betű in szó.lower():\n    if betű in 'aáeéiíoóöőuúüű':\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "programozás"
          ],
          "ki": [
           4
          ]
         },
         {
          "be": [
           "Alma"
          ],
          "ki": [
           2
          ]
         },
         {
          "be": [
           "krk"
          ],
          "ki": [
           0
          ]
         }
        ],
        "n": "A nagybetűs magánhangzó is számít!"
       }
      },
      {
       "f": "Számold meg egy tetszőleges tartományban az adott számmal oszthatókat!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "eleje = int(input('Honnan? '))\nvége = int(input('Meddig? '))\nosztó = int(input('Mivel osztható? '))\ndb = 0\nfor szám in range(eleje, vége + 1):\n    if szám % osztó == 0:\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "1",
           "100",
           "3"
          ],
          "ki": [
           33
          ]
         },
         {
          "be": [
           "5",
           "10",
           "5"
          ],
          "ki": [
           2
          ]
         },
         {
          "be": [
           "1",
           "4",
           "7"
          ],
          "ki": [
           0
          ]
         }
        ],
        "n": "Sorrend: honnan, meddig, mivel osztható."
       }
      },
      {
       "f": "Írd ki egymás mellé, sortörés nélkül 5-ször: Hurrá! A végén legyen új sor!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "for _ in range(5):\n    print('Hurrá!', end=' ')\nprint()"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "Hurrá! Hurrá! Hurrá! Hurrá! Hurrá!"
          ]
         }
        ]
       }
      },
      {
       "f": "Fordíts meg egy szót, és döntsd el, palindrom-e (oda-vissza ugyanaz)!",
       "m": [
        {
         "t": "p",
         "s": "A `szó[::-1]` egyesével visszafelé szeletel."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "szó = input('Szó: ').lower()\nif szó == szó[::-1]:\n    print('palindrom')\nelse:\n    print('nem az, fordítva:', szó[::-1])"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "Görög"
          ],
          "ki": [
           "palindrom"
          ],
          "nem": [
           "nem az"
          ]
         },
         {
          "be": [
           "kutya"
          ],
          "ki": [
           "nem az",
           "aytuk"
          ],
          "nem": [
           "palindrom"
          ]
         }
        ],
        "n": "„palindrom” vagy „nem az”"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit ad: `'Szeged'[0:2]`?",
       "v": [
        "Sz",
        "Sze",
        "S",
        "ze"
       ],
       "m": "A 2. indexű már nincs benne."
      },
      {
       "t": "v",
       "k": "Mit ad: `'a b c'.split()`?",
       "v": [
        "['a', 'b', 'c']",
        "'abc'",
        "3",
        "['a b c']"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mely számokat adja a range(2, 10, 3)?",
       "v": [
        "2, 5, 8",
        "2, 5, 8, 11",
        "3, 6, 9",
        "2, 3, 4"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány elemet ad a range(5, 15)?",
       "v": [
        "10"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért jó a határértéket konstansban tárolni?",
       "v": [
        "egyetlen helyen kell módosítani",
        "gyorsabb tőle a gép",
        "kötelező",
        "nem lehet elrontani"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad: `'görög'[::-1]`?",
       "v": [
        "görög",
        "gröög",
        "ög",
        "hibát"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "split",
       "m": "a szöveget szavakra vagy elválasztójel mentén darabolja listává"
      },
      {
       "f": "join",
       "m": "a lista elemeit egy szöveggé fűzi össze"
      },
      {
       "f": "palindrom",
       "m": "visszafelé olvasva is ugyanaz a szöveg"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/03-ciklusok-es-listak.zip",
        "n": "03-ciklusok-es-listak.zip",
        "m": 2174
       },
       "l": [
        {
         "u": "10/programok/03-ciklusok-es-listak/01-gondoltam.py",
         "n": "01-gondoltam.py",
         "m": 183
        },
        {
         "u": "10/programok/03-ciklusok-es-listak/03-hurra99-bejaros.py",
         "n": "03-hurra99-bejaros.py",
         "m": 80
        },
        {
         "u": "10/programok/03-ciklusok-es-listak/03-hurra99-felteteles.py",
         "n": "03-hurra99-felteteles.py",
         "m": 135
        },
        {
         "u": "10/programok/03-ciklusok-es-listak/04-harommal-oszthato-bejaros.py",
         "n": "04-harommal-oszthato-bejaros.py",
         "m": 465
        },
        {
         "u": "10/programok/03-ciklusok-es-listak/04-harommal-oszthato-felteteles.py",
         "n": "04-harommal-oszthato-felteteles.py",
         "m": 488
        },
        {
         "u": "10/programok/03-ciklusok-es-listak/05-komp.py",
         "n": "05-komp.py",
         "m": 741
        }
       ]
      },
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/04-szovegek-eljarasok-fuggvenyek.zip",
        "n": "04-szovegek-eljarasok-fuggvenyek.zip",
        "m": 2765
       },
       "l": [
        {
         "u": "10/programok/04-szovegek-eljarasok-fuggvenyek/01-szoveg-lista.py",
         "n": "01-szoveg-lista.py",
         "m": 497
        },
        {
         "u": "10/programok/04-szovegek-eljarasok-fuggvenyek/02-mondat.py",
         "n": "02-mondat.py",
         "m": 208
        },
        {
         "u": "10/programok/04-szovegek-eljarasok-fuggvenyek/03-mondatok.py",
         "n": "03-mondatok.py",
         "m": 303
        },
        {
         "u": "10/programok/04-szovegek-eljarasok-fuggvenyek/04-alahuzas.py",
         "n": "04-alahuzas.py",
         "m": 250
        },
        {
         "u": "10/programok/04-szovegek-eljarasok-fuggvenyek/05-alahuzas2.py",
         "n": "05-alahuzas2.py",
         "m": 262
        },
        {
         "u": "10/programok/04-szovegek-eljarasok-fuggvenyek/06-eljaras-fuggveny1.py",
         "n": "06-eljaras-fuggveny1.py",
         "m": 148
        },
        {
         "u": "10/programok/04-szovegek-eljarasok-fuggvenyek/06-eljaras-fuggveny2.py",
         "n": "06-eljaras-fuggveny2.py",
         "m": 132
        },
        {
         "u": "10/programok/04-szovegek-eljarasok-fuggvenyek/07-mondatok-eljarassal.py",
         "n": "07-mondatok-eljarassal.py",
         "m": 354
        }
       ]
      }
     ]
    },
    {
     "id": "eljrsoksfggvnyek55-66",
     "cim": "Eljárások és függvények",
     "o": "55–66",
     "cel": [
      "eljárást és függvényt írsz paraméterrel",
      "tudod, mi a különbség a kiírás és a visszaadás között",
      "több paramétert használsz, és fekete dobozként gondolsz a függvényre"
     ],
     "b": [
      {
       "t": "p",
       "s": "Ha ugyanazt többször csinálod, adj neki nevet! Az **eljárás** elvégez valamit, a **függvény** ki is számol és **visszaad** egy értéket (`return`)."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def aláhúzva_kiír(szöveg):\n    print(szöveg)\n    print('-' * len(szöveg))\n\ndef összead(a, b):\n    return a + b\n\naláhúzva_kiír('Eredmények')\nx = összead(2, 3)\nprint(x * 10)"
      },
      {
       "t": "ul",
       "s": [
        "A `def` csak **megtanítja** a gépnek; futtatni a nevével és zárójellel kell.",
        "A **paraméter** a bemenő doboz neve, híváskor kap értéket.",
        "A függvényen belüli változó **helyi**: kívül nem létezik."
       ]
      },
      {
       "t": "hiba",
       "s": "Ha return helyett print van a függvényben, a képernyőn látod az eredményt, de nem tudsz vele tovább számolni: `None` jön vissza."
      },
      {
       "t": "h",
       "s": "Névelő-függvény"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def névelő(szó):\n    if szó[0].lower() in 'aáeéiíoóöőuúüű':\n        return 'az'\n    return 'a'\n\nfor szó in ['alma', 'körte', 'eper']:\n    print(névelő(szó), szó)"
      },
      {
       "t": "h",
       "s": "Hangrend"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def hangrend(szó):\n    mély = magas = False\n    for b in szó.lower():\n        if b in 'aáoóuú':\n            mély = True\n        elif b in 'eéiíöőüű':\n            magas = True\n    if mély and magas:\n        return 'vegyes'\n    if mély:\n        return 'mély'\n    if magas:\n        return 'magas'\n    return 'nincs magánhangzó'\n\nfor sz in ['kutya', 'egér', 'teáskanna']:\n    print(sz, hangrend(sz))"
      },
      {
       "t": "h",
       "s": "Miért írunk alprogramot?"
      },
      {
       "t": "ol",
       "s": [
        "**Ismétlődik:** egyszer írod meg, sokszor hívod.",
        "**Olvashatóbb:** a főprogram tartalomjegyzék lesz."
       ]
      },
      {
       "t": "p",
       "s": "A jó függvény **fekete doboz**: aki használja, annak elég tudnia, mit kap és mit ad vissza. A `len()` belsejét sem ismered, mégis megbízol benne. Ezért a függvény:"
      },
      {
       "t": "ul",
       "s": [
        "csak a **paramétereiből** dolgozzon, ne a főprogram változóiból,",
        "ne kérdezzen és ne írjon ki, hanem **adjon vissza**,",
        "**mindig** adjon vissza valamit, hibás bemenetnél érthető üzenetet."
       ]
      },
      {
       "t": "h",
       "s": "Hívás lépésről lépésre"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def aláhúzás(jel, hossz):\n    print(jel * hossz)\n\nprint('Fontos figyelmeztetés!')\naláhúzás('-', 22)\nprint('Még fontosabb!')\naláhúzás('~', 14)"
      },
      {
       "t": "p",
       "s": "A hívásnál megadott értékek **sorrendben** kerülnek a paraméterekbe: `jel` = '~', `hossz` = 14. Ha felcseréled őket egy osztásnál, más eredményt kapsz: `osztás(3, 6)` 0.5, `osztás(6, 3)` 2.0."
      },
      {
       "t": "hiba",
       "s": "Ha egy ágból kimarad a `return`, ott `None` jön vissza, és a hiba csak később, máshol jelentkezik. Ellenőrizd: **minden** úton van visszatérési érték?"
      }
     ],
     "gy": [
      {
       "f": "Írj eljárást, amely kiírja egy számról, hogy pozitív, negatív vagy nulla!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def előjel_kiír(szám):\n    if szám > 0:\n        print('pozitív')\n    elif szám < 0:\n        print('negatív')\n    else:\n        print('nulla')\n\nfor n in [5, -2, 0]:\n    előjel_kiír(n)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def előjel_kiír(szám):\n    ",
        "t": [
         {
          "ki": [
           "pozitív"
          ],
          "nem": [
           "negatív",
           "nulla"
          ],
          "hiv": "előjel_kiír(5)"
         },
         {
          "ki": [
           "negatív"
          ],
          "nem": [
           "pozitív"
          ],
          "hiv": "előjel_kiír(-2)"
         },
         {
          "ki": [
           "nulla"
          ],
          "nem": [
           "pozitív",
           "negatív"
          ],
          "hiv": "előjel_kiír(0)"
         }
        ],
        "n": "Az eljárás neve: előjel_kiír(szám)"
       }
      },
      {
       "f": "Írj monogram függvényt! Kiss Anna → K. A. A „Gyenes Éva” legyen Gy. É.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def monogram(név):\n    eredmény = []\n    for rész in név.split():\n        if rész[:2] in ['Cs', 'Gy', 'Ly', 'Ny', 'Sz', 'Ty', 'Zs', 'Dz']:\n            eredmény.append(rész[:2] + '.')\n        else:\n            eredmény.append(rész[0] + '.')\n    return ' '.join(eredmény)\n\nprint(monogram('Kiss Anna'))\nprint(monogram('Gyenes Éva'))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def monogram(név):\n    ",
        "t": [
         {
          "ki": [
           "K. A."
          ],
          "hiv": "print(monogram('Kiss Anna'))"
         },
         {
          "ki": [
           "Gy. É."
          ],
          "hiv": "print(monogram('Gyenes Éva'))"
         },
         {
          "ki": [
           "Sz. N. Zs."
          ],
          "hiv": "print(monogram('Szabó Nagy Zsófia'))"
         }
        ],
        "n": "A függvény adja vissza (return) a monogramot!"
       }
      },
      {
       "f": "Írj ako(a, b) függvényt, amely a legnagyobb közös osztót adja vissza!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def ako(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\nprint(ako(48, 36))"
        },
        {
         "t": "p",
         "s": "Ez az euklideszi algoritmus: a nagyobbat mindig a maradékra cseréli."
        }
       ],
       "e": {
        "ny": "py",
        "k": "def ako(a, b):\n    ",
        "t": [
         {
          "ki": [
           12
          ],
          "hiv": "print(ako(48, 36))"
         },
         {
          "ki": [
           1
          ],
          "hiv": "print(ako(17, 5))"
         },
         {
          "ki": [
           10
          ],
          "hiv": "print(ako(10, 100))"
         }
        ],
        "n": "A függvény adja vissza (return) az eredményt!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a függvény ismertetőjele?",
       "v": [
        "visszatérési értéke van (return)",
        "kiír valamit",
        "mindig van paramétere",
        "hosszabb"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad vissza egy return nélküli függvény?",
       "v": [
        "None",
        "0",
        "hibát",
        "az utolsó változót"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor fut le a def alatti kód?",
       "v": [
        "amikor meghívjuk a nevével",
        "azonnal, a def sornál",
        "sosem",
        "a program végén"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik kulcsszóval ad vissza értéket a függvény?",
       "v": [
        "return"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent, hogy a függvény „fekete doboz”?",
       "v": [
        "a belsejét nem kell ismernie annak, aki használja",
        "hibás",
        "nem látszik a képernyőn",
        "nincs neve"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "`def f(a, b): return a - b` – mennyi `f(3, 10)`?",
       "v": [
        "-7",
        "7",
        "13",
        "None"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "eljárás",
       "m": "névvel ellátott programrész, amely elvégez valamit"
      },
      {
       "f": "függvény",
       "m": "értéket visszaadó alprogram"
      },
      {
       "f": "paraméter",
       "m": "az alprogram bemenő adata"
      },
      {
       "f": "argumentum",
       "m": "a híváskor átadott tényleges érték"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/05-eljarasok-a-gyakorlatban.zip",
        "n": "05-eljarasok-a-gyakorlatban.zip",
        "m": 670
       },
       "l": [
        {
         "u": "10/programok/05-eljarasok-a-gyakorlatban/02-pozneg_program.py",
         "n": "02-pozneg_program.py",
         "m": 339
        },
        {
         "u": "10/programok/05-eljarasok-a-gyakorlatban/03-listatagsag.py",
         "n": "03-listatagsag.py",
         "m": 169
        }
       ]
      }
     ]
    },
    {
     "id": "fggvnygyakorlakmegszltsv57-66",
     "cim": "Függvénygyakorló: akó, megszólítás, vogon vers",
     "o": "57–66",
     "cel": [
      "önállóan írsz egy- és többparaméteres függvényeket",
      "függvényből hívsz másik függvényt"
     ],
     "b": [
      {
       "t": "p",
       "s": "A programozást programozva lehet megtanulni. Itt minden feladat ugyanarra a kérdésre épül: **mit kap, és mit ad vissza?** Írd le ezt egy mondatban, mielőtt gépelni kezdesz."
      },
      {
       "t": "h",
       "s": "Régi mértékek"
      },
      {
       "t": "p",
       "s": "Egy budai akó 58,6 liter volt, egy pesti 53,72. A második paraméter dönt:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def akóba_vált(liter, város):\n    if város == 'b':\n        return liter / 58.6\n    elif város == 'p':\n        return liter / 53.72\n    return 'ismeretlen város'\n\nprint(round(akóba_vált(999, 'b'), 2))\nprint(round(akóba_vált(999, 'p'), 2))\nprint(akóba_vált(999, 'x'))"
      },
      {
       "t": "h",
       "s": "Vogon költészet: függvény a függvényben"
      },
      {
       "t": "p",
       "s": "Egy vers versszakokból áll, a versszak sorokból. Három kis függvény, mindegyik csak a saját szintjével törődik:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import random\n\ndef verssor():\n    jelzők = ['Nyekergő', 'Gömbölyű', 'Vidám', 'Iszonytató']\n    tárgyak = ['amőbát', 'ablakokat', 'sárgolyót']\n    állítmányok = ['dobálunk', 'eszünk', 'éneklünk']\n    vége = random.choice(['.', '.', '.', '!', '?'])\n    return random.choice(jelzők) + ' ' + random.choice(tárgyak) + ' ' + random.choice(állítmányok) + vége\n\ndef versszak(sorok):\n    vsz = ''\n    for _ in range(sorok):\n        vsz += verssor() + '\\n'\n    return vsz\n\ndef vers(szerkezet):\n    eredmény = ''\n    for sorok in szerkezet:\n        eredmény += versszak(sorok) + '\\n'\n    return eredmény\n\nprint(vers([2, 2, 4]))"
      },
      {
       "t": "p",
       "s": "Azért van több pont a listában, hogy a mondatok többsége nyugodtan végződjön. A `vers([2, 2, 4])` három versszakot ad, 2, 2 és 4 sorral. Ezt hívják **felülről lefelé tervezésnek**: a nagy feladatot kisebbekre bontod."
      }
     ],
     "gy": [
      {
       "f": "Írj függvényt, amely 0 és 9 közötti számot betűkkel ad vissza!",
       "m": [
        {
         "t": "p",
         "s": "A lista indexe maga a szám, így nem kell tíz elágazás."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "def betűkkel(szám):\n    nevek = ['nulla', 'egy', 'kettő', 'három', 'négy', 'öt', 'hat', 'hét', 'nyolc', 'kilenc']\n    return nevek[szám]\n\nfor i in [0, 5, 9]:\n    print(betűkkel(i))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def betűkkel(szám):\n    ",
        "t": [
         {
          "ki": [
           "nulla"
          ],
          "hiv": "print(betűkkel(0))"
         },
         {
          "ki": [
           "három"
          ],
          "hiv": "print(betűkkel(3))"
         },
         {
          "ki": [
           "kilenc"
          ],
          "hiv": "print(betűkkel(9))"
         }
        ],
        "n": "A függvény neve: betűkkel(szám)"
       }
      },
      {
       "f": "Írd ki a számokat névelővel: „az egy”, „a kettő”! Használd az előző és a névelő függvényt együtt!",
       "m": [
        {
         "t": "p",
         "s": "Az egyik függvény eredménye a másik bemenete lesz."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "def betűkkel(szám):\n    nevek = ['nulla', 'egy', 'kettő', 'három', 'négy', 'öt', 'hat', 'hét', 'nyolc', 'kilenc']\n    return nevek[szám]\n\ndef névelős(szám):\n    szó = betűkkel(szám)\n    if szó[0] in 'aáeéiíoóöőuúüű':\n        return 'az ' + szó\n    return 'a ' + szó\n\nfor i in range(10):\n    print(névelős(i))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def névelős(szám):\n    ",
        "t": [
         {
          "ki": [
           "az egy"
          ],
          "hiv": "print(névelős(1))"
         },
         {
          "ki": [
           "a kettő"
          ],
          "hiv": "print(névelős(2))"
         },
         {
          "ki": [
           "az öt"
          ],
          "hiv": "print(névelős(5))"
         },
         {
          "ki": [
           "a kilenc"
          ],
          "hiv": "print(névelős(9))"
         }
        ],
        "n": "A függvény neve: névelős(szám)"
       }
      },
      {
       "f": "Hány európai főváros van egy listában? A függvény a városok listáját kapja, és egy számot ad vissza.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def hány_főváros(városok):\n    fővárosok = ['Párizs', 'Riga', 'Budapest', 'Dublin', 'Zágráb', 'Bécs']\n    db = 0\n    for város in városok:\n        if város in fővárosok:\n            db += 1\n    return db\n\nprint(hány_főváros(['Gárdony', 'Zágráb', 'Nagyhuta', 'Dublin']))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def hány_főváros(városok):\n    fővárosok = ['Párizs', 'Riga', 'Budapest', 'Dublin', 'Zágráb', 'Bécs']\n",
        "t": [
         {
          "ki": [
           2
          ],
          "hiv": "print(hány_főváros(['Gárdony', 'Zágráb', 'Nagyhuta', 'Dublin']))"
         },
         {
          "ki": [
           2
          ],
          "hiv": "print(hány_főváros(['Bécs', 'Bécs']))"
         },
         {
          "ki": [
           0
          ],
          "hiv": "print(hány_főváros([]))"
         }
        ],
        "n": "A függvény neve: hány_főváros(városok)"
       }
      },
      {
       "f": "Angol megszólítás: 17 éves korig „Hi Kate”, fölötte névlista alapján „Dear Mr. …” vagy „Dear Ms. …”. Ismeretlen névnél a teljes nevet használd: „Dear Alex”!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def megszólít(név, kor):\n    nők = ['Kate', 'Emma', 'Olivia']\n    férfiak = ['John', 'Oliver', 'Harry']\n    if kor <= 17:\n        return 'Hi ' + név\n    if név in férfiak:\n        return 'Dear Mr. ' + név\n    if név in nők:\n        return 'Dear Ms. ' + név\n    return 'Dear ' + név\n\nprint(megszólít('Kate', 15))\nprint(megszólít('Kate', 40))\nprint(megszólít('Alex', 40))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def megszólít(név, kor):\n    nők = ['Kate', 'Emma', 'Olivia']\n    férfiak = ['John', 'Oliver', 'Harry']\n",
        "t": [
         {
          "ki": [
           "Hi Kate"
          ],
          "hiv": "print(megszólít('Kate', 17))"
         },
         {
          "ki": [
           "Dear Ms. Emma"
          ],
          "hiv": "print(megszólít('Emma', 18))"
         },
         {
          "ki": [
           "Dear Mr. Harry"
          ],
          "hiv": "print(megszólít('Harry', 40))"
         },
         {
          "ki": [
           "Dear Alex"
          ],
          "hiv": "print(megszólít('Alex', 40))"
         }
        ],
        "n": "A függvény neve: megszólít(név, kor)"
       }
      },
      {
       "f": "Bébiszitter: az eljárás kap egy nevet, és véletlen játékot ad: három választási lehetőségből!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "import random\n\ndef játékot_ad(név):\n    játékok = ['kirakó', 'labda', 'építőkocka']\n    print(név, 'ezzel játszik:', random.choice(játékok))\n\njátékot_ad('Zoli')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "import random\n\ndef játékot_ad(név):\n    játékok = ['kirakó', 'labda', 'építőkocka']\n",
        "t": [
         {
          "ki": [
           "Zoli"
          ],
          "hiv": "játékot_ad('Zoli')"
         },
         {
          "ki": [
           "kirakó",
           "labda",
           "építőkocka"
          ],
          "hiv": "for _ in range(60):\n    játékot_ad('Lili')"
         }
        ],
        "n": "Az eljárás neve: játékot_ad(név). A kiírásban szerepeljen a név és a játék is!"
       }
      },
      {
       "f": "Írj függvényt, amely egy mondatról megmondja a leghosszabb szavát!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def leghosszabb(mondat):\n    legjobb = ''\n    for szó in mondat.split():\n        if len(szó) > len(legjobb):\n            legjobb = szó\n    return legjobb\n\nprint(leghosszabb('A kis kutya megugatta a postást'))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def leghosszabb(mondat):\n    ",
        "t": [
         {
          "ki": [
           "megugatta"
          ],
          "nem": [
           "kutya"
          ],
          "hiv": "print(leghosszabb('A kis kutya megugatta a postást'))"
         },
         {
          "ki": [
           "este"
          ],
          "hiv": "print(leghosszabb('Ma este mozi'))"
         }
        ],
        "n": "A függvény neve: leghosszabb(mondat)"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a felülről lefelé tervezés?",
       "v": [
        "a feladatot egyre kisebb részfeladatokra bontjuk",
        "a kódot alulról írjuk",
        "a hibákat felül kezdjük keresni",
        "a változókat ábécébe rendezzük"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "`f(g(3))` esetén melyik fut le előbb?",
       "v": [
        "g",
        "f",
        "egyszerre",
        "egyik sem"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan éred el, hogy a pont gyakrabban jöjjön ki a random.choice-ból?",
       "v": [
        "többször teszem a listába",
        "előre teszem",
        "nagybetűvel írom",
        "kétszer hívom"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik, ha listában lévő 10 elemből a 10-es indexűt kéred?",
       "v": [
        "IndexError",
        "az utolsót kapod",
        "None",
        "az elsőt"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "felülről lefelé tervezés",
       "m": "a feladat lépésenkénti bontása egyre kisebb részekre"
      },
      {
       "f": "függvényhívás",
       "m": "a függvény lefuttatása a nevével és az átadott értékekkel"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/06-fuggvenyek-a-gyakorlatban.zip",
        "n": "06-fuggvenyek-a-gyakorlatban.zip",
        "m": 2965
       },
       "l": [
        {
         "u": "10/programok/06-fuggvenyek-a-gyakorlatban/01-ako.py",
         "n": "01-ako.py",
         "m": 122
        },
        {
         "u": "10/programok/06-fuggvenyek-a-gyakorlatban/02-szam-betukkel.py",
         "n": "02-szam-betukkel.py",
         "m": 245
        },
        {
         "u": "10/programok/06-fuggvenyek-a-gyakorlatban/03-nevelo-fuggveny.py",
         "n": "03-nevelo-fuggveny.py",
         "m": 289
        },
        {
         "u": "10/programok/06-fuggvenyek-a-gyakorlatban/04-hangrend.py",
         "n": "04-hangrend.py",
         "m": 703
        },
        {
         "u": "10/programok/06-fuggvenyek-a-gyakorlatban/05-monogram.py",
         "n": "05-monogram.py",
         "m": 223
        },
        {
         "u": "10/programok/06-fuggvenyek-a-gyakorlatban/05-osszeadas-es-osztas.py",
         "n": "05-osszeadas-es-osztas.py",
         "m": 238
        },
        {
         "u": "10/programok/06-fuggvenyek-a-gyakorlatban/06-ako2.py",
         "n": "06-ako2.py",
         "m": 277
        },
        {
         "u": "10/programok/06-fuggvenyek-a-gyakorlatban/08-vogon.py",
         "n": "08-vogon.py",
         "m": 989
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "cim": "Típusalgoritmusok",
   "leckek": [
    {
     "id": "sszegzstlageldntskivlasz67-70",
     "cim": "Összegzés, átlag, eldöntés, kiválasztás",
     "o": "67–70",
     "cel": [
      "felismered, melyik típusalgoritmus kell a feladathoz",
      "részletesen és röviden is megírod",
      "eldöntöd, elég-e a rövid forma"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **típusalgoritmus** (programozási tétel) bevált recept gyakori feladatokra. Lépkedd végig az ábrát!"
      },
      {
       "t": "abra",
       "s": "tipus"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Algoritmus",
         "Eredmény"
        ],
        [
         "Mennyi összesen? Átlagosan?",
         "sorozatszámítás",
         "szám"
        ],
        [
         "Van-e ilyen?",
         "eldöntés",
         "igaz/hamis"
        ],
        [
         "Tudom, hogy van. Hol?",
         "kiválasztás",
         "sorszám vagy érték"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Sorozatszámítás"
      },
      {
       "t": "p",
       "s": "Egy taxis fuvarjainak bevételei:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "bevételek = [12, 5, 8, 23, 7]\nösszeg = 0\nfor b in bevételek:\n    összeg += b\nprint('Összesen:', összeg)\nprint('Átlag:', összeg / len(bevételek))\nprint('Röviden:', sum(bevételek))"
      },
      {
       "t": "h",
       "s": "Eldöntés"
      },
      {
       "t": "p",
       "s": "Volt-e 20-nál nagyobb fuvar? Az első találatnál **break**: fölösleges tovább keresni."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "bevételek = [12, 5, 8, 23, 7]\nvolt = False\nfor b in bevételek:\n    if b > 20:\n        volt = True\n        break\nprint(volt)\nprint(8 in bevételek)"
      },
      {
       "t": "h",
       "s": "Kiválasztás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "bevételek = [12, 5, 8, 23, 7]\nfor i in range(len(bevételek)):\n    if bevételek[i] == 8:\n        break\nprint(i + 1, '. fuvar')\nprint(bevételek.index(8) + 1, '. fuvar')"
      },
      {
       "t": "tipp",
       "s": "A rövid formák (sum, in, index) csak akkor jók, ha **minden elemet** vagy **pontos értéket** nézel. Feltételhez a hosszabb forma kell."
      },
      {
       "t": "hiba",
       "s": "Az eldöntésnél ne írj `else: volt = False` ágat! Az utolsó elem felülírná a korábbi találatot."
      },
      {
       "t": "h",
       "s": "Rövid vagy részletes?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Ha…",
         "akkor"
        ],
        [
         "minden elem kell",
         "`sum()`, `len()`, `max()`"
        ],
        [
         "pontos érték kell",
         "`in`, `index()`, `count()`"
        ],
        [
         "**feltétel** kell (nagyobb, páros, hosszabb)",
         "részletes, ciklussal"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A róka libái: a 3 kilósnál nagyobbakat elveszi a farkas. Az összes tömeg `sum()`, de ami a **rókának marad**, az feltételes:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "libák = [1, 5, 2, 3, 4]\nmarad = 0\ndb = 0\nfor liba in libák:\n    if liba <= 3:\n        marad += liba\n        db += 1\nprint('Összesen', marad, 'kg,', db, 'liba')\nif db > 0:\n    print('Átlag:', marad / db)"
      },
      {
       "t": "p",
       "s": "A `db > 0` vizsgálat nem fölösleges: ha minden libát elvitt a farkas, **nullával osztanál**."
      },
      {
       "t": "h",
       "s": "Eldöntés az előző elemhez képest"
      },
      {
       "t": "p",
       "s": "Volt-e olyan nap, amikor kisebb libát hozott, mint előző nap? Itt index kell:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "libák = [1, 5, 2, 3, 4]\nvolt = False\nfor i in range(1, len(libák)):\n    if libák[i] < libák[i-1]:\n        volt = True\n        break\nprint(volt)"
      }
     ],
     "gy": [
      {
       "f": "Egy róka libái: 2.5, 3.2, 1.9, 4.1 kg. Mennyi az átlag, és van-e 4 kg-nál nehezebb?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "libák = [2.5, 3.2, 1.9, 4.1]\nprint('Átlag:', round(sum(libák) / len(libák), 2))\nvan = False\nfor l in libák:\n    if l > 4:\n        van = True\n        break\nprint('Van 4 kg feletti:', van)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "libák = [2.5, 3.2, 1.9, 4.1]\n",
        "t": [
         {
          "ki": [
           2.925
          ]
         }
        ],
        "n": "Az átlagot és azt is írd ki, hogy van-e (True vagy igen, van)!"
       }
      },
      {
       "f": "Add össze csak a páros számokat a [3, 8, 5, 10, 4] listában!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "összeg = 0\nfor sz in [3, 8, 5, 10, 4]:\n    if sz % 2 == 0:\n        összeg += sz\nprint(összeg)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "számok = [3, 8, 5, 10, 4]\n",
        "t": [
         {
          "ki": [
           22
          ]
         }
        ]
       }
      },
      {
       "f": "Hányadik napon hozott a róka először legalább 3 kilós libát? Adatok: 1, 5, 2, 3, 4.",
       "m": [
        {
         "t": "p",
         "s": "Tudjuk, hogy van ilyen, ezért ez **kiválasztás**. A kiírásnál +1, mert az ember 1-től számol."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "libák = [1, 5, 2, 3, 4]\nfor i in range(len(libák)):\n    if libák[i] >= 3:\n        hol = i\n        break\nprint(hol + 1)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "libák = [1, 5, 2, 3, 4]\n",
        "t": [
         {
          "ki": [
           2
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "„Volt-e kettes a félévben?” Melyik algoritmus?",
       "v": [
        "eldöntés",
        "összegzés",
        "megszámolás",
        "maximumkiválasztás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell a break az eldöntésnél?",
       "v": [
        "az első találat után nincs mit keresni",
        "különben hibát ad",
        "hogy több találat legyen",
        "hogy nullázza a listát"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az összeg kezdőértéke?",
       "v": [
        "0",
        "1",
        "az első elem kétszerese",
        "None"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi sum([4, 6, 10])?",
       "v": [
        "20"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyikhez elég a `sum()`?",
       "v": [
        "az összes bevételhez",
        "a 10 fölötti bevételek összegéhez",
        "a páros számok összegéhez",
        "a leghosszabb szóhoz"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől óv a `if db > 0` az átlag előtt?",
       "v": [
        "a nullával osztástól",
        "a negatív számtól",
        "a végtelen ciklustól",
        "az elgépeléstől"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "típusalgoritmus",
       "m": "gyakori feladatot megoldó, bevált algoritmus, más néven programozási tétel"
      },
      {
       "f": "sorozatszámítás",
       "m": "a sorozat elemeiből egy érték, például összeg képzése"
      },
      {
       "f": "eldöntés",
       "m": "van-e adott tulajdonságú elem"
      },
      {
       "f": "kiválasztás",
       "m": "a biztosan létező adott tulajdonságú elem megkeresése"
      },
      {
       "f": "átlagolás",
       "m": "az összeg és a darabszám hányadosa; üres listánál nem értelmezhető"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/07-tipusalgoritmusok1.zip",
        "n": "07-tipusalgoritmusok1.zip",
        "m": 4906
       },
       "l": [
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-01a-sorozatszamitas-osszegzes.py",
         "n": "tipusalgoritmusok-01a-sorozatszamitas-osszegzes.py",
         "m": 194
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-01b-sorozatszamitas-osszegzes.py",
         "n": "tipusalgoritmusok-01b-sorozatszamitas-osszegzes.py",
         "m": 120
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-02-sorozatszamitas-osszegzes-roka.py",
         "n": "tipusalgoritmusok-02-sorozatszamitas-osszegzes-roka.py",
         "m": 192
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-03a-sorozatszamitas-atlagolas.py",
         "n": "tipusalgoritmusok-03a-sorozatszamitas-atlagolas.py",
         "m": 196
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-03b-sorozatszamitas-atlagolas.py",
         "n": "tipusalgoritmusok-03b-sorozatszamitas-atlagolas.py",
         "m": 157
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-03c-sorozatszamitas-atlagolas.py",
         "n": "tipusalgoritmusok-03c-sorozatszamitas-atlagolas.py",
         "m": 155
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-04-sorozatszamitas-atlagolas-roka.py",
         "n": "tipusalgoritmusok-04-sorozatszamitas-atlagolas-roka.py",
         "m": 239
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-05a-eldontes.py",
         "n": "tipusalgoritmusok-05a-eldontes.py",
         "m": 215
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-05b-eldontes.py",
         "n": "tipusalgoritmusok-05b-eldontes.py",
         "m": 111
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-06a-eldontes-roka.py",
         "n": "tipusalgoritmusok-06a-eldontes-roka.py",
         "m": 210
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-06b-eldontes-roka.py",
         "n": "tipusalgoritmusok-06b-eldontes-roka.py",
         "m": 293
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-07a-kivalasztas.py",
         "n": "tipusalgoritmusok-07a-kivalasztas.py",
         "m": 222
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-07b-kivalasztas.py",
         "n": "tipusalgoritmusok-07b-kivalasztas.py",
         "m": 116
        },
        {
         "u": "10/programok/07-tipusalgoritmusok1/tipusalgoritmusok-08-kivalasztas-roka.py",
         "n": "tipusalgoritmusok-08-kivalasztas-roka.py",
         "m": 249
        }
       ]
      }
     ]
    },
    {
     "id": "keressmegszmolsmaximum71-80",
     "cim": "Keresés, megszámolás, maximum",
     "o": "71–80",
     "cel": [
      "keresel úgy, hogy lehet, hogy nincs találat",
      "megszámolsz, és legnagyobbat, legkisebbet választasz"
     ],
     "b": [
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Algoritmus"
        ],
        [
         "Van-e, és ha igen, hol?",
         "keresés = eldöntés + kiválasztás"
        ],
        [
         "Hány ilyen van?",
         "megszámolás"
        ],
        [
         "Melyik a legnagyobb?",
         "maximumkiválasztás"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Keresés"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "számlák = [6.5, 12.0, 8.2, 15.5]\nhol = None\nfor i in range(len(számlák)):\n    if számlák[i] > 10:\n        hol = i\n        break\nif hol is None:\n    print('Nem volt ilyen vendég.')\nelse:\n    print(hol + 1, '. vendég')"
      },
      {
       "t": "p",
       "s": "A `None` jelentése: „semmi”. Azért jobb, mint a 0, mert a 0 érvényes sorszám."
      },
      {
       "t": "h",
       "s": "Megszámolás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "számlák = [6.5, 12.0, 8.2, 15.5]\ndb = 0\nfor sz in számlák:\n    if sz > 10:\n        db += 1\nprint(db, 'vendég fizetett 10 fontnál többet')"
      },
      {
       "t": "h",
       "s": "Maximum- és minimumkiválasztás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "számlák = [6.5, 12.0, 8.2, 15.5]\nlegnagyobb = számlák[0]\nfor sz in számlák:\n    if sz > legnagyobb:\n        legnagyobb = sz\nprint(legnagyobb, max(számlák), min(számlák))\nprint('Hányadik:', számlák.index(max(számlák)) + 1)"
      },
      {
       "t": "hiba",
       "s": "Ha a kezdőérték 0, negatív számok között hibás a maximum. Kezdj mindig az **első elemmel**!"
      },
      {
       "t": "tipp",
       "s": "Az **utolsó** találathoz hagyd ki a break-et: a későbbi találat felülírja a korábbit. Vagy járd be hátulról."
      }
     ],
     "gy": [
      {
       "f": "Hőmérsékletek: -3, -8, -1, -5. Melyik nap volt a legmelegebb?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "h = [-3, -8, -1, -5]\nlegjobb = 0\nfor i in range(len(h)):\n    if h[i] > h[legjobb]:\n        legjobb = i\nprint(legjobb + 1, '. nap,', h[legjobb], 'fok')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "h = [-3, -8, -1, -5]\n",
        "t": [
         {
          "ki": [
           3,
           -1
          ]
         }
        ],
        "n": "Írd ki a nap sorszámát (1-től) és a hőmérsékletet!"
       }
      },
      {
       "f": "Egy szövegben hány szó végén áll mondatvégi írásjel?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "szöveg = 'Én elmentem a vásárba. Vettem egy tyúkot! Mit mond?'\ndb = 0\nfor szó in szöveg.split():\n    if szó[-1] in '.!?':\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "szöveg = 'Én elmentem a vásárba. Vettem egy tyúkot! Mit mond?'\n",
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
       "f": "Melyik algoritmus kell? a) Hány liba nehezebb 3 kg-nál? b) Volt-e 1 kg alatti, és hányadik? c) Mennyi a könnyűek összsúlya?",
       "m": [
        {
         "t": "p",
         "s": "a) megszámolás, b) keresés, c) sorozatszámítás feltétellel."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mivel jelöljük, hogy nincs találat?",
       "v": [
        "None",
        "0",
        "1",
        "-0"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért az első elemmel indul a maximum?",
       "v": [
        "negatív számokra is jó legyen",
        "gyorsabb",
        "kötelező a nyelvben",
        "mert az a legnagyobb"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan kapod az utolsó találatot?",
       "v": [
        "nem írsz break-et",
        "kettőt írsz",
        "None-t adsz vissza",
        "nullával kezdesz"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi max([3, -7, 9, 2])?",
       "v": [
        "9"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "keresés",
       "m": "eldönti, van-e adott elem, és megadja a helyét"
      },
      {
       "f": "megszámolás",
       "m": "az adott tulajdonságú elemek darabszáma"
      },
      {
       "f": "None",
       "m": "a Python „nincs érték” jele"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/08-tipuslagoritmusok2.zip",
        "n": "08-tipuslagoritmusok2.zip",
        "m": 2440
       },
       "l": [
        {
         "u": "10/programok/08-tipuslagoritmusok2/tipusalgoritmusok-09a-kereses.py",
         "n": "tipusalgoritmusok-09a-kereses.py",
         "m": 324
        },
        {
         "u": "10/programok/08-tipuslagoritmusok2/tipusalgoritmusok-09b-kereses.py",
         "n": "tipusalgoritmusok-09b-kereses.py",
         "m": 184
        },
        {
         "u": "10/programok/08-tipuslagoritmusok2/tipusalgoritmusok-11-megszamolas.py",
         "n": "tipusalgoritmusok-11-megszamolas.py",
         "m": 132
        },
        {
         "u": "10/programok/08-tipuslagoritmusok2/tipusalgoritmusok-12-megszamolas-roka.py",
         "n": "tipusalgoritmusok-12-megszamolas-roka.py",
         "m": 174
        },
        {
         "u": "10/programok/08-tipuslagoritmusok2/tipusalgoritmusok-13a-maximumkivalasztas.py",
         "n": "tipusalgoritmusok-13a-maximumkivalasztas.py",
         "m": 200
        },
        {
         "u": "10/programok/08-tipuslagoritmusok2/tipusalgoritmusok-13b-maximumkivalasztas.py",
         "n": "tipusalgoritmusok-13b-maximumkivalasztas.py",
         "m": 175
        },
        {
         "u": "10/programok/08-tipuslagoritmusok2/tipusalgoritmusok-14-maximumkivalasztas-roka.py",
         "n": "tipusalgoritmusok-14-maximumkivalasztas-roka.py",
         "m": 279
        }
       ]
      }
     ]
    },
    {
     "id": "tpusalgoritmusedzalondon74-80",
     "cim": "Típusalgoritmus-edző: a londoni pincér",
     "o": "74–80",
     "cel": [
      "felismered a feladat típusát, mielőtt kódolnál",
      "tizenkét rövid programot írsz meg ugyanarra az adatra"
     ],
     "b": [
      {
       "t": "p",
       "s": "Egy pincér tárcájának mozgásai fontban. Pozitív: neki fizettek; negatív: ő vett ki pénzt."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]\nprint(len(bevételek), 'mozgás, a végén', round(sum(bevételek), 2), 'font')"
      },
      {
       "t": "h",
       "s": "Először nevezd meg!"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Típus",
         "Forma"
        ],
        [
         "Vásárolt-e valamit?",
         "eldöntés",
         "részletes"
        ],
        [
         "Mennyi van a végén?",
         "összegzés",
         "`sum`"
        ],
        [
         "Hányszor kapott pennyt is?",
         "megszámolás",
         "részletes"
        ],
        [
         "Mi volt a legnagyobb számla?",
         "maximum",
         "`max`"
        ],
        [
         "Hányadik fizetett 9 fontot?",
         "kiválasztás",
         "`index`"
        ],
        [
         "Ki volt az első, aki 10 fölött fizetett?",
         "keresés",
         "részletes"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Trükkök"
      },
      {
       "t": "ul",
       "s": [
        "**Törtrész:** `x % 1`. A 19.35 % 1 eredménye 0.35 körül van.",
        "**Kerekítés:** a kettes számrendszerbeli tárolás miatt 0.3500000000000014 jön ki. `round(x, 2)` rendet tesz.",
        "**Hátulról keresés:** `range(len(l) - 1, -1, -1)` az utolsó elemtől a 0-dikig megy. Így az **utolsó** találatnál azonnal megállhatsz.",
        "**Nincs biztos kezdőérték?** Ha feltételes minimumot keresel (a legkisebb a 4 kg fölöttiek közül), kezdj `None`-nal:"
       ]
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "libák = [1, 5, 2, 3, 4]\nlegkisebb = None\nfor l in libák:\n    if l >= 4 and (legkisebb is None or l < legkisebb):\n        legkisebb = l\nprint(legkisebb)"
      },
      {
       "t": "hiba",
       "s": "Aki 100-ról indítja a legkisebbet, annál üres esetben „százkilós liba” az eredmény. A `None` őszintén megmondja: nem volt ilyen."
      }
     ],
     "gy": [
      {
       "f": "Hányszor kapott a pincér pennyt is (pozitív és van törtrésze)?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]\ndb = 0\nfor b in bevételek:\n    if b > 0 and b % 1 != 0:\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]\n",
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
       "f": "Hány pennyt kapott összesen? (1 font = 100 penny)",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]\nössz = 0\nfor b in bevételek:\n    if b > 0:\n        össz += b % 1\nprint(round(össz * 100))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]\n",
        "t": [
         {
          "ki": [
           45
          ]
         }
        ]
       }
      },
      {
       "f": "Hányadik mozgás volt az utolsó, amikor 10 fontnál többet fizettek? Hátulról keress!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20, 4]\nhol = None\nfor i in range(len(bevételek) - 1, -1, -1):\n    if bevételek[i] > 10:\n        hol = i\n        break\nif hol is None:\n    print('nem volt')\nelse:\n    print(hol + 1)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20, 4]\n",
        "t": [
         {
          "ki": [
           8
          ]
         }
        ]
       }
      },
      {
       "f": "Volt-e vendég, aki csupa ötfontossal fizethetett?",
       "m": [
        {
         "t": "p",
         "s": "Ez eldöntés: pozitív, és 5-tel osztva 0 a maradék."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]\nvolt = False\nfor b in bevételek:\n    if b > 0 and b % 5 == 0:\n        volt = True\n        break\nprint(volt)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]\n",
        "t": [
         {
          "ki": [
           "true"
          ],
          "nem": [
           "false"
          ]
         }
        ],
        "n": "True vagy False legyen a kiírásban!"
       }
      },
      {
       "f": "A főnök vendégenként fél fontot ad. Mennyi a fizetése? (Vendég, aki fizetett neki.)",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]\nvendég = 0\nfor b in bevételek:\n    if b > 0:\n        vendég += 1\nprint(vendég * 0.5)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]\n",
        "t": [
         {
          "ki": [
           3.5
          ]
         }
        ]
       }
      },
      {
       "f": "Hány betűs a legrövidebb szó ebben: Én elmentem a vásárba fél pénzen?",
       "m": [
        {
         "t": "p",
         "s": "A hosszakat hasonlítjuk, nem a szavakat."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "mondat = 'Én elmentem a vásárba fél pénzen'.split()\nlegkevesebb = len(mondat[0])\nfor szó in mondat:\n    if len(szó) < legkevesebb:\n        legkevesebb = len(szó)\nprint(legkevesebb)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "mondat = 'Én elmentem a vásárba fél pénzen'.split()\n",
        "t": [
         {
          "ki": [
           1
          ]
         }
        ]
       }
      },
      {
       "f": "Írj függvényt, amely visszaadja egy mondat nagybetűvel kezdődő szavainak sorszámát listában!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def nagybetűsek(szavak):\n    helyek = []\n    for i in range(len(szavak)):\n        if szavak[i][0].isupper():\n            helyek.append(i + 1)\n    return helyek\n\nprint(nagybetűsek(['Én', 'és', 'Peti', 'Egerbe', 'megyünk']))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def nagybetűsek(szavak):\n    ",
        "t": [
         {
          "ki": [
           "[1, 3, 4]"
          ],
          "hiv": "print(nagybetűsek(['Én', 'és', 'Peti', 'Egerbe', 'megyünk']))"
         },
         {
          "ki": [
           "[]"
          ],
          "hiv": "print(nagybetűsek(['alma']))"
         }
        ],
        "n": "A függvény neve: nagybetűsek(szavak). Szavak listáját kapja, a sorszám 1-től indul."
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "„Hányadik vendég fizetett pontosan 9 fontot, ha tudjuk, hogy volt ilyen?”",
       "v": [
        "kiválasztás",
        "összegzés",
        "megszámolás",
        "maximumkiválasztás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a `range(4, -1, -1)`?",
       "v": [
        "4, 3, 2, 1, 0",
        "4, 3, 2, 1",
        "0, 1, 2, 3, 4",
        "semmit"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért a None a jó kezdőérték feltételes minimumnál?",
       "v": [
        "megkülönbözteti, ha egyetlen megfelelő elem sincs",
        "mert az a legkisebb szám",
        "mert gyorsabb",
        "mert kötelező"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mennyi `7.25 % 1`?",
       "v": [
        "0.25",
        "7",
        "1",
        "0"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik típusalgoritmus kell: „Hány liba nehezebb 3 kilónál?”",
       "v": [
        "megszámolás"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "feltételes minimum",
       "m": "az adott tulajdonságú elemek közül a legkisebb"
      },
      {
       "f": "részletes forma",
       "m": "a típusalgoritmus ciklussal kiírt változata, feltételhez ez kell"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/09-tipusalgoritmusok3.zip",
        "n": "09-tipusalgoritmusok3.zip",
        "m": 6308
       },
       "l": [
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-15-pincer-01.py",
         "n": "tipusalgoritmusok-15-pincer-01.py",
         "m": 322
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-16-pincer-02.py",
         "n": "tipusalgoritmusok-16-pincer-02.py",
         "m": 129
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-17-pincer-03.py",
         "n": "tipusalgoritmusok-17-pincer-03.py",
         "m": 289
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-18-pincer-04.py",
         "n": "tipusalgoritmusok-18-pincer-04.py",
         "m": 307
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-19-pincer-05.py",
         "n": "tipusalgoritmusok-19-pincer-05.py",
         "m": 322
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-20-pincer-06.py",
         "n": "tipusalgoritmusok-20-pincer-06.py",
         "m": 131
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-21-pincer-07.py",
         "n": "tipusalgoritmusok-21-pincer-07.py",
         "m": 404
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-22-pincer-08.py",
         "n": "tipusalgoritmusok-22-pincer-08.py",
         "m": 153
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-23-pincer-09.py",
         "n": "tipusalgoritmusok-23-pincer-09.py",
         "m": 390
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-25-pincer-11.py",
         "n": "tipusalgoritmusok-25-pincer-11.py",
         "m": 225
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-26-pincer-12.py",
         "n": "tipusalgoritmusok-26-pincer-12.py",
         "m": 236
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-27-enelmentemavasarba-01.py",
         "n": "tipusalgoritmusok-27-enelmentemavasarba-01.py",
         "m": 151
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-28-enelmentemavasarba-02.py",
         "n": "tipusalgoritmusok-28-enelmentemavasarba-02.py",
         "m": 316
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-29-enelmentemavasarba-03.py",
         "n": "tipusalgoritmusok-29-enelmentemavasarba-03.py",
         "m": 233
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-30-enelmentemavasarba-04.py",
         "n": "tipusalgoritmusok-30-enelmentemavasarba-04.py",
         "m": 222
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-31-enelmentemavasarba-05.py",
         "n": "tipusalgoritmusok-31-enelmentemavasarba-05.py",
         "m": 189
        },
        {
         "u": "10/programok/09-tipusalgoritmusok3/tipusalgoritmusok-32-enelmentemavasarba-06.py",
         "n": "tipusalgoritmusok-32-enelmentemavasarba-06.py",
         "m": 393
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "cim": "Összetett adatszerkezetek",
   "leckek": [
    {
     "id": "ktdimenzislistk81-84",
     "cim": "Kétdimenziós listák",
     "o": "81–84",
     "cel": [
      "táblázatszerű adatot tárolsz listák listájában",
      "sorok és oszlopok szerint is összesítesz",
      "objektumok adatait tárolod sorokban"
     ],
     "b": [
      {
       "t": "p",
       "s": "A sima lista egy sor. Ha minden eleme maga is lista, táblázatot kapsz."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "jelenlét = [\n    ['Anna', 1, 1, 0, 1],\n    ['Bence', 1, 0, 0, 1],\n    ['Csilla', 1, 1, 1, 1],\n]\nprint(jelenlét[1])\nprint(jelenlét[1][0])\nprint(jelenlét[0][3])"
      },
      {
       "t": "p",
       "s": "Az **első index a sor, a második az oszlop**. Mindkettő 0-tól indul."
      },
      {
       "t": "h",
       "s": "Soronként: ki hányszor volt itt?"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "jelenlét = [['Anna', 1, 1, 0, 1], ['Bence', 1, 0, 0, 1], ['Csilla', 1, 1, 1, 1]]\nfor sor in jelenlét:\n    print(sor[0], sum(sor[1:]))"
      },
      {
       "t": "h",
       "s": "Oszloponként: melyik nap volt itt mindenki?"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "jelenlét = [['Anna', 1, 1, 0, 1], ['Bence', 1, 0, 0, 1], ['Csilla', 1, 1, 1, 1]]\nfor nap in range(1, 5):\n    db = 0\n    for sor in jelenlét:\n        db += sor[nap]\n    if db == len(jelenlét):\n        print(nap, '. nap')"
      },
      {
       "t": "tipp",
       "s": "Soronként egyszerű, mert a sor maga egy lista. Oszloponként a külső ciklus az oszlopon megy."
      },
      {
       "t": "h",
       "s": "Egy sor = egy dolog"
      },
      {
       "t": "p",
       "s": "A sorok lehetnek diákok, az oszlopok a tulajdonságok. Ekkor **neked kell tudnod**, hogy a 2-es index a kor:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "osztály = [\n    ['Noémi', 'l', 15, 'noemi@hipp.hopp'],\n    ['Dezső', 'f', 17, 'dezso2@nyikk.nyekk'],\n    ['Gizella', 'l', 16, 'gizi@pikk.pakk'],\n    ['Edömér', 'f', 16, 'edo@itt.ott'],\n]\nössz = 0\nfor tag in osztály:\n    print(tag[0], '–', tag[3])\n    össz += tag[2]\nprint('Átlagéletkor:', össz / len(osztály))"
      },
      {
       "t": "h",
       "s": "Két út a legnagyobbhoz"
      },
      {
       "t": "p",
       "s": "Ki volt a legtöbbet jelen? **Egy ciklussal:** kiszámolod a sor összegét, és rögtön összeveted az eddigi legjobbal. **Két lépésben:** előbb új listába gyűjtöd az összegeket, aztán `max` és `index`:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "ív = [[1, 1, 1, 1, 1], [1, 1, 1, 1, 0], [1, 1, 1, 1, 0], [0, 1, 1, 1, 1]]\nösszegek = []\nfor sor in ív:\n    összegek.append(sum(sor))\nprint(összegek)\nprint(összegek.index(max(összegek)) + 1, '. zenész')"
      },
      {
       "t": "p",
       "s": "A második olvashatóbb, az első kevesebb memóriát kér. Ilyen kis adatnál az olvashatóság nyer."
      }
     ],
     "gy": [
      {
       "f": "Ki volt jelen a legtöbbször?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "jelenlét = [['Anna', 1, 1, 0, 1], ['Bence', 1, 0, 0, 1], ['Csilla', 1, 1, 1, 1]]\nlegtöbb = -1\nki = ''\nfor sor in jelenlét:\n    if sum(sor[1:]) > legtöbb:\n        legtöbb = sum(sor[1:])\n        ki = sor[0]\nprint(ki, legtöbb)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "jelenlét = [['Anna', 1, 1, 0, 1], ['Bence', 1, 0, 0, 1], ['Csilla', 1, 1, 1, 1]]\n",
        "t": [
         {
          "ki": [
           "Csilla"
          ],
          "nem": [
           "Anna",
           "Bence"
          ]
         }
        ]
       }
      },
      {
       "f": "Két bolt napi bevételei: [[120, 90, 150], [80, 200, 60]]. Mennyi az összes bevétel, és melyik napon volt a legnagyobb a két bolt közti különbség?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "b = [[120, 90, 150], [80, 200, 60]]\nprint(sum(b[0]) + sum(b[1]))\nlegjobb = 0\nfor n in range(3):\n    if abs(b[0][n] - b[1][n]) > abs(b[0][legjobb] - b[1][legjobb]):\n        legjobb = n\nprint(legjobb + 1, '. nap')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "b = [[120, 90, 150], [80, 200, 60]]\n",
        "t": [
         {
          "ki": [
           700,
           2
          ]
         }
        ],
        "n": "Írd ki az összes bevételt és a nap sorszámát (1-től)!"
       }
      },
      {
       "f": "Kérj be egy nevet, és írd ki az e-mail-címét az osztály listájából! Ha nincs ilyen, azt is jelezd!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "osztály = [['Noémi', 'noemi@hipp.hopp'], ['Dezső', 'dezso2@nyikk.nyekk'], ['Gizella', 'gizi@pikk.pakk']]\nnév = input('Név: ')\ncím = None\nfor tag in osztály:\n    if tag[0] == név:\n        cím = tag[1]\n        break\nif cím is None:\n    print('Nincs ilyen.')\nelse:\n    print(cím)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "osztály = [['Noémi', 'noemi@hipp.hopp'], ['Dezső', 'dezso2@nyikk.nyekk'], ['Gizella', 'gizi@pikk.pakk']]\n",
        "t": [
         {
          "be": [
           "Dezső"
          ],
          "ki": [
           "dezso2@nyikk.nyekk"
          ],
          "nem": [
           "gizi@",
           "noemi@",
           "nincs"
          ]
         },
         {
          "be": [
           "Béla"
          ],
          "ki": [
           "nincs ilyen"
          ]
         }
        ],
        "n": "Ha nincs a listában: Nincs ilyen."
       }
      },
      {
       "f": "Négy bolt heti bevételei (ezer Ft): melyiknél a legnagyobb a különbség a legjobb és a legrosszabb nap között?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "b = [[130, 156, 231, 112, 96, 311, 231],\n     [29, 15, 210, 11, 191, 14, 302],\n     [143, 222, 98, 101, 184, 201, 87],\n     [133, 132, 182, 121, 148, 199, 187]]\nlegjobb = 0\nhol = 0\nfor i in range(len(b)):\n    k = max(b[i]) - min(b[i])\n    if k > legjobb:\n        legjobb = k\n        hol = i\nprint(hol + 1, '. bolt:', legjobb)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "b = [[130, 156, 231, 112, 96, 311, 231],\n     [29, 15, 210, 11, 191, 14, 302],\n     [143, 222, 98, 101, 184, 201, 87],\n     [133, 132, 182, 121, 148, 199, 187]]\n",
        "t": [
         {
          "ki": [
           2,
           291
          ]
         }
        ],
        "n": "A bolt sorszámát (1-től) és a különbséget írd ki!"
       }
      },
      {
       "f": "Ugyanitt volt-e olyan nap, amikor a négy bolt együtt elérte a 600 ezer forintot? Melyik napokon?",
       "m": [
        {
         "t": "p",
         "s": "Oszloponként összegzünk: a külső ciklus a nap."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "b = [[130, 156, 231, 112, 96, 311, 231],\n     [29, 15, 210, 11, 191, 14, 302],\n     [143, 222, 98, 101, 184, 201, 87],\n     [133, 132, 182, 121, 148, 199, 187]]\nfor nap in range(7):\n    össz = 0\n    for bolt in b:\n        össz += bolt[nap]\n    if össz >= 600:\n        print(nap + 1, '. nap:', össz)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "b = [[130, 156, 231, 112, 96, 311, 231],\n     [29, 15, 210, 11, 191, 14, 302],\n     [143, 222, 98, 101, 184, 201, 87],\n     [133, 132, 182, 121, 148, 199, 187]]\n",
        "t": [
         {
          "ki": [
           3,
           721,
           5,
           619,
           6,
           725,
           7,
           807
          ],
          "sor": 1
         }
        ],
        "n": "A megfelelő napok sorszámát (1-től) és összegét írd ki!"
       }
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "t = [[1, 2], [3, 4], [5, 6]]. Mennyi t[2][0]?",
       "v": [
        "5"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad len(t), ha t = [[1, 2], [3, 4], [5, 6]]?",
       "v": [
        "3",
        "6",
        "2",
        "1"
       ],
       "m": "A sorok számát."
      },
      {
       "t": "v",
       "k": "Mit jelent a második index?",
       "v": [
        "az oszlopot",
        "a sort",
        "az elemszámot",
        "a típust"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a sor[1:]?",
       "v": [
        "az első elem kivételével mindent",
        "csak az első elemet",
        "az utolsót",
        "az egész sort"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Oszloponkénti összegzésnél melyik ciklus a külső?",
       "v": [
        "az oszlopoké",
        "a soroké",
        "mindegy, mert egy ciklus elég",
        "egyik sem"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "kétdimenziós lista",
       "m": "listákat tartalmazó lista, táblázatszerű adatszerkezet"
      },
      {
       "f": "objektum (adatként)",
       "m": "egy dolog, amelyet tulajdonságaival írunk le, például egy diák"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/10-2d-listak.zip",
        "n": "10-2d-listak.zip",
        "m": 3731
       },
       "l": [
        {
         "u": "10/programok/10-2d-listak/2dlistak-01-jelenleti-iv.py",
         "n": "2dlistak-01-jelenleti-iv.py",
         "m": 318
        },
        {
         "u": "10/programok/10-2d-listak/2dlistak-02-jelenletek_szama-1.py",
         "n": "2dlistak-02-jelenletek_szama-1.py",
         "m": 316
        },
        {
         "u": "10/programok/10-2d-listak/2dlistak-03-jelenletek_szama-2.py",
         "n": "2dlistak-03-jelenletek_szama-2.py",
         "m": 247
        },
        {
         "u": "10/programok/10-2d-listak/2dlistak-04-jelenletek_szama-3.py",
         "n": "2dlistak-04-jelenletek_szama-3.py",
         "m": 251
        },
        {
         "u": "10/programok/10-2d-listak/2dlistak-05a-legtobbet-jelen-levo.py",
         "n": "2dlistak-05a-legtobbet-jelen-levo.py",
         "m": 420
        },
        {
         "u": "10/programok/10-2d-listak/2dlistak-05b-legtobbet-jelen-levo.py",
         "n": "2dlistak-05b-legtobbet-jelen-levo.py",
         "m": 401
        },
        {
         "u": "10/programok/10-2d-listak/2dlistak-07-nap-amikor-mindenki-itt-volt.py",
         "n": "2dlistak-07-nap-amikor-mindenki-itt-volt.py",
         "m": 390
        },
        {
         "u": "10/programok/10-2d-listak/2dlistak-08-nevek-emailek.py",
         "n": "2dlistak-08-nevek-emailek.py",
         "m": 293
        },
        {
         "u": "10/programok/10-2d-listak/2dlistak-09-osztaly-atlageletkora.py",
         "n": "2dlistak-09-osztaly-atlageletkora.py",
         "m": 355
        },
        {
         "u": "10/programok/10-2d-listak/2dlistak-10-fiuk-lanyok.py",
         "n": "2dlistak-10-fiuk-lanyok.py",
         "m": 526
        }
       ]
      }
     ]
    },
    {
     "id": "sztrak85-90",
     "cim": "Szótárak",
     "o": "85–90",
     "cel": [
      "kulcs–érték párokban tárolsz adatot",
      "objektumokat írsz le szótárral, és feldolgozod őket",
      "egymásba ágyazott szótárt használsz, és tudatosan választasz adatszerkezetet"
     ],
     "b": [
      {
       "t": "p",
       "s": "A listában sorszám szerint, a **szótárban** név (kulcs) szerint keresel."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szótár = {'alma': 'apple', 'fa': 'tree', 'kacsa': 'duck'}\nprint(szótár['fa'])\nszótár['hat'] = 'six'\nprint(len(szótár))\nfor magyar, angol in szótár.items():\n    print(magyar, '→', angol)\nprint('kutya' in szótár)\nprint(szótár.get('kutya', 'nincs ilyen szó'))"
      },
      {
       "t": "ul",
       "s": [
        "Egy kulcs csak egyszer szerepelhet; új értékadás felülírja.",
        "`keys()` a kulcsok, `values()` az értékek, `items()` a párok."
       ]
      },
      {
       "t": "hiba",
       "s": "`szótár['kutya']` KeyError hibát ad, ha nincs ilyen kulcs. Előtte kérdezd meg `in`-nel, vagy használd a `get`-et."
      },
      {
       "t": "h",
       "s": "Objektumok szótárban"
      },
      {
       "t": "p",
       "s": "A `diák['kor']` sokkal beszédesebb, mint a `diák[2]`:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "osztály = [\n    {'név': 'Anna', 'nem': 'lány', 'kor': 16},\n    {'név': 'Bence', 'nem': 'fiú', 'kor': 15},\n    {'név': 'Csilla', 'nem': 'lány', 'kor': 17},\n]\nösszeg = 0\nlányok = 0\nfor d in osztály:\n    összeg += d['kor']\n    if d['nem'] == 'lány':\n        lányok += 1\nprint('Átlagéletkor:', összeg / len(osztály))\nprint('Lányok:', lányok, 'fiúk:', len(osztály) - lányok)"
      },
      {
       "t": "h",
       "s": "Számolás szótárral"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szöveg = 'abrakadabra'\ndb = {}\nfor b in szöveg:\n    db[b] = db.get(b, 0) + 1\nprint(db)"
      },
      {
       "t": "h",
       "s": "Szótár a szótárban"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "osztály = {\n    'Noémi': {'nem': 'l', 'kor': 15},\n    'Dezső': {'nem': 'f', 'kor': 17},\n    'Gizella': {'nem': 'l', 'kor': 16},\n}\nprint(osztály['Dezső']['kor'])\nosztály['Edömér'] = {'nem': 'f', 'kor': 16}\nosztály['Noémi']['kor'] = 16\ndel osztály['Gizella']\nfor név, adat in osztály.items():\n    print(név, adat['kor'])"
      },
      {
       "t": "p",
       "s": "Nem kell keresni, a név **azonnal** megadja az adatot. Az ára: két azonos nevű diák nem fér bele, mert a kulcs egyedi. Ilyenkor kulcsnak azonosítót válassz."
      },
      {
       "t": "h",
       "s": "Lista vagy szótár?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Helyzet",
         "Jobb választás"
        ],
        [
         "sorrend számít, sorszám szerint nézem",
         "lista"
        ],
        [
         "név szerint keresek",
         "szótár"
        ],
        [
         "sok egyforma dolog, mindnek több tulajdonsága",
         "szótárak listája"
        ],
        [
         "fordítva is keresnék (angol → magyar)",
         "második, megfordított szótár"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Fred Brooks, Linus Torvalds és Guido van Rossum is hasonlót tanácsol a programozóknak: az **adatszerkezetet** gondold végig először. Ha az jó, a kód szinte magától megíródik; ha rossz, később mindent újra kell írni."
      }
     ],
     "gy": [
      {
       "f": "Írj szótárprogramot, amely üres sorig kérdezi a magyar szavakat, és kiírja az angolt!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "szótár = {'asztal': 'table', 'kacsa': 'duck', 'papucs': 'slippers'}\nszó = input('Magyar szó: ')\nwhile szó != '':\n    if szó in szótár:\n        print(szótár[szó])\n    else:\n        print('Ezt még nem tudom.')\n    szó = input('Magyar szó: ')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "szótár = {'asztal': 'table', 'kacsa': 'duck', 'papucs': 'slippers'}\n",
        "t": [
         {
          "be": [
           "kacsa",
           "asztal",
           ""
          ],
          "ki": [
           "duck",
           "table"
          ],
          "nem": [
           "nem tudom"
          ]
         },
         {
          "be": [
           "ház",
           ""
          ],
          "ki": [
           "nem tudom"
          ]
         }
        ],
        "n": "Az ismeretlen szóra írd ki: Ezt még nem tudom."
       }
      },
      {
       "f": "Országok népessége két évben: {'A': [900, 950], 'B': [500, 480]}. Hol csökkent?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "n = {'A': [900, 950], 'B': [500, 480]}\nfor ország, adat in n.items():\n    if adat[1] < adat[0]:\n        print(ország)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "n = {'A': [900, 950], 'B': [500, 480]}\n",
        "t": [
         {
          "ki": [
           "B"
          ],
          "nem": [
           "A"
          ]
         }
        ]
       }
      },
      {
       "f": "Fordítsd meg a magyar–angol szótárt angol–magyarra!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "szótár = {'nagy': 'big', 'pici': 'tiny', 'szarvas': 'deer'}\nfordított = {}\nfor magyar, angol in szótár.items():\n    fordított[angol] = magyar\nprint(fordított['deer'])"
        }
       ],
       "e": {
        "ny": "py",
        "k": "szótár = {'nagy': 'big', 'pici': 'tiny', 'szarvas': 'deer'}\nfordított = {}\n",
        "t": [
         {
          "ki": [
           "szarvas",
           "nagy"
          ],
          "hiv": "print(fordított['deer'], fordított['big'])"
         }
        ],
        "n": "A fordított szótár neve: fordított"
       }
      },
      {
       "f": "Melyik országban volt olyan időszak, amikor csökkent a népesség? Írj függvényt, amely egy számlistáról eldönti, van-e benne csökkenés!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def volt_csökkenés(számok):\n    for i in range(1, len(számok)):\n        if számok[i] < számok[i-1]:\n            return True\n    return False\n\nországok = {'Franciaország': [5000, 6500, 15000, 58805], 'Olaszország': [7000, 5000, 10500, 57592], 'Nagy-Britannia': [800, 2000, 3942, 59237]}\nfor ország, adat in országok.items():\n    if volt_csökkenés(adat):\n        print(ország)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "országok = {'Franciaország': [5000, 6500, 15000, 58805], 'Olaszország': [7000, 5000, 10500, 57592], 'Nagy-Britannia': [800, 2000, 3942, 59237]}\n",
        "t": [
         {
          "ki": [
           "Olaszország"
          ],
          "nem": [
           "Franciaország",
           "Nagy-Britannia"
          ]
         }
        ]
       }
      },
      {
       "f": "Hányszorosára nőtt az egyes országok népessége az első adattól az utolsóig? Írd ki, melyiké a legnagyobb!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "országok = {'Franciaország': [5000, 6500, 15000, 58805], 'Olaszország': [7000, 5000, 10500, 57592], 'Nagy-Britannia': [800, 2000, 3942, 59237]}\nlegjobb = 0\nhol = ''\nfor ország, adat in országok.items():\n    arány = adat[-1] / adat[0]\n    if arány > legjobb:\n        legjobb = arány\n        hol = ország\nprint(hol, round(legjobb, 1))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "országok = {'Franciaország': [5000, 6500, 15000, 58805], 'Olaszország': [7000, 5000, 10500, 57592], 'Nagy-Britannia': [800, 2000, 3942, 59237]}\n",
        "t": [
         {
          "ki": [
           "Nagy-Britannia",
           74.0
          ],
          "nem": [
           "Olaszország"
          ]
         }
        ],
        "n": "A legnagyobb arányú ország nevét és az egy tizedesre kerekített arányt írd ki!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi szerint keresünk a szótárban?",
       "v": [
        "kulcs szerint",
        "sorszám szerint",
        "érték szerint",
        "ábécérendben"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik, ha létező kulcsnak új értéket adsz?",
       "v": [
        "felülíródik",
        "kettő lesz belőle",
        "hiba",
        "figyelmen kívül marad"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad az items()?",
       "v": [
        "kulcs–érték párokat",
        "csak kulcsokat",
        "elemszámot",
        "rendezett listát"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "d = {'a': 1, 'b': 5}. Mennyi d['b']?",
       "v": [
        "5"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik, ha két diák neve azonos, és a név a kulcs?",
       "v": [
        "a második felülírja az elsőt",
        "mindkettő megmarad",
        "hibaüzenet",
        "sorszámot kapnak"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mivel törölsz egy kulcs–érték párt?",
       "v": [
        "del szótár['kulcs']",
        "szótár - 'kulcs'",
        "szótár.remove(1)",
        "None"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "szótár",
       "m": "kulcs–érték párokat tároló adatszerkezet"
      },
      {
       "f": "kulcs",
       "m": "a szótár egyedi azonosítója, amellyel az értéket elérjük"
      },
      {
       "f": "adatszerkezet",
       "m": "az adatok tárolásának és elérésének módja, például lista, szótár"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/11-objektumok-szotarban.zip",
        "n": "11-objektumok-szotarban.zip",
        "m": 2792
       },
       "l": [
        {
         "u": "10/programok/11-objektumok-szotarban/szotarak-01-szotar-szavai-listaval.py",
         "n": "szotarak-01-szotar-szavai-listaval.py",
         "m": 639
        },
        {
         "u": "10/programok/11-objektumok-szotarban/szotarak-02-szotar-szavai-szotarral.py",
         "n": "szotarak-02-szotar-szavai-szotarral.py",
         "m": 509
        },
        {
         "u": "10/programok/11-objektumok-szotarban/szotarak-03-osztaly.py",
         "n": "szotarak-03-osztaly.py",
         "m": 324
        },
        {
         "u": "10/programok/11-objektumok-szotarban/szotarak-04-osztaly2.py",
         "n": "szotarak-04-osztaly2.py",
         "m": 246
        },
        {
         "u": "10/programok/11-objektumok-szotarban/szotarak-05-osztaly-atlageletkora.py",
         "n": "szotarak-05-osztaly-atlageletkora.py",
         "m": 353
        },
        {
         "u": "10/programok/11-objektumok-szotarban/szotarak-06-fiuk-lanyok.py",
         "n": "szotarak-06-fiuk-lanyok.py",
         "m": 522
        },
        {
         "u": "10/programok/11-objektumok-szotarban/szotarak-07-vonosnegyes.py",
         "n": "szotarak-07-vonosnegyes.py",
         "m": 215
        }
       ]
      },
      {
       "c": "A könyv programjai",
       "z": {
        "u": "10/programok/12-2d-listak-es-szotarak-a-gyakorlatban.zip",
        "n": "12-2d-listak-es-szotarak-a-gyakorlatban.zip",
        "m": 1133
       },
       "l": [
        {
         "u": "10/programok/12-2d-listak-es-szotarak-a-gyakorlatban/2dlistak-es-szotarak-03-bolthalozat-legnagyobb-kulonbseg.py",
         "n": "2dlistak-es-szotarak-03-bolthalozat-legnagyobb-kulonbseg.py",
         "m": 664
        },
        {
         "u": "10/programok/12-2d-listak-es-szotarak-a-gyakorlatban/2dlistak-es-szotarak-07-orszagok-rosszabb-adat.py",
         "n": "2dlistak-es-szotarak-07-orszagok-rosszabb-adat.py",
         "m": 531
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "cim": "Adatbázisok alapjai",
   "leckek": [
    {
     "id": "adattblarekordszrs91-95",
     "cim": "Adat, tábla, rekord, szűrés",
     "o": "91–95",
     "cel": [
      "megkülönbözteted a mezőt, a rekordot és a kulcsot",
      "tudod, mikor kell rendezni, mikor szűrni",
      "finomítod a szűrést valódi online adatbázisokban"
     ],
     "b": [
      {
       "t": "p",
       "s": "A világot jellemzőkkel írjuk le. Egy könyv: szerző, cím, kiadás éve. Ha sok könyvet táblázatba írunk:"
      },
      {
       "t": "ul",
       "s": [
        "**Mező** (oszlop): egy jellemző, például a cím.",
        "**Rekord** (sor): egy dolog minden adata.",
        "**Kulcs:** olyan mező, amely egyértelműen azonosít, például ISBN vagy oktatási azonosító."
       ]
      },
      {
       "t": "p",
       "s": "Az **adat** önmagában: 38,9. **Információ** lesz belőle, ha értelmet kap: Peti láza 38,9 °C, tehát orvoshoz kell mennie."
      },
      {
       "t": "h",
       "s": "Vágjunk utat az adatdzsungelben!"
      },
      {
       "t": "p",
       "s": "**Rendezés:** minden megmarad, csak a sorrend változik. **Szűrés:** csak a feltételnek megfelelő rekordok látszanak. **Csoportosítás:** az azonosakat együtt kezeljük."
      },
      {
       "t": "tab",
       "s": [
        [
         "Helyzet",
         "Rendezési szempont"
        ],
        [
         "osztálynévsor",
         "ábécé"
        ],
        [
         "webáruház",
         "ár"
        ],
        [
         "menetrend",
         "indulási idő"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "Többszintű rendezés: előbb vezetéknév, azonos vezetéknévnél keresztnév szerint."
      },
      {
       "t": "hiba",
       "s": "A név nem jó kulcs! Két Nagy Anna is járhat ugyanabba az osztályba."
      },
      {
       "t": "h",
       "s": "Milyen típusú egy mező?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Mező",
         "Típus"
        ],
        [
         "név, cím, telefonszám",
         "szöveg"
        ],
        [
         "magasság, ár",
         "szám"
        ],
        [
         "születésnap",
         "dátum"
        ],
        [
         "indulás",
         "idő"
        ],
        [
         "diákigazolványa van",
         "logikai (igen/nem)"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A telefonszám és az irányítószám **szöveg**: nem számolunk vele, és a kezdő nulla is számít."
      },
      {
       "t": "h",
       "s": "Kérdésből szűrés és rendezés"
      },
      {
       "t": "p",
       "s": "A menetrend adatbázisában több tízezer sor van, te mégis hármat látsz, mert szűrtél: honnan, hová, mikor. Utána segédszűrők jönnek: átszállás nélkül, kerékpár szállítható. A webáruházban: ártartomány, márka, méret, értékelés. **A sorrend mindegy**, mindegyik szűkít."
      },
      {
       "t": "p",
       "s": "Azt viszont a tervezők döntik el, mire szűrhetsz. Az SQL-lel, 11.-ben, már **te** teszed fel a kérdést."
      }
     ],
     "gy": [
      {
       "f": "Tervezz táblát az iskolai könyvtár kölcsönzéseihez! Mik a mezők, és mi a kulcs?",
       "m": [
        {
         "t": "p",
         "s": "Kölcsönzés: **azonosító** (kulcs), diák oktatási azonosítója, könyv leltári száma, kölcsönzés dátuma, visszahozás dátuma."
        }
       ]
      },
      {
       "f": "Használt telefont keresel egy webáruházban 60 000 Ft alatt, a legújabbal kezdve. Mi a szűrés és mi a rendezés?",
       "m": [
        {
         "t": "p",
         "s": "Szűrés: kategória = telefon, ár < 60 000. Rendezés: gyártási év szerint csökkenő."
        }
       ]
      },
      {
       "f": "Írd le szűrésként és rendezésként: legfeljebb 110 cm-es képátlójú UHD tévé, a legolcsóbbal kezdve!",
       "m": [
        {
         "t": "p",
         "s": "Szűrés: kategória = televízió ÉS felbontás = UHD ÉS képátló ≤ 110 cm. Rendezés: ár, növekvő. Figyelj a mértékegységre: 43 hüvelyk ≈ 109 cm, 45 hüvelyk már 114 cm."
        }
       ]
      },
      {
       "f": "Melyik kérdésre elég a szűrés, és melyikhez kell számolni is? a) Milyen vonat megy délután Pécsre? b) Hányszor ázik meg a forgalmista, ha minden vonathoz kiáll? c) Mennyibe kerül 3 liter tej és 20 kifli?",
       "m": [
        {
         "t": "p",
         "s": "a) szűrés. b) szűrés az állomásra, majd **megszámolás**. c) két rekord kikeresése és **számolás**."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a rekord?",
       "v": [
        "egy sor, egy dolog összes adata",
        "egy oszlop",
        "az egész adatbázis",
        "a táblázat neve"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik jó kulcs egy diáknál?",
       "v": [
        "oktatási azonosító",
        "név",
        "születési hely",
        "kedvenc tantárgy"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi igaz a rendezésre?",
       "v": [
        "nem vész el rekord",
        "csak egy rekord marad",
        "törli az üres sorokat",
        "új mezőt hoz létre"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Milyen típusú mező legyen az irányítószám?",
       "v": [
        "szöveg",
        "egész szám",
        "dátum",
        "logikai"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől lesz információ az adatból?",
       "v": [
        "értelmet kap valaki számára",
        "táblázatba kerül",
        "kinyomtatják",
        "sok van belőle"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "rekord",
       "m": "a tábla egy sora: egy egyed összes adata"
      },
      {
       "f": "mező",
       "m": "a tábla egy oszlopa: egy tulajdonság"
      },
      {
       "f": "elsődleges kulcs",
       "m": "a rekordot egyértelműen azonosító mező"
      },
      {
       "f": "adatbázis",
       "m": "logikailag összefüggő, rendezetten tárolt adatok összessége"
      },
      {
       "f": "segédszűrő",
       "m": "a találatokat tovább szűkítő feltétel"
      }
     ]
    },
    {
     "id": "logikaslekrdezs96-104",
     "cim": "Logika és lekérdezés",
     "o": "96–104",
     "cel": [
      "eldöntöd egy összetett állítás igazságát",
      "helyesen használod az ÉS, VAGY, NEM műveletet kereséskor",
      "hétköznapi kérésből pontos szűrőfeltételt fogalmazol"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Állítás** az a kijelentő mondat, amely egyértelműen igaz vagy hamis. „Menj ki a postáért!” nem állítás."
      },
      {
       "t": "abra",
       "s": "logika"
      },
      {
       "t": "ul",
       "s": [
        "**ÉS:** csak akkor igaz, ha mindkettő igaz.",
        "**VAGY:** csak akkor hamis, ha mindkettő hamis (megengedő vagy).",
        "**NEM:** megfordítja."
       ]
      },
      {
       "t": "p",
       "s": "Vedd észre: „NEM (A ÉS B)” mindig ugyanaz, mint „(NEM A) VAGY (NEM B)”. Ez a **De Morgan-azonosság**."
      },
      {
       "t": "hiba",
       "s": "A hétköznapi „a barna **és** a fekete kutyákat keresem” adatbázisban **VAGY**: `szín = barna VAGY szín = fekete`. Egy kutya színe nem lehet egyszerre mindkét érték."
      },
      {
       "t": "h",
       "s": "Adatbázis mindenhol"
      },
      {
       "t": "p",
       "s": "A KRÉTA, a közösségi oldalak és a webáruházak mögött mind adatbázis van. Az **adatbázis-kezelő** (Access, MySQL, PostgreSQL) tárolja és kiszolgálja az adatot."
      },
      {
       "t": "ul",
       "s": [
        "**Számított mező:** nem tároljuk, kiszámoljuk, például életkor a születési dátumból.",
        "**Aggregáló lekérdezés:** sok sorból egy érték: összeg, átlag, darab, minimum, maximum.",
        "**Jelentés:** a lekérdezés eredménye nyomtatható formában."
       ]
      },
      {
       "t": "h",
       "s": "Tagadás: vigyázat, csapda!"
      },
      {
       "t": "p",
       "s": "A „Kedd van” tagadása **nem** a „Péntek van”, hanem a „**Nem** kedd van”: szerdán az első kettő egyszerre hamis. A tagadás mindig az összes többi esetet jelenti. Kétszer tagadva visszakapod az eredetit."
      },
      {
       "t": "h",
       "s": "Konferencia: mit mondanak, és mit jelent?"
      },
      {
       "t": "p",
       "s": "Mezők: vezetéknév, keresztnév, város, iskola, szak."
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérés",
         "Szűrőfeltétel"
        ],
        [
         "a matematika **és** az informatika szakosok",
         "szak = matematika **VAGY** szak = informatika"
        ],
        [
         "a vidékiek",
         "**NEM** város = Budapest"
        ],
        [
         "a budapesti történelemtanárok",
         "város = Budapest **ÉS** szak = történelem"
        ],
        [
         "Abigél **és** Alex névnapja van",
         "keresztnév = Abigél **VAGY** keresztnév = Alex"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Ökölszabály: **egy mező két értéke** → VAGY. **Két különböző mező** → általában ÉS."
      },
      {
       "t": "h",
       "s": "Jelentés és számított mező"
      },
      {
       "t": "p",
       "s": "A **lekérdezés** olyan, mint egy tábla: csak a kért mezőket mutatja, és az adat változásával frissül. A **jelentés** ennek nyomtatható, csoportosított, összesített formája: számla, bizonyítvány, e-jegy, beszállókártya. Lekérdezésből többféle van: választó, frissítő, hozzáfűző, törlő."
      },
      {
       "t": "p",
       "s": "A végösszeget nem tároljuk, mert az ár és a mennyiség szorzata: ha tárolnánk, könnyen **ellentmondásba** kerülne velük."
      }
     ],
     "gy": [
      {
       "f": "Konferencia résztvevői: írd le feltétellel! a) Szegediek, akik vegetáriánusok. b) Akik angolul vagy németül beszélnek. c) Akik nem kértek szállást.",
       "m": [
        {
         "t": "p",
         "s": "a) város = Szeged ÉS vegetáriánus. b) nyelv = angol VAGY nyelv = német. c) NEM kért szállást."
        }
       ]
      },
      {
       "f": "Tagadd: „Minden diák hozott ebédet.”",
       "m": [
        {
         "t": "p",
         "s": "„Van olyan diák, aki nem hozott ebédet.” (Nem az, hogy senki sem hozott!)"
        }
       ]
      },
      {
       "f": "Ellenőrizd Pythonnal a De Morgan-azonosságot!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "for a in [True, False]:\n    for b in [True, False]:\n        print(a, b, (not (a and b)) == ((not a) or (not b)))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "true",
           "true",
           "true",
           "true"
          ],
          "sor": 1
         }
        ],
        "n": "Mind a négy esetre írj ki egy sort, a végén True vagy False értékkel!"
       }
      },
      {
       "f": "Írj szűrőfeltételt: a talált névkártyán csak ennyi olvasható: Antal. Ki lehet az?",
       "m": [
        {
         "t": "p",
         "s": "vezetéknév = Antal **VAGY** keresztnév = Antal. Itt két mező van, mégis VAGY, mert nem tudjuk, melyikben áll."
        }
       ]
      },
      {
       "f": "Deli Anna egy Judit nevű, Budapesten történelmet tanító kollégát keres. Mi a feltétel?",
       "m": [
        {
         "t": "p",
         "s": "keresztnév = Judit **ÉS** város = Budapest **ÉS** szak = történelem."
        }
       ]
      },
      {
       "f": "Tagadd: „Kedd van, és esik az eső.”",
       "m": [
        {
         "t": "p",
         "s": "„Nem kedd van, **vagy** nem esik az eső.” Az ÉS-ből VAGY lesz (De Morgan)."
        }
       ]
      },
      {
       "f": "Szűrd ki Pythonnal a budapesti VAGY szegedi matematikatanárokat! Hol kell zárójel?",
       "m": [
        {
         "t": "p",
         "s": "Az `and` erősebb, ezért a VAGY-ot zárójelezni kell."
        },
        {
         "t": "kod",
         "ny": "py",
         "s": "tanárok = [['Kovács', 'Budapest', 'matematika'], ['Kocsis', 'Szeged', 'történelem'], ['Szűcs', 'Szeged', 'matematika'], ['Antal', 'Győr', 'matematika']]\nfor név, város, szak in tanárok:\n    if (város == 'Budapest' or város == 'Szeged') and szak == 'matematika':\n        print(név)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "tanárok = [['Kovács', 'Budapest', 'matematika'], ['Kocsis', 'Szeged', 'történelem'], ['Szűcs', 'Szeged', 'matematika'], ['Antal', 'Győr', 'matematika']]\n",
        "t": [
         {
          "ki": [
           "Kovács",
           "Szűcs"
          ],
          "nem": [
           "Kocsis",
           "Antal"
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mikor igaz az „A VAGY B”?",
       "v": [
        "ha legalább az egyik igaz",
        "csak ha mindkettő igaz",
        "csak ha pontosan egy igaz",
        "sosem"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik állítás?",
       "v": [
        "Budapest Magyarország fővárosa.",
        "Gyere ide!",
        "Hány óra van?",
        "Bárcsak nyár lenne!"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a „NEM (piros ÉS nagy)”?",
       "v": [
        "nem piros VAGY nem nagy",
        "nem piros ÉS nem nagy",
        "piros VAGY nagy",
        "piros ÉS nem nagy"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik legyen számított mező?",
       "v": [
        "életkor",
        "születési dátum",
        "név",
        "lakcím"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "„A piros és a kék pólókat mutasd!” Mi a helyes feltétel?",
       "v": [
        "szín = piros VAGY szín = kék",
        "szín = piros ÉS szín = kék",
        "NEM szín = zöld",
        "szín = piroskék"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért nem tároljuk a végösszeget?",
       "v": [
        "kiszámítható, és így nem kerülhet ellentmondásba",
        "titkos",
        "túl nagy szám",
        "nem fér el"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "állítás",
       "m": "egyértelműen igaz vagy hamis kijelentés"
      },
      {
       "f": "De Morgan-azonosság",
       "m": "NEM(A ÉS B) = (NEM A) VAGY (NEM B), és fordítva"
      },
      {
       "f": "aggregálás",
       "m": "több értékből egy összesített érték képzése"
      },
      {
       "f": "jelentés",
       "m": "az adatbázis adataiból készített, nyomtatható, csoportosított összeállítás"
      },
      {
       "f": "számított mező",
       "m": "más mezőkből képlettel előállított, nem tárolt adat"
      }
     ]
    },
    {
     "id": "jogosultsgokkrtawikipdia99-104",
     "cim": "Jogosultságok: KRÉTA, Wikipédia, nyílt adatok",
     "o": "99–104",
     "cel": [
      "megindoklod, ki mit láthat és módosíthat egy adatbázisban",
      "nyilvános, közérdekű adatbázisban keresel"
     ],
     "b": [
      {
       "t": "p",
       "s": "Ha bárki bármit átírhatna, holnapra mindenkinek ötöse lenne, holnaputánra pedig egyetlen jegy sem maradna. Az adatbázis attól használható, hogy **nem mindenki tehet meg mindent**."
      },
      {
       "t": "h",
       "s": "Négy alapművelet"
      },
      {
       "t": "tab",
       "s": [
        [
         "Művelet",
         "Angolul",
         "Példa"
        ],
        [
         "létrehozás",
         "create",
         "új jegy beírása"
        ],
        [
         "olvasás",
         "read",
         "jegy megtekintése"
        ],
        [
         "módosítás",
         "update",
         "elírás javítása"
        ],
        [
         "törlés",
         "delete",
         "tévesen beírt jegy törlése"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A **jogosultság** azt mondja meg, ki melyiket teheti, és **mely sorokon**."
      },
      {
       "t": "h",
       "s": "A KRÉTA példája"
      },
      {
       "t": "tab",
       "s": [
        [
         "Szerep",
         "Saját tárgy jegyei",
         "Más tárgy jegyei",
         "Hiányzás igazolása"
        ],
        [
         "diák",
         "csak a sajátját olvassa",
         "csak a sajátját olvassa",
         "olvassa"
        ],
        [
         "szülő",
         "a gyermekéét olvassa",
         "a gyermekéét olvassa",
         "kérheti"
        ],
        [
         "szaktanár",
         "ír, javít",
         "legfeljebb olvas",
         "rögzíti"
        ],
        [
         "osztályfőnök",
         "ír, javít",
         "az osztályáét olvassa",
         "igazol"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Két alapelv: **csak annyi jogot, amennyi a munkához kell**, és **mindennek maradjon nyoma** (napló: ki, mikor, mit írt át)."
      },
      {
       "t": "h",
       "s": "A Wikipédia: bárki írhatja, mégis működik"
      },
      {
       "t": "ul",
       "s": [
        "Minden módosítás megmarad a **laptörténetben**, egy kattintással visszaállítható.",
        "Az **adminisztrátorok** törölhetnek, zárolhatnak lapot, tilthatnak szerkesztőt.",
        "Az állításokhoz **forrás** kell; ahol nincs, ott jelzés áll.",
        "A **vitalapon** beszélik meg, mi kerüljön a cikkbe."
       ]
      },
      {
       "t": "p",
       "s": "Beadandónál ezért a Wikipédia jó **kiindulópont**: a cikk végén lévő forrásokat nyisd meg, és azokra hivatkozz."
      },
      {
       "t": "h",
       "s": "Közérdekű adatbázisok"
      },
      {
       "t": "p",
       "s": "Van, amit épp azért gyűjtenek, hogy **mindenki** használhassa:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Adatbázis",
         "Mit találsz?"
        ],
        [
         "ksh.hu",
         "népesség, bér, árak: a Központi Statisztikai Hivatal adatai"
        ],
        [
         "njt.hu",
         "a hatályos magyar jogszabályok"
        ],
        [
         "mek.oszk.hu",
         "ingyenes elektronikus könyvek"
        ],
        [
         "met.hu",
         "időjárási mérések"
        ],
        [
         "data.europa.eu",
         "az Európai Unió nyílt adatai"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Nyílt adat:** ingyenes, géppel is feldolgozható (csv, xlsx), és újra felhasználható, a forrás megjelölésével."
      },
      {
       "t": "hiba",
       "s": "Nyilvános nem jelenti, hogy **bármire** használható. Személyes adatot (név, lakcím) nyilvános helyről sem gyűjthetsz össze és tehetsz közzé engedély nélkül."
      }
     ],
     "gy": [
      {
       "f": "Az iskolai könyvtár adatbázisánál milyen jogot adsz a diáknak, a könyvtárosnak és a rendszergazdának?",
       "m": [
        {
         "t": "p",
         "s": "Diák: olvassa a katalógust és a saját kölcsönzéseit, előjegyezhet. Könyvtáros: könyvet vesz fel, kölcsönzést rögzít, de táblát nem töröl. Rendszergazda: mentés, felhasználók, jogok. Azt, hogy ki mit olvas, mások nem láthatják."
        }
       ]
      },
      {
       "f": "Nyisd meg egy ismert wikipédiás cikk laptörténetét! Mit tudsz meg belőle?",
       "m": [
        {
         "t": "p",
         "s": "Ki és mikor szerkesztette, mennyivel lett hosszabb, és mit írt a változás okának. Két változat összevethető: pirossal és zölddel látszik a különbség. Ha sok a visszavont szerkesztés, vitatott a téma."
        }
       ]
      },
      {
       "f": "Keresd meg a településed lakosságszámát három különböző évből a KSH oldalán, és ábrázold!",
       "m": [
        {
         "t": "p",
         "s": "Tájékoztatási adatbázis vagy a STADAT-táblák; letöltés xlsx-ben; pontdiagram trendvonallal. A diagram alá: Forrás: KSH, a tábla címe, letöltés dátuma."
        }
       ]
      },
      {
       "f": "Melyik lekérdezés aggregáló? a) Milyen edzőcipő kapható 47-esben? b) Átlagosan mennyi egy kiló kenyér? c) Hány történelemtanár jön a konferenciára?",
       "m": [
        {
         "t": "p",
         "s": "A **b** (átlag) és a **c** (darabszám). Az a) sorokat ad vissza, nem egyetlen összesített értéket."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a legkisebb jogosultság elve?",
       "v": [
        "mindenki csak annyi jogot kap, amennyi a feladatához kell",
        "a legfiatalabb kap legkevesebb jogot",
        "senki sem módosíthat",
        "minden jog egy emberé"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért fontos a módosítások naplózása?",
       "v": [
        "kideríthető és visszaállítható, ki mit írt át",
        "kisebb lesz az adatbázis",
        "gyorsabb a keresés",
        "törvény tiltja a törlést"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan használd a Wikipédiát beadandóhoz?",
       "v": [
        "kiindulópontnak, a hivatkozott forrásokat megnyitva",
        "egyetlen forrásként",
        "sehogy, minden hazugság benne",
        "kimásolva"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a nyílt adat?",
       "v": [
        "szabadon elérhető és újra felhasználható adat",
        "jelszó nélküli bankszámla",
        "kitöltetlen mező",
        "törölt adat"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik magyar hivatal gyűjti a népességi és gazdasági statisztikákat? (rövidítve)",
       "v": [
        "KSH"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "jogosultság",
       "m": "megadja, ki mely adatokat olvashatja, írhatja, törölheti"
      },
      {
       "f": "laptörténet",
       "m": "egy wikioldal összes korábbi változata a szerkesztőkkel"
      },
      {
       "f": "közérdekű adat",
       "m": "mindenki számára hozzáférhető, közfeladathoz kapcsolódó adat"
      }
     ]
    }
   ]
  },
  {
   "cim": "Digitális eszközök",
   "leckek": [
    {
     "id": "hardversvsrlsidnts105-116",
     "cim": "Hardver és vásárlási döntés",
     "o": "105–116",
     "cel": [
      "összehasonlítasz két gépet az adataik alapján",
      "ismered a be- és kiviteli eszközöket",
      "megindokolod, melyik eszköz mire való"
     ],
     "b": [
      {
       "t": "abra",
       "s": "neumann"
      },
      {
       "t": "p",
       "s": "A Neumann-elvek (tárolt program, kettes számrendszer, univerzális gép) ma is élnek, de a több **mag** egyszerre több utasítássort is végrehajt."
      },
      {
       "t": "h",
       "s": "Perifériák"
      },
      {
       "t": "ul",
       "s": [
        "**Bemenet:** billentyűzet, egér, érintőképernyő, mikrofon, kamera, szkenner, digitális toll.",
        "**Kimenet:** monitor, projektor, nyomtató, hangszóró.",
        "**Mindkettő:** érintőképernyő, multifunkciós nyomtató."
       ]
      },
      {
       "t": "p",
       "s": "A QWERTZ billentyűzet az írógépektől maradt ránk: a kiosztást úgy tervezték, hogy a karok ritkábban akadjanak össze."
      },
      {
       "t": "h",
       "s": "Számítsd ki!"
      },
      {
       "t": "p",
       "s": "Képpontsűrűség (ppi) = átló képpontban / átló hüvelykben. Egy 15,6 colos Full HD kijelzőnél √(1920² + 1080²) ≈ 2203, 2203 / 15,6 ≈ **141 ppi**."
      },
      {
       "t": "tab",
       "s": [
        [
         "Nyomtató",
         "Mire jó?"
        ],
        [
         "tintasugaras",
         "fénykép, kevés oldal"
        ],
        [
         "lézer",
         "sok szöveg, gyorsan"
        ],
        [
         "3D",
         "tárgyak rétegről rétegre"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "A videókártyának saját processzora (GPU) és memóriája van. Játékhoz, 3D-hez és mesterséges intelligenciához kell, szövegszerkesztéshez fölösleges."
      },
      {
       "t": "h",
       "s": "Vásárlás előtt öt kérdés"
      },
      {
       "t": "ol",
       "s": [
        "**Mire** kell? Irat és böngészés: 8 GB RAM is elég. Videóvágás, játék: 16 GB vagy több.",
        "**Hol** használod? Útra könnyű, hosszú üzemidejű; asztalra nagy kijelző.",
        "**Bővíthető-e** később a memória, a háttértár?",
        "**Meddig** kap frissítést?",
        "Van-e hozzá **csatlakozó**, ami neked kell: HDMI, USB-C, memóriakártya?"
       ]
      },
      {
       "t": "h",
       "s": "Tárolók összehasonlítva"
      },
      {
       "t": "tab",
       "s": [
        [
         "Tároló",
         "Sebesség",
         "Ár / GB",
         "Jellemző"
        ],
        [
         "HDD",
         "lassú",
         "legolcsóbb",
         "mozgó alkatrész, ütésre érzékeny"
        ],
        [
         "SATA SSD",
         "kb. 5-ször gyorsabb",
         "közepes",
         "régi gépek felélesztéséhez"
        ],
        [
         "NVMe SSD",
         "sokszorosan gyorsabb",
         "kicsit drágább",
         "új laptopok"
        ],
        [
         "memóriakártya, pendrive",
         "változó",
         "olcsó",
         "szállításhoz, nem egyetlen példány tárolására"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "Régi laptop lassú? HDD → SSD csere és memóriabővítés gyakran újjávarázsolja, töredék áron."
      }
     ],
     "gy": [
      {
       "f": "„A” gép: 4 mag, 8 GB RAM, 256 GB SSD. „B” gép: 4 mag, 4 GB RAM, 1 TB HDD. Melyiket ajánlod iskolába, azonos áron?",
       "m": [
        {
         "t": "p",
         "s": "Az „A”-t: az SSD és a több memória mindennap érezhetően gyorsabb. A kevés tárhely felhővel vagy külső lemezzel pótolható."
        }
       ]
      },
      {
       "f": "Számold ki egy 6,1 colos, 2532 × 1170-es telefon ppi értékét!",
       "m": [
        {
         "t": "p",
         "s": "√(2532² + 1170²) ≈ 2789; 2789 / 6,1 ≈ **457 ppi**."
        }
       ]
      },
      {
       "f": "Állíts össze konfigurációt három embernek: egyetemista jegyzetelő, hobbi videós, nagymama!",
       "m": [
        {
         "t": "p",
         "s": "Egyetemista: könnyű laptop, 8–16 GB RAM, 512 GB SSD, hosszú üzemidő. Videós: 16–32 GB RAM, erős videókártya, 1 TB SSD és külső HDD az archívumnak. Nagymama: nagy kijelzőjű tablet vagy egyszerű laptop, nagy betű, automatikus frissítés."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik ki- és bemeneti eszköz is?",
       "v": [
        "érintőképernyő",
        "egér",
        "hangszóró",
        "projektor"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mihez kell erős GPU?",
       "v": [
        "3D-s játékhoz",
        "gépeléshez",
        "e-mailhez",
        "zenehallgatáshoz"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a nagyobb ppi?",
       "v": [
        "sűrűbb képpontok, élesebb kép",
        "nagyobb kijelző",
        "több szín",
        "hosszabb üzemidő"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Régi, HDD-s laptop lassan indul. Melyik fejlesztés segít a legtöbbet?",
       "v": [
        "SSD-re csere",
        "nagyobb monitor",
        "új egér",
        "erősebb hangszóró"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "periféria",
       "m": "a számítógéphez kapcsolt be- vagy kiviteli eszköz"
      },
      {
       "f": "ppi",
       "m": "képpontok száma hüvelykenként"
      },
      {
       "f": "GPU",
       "m": "a grafikus számításokat végző processzor"
      },
      {
       "f": "konfiguráció",
       "m": "a gép összetevőinek összeállítása"
      }
     ]
    },
    {
     "id": "opercisrendszerteleptsli117-126",
     "cim": "Operációs rendszer, telepítés, licencek",
     "o": "117–126",
     "cel": [
      "biztonságosan telepítesz és távolítasz el programot",
      "megkülönbözteted a szoftverlicenceket",
      "szinkronizálsz, és felhőszolgáltatást választasz projekthez"
     ],
     "b": [
      {
       "t": "p",
       "s": "A program, szoftver, alkalmazás, app lényegében ugyanazt jelenti. Telepíteni általában **rendszergazdai jog** kell, mert a rendszer fájljai is változnak."
      },
      {
       "t": "tab",
       "s": [
        [
         "Licenc",
         "Mit jelent?"
        ],
        [
         "nyílt forráskódú",
         "a kód megnézhető, módosítható (Linux, LibreOffice)"
        ],
        [
         "ingyenes (freeware)",
         "ingyen használható, a kód zárt"
        ],
        [
         "próbaverzió (shareware/trial)",
         "korlátozott ideig vagy tudással"
        ],
        [
         "kereskedelmi",
         "fizetős"
        ],
        [
         "előfizetéses",
         "havidíjas, folyamatosan frissül"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Ingyenes appért sokszor **reklámmal** vagy **adatokkal** fizetsz."
      },
      {
       "t": "h",
       "s": "Telepítés előtt"
      },
      {
       "t": "ol",
       "s": [
        "Hivatalos áruházból vagy a gyártó oldaláról töltsd le!",
        "Olvasd el az értékeléseket: hány van, és mit írnak?",
        "Nézd meg a kért engedélyeket!",
        "Telepítéskor válaszd az egyéni módot, és vedd ki a pipát a fölösleges extrák elől!"
       ]
      },
      {
       "t": "h",
       "s": "Karbantartás"
      },
      {
       "t": "p",
       "s": "Frissítés, vírusirtó, tűzfal, biztonsági mentés, és a nem használt programok eltávolítása (nem a mappa törlése, hanem a beállításokból!)."
      },
      {
       "t": "hiba",
       "s": "A „feltört” program nemcsak jogsértő: gyakran trójait hoz magával."
      },
      {
       "t": "h",
       "s": "Egy projekt felhőeszközei"
      },
      {
       "t": "tab",
       "s": [
        [
         "Mire?",
         "Mivel?"
        ],
        [
         "levelezés",
         "Gmail, Outlook, ProtonMail"
        ],
        [
         "csevegés",
         "Messenger, Viber, WhatsApp"
        ],
        [
         "videóhívás",
         "Teams, Meet, Zoom"
        ],
        [
         "fájlok",
         "OneDrive, Google Drive, Dropbox"
        ],
        [
         "közös szerkesztés",
         "Google Dokumentumok, Microsoft 365"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A felhő **skálázható**: ha egy webáruház forgalma karácsonykor tízszeres, automatikusan több szervert kap, januárban visszaadja. Saját gépteremben ehhez egész évben tíz gépet kellene fenntartani."
      },
      {
       "t": "h",
       "s": "Szinkronizálás okosan"
      },
      {
       "t": "p",
       "s": "Állítsd be, hogy a képek csak **wifin** töltődjenek fel, különben elfogy a mobilneted. A megosztott linknek adj **lejárati időt**, ha a szolgáltató engedi."
      }
     ],
     "gy": [
      {
       "f": "Egy zseblámpaapp kéri a névjegyzéket, a mikrofont és a helyzetedet. 4,8 csillag, 12 értékelés. Telepíted?",
       "m": [
        {
         "t": "p",
         "s": "Nem. A kért engedélyeknek semmi köze a működéshez, és 12 értékelés könnyen hamisítható. A telefon beépített zseblámpája elég."
        }
       ]
      },
      {
       "f": "Írj rövid, hasznos értékelést egy appról, amely nem tetszett!",
       "m": [
        {
         "t": "p",
         "s": "„A szókártya jó ötlet, de az 1.4-es verzióban a haladásom két nap után törlődött (Android 14). Ha ezt javítják, szívesen adok több csillagot.” Konkrét, udvarias, segít a fejlesztőnek."
        }
       ]
      },
      {
       "f": "Négyfős csapat egy hét alatt kisfilmet készít. Milyen szolgáltatásokat használtok, és mire?",
       "m": [
        {
         "t": "p",
         "s": "Megosztott mappa a nyers videóknak (nagy tárhely!), közös dokumentum a forgatókönyvnek, csevegőcsoport a gyors kérdésekhez, egy videóhívás a hét közepén, közös naptár a határidőkhöz. A vágást egy gépen végzitek, a kész filmet linkkel osztjátok meg."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a nyílt forráskód lényege?",
       "v": [
        "a kód megnézhető és módosítható",
        "mindig fizetős",
        "nincs szerzője",
        "csak telefonon fut"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan távolítasz el helyesen egy programot?",
       "v": [
        "a rendszer beállításaiból",
        "törlöm az ikont",
        "kidobom a mappáját",
        "kikapcsolom a gépet"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a tűzfal?",
       "v": [
        "szűri a hálózati forgalmat",
        "hűti a gépet",
        "tömöríti a fájlokat",
        "jelszót tárol"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent, hogy a felhő skálázható?",
       "v": [
        "az igény szerint nő vagy csökken az erőforrás",
        "mindig ugyanakkora",
        "mérleg van benne",
        "csak kicsi cégeknek jó"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "licenc",
       "m": "a szoftver felhasználásának feltételei"
      },
      {
       "f": "nyílt forráskód",
       "m": "nyilvános, módosítható programkód"
      },
      {
       "f": "tűzfal",
       "m": "a hálózati forgalmat szabályok szerint szűrő védelem"
      },
      {
       "f": "skálázhatóság",
       "m": "a rendszer kapacitása az igényhez igazítható"
      }
     ]
    },
    {
     "id": "3dmodellezsarajztlanyomtkerettanterv",
     "cim": "3D-modellezés: a rajztól a nyomtatásig",
     "o": "kerettanterv",
     "cel": [
      "egyszerű testekből összetett tárgyat építesz",
      "tudod, hogyan lesz a modellből kézbe vehető tárgy"
     ],
     "b": [
      {
       "t": "p",
       "s": "A síkban két irány volt: x és y. Térben jön a harmadik, a **z** (magasság). Az alapötlet viszont ugyanaz, mint az Inkscape-ben: egyszerű alakzatok, igazítás, **halmazműveletek**."
      },
      {
       "t": "h",
       "s": "Mivel kezdd?"
      },
      {
       "t": "p",
       "s": "A **Tinkercad** ingyenes, böngészőben fut, és testekből építkezik. Aki programozni szeret, annak az **OpenSCAD** jó: ott kóddal írod le a tárgyat. Haladóknak: Blender (látvány, animáció), FreeCAD (gépalkatrész)."
      },
      {
       "t": "h",
       "s": "Alapműveletek"
      },
      {
       "t": "tab",
       "s": [
        [
         "Művelet",
         "Hatás"
        ],
        [
         "eltolás, forgatás, méretezés",
         "mindhárom tengely mentén külön"
        ],
        [
         "igazítás",
         "középre, élhez, mindhárom irányban"
        ],
        [
         "unió (csoportosítás)",
         "két test eggyé válik"
        ],
        [
         "kivonás („lyuk”)",
         "az egyik test kivágja magát a másikból"
        ],
        [
         "tükrözés",
         "szimmetrikus tárgy fele elég"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Névtábla lépésről lépésre"
      },
      {
       "t": "ol",
       "s": [
        "Téglatest: 60 × 20 × 3 mm, lekerekített sarokkal.",
        "Szöveg: 2 mm magas betűk, a lap **tetejére** emelve (z = 3 mm).",
        "Lyuk a kulcskarikának: 5 mm átmérőjű henger, „lyuk” módban a sarok közelében.",
        "Minden kijelölve, középre igazítva, **csoportosítás**: a henger helyén átmenő lyuk keletkezik.",
        "Exportálás **STL** formátumban."
       ]
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "// ugyanez OpenSCAD-kóddal\ndifference() {\n  union() {\n    cube([60, 20, 3]);\n    translate([14, 6, 3]) linear_extrude(2) text(\"ANNA\", size = 9);\n  }\n  translate([6, 10, -1]) cylinder(h = 5, d = 5);\n}"
      },
      {
       "t": "h",
       "s": "Modellből tárgy"
      },
      {
       "t": "ul",
       "s": [
        "Az **STL** háromszögekkel írja le a felületet. Ha kevés a háromszög, a gömb szögletes lesz.",
        "A **szeletelőprogram** (slicer) vékony rétegekre vágja, és megírja a nyomtató útvonalát.",
        "A nyomtató megolvasztott műanyagszálból rétegenként építi fel. Szokásos rétegvastagság: 0,2 mm.",
        "**Kinyúló részek** alá támaszték kell, mert levegőbe nem lehet nyomtatni.",
        "A belseje általában nem tömör: 15–20%-os rácsos kitöltés elég, és anyagot spórol."
       ]
      },
      {
       "t": "hiba",
       "s": "A henger **pontosan** akkora, mint a lap vastagsága? Akkor a két felület egybeesik, és hibás, vékony hártya maradhat. A kivonandó test mindig lógjon túl alul-felül!"
      },
      {
       "t": "tipp",
       "s": "A kész tárgyat érdemes mérőszalaggal is összevetni: a nyomtatott lyuk kb. 0,2–0,4 mm-rel kisebb lesz, mint a tervezett."
      }
     ],
     "gy": [
      {
       "f": "Hány rétegből áll egy 5 mm magas névtábla 0,2 mm-es rétegvastagsággal? És ha rétegenként 40 másodperc kell?",
       "m": [
        {
         "t": "p",
         "s": "5 : 0,2 = **25 réteg**. 25 · 40 = 1000 s ≈ **17 perc**."
        }
       ]
      },
      {
       "f": "Tervezz ceruzatartót! Milyen testekből és műveletekkel?",
       "m": [
        {
         "t": "p",
         "s": "Henger (átmérő 70 mm, magasság 100 mm), belőle **kivonva** egy 64 mm átmérőjű henger, amely 3 mm-rel feljebb kezdődik és felül túllóg. Így 3 mm vastag a fal és az alj. Díszítés: az oldalából kivont csillagok."
        }
       ]
      },
      {
       "f": "Mekkora a tömege egy 60 × 20 × 3 mm-es tömör PLA lapnak? (A PLA sűrűsége 1,24 g/cm³.)",
       "m": [
        {
         "t": "p",
         "s": "Térfogat: 6 · 2 · 0,3 = 3,6 cm³. Tömeg: 3,6 · 1,24 ≈ **4,5 g**. 20%-os kitöltéssel jóval kevesebb."
        }
       ]
      },
      {
       "f": "Miért nem nyomtatható álló T betű támaszték nélkül, és mit teszel?",
       "m": [
        {
         "t": "p",
         "s": "A vízszintes szárak a levegőben kezdődnének. **Fektesd le** a betűt: így minden réteg alatt van anyag, és a felülete is szebb."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik művelettel lesz lyuk a névtáblában?",
       "v": [
        "kivonás",
        "unió",
        "tükrözés",
        "nagyítás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit csinál a szeletelőprogram?",
       "v": [
        "rétegekre bontja a modellt, és megadja a nyomtató útját",
        "feldarabolja a kész tárgyat",
        "színezi a képet",
        "tömöríti a fájlt"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért lóg túl a kivonandó henger a lapon?",
       "v": [
        "hogy ne maradjon vékony, hibás felület",
        "hogy szebb legyen",
        "hogy több anyag fogyjon",
        "mert nem lehet pontosan mérni"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik tengely jelöli a magasságot?",
       "v": [
        "z",
        "x",
        "y",
        "mindhárom"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik fájlformátum a legelterjedtebb a 3D-nyomtatásban?",
       "v": [
        "STL",
        ".stl"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "3D-modell",
       "m": "egy tárgy térbeli alakjának digitális leírása"
      },
      {
       "f": "szeletelés (slicing)",
       "m": "a modell rétegekre bontása nyomtatáshoz"
      },
      {
       "f": "támaszték",
       "m": "a kinyúló részeket nyomtatás közben tartó, utólag letörhető anyag"
      }
     ]
    }
   ]
  }
 ]
};
window.RACSOK = {
"eu": {"cim":"Az Európai Unió (eu.xlsx)","adat":[["Ország","Belépés","Terület ezer km2","Népesség millió fő","Népsűrűség","GDP mrd €","GDP / fő (€)","Sz.v.ét. év","Főváros"],
["Ausztria",1995,83.88246000000001,8.840521,null,385.7119,null,81.8,"Bécs","EU területe"],
["Belgium","alapító",30.528,11.433256,null,459.53159999999997,null,81.7,"Brüsszel","EU népessége"],
["Bulgária",2007,110.372,7.025037,null,56.0869,null,75,"Szófia","EU népsűrűsége"],
["Ciprus",2004,9.251,0.870067,null,21.1378,null,82.9,"Nicosia","Legnagyobb GDP"],
["Csehország",2004,78.87041,10.629928,null,207.57029999999997,null,79.1,"Prága","Melyik országé?"],
["Dánia",1973,42.921,5.793636,null,301.34090000000003,null,81,"Koppenhága","2004-ben léptek be"],
["Észtország",2004,45.227,1.321977,null,26.0359,null,78.5,"Tallinn","80 év feletti élettartam"],
["Finnország",1995,336.86601,5.515525,null,233.662,null,81.8,"Helsinki"],
["Franciaország","alapító",551.5,66.977107,null,2360.687,null,82.9,"Párizs"],
["Görögország",1981,131.957,10.731726,null,184.7136,null,81.9,"Athén"],
["Hollandia","alapító",41.543,17.231624,null,773.987,null,81.9,"Amszterdam"],
["Horvátország",2013,56.594,4.09087,null,51.625099999999996,null,78.2,"Zágráb"],
["Írország",1973,69.825,4.867309,null,324.0382,null,82.3,"Dublin"],
["Lengyelország",2004,312.679,37.97475,null,497.59009999999995,null,77.7,"Varsó"],
["Lettország",2004,64.573,1.927174,null,29.056099999999997,null,75.1,"Riga"],
["Litvánia",2004,65.286,2.801543,null,45.2644,null,76,"Vilnius"],
["Luxemburg","alapító",2.586,0.60795,null,60.0531,null,82.3,"Luxembourg"],
["Magyarország",2004,93.022,9.775564,null,133.78220000000002,null,76.2,"Budapest"],
["Málta",2004,0.315,0.48463,null,12.4028,null,82.5,"Valletta"],
["Németország","alapító",357.578,82.905782,null,3344.37,null,81,"Berlin"],
["Olaszország","alapító",302.073,60.42176,null,1766.1681999999998,null,83.4,"Róma"],
["Portugália",1986,92.226,10.283822,null,204.3048,null,81.5,"Lisszabon"],
["Románia",2007,238.391,19.466145,null,204.6405,null,75.3,"Bukarest"],
["Spanyolország",1986,505.97982,46.79654,null,1202.193,null,83.5,"Madrid"],
["Svédország",1995,438.574,10.175214,null,470.6731,null,82.6,"Stockholm"],
["Szlovákia",2004,49.035,5.446771,null,89.60589999999999,null,77.4,"Pozsony"],
["Szlovénia",2004,20.273,2.073894,null,45.7548,null,81.5,"Ljubljana"]],"valt":"A2:H28","fm":{"B":"e"},"f":[{"c":"E2","f":"Mennyi a népsűrűség (fő/km²)?","m":"=D2/C2*1000","s":"millió fő / ezer km², ezért szorozni kell 1000-rel","le":"E28"},{"c":"G2","f":"Mennyi az egy főre jutó GDP euróban?","m":"=F2/D2*1000","s":"milliárd / millió = ezer","le":"G28"},{"c":"K2","f":"Mennyi az EU területe (ezer km²)?","m":"=SZUM(C2:C28)","s":"SZUM"},{"c":"K3","f":"Mennyi az EU népessége (millió fő)?","m":"=SZUM(D2:D28)","s":"SZUM"},{"c":"K4","f":"Mennyi az EU népsűrűsége? (Nem az országok átlaga!)","m":"=K3/K2*1000","s":"összes népesség / összes terület · 1000"},{"c":"K5","f":"Mennyi a legnagyobb GDP?","m":"=MAX(F2:F28)","s":"MAX"},{"c":"K6","f":"Melyik országé?","m":"=INDEX(A2:A28;HOL.VAN(K5;F2:F28;0))","s":"INDEX(országok;HOL.VAN(mit;hol;0))"},{"c":"K7","f":"Hány ország lépett be 2004-ben?","m":"=DARABTELI(B2:B28;2004)","s":"DARABTELI(tartomány;2004)"},{"c":"K8","f":"Hány országban több 80 évnél a várható élettartam?","m":"=DARABTELI(H2:H28;\">80\")","s":"A feltétel: \">80\""}]},
"hajitas": {"cim":"Ferde hajítás kis lépésekben","adat":[["g (m/s²)",9.81],
["Δt (s)",0.1],
["k",0.4],
[],
["t","vx","vy","x","y"],
[0,6,8,0,0],
[0.1],
[0.2],
[0.3],
[0.4],
[0.5],
[0.6],
[0.7],
[0.8],
[0.9],
[1.0],
[1.1],
[1.2],
[1.3],
[1.4],
[1.5],
[1.6]],"fej":0,"valt":"B6:C6","par":["B1","B2","B3"],"f":[{"c":"C7","f":"Mennyi a függőleges sebesség az időszak végén? (g a B1-ben, Δt a B2-ben)","m":"=C6-$B$1*$B$2","s":"A gravitáció Δt idő alatt g·Δt-vel csökkenti. A két közös adatot rögzítsd!","le":"C22"},{"c":"B7","f":"Mennyi a vízszintes sebesség? A k·v·Δt légellenállás is fékezi (k a B3-ban).","m":"=B6-$B$3*B6*$B$2","s":"régi sebesség – k · régi sebesség · Δt","le":"B22"},{"c":"D7","f":"Hol jár a test vízszintesen? Számolj átlagsebességgel!","m":"=D6+(B6+B7)/2*$B$2","s":"régi hely + (régi + új sebesség)/2 · Δt","le":"D22"},{"c":"E7","f":"És függőlegesen?","m":"=E6+(C6+C7)/2*$B$2","s":"Mint az előző, a C oszloppal.","le":"E22"},{"c":"B4","f":"Milyen magasra jut a test? (A legnagyobb y.)","m":"=MAX(E6:E22)","s":"MAX az E oszlopon"}]},
"masodfok": {"cim":"Másodfokú egyenletek","adat":[["a","b","c","D","Hány megoldás?","x₁ (kisebb)","x₂ (nagyobb)"],
[1,-5,6],
[1,4,4],
[2,-3,-2],
[1,2,5],
[3,-10,3]],"valt":"A2:C6","f":[{"c":"D2","f":"Mennyi a diszkrimináns (b² − 4ac)?","m":"=B2^2-4*A2*C2","s":"A négyzet jele: ^2","le":"D6"},{"c":"E2","f":"Hány megoldás van: 0, 1 vagy 2?","m":"=HA(D2<0;0;HA(D2=0;1;2))","s":"Két egymásba ágyazott HA.","le":"E6"},{"c":"F2","f":"Mennyi a kisebb gyök? Ha nincs megoldás, írja ki: \"nincs\"!","m":"=HA(D2<0;\"nincs\";(-B2-GYÖK(D2))/(2*A2))","s":"A nevezőt is tedd zárójelbe: /(2*A2)","le":"F6"},{"c":"G2","f":"Mennyi a nagyobb gyök? Ha nincs megoldás: \"nincs\".","m":"=HA(D2<0;\"nincs\";(-B2+GYÖK(D2))/(2*A2))","s":"Csak az előjel más, mint az előzőben.","le":"G6"}]}
};
